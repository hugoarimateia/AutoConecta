# Relatório do Primeiro Deploy de Homologação — AutoConecta V3.4

**Data/Hora:** 15/12/2026  
**Branch de integração:** `chore/cloud-integration`  
**URL Pública de Homologação:** **`https://autoconecta-staging.hugo-arimateia.workers.dev`**  
**Version ID publicado:** `49dcb5c0-980c-4c97-b017-785903c11aef` (Startup `62 ms`, Upload `3385.05 KiB` / gzip `710.53 KiB`)

---

## 1. Inventário Real Provisionado e Verificado

| Componente | Identificador / URL Real | Estado | Evidência Observada |
| :--- | :--- | :--- | :--- |
| **GitHub** | `https://github.com/hugoarimateia/AutoConecta.git` | **Publicado** | Branches `main`, `develop` (`49d56af`) e `chore/cloud-integration` sincronizadas sem force-push. |
| **Worker Cloudflare Staging** | `https://autoconecta-staging.hugo-arimateia.workers.dev` | **Online (`200`)** | Erro `10034` resolvido. `GET /` `200 text/html`; `GET /candidato/buscar` `200 text/html`; `GET /api/rota-inexistente` `404 application/json`. |
| **Health Check + Banco** | `GET /api/health` | **`200 OK`** | `{"status":"ok","service":"autoconecta-api","database":"connected","demoMode":true,"timezone":"America/Fortaleza"}`, `Cache-Control: private, no-store, no-cache, must-revalidate`. |
| **Secrets Cloudflare Staging** | Worker `autoconecta-staging` | **Configurados** | `npx wrangler secret list --env staging`: `AUTH_HASH_INTERNAL_SECRET`, `JWT_SECRET`, `SUPABASE_SECRET_KEY` (`sb_secret_...`), `FRONTEND_URL`, `CORS_ALLOWED_ORIGINS`. Zero secrets no bundle frontend (`BUNDLE_LEAKS=0`). |
| **Hyperdrive Staging** | `autoconecta-staging-db` (`e21409d1c3e64629bb91335844e15943`) | **Conectado** | Origem direta `db.tuxqikpnzzpcnxkpupru.supabase.co:5432`, usuário `autoconecta_app`, cache desabilitado (`disabled`), `--sslmode require`. |
| **Supabase Staging** | `tuxqikpnzzpcnxkpupru` (`Postgres 17.12`) | **Migrado e Seedado** | `14` tabelas, `23` FKs, `10` triggers, `47` índices, `btree_gist`, `excl_agend_instrutor_sobreposicao`, RLS nas `14` tabelas, `2` migrations registradas. |
| **Storage Privado** | `instructor-documents` | **Privado e Funcional** | Acesso público retorna `400 NoSuchBucket`; `TA08.1` realizou upload real em nuvem, download do instrutor (`200`), admin (`200`) e bloqueio a candidato (`403`). |
| **Edge Function `auth-hash`** | `https://tuxqikpnzzpcnxkpupru.supabase.co/functions/v1/auth-hash` | **Ativa e Segura** | `401` sem/com segredo inválido, `415` non-JSON, `413` >1KB, `400` cost 14, `200` hash (`175 ms`) e verify (`187 ms`), 5x concorrência `477–488 ms`, sem fallback local no Worker. |
| **Produção (`jwwvzhmxciiyvfzscgjo` / `autoconecta-prod`)** | — | **Intocada** | Nenhuma alteração, migration ou publicação executada em produção. |

---

## 2. Resultado dos Testes Funcionais e Concorrência

Executados sobre a URL real **`https://autoconecta-staging.hugo-arimateia.workers.dev/api`** (`scripts/test-api.mjs`): **`28 APROVADO(S), 1 REPROVADO(S)`** *(detalhes em [`docs/RELATORIO_TESTES_CLOUD.md`](./RELATORIO_TESTES_CLOUD.md))*:

- **Aprovados (28/29):** `INFRA-01`, `INFRA-02`, `TA01.1` (cadastro sem vazar `senha_hash`), `TA01.2`, `AUTH-01` (login 3 perfis + `/auth/me`), `SEC-CSRF` (`403` sem `X-CSRF-Token`), `TA02.1`, `TA02.2`, `TA03.1`, `RN01-BLOCK` (`409` para instrutor pendente após correção de precedência em `booking.service.ts`), `TA04.1`, `TA11.1`, `TA09.2` (`409` veículo vinculado), `TA04.2`, **`RN02-CONC`** (`Promise.all` simultâneo → `1x 200` e `1x 409`), `TA11.2`, `TA07.2` (`409` RN06), `TA06.1` (pagamento simulado + idempotência), `TA15.1` (chat + terceiro `403`), `TA12.1`, `TA05.1`, `TA07.1`, `TA08.1` (upload/download privado Supabase Storage), `TA08.2` (`400` magic bytes inválidos), `TA13.1`, `TA14.1`, `TA16.1`, `TA17.1` (RBAC + auditoria), além da verificação direta de `POST /api/auth/logout` (`200`, cookies `HttpOnly` + `Secure`, `/api/auth/me` → `401` após logout).
- **Reprovado (1/29):** `SEC-RATELIMIT` — mesmo com `env.AUTH_RATE_LIMITER.limit(...)` executado diretamente na borda em `backend/src/worker.ts`, 50 tentativas rápidas retornaram `401` em vez de `429` neste PoP Free devido à natureza eventualmente consistente / por máquina do binding `ratelimits` da Cloudflare.

---

## 3. Consumo de CPU vs. Latência Total (Telemetria Real Cloudflare)

Amostra capturada via `npx wrangler tail --env staging --format json` durante a bateria de testes (`76` invocações observadas):

| Métrica | Valor Real Observado | Observação |
| :--- | :--- | :--- |
| Invocações capturadas | `76` (`outcomes: { "ok": 76 }`) | `0` exceções e `0` erros `exceededCpu` |
| **CPU do Worker (`cpuTime`) em `/api/auth/login`** | **`3–5 ms`** | Abaixo do limite de `10 ms` do Workers Free graças à delegação `auth-hash` |
| **CPU do Worker (`cpuTime`) global** | Min `2 ms` \| Média `9.71 ms` \| Máx `50 ms` | Picos eventuais ocorreram sem exceder tolerância de burst / sem `exceededCpu` |
| **Latência total ponta a ponta (`wallTime` na borda)** | Min `2 ms` (assets) \| Média `605.88 ms` \| Máx `1813 ms` | Inclui rede até Supabase `us-east-1` via Hyperdrive e Edge Function |
| **Latência HTTP do cliente (Brasil → Worker → Supabase)** | `/api/health` frio `2114 ms`, quente `272 ms`; busca `287 ms` | Inclui RTT completo internet cliente + edge + banco |

---

## 4. Limitações Técnicas Restantes e Estado de CI/CD

1. **Verificação E2E visual (`browser` / Playwright):** Não executada nesta máquina porque o navegador Chrome local estava sem porta de debug remoto (`DevToolsActivePort ENOENT`) e `@playwright/test` não está instalado nas dependências locais.
2. **TLS Hyperdrive (`sslmode=require`):** Hyperdrive exige `--ca-certificate-id` pré-cadastrado na Cloudflare para `--sslmode verify-full` (`[code: 2007]`). O procedimento para elevar de `require` para `verify-full` consta em [`docs/DEPLOY.md`](./DEPLOY.md).
3. **Rate Limiting em Borda:** Recomenda-se adicionar **Cloudflare WAF Rate Limiting Rule** em domínio próprio antes de produção para complementar `AUTH_RATE_LIMITER`.
4. **GitHub Actions:** Workflows `ci.yml`, `deploy-staging.yml` e `deploy-prod.yml` estão configurados no repositório. A execução automatizada em staging aguarda o proprietário cadastrar os secrets de Environment `staging` no GitHub (`CLOUDFLARE_API_TOKEN`, `SUPABASE_ACCESS_TOKEN`, `SUPABASE_DB_PASSWORD_STAGING`), `STAGING_BASE_URL` e `STAGING_DEPLOY_ENABLED=true`, além do merge do PR `chore/cloud-integration → develop`.
