# Relatório Final de Infraestrutura e DevOps — AutoConecta (V2.0 → V3.7)

**Data de consolidação:** 16/12/2026  
**Instituição:** Universidade Estadual da Paraíba (UEPB)  
**Repositório GitHub:** `https://github.com/hugoarimateia/AutoConecta.git`  
**Pull Request ativo:** `https://github.com/hugoarimateia/AutoConecta/pull/1` (`chore/cloud-integration` → `develop`)  
**URL Homologação:** `https://autoconecta-staging.hugo-arimateia.workers.dev` (`Version ID: 53b03837-5b73-4647-84d9-9b289de0ef08`)  
**Produção (`jwwvzhmxciiyvfzscgjo` / `autoconecta-prod`):** **INTOCADA**

---

## 1. Arquitetura Consolidada em Operação

`Desenvolvedores (Windows/Linux/macOS)` → `GitHub (PR + CI)` → `Cloudflare Workers Full-Stack (Static Assets + Express API + AuthRateLimiterDO SQLite)` → `Cloudflare Hyperdrive (verify-full, cache off)` → `Supabase Staging (PostgreSQL 17.12 + Storage Privado + Edge Function auth-hash)`

- **Sem provedores externos extras:** 100% restrito a GitHub, Cloudflare e Supabase (zero Render, Railway, Fly.io ou D1).
- **Mesma origem HTTPS:** SPA React 19 + Vite servida via `ASSETS` com fallback HTML fora de `/api/*`, enquanto `/api/*` passa sempre por `run_worker_first` retornando JSON estruturado (inclusive `404`).

---

## 2. Marcos Técnicos Concluídos na Etapa de Infraestrutura

1. **Banco PostgreSQL 17 e Storage Privado (`tuxqikpnzzpcnxkpupru`):**
   - `14` tabelas, `23` chaves estrangeiras, `10` triggers, `47` índices, extensão `btree_gist`, constraint `excl_agend_instrutor_sobreposicao` (RN02 concorrente atômica), RLS ativo nas `14` tabelas.
   - Role de runtime dedicada `autoconecta_app` com `LOGIN`, sem `BYPASSRLS`, `auditoria` e `historico_agendamentos` estritamente append-only.
   - Bucket `instructor-documents` privado (`public=false`) com paridade 1:1 (`11/11` objetos sincronizados).
2. **TLS Estrito (`verify-full`) no Cloudflare Hyperdrive:**
   - Certificado oficial `CN=Supabase Root 2021 CA` (`prod-ca-2021.crt`, validade até `26/04/2031`, SHA-256 `80:70:25:AD:50:D4:ED:21:9D:2C:9C:7D:29:9C:00:4F:82:4E:B0:0C:F7:F6:5A:FE:F6:07:D0:7B:72:E6:CA:FA`) carregado na Cloudflare sob UUID **`1a935ddd-eb22-4f98-9765-99ca61cb3727`**.
   - Hyperdrive `e21409d1c3e64629bb91335844e15943` (`autoconecta-staging-db`) atualizado sem recriação para `sslmode=verify-full`, preservando `--caching-disabled` e usuário `autoconecta_app`.
3. **Autenticação e Rate Limiting (`AuthRateLimiterDO` + `auth-hash`):**
   - Hashing/verificação `bcrypt` (10 rounds) delegado via `X-Internal-Auth` (`timingSafeEqual`) à Edge Function `auth-hash` sem fallback inseguro em cloud, mantendo CPU de login em `p50 = 9 ms` (`3–5 ms` warm).
   - Rate limiting fortemente consistente via Durable Object SQLite `AuthRateLimiterDO` (`new_sqlite_classes`, compatível com plano Free), proteção por `cf-connecting-ip` + e-mail normalizado em SHA-256, header `Retry-After` e modo fail-closed `503`.
4. **Credenciais Demonstrativas Preservadas e Protegidas:**
   - Parametrização por perfil (`DEMO_ADMIN_PASSWORD`, `DEMO_CANDIDATE_PASSWORD`, `DEMO_INSTRUCTOR_PASSWORD`), registro privado local ignorado em `DEMO_CREDENTIALS.local.md`, guarda anti-produção/anti-remoto em [`db-guard.ts`](../backend/src/database/db-guard.ts), e preservação automática de `senha_hash` existentes em [`seed.ts`](../backend/src/database/seed.ts) (requer `RESET_DEMO_PASSWORDS=true` para sobrescrever).
5. **Cloudflare Access e Endurecimento de Headers:**
   - Suporte a `CF-Access-Client-Id` / `CF-Access-Client-Secret` com **restrição estrita à origem HTTPS alvo** em [`tests/e2e/helpers/access.ts`](../tests/e2e/helpers/access.ts), [`scripts/test-api.mjs`](../scripts/test-api.mjs), [`scripts/verify-demo-accounts.mjs`](../scripts/verify-demo-accounts.mjs) e remoção de `extraHTTPHeaders` global do [`playwright.config.ts`](../playwright.config.ts), impedindo vazamento para origens externas (ex.: Google Fonts).
   - Sonda em homologação confirmou `302` anônimo (`All traffic` ativo) e `403` para Service Token até a criação/vinculação da política `AutoConecta - Automation` (`Service Auth`) no painel Zero Trust.
6. **Governança GitHub Actions, GitHub Education e Segurança Colaborativa:**
   - PR `#1` integrado em `develop` (`7fc3bdc`). **GitHub Student Developer Pack** aprovado em 16/12/2026 com previsão de liberação dos benefícios em 19/12/2026. Mantém-se `.github/workflows/ci.yml` livre de secrets administrativos e `STAGING_DEPLOY_ENABLED=false` até a configuração das proteções de branch e Environments.
7. **Prontidão Colaborativa e Auditoria UI/UX V4.0:**
   - Clone limpo validado (`git clone`, `setup:local`, `env:check`, `typecheck`, `build`, `test:ratelimit`, `deploy:dry-run`, `checkout -b`), instruções para Windows/Linux/macOS em [`VALIDACAO_NOVA_MAQUINA.md`](./VALIDACAO_NOVA_MAQUINA.md), diagnóstico visual em [`UI_UX_AUDIT.md`](./UI_UX_AUDIT.md) e backlog em [`ROADMAP_UI_UX_V4.md`](./ROADMAP_UI_UX_V4.md).

---

## 3. Ações Dependentes de Intervenção Humana / Pendentes

1. **Concluir política Service Auth no Cloudflare Access (Painel Zero Trust):** adicionar a política `AutoConecta - Automation` (`Service Auth`) vinculada ao token `autoconecta-staging-automation` na aplicação do Worker `autoconecta-staging` (escopo `All traffic`) para converter o `403` atual em `200 OK` na automação.
2. **Revisar e aprovar o PR `feature/v4-design-system` → `develop`:** validar o pipeline CI no GitHub Actions antes do merge e do próximo deploy de homologação.
3. **Configurar proteções após liberação do GitHub Education (19/12/2026):** ativar *Branch Protection Rules* em `main` e `develop`, *Required Reviewers* nos Environments `staging` e `production` e só então avaliar `STAGING_DEPLOY_ENABLED=true`.
