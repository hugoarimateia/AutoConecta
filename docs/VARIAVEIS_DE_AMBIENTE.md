# Variáveis de Ambiente, Bindings e Secrets

Este documento cataloga **apenas os nomes, finalidades e escopos** das variáveis utilizadas pelo AutoConecta. **Nenhum valor real de senha, chave, token ou connection string deve ser registrado neste documento ou no Git.**

---

## 1. Regras Gerais

- Nunca utilize prefixo `VITE_` para segredos (tudo com `VITE_` vai para o bundle público do navegador).
- Em desenvolvimento local: use `.env` (Node/migrations/seed/testes) e `.dev.vars` (`wrangler dev`), ambos ignorados pelo `.gitignore`.
- Em homologação e produção: use `vars` não sensíveis em [`wrangler.jsonc`](../wrangler.jsonc) e `wrangler secret put` para secrets de runtime.

---

## 2. Bindings do Cloudflare Workers

| Nome | Tipo | Ambientes | Finalidade |
| :--- | :--- | :--- | :--- |
| `ASSETS` | Static Assets Binding | Local, Staging, Prod | Servir `frontend/dist` com fallback SPA |
| `HYPERDRIVE` | Hyperdrive Binding | Staging, Prod | Pooler e conexão segura ao PostgreSQL direto do Supabase |
| `AUTH_RATE_LIMITER` | Rate Limit Binding | Local, Staging, Prod | Limitar requisições em `/api/auth/login` e `/api/auth/register` |

---

## 3. Variáveis Não Sensíveis (`wrangler.jsonc` / `.env`)

| Nome | Onde fica | Finalidade |
| :--- | :--- | :--- |
| `APP_ENV` | `wrangler.jsonc` / `.env` | Identifica `development`, `staging`, `test` ou `production` |
| `NODE_ENV` | `wrangler.jsonc` / `.env` | Modo Node/Express (`development`, `test` ou `production`) |
| `PORT` | `.env` | Porta local da API Express em Node (`3001`) |
| `TZ` | `wrangler.jsonc` / `.env` | Fuso horário civil de referência (`America/Fortaleza`) |
| `DEMO_MODE` | `wrangler.jsonc` / `.env` | Habilita simulação acadêmica (`false` obrigatório em produção) |
| `PLATFORM_FEE_PERCENT` | `wrangler.jsonc` / `.env` | Taxa demonstrativa da plataforma (`10`) |
| `SUPABASE_STORAGE_BUCKET` | `wrangler.jsonc` / `.env` | Nome do bucket privado (`instructor-documents`) |
| `STORAGE_DRIVER` | `.env` | `supabase` (nuvem) ou `local` (Node local sem Supabase ativo) |
| `COOKIE_NAME` | `wrangler.jsonc` / `.env` | Nome do cookie `HttpOnly` de sessão (`autoconecta_session`) |
| `CSRF_COOKIE_NAME` | `wrangler.jsonc` / `.env` | Nome do cookie CSRF (`autoconecta_csrf`) |
| `JWT_EXPIRES_IN` | `wrangler.jsonc` / `.env` | Expiração do JWT (`12h`) |
| `FRONTEND_URL` | Secrets / `.env` | Origem principal autorizada para CORS e CSRF |
| `CORS_ALLOWED_ORIGINS` | Secrets / `.env` | Lista separada por vírgula de origens autorizadas |

---

## 4. Secrets de Runtime (`wrangler secret put` / `.dev.vars` / `.env`)

| Nome | Obrigatório em | Finalidade |
| :--- | :--- | :--- |
| `JWT_SECRET` | Todos os ambientes | Chave HMAC de assinatura e verificação dos tokens JWT |
| `SUPABASE_URL` | Workers (Staging/Prod) | URL HTTPS do projeto Supabase correspondente ao ambiente |
| `SUPABASE_SECRET_KEY` | Workers (Staging/Prod) | Chave secreta / `service_role` do Supabase (somente backend, para Storage privado) |
| `DATABASE_URL` | Node local / CI / `wrangler dev` | Connection string PostgreSQL direta quando não há Hyperdrive remoto |
| `AUTH_HASH_FUNCTION_URL` | Opcional (Alternativa A) | URL da Edge Function `auth-hash` para delegação de `bcryptjs` |
| `AUTH_HASH_INTERNAL_SECRET` | Opcional (Alternativa A) | Segredo compartilhado entre Worker e Edge Function (`X-Internal-Auth`) |

---

## 5. Variáveis de Testes, Migrations Locais e ETL (Somente Local / CI / Staging Privado)

| Nome | Finalidade | Observação |
| :--- | :--- | :--- |
| `DEMO_ADMIN_PASSWORD` | Senha aplicada ao perfil `ADMIN` em `seed.ts` e lida por `verify-demo-accounts.mjs` / `test-api.mjs` / Playwright | Exclusiva de desenvolvimento/staging; **nunca** usar em produção |
| `DEMO_CANDIDATE_PASSWORD` | Senha aplicada ao perfil `CANDIDATO` em `seed.ts` e lida pelos testes automatizados | Exclusiva de desenvolvimento/staging; **nunca** usar em produção |
| `DEMO_INSTRUCTOR_PASSWORD` | Senha aplicada ao perfil `INSTRUTOR` em `seed.ts` e lida pelos testes automatizados | Exclusiva de desenvolvimento/staging; **nunca** usar em produção |
| `DEMO_SEED_PASSWORD` | Fallback legado opcional caso não utilize variáveis separadas por perfil | Mantida apenas por retrocompatibilidade local |
| `E2E_BASE_URL` | URL alvo dos testes Playwright (`http://127.0.0.1:8787` ou staging) | Não usar contra produção em testes destrutivos |
| `CF_ACCESS_CLIENT_ID` | Client ID do Service Token Cloudflare Access (opcional) | Injetado automaticamente em Playwright, `test-api.mjs`, `verify-demo-accounts.mjs` e smoke tests CI |
| `CF_ACCESS_CLIENT_SECRET` | Client Secret do Service Token Cloudflare Access (opcional) | Secret exclusivo para automação acessar URL protegida pelo Cloudflare Access |
| `RESET_DEMO_PASSWORDS` | Quando `true`, autoriza `seed.ts` a sobrescrever `senha_hash` já existente | Padrão `false` para preservar credenciais padronizadas |
| `SOURCE_DB_*` e `TARGET_DATABASE_URL` | Parâmetros exclusivos de `scripts/etl-mariadb-to-postgres.mjs` | Somente para migração inicial MariaDB → PostgreSQL |

---

## 6. Secrets e Vars do GitHub Actions

### Secrets (`Settings → Secrets and variables → Actions / Environments`)

- `CLOUDFLARE_ACCOUNT_ID`: ID da conta Cloudflare.
- `CLOUDFLARE_API_TOKEN`: Token com permissão restrita a Workers Scripts, Workers Assets e Hyperdrive/Account read.
- `SUPABASE_ACCESS_TOKEN`: Token pessoal/organizacional da CLI Supabase.
- `SUPABASE_PROJECT_REF_STAGING`: Project Ref do Supabase de homologação.
- `SUPABASE_DB_PASSWORD_STAGING`: Senha de migrations do banco de homologação.
- `SUPABASE_PROJECT_REF_PROD`: Project Ref do Supabase de produção.
- `SUPABASE_DB_PASSWORD_PROD`: Senha de migrations do banco de produção.

### Variables (não sensíveis, por Environment no GitHub)

- `STAGING_BASE_URL`: URL pública do Worker de homologação para smoke tests pós-deploy.
- `PROD_BASE_URL`: URL pública do Worker de produção para smoke tests pós-deploy.
- `ENABLE_AUTH_HASH_EDGE_FUNCTION`: Definida como `true` caso adote a Alternativa A de autenticação.
