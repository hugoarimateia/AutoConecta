# Changelog — AutoConecta (UEPB)

Todas as entregas notáveis da infraestrutura e plataforma ficam documentadas neste arquivo.

## [4.0.0] — 2026-12-16 / 2026-12-17 UTC (Integrada em `develop` via PR `#2` e Homologada Online)

### Adicionado e Homologado em Staging (`bf0801c0-02eb-4224-b883-f40a0a90fbcf`)
- **Publicação Real em Homologação (`ac4cf5d` / `8b33422`):** PR `#2` integrado em `develop` (`8b33422`), correção de hierarquia de cabeçalho em `AppShell.tsx` (`ac4cf5d`) e deploy manual validado em `https://autoconecta-staging.hugo-arimateia.workers.dev` (`Version ID: bf0801c0-02eb-4224-b883-f40a0a90fbcf`, `5` secrets preservados, Hyperdrive `verify-full` e Supabase PostgreSQL 17 `ACTIVE_HEALTHY`).
- **Validação Real Sem Mocks:** `12/12` Playwright E2E (`autoconecta.spec.ts` Desktop + Mobile), `31/31` API/Segurança/Concorrência/Rate-Limit Recovery (`scripts/test-api.mjs`), `10/10` contas demo + `6` contas manuais preservadas (`verify:demo-accounts`), `24` rotas navegadas e `12` screenshots reais em `docs/evidencias/staging-v4/`.
- **Cloudflare Access `Service Auth` Validado:** requisições anônimas retornam `302` e Service Token retorna `200 OK` + `"database":"connected"`.
- **Design System V4.0 & Temas Light/Dark WCAG AA:** `frontend/index.html` com script anti-FOUC e `Plus Jakarta Sans`, `tokens.css`, `global.css`, `ThemeContext`, `ToastContext` e 17 módulos reutilizáveis em `frontend/src/components/ui/` (`BrandLogo`, `Button`, `Card`, `DashboardStat`, `DataTable`, `Drawer`, `FormControls`, `Stepper`, `Tabs`, `ThemeSwitcher`, etc.).
- **Ativos de Marca Oficiais (`4ff745c`):** pacote copiado em `docs/referencias-v4/` e logotipos transparentes RGBA (`logo-light-surface`, `logo-dark-surface`, `logo-pill-yellow`, `symbol-*`) e favicons em `frontend/public/`.
- **Landing Page & Fluxos Redesenhados (`dd40784`–`1ebac3f`):** nova `LandingPage.tsx` em `/`, `LoginPage.tsx` em 2 colunas, `RegisterPage.tsx` e `BookLessonPage.tsx` com `Stepper` de 3 etapas, `SearchInstructorsPage.tsx` com filtros colapsáveis em `Drawer` + `FilterChip` (`UX-02`), `AppShell.tsx` com drawer completo no mobile/tablet (`UX-01`), `DemoMap.tsx` por coordenadas relativas (`UX-07`) e `DataTable` com busca/paginação nos painéis admin (`UX-08`).
- **Suíte Visual/Responsiva (`0996ee6`):** `tests/e2e/v4-ui.spec.ts` com matriz de `320px` a `1920px`, persistência de temas e 15 evidências visuais em `docs/evidencias/ui-ux-v4/`.
- **Documentação V4.0:** `DESIGN_SYSTEM_V4.md`, `IDENTIDADE_VISUAL_V4.md`, `RELATORIO_IMPLEMENTACAO_V4.md` e `RELATORIO_TESTES_V4.md`.

### Alterado / Endurecido
- **Fase Zero Cloudflare Access (`a8e5083`):** removida injeção global de `extraHTTPHeaders` em `playwright.config.ts`; cabeçalhos `CF-Access-Client-Id` e `CF-Access-Client-Secret` restritos exclusivamente à origem HTTPS autorizada em `tests/e2e/helpers/access.ts`, `scripts/test-api.mjs` e `scripts/verify-demo-accounts.mjs`.
- **Copywriting (`UX-04`):** removidas todas as referências legadas a `MySQL` e `V1.0` em `frontend/src/`.

## [3.7.0-rc] — 2026-12-16 (Consolidação Final de Infraestrutura, PR `#1` em andamento)

### Adicionado
- Certificado oficial `prod-ca-2021.crt` (`CN=Supabase Root 2021 CA`) enviado para a Cloudflare (`UUID: 1a935ddd-eb22-4f98-9765-99ca61cb3727`) e Hyperdrive staging `e21409d1c3e64629bb91335844e15943` elevado para **`--sslmode verify-full`** mantendo `--caching-disabled` e role `autoconecta_app`.
- Suporte nativo a **Cloudflare Access Service Token** (`CF_ACCESS_CLIENT_ID` e `CF_ACCESS_CLIENT_SECRET`) em `playwright.config.ts`, `scripts/test-api.mjs`, `scripts/verify-demo-accounts.mjs`, `deploy-staging.yml` e `deploy-prod.yml`.
- [`docs/ROADMAP_UI_UX_V4.md`](./docs/ROADMAP_UI_UX_V4.md) e [`docs/RELATORIO_FINAL_INFRAESTRUTURA.md`](./docs/RELATORIO_FINAL_INFRAESTRUTURA.md).

### Corrigido
- [`.github/workflows/ci.yml`](./.github/workflows/ci.yml): eliminada auto-correspondência na varredura de segredos, adicionado reinício limpo da API Node entre `test:e2e`, `verify:demo-accounts` e `npm test`, e padronizado comando `vite preview` para execução no PR `#1`.

## [3.6.0-rc] — 2026-12-16 (Em homologação na branch `chore/cloud-integration`)

### Adicionado
- Auditoria completa de UI/UX em [`docs/UI_UX_AUDIT.md`](./docs/UI_UX_AUDIT.md) com 12 evidências visuais sanitizadas (`Desktop`, `Tablet`, `Mobile`) em `docs/evidencias/ui-ux/`.
- Simulação real em clone limpo e guia por sistema operacional em [`docs/VALIDACAO_NOVA_MAQUINA.md`](./docs/VALIDACAO_NOVA_MAQUINA.md).
- Relatório consolidado final de 30 pontos em [`docs/RELATORIO_FINAL_V3.6.md`](./docs/RELATORIO_FINAL_V3.6.md).
- Script [`scripts/verify-demo-accounts.mjs`](./scripts/verify-demo-accounts.mjs) (`npm run verify:demo-accounts`) para validar as 10 contas oficiais, RBAC e restrições RN01 (`PENDENTE` e `RECUSADO`).
- Script multiplataforma [`scripts/setup-local.mjs`](./scripts/setup-local.mjs) (`npm run setup:local`).

### Alterado / Endurecido
- [`backend/src/database/seed.ts`](./backend/src/database/seed.ts): parametrizado por perfil (`DEMO_ADMIN_PASSWORD`, `DEMO_CANDIDATE_PASSWORD`, `DEMO_INSTRUCTOR_PASSWORD`), preserva `senha_hash` de contas já existentes por padrão (requer `RESET_DEMO_PASSWORDS=true` para sobrescrever) e utiliza [`db-guard.ts`](./backend/src/database/db-guard.ts) contra produção/hosts remotos.
- [`backend/src/worker.ts`](./backend/src/worker.ts) e [`AuthRateLimiterDO`](./backend/src/durable-objects/auth-rate-limiter.do.ts): rate limiting fortemente consistente em Durable Object SQLite (Workers Free) com hashes SHA-256 (`cf-connecting-ip` + e-mail normalizado), `Retry-After` e fail-closed `503`.
- [`backend/src/config/database.ts`](./backend/src/config/database.ts) e [`backend/src/app.ts`](./backend/src/app.ts): reuso transacional de `ctx.pgClient` e middleware CORS em instância única.
- Workflows `.github/workflows/ci.yml`, `deploy-staging.yml` e `deploy-prod.yml` endurecidos (Playwright CI, `test:ratelimit`, correção de contexto do gate `STAGING_DEPLOY_ENABLED`).

## [3.5.0] — 2026-12-16
- Correção definitiva de `SEC-RATELIMIT` via `AuthRateLimiterDO` (`Version ID: 53b03837-5b73-4647-84d9-9b289de0ef08`).
- Instalação fixada de `@playwright/test@1.66.0` + Chromium headless (`12/12` aprovados) e `31/31` cenários API/segurança em staging.

## [3.4.0] — 2026-12-15
- Primeiro deploy full-stack funcional em homologação (`https://autoconecta-staging.hugo-arimateia.workers.dev`, `Version ID: 49dcb5c0-980c-4c97-b017-785903c11aef`), Hyperdrive `autoconecta-staging-db`, bucket privado `instructor-documents` e Edge Function `auth-hash`.

## [2.0.0] — 2026-12-15
- Migração arquitetural MariaDB → PostgreSQL 17 (`14` tabelas, `23` FKs, `btree_gist`, RLS), substituição de `multer` por `busboy`, remoção de senhas hardcoded e preparação Git/GitHub.

## [1.0.0] — Baseline Acadêmico
- Protótipo funcional local UEPB (React + Express + MariaDB XAMPP, regras RN01–RN07, US01–US17).
