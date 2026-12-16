# Relatório de Testes e Evidências — AutoConecta V4.0

**Data de execução:** 16/12/2026  
**Branch:** `feature/v4-design-system` (`0996ee6` antes do commit de documentação)

---

## 1. Resumo das Verificações Executadas

| Verificação | Comando | Resultado Observado | Observações / Escopo |
| :--- | :--- | :---: | :--- |
| **Typecheck (Backend + Frontend)** | `npm run typecheck` | **APROVADO** (`0` erros) | Verificação estrita `tsc --noEmit` pós-edições de UI. |
| **Build de Produção** | `npm run build` | **APROVADO** (`6.03s`, `112` módulos) | `frontend/dist` gerado (`CSS 26.57 kB`, `JS 453.38 kB` gzip `132.69 kB`). |
| **Auditoria de Dependências** | `npm run audit:all` | **APROVADO** (`0 vulnerabilities`) | Raiz, `backend` e `frontend` sem vulnerabilidades `high`/`critical`. |
| **Rate Limiting Determinístico** | `npm run test:ratelimit` | **APROVADO** (`6/6` cenários) | `scripts/test-rate-limit.mjs`. |
| **Wrangler Dry-Run** | `npm run deploy:dry-run` | **APROVADO** (`3394.93 KiB / gzip 713.16 KiB`) | Confirma `ASSETS`, `AUTH_RATE_LIMITER`, `AUTH_RATE_LIMITER_DO` sem publicar remotamente. |
| **Varredura de Segredos no Bundle** | `Select-String` em `frontend/dist` | **APROVADO** (`0` ocorrências) | Nenhum token `CF_ACCESS`, `SUPABASE_SECRET`, `JWT_SECRET` ou senha presente no bundle. |
| **Varredura de Copy Legado** | `Select-String` em `frontend/src` | **APROVADO** (`0` ocorrências) | Nenhuma ocorrência de `MySQL` ou `V1.0`. |
| **Playwright V4 UI/Responsivo/A11y** | `$env:E2E_BASE_URL='http://127.0.0.1:4173'; npx playwright test tests/e2e/v4-ui.spec.ts` | **APROVADO** (`4 passed`, `4 skipped` no Mobile Chromium) | Executado contra `vite preview` em `127.0.0.1:4173`. Rotas autenticadas da QA visual usaram **mocks via `page.route('**/api/**')`** pois PostgreSQL local está inativo e Access em staging retorna `403`. |
| **Sonda Cloudflare Access (Staging)** | `fetch` HTTPS anônimo e com Service Token `.env` | **PENDENTE NO PAINEL** (`ANON_HEALTH: 302`, `SVC_HEALTH: 403`) | `All traffic` ativo; falta criar/vincular política `AutoConecta - Automation` (`Service Auth`) no Cloudflare Zero Trust Dashboard. |
| **E2E / API Live contra Staging** | `scripts/test-api.mjs` / `autoconecta.spec.ts` | **BLOQUEADO EXTERNAMENTE** | Não executado remotamente devido a `403` no Cloudflare Access e ausência de banco local ativo nesta máquina (`5432`/`3306` fechadas). |

> **Transparência metodológica:** os 4 testes aprovados em `tests/e2e/v4-ui.spec.ts` validam **exclusivamente renderização, temas Light/Dark, persistência em `localStorage`, ausência de overflow (`320px` a `1920px`), acessibilidade básica, `Drawer` mobile, filtro `Drawer` de busca e zero erros de console** com respostas `/api/*` simuladas para os painéis autenticados; eles **não** substituem testes integrados contra PostgreSQL/Worker real, que permanecem condicionados à liberação do Access em staging ou execução no CI (`ci.yml`).

---

## 2. Cobertura Responsiva & Evidências Visuais (`docs/evidencias/ui-ux-v4/`)

Capturados 15 screenshots completos e inspecionados visualmente:
- Landing Page: `01-landing-desktop-light.png`, `02-landing-desktop-dark.png`, `03-landing-mobile-light.png`
- Autenticação: `04-login-desktop-light.png`, `05-login-desktop-dark.png`, `06-register-mobile-dark.png`
- Candidato: `07-candidato-home-desktop-light.png`, `08-candidato-home-tablet-light.png`, `09-candidato-buscar-mobile-light.png`, `10-candidato-buscar-desktop-dark.png`, `11-candidato-drawer-mobile-dark.png`
- Instrutor: `12-instrutor-dashboard-desktop-dark.png`, `13-instrutor-dashboard-mobile-light.png`
- Administrador: `14-admin-dashboard-desktop-light.png`, `15-admin-dashboard-tablet-dark.png`

Durante o QA visual, dois defeitos reais foram identificados e corrigidos antes da aprovação final:
1. Overflow horizontal em `320px` em `/termos` (`scrollWidth: 434` vs `innerWidth: 320`) causado por `white-space: nowrap` em `.chip, .ac-badge` e ausência de `min-width: 0` em itens de grid (`global.css`), corrigido e revalidado com `0` overflows em `320, 360, 390, 430, 768, 1024, 1440, 1920`.
2. Estiramento de badges em CSS Grid na Landing Page, corrigido com `width: fit-content` em `.chip, .ac-badge` (`global.css`) e confirmado na nova captura `01-landing-desktop-light.png`.
