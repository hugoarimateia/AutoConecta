# Procedimentos de Backup, Recuperação e Rollback — AutoConecta V3.6

Este documento estabelece como proteger dados, recuperar configurações e reverter versões com segurança em homologação (`staging`) e futura produção (`production`).

---

## 1. Realidade dos Backups no Plano Supabase Free

- **Atenção:** O plano **Supabase Free não oferece backups automáticos diários recuperáveis nem Point-in-Time Recovery (PITR)**.
- Portanto, **toda publicação em produção ou migration crítica exige backup lógico manual prévio fora do repositório**.

### Backup Manual Antes de Releases (`pg_dump`)

Execute em diretório protegido fora do Git (ex.: `../Backups_AutoConecta/`):

```bash
pg_dump --format=custom --no-owner --no-privileges \
  --file="../Backups_AutoConecta/autoconecta_prod_$(date +%Y%m%d_%H%M%S).dump" \
  "postgresql://postgres:<SENHA_ADMIN>@db.<PROJECT_REF>.supabase.co:5432/postgres?sslmode=require"
```

### Restauração Validada em Ambiente Isolado

```bash
pg_restore --clean --if-exists --no-owner --no-privileges \
  --dbname="postgresql://postgres:postgres@127.0.0.1:54322/postgres" \
  "../Backups_AutoConecta/autoconecta_prod_YYYYMMDD_HHMMSS.dump"
```

> Nunca execute restauração destrutiva nem `supabase db reset` contra staging ou produção compartilhados.

### Backup do Storage Privado (`instructor-documents`)

Sincronize periodicamente os objetos do bucket privado via Supabase Storage API autenticada (usando `SUPABASE_SECRET_KEY` apenas em sessão administrativa local) para armazenamento externo criptografado, garantindo paridade 1:1 com os registros de `public.documentos_instrutor`.

---

## 2. Rollback do Worker (Frontend + API + Assets) na Cloudflare

```bash
# Listar versões publicadas em staging
npx wrangler deployments list --env staging

# Reverter imediatamente para o Version ID estável desejado
npx wrangler rollback <VERSION_ID_ESTAVEL> --env staging
```

> **Compatibilidade com Durable Objects e Piso Mínimo Seguro pós-rotação (`JWT_SECRET` V4.1.3):**
> - **Piso mínimo seguro (`fd84e065-da41-4e94-b75d-bf05e62c3eba`):** na Cloudflare, `wrangler secret put JWT_SECRET --env staging` gera uma nova versão do Worker com o novo secret, enquanto versões anteriores mantêm o snapshot antigo de `JWT_SECRET`. Portanto, `scripts/rollback-staging.mjs` impõe trava cronológica automática via `validateRollbackTargetSafety` (`scripts/lib/release-utils.mjs`, coberta por `npm run test:rollback-guard`), bloqueando versões anteriores a **`fd84e065-da41-4e94-b75d-bf05e62c3eba`** (`2026-12-17T23:07:09.958558Z`) ou de cronologia desconhecida (*fail-closed*). Caso precise desfazer código anterior a essa marca, use **`git revert <SHA>` + `npm run deploy:staging`** para preservar o `JWT_SECRET` rotacionado.
> - **Durable Objects (`AuthRateLimiterDO`):** o binding `AUTH_RATE_LIMITER_DO` foi introduzido na migration `v1` (`new_sqlite_classes`) a partir do `Version ID 53b03837-5b73-4647-84d9-9b289de0ef08`. Ao reverter código no Git, valide que `AuthRateLimiterDO` e `wrangler.jsonc` permaneçam compatíveis.

Após qualquer rollback, valide imediatamente:
1. `GET /api/health` → HTTP `200` com `"database":"connected"`.
2. `GET /` e `GET /candidato/buscar` → HTTP `200 text/html`.
3. `GET /api/rota-inexistente` → HTTP `404 application/json`.

---

## 3. Rollback de Código no Git / GitHub

```bash
git checkout develop
git pull origin develop
git revert <COMMIT_PROBLEMATICO>
git push origin develop
```

*(Nunca utilizar `git push --force` em branches compartilhadas `develop` ou `main`.)*

---

## 4. Compatibilidade Código ↔ Schema (Padrão Expand-Contract)

1. **Release 1 (Expand):** Adicionar nova coluna opcional (`NULL`) ou índice sem remover a estrutura consumida pela versão anterior.
2. **Release 2 (Contract):** Remover estrutura antiga somente após confirmar estabilidade sem necessidade de rollback.
3. **Nunca** editar ou apagar migrations já aplicadas em `supabase/migrations/`.

---

## 5. Recuperação de Credenciais e Configurações

- **Secrets do Worker Cloudflare:** Nunca armazenados em código ou no Git. Em caso de rotação ou perda, gere novos segredos criptográficos e reaplique via `npx wrangler secret put <NOME> --env <staging|production>`.
- **Segredo Interno `auth-hash`:** Ao rotacionar `AUTH_HASH_INTERNAL_SECRET`, atualize de forma coordenada no Supabase (`npx supabase secrets set AUTH_HASH_INTERNAL_SECRET=... --project-ref <REF>`) e no Cloudflare Worker (`npx wrangler secret put AUTH_HASH_INTERNAL_SECRET --env <ENV>`).
- **Senha de runtime `autoconecta_app`:** Ao rotacionar a role PostgreSQL, execute `ALTER ROLE autoconecta_app WITH PASSWORD '...'` e atualize o Hyperdrive com `npx wrangler hyperdrive update <HYPERDRIVE_ID> --origin-password="..."`.
- **Credenciais demonstrativas de staging:** Mantidas apenas localmente em `DEMO_CREDENTIALS.local.md` e `.env` (ignorados pelo `.gitignore`) e aplicadas como hash `bcrypt` (10 rounds) somente no ambiente staging.
