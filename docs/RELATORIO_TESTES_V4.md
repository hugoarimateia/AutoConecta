# Relatório de Testes e Evidências — AutoConecta V4.0

**Data de execução:** 16/12/2026 (BRT) / 17/12/2026 (UTC)  
**Ambiente alvo homologado:** `https://autoconecta-staging.hugo-arimateia.workers.dev`  
**Commit publicado:** `ac4cf5d` (`develop`, após merge do PR `#2` `8b33422`)  
**Worker Version ID publicado:** `bf0801c0-02eb-4224-b883-f40a0a90fbcf` (Startup `74 ms`, bundle `3394.93 KiB / gzip 713.16 KiB`)

---

## 1. Validações Reais Executadas em Homologação (Sem Mocks)

| Verificação | Comando / Origem | Resultado Real Observado |
| :--- | :--- | :---: |
| **Cloudflare Access (`All traffic` + `Service Auth`)** | `fetch` HTTPS anônimo e com `CF_ACCESS_CLIENT_ID`/`SECRET` em `/api/health` | **APROVADO** — Anônimo `HTTP 302`; Service Token `HTTP 200 OK` (`"database":"connected"`). |
| **Smoke Checks pós-deploy (`bf0801c0`)** | `/api/health`, `/` e `/api/rota-inexistente-smoke` | **APROVADO** — `/api/health` `200 JSON`; `/` `200 HTML` com `index-CYn5AT-H.js`, `Plus+Jakarta+Sans` e `favicon`; API 404 retorna `404 application/json`. |
| **Playwright E2E Integrado (Staging Live)** | `$env:E2E_BASE_URL='https://autoconecta-staging.hugo-arimateia.workers.dev'; npx playwright test tests/e2e/autoconecta.spec.ts` | **APROVADO (`12 passed / 0 failed`)** — `6/6` Desktop Chromium + `6/6` Mobile Chromium contra Worker + Hyperdrive + PG 17 + `auth-hash` + Storage reais (sem mocks). |
| **Suíte API, Segurança, Concorrência & Rate Limit Recovery** | `$env:API_BASE_URL='https://autoconecta-staging.hugo-arimateia.workers.dev/api'; $env:VERIFY_RATELIMIT_RECOVERY='true'; node scripts/test-api.mjs` | **APROVADO (`31/31 PASS, 0 FAIL`)** — Inclui `INFRA-01/02`, `AUTH-01`, `SEC-CSRF`, `RN01-BLOCK`, `RN02-CONC` (`1x 200 + 1x 409`), `TA06.1` idempotente, `TA08.1/08.2` Storage + magic bytes, `TA14.1`, `TA16.1`, `TA17.1`, `SEC-RATELIMIT` (`429`, `Retry-After=6s`), `SEC-RATELIMIT-BYPASS` (`429`) e `SEC-RATELIMIT-RECOVERY` (`200` após `8s`). |
| **Contas Demonstrativas, RBAC e RN01 (Pós-Testes)** | `$env:API_BASE_URL='https://autoconecta-staging.hugo-arimateia.workers.dev/api'; npm run verify:demo-accounts` | **APROVADO (`10/10 [OK]`)** — `admin`, `candidato`, `candidato2`, `instrutor..instrutor5`, `pendente` (`CORRECAO_SOLICITADA`) e `recusado` (`RECUSADO`); `403` em `/admin/dashboard` para não-admins; `409` no agendamento para `PENDENTE`/`RECUSADO`. |
| **Preservação das Contas Manuais & Storage Privado** | Consulta autenticada `/api/admin/usuarios` e `/api/documentos/12/download` | **APROVADO** — `40` usuários totais em staging com **`6` contas manuais `@gmail.com` preservadas intactas** (`CANDIDATO` e `INSTRUTOR`); download autenticado Storage `200`, anônimo `401`. |
| **Navegação Real nas 24 Rotas + Temas Light/Dark** | Script Playwright real sem mocks contra `https://autoconecta-staging.hugo-arimateia.workers.dev` | **APROVADO (`24/24` rotas)** — Zero `pageerror`, zero `console.error` inesperado, `1` único `<h1>` por página, `0` ocorrências de `MySQL`/`V1.0`, zero overflow horizontal em `390px`, `768px` e `1440px`. |

---

## 2. Evidências Visuais Reais de Homologação (`docs/evidencias/staging-v4/`)

Capturados 12 screenshots reais diretamente da URL publicada (`bf0801c0-02eb-4224-b883-f40a0a90fbcf`) conectada ao Supabase PostgreSQL 17:
- Públicas / Auth: `01-staging-landing-desktop-light.png`, `02-staging-landing-desktop-dark.png`, `03-staging-login-desktop-light.png`, `04-staging-register-mobile-dark.png`
- Candidato: `05-staging-candidato-home-desktop-light.png`, `06-staging-candidato-buscar-mobile-light.png`, `07-staging-candidato-drawer-mobile-dark.png`
- Instrutor: `08-staging-instrutor-dashboard-desktop-dark.png`, `09-staging-instrutor-financeiro-tablet-light.png`
- Administrador: `10-staging-admin-dashboard-desktop-light.png`, `11-staging-admin-validacao-desktop-dark.png`, `12-staging-admin-auditoria-desktop-light.png`

---

## 3. Verificações Estáticas / UI Offline Anteriores (Complementares)

- `npm run typecheck`: `0` erros (`backend` e `frontend`).
- `npm run build`: `112` módulos Vite (`dist/assets/index-CYn5AT-H.js`, `26.57 kB` CSS).
- `npm run audit:all`: `0 vulnerabilities`.
- `npm run test:ratelimit`: `6/6` cenários determinísticos.
- [`tests/e2e/v4-ui.spec.ts`](../../tests/e2e/v4-ui.spec.ts) contra `vite preview` (`127.0.0.1:4173`, com mocks nas rotas autenticadas): `4 passed` (`Desktop Chromium`) e `4 skipped` (`Mobile Chromium`) + `15` evidências offline em `docs/evidencias/ui-ux-v4/`.
