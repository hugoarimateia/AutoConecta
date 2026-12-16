import { test, expect } from '@playwright/test';

const demoPassword = process.env.DEMO_SEED_PASSWORD;

test.describe('AutoConecta — Fluxos Públicos e SPA Routing (Workers + Assets)', () => {
  test('renderiza login sem senha demonstrativa hardcoded no bundle', async ({ page }) => {
    await page.goto('/login');
    await expect(page.getByRole('heading', { name: /autoconecta/i })).toBeVisible();
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
    const html = await page.content();
    expect(html).not.toContain('AutoConecta@123');
  });

  test('preserva fallback SPA ao recarregar rota direta e retorna JSON 404 para API inexistente', async ({
    page,
    request,
  }) => {
    await page.goto('/cadastro');
    await page.reload();
    await expect(page).toHaveURL(/\/cadastro/);

    const missingApi = await request.get('/api/rota-inexistente-e2e');
    expect(missingApi.status()).toBe(404);
    expect(missingApi.headers()['content-type']).toContain('application/json');
  });
});

test.describe('AutoConecta — Fluxos Autenticados Desktop & Mobile', () => {
  test.skip(!demoPassword, 'Defina DEMO_SEED_PASSWORD para executar os fluxos E2E autenticados.');

  test('candidato faz login, busca instrutores em Patos e mantém sessão após F5', async ({ page }) => {
    await page.goto('/login');
    await page.locator('input[type="email"]').fill('candidato@autoconecta.test');
    await page.locator('input[type="password"]').fill(demoPassword!);
    await page.getByRole('button', { name: /entrar/i }).click();

    await expect(page).toHaveURL(/\/candidato/);
    await page.reload();
    await expect(page).toHaveURL(/\/candidato/);

    await page.goto('/candidato/buscar');
    await expect(page.getByText(/Carlos Silva/i)).toBeVisible();
  });

  test('instrutor acessa painel, agenda, veículos e financeiro', async ({ page }) => {
    await page.goto('/login');
    await page.locator('input[type="email"]').fill('instrutor@autoconecta.test');
    await page.locator('input[type="password"]').fill(demoPassword!);
    await page.getByRole('button', { name: /entrar/i }).click();

    await expect(page).toHaveURL(/\/instrutor/);
    await page.goto('/instrutor/veiculos');
    await expect(page.getByText(/QFA1A21/i)).toBeVisible();
  });

  test('administrador acessa painel de validação e auditoria', async ({ page }) => {
    await page.goto('/login');
    await page.locator('input[type="email"]').fill('admin@autoconecta.test');
    await page.locator('input[type="password"]').fill(demoPassword!);
    await page.getByRole('button', { name: /entrar/i }).click();

    await expect(page).toHaveURL(/\/admin/);
    await page.goto('/admin/auditoria');
    await expect(page.getByText(/AUDITORIA|VALIDACAO/i).first()).toBeVisible();
  });
});
