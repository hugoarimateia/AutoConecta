# AutoConecta — Plataforma Full-Stack V4.0 (UEPB)

O **AutoConecta** é uma plataforma web acadêmica desenvolvida na **Universidade Estadual da Paraíba (UEPB)** para conectar candidatos em busca de aulas práticas de direção a instrutores verificados, com agendamento sem conflitos de horário (RN02), registro pedagógico de aulas, avaliações pós-conclusão (RN06), comunicação autorizada, pagamentos demonstrativos (`MockPaymentProvider`) e painel administrativo auditável.

Na linha **V2.0 → V4.0**, o projeto combina infraestrutura cloud colaborativa com identidade visual oficial, Design System WCAG AA e suporte completo a **Light Mode e Dark Mode**:

**Desenvolvedores locais → Git & GitHub → GitHub Actions → Cloudflare Workers Full-Stack (Static Assets + Express API + Durable Object SQLite `AuthRateLimiterDO` + Hyperdrive) → Supabase (PostgreSQL 17 + Storage Privado + Edge Function `auth-hash`)**.

---

## Stack Tecnológica Atual

- **Front-end (V4.0):** React 19, TypeScript, Vite 6, React Router 7, Design System modular em CSS (`tokens.css` + `global.css`) com temas **Light & Dark** persistentes (`ThemeContext`), tipografia `Plus Jakarta Sans`, biblioteca própria (`frontend/src/components/ui/`), Fetch API com cookies `HttpOnly` e cabeçalho `X-CSRF-Token`.
- **Back-end / Edge Runtime:** Express 4 adaptado ao Cloudflare Workers (`cloudflare:node` + `httpServerHandler` em [`backend/src/worker.ts`](backend/src/worker.ts), preservando [`backend/src/server.ts`](backend/src/server.ts) para Node local), TypeScript, driver `pg`, `zod` v4, `bcryptjs`, `jsonwebtoken`, `cookie-parser`, `helmet`, `cors`, `busboy` (validação MIME/magic bytes em memória), `@supabase/supabase-js`.
- **Rate Limiting Distribuído:** Camada 1 (`AUTH_RATE_LIMITER`) + Camada 2 autoritativa no Durable Object SQLite [`AuthRateLimiterDO`](backend/src/durable-objects/auth-rate-limiter.do.ts) (compatível com plano Workers Free) com chaves SHA-256 por `cf-connecting-ip` e `(ip + e-mail normalizado)`, `Retry-After` e modo fail-closed `503`.
- **Banco de Dados & Storage:** Supabase PostgreSQL 17 (14 tabelas, 23 chaves estrangeiras, 10 triggers, 47 índices, constraint `btree_gist` `excl_agend_instrutor_sobreposicao` para RN02, RLS nas 14 tabelas, role restrita `autoconecta_app`), Cloudflare Hyperdrive sem cache (`--caching-disabled`) e bucket privado `instructor-documents`.

---

## Pré-requisitos (Windows / Linux / macOS)

- **Node.js** `24 LTS` (`.nvmrc` fixado em `24`; mínimo `>= 20.0.0`) e **npm** `>= 10.0.0`
- **Git** configurado com sua conta individual do GitHub
- **Docker** + **Supabase CLI** (recomendado para banco PostgreSQL e Storage locais isolados por desenvolvedor, ou PostgreSQL 17 local)
- **Wrangler CLI** (`4.173.1` em `devDependencies`) e **Playwright** (`@playwright/test@1.66.0` em `devDependencies`)

---

## Início Rápido (Desenvolvedores)

```bash
# 1. Clonar a branch integrada (após merge do PR em develop)
git clone https://github.com/hugoarimateia/AutoConecta.git
cd AutoConecta
git checkout develop

# 2. Setup automático multiplataforma (gera .env com JWT_SECRET aleatório e instala pacotes)
npm run setup:local

# 3. Verificar ambiente local
npm run env:check

# 4. Subir Supabase local isolado (com Docker) ou apontar DATABASE_URL no .env para PostgreSQL 17 local
npm run supabase:start

# 5. Definir DEMO_ADMIN_PASSWORD, DEMO_CANDIDATE_PASSWORD e DEMO_INSTRUCTOR_PASSWORD no .env
#    e aplicar migrations + seed local (seed preserva senhas existentes salvo RESET_DEMO_PASSWORDS=true)
npm run db:migrate
npm run db:seed

# 6. Executar e validar
npm run dev                  # http://localhost:5173 (web) + http://localhost:3001 (API)
npm run typecheck            # Verificação TypeScript estrita
npm run build                # Build backend + frontend
npm run test:ratelimit       # Testes determinísticos do motor de rate limiting
npm run deploy:dry-run       # Valida bundle Workers + Assets + bindings sem publicar
```

---

## Scripts Principais

| Comando | Finalidade |
| :--- | :--- |
| `npm run setup:local` | Assistente multiplataforma: valida ferramentas, cria `.env` seguro e executa `npm run install:all` |
| `npm run install:all` | Executa `npm ci` na raiz, `backend/` e `frontend/` |
| `npm run env:check` | Valida Node, npm, Git, Docker, Supabase CLI, `.env` e `.dev.vars` |
| `npm run typecheck` | Verificação TypeScript estrita (`backend` + `frontend`) |
| `npm run build` | Compila `backend/dist` e `frontend/dist` |
| `npm run validate` | Pipeline completo de validação (segredos + typecheck + build + audit + `test:ratelimit` + dry-run staging) |
| `npm run release:staging` | Fluxo contínuo endurecido (`lock` concorrente → validação → commit seletivo → PR/CI `ci.yml` → `develop` → deploy idempotente + health) |
| `npm run deploy:staging` | Publica `--env staging` (`autoconecta-staging`) a partir de `develop` sincronizada/revisada (skip idempotente se sem mudança runtime) |
| `npm run health:staging` | Health check não destrutivo de staging (`/`, `/api/health`, SPA fallback e 404 JSON) |
| `npm run rollback:staging` | Reverte apenas o Worker `autoconecta-staging` após confirmação explícita (sem alterar PostgreSQL) |
| `npm run db:migrate` | Aplica `supabase/migrations/*.sql` em `DATABASE_URL` (com guarda anti-remoto/produção) |
| `npm run db:seed` | Popula dados demonstrativos usando `DEMO_*_PASSWORD` (preserva `senha_hash` existente e bloqueia produção) |
| `npm run dev:worker` | Sobe o Worker full-stack local no `workerd` (`http://localhost:8787`) |
| `npm run deploy:dry-run` | Valida bundle completo + assets + bindings Wrangler sem publicar |
| `npm run test:ratelimit` | Executa os `6` testes determinísticos de janela/concorrência do rate limiter |
| `npm test` | Executa a suíte integrada completa da API (`scripts/test-api.mjs`) |
| `npm run test:e2e` | Executa testes Playwright headless Desktop e Mobile (`autoconecta.spec.ts` + `v4-ui.spec.ts`) |
| `npm run verify:demo-accounts` | Valida login das 10 contas oficiais, RBAC e bloqueios RN01 (`PENDENTE`/`RECUSADO`) |
| `npm run audit:all` | Audita vulnerabilidades (`high`/`critical`) nos 3 `package.json` |

---

## Contas Demonstrativas Oficiais (Somente Local / Homologação)

Nenhuma senha é gravada no código-fonte ou no bundle público; o `seed.ts` lê `DEMO_ADMIN_PASSWORD`, `DEMO_CANDIDATE_PASSWORD` e `DEMO_INSTRUCTOR_PASSWORD` via ambiente e preserva senhas já cadastradas salvo quando `RESET_DEMO_PASSWORDS=true`:

- **Administrador:** `admin@autoconecta.test`
- **Candidatos:** `candidato@autoconecta.test`, `candidato2@autoconecta.test`
- **Instrutores Aprovados:** `instrutor@autoconecta.test` .. `instrutor5@autoconecta.test`
- **Instrutor Pendente / Recusado (RN01):** `pendente@autoconecta.test`, `recusado@autoconecta.test`

---

## Documentação Técnica, Cloud e Design System V4.0

- [**Fluxo Contínuo & Regras de Entrega V4.1 (`FLUXO_DESENVOLVIMENTO_CONTINUO.md`)**](docs/FLUXO_DESENVOLVIMENTO_CONTINUO.md) · [**`AGENTS.md`**](AGENTS.md)
- [**Design System V4.0 (`DESIGN_SYSTEM_V4.md`)**](docs/DESIGN_SYSTEM_V4.md)
- [**Identidade Visual V4.0 (`IDENTIDADE_VISUAL_V4.md`)**](docs/IDENTIDADE_VISUAL_V4.md)
- [**Relatório de Implementação V4.0 (`RELATORIO_IMPLEMENTACAO_V4.md`)**](docs/RELATORIO_IMPLEMENTACAO_V4.md)
- [**Relatório de Testes V4.0 (`RELATORIO_TESTES_V4.md`)**](docs/RELATORIO_TESTES_V4.md)
- [**Status Atual e Matriz (`STATUS_INTEGRACAO.md`)**](docs/STATUS_INTEGRACAO.md)
- [**Relatório Final Consolidado V3.6 (`RELATORIO_FINAL_V3.6.md`)**](docs/RELATORIO_FINAL_V3.6.md)
- [**Auditoria de UI/UX para a V4.0 (`UI_UX_AUDIT.md`)**](docs/UI_UX_AUDIT.md)
- [**Simulação de Nova Máquina & Clone Limpo (`VALIDACAO_NOVA_MAQUINA.md`)**](docs/VALIDACAO_NOVA_MAQUINA.md)
- [**Onboarding Multi-Desenvolvedor (`ONBOARDING.md`)**](docs/ONBOARDING.md)
- [**Arquitetura Cloud (`ARQUITETURA_CLOUD.md`)**](docs/ARQUITETURA_CLOUD.md)
- [**Auditoria CI/CD e GitHub Free (`RELATORIO_CI_CD.md`)**](docs/RELATORIO_CI_CD.md)
- [**Guia de Deploy & TLS (`DEPLOY.md`)**](docs/DEPLOY.md)
- [**Variáveis e Secrets (`VARIAVEIS_DE_AMBIENTE.md`)**](docs/VARIAVEIS_DE_AMBIENTE.md)
- [**Segurança, Rate Limiting & Auth (`SEGURANCA.md`)**](docs/SEGURANCA.md)
- [**Backup e Rollback (`ROLLBACK.md`)**](docs/ROLLBACK.md)
- [**Relatório de Testes Cloud (`RELATORIO_TESTES_CLOUD.md`)**](docs/RELATORIO_TESTES_CLOUD.md)
- [**Changelog (`CHANGELOG.md`)**](CHANGELOG.md)
- Documentação acadêmica original preservada: [`docs/ARQUITETURA.md`](docs/ARQUITETURA.md), [`docs/MODELO_DE_DADOS.md`](docs/MODELO_DE_DADOS.md), [`docs/API.md`](docs/API.md), [`docs/RELATORIO_TECNICO.md`](docs/RELATORIO_TECNICO.md), [`docs/TESTES_DE_ACEITACAO.md`](docs/TESTES_DE_ACEITACAO.md), [`docs/RELATORIO_CODIGO_LINHA_A_LINHA.md`](docs/RELATORIO_CODIGO_LINHA_A_LINHA.md).
