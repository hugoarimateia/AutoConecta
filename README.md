# AutoConecta — Plataforma Full-Stack V2.0 (UEPB)

O **AutoConecta** é uma plataforma web acadêmica desenvolvida na **Universidade Estadual da Paraíba (UEPB)** para conectar candidatos em busca de aulas práticas de direção a instrutores verificados, com agendamento sem conflitos de horário (RN02), registro pedagógico de aulas, avaliações pós-conclusão (RN06), comunicação autorizada, pagamentos demonstrativos (`MockPaymentProvider`) e painel administrativo auditável.

Na **V2.0**, o projeto foi modernizado para desenvolvimento colaborativo entre **4+ desenvolvedores** em **Windows, Linux e macOS** sobre a infraestrutura alvo:

**Desenvolvedores locais → Git & GitHub → GitHub Actions → Cloudflare Workers (Static Assets + Express API + Hyperdrive) → Supabase (PostgreSQL + Storage Privado + Edge Functions)**.

---

## Stack Tecnológica V2.0

- **Front-end:** React 19, TypeScript, Vite 6, React Router 7, CSS modular com design tokens oficiais (`#101113`, `#1B1C20`, `#2D2F35`, `#FFCA16`), Fetch API com cookies `HttpOnly` e cabeçalho `X-CSRF-Token`.
- **Back-end / Edge Runtime:** Express 4 adaptado ao runtime Cloudflare Workers (`cloudflare:node` + `httpServerHandler` em `backend/src/worker.ts`, preservando `backend/src/server.ts` para Node local), TypeScript, driver `pg`, `zod` v4, `bcryptjs`, `jsonwebtoken`, `cookie-parser`, `helmet`, `cors`, `busboy` (upload em memória com verificação de magic bytes), `@supabase/supabase-js`.
- **Banco de Dados & Storage:** Supabase PostgreSQL (14 tabelas relacionais, 23 chaves estrangeiras, constraint `btree_gist` para RN02 e RLS restritivo em `supabase/migrations/`), Cloudflare Hyperdrive (sem cache de leitura para consistência transacional) e bucket privado `instructor-documents`.

---

## Pré-requisitos (Windows / Linux / macOS)

- **Node.js** `>= 20` (`.nvmrc` fixado em `24`) e **npm** `>= 10`
- **Git** configurado com sua conta individual do GitHub
- **Docker** + **Supabase CLI** (para executar banco PostgreSQL e Storage locais isolados por desenvolvedor)
- **Wrangler CLI** (instalado localmente nas `devDependencies` raiz para `npm run dev:worker` e `npm run deploy:dry-run`)

---

## Início Rápido (Desenvolvedores)

```bash
# 1. Instalar dependências reproduzíveis nos três pacotes
npm run install:all

# 2. Copiar arquivos de ambiente local (nunca versionados)
cp .env.example .env
cp .dev.vars.example .dev.vars

# 3. Verificar pré-requisitos locais
npm run env:check

# 4. Subir Supabase local (requer Docker + Supabase CLI)
npm run supabase:start

# 5. Definir DEMO_SEED_PASSWORD no .env e aplicar migrations + seed local
npm run db:migrate
npm run db:seed

# 6. Executar em modo desenvolvimento (Node + Vite) ou runtime Workers (Wrangler)
npm run dev          # http://localhost:5173 (web) + http://localhost:3001 (API)
npm run build        # Gera dist do backend e frontend/dist
npm run dev:worker   # http://localhost:8787 (Worker único full-stack com Static Assets)
```

---

## Scripts Principais

| Comando | Finalidade |
| :--- | :--- |
| `npm run install:all` | Executa `npm ci` na raiz, `backend/` e `frontend/` |
| `npm run env:check` | Valida Node, npm, Git, Docker, Supabase CLI, `.env` e `.dev.vars` |
| `npm run typecheck` | Verificação TypeScript estrita (`backend` + `frontend`) |
| `npm run build` | Compila `backend/dist` e `frontend/dist` |
| `npm run db:migrate` | Aplica `supabase/migrations/*.sql` em `DATABASE_URL` |
| `npm run db:seed` | Popula dados demonstrativos usando `DEMO_SEED_PASSWORD` (bloqueado em produção) |
| `npm run dev:worker` | Sobe o Worker full-stack local no `workerd` (`http://localhost:8787`) |
| `npm run deploy:dry-run` | Valida bundle completo + assets + bindings Wrangler sem publicar |
| `npm test` | Executa a suíte integrada da API (`scripts/test-api.mjs`, exige `DEMO_SEED_PASSWORD`) |
| `npm run test:e2e` | Executa testes Playwright desktop e mobile (`tests/e2e/autoconecta.spec.ts`) |
| `npm run audit:all` | Audita vulnerabilidades (`high`/`critical`) nos 3 `package.json` |

---

## Contas Demonstrativas (Somente Local / Homologação)

A senha das contas demonstrativas não fica mais armazenada no código-fonte nem no bundle público; ela é injetada exclusivamente via variável de ambiente `DEMO_SEED_PASSWORD` durante a execução local de `npm run db:seed`:

- **Administrador:** `admin@autoconecta.test`
- **Candidato:** `candidato@autoconecta.test`
- **Candidato 2:** `candidato2@autoconecta.test`
- **Instrutor Aprovado:** `instrutor@autoconecta.test`
- **Instrutor Pendente:** `pendente@autoconecta.test`
- **Instrutor Recusado:** `recusado@autoconecta.test`

---

## Procedimento Legado (V1.0 XAMPP — Somente Referência Histórica)

O protótipo acadêmico original utilizava MariaDB/MySQL via XAMPP (`iniciar.bat` e [`database/legacy/schema_mariadb.sql`](database/legacy/schema_mariadb.sql)). Na V2.0, o XAMPP **não é mais necessário**. Caso precise migrar dados existentes do MariaDB local para o PostgreSQL, consulte [`docs/MIGRACAO_POSTGRESQL.md`](docs/MIGRACAO_POSTGRESQL.md) e utilize `scripts/etl-mariadb-to-postgres.mjs`.

---

## Documentação Técnica e Cloud

- [**Status Atual e Handoff (`STATUS_INTEGRACAO.md`)**](docs/STATUS_INTEGRACAO.md)
- [**Onboarding Multi-Desenvolvedor (`ONBOARDING.md`)**](docs/ONBOARDING.md)
- [**Arquitetura Cloud (`ARQUITETURA_CLOUD.md`)**](docs/ARQUITETURA_CLOUD.md)
- [**PoC Cloudflare Workers (`POC_CLOUDFLARE_WORKERS.md`)**](docs/POC_CLOUDFLARE_WORKERS.md)
- [**Guia de Deploy (`DEPLOY.md`)**](docs/DEPLOY.md)
- [**Variáveis e Secrets (`VARIAVEIS_DE_AMBIENTE.md`)**](docs/VARIAVEIS_DE_AMBIENTE.md)
- [**Migração MariaDB → PostgreSQL (`MIGRACAO_POSTGRESQL.md`)**](docs/MIGRACAO_POSTGRESQL.md)
- [**Segurança e Auth Free CPU (`SEGURANCA.md`)**](docs/SEGURANCA.md)
- [**Backup e Rollback (`ROLLBACK.md`)**](docs/ROLLBACK.md)
- [**Relatório de Testes Cloud (`RELATORIO_TESTES_CLOUD.md`)**](docs/RELATORIO_TESTES_CLOUD.md)
- Documentação acadêmica original preservada: [`docs/ARQUITETURA.md`](docs/ARQUITETURA.md), [`docs/MODELO_DE_DADOS.md`](docs/MODELO_DE_DADOS.md), [`docs/API.md`](docs/API.md), [`docs/RELATORIO_TECNICO.md`](docs/RELATORIO_TECNICO.md), [`docs/TESTES_DE_ACEITACAO.md`](docs/TESTES_DE_ACEITACAO.md), [`docs/RELATORIO_CODIGO_LINHA_A_LINHA.md`](docs/RELATORIO_CODIGO_LINHA_A_LINHA.md).
