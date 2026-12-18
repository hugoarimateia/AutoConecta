# Changelog — AutoConecta (UEPB)

Todas as entregas notáveis da infraestrutura e plataforma ficam documentadas neste arquivo.

## [4.2.0] — 2026-12-18 (Performance, Motion Design System, Estados de UX e Rollback Guard)

### Performance e Arquitetura Frontend
- **Code Splitting & AppShell Persistente (`frontend/vite.config.ts`, `frontend/src/routes/lazyPages.ts`, `frontend/src/routes/ProtectedRoute.tsx`, `frontend/src/App.tsx`, `frontend/src/components/AppShell.tsx`):** chunking por vendors (`vendor-react`, `vendor-router`) + lazy loading nas 30 rotas reduziu o JS inicial de `453.425 B` para `323.000 B` (`-28,8%` bruto / `-21,1%` gzip), mantendo sidebar e header montados entre sub-rotas autenticadas, com prefetch no *hover*/*focus* e deduplicação de `GET` simultâneos (`frontend/src/services/api.ts`).
- **Estabilidade visual e carregamento de marca (`BrandLogo.tsx`):** dimensões intrínsecas e carregamento dinâmico de `logo-pill-yellow.webp`; CLS na landing mobile reduzido de `0.1531` para `0.0001` e no login desktop de `0.0607` para `0.0000`.

### Motion Design System & UX States
- **Tokens e sistema de movimento (`tokens.css`, `motion.css`, `ThemeContext.tsx`):** animações em `transform`/`opacity` sob `prefers-reduced-motion: no-preference`, fades curtos para `reduce`, `<dialog>` top-layer com `@starting-style` + fallback `data-closing` e restauração de foco (`Modal.tsx`, `Drawer.tsx`, `utils/dialogMotion.ts`), além de transição escopada de tema (`260ms`).
- **Skeletons, Erros e Feedback (`Skeleton.tsx`, `Feedback.tsx`, `ToastContext.tsx`, `Button.tsx`, `utils/errors.ts`, `DataTable.tsx`):** 10+ skeletons contextuais em `25` telas e `BookingChatView`, preservação de dados visíveis com `<RefreshingBar />`, distinção entre falha de rede, sessão `401`, `403` e `5xx` com retry, deduplicação/limite de toasts e correção de logotipo único no desktop em `LoginPage`/`RegisterPage`.

### Segurança Operacional & Qualidade
- **Trava Cronológica de Rollback (`scripts/lib/release-utils.mjs`, `scripts/rollback-staging.mjs`, `scripts/test-rollback-guard.mjs`, `scripts/validate.mjs`, `.github/workflows/ci.yml`):** bloqueia rollbacks anteriores ao piso pós-rotação (`fd84e065-da41-4e94-b75d-bf05e62c3eba`) ou com cronologia desconhecida (*fail-closed*) sem comparação lexicográfica de UUIDs; validado por `npm run test:rollback-guard` (`6/6`).
- **Testes E2E & Documentação (`tests/e2e/v4-2-motion-ux.spec.ts`, `docs/MOTION_DESIGN_SYSTEM.md`, `docs/RELATORIO_PERFORMANCE_V4.2.md`, `docs/RELATORIO_V4.2.md`):** suíte Playwright expandida (`20 passed / 0 failed` entre `320px–1920px`), comparativo ANTES/DEPOIS e evidências visuais em `docs/evidencias/ui-ux-v4-2/`.

## [4.1.3] — 2026-12-17 (CI Real Aprovado no PR #4 e Rotação de Credenciais em Homologação)

### Segurança e Homologação (`staging`)
- **Rotação das 10 contas demonstrativas oficiais em `tuxqikpnzzpcnxkpupru`:** atualização atômica apenas dos hashes `bcrypt` (`10 rounds`) em `public.usuarios.senha_hash` com senhas CSPRNG exclusivas por perfil (armazenadas somente no `.env` e `DEMO_CREDENTIALS.local.md` ignorados pelo Git), preservando todos os `40` registros e `6` contas manuais sem executar `db:seed` ou resets.
- **Rotação de `JWT_SECRET` em `autoconecta-staging`:** gerou o `Version ID` **`fd84e065-da41-4e94-b75d-bf05e62c3eba`** (registrado como **piso mínimo seguro de rollback**; não utilizar `wrangler rollback` para versões anteriores). Validada invalidação imediata da sessão pré-rotação (`HTTP 401`), rejeição das senhas antigas (`401`), `verify:demo-accounts` (`10/10 [OK]`), CSRF (`403`), RBAC (`403`) e Storage privado (`401`/`403`/`200`).
- **Hardening de Rate Limiting em Node ([`backend/src/middlewares/ratelimit.middleware.ts`](backend/src/middlewares/ratelimit.middleware.ts)):** commit `9d24483` passa a usar `req.socket?.remoteAddress` no runtime Node direto, impedindo contorno do limite por `X-Forwarded-For` sobre `trust proxy`.

### CI/CD e Integração (`PR #4` → `develop` `6bad9ce`)
- **Execução real e aprovação de `.github/workflows/ci.yml`:** corrigido `vite preview` fora de `frontend/` (`91700a7`, após run `50173768474`) e `SEC-RATELIMIT-BYPASS` (`9d24483`, após run `50176958063`), obtendo **`15/15` etapas aprovadas** (`Playwright 16/16`, `verify:demo-accounts 10/10`, `test-api.mjs 30/30` e Workers dry-run) no run `50178134932` (PR `#4`) e `50178733299` (`develop`), com merge em `6bad9ce` e deploy de runtime `6bbd799f-e324-4356-a9ba-fbc475c1f402`.
- **Produção, visibilidade e acesso:** `main` (`49d56af`), `autoconecta-prod`, `jwwvzhmxciiyvfzscgjo` e `STAGING_DEPLOY_ENABLED=false` permanecem intocados; repositório segue `public` aguardando alteração manual pelo proprietário.

## [4.1.0] — 2026-12-17 (Consolidação da Automação Contínua, Hardening e Auditoria Pública)

### Corrigido e Endurecido
- **Fluxo `--continue-after-merge` e branches integradas ([`scripts/release-staging.mjs`](scripts/release-staging.mjs)):** corrigido bloqueio anterior quando a branch integrada estava atrás de `develop`; o script reconhece PRs já mergeados via `gh`/Git, sincroniza `develop` antes de rodar `npm run validate`, grava estado de pausa/falha em `.wrangler/staging-release-state.json` e verifica mudanças em `supabase/migrations/` e `supabase/functions/` em todo o diff da branch.
- **Verificação estrita de CI, anti-concorrência e idempotência ([`scripts/lib/release-utils.mjs`](scripts/lib/release-utils.mjs), [`scripts/deploy-staging.mjs`](scripts/deploy-staging.mjs)):** adicionado lock atômico (`.wrangler/staging-release.lock`), checagem de runs ativos em `deploy-staging.yml`, exigência explícita de conclusão `success` em `CI — Validação e Testes Integrados` (`ci.yml`, sem confundir `Supabase Preview SKIPPED` com aprovação) e prevenção de republicação desnecessária quando não há alterações em `backend/`, `frontend/`, `wrangler.jsonc` ou `package*.json` (`--force-redeploy` opcional).
- **Testes integrados com `.env` local seguro ([`scripts/test-api.mjs`](scripts/test-api.mjs)):** adicionado carregamento opcional de variáveis `DEMO_*_PASSWORD` do `.env` local (sem sobrescrever ambiente existente nem expor credenciais).
- **Auditoria de Segurança & Privacidade em Staging (`4d1271a8-a9c0-4e49-abbd-6932893c9ec0`):** validados ao vivo isolamento de e-mails/telefones nos endpoints públicos, bloqueio de cadastro `ADMIN` (`400`), RBAC backend `403` em `/api/admin/*` e Storage `401`/`403`; documentado em [`docs/SEGURANCA.md`](docs/SEGURANCA.md) procedimento seguro para futura rotação autorizada de `admin@autoconecta.test` + `JWT_SECRET`.

## [4.1.0-infra] — 2026-12-17 (Automação Contínua de Homologação e Fluxo de Release)

### Adicionado
- **Módulo compartilhado multiplataforma (`scripts/lib/release-utils.mjs`):** execução segura de subprocessos (`git`, `wrangler`, `npm`, `gh`) em Windows/Linux/macOS, parser JSONC seguro, mascaramento de secrets (`[REDACTED]`), bloqueio rígido contra execução em produção e registro de histórico de deploys em `.wrangler/staging-deploy-history.json`.
- **Comandos permanentes em `package.json`:**
  - `npm run validate` ([`scripts/validate.mjs`](scripts/validate.mjs)): varredura de segredos (código + `.env` + `frontend/dist`), `typecheck`, `build`, `audit:all`, `test:ratelimit` (`6/6`) e `wrangler deploy --env staging --dry-run`.
  - `npm run release:staging` ([`scripts/release-staging.mjs`](scripts/release-staging.mjs)): orquestra fluxo de 17 etapas em staging (checks Git, validação, commit seletivo sem `git add .`, push sem `--force`, PR/CI em `develop`, deploy staging e health check; suporta `--dry-run`, `--mode local|github-cd` e `--continue-after-merge`).
  - `npm run deploy:staging` ([`scripts/deploy-staging.mjs`](scripts/deploy-staging.mjs)): valida conta Cloudflare, 5 secrets, workspace limpo e `HEAD === origin/develop`, registra versão anterior e publica `--env staging` seguido de health check.
  - `npm run health:staging` ([`scripts/health-staging.mjs`](scripts/health-staging.mjs)): valida `/`, `/api/health` (`database: connected`), fallback SPA e 404 JSON com detecção adaptativa de Cloudflare Access (`200` público ou `Service Token` restrito à origem HTTPS).
  - `npm run rollback:staging` ([`scripts/rollback-staging.mjs`](scripts/rollback-staging.mjs)): lista versões, identifica a versão anterior, exige confirmação explícita (`CONFIRMAR`) e executa `wrangler rollback --env staging` (apenas Worker, sem reverter banco) seguido de `health:staging`.
- **Regras permanentes e guia contínuo:** [`GEMINI.md`](GEMINI.md), [`AGENTS.md`](AGENTS.md) e [`docs/FLUXO_DESENVOLVIMENTO_CONTINUO.md`](docs/FLUXO_DESENVOLVIMENTO_CONTINUO.md).

### Observações Operacionais e Segurança
- **Cloudflare Access em Staging:** verificado estado ao vivo em `https://autoconecta-staging.hugo-arimateia.workers.dev` com `GET /` e `GET /api/health` retornando `HTTP 200` anonimamente (acesso principal simplificado pelo proprietário; suporte a Service Token preservado para rotas/ambientes protegidos). Documentado alerta de risco sobre credencial demonstrativa administrativa previsível e preservação de contas manuais em URL pública.
- **Produção e GitHub Education:** `main` (`49d56af`), `autoconecta-prod`, `jwwvzhmxciiyvfzscgjo` e `STAGING_DEPLOY_ENABLED=false` permanecem intocados aguardando liberação do GitHub Student Developer Pack (`19/12/2026`).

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
