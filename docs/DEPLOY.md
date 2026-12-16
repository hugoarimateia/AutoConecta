# Guia de Deploy — Cloudflare Workers, Hyperdrive e Supabase

Este guia descreve a criação e operação dos ambientes **Homologação (`staging`)** e **Produção (`production`)** utilizando exclusivamente **GitHub Actions + Cloudflare Workers (API + Static Assets + Durable Object SQLite) + Cloudflare Hyperdrive + Supabase (PostgreSQL + Storage + Edge Functions)**.

---

## 1. Arquitetura de Ambientes

| Recurso | Homologação (`staging`) | Produção (`production`) |
| :--- | :--- | :--- |
| **Branch GitHub** | `develop` | `main` |
| **Cloudflare Worker** | `autoconecta-staging` (`Version ID: 53b03837-5b73-4647-84d9-9b289de0ef08`) | `autoconecta-prod` (**não publicado**) |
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

### 2.2. Cloudflare Hyperdrive e Upgrade de TLS para `verify-full`

Conecte o Hyperdrive usando a **Direct Connection** do PostgreSQL (`db.<ref>.supabase.co:5432`) com usuário `autoconecta_app` e `--caching-disabled`.

- **Estado atual em staging (`e21409d1c3e64629bb91335844e15943`):** `--sslmode require` operacional.
- **Motivo do bloqueio de `verify-full` até o momento:** o Cloudflare Hyperdrive exige `--ca-certificate-id <UUID>` pré-carregado na conta (`[code: 2007]` se omitido), e o arquivo oficial `prod-ca-2021.crt` do Supabase precisa ser baixado via sessão web autenticada no painel do projeto.

#### Procedimento Exato Para Elevar Staging para `--sslmode verify-full`

1. Acesse o [Supabase Dashboard](https://supabase.com/dashboard) → projeto `tuxqikpnzzpcnxkpupru` → **Database → Settings → SSL Configuration → Download certificate** (`prod-ca-2021.crt`).
2. Faça o upload do certificado CA para a conta Cloudflare (`487c35a4b62c1de6169557f2e06528e9`):
   ```bash
   npx wrangler cert upload certificate-authority --ca-cert ./prod-ca-2021.crt --name supabase-staging-ca
   ```
3. Copie o `<CA_CERT_UUID>` retornado (ou consulte com `npx wrangler cert list`) e atualize o Hyperdrive existente mantendo ID, usuário e cache desabilitado:
   ```bash
   npx wrangler hyperdrive update e21409d1c3e64629bb91335844e15943 \
     --ca-certificate-id <CA_CERT_UUID> \
     --sslmode verify-full
   ```
4. Confirme a conexão real em `https://autoconecta-staging.hugo-arimateia.workers.dev/api/health` (`HTTP 200`, `"database":"connected"`).

> **Nunca** desabilite a verificação de certificado nem trate `--sslmode require` como equivalente a `verify-full`.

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
- `.github/workflows/deploy-staging.yml`: avalia `vars.STAGING_DEPLOY_ENABLED` dentro de um step (`id: gate`) já no contexto do Environment `staging`, garantindo que variáveis de Environment sejam resolvidas corretamente, aplicando migrations antes do Worker, publicando `auth-hash` e `autoconecta-staging` (registrando Commit SHA e Worker Version ID no resumo) e rodando smoke tests pós-deploy. **Não executa `db:seed` nem sobrescreve senhas existentes** durante novos deploys.
- **Proteção da URL de Homologação (`Cloudflare Access`):** como `autoconecta-staging` mantém `DEMO_MODE=true` e contas demonstrativas de homologação, ative **Cloudflare Access (Zero Trust Free)** em **Cloudflare Dashboard → Workers & Pages → `autoconecta-staging` → Settings → Domains & Routes → `workers.dev` → Enable Cloudflare Access**, limitando o acesso aos e-mails da equipe/banca (e adicionando *Service Token* para smoke tests automatizados caso necessário).
- **Mantenha Workers Builds nativo desativado** na Cloudflare para que não haja corrida entre deploys do Cloudflare Git e do GitHub Actions.

---

## 4. Procedimento de Rollback (Staging e Produção)

1. **Rollback imediato do Worker (sem alterar banco):**
   ```bash
   npx wrangler deployments list --env staging
   npx wrangler rollback <VERSION_ID_ESTAVEL> --env staging
   ```
   *(Ex.: versão anterior registrada `49dcb5c0-980c-4c97-b017-785903c11aef` antes de `53b03837-5b73-4647-84d9-9b289de0ef08` — atenção para compatibilidade da migration `v1` do Durable Object antes de reverter código).*
2. **Rollback no Git / GitHub:**
   ```bash
   git revert <COMMIT_PROBLEMATICO>
   git push origin develop
   ```
   *(Nunca utilizar `git push --force` nem `supabase db reset` em ambientes compartilhados).*
3. **Banco de Dados:** novas migrations devem sempre ser aditivas ou acompanhadas de backup prévio; em emergência, restaurar snapshot/backup antes de executar `UPDATE`/`ALTER` corretivo via nova migration versionada.
