---
description: Contrato operacional permanente para agentes no repositório AutoConecta (UEPB) — fluxo contínuo V4.1+ de validação, PR/CI e deploy em homologação.
---

# AGENTS.md — AutoConecta (UEPB)

## 1. Regra Permanente de Conclusão de Tarefas

Sempre que o proprietário solicitar uma implementação, correção ou melhoria no AutoConecta, a tarefa só é considerada concluída após:
1. Implementar e revisar a alteração na branch de tarefa adequada (`feature/*`, `fix/*` ou `chore/*`, nunca na antiga `feature/v4-design-system` nem direto em `main`);
2. Executar `npm run validate` (varredura de segredos, `typecheck`, `build`, `audit:all`, `test:ratelimit`, `wrangler deploy --env staging --dry-run`);
3. Selecionar explicitamente **somente os arquivos da tarefa** (nunca `git add .`) e executar `npm run release:staging` (`gh` CLI autenticado abre PR para `develop`, exige aprovação real de `CI — Validação e Testes Integrados` em `.github/workflows/ci.yml`, realiza merge em `develop`, sincroniza `develop`, evita republicação desnecessária ou publica `--env staging` e valida `npm run health:staging`);
4. Confirmar `develop` sincronizada com `origin/develop`, ausência de deploy concorrente (`.wrangler/staging-release.lock`), Worker `autoconecta-staging` saudável e `npm run health:staging` aprovado.

Não execute deploy a cada salvamento de arquivo: execute o fluxo de release ao término de cada tarefa completa (`IMPLEMENTAÇÃO → VALIDAÇÃO → COMMIT → PUSH → PR → CI → MERGE → DEPLOY → HEALTH CHECK`). Não peça confirmação repetitiva para publicar rotineiramente em **staging**.

## 2. Gatilhos Obrigatórios de Interrupção (Pedir Intervenção)

Pare imediatamente e solicite intervenção explícita do proprietário se houver:
- **Falha de autenticação** (`wrangler whoami`, Git, `gh auth status` ou Cloudflare Access quando ativo);
- **Conflito Git** ou divergência não fast-forward;
- **CI reprovado ou ausente** (`.github/workflows/ci.yml` deve concluir com `success`; verificações neutras/ignoradas como `Supabase Preview SKIPPED` nunca contam como aprovação);
- **Revisão obrigatória** ou proteção de branch bloqueando merge (nunca contornar proteções do repositório);
- **Alteração de segurança** (Cloudflare Access, JWT, CSRF, CORS, secrets, rotação/redefinição de senhas);
- **Operação destrutiva** (exclusão/anonimização de dados, reset, limpeza de storage);
- **Mudança de banco de dados ou Edge Function** no diff completo da tarefa (`supabase/migrations/*`, seeds ou `supabase/functions/auth-hash/*` exigem procedimento separado, backup, autorização e `--ack-db-change`);
- **Custo financeiro** (planos pagos, Workers Paid, etc.);
- **Publicação em produção** (`main`, `autoconecta-prod`, `--env production`, `jwwvzhmxciiyvfzscgjo`).

## 3. Identificadores Oficiais e Ambientes

| Recurso | Homologação (`staging`) | Produção (`production` — **BLOQUEADA**) |
| :--- | :--- | :--- |
| **Repositório GitHub** | `https://github.com/hugoarimateia/AutoConecta` | Mesma origem (branch `main` bloqueada) |
| **Branch base** | `develop` | `main` (**nunca publicar**) |
| **Cloudflare Account** | `487c35a4b62c1de6169557f2e06528e9` | Mesma conta |
| **Cloudflare Worker** | `autoconecta-staging` | `autoconecta-prod` (**intocado**) |
| **URL Homologação** | `https://autoconecta-staging.hugo-arimateia.workers.dev` | — |
| **Hyperdrive** | `e21409d1c3e64629bb91335844e15943` (`verify-full`, cache off) | Placeholder em `wrangler.jsonc` (**intocado**) |
| **Supabase Project** | `tuxqikpnzzpcnxkpupru` (PG 17, bucket `instructor-documents`) | `jwwvzhmxciiyvfzscgjo` (**intocado**) |

## 4. Comandos Permanentes de Automação (`package.json`)

| Comando | O que faz |
| :--- | :--- |
| `npm run validate` | Varredura de segredos + `typecheck` + `build` + scan de `frontend/dist` + `audit:all` + `test:ratelimit` + `wrangler deploy --env staging --dry-run`. |
| `npm run release:staging` | Orquestra o ciclo contínuo completo (`lock` exclusivo, validação, commit seletivo, push, PR via `gh`, exigência de `ci.yml` aprovado, merge, sync `develop`, deploy idempotente + health check). Reconhece branches já integradas em `--continue-after-merge` e grava estado em `.wrangler/staging-release-state.json`. |
| `npm run deploy:staging` | Exige `develop` limpa sincronizada com `origin/develop`, PR integrado + `ci.yml` aprovado, trava concorrente e evita republicação do mesmo código/docs sem mudança de runtime (salvo `--force-redeploy`). Grava histórico em `.wrangler/staging-deploy-history.json` e roda `health:staging`. |
| `npm run health:staging` | Verifica `GET /` (HTML), `GET /api/health` (`200` + `database: connected`), SPA fallback e 404 JSON. Detecta automaticamente se Cloudflare Access exige ou não Service Token. |
| `npm run rollback:staging` | Identifica a versão estável anterior de `autoconecta-staging`, avisa que **não** reverte o banco PostgreSQL, exige digitar `CONFIRMAR`, executa `wrangler rollback --env staging` e roda `health:staging`. Suporta `--dry-run` e `--version <uuid>`. |

## 5. Modelo Único de Publicador (CI vs Deploy Local)

- **Estado atual (antes da liberação do GitHub Pro Student em 19/12/2026):** `STAGING_DEPLOY_ENABLED=false` em GitHub Actions e **Cloudflare Workers Builds desativado**. O GitHub Actions (`ci.yml`) valida PRs com PostgreSQL 17 real e Playwright; após merge em `develop`, o agente publica via `npm run deploy:staging` (`--mode local`).
- **Estado futuro (após ativação do GitHub Pro, proteções de branch/Environment e `STAGING_DEPLOY_ENABLED=true`):** utilize `npm run release:staging -- --mode github-cd`, que aciona/acompanha o workflow `deploy-staging.yml` sem disparar um segundo `wrangler deploy` local concorrente.

## 6. Preservação de Dados, Regras RN01–RN07 e Arquivos Locais

- Nunca execute `db:seed` ou `supabase db reset` em homologação ou produção.
- Preserve integralmente as 10 contas demonstrativas oficiais, todas as contas cadastradas manualmente, agendamentos, veículos, documentos, avaliações, mensagens e regras RN01–RN07.
- Preserve sem adicionar ao Git os arquivos locais de métricas pré-existentes em `docs/` (`ACOMPANHAMENTO_COLETA_METRICAS.md`, `RELATORIO_METRICAS_*`, `metricas/`, `metricas-easyprocess/`).
- Na linha V4.1, preserve a identidade visual e Design System da V4.0, aplicando apenas melhorias pontuais solicitadas pelo proprietário.
