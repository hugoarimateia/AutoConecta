# Relatório de Testes e Validações Cloud V3.4 — AutoConecta

**Data da última execução:** 15/12/2026  
**URL Alvo Validada:** `https://autoconecta-staging.hugo-arimateia.workers.dev` (Worker Version `49dcb5c0-980c-4c97-b017-785903c11aef`)

---

## 1. Resumo dos Resultados

| Conjunto | Resultado | Observação |
| :--- | :--- | :--- |
| Typecheck + Build + Staging Dry-Run | **APROVADO** | `npm run typecheck`, `npm run build` e `wrangler deploy --env staging --dry-run` com exit `0`. |
| Banco Staging (`tuxqikpnzzpcnxkpupru`) + Hyperdrive | **APROVADO** | `GET /api/health` retornou `200 OK` com `"database":"connected"` e `"demoMode":true`. |
| Edge Function `auth-hash` (staging remoto) | **APROVADO** | Segurança (`401/415/413/400`), hash (`175 ms`), verify (`187 ms`) e 5x concorrência (`477–488 ms`) aprovados. |
| Suíte `scripts/test-api.mjs` contra Staging (`29` testes) | **28 APROVADO(S), 1 REPROVADO** | Todos os fluxos de negócio/RN01–RN07/concorrência/Storage passaram; `SEC-RATELIMIT` reprovou na borda Free (explicado abaixo). |
| Fluxo `/api/auth/logout` + cookies HTTPS (`HttpOnly` + `Secure`) | **APROVADO** | `login=200`, `hasHttpOnly=true`, `hasSecure=true`, `logout=200`, `/auth/me=401` após logout. |
| Storage Privado (acesso anônimo bloqueado) + Varredura de Bundle | **APROVADO** | Endpoint público retorna `400 NoSuchBucket`; `BUNDLE_LEAKS=0` em `frontend/dist/assets/*.js`. |
| Telemetria Cloudflare (`wrangler tail`) | **APROVADO (`76` reqs)** | `0` exceções, `0` `exceededCpu`, `cpuTime` de login em `3–5 ms`. |
| Inspeção Chrome DevTools / Playwright E2E | **NÃO EXECUTADO** | `DevToolsActivePort (ENOENT)` no Chrome do host e `@playwright/test` não instalado localmente. |
| GitHub Actions CI & `deploy-staging.yml` no GitHub | **NÃO EXECUTADO** | Aguarda abertura de PR para `develop` e cadastro dos secrets de staging no repositório GitHub. |

---

## 2. Detalhamento da Suíte `scripts/test-api.mjs` em Homologação

| Código | Descrição | Status | Evidência Real |
| :--- | :--- | :--- | :--- |
| `INFRA-01` | Health check + PostgreSQL + `no-store` | **APROVADO** | `200 OK`, `database=connected`, `Cache-Control: private, no-store, no-cache, must-revalidate` |
| `INFRA-02` | Rota `/api` inexistente retorna JSON 404 | **APROVADO** | `404 application/json` (`NOT_FOUND`) |
| `TA01.1` / `TA01.2` | Cadastro válido (sem `senha_hash`) e rejeição de inválido/`ADMIN` | **APROVADO** | `201` (`user_id=15`) e `400` |
| `AUTH-01` | Login 3 perfis + `/auth/me` + credencial incorreta | **APROVADO** | `CANDIDATO`, `INSTRUTOR`, `PENDENTE`, `ADMIN` autenticados; incorreta `401` |
| `SEC-CSRF` | Bloqueio mutação autenticada sem `X-CSRF-Token` | **APROVADO** | `403 Forbidden` |
| `TA02.1` / `TA02.2` / `TA03.1` | Busca filtros/vazia e perfil público sem vazar docs | **APROVADO** | Apenas aprovados exibidos; docs privados omitidos |
| `RN01-BLOCK` | Bloqueio de agendamento para instrutor pendente | **APROVADO** | `409 Conflict` (após ajuste de ordem em `booking.service.ts`) |
| `TA04.1` / `TA11.1` / `TA09.2` / `TA04.2` | Agendamento, confirmação, bloqueio exclusão veículo, conflito | **APROVADO** | `201` → `200` → `409` veículo → `409` conflito |
| `RN02-CONC` | Concorrência real: 2 confirmações simultâneas no mesmo horário | **APROVADO** | `1x 200` + `1x 409` garantido sob transação e constraint `EXCLUDE USING GIST` |
| `TA11.2` | Reagendamento recusa preserva `CONFIRMADO` + aceite atualiza | **APROVADO** | `2027-01-08 10:00` confirmado |
| `TA07.2` / `TA06.1` | Bloqueio avaliação antecipada + pagamento demo + idempotência | **APROVADO** | `409` RN06; recusa/retentativa/confirmação + `idempotentReplay=true` |
| `TA15.1` / `TA12.1` / `TA05.1` / `TA07.1` | Chat + bloqueio terceiro, conclusão aula, progresso, avaliação | **APROVADO** | Terceiro `403`; outro instrutor `403`; relatório e avaliação 5/5 gravados |
| `TA08.1` / `TA08.2` | Upload privado Supabase Storage + magic bytes + download RBAC | **APROVADO** | `.txt` enviado (`201`), dono/admin `200`, candidato `403`; `.pdf` falso `400` |
| `TA13.1` / `TA14.1` / `TA16.1` / `TA17.1` | Financeiro, aprovação admin, denúncia, RBAC admin + auditoria | **APROVADO** | `bruto=R$320, liquido=R$288`; candidato/instrutor `403`; auditoria `25` eventos |
| `SEC-RATELIMIT` | Bloqueio HTTP `429` em rajada de `/api/auth/login` | **REPROVADO** | 50 requisições rápidas em `5` lotes retornaram `401` na borda Free devido à consistência eventual/sharding do binding `ratelimits` da Cloudflare (detalhes em [`docs/SEGURANCA.md`](./SEGURANCA.md)) |
