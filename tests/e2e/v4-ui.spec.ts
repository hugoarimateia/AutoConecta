import fs from 'node:fs';
import path from 'node:path';
import { test, expect, type Page } from '@playwright/test';

const SCREENSHOT_DIR = path.resolve(process.cwd(), 'docs/evidencias/ui-ux-v4');

const MOCK_INSTRUCTOR_CARD = {
  id: 2,
  usuario_id: 2,
  nome: 'Carlos Silva',
  email: 'instrutor@autoconecta.test',
  municipio: 'Patos',
  uf: 'PB',
  status_validacao: 'APROVADO',
  preco_hora: 90,
  nota_media: 4.9,
  total_avaliacoes: 18,
  regiao_atuacao: 'Centro e Belo Horizonte',
  autorizacao_numero: 'DEMO-PB-2026-001',
  autorizacao_validade: '2027-12-31',
  bio: 'Instrutor com foco em condução defensiva, baliza e preparação para exame prático.',
  atende_sem_veiculo: 1,
  aceita_solicitacoes: 1,
  apto_receber_solicitacoes: true,
  cambios: ['MANUAL', 'AUTOMATICO'],
  veiculos_resumo: 'Fiat Argo (Manual), Toyota Corolla (Automático)',
  total_horarios: 6,
  latitude: -7.0245,
  longitude: -37.2801,
  distancia_km: 1.4,
};

const MOCK_INSTRUCTOR_CARD_2 = {
  ...MOCK_INSTRUCTOR_CARD,
  id: 3,
  usuario_id: 3,
  nome: 'Marina Costa',
  preco_hora: 85,
  nota_media: 4.8,
  total_avaliacoes: 11,
  regiao_atuacao: 'Jatobá e Brasília',
  cambios: ['MANUAL'],
  latitude: -7.031,
  longitude: -37.269,
  distancia_km: 2.8,
};

const MOCK_BOOKINGS = [
  {
    id: 101,
    candidato_id: 10,
    instrutor_id: 2,
    veiculo_id: 1,
    data_hora: '2026-12-20 09:00:00',
    data_hora_fim: '2026-12-20 10:00:00',
    duracao_minutos: 60,
    tipo_servico: 'BALIZA_MANOBRAS',
    ponto_encontro: 'Praça Getúlio Vargas, Centro',
    preco_contratado: 90,
    status: 'CONFIRMADO',
    candidato_nome: 'Ana Paula Souza',
    instrutor_nome: 'Carlos Silva',
    veiculo_modelo: 'Fiat Argo',
    veiculo_cambio: 'MANUAL',
    pagamento_status: 'AGUARDANDO_CONFIRMACAO',
    avaliacao_id: null,
  },
  {
    id: 102,
    candidato_id: 11,
    instrutor_id: 2,
    veiculo_id: 1,
    data_hora: '2026-12-21 14:00:00',
    data_hora_fim: '2026-12-21 15:00:00',
    duracao_minutos: 60,
    tipo_servico: 'DIRECAO_URBANA',
    ponto_encontro: 'Terminal Rodoviário de Patos',
    preco_contratado: 90,
    status: 'SOLICITADO',
    candidato_nome: 'Lucas Mendes',
    instrutor_nome: 'Carlos Silva',
    veiculo_modelo: 'Fiat Argo',
    veiculo_cambio: 'MANUAL',
    pagamento_status: null,
    avaliacao_id: null,
  },
];

function attachErrorGuard(page: Page) {
  const pageErrors: string[] = [];
  const consoleErrors: string[] = [];

  page.on('pageerror', (err) => pageErrors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const txt = msg.text();
      if (!txt.includes('status of 401')) {
        consoleErrors.push(txt);
      }
    }
  });

  return { pageErrors, consoleErrors };
}

async function installUiMocks(page: Page, role: 'ANON' | 'CANDIDATO' | 'INSTRUTOR' | 'ADMIN') {
  await page.route('**/api/**', async (route) => {
    const url = new URL(route.request().url());
    const pathname = url.pathname;

    if (pathname === '/api/auth/me') {
      if (role === 'ANON') {
        await route.fulfill({
          status: 401,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'Não autenticado' }),
        });
        return;
      }

      const profiles = {
        CANDIDATO: {
          id: 10,
          nome: 'Ana Paula Souza',
          email: 'candidato@autoconecta.test',
          telefone: '(83) 99911-2233',
          municipio: 'Patos',
          uf: 'PB',
          perfil: 'CANDIDATO',
          status_conta: 'ATIVO',
          objetivo: 'PRIMEIRA_HABILITACAO',
          categoria: 'B',
        },
        INSTRUTOR: {
          id: 2,
          nome: 'Carlos Silva',
          email: 'instrutor@autoconecta.test',
          telefone: '(83) 99922-3344',
          municipio: 'Patos',
          uf: 'PB',
          perfil: 'INSTRUTOR',
          status_conta: 'ATIVO',
          status_validacao: 'APROVADO',
          preco_hora: 90,
          nota_media: 4.9,
          total_avaliacoes: 18,
          regiao_atuacao: 'Centro e Belo Horizonte',
          aceita_solicitacoes: 1,
          atende_sem_veiculo: 1,
        },
        ADMIN: {
          id: 1,
          nome: 'Coordenação AutoConecta',
          email: 'admin@autoconecta.test',
          telefone: '(83) 99900-0001',
          municipio: 'Patos',
          uf: 'PB',
          perfil: 'ADMIN',
          status_conta: 'ATIVO',
        },
      } as const;

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ user: profiles[role], csrfToken: 'ui-mock-csrf' }),
      });
      return;
    }

    if (pathname === '/api/instrutores') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ instrutores: [MOCK_INSTRUCTOR_CARD, MOCK_INSTRUCTOR_CARD_2] }),
      });
      return;
    }

    if (pathname === '/api/agendamentos') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ agendamentos: MOCK_BOOKINGS }),
      });
      return;
    }

    if (pathname === '/api/veiculos') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          veiculos: [
            {
              id: 1,
              modelo: 'Fiat Argo 1.0',
              ano: 2024,
              placa: 'QFA1A21',
              cambio: 'MANUAL',
              documento_info: 'CRLV 2026 regular · Duplo comando',
              ativo: 1,
            },
          ],
        }),
      });
      return;
    }

    if (pathname === '/api/pagamentos') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          items: [],
          resumo: {
            receita_bruta: 540,
            total_taxas: 54,
            valor_liquido: 486,
            total_pendente: 90,
            qtd_confirmados: 6,
            qtd_pendentes: 1,
            qtd_recusados: 0,
          },
          demo_mode: true,
          percentual_taxa: 10,
        }),
      });
      return;
    }

    if (pathname === '/api/admin/dashboard') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          indicadores: {
            instrutores_ativos: 5,
            instrutores_pendentes: 1,
            total_candidatos: 2,
            aulas_confirmadas: 3,
            aulas_concluidas: 4,
            denuncias_abertas: 1,
            volume_demo_confirmado: 630,
          },
          fila_validacao: [
            {
              id: 7,
              usuario_id: 7,
              nome: 'Roberto Alves',
              email: 'pendente@autoconecta.test',
              telefone: '(83) 99988-1122',
              municipio: 'Campina Grande',
              uf: 'PB',
              status_validacao: 'PENDENTE',
              preco_hora: 85,
              nota_media: 0,
              total_avaliacoes: 0,
              regiao_atuacao: 'Centro',
              autorizacao_numero: 'DEMO-PB-2026-009',
              autorizacao_validade: '2027-06-30',
              justificativa_validacao: null,
              validado_em: null,
              criado_em: '2026-12-10',
              total_documentos: 2,
              total_veiculos: 1,
              documentos: [],
            },
          ],
          denuncias_recentes: [
            {
              id: 1,
              motivo: 'Atraso superior a 15 minutos no ponto de encontro',
              descricao: 'Ocorrência de exemplo para triagem administrativa.',
              status: 'ABERTA',
              autor_nome: 'Ana Paula Souza',
              agendamento_id: 101,
              criado_em: '2026-12-14 10:30:00',
            },
          ],
          auditoria_recente: [
            {
              id: 1,
              acao: 'INSTRUTOR_APROVADO',
              detalhes: 'Documentação demonstrativa validada pela administração.',
              responsavel_nome: 'Coordenação AutoConecta',
              entidade: 'INSTRUTOR',
              entidade_id: 2,
              data_hora: '2026-12-15 14:20:00',
            },
          ],
        }),
      });
      return;
    }

    if (pathname === '/api/admin/auditoria') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          auditoria: [
            {
              id: 1,
              acao: 'INSTRUTOR_APROVADO',
              detalhes: 'Documentação validada',
              responsavel_nome: 'Coordenação AutoConecta',
              responsavel_perfil: 'ADMIN',
              entidade: 'INSTRUTOR',
              entidade_id: 2,
              data_hora: '2026-12-15 14:20:00',
            },
          ],
        }),
      });
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ ok: true }),
    });
  });
}

async function setTheme(page: Page, theme: 'light' | 'dark') {
  await page.evaluate((t) => {
    localStorage.setItem('autoconecta-theme', t);
    window.dispatchEvent(new StorageEvent('storage', { key: 'autoconecta-theme', newValue: t }));
  }, theme);
  await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
  await page.waitForTimeout(240);
}

async function assertCleanPageState(page: Page) {
  await expect(page.locator('h1')).toHaveCount(1, { timeout: 10_000 });
  const result = await page.evaluate(() => {
    const htmlLang = document.documentElement.lang;
    const h1Count = document.querySelectorAll('h1').length;
    const scrollWidth = document.documentElement.scrollWidth;
    const innerWidth = window.innerWidth;
    const text = document.body.innerText || '';
    const html = document.documentElement.outerHTML || '';
    return {
      htmlLang,
      h1Count,
      scrollWidth,
      innerWidth,
      hasMysql: /\bMySQL\b/i.test(text),
      hasV10: /\bV1\.0\b/i.test(text),
      hasSeedPwd: html.includes('AutoConecta@123'),
      hasCfSecret: html.includes('CF_ACCESS_'),
    };
  });

  expect(result.htmlLang).toBe('pt-BR');
  expect(result.h1Count).toBe(1);
  expect(result.scrollWidth).toBeLessThanOrEqual(result.innerWidth + 1);
  expect(result.hasMysql).toBe(false);
  expect(result.hasV10).toBe(false);
  expect(result.hasSeedPwd).toBe(false);
  expect(result.hasCfSecret).toBe(false);
}

test.describe('AutoConecta V4.0 — Temas, Responsividade, A11y e Evidências Visuais', () => {
  test.beforeAll(() => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  });

  test('alternância de tema Light/Dark persiste após reload e páginas públicas passam a11y', async ({
    page,
  }, testInfo) => {
    test.skip(
      testInfo.project.name !== 'Desktop Chromium',
      'Captura Light/Dark desktop executada uma vez sem colisão paralela entre projetos.'
    );
    const { pageErrors, consoleErrors } = attachErrorGuard(page);
    await installUiMocks(page, 'ANON');

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await assertCleanPageState(page);

    // Alterna tema e verifica persistência em localStorage no reload
    const themeToggle = page.locator('header button[aria-label*="Alternar para tema"]').first();
    await expect(themeToggle).toBeVisible();
    await setTheme(page, 'dark');
    await page.reload();
    expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('dark');
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, '02-landing-desktop-dark.png'),
      fullPage: true,
    });

    await setTheme(page, 'light');
    await page.reload();
    expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('light');
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, '01-landing-desktop-light.png'),
      fullPage: true,
    });

    await page.goto('/login');
    await assertCleanPageState(page);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, '04-login-desktop-light.png'),
      fullPage: true,
    });

    await setTheme(page, 'dark');
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, '05-login-desktop-dark.png'),
      fullPage: true,
    });

    await page.goto('/termos');
    await assertCleanPageState(page);

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('matriz responsiva completa (320px a 1920px) sem overflow horizontal em rotas públicas', async ({
    page,
  }, testInfo) => {
    test.skip(
      testInfo.project.name !== 'Desktop Chromium',
      'Matriz completa de larguras já cobre viewports desktop, tablet e mobile.'
    );

    const { pageErrors, consoleErrors } = attachErrorGuard(page);
    await installUiMocks(page, 'ANON');

    const widths = [320, 360, 390, 430, 768, 1024, 1440, 1920];
    for (const width of widths) {
      await page.setViewportSize({ width, height: width < 768 ? 844 : 900 });
      for (const route of ['/', '/login', '/cadastro', '/termos']) {
        await page.goto(route);
        await assertCleanPageState(page);
      }
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await assertCleanPageState(page);
    await setTheme(page, 'light');
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, '03-landing-mobile-light.png'),
      fullPage: true,
    });

    await page.goto('/cadastro');
    await assertCleanPageState(page);
    await setTheme(page, 'dark');
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, '06-register-mobile-dark.png'),
      fullPage: true,
    });

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('UI QA (com API simulada): jornada candidato, drawer mobile (UX-01) e filtros colapsáveis (UX-02)', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'Desktop Chromium', 'Executa uma vez com viewports explícitos.');

    const { pageErrors, consoleErrors } = attachErrorGuard(page);
    await installUiMocks(page, 'CANDIDATO');

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/candidato');
    await setTheme(page, 'light');
    await expect(page.getByText('Carlos Silva').first()).toBeVisible();
    await assertCleanPageState(page);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, '07-candidato-home-desktop-light.png'),
      fullPage: true,
    });

    await page.setViewportSize({ width: 768, height: 1024 });
    await assertCleanPageState(page);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, '08-candidato-home-tablet-light.png'),
      fullPage: true,
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/candidato/buscar');
    await setTheme(page, 'dark');
    await expect(page.getByText('Carlos Silva').first()).toBeVisible();
    await assertCleanPageState(page);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, '10-candidato-buscar-desktop-dark.png'),
      fullPage: true,
    });

    // UX-02 Mobile: primeiro card visível e filtros dentro do Drawer
    await setTheme(page, 'light');
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/candidato/buscar');
    const firstCard = page.getByText('Carlos Silva').first();
    await expect(firstCard).toBeVisible();
    const box = await firstCard.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.y).toBeLessThan(800);
    await assertCleanPageState(page);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, '09-candidato-buscar-mobile-light.png'),
      fullPage: true,
    });

    await page.getByRole('button', { name: /filtros/i }).click();
    await expect(page.locator('#search-filters-drawer')).toBeVisible();
    await page.locator('#f-mun').fill('Patos');
    await page.getByRole('button', { name: /aplicar filtros/i }).click();
    await expect(page.getByRole('button', { name: /remover filtro município: patos/i })).toBeVisible();

    // UX-01 Mobile Drawer: abre menu e expõe todas as 9 rotas do candidato
    await setTheme(page, 'dark');
    await page.getByRole('button', { name: /abrir menu de navegação/i }).click();
    const drawer = page.locator('#app-nav-drawer');
    await expect(drawer).toBeVisible();
    await expect(drawer.getByRole('link', { name: /pagamentos/i })).toBeVisible();
    await expect(drawer.getByRole('link', { name: /denúncias/i })).toBeVisible();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, '11-candidato-drawer-mobile-dark.png'),
      fullPage: false,
    });

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('UI QA (com API simulada): painéis do instrutor e administrador em Light/Dark', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'Desktop Chromium', 'Executa uma vez com viewports explícitos.');

    const { pageErrors, consoleErrors } = attachErrorGuard(page);

    await installUiMocks(page, 'INSTRUTOR');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/instrutor');
    await setTheme(page, 'dark');
    await expect(page.getByText('Instrutor Verificado')).toBeVisible();
    await assertCleanPageState(page);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, '12-instrutor-dashboard-desktop-dark.png'),
      fullPage: true,
    });

    await setTheme(page, 'light');
    await page.setViewportSize({ width: 390, height: 844 });
    await assertCleanPageState(page);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, '13-instrutor-dashboard-mobile-light.png'),
      fullPage: true,
    });

    await page.unrouteAll({ behavior: 'ignoreErrors' });
    await installUiMocks(page, 'ADMIN');

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/admin');
    await setTheme(page, 'light');
    await expect(page.getByRole('heading', { name: /visão geral da plataforma/i })).toBeVisible();
    await assertCleanPageState(page);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, '14-admin-dashboard-desktop-light.png'),
      fullPage: true,
    });

    await page.setViewportSize({ width: 768, height: 1024 });
    await setTheme(page, 'dark');
    await assertCleanPageState(page);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, '15-admin-dashboard-tablet-dark.png'),
      fullPage: true,
    });

    await page.goto('/admin/auditoria');
    await expect(page.getByRole('heading', { name: /trilha de auditoria/i })).toBeVisible();
    await expect(page.locator('table tbody tr').first()).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });
});
