# Segurança da Informação e Limites de Runtime — AutoConecta V3.5

---

## 1. Controles Implementados na Aplicação

1. **Autenticação e Sessão:**
   - Tokens JWT HMAC (`jsonwebtoken`) assinados no servidor com segredo `JWT_SECRET` injetado via secret de ambiente (nunca em código ou frontend).
   - Cookies `HttpOnly` e `SameSite=Lax`, com flag `Secure` ativada automaticamente em HTTPS, `staging` e `production`.
   - Nenhuma query ou endpoint expõe `senha_hash`.
   - Zero senhas demonstrativas no bundle público (`LoginPage.tsx` limpa) ou em arquivos versionados no Git.
   - Credenciais demonstrativas de homologação são parametrizadas por perfil via `DEMO_ADMIN_PASSWORD`, `DEMO_CANDIDATE_PASSWORD` e `DEMO_INSTRUCTOR_PASSWORD` (com registro privado local exclusivo em `DEMO_CREDENTIALS.local.md`, bloqueado pelo `.gitignore`, e uso estritamente restrito a `staging` — proibidas em `production`).
   - Guarda explícita em [`backend/src/database/db-guard.ts`](../backend/src/database/db-guard.ts) bloqueia execução acidental de `db:init` / `db:seed` contra produção (`jwwvzhmxciiyvfzscgjo`) ou contra hosts remotos sem opt-in explícito (`ALLOW_REMOTE_STAGING_DB=true` + `APP_ENV=staging`).
   - **Proteção recomendada da homologação (`Cloudflare Access`):** antes de compartilhar a URL `https://autoconecta-staging.hugo-arimateia.workers.dev` externamente, recomenda-se ativar **Cloudflare Access** (plano Zero Trust Free até 50 usuários) no painel **Workers & Pages → `autoconecta-staging` → Settings → Domains & Routes → Enable Cloudflare Access**, restringindo acesso ao subdomínio `workers.dev` por e-mails autorizados (evitando acesso ao painel `ADMIN` demonstrativo por terceiros não autorizados).
2. **Proteção CSRF e Origem:**
   - Double-submit cookie (`X-CSRF-Token` comparado via `crypto.timingSafeEqual`).
   - Validação dinâmica de cabeçalhos `Origin` e `Referer` contra allowlist (`CORS_ALLOWED_ORIGINS`, `FRONTEND_URL`) e mesma origem HTTPS da requisição.
3. **RBAC e Titularidade (RN05):**
   - Verificação obrigatória no servidor para `CANDIDATO`, `INSTRUTOR` e `ADMIN`, validando vínculo do registro em agendamentos, registros de aula, mensagens, documentos privados, pagamentos e denúncias.
4. **Rate Limiting Distribuído em Duas Camadas (`AUTH_RATE_LIMITER` + `AuthRateLimiterDO` SQLite):**
   - **Problema diagnosticado na V3.4 (`SEC-RATELIMIT`):** o binding `ratelimits` (`AUTH_RATE_LIMITER`) mantém contadores locais eventualmente consistentes por máquina de borda, permitindo rajadas distribuídas sem resposta `429` garantida.
   - **Solução implementada na V3.5:**
     - **Camada 1 (Borda rápida):** `env.AUTH_RATE_LIMITER` permanece ativo antes do Express para absorver picos óbvios em edge.
     - **Camada 2 (Autoritativa e fortemente consistente):** [`AuthRateLimiterDO`](../backend/src/durable-objects/auth-rate-limiter.do.ts) com **SQLite embarcado (`new_sqlite_classes`, compatível com plano Workers Free)** avalia atomicamente as janelas em [`backend/src/worker.ts`](../backend/src/worker.ts) **antes** do `httpServerHandler`, do PostgreSQL e da Edge Function `auth-hash`.
     - **Origem confiável do IP:** no runtime Workers utiliza **exclusivamente `cf-connecting-ip`** (ignorando `X-Forwarded-For` forjado pelo cliente).
     - **Chaves com privacidade + anti-DoS de terceiros:** gera hashes SHA-256 tanto de `ip` (`15 req/60s` em `login`, `10 req/60s` em `register`) quanto de `ip|normalizedEmail` (`8 req/60s` em `login`, `5 req/60s` em `register`). Alterar o e-mail no corpo esbarra no teto do IP; atacar um e-mail pelo IP A não bloqueia o usuário legítimo no IP B.
     - **Fail-closed e `Retry-After`:** respostas `429` retornam cabeçalho `Retry-After` preciso, `X-RateLimit-Remaining: 0` e `Cache-Control: private, no-store`. Se `AUTH_RATE_LIMITER_DO` estiver indisponível ou falhar em `staging`/`production`, o Worker responde HTTP `503` (`RATE_LIMITER_UNAVAILABLE`) sem fallback inseguro para `auth-hash`/bcrypt.
     - **Limpeza automática:** registros expirados são removidos a cada verificação e via `alarm()` do Durable Object, impedindo crescimento ilimitado.
   - **Proteção da Edge Function `auth-hash`:** exige `X-Internal-Auth` validado por `timingSafeEqual`, `Content-Type: application/json`, limite `1024` bytes e regex de custo `bcrypt` fixo em `10` rounds. O `Map` em memória de `auth-hash` é documentado estritamente como **defesa em profundidade por isolate** — a proteção distribuída real reside em `AuthRateLimiterDO` + autenticação interna.
5. **Upload e Storage Privado de Documentos:**
   - Upload em memória com `busboy` (`5 MB` máx.), validação combinada de **extensão + MIME + magic bytes** (`%PDF`, PNG, JPEG, texto sem bytes nulos).
   - Armazenamento exclusivamente privado no bucket `instructor-documents` do Supabase Storage (chaves relativas; zero escrita em disco no Workers). Testado em homologação com bloqueio a acesso público (`400 NoSuchBucket`), bloqueio `403` para candidato tentando baixar documento de instrutor (`TA08.1`) e upload real via navegador no Playwright E2E.
   - Download autenticado pelo backend enviando `Content-Disposition: attachment`, `X-Content-Type-Options: nosniff` e `Cache-Control: private, no-store`.
6. **Cache Control e Varredura de Bundle:**
   - Respostas `/api/*` emitem `Cache-Control: private, no-store, no-cache, must-revalidate`.
   - `frontend/public/_headers` impede cache longo de `/index.html` e aplica cache imutável somente em `/assets/*` (com hash Vite).
   - Playwright E2E e varredura estática confirmam `0` ocorrências de `sb_secret_`, `service_role`, `JWT_SECRET`, `AUTH_HASH_INTERNAL_SECRET` ou `AutoConecta@123` no bundle entregue ao navegador.
7. **Banco de Dados, TLS Hyperdrive e Supabase Data API:**
   - Consultas 100% parametrizadas via driver `pg` (`$1..$n`) com role dedicada `autoconecta_app` (`LOGIN`, sem `BYPASSRLS`, `DELETE` restrito e `auditoria` append-only).
   - Todas as 14 tabelas possuem **Row Level Security (RLS)** habilitado com acesso revogado para `anon` e `authenticated`.
   - **TLS Estrito no Hyperdrive (`verify-full` ATIVO em staging):** `autoconecta-staging-db` (`e21409d1c3e64629bb91335844e15943`) opera com `--caching-disabled` e **`--sslmode verify-full`**, validando cadeia CA (`supabase-root-2021-ca`, UUID `1a935ddd-eb22-4f98-9765-99ca61cb3727`, válido até `26/04/2031`) e correspondência estrita de hostname (`db.tuxqikpnzzpcnxkpupru.supabase.co`).

---

## 2. Consumo de CPU no Workers Free e Opções de Autenticação (Fase 05)

Durante a prova de conceito real no `workerd`, `bcryptjs` (`10 rounds`) consumiu `134–463 ms` de CPU — acima do limite nominal de `10 ms` do Workers Free. A **Alternativa A** delega `bcrypt` para `supabase/functions/auth-hash`.

Na V3.5, com a amostra ampliada para **`321` eventos reais em staging** (`271` HTTP + `50` `AuthRateLimiterDO`):

- **`AuthRateLimiterDO`:** `0–4 ms` CPU (`p50 = 0 ms`, `p95 = 1 ms`).
- **Worker HTTP global:** `0` `exceededCpu` e `0` exceções; `cpuTime` `min = 0 ms`, **`p50 = 7 ms`**, média `9.0 ms`, **`p95 = 27 ms`**, **`max = 44 ms`** (abaixo do pico de `50 ms` da V3.4 após reuso transacional de `ctx.pgClient` e cache de `cors`).
- **Atenção para produção:** embora o plano Free tenha tolerado os bursts pontuais de `27–44 ms` em `POST /api/auth/register` e `POST /api/agendamentos/:id/pagamento` sem nenhum `exceededCpu`, recomenda-se avaliar **Workers Paid ($5/mês)** ao promover `autoconecta-prod` para garantir margem confortável sob concorrência simultânea.

| Opção | Como Funciona | Impacto na Arquitetura |
| :--- | :--- | :--- |
| **Alternativa A (Ativa em staging `tuxqikpnzzpcnxkpupru`)** | `AUTH_HASH_FUNCTION_URL` + `AUTH_HASH_INTERNAL_SECRET` chamam `supabase/functions/auth-hash` (`X-Internal-Auth` com `timingSafeEqual`, sem fallback local). | Preserva 100% dos hashes `bcrypt`, IDs internos, JWT `HttpOnly` e cookies na Cloudflare sem custo adicional. |
| **Alternativa B** | Migrar autenticação para **Supabase Auth** (`usuarios.auth_user_id` ↔ `auth.users.id`). | Exige sincronização/redefinição de usuários e adaptação da gestão de sessão. |
| **Plano Pago Cloudflare** | **Cloudflare Workers Paid** ($5/mês, até 30s de CPU por requisição HTTP). | Elimina risco de teto de CPU tanto para `pg`/Express quanto para hashing direto se desejado. |

---

## 3. Auditoria de Segurança do Ambiente Público de Homologação (V4.1 — 17/12/2026)

Após a simplificação do acesso principal pelo proprietário (`https://autoconecta-staging.hugo-arimateia.workers.dev` respondendo `HTTP 200` anonimamente sem Cloudflare Access), foi executada auditoria real no código-fonte e contra os endpoints ativos em staging:

| Controle Auditado | Resultado Verificado | Evidência / Observação |
| :--- | :---: | :--- |
| **Endpoints públicos (`/api/instrutores`, `/:id`, `/:id/avaliacoes`)** | **CONFORME** | Retornam apenas dados públicos comerciais; `0` e-mails, `0` telefones, `0` `senha_hash` e `0` números de autorização expostos. |
| **Cadastro público (`POST /api/auth/register`)** | **CONFORME** | Schema Zod [`registerSchema`](../backend/src/validators/auth.validator.ts) restringe `perfil` a `CANDIDATO \| INSTRUTOR`. Tentativa de enviar `perfil: "ADMIN"` retornou `HTTP 400`. |
| **RBAC backend (`/api/admin/*`)** | **CONFORME** | Middlewares [`requireAuth` e `requireRoles('ADMIN')`](../backend/src/middlewares/auth.middleware.ts) em [`admin.routes.ts`](../backend/src/routes/admin.routes.ts) bloquearam anônimo (`401`) e `CANDIDATO`/`INSTRUTOR` (`403`) em todos os `GET` e `PATCH` administrativos testados ao vivo. |
| **Storage privado (`/api/documentos/12/download`)** | **CONFORME** | Retornou `401` anônimo e `403` para `CANDIDATO` (`RN05`). |
| **`LoginPage.tsx` e bundle frontend** | **CONFORME** | Estados iniciais vazios (`useState('')`), zero preenchimento automático e zero senhas em `frontend/dist`. |
| **Uso de `DEMO_MODE=true`** | **CONFORME** | Restrito a `MockPaymentProvider`, `seed.ts` e flag informativa em `/api/health` e `/api/pagamentos`; nunca contorna login, CSRF, RBAC ou RN01–RN07; [`env.ts`](../backend/src/config/env.ts) força `DEMO_MODE=false` quando `APP_ENV=production`. |
| **Credencial administrativa e revogação de sessões** | **CONFORME (Rotação V4.1.3)** | As **10/10** contas demonstrativas oficiais (`admin@`, `candidato@`, `candidato2@`, `instrutor@..5@`, `pendente@`, `recusado@`) foram rotacionadas em staging (`tuxqikpnzzpcnxkpupru`) com senhas aleatórias exclusivas (CSPRNG, `bcrypt` 10 rounds) e `JWT_SECRET` rotacionado em `autoconecta-staging` em 17/12/2026 (`Version ID: fd84e065-da41-4e94-b75d-bf05e62c3eba`). |

### Rotação Criptográfica V4.1.3, Invalidação de Sessões e Estado de Acesso (17/12/2026)

1. **Rotação executada com autorização expressa em staging (`tuxqikpnzzpcnxkpupru`):**
   - Atualizadas exclusivamente as colunas `public.usuarios.senha_hash` das **10 contas demonstrativas oficiais `@autoconecta.test`** com senhas aleatórias fortes de 24 caracteres geradas via `crypto.randomBytes` (`ADMIN`, `CANDIDATE` e `INSTRUCTOR` com segredos distintos), mantidas fora do Git em `.env` e `DEMO_CREDENTIALS.local.md` (ambos no `.gitignore`).
   - Nenhuma senha foi exibida em logs, terminal, commits ou relatórios; **todos os `40` registros totais e `6` contas cadastradas manualmente foram integralmente preservados**.
2. **Rotação coordenada de `JWT_SECRET` e piso de rollback:**
   - `JWT_SECRET` foi rotacionado exclusivamente no Worker `autoconecta-staging`, gerando o `Version ID` **`fd84e065-da41-4e94-b75d-bf05e62c3eba`**.
   - Validação imediata pós-rotação confirmou **invalidação da sessão administrativa pré-rotação** (`HTTP 401` em `/api/auth/me` e `/api/admin/dashboard`), **rejeição das senhas anteriores** (`HTTP 401` para `admin@`, `candidato@` e `instrutor@`), **aprovação de `10/10` logins em `verify:demo-accounts`**, bloqueio **CSRF (`403`)**, **RBAC (`403`)** e **Storage privado (`401`/`403`/`200` em `/api/documentos/16/download`)**.
   - **Regra crítica de rollback:** como a Cloudflare fixa o snapshot dos secrets por versão do Worker, **não execute** `wrangler rollback` para versões anteriores a `fd84e065-da41-4e94-b75d-bf05e62c3eba` (o que restauraria o `JWT_SECRET` anterior). Para reverter código, use `git revert` + `npm run deploy:staging`.
3. **Escopo da auditoria e Cloudflare Access:**
   - A inspeção dos últimos `100` eventos de `/api/admin/auditoria` não evidenciou alterações administrativas externas inesperadas; contudo, **a ausência de registros suspeitos nos últimos 100 logs não constitui prova definitiva de inexistência de acessos indevidos históricos**.
   - A URL principal de homologação permanece acessível publicamente (`GET /` e `GET /api/health` → `200`, sem bloqueio adicional do Cloudflare Access), com suporte ao cabeçalho *Service Token* preservado nos scripts caso o proprietário habilite proteção seletiva no painel Cloudflare.
   - Em runtime Node direto (`backend/src/middlewares/ratelimit.middleware.ts`), o commit `9d24483` corrigiu o uso de `req.socket?.remoteAddress` para impedir contorno do rate limiter local via cabeçalho `X-Forwarded-For` forjado.
