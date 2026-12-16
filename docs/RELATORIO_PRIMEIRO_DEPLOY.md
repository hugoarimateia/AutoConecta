# Relatório do Primeiro Deploy de Homologação — AutoConecta V3.3

**Data/Hora:** 15/12/2026  
**Branch de integração:** `chore/cloud-integration`  
**Estado geral:** Infraestrutura de **GitHub**, **Supabase staging** (`migrations`, role `autoconecta_app`, bucket privado `instructor-documents`, Edge Function `auth-hash`) e **Cloudflare Hyperdrive** (`autoconecta-staging-db`) **provisionadas e verificadas com sucesso**. A etapa final de publicação do Worker (`autoconecta-staging`) foi interrompida pelo código oficial da API Cloudflare **`[code: 10034]`** (*e-mail da conta Cloudflare ainda não verificado para uso de Workers*).

---

## 1. Inventário Real Provisionado até o Momento

| Componente | Identificador / URL Real | Estado | Evidência Observada |
| :--- | :--- | :--- | :--- |
| **GitHub** | `https://github.com/hugoarimateia/AutoConecta.git` | **Publicado** | Push sem force-push realizado para `main`, `develop` e `chore/cloud-integration` (commit `49d56af`). |
| **Supabase Staging** | `tuxqikpnzzpcnxkpupru` (`https://tuxqikpnzzpcnxkpupru.supabase.co`, `Postgres 17.12`) | **Ativo e Migrado** | `supabase db push --remote --dry-run` e `--yes` executados com exit `0`. |
| **Banco PostgreSQL Staging** | 14 tabelas, 23 FKs, 10 triggers, 47 índices | **Validado via `pg_catalog`** | `btree_gist = true`, `excl_agend_instrutor_sobreposicao = true`, `rowsecurity = true` nas 14 tabelas, `migration_history_count = 2`. |
| **Role Runtime** | `autoconecta_app` | **Ativa com `LOGIN`** | Privilégios validados (`SELECT/INSERT/UPDATE`, `DELETE` restrito a `veiculos/disponibilidades/documentos_instrutor`, `auditoria` somente append, `USAGE` em sequences). |
| **Storage Privado** | Bucket `instructor-documents` | **Validado** | `public = false`, `file_size_limit = 5242880` bytes. |
| **Edge Function `auth-hash`** | `https://tuxqikpnzzpcnxkpupru.supabase.co/functions/v1/auth-hash` | **Publicada e Testada** | Hash `200` (`$2a$10$`, `175 ms`), Verify `200` (`valid: true`, `187 ms`), 5x concorrência (`477–488 ms`), bloqueios `401`, `415`, `413` e `400` (`$2a$14$`), `Cache-Control: no-store`. |
| **Cloudflare Hyperdrive** | `autoconecta-staging-db` (`ID: e21409d1c3e64629bb91335844e15943`) | **Criado e vinculado em `wrangler.jsonc`** | Origem direta `db.tuxqikpnzzpcnxkpupru.supabase.co:5432`, usuário `autoconecta_app`, `--caching-disabled`, `--sslmode require`. |
| **Cloudflare Worker Staging** | `autoconecta-staging` (Conta `487c35a4b62c1de6169557f2e06528e9`) | **Bloqueado (`[code: 10034]`)** | Falha em `wrangler secret put` / API `/workers/scripts/autoconecta-staging`: *"You need to verify your email address to use Workers."* |
| **Produção (`jwwvzhmxciiyvfzscgjo` / `autoconecta-prod`)** | — | **Intocada** | Nenhuma alteração ou deploy executado em produção. |

---

## 2. Observações Técnicas Relevantes

1. **`supabase/config.toml` e CLI 3.6.0:** Atualizado `major_version = 17` para compatibilidade com a CLI 3.6.0 e com a versão real dos projetos Supabase (`17.12`), e atualizado `.github/workflows/ci.yml` para `postgres:17-alpine`.
2. **Cloudflare Hyperdrive TLS:** `--sslmode verify-full` exige `--ca-certificate-id` pré-cadastrado na Cloudflare (`[code: 2007]`). Utilizou-se `--sslmode require` com conexão criptografada para o host direto Supabase.
3. **Edge Function `auth-hash` (Alternativa A):** Todas as barreiras de segurança (`401` sem/com segredo errado, `415` não-JSON, `413` >1024 bytes, `400` cost != 10) foram comprovadas contra o endpoint remoto real. No Worker (`backend/src/utils/password.ts`), **não existe fallback local** em Workers/staging/produção.
4. **GitHub Free em repositórios privados:** Proteção obrigatória de branches e ambientes com múltiplos revisores pode sofrer restrições em repositórios privados no plano gratuito; portanto, produção permanece bloqueada manualmente por `workflow_dispatch` + confirmação explícita `YES` + branch `main`.

---

## 3. Bloqueios Restantes e Ação Indispensável

- **Bloqueio único:** Verificação de endereço de e-mail da conta Cloudflare `hugo.arimateia@aluno.uepb.edu.br` (Account ID `487c35a4b62c1de6169557f2e06528e9`).
- **Como resolver:**
  1. Abrir o e-mail de confirmação da Cloudflare enviado para `hugo.arimateia@aluno.uepb.edu.br` e clicar no link de verificação (ou acessar `https://dash.cloudflare.com` → ícone de perfil → **Preferences** → solicitar reenvio da verificação de e-mail).
  2. Avisar neste chat após confirmar o e-mail para concluir imediatamente: `wrangler secret put`, `npx wrangler deploy --env staging`, seed seguro de homologação, testes integrados/concorrência (`HTTP 200` em `/api/health`) e validação E2E na URL pública real de staging.
