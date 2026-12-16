# Status da Integração Cloud & DevOps — AutoConecta V3.5

> **Documento central de contexto técnico.** Qualquer desenvolvedor ou agente Antigravity deve consultar este arquivo para retomar o trabalho sem depender do histórico de conversa anterior.

**Data da última atualização:** 16/12/2026  
**Branch ativa:** `chore/cloud-integration`  
**Branches publicadas no GitHub (`https://github.com/hugoarimateia/AutoConecta.git`):** `main` (`49d56af`), `develop` (`49d56af`), `chore/cloud-integration` (aguardando PR e merge para `develop`)  
**URL pública de homologação ativa:** `https://autoconecta-staging.hugo-arimateia.workers.dev`  
**Fase atual:** **Homologação definitiva V3.5 aprovada (`31/31` API/Segurança + `12/12` Playwright E2E Desktop & Mobile + `6/6` rate limiting determinístico + `0` erros de runtime/CPU).** Produção (`jwwvzhmxciiyvfzscgjo` / `autoconecta-prod`) permanece **intocada**.

---

## 1. Recursos Provisionados e Identificadores Oficiais

| Recurso | Homologação (`staging`) | Estado Real | Produção (`production`) — INTOCADA |
| :--- | :--- | :--- | :--- |
| **GitHub Repo** | `https://github.com/hugoarimateia/AutoConecta.git` | `main`, `develop` (`49d56af`), `chore/cloud-integration` atualizada | Bloqueada (`workflow_dispatch` manual em `main`) |
| **Worker Cloudflare** | `https://autoconecta-staging.hugo-arimateia.workers.dev` | **Ativo** (`Version ID: 53b03837-5b73-4647-84d9-9b289de0ef08`, Startup `52 ms`) | `autoconecta-prod` (**Não publicado**) |
| **Durable Object (SQLite)** | `AuthRateLimiterDO` (`AUTH_RATE_LIMITER_DO`, migration `v1`) | **Ativo no Workers Free** (`0–4 ms` CPU, p50 `0 ms`, p95 `1 ms`) | Declarado em `wrangler.jsonc` |
| **Cloudflare Account** | `487c35a4b62c1de6169557f2e06528e9` (`hugo.arimateia@aluno.uepb.edu.br`) | Verificada e autenticada via Wrangler | Mesma conta |
| **Hyperdrive** | `autoconecta-staging-db` (`e21409d1c3e64629bb91335844e15943`) | **Ativo** (`--caching-disabled`, `--sslmode require`, role `autoconecta_app`, limite `20`) | `REPLACE_WITH_PROD_HYPERDRIVE_ID` |
| **Supabase Project** | `tuxqikpnzzpcnxkpupru` (`https://tuxqikpnzzpcnxkpupru.supabase.co`, PG `17.12`) | **Migrado e populado** com dados fictícios de homologação | `jwwvzhmxciiyvfzscgjo` (**Não alterado**) |
| **Role Runtime Postgres** | `autoconecta_app` | **Ativa com `LOGIN`** e privilégios granulares (sem `BYPASSRLS`) | Pendente de produção |
| **Bucket Storage** | `instructor-documents` | **Privado (`public=false`)** validado via upload/download autenticado e bloqueio a terceiros | Pendente de produção |
| **Edge Function Auth** | `https://tuxqikpnzzpcnxkpupru.supabase.co/functions/v1/auth-hash` | **Ativa e validada** (`X-Internal-Auth` sincronizado entre Edge e Worker) | Pendente de produção |

---

## 2. Evidências Reais Mais Recentes (V3.5)

- **Verificação das 10 contas oficiais (`npm run verify:demo-accounts`):** `10/10` logins válidos (hashes `bcrypt` cost 10 em `public.usuarios.senha_hash`, senhas parametrizadas por perfil via `DEMO_ADMIN_PASSWORD`, `DEMO_CANDIDATE_PASSWORD` e `DEMO_INSTRUCTOR_PASSWORD` com registro privado em `DEMO_CREDENTIALS.local.md`), RBAC por perfil (`ADMIN=200`, `CANDIDATO/INSTRUTOR=403` em `/admin`), restrições RN01 de `pendente@autoconecta.test` e `recusado@autoconecta.test` validadas (`409` no agendamento e ocultos na busca), contas manuais preservadas e `DEMO_CREDENTIALS.local.md` ignorado pelo `.gitignore`.
- **`GET /api/health`:** `200 OK` (`{"status":"ok","service":"autoconecta-api","database":"connected","demoMode":true,"timezone":"America/Fortaleza"}`).
- **Rate Limiting determinístico (`npm run test:ratelimit`):** **`6/6` cenários aprovados** (limite IP, limite IP+e-mail, contorno por alteração de corpo, isolamento de vítima em outro IP, concorrência atômica e expiração/poda).
- **Suíte [scripts/test-api.mjs](file:///d:/Documentos/Projetos/AutoConecta/scripts/test-api.mjs) contra staging (`31` cenários):** **`31 APROVADO(S), 0 REPROVADO(S)`**, incluindo **`SEC-RATELIMIT`** (`429 Too Many Requests` + `Retry-After=7s`), **`SEC-RATELIMIT-BYPASS`** (`429` mantido ao variar e-mail e spoofar `X-Forwarded-For`) e **`SEC-RATELIMIT-RECOVERY`** (`200 OK` após expiração da janela).
- **Playwright E2E Headless ([tests/e2e/autoconecta.spec.ts](file:///d:/Documentos/Projetos/AutoConecta/tests/e2e/autoconecta.spec.ts)) contra staging (`Desktop Chromium` + `Mobile Chromium`):** **`12 passed (2.1m)`**, cobrindo rotas públicas, fallback SPA (F5), JSON 404, cadastro, candidato, instrutor (incluindo upload privado) e administrador com `0` erros críticos de console/página.
- **Telemetria Cloudflare (`wrangler tail --env staging --format json`, `321` eventos = `271` HTTP + `50` `AuthRateLimiterDO`):** `0` exceções e `0` `exceededCpu`. HTTP Worker `cpuTime`: mín `0 ms`, **p50 `7 ms`**, **p95 `27 ms`**, média `9.0 ms`, **máx `44 ms`** (abaixo do pico de `50 ms` da V3.4); `wallTime`: mín `2 ms`, **p50 `280 ms`**, **p95 `1522 ms`**, média `413.24 ms`, máx `1966 ms`. `AuthRateLimiterDO` `cpuTime`: mín `0 ms`, **p50 `0 ms`**, **p95 `1 ms`**, média `0.16 ms`, máx `4 ms`.

---

## 3. Próxima Etapa Exata

1. Abrir e revisar o Pull Request no GitHub: `chore/cloud-integration` → `develop`.
2. Após aprovação da CI, realizar o merge em `develop` para sincronizar a base oficial dos demais desenvolvedores.
3. Antes da entrada em produção (`main`), seguir as recomendações documentadas em [`docs/RELATORIO_HOMOLOGACAO_FINAL.md`](./RELATORIO_HOMOLOGACAO_FINAL.md) e [`docs/RELATORIO_CI_CD.md`](./RELATORIO_CI_CD.md):
   - Baixar manualmente `prod-ca-2021.crt` no painel Supabase e atualizar o Hyperdrive para `--sslmode verify-full`.
   - Configurar secrets de Environment no GitHub com menor privilégio e avaliar plano **Workers Paid** caso picos de CPU (`27–44 ms` em escritas pesadas) se aproximem do limite sob carga concorrente real em produção.
