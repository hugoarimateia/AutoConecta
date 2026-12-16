# Status da Integração Cloud & DevOps — AutoConecta V3.1/V3.2

> **Documento central de contexto técnico.** Qualquer desenvolvedor ou agente Antigravity deve consultar este arquivo para retomar o trabalho sem depender do histórico de conversa anterior.

**Data da última atualização:** 15/12/2026  
**Branch Git local:** `main` (preparado para commit inicial seguro + branches `develop` e `chore/cloud-integration`)  
**Identidade Git configurada:** `Hugo Arimateia <hugoarimateiab@gmail.com>`  
**Repositório remoto alvo:** `https://github.com/hugoarimateia/AutoConecta.git`  
**Fase atual:** Endurecimento V3.1/V3.2 concluído localmente (migrations PostgreSQL, RLS granular + `autoconecta_app`, `auth-hash` sem fallback local, `wrangler.jsonc` e workflows com IDs oficiais). **Bloqueios de sessão CLI detectados** impedem o provisionamento remoto até nova autenticação pelo proprietário.

---

## 1. Identificadores Oficiais Confirmados (V3.2)

| Plataforma / Recurso | Homologação (`staging`) | Produção (`production`) |
| :--- | :--- | :--- |
| **GitHub Repository** | `hugoarimateia/AutoConecta` (`develop`) | `hugoarimateia/AutoConecta` (`main`) |
| **Cloudflare Account ID** | `487c35a4b62c1de6169557f2e06528e9` | `487c35a4b62c1de6169557f2e06528e9` |
| **Cloudflare Worker** | `autoconecta-staging` | `autoconecta-prod` |
| **Hyperdrive** | `autoconecta-staging-db` | `autoconecta-prod-db` |
| **Supabase Project Ref** | `tuxqikpnzzpcnxkpupru` | `jwwvzhmxciiyvfzscgjo` |
| **Supabase Project URL** | `https://tuxqikpnzzpcnxkpupru.supabase.co` | `https://jwwvzhmxciiyvfzscgjo.supabase.co` |

---

## 2. Etapas Concluídas Localmente (V2.0 + Endurecimento V3.1/V3.2)

- **Backup e Baseline:** Backup externo mantido em `D:\Documentos\Backup\AutoConecta_baseline_20261215\` (`MANIFEST_SHA256.txt` verificado). MariaDB/XAMPP original intacto e desligado.
- **Segurança & Código:** Zero senhas demonstrativas literais em código/bundle/workflows; `zod@^4.6.7`, `busboy@^1.6.0` (com magic bytes), `pg@^8.23.1`, `@supabase/supabase-js@^2.120.1`, `wrangler@4.173.1`.
- **Migrations PostgreSQL Endurecidas (`supabase/migrations/`):**
  - `20261215000001_initial_schema.sql`: 14 tabelas, 23 chaves estrangeiras, `btree_gist` (`excl_agend_instrutor_sobreposicao`), 10 triggers idempotentes (`DROP TRIGGER IF EXISTS`), RLS habilitado nas 14 tabelas e `REVOKE` seguro mesmo em Postgres CI sem roles Supabase.
  - `20261215000002_storage_and_least_privilege.sql`: bucket privado `instructor-documents`, role `autoconecta_app` criada sem senha hardcoded com privilégios mínimos (`DELETE` restrito a `veiculos`, `disponibilidades`, `documentos_instrutor`; `auditoria` e `historico_agendamentos` apenas `SELECT`/`INSERT`) e políticas RLS explícitas sem exigir `BYPASSRLS`.
- **Auth Alternativa A (`auth-hash` + `password.ts`):**
  - `supabase/functions/auth-hash/index.ts`: validação obrigatória `X-Internal-Auth`, `Content-Type: application/json` (`415`), payload máx. `1024` bytes (`413`), regex estrita de bcrypt cost 10 (`/^\$2[aby]\$10\$[./A-Za-z0-9]{53}$/`), `Cache-Control: no-store` e limpeza de rate-limit.
  - `backend/src/utils/password.ts`: timeout `8s` e **bloqueio de fallback local** em runtime Cloudflare Workers, `staging` e `production` (retorna HTTP `503` caso a Edge Function falhe).
- **Wrangler & CI/CD:** `wrangler.jsonc` atualizado com `account_id: 487c35a4b62c1de6169557f2e06528e9`, `SUPABASE_URL` e `AUTH_HASH_FUNCTION_URL` por ambiente; `.github/workflows/{ci,deploy-staging,deploy-prod}.yml` atualizados (`supabase db push --remote`, roles/bucket no Postgres CI, smoke tests exigindo `"database":"connected"`).

---

## 3. Bloqueios de Autenticação Remota Verificados (Ação do Proprietário)

Durante a verificação inicial de ferramentas nesta máquina, foram confirmadas duas divergências de conta autenticada:

1. **Cloudflare Wrangler (`npx wrangler whoami`):**
   - Sessão atual autenticada na conta `hugogeeta.gamer@gmail.com` (`0d0228f378b5e4f3f63c67b4210bf3ea`), **diferente** do Account ID oficial `487c35a4b62c1de6169557f2e06528e9`.
2. **Supabase CLI (`npx supabase projects list`):**
   - Sessão atual (`supabase@3.6.0`) lista apenas projetos não pertencentes ao AutoConecta (`vjoodpqjzxpmrfvjbxrq`, `guppedddwnuvluhiaaas`, `hhjqlkickedbnlbuxwlo`, `auebnppzxcvtaaqqlbts`) e **não** contém `tuxqikpnzzpcnxkpupru`.

Nenhum recurso remoto na Cloudflare, Supabase ou GitHub foi alterado sem autorização.

---

## 4. Próxima Tarefa Exata

1. Reautenticar Wrangler na conta dona de `487c35a4b62c1de6169557f2e06528e9` (`npx wrangler logout && npx wrangler login`).
2. Reautenticar Supabase CLI na conta dona de `tuxqikpnzzpcnxkpupru` (`npx supabase logout && npx supabase login`).
3. Autorizar push das branches `main`, `develop` e `chore/cloud-integration` para `https://github.com/hugoarimateia/AutoConecta.git`, vinculação e migration de **staging** (`tuxqikpnzzpcnxkpupru`), deploy de `auth-hash`, criação de `autoconecta-staging-db` no Hyperdrive, cadastro de secrets e deploy de `autoconecta-staging`.
