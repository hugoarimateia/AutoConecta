import crypto from 'node:crypto';
import { test, expect, type Page } from '@playwright/test';
import { installOriginScopedAccessHeaders, scopedApiGet } from './helpers/access';

test.beforeEach(async ({ page }) => {
  await installOriginScopedAccessHeaders(page);
});

const legacyPassword = process.env.DEMO_SEED_PASSWORD;
const demoAdminPassword = process.env.DEMO_ADMIN_PASSWORD || legacyPassword;
const demoCandidatePassword = process.env.DEMO_CANDIDATE_PASSWORD || legacyPassword;
const demoInstructorPassword = process.env.DEMO_INSTRUCTOR_PASSWORD || legacyPassword;
const hasAllProfilePasswords = Boolean(
  demoAdminPassword && demoCandidatePassword && demoInstructorPassword
);
const ephemeralSignupPassword = `E2eTmp!_${crypto.randomBytes(8).toString('hex')}`;

function attachRuntimeErrorGuard(page: Page) {
  const pageErrors: string[] = [];
  const consoleErrors: string[] = [];

  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const text = msg.text();
      // Ignora log padrão do Chromium quando um teste provoca 401/404 intencional
      if (!text.includes('status of 401') && !text.includes('status of 404')) {
        consoleErrors.push(text);
      }
    }
  });

  return { pageErrors, consoleErrors };
}

async function logoutViaUi(page: Page) {
  const logoutBtn = page.locator('button:has-text("Sair"):visible').first();
  await expect(logoutBtn).toBeVisible();
  await logoutBtn.click();
  await expect(page).toHaveURL(/\/login/);
}

test.describe('AutoConecta — Rotas Públicas, Fallback SPA e Segurança no Bundle', () => {
  test('renderiza login sem senha demonstrativa no bundle e trata erro de credenciais inválidas', async ({
    page,
  }) => {
    const { pageErrors, consoleErrors } = attachRuntimeErrorGuard(page);

    await page.goto('/login');
    await expect(page.getByRole('heading', { name: /bem-vindo/i })).toBeVisible();
    await expect(page.locator('#login-email')).toBeVisible();
    await expect(page.locator('#login-password')).toBeVisible();

    const html = await page.content();
    expect(html).not.toContain('AutoConecta@123');

    await page.locator('#login-email').fill('inexistente.e2e@autoconecta.test');
    await page.locator('#login-password').fill('SenhaErradaE2E!');
    await page.getByRole('button', { name: 'Entrar', exact: true }).click();
    await expect(page.getByText(/e-mail ou senha inválidos|muitas tentativas/i)).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('preserva fallback SPA no reload (F5) e retorna JSON 404 em /api/*', async ({
    page,
    request,
  }) => {
    const { pageErrors, consoleErrors } = attachRuntimeErrorGuard(page);

    await page.goto('/cadastro');
    await page.reload();
    await expect(page).toHaveURL(/\/cadastro/);
    await expect(page.getByRole('heading', { name: /criar conta/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /próximo: dados pessoais/i })).toBeVisible();

    const missingApi = await scopedApiGet(request, '/api/rota-inexistente-e2e');
    expect(missingApi.status()).toBe(404);
    expect(missingApi.headers()['content-type']).toContain('application/json');

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });
});

test.describe('AutoConecta — Fluxos Autenticados Completos (Desktop e Mobile)', () => {
  test.skip(
    !hasAllProfilePasswords,
    'Defina DEMO_ADMIN_PASSWORD, DEMO_CANDIDATE_PASSWORD e DEMO_INSTRUCTOR_PASSWORD (ou DEMO_SEED_PASSWORD legado) para executar os fluxos E2E autenticados.'
  );

  test('cadastro de novo candidato fictício e logout limpo', async ({ page }, testInfo) => {
    const { pageErrors, consoleErrors } = attachRuntimeErrorGuard(page);
    const uniqueEmail = `e2e.${testInfo.project.name.toLowerCase().replace(/\s+/g, '')}.${Date.now()}@autoconecta.test`;

    await page.goto('/cadastro');
    await page.getByRole('button', { name: /próximo: dados pessoais/i }).click();
    await page.locator('#reg-nome').fill('Candidato E2E Playwright');
    await page.locator('#reg-email').fill(uniqueEmail);
    await page.locator('#reg-tel').fill('(83) 99912-3456');
    await page.locator('#reg-mun').fill('Patos');
    await page.locator('#reg-uf').fill('PB');
    await page.getByRole('button', { name: /próximo: detalhes e senha/i }).click();
    await page.locator('#reg-senha').fill(ephemeralSignupPassword);
    await page.locator('#reg-conf').fill(ephemeralSignupPassword);
    await page.locator('#reg-termos').check();
    await page.getByRole('button', { name: /criar conta/i }).click();

    await expect(page).toHaveURL(/\/candidato/);
    await logoutViaUi(page);

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('candidato: login, F5, busca, perfil, agenda, progresso, avaliações e chat', async ({
    page,
  }) => {
    const { pageErrors, consoleErrors } = attachRuntimeErrorGuard(page);

    await page.goto('/login');
    await page.locator('#login-email').fill('candidato@autoconecta.test');
    await page.locator('#login-password').fill(demoCandidatePassword!);
    await page.getByRole('button', { name: 'Entrar', exact: true }).click();

    await expect(page).toHaveURL(/\/candidato/);
    await page.reload();
    await expect(page).toHaveURL(/\/candidato/);

    await page.goto('/candidato/buscar');
    await expect(page.getByText(/Carlos Silva/i).first()).toBeVisible();
    await page.getByRole('link', { name: /ver perfil/i }).first().click();
    await expect(page).toHaveURL(/\/candidato\/instrutores\/\d+/);
    await expect(page.getByText(/Veículos disponíveis/i)).toBeVisible();

    await page.getByRole('link', { name: /solicitar aula/i }).click();
    await expect(page).toHaveURL(/\/candidato\/agendar\/\d+/);
    await expect(page.getByRole('heading', { name: /agendar aula/i })).toBeVisible();

    await page.goto('/candidato/aulas');
    await expect(page.getByRole('heading', { name: /minhas aulas/i })).toBeVisible();

    await page.goto('/candidato/progresso');
    await expect(page.getByRole('heading', { name: /progresso/i })).toBeVisible();

    await page.goto('/candidato/avaliacoes');
    await expect(page.getByRole('heading', { name: /avaliações/i, level: 1 })).toBeVisible();

    await page.goto('/candidato/mensagens');
    await expect(page.getByRole('heading', { name: /mensagens/i })).toBeVisible();

    await logoutViaUi(page);

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('instrutor: login, veículos, disponibilidade, upload privado de documento e agenda', async ({
    page,
  }) => {
    const { pageErrors, consoleErrors } = attachRuntimeErrorGuard(page);

    await page.goto('/login');
    await page.locator('#login-email').fill('instrutor@autoconecta.test');
    await page.locator('#login-password').fill(demoInstructorPassword!);
    await page.getByRole('button', { name: 'Entrar', exact: true }).click();

    await expect(page).toHaveURL(/\/instrutor/);

    await page.goto('/instrutor/veiculos');
    await expect(page.getByText(/QFA1A21/i)).toBeVisible();

    await page.goto('/instrutor/disponibilidade');
    await expect(page.getByRole('heading', { name: /disponibilidade/i })).toBeVisible();

    await page.goto('/instrutor/credenciais');
    await page.locator('#doc-file').setInputFiles({
      name: 'credencial-e2e-ficticia.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('Documento ficticio gerado apenas para teste E2E AutoConecta UEPB.'),
    });
    await page.getByRole('button', { name: /enviar documento/i }).click();
    await expect(page.getByText(/documento demonstrativo enviado/i)).toBeVisible();

    await page.goto('/instrutor/agenda');
    await expect(page.getByRole('heading', { name: /agenda/i })).toBeVisible();

    await logoutViaUi(page);

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('administrador: login, validação profissional, denúncias e auditoria', async ({ page }) => {
    const { pageErrors, consoleErrors } = attachRuntimeErrorGuard(page);

    await page.goto('/login');
    await page.locator('#login-email').fill('admin@autoconecta.test');
    await page.locator('#login-password').fill(demoAdminPassword!);
    await page.getByRole('button', { name: 'Entrar', exact: true }).click();

    await expect(page).toHaveURL(/\/admin/);

    await page.goto('/admin/validacao');
    await expect(page.getByRole('heading', { name: /validação profissional/i })).toBeVisible();
    await expect(page.getByText(/Carregando cadastros profissionais/i)).toBeHidden({ timeout: 15_000 });

    await page.goto('/admin/denuncias');
    await expect(page.getByRole('heading', { name: /gestão de denúncias/i })).toBeVisible();
    await expect(page.getByText(/Carregando denúncias/i)).toBeHidden({ timeout: 15_000 });

    await page.goto('/admin/auditoria');
    await expect(page.getByRole('heading', { name: /trilha de auditoria/i })).toBeVisible();
    await expect(page.getByText(/Carregando trilha de auditoria/i)).toBeHidden({ timeout: 15_000 });
    await expect(page.locator('table tbody tr').first()).toBeVisible();

    await logoutViaUi(page);

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });
});
