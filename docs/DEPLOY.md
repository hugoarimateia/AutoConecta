# Guia de Deploy — Cloudflare Workers, Hyperdrive e Supabase

Este guia descreve a criação e operação dos ambientes **Homologação (`staging`)** e **Produção (`production`)** utilizando exclusivamente **GitHub Actions + Cloudflare Workers (API + Static Assets + Durable Object SQLite) + Cloudflare Hyperdrive + Supabase (PostgreSQL + Storage + Edge Functions)**.

---

## 1. Arquitetura de Ambientes

| Recurso | Homologação (`staging`) | Produção (`production`) |
| :--- | :--- | :--- |
| **Branch GitHub** | `develop` | `main` |
| **Cloudflare Worker** | `autoconecta-staging` (`Version ID: fd84e065-da41-4e94-b75d-bf05e62c3eba`) | `autoconecta-prod` (**não publicado**) |
| **Durable Object** | `AuthRateLimiterDO` (`new_sqlite_classes`, tag `v1`) | `AuthRateLimiterDO` (`new_sqlite_classes`, tag `v1`) |
| **Hyperdrive Config** | `autoconecta-staging-db` (`e21409d1c3e64629bb91335844e15943`) | `autoconecta-prod-db` (`REPLACE_WITH_PROD_HYPERDRIVE_ID`) |
| **Projeto Supabase** | `tuxqikpnzzpcnxkpupru` | `jwwvzhmxciiyvfzscgjo` (**intocado**) |
| **Bucket Privado** | `instructor-documents` | `instructor-documents` |
| **`DEMO_MODE`** | `true` | `false` (forçado no código em `production`) |
| **Trigger de Deploy** | Automático no merge em `develop` (quando `STAGING_DEPLOY_ENABLED=true`) ou `workflow_dispatch` | Manual autorizado (`workflow_dispatch` em `main` com `confirm_backup_verified=YES`) |

---

## 2. Provisionamento e Hardening TLS

### 2.1. Supabase (Staging e Produção separados)

1. Projetos independentes: `tuxqikpnzzpcnxkpupru` (staging) e `jwwvzhmxciiyvfzscgjo` (produção).
2. Role de runtime `autoconecta_app` com `LOGIN`, privilégios mínimos (sem `BYPASSRLS`, `auditoria` append-only) e senha forte distinta por ambiente. **Não utilize `postgres` como credencial permanente do backend.**
3. Bucket privado `instructor-documents` (`public = false`) criado via migration.
4. Edge Function `auth-hash` implantada com segredo exclusivo por ambiente (`AUTH_HASH_INTERNAL_SECRET`):
   ```bash
   npx supabase functions deploy auth-hash --remote=<PROJECT_REF> --no-verify-jwt --use-api
   npx supabase secrets set AUTH_HASH_INTERNAL_SECRET=<SEGREDO_FORTE_DISTINTO> --project-ref <PROJECT_REF>
   ```

### 2.2. Cloudflare Hyperdrive com TLS `verify-full`

Conecte o Hyperdrive usando a **Direct Connection** do PostgreSQL (`db.<ref>.supabase.co:5432`) com usuário `autoconecta_app` e `--caching-disabled`.

- **Estado atual em staging (`e21409d1c3e64629bb91335844e15943`):** **`--sslmode verify-full` ATIVO**, validando assinatura da autoridade certificadora oficial do Supabase e identidade de hostname (`db.tuxqikpnzzpcnxkpupru.supabase.co`).
- **Certificado CA registrado na Cloudflare:** `supabase-root-2021-ca` (`UUID: 1a935ddd-eb22-4f98-9765-99ca61cb3727`, `CN=Supabase Root 2021 CA`, válido até `26/04/2031`).

#### Comandos de referência para futuros ambientes (ex.: Produção)

1. Baixe `prod-ca-2021.crt` no [Supabase Dashboard](https://supabase.com/dashboard) → **Database → Settings → SSL Configuration → Download certificate**.
2. Envie o certificado CA (caso ainda não exista na conta Cloudflare):
   ```bash
   npx wrangler cert upload certificate-authority --ca-cert ./prod-ca-2021.crt --name supabase-root-2021-ca
   ```
3. Atualize ou crie o Hyperdrive apontando para `<CA_CERT_UUID>`:
   ```bash
   npx wrangler hyperdrive update <HYPERDRIVE_ID> \
     --ca-certificate-id <CA_CERT_UUID> \
     --sslmode verify-full \
     --caching-disabled
   ```
4. Confirme `GET /api/health` (`HTTP 200`, `"database":"connected"`).

### 2.3. Secrets de Runtime no Cloudflare Workers

Configure secrets distintos por ambiente via Wrangler CLI (nunca em `wrangler.jsonc`):

```bash
npx wrangler secret put JWT_SECRET --env staging
npx wrangler secret put SUPABASE_SECRET_KEY --env staging
npx wrangler secret put FRONTEND_URL --env staging
npx wrangler secret put CORS_ALLOWED_ORIGINS --env staging
npx wrangler secret put AUTH_HASH_INTERNAL_SECRET --env staging
```

*(Variáveis não secretas como `SUPABASE_URL`, `AUTH_HASH_FUNCTION_URL`, `SUPABASE_STORAGE_BUCKET` e `DEMO_MODE` estão declaradas em [`wrangler.jsonc`](../wrangler.jsonc)).*

---

## 3. GitHub Actions e Segurança Operacional

- **URL ativa de homologação:** `https://autoconecta-staging.hugo-arimateia.workers.dev`
- `.github/workflows/ci.yml`: executa **sem secrets privilegiados** em PRs para `develop` e `main` (`install:all`, `audit:all`, varredura de segredos, `typecheck`, `build`, `test:ratelimit`, Postgres 17 + migrations + seed + Playwright E2E + `test-api.mjs` + `wrangler deploy --dry-run`).
- `.github/workflows/deploy-staging.yml`: avalia `vars.STAGING_DEPLOY_ENABLED` dentro de um step (`id: gate`) já no contexto do Environment `staging`, garantindo que variáveis de Environment sejam resolvidas corretamente, aplicando migrations antes do Worker, publicando `auth-hash` e `autoconecta-staging` (registrando Commit SHA e Worker Version ID no resumo) e rodando smoke tests pós-deploy (incluindo headers opcionais `CF-Access-Client-Id` e `CF-Access-Client-Secret`). **Não executa `db:seed` nem sobrescreve senhas existentes** durante novos deploys.
- **Proteção da URL de Homologação (`Cloudflare Access` + Service Token):**
  1. No **Cloudflare Zero Trust Dashboard → Access → Service Auth → Service Tokens**, crie um *Service Token* (`autoconecta-staging-automation`) e guarde `CF_ACCESS_CLIENT_ID` e `CF_ACCESS_CLIENT_SECRET` fora do Git.
  2. Em **Zero Trust → Access → Applications → Add an application → Self-hosted** (ou **Workers & Pages → `autoconecta-staging` → Settings → Domains & Routes → Enable Cloudflare Access**), proteja `autoconecta-staging.hugo-arimateia.workers.dev` com duas regras:
     - **Allow (Humanos):** e-mails autorizados da equipe/UEPB (`hugo.arimateia@aluno.uepb.edu.br`, orientador/colegas).
     - **Service Auth (Automação):** regra exigindo o *Service Token* criado acima (para Playwright, `test-api.mjs`, `verify-demo-accounts.mjs` e smoke tests CI enviando `CF-Access-Client-Id` + `CF-Access-Client-Secret`).
  3. Valide primeiro com o Service Token antes de restringir totalmente a aplicação.
- **Mantenha Workers Builds nativo desativado** na Cloudflare para que não haja corrida entre deploys do Cloudflare Git e do GitHub Actions ou CLI autenticada.

### 3.1. Automação Contínua de Homologação (V4.1+)

Para padronizar validação, deploy, health check e rollback em Windows, Linux e macOS sem depender de comandos ad hoc:

```bash
npm run validate                                                # Segredos + typecheck + build + audit + ratelimit + dry-run staging
npm run release:staging -- --files <arq1,arq2> --message "..."  # Fluxo completo (lock -> commit seletivo -> PR/CI real -> develop -> deploy idempotente + health)
npm run deploy:staging                                          # Publica --env staging de develop sincronizada/revisada (skip automático se sem mudança de runtime; --force-redeploy força)
npm run health:staging                                          # Valida /, /api/health (database=connected), SPA fallback e 404 JSON
npm run rollback:staging                                        # Restaura versão anterior do Worker após confirmação explícita (não altera DB)
```

Consulte detalhes em [`docs/FLUXO_DESENVOLVIMENTO_CONTINUO.md`](./FLUXO_DESENVOLVIMENTO_CONTINUO.md) e [`AGENTS.md`](../AGENTS.md). O histórico local, a trava contra deploys simultâneos e o estado de retomada ficam em `.wrangler/staging-deploy-history.json`, `.wrangler/staging-release.lock` e `.wrangler/staging-release-state.json` (não versionados).

---

## 4. Procedimento de Rollback (Staging e Produção)

1. **Rollback imediato do Worker (sem alterar banco — atenção ao piso de segurança V4.1.3):**
   ```bash
   # Modo assistido (identifica a versão anterior, exige confirmação "CONFIRMAR" e valida health:staging)
   npm run rollback:staging

   # Ou especifique o Version ID desejado (igual ou posterior ao piso mínimo seguro)
   npm run rollback:staging -- --version fd84e065-da41-4e94-b75d-bf05e62c3eba
   ```
   > **Piso mínimo seguro de rollback após rotação de `JWT_SECRET` (V4.1.3):** o `Version ID` **`fd84e065-da41-4e94-b75d-bf05e62c3eba`** (`2026-12-17T23:07:09Z`) incorpora a rotação criptográfica de `JWT_SECRET`. Como versões anteriores do Worker na Cloudflare mantêm o snapshot antigo dos secrets (ex.: `6bbd799f-e324-4356-a9ba-fbc475c1f402`, `4d1271a8-a9c0-4e49-abbd-6932893c9ec0`, `bf0801c0-02eb-4224-b883-f40a0a90fbcf`, `53b03837-5b73-4647-84d9-9b289de0ef08`), **não execute** `wrangler rollback` para versões anteriores a `fd84e065-da41-4e94-b75d-bf05e62c3eba`. Para reverter código preservando o `JWT_SECRET` rotacionado, utilize **`git revert <SHA>` + `npm run deploy:staging`**.
2. **Rollback no Git / GitHub:**
   ```bash
   git revert <COMMIT_PROBLEMATICO>
   git push origin develop
   ```
   *(Nunca utilizar `git push --force` nem `supabase db reset` em ambientes compartilhados).*
3. **Banco de Dados:** novas migrations devem sempre ser aditivas ou acompanhadas de backup prévio; em emergência, restaurar snapshot/backup antes de executar `UPDATE`/`ALTER` corretivo via nova migration versionada.
