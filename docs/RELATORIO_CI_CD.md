# Relatório de Auditoria CI/CD e Segurança Colaborativa — AutoConecta V3.5

**Data:** 16/12/2026  
**Repositório:** `https://github.com/hugoarimateia/AutoConecta.git`  
**Branch auditada:** `chore/cloud-integration`  

---

## 1. Diagnóstico Real do Repositório e Limitações do Plano GitHub

| Item Verificado | Estado Observado | Impacto na Segurança |
| :--- | :--- | :--- |
| **Visibilidade do repositório** | **Privado** (requisições anônimas à API REST do GitHub retornam HTTP `403/404`, enquanto `git ls-remote origin` autentica via conta do proprietário). | Sem revisão de plano paga, recursos avançados de governança em repositórios privados ficam restritos. |
| **Plano GitHub e restrições conhecidas** | Repositório privado em **GitHub Free** **não** dispõe de *Branch Protection Rules* obrigatórias, *Deployment Branch Policies* nem *Required Reviewers* em Environments (diferente de repositórios públicos ou GitHub Pro/Team). | Convenções como `CODEOWNERS` e `pull_request_template.md` atuam apenas como guia organizacional, **não** como bloqueio técnico intransponível caso colaboradores tenham permissão `Write`. |
| **Proteção contra workflows alterados por colaboradores** | Como um colaborador com permissão de push em branches pode propor alterações em `.github/workflows/`, **nenhum secret de produção** deve ficar acessível automaticamente sem controle rígido do proprietário. | Em repositório privado no GitHub Free, o deploy de **produção** não pode depender apenas de proteção de Environment na interface; exige guarda operacional pelo proprietário. |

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
