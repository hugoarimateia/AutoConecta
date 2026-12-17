# Fluxo Contínuo de Desenvolvimento, Validação e Deploy em Homologação — AutoConecta (V4.1+)

Este documento descreve o fluxo permanente estabelecido na **V4.1** para evoluções incrementais no **AutoConecta** sem exigir comandos manuais repetitivos ao final de cada tarefa, mantendo **produção 100% protegida** e seguindo a arquitetura **GitHub + GitHub Actions + Cloudflare Workers + Hyperdrive + Supabase**.

---

## 1. Visão Geral do Ciclo Contínuo

```text
Solicitação do Proprietário
   │
   ▼
Nova branch a partir de develop (feature/*, fix/* ou chore/*)
   │
   ▼
Implementação técnica + revisão local
   │
   ▼
npm run validate  ──(falhou?)──► Corrige antes de versionar
   │ OK
   ▼
npm run release:staging -- --files <...> --message "<tipo>(escopo): resumo"
   ├─► Commit seletivo (sem `git add .`) + git push (sem `--force`)
   ├─► PR para develop + CI GitHub Actions (Postgres 17 + Playwright + API)
   │     └─► Se `gh` não autenticado ou revisão pendente: pausa controlada com link do PR
   ├─► Pós-merge em develop: `git checkout develop && git pull --ff-only origin develop`
   ├─► Deploy exclusivo `--env staging` (`autoconecta-staging`, preserva secrets/Hyperdrive)
   └─► `npm run health:staging` (GET /, /api/health, SPA fallback, 404 JSON)
```

> **Regra de ouro:** não se executa deploy a cada salvamento de arquivo, e sim ao final de cada tarefa concluída e validada.

---

## 2. Catálogo dos Comandos Permanentes

| Comando | Script | Finalidade |
| :--- | :--- | :--- |
| `npm run validate` | [`scripts/validate.mjs`](../scripts/validate.mjs) | Roda varredura de segredos (código + `.env` + `frontend/dist`), `typecheck`, `build`, `audit:all`, `test:ratelimit` (`6/6`) e `wrangler deploy --env staging --dry-run`. |
| `npm run release:staging` | [`scripts/release-staging.mjs`](../scripts/release-staging.mjs) | Orquestra o ciclo completo de 17 etapas em staging. Aceita `--dry-run`, `--files`, `--message`, `--pr-title`, `--mode local\|github-cd` e `--continue-after-merge`. |
| `npm run deploy:staging` | [`scripts/deploy-staging.mjs`](../scripts/deploy-staging.mjs) | Confirma conta Cloudflare, secrets, workspace limpo e `HEAD === origin/develop`, registra versão anterior em `.wrangler/staging-deploy-history.json`, publica `--env staging` e valida `health:staging`. Aceita `--dry-run`. |
| `npm run health:staging` | [`scripts/health-staging.mjs`](../scripts/health-staging.mjs) | Valida conteúdo de `/`, `/api/health` (`status=ok`, `database=connected`), fallback SPA e 404 JSON com timeout (`10s`), retries e suporte adaptativo a Cloudflare Access. |
| `npm run rollback:staging` | [`scripts/rollback-staging.mjs`](../scripts/rollback-staging.mjs) | Lista versões de `autoconecta-staging`, identifica a versão estável anterior (ou `--version <uuid>`), exige digitar `CONFIRMAR`, reverte apenas o Worker e valida `health:staging`. |

Todos os scripts compartilham [`scripts/lib/release-utils.mjs`](../scripts/lib/release-utils.mjs), funcionam em **Windows, Linux e macOS**, mascaram secrets com `[REDACTED]` e bloqueiam com código de saída `2` qualquer referência a `production`, `autoconecta-prod`, `jwwvzhmxciiyvfzscgjo` ou `main`.

---

## 3. Escopo de Testes (Unitários/Estáticos vs Integrados)

- **Validação rápida local (`npm run validate`):** verifica segurança estática, TypeScript, bundle Vite/Workers, vulnerabilidades de dependências (`audit:all`) e lógica determinística do rate limiter (`test:ratelimit`). **Não utiliza mocks para fingir validação de banco ou API.**
- **Validação integrada completa (PostgreSQL 17 real):**
  - No GitHub Actions (`.github/workflows/ci.yml`): sobe `postgres:17-alpine`, aplica `supabase/migrations/`, verifica privilégios da role `autoconecta_app`, executa seed descartável, Playwright E2E headless (`Desktop` + `Mobile`) e suíte REST/RN01–RN07 (`scripts/test-api.mjs`).
  - Em homologação online (quando necessário após alterações funcionais/visuais): executa testes E2E/API/smoke contra `https://autoconecta-staging.hugo-arimateia.workers.dev` com dados controlados, preservando contas oficiais e manuais.

---

## 4. Transição do Deploy Automático (GitHub Education em 19/12/2026)

1. **Modalidade atual (`--mode local`, `STAGING_DEPLOY_ENABLED=false`):**
   - Enquanto os benefícios do GitHub Student Developer Pack não são liberados (`19/12/2026`), secrets administrativos de deploy não ficam expostos para deploy automático irrestrito em repositórios sem proteções completas do GitHub Pro.
   - O CI valida os PRs automaticamente e o agente/proprietário publica staging pelo terminal autenticado via `npm run deploy:staging` ou `npm run release:staging`.
   - **Cloudflare Workers Builds nativo permanece desativado** em qualquer fase.
2. **Modalidade futura (`--mode github-cd`, `STAGING_DEPLOY_ENABLED=true`):**
   - Após `19/12/2026`, com regras de proteção em `develop`/`main` e revisões configuradas no Environment `staging` do GitHub, basta acionar `npm run release:staging -- --mode github-cd`, que aguardará `deploy-staging.yml` e rodará `npm run health:staging`, garantindo **um único publicador** sem deploys concorrentes.

---

## 5. Mudanças de Banco, `auth-hash` e Procedimento de Rollback

- **Migrations e Edge Functions não rodam automaticamente em `deploy:staging`:** alterações em `supabase/migrations/*` ou `supabase/functions/auth-hash/*` são bloqueadas por padrão em `release:staging` (exigindo `--ack-db-change` após backup prévio, validação SQL/dry-run e coordenação explícita com o proprietário).
- **Rollback do Worker não reverte banco:** `npm run rollback:staging` restaura rapidamente o código/assets do Worker `autoconecta-staging` registrado em `.wrangler/staging-deploy-history.json`, mas **jamais** altera schema ou dados no PostgreSQL (`tuxqikpnzzpcnxkpupru`). Se uma versão anterior for incompatível com uma migration aplicada ou anterior à migration `v1` de Durable Objects (`AuthRateLimiterDO`), utilize `git revert` + novo deploy e migrations aditivas (*Expand-Contract*).

---

## 6. Segurança e Cloudflare Access na Homologação

- `health-staging.mjs` detecta automaticamente se `https://autoconecta-staging.hugo-arimateia.workers.dev` está público (`HTTP 200` anônimo) ou protegido por Cloudflare Access (`302`/`401`/`403`), anexando `CF-Access-Client-Id` / `CF-Access-Client-Secret` **somente** quando necessário e **exclusivamente** para a origem HTTPS exata (`redirect: 'manual'`).
- **Atenção operacional quando o Access está desativado na URL principal:** como `DEMO_MODE=true` e existem contas demonstrativas padronizadas (incluindo perfil `ADMIN`) além de contas manuais com e-mails reais no banco staging, mantenha proteção forte de senha administrativa ou reative Cloudflare Access para `/admin` caso a URL passe a ser divulgada amplamente.
