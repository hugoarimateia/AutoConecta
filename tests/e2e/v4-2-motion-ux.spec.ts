import { test, expect, type Page } from '@playwright/test';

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
];

function attachErrorGuard(page: Page) {
  const pageErrors: string[] = [];
  const consoleErrors: string[] = [];

  page.on('pageerror', (err) => pageErrors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const txt = msg.text();
      if (
        !txt.includes('status of 401') &&
        !txt.includes('status of 500') &&
        !txt.includes('status of 403')
      ) {
        consoleErrors.push(txt);
      }
    }
  });

  return { pageErrors, consoleErrors };
}

interface MockBehavior {
  role?: 'ANON' | 'CANDIDATO';
  instructorsDelayMs?: number;
  bookingsStatus?: number;
  bookingsList?: unknown[];
  paymentsStatus?: number;
  loginDelayMs?: number;
  loginErrorStatus?: number;
}

async function installMotionMocks(page: Page, behavior: MockBehavior = {}) {
  let current = {
    role: 'CANDIDATO' as 'ANON' | 'CANDIDATO',
    instructorsDelayMs: 0,
    bookingsStatus: 200,
    bookingsList: MOCK_BOOKINGS as unknown[],
    paymentsStatus: 200,
    loginDelayMs: 0,
    loginErrorStatus: 0,
    ...behavior,
  };

  await page.route('**/api/**', async (route) => {
    const url = new URL(route.request().url());
    const pathname = url.pathname;

    if (pathname === '/api/auth/me') {
      if (current.role === 'ANON') {
        await route.fulfill({
          status: 401,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'Não autenticado' }),
        });
        return;
      }
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          user: {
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
          csrfToken: 'v42-mock-csrf',
        }),
      });
      return;
    }

    if (pathname === '/api/auth/login') {
      if (current.loginDelayMs > 0) {
        await new Promise((r) => setTimeout(r, current.loginDelayMs));
      }
      if (current.loginErrorStatus >= 400) {
        await route.fulfill({
          status: current.loginErrorStatus,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'Credenciais inválidas para demonstração' }),
        });
        return;
      }
    }

    if (pathname === '/api/instrutores') {
      if (current.instructorsDelayMs > 0) {
        await new Promise((r) => setTimeout(r, current.instructorsDelayMs));
      }
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ instrutores: [MOCK_INSTRUCTOR_CARD] }),
      });
      return;
    }

    if (pathname === '/api/agendamentos') {
      if (current.bookingsStatus >= 400) {
        await route.fulfill({
          status: current.bookingsStatus,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'Falha simulada ao consultar agendamentos' }),
        });
        return;
      }
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ agendamentos: current.bookingsList }),
      });
      return;
    }

    if (pathname === '/api/pagamentos') {
      if (current.paymentsStatus >= 400) {
        await route.fulfill({
          status: current.paymentsStatus,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'Sessão expirada' }),
        });
        return;
      }
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          items: [],
          resumo: {},
          demo_mode: true,
          percentual_taxa: 10,
        }),
      });
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ items: [], mensagens: [], avaliacoes: [], denuncias: [] }),
    });
  });

  return {
    update(patch: Partial<MockBehavior>) {
      current = { ...current, ...patch };
    },
  };
}

test.describe('AutoConecta V4.2 — Motion Design System, Performance & UX States', () => {
  test('AppShell persistente preserva o mesmo DOM header/aside entre rotas autenticadas', async ({ page }) => {
    const { pageErrors, consoleErrors } = attachErrorGuard(page);
    await installMotionMocks(page, { role: 'CANDIDATO' });

    await page.goto('/candidato');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    await page.evaluate(() => {
      const hdr = document.querySelector('header');
      const aside = document.querySelector('aside');
      (window as unknown as Record<string, Element | null>).__v42Hdr = hdr;
      (window as unknown as Record<string, Element | null>).__v42Aside = aside;
    });

    await page.locator('a[href="/candidato/buscar"]:visible').first().click();
    await expect(page).toHaveURL(/\/candidato\/buscar/);
    await expect(page.getByText('Carlos Silva', { exact: true })).toBeVisible();

    const persistedAfterSearch = await page.evaluate(() => {
      const w = window as unknown as Record<string, Element | null>;
      return {
        sameHeader: document.querySelector('header') === w.__v42Hdr,
        sameAside:
          !w.__v42Aside || document.querySelector('aside') === w.__v42Aside,
      };
    });
    expect(persistedAfterSearch.sameHeader).toBe(true);
    expect(persistedAfterSearch.sameAside).toBe(true);

    await page.locator('a[href="/candidato/aulas"]:visible').first().click();
    await expect(page).toHaveURL(/\/candidato\/aulas/);
    await expect(page.getByText('Carlos Silva', { exact: true })).toBeVisible();

    const persistedAfterBookings = await page.evaluate(() => {
      const w = window as unknown as Record<string, Element | null>;
      return document.querySelector('header') === w.__v42Hdr;
    });
    expect(persistedAfterBookings).toBe(true);

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('Skeleton contextual aparece com aria-busy durante carregamento e é substituído por conteúdo real', async ({
    page,
  }) => {
    const { pageErrors, consoleErrors } = attachErrorGuard(page);
    await installMotionMocks(page, { role: 'CANDIDATO', instructorsDelayMs: 650 });

    await page.goto('/candidato/buscar');
    await expect(page.locator('[aria-busy="true"]').first()).toBeVisible();
    await expect(page.getByText('Carlos Silva')).toBeVisible();
    await expect(page.locator('[aria-busy="true"]')).toHaveCount(0);

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('ErrorState 500 recupera ao clicar em Tentar novamente e 401 exibe CTA para login', async ({
    page,
  }) => {
    const { pageErrors, consoleErrors } = attachErrorGuard(page);
    const controller = await installMotionMocks(page, {
      role: 'CANDIDATO',
      bookingsStatus: 500,
      paymentsStatus: 401,
    });

    await page.goto('/candidato/aulas');
    const retryBtn = page.getByRole('button', { name: /Tentar novamente/i });
    await expect(retryBtn).toBeVisible();

    controller.update({ bookingsStatus: 200 });
    await retryBtn.click();
    await expect(page.getByText('Praça Getúlio Vargas, Centro')).toBeVisible();

    const paymentsNav = page.locator('a[href="/candidato/pagamentos"]:visible').first();
    if ((await paymentsNav.count()) > 0) {
      await paymentsNav.click();
    } else {
      await page.goto('/candidato/pagamentos');
    }
    await expect(page).toHaveURL(/\/candidato\/pagamentos/);
    await expect(page.getByText(/Sessão/i).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /Entrar novamente/i })).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('EmptyState contextual exibe CTA funcional para buscar instrutores', async ({ page }) => {
    const { pageErrors, consoleErrors } = attachErrorGuard(page);
    await installMotionMocks(page, { role: 'CANDIDATO', bookingsList: [] });

    await page.goto('/candidato/aulas');
    const searchCta = page.getByRole('link', { name: /Buscar instrutores/i }).last();
    await expect(searchCta).toBeVisible();
    await searchCta.click();
    await expect(page).toHaveURL(/\/candidato\/buscar/);

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('Telas de autenticação exibem exatamente 1 logotipo visível e botão de login entra em estado busy', async ({
    page,
  }) => {
    const { pageErrors, consoleErrors } = attachErrorGuard(page);
    await installMotionMocks(page, {
      role: 'ANON',
      loginDelayMs: 400,
      loginErrorStatus: 401,
    });

    await page.goto('/login');
    await expect(page.locator('h1').first()).toBeVisible();
    const visibleLogos = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('img')).filter((img) => {
        if (typeof img.checkVisibility === 'function') {
          return img.checkVisibility();
        }
        const rect = img.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
      }).length;
    });
    expect(visibleLogos).toBe(1);

    await page.fill('#login-email', 'candidato@autoconecta.test');
    await page.fill('#login-password', 'SenhaTeste123!');
    const submitBtn = page.getByRole('button', { name: 'Entrar', exact: true });
    await submitBtn.click();
    await expect(page.locator('button[type="submit"][disabled], button[aria-busy="true"]').first()).toBeVisible();
    await expect(page.getByText(/Credenciais inválidas/i)).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('Drawer top-layer abre, fecha com Escape e restaura foco ao botão disparador em mobile', async ({
    page,
  }) => {
    const { pageErrors, consoleErrors } = attachErrorGuard(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await installMotionMocks(page, { role: 'CANDIDATO' });

    await page.goto('/candidato/buscar');
    const trigger = page.getByRole('button', { name: /Filtros/i });
    await expect(trigger).toBeVisible();
    await trigger.click();

    const drawer = page.locator('#search-filters-drawer');
    await expect(drawer).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();

    const activeInsideTrigger = await page.evaluate(
      () => document.activeElement?.textContent?.includes('Filtros') ?? false
    );
    expect(activeInsideTrigger).toBe(true);

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('Tema claro/escuro persiste após reload e prefers-reduced-motion funciona sem erros', async ({
    page,
  }) => {
    const { pageErrors, consoleErrors } = attachErrorGuard(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await installMotionMocks(page, { role: 'ANON' });

    await page.goto('/');
    const themeToggle = page.locator('header button[aria-label*="Alternar para tema"]').first();
    await expect(themeToggle).toBeVisible();
    const beforeTheme = await page.locator('html').getAttribute('data-theme');
    await themeToggle.click();
    const toggledTheme = await page.locator('html').getAttribute('data-theme');
    expect(toggledTheme).not.toBe(beforeTheme);

    await page.reload();
    const persistedTheme = await page.locator('html').getAttribute('data-theme');
    expect(persistedTheme).toBe(toggledTheme);

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('Matriz responsiva de 8 larguras (320px a 1920px) sem overflow horizontal ou erros', async ({
    page,
  }) => {
    const { pageErrors, consoleErrors } = attachErrorGuard(page);
    await installMotionMocks(page, { role: 'CANDIDATO' });

    const widths = [320, 360, 390, 768, 1024, 1280, 1440, 1920];
    for (const width of widths) {
      await page.setViewportSize({ width, height: 800 });
      for (const route of ['/', '/login', '/candidato']) {
        await page.goto(route);
        await expect(page.locator('h1').first()).toBeVisible();
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth + 1
        );
        expect(overflow, `Overflow horizontal em ${route} @ ${width}px`).toBe(false);
      }
    }

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });
});
