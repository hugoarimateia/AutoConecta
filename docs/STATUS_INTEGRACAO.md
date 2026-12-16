# Status da Integração Cloud & DevOps — AutoConecta V3.6

> **Documento central de contexto técnico.** Qualquer desenvolvedor ou agente Antigravity deve consultar este arquivo para retomar o trabalho sem depender do histórico anterior de conversa.

**Data da última atualização:** 16/12/2026  
**Branch ativa:** `chore/cloud-integration`  
**Branches no GitHub (`https://github.com/hugoarimateia/AutoConecta.git`):** `main` (`49d56af`), `develop` (`49d56af` — aguardando merge do PR), `chore/cloud-integration`  
**URL pública de homologação ativa:** `https://autoconecta-staging.hugo-arimateia.workers.dev`  
**Version ID ativo no Worker:** `53b03837-5b73-4647-84d9-9b289de0ef08` (Startup `52 ms`)  
**Produção (`jwwvzhmxciiyvfzscgjo` / `autoconecta-prod`):** **Intocada**

---

## 1. Matriz de Estado dos Componentes (V3.6)

| Componente | Classificação | Evidência Real Verificada |
| :--- | :---: | :--- |
| **Worker Staging Full-Stack (`autoconecta-staging`)** | **CONCLUÍDO** | Online em `https://autoconecta-staging.hugo-arimateia.workers.dev`, `Version ID: 53b03837-5b73-4647-84d9-9b289de0ef08`, `GET /api/health` → `200 OK`, SPA + `/api/*` mesma origem. |
| **Rate Limiting (`AuthRateLimiterDO` SQLite)** | **CONCLUÍDO** | `6/6` testes determinísticos (`test:ratelimit`), `SEC-RATELIMIT` (`429` + `Retry-After`), `SEC-RATELIMIT-BYPASS` (`429`), `SEC-RATELIMIT-RECOVERY` (`200`), `0–4 ms` CPU em `50` invocações DO. |
| **Supabase Staging (`tuxqikpnzzpcnxkpupru`) + PG 17** | **CONCLUÍDO** | `14` tabelas, `23` FKs, `10` triggers, `47` índices, `btree_gist`, `excl_agend_instrutor_sobreposicao`, RLS nas `14` tabelas, `2` migrations, `autoconecta_app` (`LOGIN`, sem `BYPASSRLS`), sequences íntegras. |
| **Storage Privado (`instructor-documents`)** | **CONCLUÍDO** | `public=false`, `11/11` registros de `documentos_instrutor` casando 1:1 com `storage.objects`, download autenticado (`TA08.1`), bloqueio `403`/`400` a terceiros/anônimo. |
| **Edge Function `auth-hash` (Alternativa A)** | **CONCLUÍDO** | Ativa em `https://tuxqikpnzzpcnxkpupru.supabase.co/functions/v1/auth-hash`, `X-Internal-Auth` (`timingSafeEqual`), cost `10`, sem fallback inseguro. |
| **Preservação das 10 Contas Oficiais + Manuais** | **CONCLUÍDO** | `10/10` logins válidos antes e depois dos testes (`verify:demo-accounts`), `5` contas `@gmail.com` intactas, `seed.ts` não sobrescreve senhas existentes salvo `RESET_DEMO_PASSWORDS=true`. |
| **Suíte API (`scripts/test-api.mjs`) + Concorrência RN02** | **CONCLUÍDO** | `31/31` aprovados em staging (inclui `RN02-CONC`, `RN01-BLOCK` pendente/recusado, `SEC-CSRF`, `SEC-RATELIMIT*`). |
| **Playwright E2E Headless (`@playwright/test@1.66.0`)** | **CONCLUÍDO** | `12/12` aprovados em `Desktop Chromium` e `Mobile Chromium` contra staging, além de `12` screenshots UI/UX em Desktop/Tablet/Mobile. |
| **Auditoria UI/UX para V4.0** | **CONCLUÍDO** | [`docs/UI_UX_AUDIT.md`](./UI_UX_AUDIT.md) entregue com inventário, jornadas, problemas classificados, evidências visuais e roadmap V4.0 (sem alterar frontend). |
| **Simulação Nova Máquina (Clone Limpo)** | **PARCIAL** | Clone limpo Windows validado (`git clone`, `setup:local`, `env:check`, `typecheck`, `build`, `test:ratelimit`, `deploy:dry-run`, `checkout -b`). Docker local ausente neste host; Linux/macOS aguardam execução física em máquinas da equipe. |
| **Hyperdrive Staging TLS (`verify-full`)** | **BLOQUEADO** | Operacional com `--sslmode require` e `--caching-disabled` (`e21409d1c3e64629bb91335844e15943`). Upgrade para `verify-full` bloqueado pela obtenção autenticada manual de `prod-ca-2021.crt` no Supabase Dashboard. |
| **Proteção Cloudflare Access na URL Staging** | **PENDENTE** | Recomendado ativar no painel Cloudflare Dashboard → Workers & Pages → `autoconecta-staging` → Domains & Routes → Enable Cloudflare Access (sem comando CLI no `wrangler`). |
| **Pull Request, CI remoto e Merge em `develop`** | **PENDENTE** | Workflows prontos em `chore/cloud-integration`; falta abertura do PR para `develop`, execução da CI no GitHub e merge após revisão. |
| **Deploy Automático Staging via GitHub Actions** | **PENDENTE** | `deploy-staging.yml` corrigido e com gate `STAGING_DEPLOY_ENABLED=false` até cadastro de secrets mínimos e validação no GitHub. |
| **Ambiente de Produção (`jwwvzhmxciiyvfzscgjo` / `main`)** | **PENDENTE (Intocado)** | Preservado integralmente intocado para liberação futura autorizada. |

---

## 2. Próximas Etapas Exatas (Para Concluir Pendências e Iniciar a V4.0)

1. Abrir e revisar o Pull Request no GitHub: `https://github.com/hugoarimateia/AutoConecta/compare/develop...chore/cloud-integration?expand=1`.
2. Validar o workflow `.github/workflows/ci.yml` no PR e realizar o merge em `develop` (e então criar a tag `v3.6.0` se desejado após concluir os itens manuais).
3. Executar as 3 ações manuais do proprietário nos painéis externos:
   - Baixar `prod-ca-2021.crt` no Supabase Dashboard e aplicar `wrangler cert upload certificate-authority` + `wrangler hyperdrive update e21409d1c3e64629bb91335844e15943 --sslmode verify-full`.
   - Ativar Cloudflare Access em `autoconecta-staging.hugo-arimateia.workers.dev` (para proteger o acesso administrativo de homologação).
   - Cadastrar secrets/vars de `staging` no GitHub se desejar ligar `STAGING_DEPLOY_ENABLED=true`.
4. Com `develop` atualizada, iniciar a **V4.0** seguindo [`docs/UI_UX_AUDIT.md`](./UI_UX_AUDIT.md).
