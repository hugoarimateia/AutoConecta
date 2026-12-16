# Relatório de Testes e Validações Cloud V3.5 — AutoConecta

**Data da última execução:** 16/12/2026  
**URL Alvo Validada:** `https://autoconecta-staging.hugo-arimateia.workers.dev` (Worker Version `53b03837-5b73-4647-84d9-9b289de0ef08`)

---

## 1. Resumo Executivo dos Resultados

| Conjunto | Resultado | Evidência Real |
| :--- | :--- | :--- |
| Typecheck + Build + Staging Dry-Run | **APROVADO** | `npm run typecheck`, `npm run build` e `npx wrangler deploy --env staging --dry-run` com exit `0` e binding `AuthRateLimiterDO`. |
| Banco Staging (`tuxqikpnzzpcnxkpupru`) + Hyperdrive | **APROVADO** | `GET /api/health` retornou `200 OK` com `"database":"connected"` e `"demoMode":true`. |
| Rate Limiting Determinístico (`npm run test:ratelimit`) | **APROVADO (`6/6`)** | `scripts/test-rate-limit.mjs` validou janelas por IP, IP+e-mail, contorno de corpo, não bloqueio de terceiros, concorrência e expiração/poda. |
| Suíte `scripts/test-api.mjs` contra Staging (`31` cenários) | **APROVADO (`31/31`)** | Todos os **29** testes originais (incluindo `SEC-RATELIMIT` `429` + `Retry-After`) mais **`SEC-RATELIMIT-BYPASS`** e **`SEC-RATELIMIT-RECOVERY`** aprovados. |
| Playwright E2E Headless (`@playwright/test@1.66.0`) | **APROVADO (`12/12`)** | `6` testes em `Desktop Chromium` + `6` testes em `Mobile Chromium` aprovados contra staging (`2.1m`), `trace: 'off'`. |
| Telemetria Cloudflare (`wrangler tail`) | **APROVADO (`321` eventos)** | `271` execuções HTTP + `50` invocações `AuthRateLimiterDO`; `0` exceções e `0` `exceededCpu`. |
| GitHub Actions CI & `deploy-staging.yml` no GitHub | **PRONTO / AGUARDANDO PR** | Workflows atualizados em `chore/cloud-integration`; execução no GitHub aguarda abertura/push do PR e secrets de staging. |

---

## 2. Detalhamento da Suíte `scripts/test-api.mjs` em Homologação (`31/31`)

| Código | Descrição | Status | Evidência Real |
| :--- | :--- | :--- | :--- |
| `INFRA-01` | Health check + PostgreSQL + `no-store` | **APROVADO** | `200 OK`, `database=connected`, `Cache-Control: private, no-store, no-cache, must-revalidate` |
| `INFRA-02` | Rota `/api` inexistente retorna JSON 404 | **APROVADO** | `404 application/json` (`NOT_FOUND`) |
| `TA01.1` / `TA01.2` | Cadastro válido (sem `senha_hash`) e rejeição de inválido/`ADMIN` | **APROVADO** | `201` (`user_id=24`) e `400` para `ADMIN`/campos inválidos |
| `AUTH-01` | Login 3 perfis + `/auth/me` + credencial incorreta | **APROVADO** | `CANDIDATO`, `INSTRUTOR`, `PENDENTE`, `ADMIN` autenticados; incorreta `401` |
| `SEC-CSRF` | Bloqueio mutação autenticada sem `X-CSRF-Token` | **APROVADO** | `403 Forbidden` |
| `TA02.1` / `TA02.2` / `TA03.1` | Busca filtros/vazia e perfil público sem vazar docs | **APROVADO** | `1` aprovado retornado; busca vazia `0`; perfil `Carlos Silva, 1 veículo(s)` |
| `RN01-BLOCK` | Bloqueio de agendamento para instrutor pendente | **APROVADO** | `409 Conflict` |
| `TA04.1` / `TA11.1` / `TA09.2` / `TA04.2` | Agendamento, confirmação, bloqueio exclusão veículo, conflito | **APROVADO** | `agendamento_id=13, preco=80.00` → `CONFIRMADO` → `409` vínculo veículo → `409` conflito RN02 |
| `RN02-CONC` | Concorrência real: 2 confirmações simultâneas no mesmo horário | **APROVADO** | `1x 200` + `1x 409` garantido sob transação e `EXCLUDE USING GIST` |
| `TA11.2` | Reagendamento recusa preserva `CONFIRMADO` + aceite atualiza | **APROVADO** | Reagendado para `2027-01-08 10:00` |
| `TA07.2` / `TA06.1` | Bloqueio avaliação antecipada + pagamento demo + idempotência | **APROVADO** | `409` RN06; `payment_id=6` confirmado + replay idempotente |
| `TA15.1` / `TA12.1` / `TA05.1` / `TA07.1` | Chat + bloqueio terceiro, conclusão aula, progresso, avaliação | **APROVADO** | Terceiro `403`; outro instrutor `403`; relatório `#5` e nota `5/5` + duplicata `409` |
| `TA08.1` / `TA08.2` | Upload privado Supabase Storage + magic bytes + download RBAC | **APROVADO** | `doc_id=6` privado OK; `.pdf` falso `400` magic bytes bloqueado |
| `TA13.1` / `TA14.1` / `TA16.1` / `TA17.1` | Financeiro, aprovação admin, denúncia, RBAC admin + auditoria | **APROVADO** | `bruto=R$400, liquido=R$360`; `instrutor_id=12` aprovado; `denuncia_id=4` resolvida; `candidato=403, instrutor=403`, auditoria `25` eventos |
| `SEC-RATELIMIT` | Rajada repetida em `/api/auth/login` bloqueia com HTTP `429` | **APROVADO** | **`429 Too Many Requests` + `Retry-After=7s`** (`TOO_MANY_REQUESTS`) via `AuthRateLimiterDO` |
| `SEC-RATELIMIT-BYPASS` | Alterar e-mail no corpo ou spoofar `X-Forwarded-For` não contorna | **APROVADO** | Bloqueio `429` mantido com outro e-mail e `X-Forwarded-For: 203.0.113.77` |
| `SEC-RATELIMIT-RECOVERY` | Expiração da janela restabelece login legítimo | **APROVADO** | Login `candidato@autoconecta.test` retornou `200 OK` após aguardar `9s` (`Retry-After + 2s`) |

---

## 3. Detalhamento Playwright E2E Headless (`12/12`)

Executado em modo headless com `@playwright/test@1.66.0` (Chromium próprio `160.0.8195.19 / v1259`) diretamente sobre **`https://autoconecta-staging.hugo-arimateia.workers.dev`** nos projetos `Desktop Chromium` e `Mobile Chromium (Pixel 5)`:

| Cenário E2E | Desktop Chromium | Mobile Chromium | Cobertura Validada |
| :--- | :---: | :---: | :--- |
| Login sem senha hardcoded + erro de credenciais inválidas | **PASS (5.8s)** | **PASS (5.2s)** | Ausência de `AutoConecta@123`, banner de erro visível, `0` `pageerror`/`console.error`. |
| Fallback SPA no reload (F5) + JSON `404` em `/api/*` | **PASS (5.0s)** | **PASS (3.6s)** | `/cadastro` preservado no reload; `/api/rota-inexistente-e2e` retorna `404 application/json`. |
| Cadastro público de candidato fictício + logout | **PASS (6.4s)** | **PASS (7.0s)** | Formulário completo, redirecionamento `/candidato`, botão visível `Sair` Desktop/Mobile. |
| Candidato: login, F5, busca, perfil, agenda, progresso, avaliações e chat | **PASS (12.1s)** | **PASS (13.7s)** | Sessão persistida no F5, `Carlos Silva`, fluxo até `/candidato/agendar/:id`, `/aulas`, `/progresso`, `/avaliacoes`, `/mensagens`. |
| Instrutor: login, veículos, disponibilidade, upload privado e agenda | **PASS (10.8s)** | **PASS (12.9s)** | Veículo `QFA1A21`, envio de `.txt` fictício em `/instrutor/credenciais`, agenda, logout. |
| Admin: login, validação profissional, denúncias e auditoria | **PASS (10.8s)** | **PASS (12.9s)** | Filas carregadas, tabela `Trilha de auditoria` visível em ambos os viewports, logout. |

---

## 4. Telemetria Real de CPU e Latência (`321` Eventos Cloudflare)

Capturado com `npx wrangler tail --env staging --format json` durante a bateria E2E + suíte API:

| Grupo / Endpoint | Invocações | `cpuTime` mín / p50 / p95 / máx (ms) | `wallTime` mín / p50 / p95 / máx (ms) | `exceededCpu` |
| :--- | :---: | :---: | :---: | :---: |
| **Worker HTTP (todas as rotas `/api/*`)** | `271` | `0 / 7 / 27 / 44` *(média `9.0`)* | `2 / 280 / 1522 / 1966` *(média `413.24`)* | **`0`** |
| **Durable Object `AuthRateLimiterDO` (SQLite)** | `50` | `0 / 0 / 1 / 4` *(média `0.16`)* | `0 / 15 / 59 / 94` *(média `22.3`)* | **`0`** |
| `POST /api/auth/register` | `9` | `6 / 16 / 39 / 44` | `138 / 1522 / 1946 / 1966` | `0` |
| `POST /api/agendamentos/13/pagamento` | `2` | `15 / 15 / 15 / 39` | `1057 / 1057 / 1057 / 1087` | `0` |
| `POST /api/auth/login` (`200`/`401`/`429`) | `38` | `0 / 9 / 34 / 37` | `115 / 505 / 707 / 870` | `0` |
| `GET /api/registros-aula` | `3` | `8 / 16 / 16 / 37` | `274 / 307 / 307 / 312` | `0` |
| `GET /api/agendamentos` | `22` | `2 / 6 / 10 / 33` | `112 / 294 / 330 / 350` | `0` |
| `POST /api/documentos` | `5` | `6 / 27 / 30 / 32` | `142 / 1442 / 1686 / 1761` | `0` |
| `GET /api/auth/me` | `65` | `1 / 6 / 11 / 19` | `2 / 268 / 294 / 313` | `0` |

> **Análise objetiva:** O reuso de `ctx.pgClient` dentro de `withTransaction` (`backend/src/config/database.ts`) e o middleware `cors` cacheado (`backend/src/app.ts`) reduziram a mediana de `wallTime` de `365 ms` (V3.4) para `280 ms` (V3.5), a média de `wallTime` de `605.88 ms` para `413.24 ms`, e o pico máximo de `cpuTime` de `50 ms` para `44 ms` mesmo sob amostra 3,5x maior, mantendo `0` ocorrências de `exceededCpu`. Ainda assim, como rotas de escrita (`register`, `pagamento`, `documentos`) apresentam p95 de `27–39 ms` de CPU acima da média nominal de `10 ms` do plano Free, recomenda-se monitorar o consumo em homologação e avaliar **Workers Paid** para o ambiente de produção caso haja concorrência elevada sustentada.

### 4.1. Latência Segmentada Ponta-a-Ponta (Cliente Brasil → Worker → Hyperdrive/Storage → Supabase `us-east-1`, V3.6)

| Operação | Amostras | Mínimo (ms) | Mediana (ms) | Máximo (ms) | Observação |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `GET /api/health` | `4` | `241` | `258` | `784` | Inclui `SELECT 1` via Hyperdrive; `784 ms` em 1ª chamada |
| `GET /api/instrutores?municipio=Patos` | `4` | `249` | `254` | `264` | Consulta SQL relacional com join em veículos/avaliações |
| `GET /api/auth/me` | `4` | `364` | `380` | `407` | Verificação JWT + `SELECT` usuário autenticado |
| `GET /api/documentos/:id/download` | `4` | `549` | `973` | `1101` | Inclui stream autenticado do bucket privado Supabase Storage |
| Login UI completo (Brasil → Edge `auth-hash` → Hyperdrive) | `3` | `706` | `713` | `2134` | `706–713 ms` warm (`admin`/`instrutor`); `2134 ms` cold isolate |

### 4.2. Verificação de Contas Oficiais (`npm run verify:demo-accounts`)

- Executado **antes e depois** das suítes `Playwright E2E` e `test-api.mjs` contra staging: **`10/10` logins válidos (`200 OK`)**, `RBAC` confirmado (`ADMIN=200`, `CANDIDATO/INSTRUTOR=403` em `/admin/*`), restrições `RN01` validadas para `pendente@autoconecta.test` e `recusado@autoconecta.test` (ocultos da busca e `409 Conflict` ao agendar).
