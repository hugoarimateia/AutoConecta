# Guia de Deploy — Cloudflare Workers, Hyperdrive e Supabase

Este guia descreve a criação e operação dos ambientes **Homologação (`staging`)** e **Produção (`production`)** utilizando exclusivamente **GitHub Actions + Cloudflare Workers (API + Static Assets) + Cloudflare Hyperdrive + Supabase (PostgreSQL + Storage + Edge Functions)**.

---

## 1. Arquitetura de Ambientes

| Recurso | Homologação (`staging`) | Produção (`production`) |
| :--- | :--- | :--- |
| **Branch GitHub** | `develop` | `main` |
| **Cloudflare Worker** | `autoconecta-staging` | `autoconecta-prod` |
| **Hyperdrive Config** | `autoconecta-staging-db` | `autoconecta-prod-db` |
| **Projeto Supabase** | `autoconecta-staging` | `autoconecta-prod` |
| **Bucket Privado** | `instructor-documents` | `instructor-documents` |
| **`DEMO_MODE`** | `true` | `false` |
| **Trigger de Deploy** | Automático no merge em `develop` | Manual autorizado (`workflow_dispatch` em `main`) |

---

## 2. Provisionamento Inicial (Realizado pelo Proprietário)

### 2.1. Supabase (Staging e Produção separados)

1. Crie dois projetos independentes no painel do Supabase: `autoconecta-staging` e `autoconecta-prod`.
2. Crie um usuário PostgreSQL de privilégios mínimos para runtime (conforme template comentado em `supabase/migrations/20261215000002_storage_and_least_privilege.sql`), gerando senha forte distinta por ambiente. **Não utilize o usuário `postgres` como credencial permanente do backend.**
3. Confirme que o bucket privado `instructor-documents` foi criado pelas migrations (público = `false`).
4. Caso opte por **Alternativa A** na autenticação (delegar hashing `bcryptjs` para fora dos 10 ms de CPU do plano Workers Free), implante a Edge Function:
   ```bash
   supabase functions deploy auth-hash --project-ref <PROJECT_REF> --no-verify-jwt
   supabase secrets set AUTH_HASH_INTERNAL_SECRET=<SEGREDO_FORTE_DISTINTO> --project-ref <PROJECT_REF>
   ```
   *(A função valida autenticação interna via `X-Internal-Auth` com comparação constante `timingSafeEqual`.)*

### 2.2. Cloudflare Hyperdrive

Conecte o Hyperdrive usando a **Direct Connection String** do PostgreSQL do Supabase (com usuário `autoconecta_app` e `sslmode=require`), e **não** o endpoint Supavisor. No Cloudflare Hyperdrive, `--sslmode verify-full` exige UUID de CA customizado (`--ca-certificate-id`); para conexão gerenciada Supabase utiliza-se `--sslmode require` com cache desabilitado (`--caching-disabled`):

```bash
# Homologação (já provisionado: e21409d1c3e64629bb91335844e15943)
npx wrangler hyperdrive create autoconecta-staging-db \
  --origin-host="db.tuxqikpnzzpcnxkpupru.supabase.co" \
  --origin-port=5432 \
  --database="postgres" \
  --origin-user="autoconecta_app" \
  --origin-password="<SENHA_FORTE_AUTOCONECTA_APP>" \
  --caching-disabled \
  --sslmode=require

# Produção (executar somente mediante autorização de produção)
npx wrangler hyperdrive create autoconecta-prod-db \
  --origin-host="db.jwwvzhmxciiyvfzscgjo.supabase.co" \
  --origin-port=5432 \
  --database="postgres" \
  --origin-user="autoconecta_app" \
  --origin-password="<SENHA_FORTE_AUTOCONECTA_APP_PROD>" \
  --caching-disabled \
  --sslmode=require
```

> **Consistência transacional:** O cache do Hyperdrive deve permanecer **desabilitado** (`--caching-disabled`) para não servir dados desatualizados em autenticação, agendamentos, pagamentos e auditoria.

Após criar o recurso de produção futuramente, substitua `REPLACE_WITH_PROD_HYPERDRIVE_ID` em [`wrangler.jsonc`](../wrangler.jsonc) mantendo o ID de staging (`e21409d1c3e64629bb91335844e15943`).

### 2.3. Secrets de Runtime no Cloudflare Workers

Configure secrets distintos por ambiente via CLI autenticada (nunca em `wrangler.jsonc`):

```bash
npx wrangler secret put JWT_SECRET --env staging
npx wrangler secret put SUPABASE_URL --env staging
npx wrangler secret put SUPABASE_SECRET_KEY --env staging
npx wrangler secret put FRONTEND_URL --env staging
npx wrangler secret put CORS_ALLOWED_ORIGINS --env staging
# Se usar Alternativa A:
npx wrangler secret put AUTH_HASH_FUNCTION_URL --env staging
npx wrangler secret put AUTH_HASH_INTERNAL_SECRET --env staging
```

Repita o procedimento para `--env production` com valores exclusivos de produção.

---

## 3. Configuração do GitHub e GitHub Actions

Cadastre em **Settings → Environments** (`staging` e `production`, este último com *Required reviewers*) os secrets listados em [VARIAVEIS_DE_AMBIENTE.md](./VARIAVEIS_DE_AMBIENTE.md).

**Controle único:** Mantenha o deploy automático nativo do Cloudflare conectado ao Git DESATIVADO (Workers Builds desativado), deixando o **GitHub Actions** como único orquestrador coordenado de migrations + Worker + smoke tests.

---

## 4. Fluxo do Pipeline

```mermaid
flowchart LR
  PR["Pull Request"] --> CI["CI: Typecheck + Build + Postgres Test + Wrangler Dry-Run"]
  CI -->|"Merge aprovado em develop"| STG_DB["Supabase db push (staging)"]
  STG_DB --> STG_WK["Wrangler deploy --env staging"]
  STG_WK --> STG_SMK["Smoke Tests Staging"]
  STG_SMK -->|"PR develop -> main + workflow_dispatch"| PROD_BKP["Checklist Backup + DB Ready"]
  PROD_BKP --> PROD_DB["Supabase db push (prod)"]
  PROD_DB --> PROD_WK["Wrangler deploy --env production"]
  PROD_WK --> PROD_SMK["Smoke Tests Produção"]
```
