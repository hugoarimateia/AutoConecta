# Relatório de Testes e Validações Cloud V2.0 — AutoConecta

**Data da última execução:** 15/12/2026  
**Ambiente da máquina atual:** Windows (`Node v24.19.0`, `npm 11.17.0`, `wrangler 4.173.1`), **sem** Docker, PostgreSQL local, Supabase CLI, `gh` CLI ou credenciais remotas provisionadas nesta máquina.

---

## 1. Resumo Honesto dos Resultados

Somente os testes efetivamente executados após as alterações finais estão marcados como **APROVADO**. Cenários que dependem de instância PostgreSQL em execução (Docker local ou Supabase staging) ou navegador Playwright completo estão explicitamente marcados como **NÃO EXECUTADO** com o respectivo motivo técnico.

---

## 2. Matriz de Verificação Real Executada

| Categoria / Teste | Status | Evidência Observada |
| :--- | :--- | :--- |
| Typecheck (`npm run typecheck`) | **APROVADO** | `tsc --noEmit` no backend e frontend finalizaram com exit `0`. |
| Build completo (`npm run build`) | **APROVADO** | `backend/dist` compilado e `frontend/dist` (`6` arquivos, `417.35 kB` JS gzip `116.52 kB`) gerados com exit `0`. |
| Bundle Cloudflare Workers (`npm run deploy:dry-run`) | **APROVADO** | `wrangler@4.173.1` gerou bundle válido (`Total Upload: 3382.88 KiB / gzip: 709.92 KiB`) com bindings `ASSETS`, `AUTH_RATE_LIMITER` e vars. |
| PoC Express no `workerd` (`docs/POC_CLOUDFLARE_WORKERS.md`) | **APROVADO (com achado CPU)** | `health`, Zod v4, JWT+CSRF, upload `busboy` + download, JSON 404 `/api/*` e SPA fallback OK. `bcryptjs` (10 rounds) consumiu `134–463 ms` (> 10 ms Workers Free). |
| Worker Full-Stack ao vivo (`worker.ts` em `workerd` porta `8787`) | **APROVADO** | `GET /` (`200 text/html`, `hasDemoPass=false`), `GET /candidato/buscar` (`200 text/html`), `GET /api/health` (`503 application/json` degraded sem PG ativo, `Cache-Control: private, no-store, no-cache, must-revalidate`), `GET /api/rota-inexistente` (`404 application/json`), `POST /api/auth/login` inválido (`400 VALIDATION_ERROR` Zod v4). |
| Auditoria de dependências (`npm run audit:all`) | **APROVADO** | `found 0 vulnerabilities` (`--audit-level=high`) na raiz, `backend/` e `frontend/`. |
| Varredura de segredos e senha no código/bundle | **APROVADO** | Zero ocorrências em `backend/src`, `frontend/src`, `scripts/` e `supabase/` após limpeza de `LoginPage.tsx`, `README.md`, `seed.ts` e `test-api.mjs`. |
| Backup externo pré-migração | **APROVADO (arquivos e cópia a frio)** | `D:\Documentos\Backup\AutoConecta_baseline_20261215\` verificado (`code_files=202`, `storage_files=16`, `mysql_cold_files=29`, `MANIFEST_SHA256.txt` presente). |
| Script de verificação (`npm run env:check`) | **EXECUTADO / PENDÊNCIAS EXTERNAS** | Node `v24.19.0`, npm, Git OK; Docker e Supabase CLI ausentes nesta máquina. |
| Aplicação de migrations `supabase/migrations/*.sql` em PostgreSQL | **NÃO EXECUTADO** | Sem Docker/Postgres local ativo ou Project Ref Supabase staging fornecido. Preparado para CI (`postgres:16-alpine` em `.github/workflows/ci.yml`) e `supabase db push`. |
| Suíte integrada `npm test` (`scripts/test-api.mjs` incl. `RN02-CONC`, `TA09.2`, `TA08.2`, `SEC-RATELIMIT`) | **NÃO EXECUTADO contra PG** | Adaptada a PostgreSQL (`$1..$n`, timezone Fortaleza, `DEMO_SEED_PASSWORD` env var); aguardando banco PostgreSQL ativo (executará automaticamente no GitHub Actions CI). |
| Suíte E2E Playwright (`tests/e2e/autoconecta.spec.ts`) | **NÃO EXECUTADO** | Criada para Desktop Chrome + Pixel 5; requer servidor full-stack + PostgreSQL seedado + browsers Playwright instalados. |
| ETL MariaDB → PostgreSQL (`scripts/etl-mariadb-to-postgres.mjs`) | **NÃO EXECUTADO** | Aguarda permissão do proprietário para iniciar MariaDB XAMPP (porta `3306` parada) e string do Postgres destino. |
| Testes Hyperdrive + Worker remoto staging/produção | **NÃO EXECUTADO** | Aguarda `CLOUDFLARE_ACCOUNT_ID`, IDs Hyperdrive e projetos Supabase criados pelo proprietário. |

---

## 3. Limitações Registradas

- A compatibilidade real TCP do driver `pg` com **Cloudflare Hyperdrive** em produção/homologação depende da criação do recurso Hyperdrive no painel Cloudflare (`typeof pg.Client === 'function'` e bundle no `workerd` já estão validados).
- Para operação em **Cloudflare Workers Free** (limite de `10 ms` de CPU), recomenda-se ativar a **Alternativa A** (`supabase/functions/auth-hash`) ou optar por **Alternativa B** (Supabase Auth) / **Workers Paid**, conforme detalhado em [`docs/SEGURANCA.md`](./SEGURANCA.md).
