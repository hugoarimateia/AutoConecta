# Relatório de Auditoria CI/CD e Segurança Colaborativa — AutoConecta V4.1.3

**Data da última atualização:** 17/12/2026 (BRT / 18/12/2026 UTC)  
**Repositório:** `https://github.com/hugoarimateia/AutoConecta.git` (`default_branch: main`, visibilidade atual `public` — alteração manual pendente pelo proprietário)  
**Branch auditada:** `develop` (`6bad9ce`, PRs `#1`–`#4` integrados)

---

## 1. Diagnóstico Real do Repositório, Plano GitHub Free e Execuções Actions

| Item Verificado | Estado Observado | Impacto na Segurança e Entrega |
| :--- | :--- | :--- |
| **GitHub CLI (`gh`) & Pull Requests** | **`gh 2.108.0` autenticado** via `keyring` (`hugoarimateia`). `PR #1` (`7fc3bdc`), `PR #2` (`8b33422`), `PR #3` (`5310c31`) e **`PR #4` (`6bad9ce`)** integrados em `develop`. | Permite abertura automática de PRs, inspeção real de `ci.yml` e retomada controlada sem expor tokens no workspace/logs. |
| **Execução real de `.github/workflows/ci.yml` (V4.1.2 / V4.1.3)** | Após reativação do GitHub Actions pelo proprietário no PR `#4`, o pipeline executou realmente e revelou duas falhas corrigidas antes do merge: **(1)** `50173768474` (cancelado após diagnóstico de `npx --prefix frontend vite preview` servindo fora de `frontend/` → fix `91700a7`); **(2)** `50176958063` (Playwright `16/16` e `verify:demo-accounts` `10/10` aprovados, `SEC-RATELIMIT-BYPASS` falhou em Node devido a `X-Forwarded-For` sobre `trust proxy` → fix `9d24483` em `ratelimit.middleware.ts`); **(3)** **`50178134932` (`success` em 15/15 etapas)** no PR `#4` e **`50178733299` (`success`)** no merge em `develop`. | Elimina qualquer confiança em checks ignorados (`Supabase Preview SKIPPED`): `ci.yml` valida realmente Playwright E2E, PostgreSQL 17, `verify:demo-accounts` e `test-api.mjs` (`30/30`). |
| **Plano GitHub atual vs. GitHub Education** | **GitHub Student Developer Pack** (`hugoarimateia` / UEPB) **aprovado em 16/12/2026**, com liberação prevista dos recursos Pro em **19/12/2026**. | Enquanto o Pro não ativa completamente e não houver revisão das proteções de branch/Environment, **`STAGING_DEPLOY_ENABLED` permanece `false`**. |
| **Modelo Único de Publicação (V4.1 Hardening)** | Orquestrador `release-staging.mjs` com lock exclusivo (`.wrangler/staging-release.lock`), checagem de runs ativos em `deploy-staging.yml` (validada na prática diante do run `50178733270`), detecção de mudanças DB/Edge em todo o diff e skip idempotente para commits não-runtime. | Impede publicações concorrentes, evita deploy de código não revisado/sem CI e bloqueia alterações indevidas de banco/produção. |

---

## 2. Correções Aplicadas ao Pipeline na V3.7 (`PR #1`)

Durante a auditoria do `.github/workflows/ci.yml` após a abertura do PR `#1`, foram corrigidos três potenciais problemas antes da validação remota:
1. **Falso positivo na varredura de segredos:** substituído o literal que causava auto-correspondência na própria linha do `grep` no `ci.yml` por regex segura (`BEGIN[ ]+(RSA |EC |OPENSSH )?PRIVATE[ ]KEY`).
2. **Estouro de rate limit em `127.0.0.1` entre suítes no CI:** reinicializado `node backend/dist/server.js` entre `test:e2e`, `verify:demo-accounts` e `npm test` (pois o fallback Node em memória compartilha o contador do loopback `127.0.0.1`).
3. **Comando de preview Vite e suporte a Cloudflare Access:** padronizado `npx --prefix frontend vite preview --host 127.0.0.1 --port 4173` no `ci.yml` e adicionados cabeçalhos opcionais `CF-Access-Client-Id` / `CF-Access-Client-Secret` nos smoke tests de `deploy-staging.yml` e `deploy-prod.yml`.

---

## 2. Política de Menor Privilégio Adotada nos Workflows

### 2.1. `.github/workflows/ci.yml` (Zero Secrets Privilegiados)

- Disparado automaticamente em `pull_request` e `push` para `develop` e `main` com `permissions: contents: read`.
- **Não recebe nenhum token da Cloudflare, Supabase ou senhas de bancos remotos.**
- Executa:
  1. `npm run install:all` (`npm ci` nos 3 pacotes);
  2. `npm run audit:all` (`npm audit --audit-level=high`);
  3. Varredura estática de segredos (`AutoConecta@123`, `PRIVATE KEY`, `sbp_*`, `sb_secret_*`, `VITE_*SECRET`);
  4. `npm run typecheck` e `npm run build`;
  5. `npm run test:ratelimit` (`6/6` testes determinísticos);
  6. Serviço efêmero `postgres:17-alpine` + preparação de roles (`anon`, `authenticated`, `service_role`) e schema `storage.buckets` + `npm run db:migrate` + verificação SQL de privilégios de `autoconecta_app` + `npm run db:seed` com senha efêmera gerada no runner;
  7. **Playwright E2E headless** (`Desktop Chromium` e `Mobile Chromium` contra Node API + Vite preview) seguido de `scripts/test-api.mjs`;
  8. `npx wrangler deploy --env="" --dry-run` e `npx wrangler deploy --env staging --dry-run`.

> **Limitação técnica documentada da simulação no Postgres CI:** A criação manual das roles `anon`/`authenticated`/`service_role` e da tabela `storage.buckets` no `postgres:17-alpine` valida exclusivamente a **sintaxe DDL/SQL, FKs, triggers, `btree_gist`, RLS e privilégios da role `autoconecta_app`**. Ela **não** substitui a API HTTP real do Supabase Storage, nem o Gateway de Edge Functions ou políticas de storage em tempo de execução — motivo pelo qual esses componentes foram validados adicionalmente contra o projeto real `tuxqikpnzzpcnxkpupru` (staging). Para rodar a stack Supabase completa localmente em CI sem Docker-in-Docker complexo, seria necessário runner dedicado ou projeto Supabase efêmero.

### 2.2. `.github/workflows/deploy-staging.yml` (Correção Crítica de Contexto + Controle por Gate)

- **Correção aplicada na V3.5:** Na versão anterior, `vars.STAGING_DEPLOY_ENABLED == 'true'` estava em `if:` no **nível do job**, onde variáveis escopadas a um GitHub Environment ainda **não** são avaliadas pelo GitHub Actions. Na V3.5, o `job` entra em `environment: staging` e executa primeiro o step `id: gate`, avaliando `vars.STAGING_DEPLOY_ENABLED` já dentro do contexto correto e expondo `steps.gate.outputs.should_deploy`.
- Mantém `STAGING_DEPLOY_ENABLED=false` por padrão até o proprietário habilitar explicitamente após cadastrar os secrets mínimos no Environment `staging`.
- **Ordem coordenada:** `typecheck` + `build` → `supabase link --project-ref tuxqikpnzzpcnxkpupru` → `supabase db push --remote --dry-run` → `supabase db push --remote` → `supabase functions deploy auth-hash --remote=tuxqikpnzzpcnxkpupru --no-verify-jwt --use-api` → `npx wrangler deploy --env staging` (gravando Commit SHA e `Worker Version ID` no `$GITHUB_STEP_SUMMARY`) → Smoke tests (`GET /api/health` HTTP 200 + `"database":"connected"`, SPA HTML `200`, API 404 JSON).
- **Workers Builds nativo da Cloudflare:** permanece **desativado** para evitar deploys duplicados ou em corrida com o GitHub Actions.

### 2.3. `.github/workflows/deploy-prod.yml` (Bloqueado para Controle Exclusivo do Proprietário)

- Somente `workflow_dispatch` manual na branch `main`, exigindo `confirm_backup_verified == 'YES'`.
- **Recomendação obrigatória de segurança para GitHub Free privado:**
  1. Utilize tokens **separados** entre staging e produção (`CLOUDFLARE_API_TOKEN` escopado exclusivamente para o Worker `autoconecta-staging` em homologação; token de produção mantido fora do repositório ou cadastrado apenas quando houver revisão/aprovação do proprietário).
  2. Nunca dê permissão `Admin`/`Maintain` irrestrita ou aprovação de merge automático em `main` para colaboradores externos enquanto o repositório estiver no plano GitHub Free privado. Caso necessário isolar totalmente credenciais de deploy, mantenha o disparo de produção manual pelo proprietário localmente ou em repositório privado exclusivo de deploy controlado apenas pelo proprietário.

---

## 3. Configuração Manual Necessária no GitHub (Proprietário)

Quando desejar ativar o deploy automático em `develop → autoconecta-staging`:

1. Acesse `https://github.com/hugoarimateia/AutoConecta/settings/environments` → crie/abra o Environment **`staging`**.
2. Em **Environment secrets**, cadastre:
   - `CLOUDFLARE_API_TOKEN` *(token API escopado apenas para Workers Scripts Edit / Workers KV / Account Read na conta `487c35a4b62c1de6169557f2e06528e9` — sem acesso a recursos críticos de produção, se aplicável).*
   - `SUPABASE_ACCESS_TOKEN` *(Personal/Scoped Access Token da conta proprietária).*
   - `SUPABASE_DB_PASSWORD_STAGING` *(senha do banco do projeto `tuxqikpnzzpcnxkpupru`).*
3. Em **Environment variables**, cadastre:
   - `STAGING_BASE_URL` = `https://autoconecta-staging.hugo-arimateia.workers.dev`
   - `STAGING_DEPLOY_ENABLED` = `true` *(somente após confirmar o nível de acesso dos colaboradores no repositório).*
4. **Não** cadastre secrets de produção (`jwwvzhmxciiyvfzscgjo`) neste momento.
