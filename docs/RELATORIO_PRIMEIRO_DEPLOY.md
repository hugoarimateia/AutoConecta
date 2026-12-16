# Relatório de Deploy de Homologação — AutoConecta V3.5

**Data/Hora da última atualização:** 16/12/2026  
**Branch de integração:** `chore/cloud-integration`  
**URL Pública de Homologação:** **`https://autoconecta-staging.hugo-arimateia.workers.dev`**  
**Version ID ativo (V3.5):** `53b03837-5b73-4647-84d9-9b289de0ef08` (Startup `52 ms`, Upload `3394.93 KiB` / gzip `713.16 KiB`; versão anterior V3.4: `49dcb5c0-980c-4c97-b017-785903c11aef`)

---

## 1. Inventário Real Provisionado e Verificado

| Componente | Identificador / URL Real | Estado | Evidência Observada |
| :--- | :--- | :--- | :--- |
| **GitHub** | `https://github.com/hugoarimateia/AutoConecta.git` | **Publicado** | Branches `main` (`49d56af`), `develop` (`49d56af`) e `chore/cloud-integration` atualizadas sem force-push. |
| **Worker Cloudflare Staging** | `https://autoconecta-staging.hugo-arimateia.workers.dev` | **Online (`200`)** | Migration Durable Object `v1` (`new_sqlite_classes: ["AuthRateLimiterDO"]`) aplicada. SPA HTML `200`, API 404 JSON. |
| **Health Check + Banco** | `GET /api/health` | **`200 OK`** | `{"status":"ok","service":"autoconecta-api","database":"connected","demoMode":true,"timezone":"America/Fortaleza"}`. |
| **Rate Limiting Distribuído** | `AUTH_RATE_LIMITER` + `AuthRateLimiterDO` | **Validado (`429`)** | Bloqueio atômico em SQLite DO por IP (`15/60s` login, `10/60s` register) e IP+e-mail (`8/60s` login, `5/60s` register), header `Retry-After`, fail-closed `503`. |
| **Secrets Cloudflare Staging** | Worker `autoconecta-staging` | **Configurados** | `AUTH_HASH_INTERNAL_SECRET`, `JWT_SECRET`, `SUPABASE_SECRET_KEY`, `FRONTEND_URL`, `CORS_ALLOWED_ORIGINS`. Zero secrets no bundle frontend. |
| **Hyperdrive Staging** | `autoconecta-staging-db` (`e21409d1c3e64629bb91335844e15943`) | **Conectado** | Origem direta `db.tuxqikpnzzpcnxkpupru.supabase.co:5432`, usuário `autoconecta_app`, `--caching-disabled`, `--sslmode require`. |
| **Supabase Staging** | `tuxqikpnzzpcnxkpupru` (`Postgres 17.12`) | **Migrado e Seedado** | `14` tabelas, `23` FKs, `10` triggers, `47` índices, `btree_gist`, `excl_agend_instrutor_sobreposicao`, RLS nas `14` tabelas, `2` migrations registradas. |
| **Storage Privado** | `instructor-documents` | **Privado e Funcional** | Upload/download privado autenticado validado tanto na suíte API (`TA08.1`) quanto via browser real no Playwright (`Desktop` e `Mobile`). |
| **Edge Function `auth-hash`** | `https://tuxqikpnzzpcnxkpupru.supabase.co/functions/v1/auth-hash` | **Ativa e Segura** | `X-Internal-Auth` (`timingSafeEqual`), limite `1024` bytes, bcrypt cost `10`, sem fallback local em staging/produção. |
| **Produção (`jwwvzhmxciiyvfzscgjo` / `autoconecta-prod`)** | — | **Intocada** | Nenhuma alteração, migration ou publicação executada em produção. |

---

## 2. Resultado dos Testes Funcionais, Segurança e E2E (V3.5)

- **Rate limiting determinístico (`npm run test:ratelimit`):** **`6/6` cenários aprovados**.
- **Suíte API/Concorrência/Segurança (`scripts/test-api.mjs`) contra staging:** **`31 APROVADO(S), 0 REPROVADO(S)`** *(todos os 29 cenários originais + `SEC-RATELIMIT-BYPASS` + `SEC-RATELIMIT-RECOVERY`; detalhes em [`docs/RELATORIO_TESTES_CLOUD.md`](./RELATORIO_TESTES_CLOUD.md))*.
- **Playwright E2E Headless (`npx playwright test`) contra staging:** **`12 passed (2.1m)`** nos viewports `Desktop Chromium` e `Mobile Chromium`, validando ausência de senha hardcoded, F5/SPA fallback, cadastro, candidato, instrutor (com upload privado) e administrador sem erros críticos de console.

---

## 3. Consumo de CPU vs. Latência Total (Telemetria Real V3.5)

Amostra capturada via `npx wrangler tail --env staging --format json` durante os testes completos (`321` eventos = `271` HTTP + `50` Durable Object):

| Métrica | Valor Real V3.5 | Comparativo V3.4 |
| :--- | :--- | :--- |
| Invocações / Exceções / `exceededCpu` | `321` (`284 ok`, `37 canceled`) \| `0` exceções \| **`0` `exceededCpu`** | `76` invocações \| `0` exceções \| `0` `exceededCpu` |
| **`AuthRateLimiterDO` CPU** | Mín `0 ms` \| **p50 `0 ms`** \| **p95 `1 ms`** \| Média `0.16 ms` \| Máx `4 ms` | Não existente em V3.4 |
| **Worker HTTP `cpuTime`** | Mín `0 ms` \| **p50 `7 ms`** \| **p95 `27 ms`** \| Média `9.0 ms` \| **Máx `44 ms`** | Mín `2 ms` \| p50 `7 ms` \| p95 `20 ms` \| Média `9.71 ms` \| Máx `50 ms` |
| **Worker HTTP `wallTime`** | Mín `2 ms` \| **p50 `280 ms`** \| **p95 `1522 ms`** \| Média `413.24 ms` \| Máx `1966 ms` | Mín `2 ms` \| p50 `365 ms` \| p95 `1464 ms` \| Média `605.88 ms` \| Máx `1813 ms` |

---

## 4. Pendências Remanescentes Para Produção

1. **TLS Hyperdrive (`verify-full`):** `autoconecta-staging-db` segue operacional com `--sslmode require`. O download do certificado oficial `prod-ca-2021.crt` exige acesso autenticado ao Supabase Dashboard pelo proprietário (ver passo a passo em [`docs/DEPLOY.md`](./DEPLOY.md)).
2. **Pull Request e Merge `chore/cloud-integration` → `develop`:** Abrir o PR e revisar os checks da CI antes de integrar `develop`.
3. **Configuração do GitHub Environment `staging` e revisão de plano GitHub:** Documentado integralmente em [`docs/RELATORIO_CI_CD.md`](./RELATORIO_CI_CD.md).
