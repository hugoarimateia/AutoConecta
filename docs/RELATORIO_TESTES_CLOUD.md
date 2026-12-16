# Relatório de Testes e Validações Cloud V3.3 — AutoConecta

**Data da última execução:** 15/12/2026

---

## 1. Resumo Honesto dos Resultados

Somente os cenários executados contra ambiente real após as modificações correspondentes recebem status **APROVADO**. Os testes ponta a ponta do Worker remoto de staging permanecem **BLOQUEADOS** exclusivamente pela necessidade de verificação do e-mail da conta Cloudflare (`[code: 10034]`).

---

## 2. Matriz de Verificação

| Categoria / Teste | Status | Evidência Real Observada |
| :--- | :--- | :--- |
| GitHub push baseline (`main`, `develop`, `chore/cloud-integration`) | **APROVADO** | Commit `49d56af` publicado sem force-push; `git ls-remote` confirmou sincronização. |
| Dry-run e apply de migrations em Supabase Staging (`tuxqikpnzzpcnxkpupru`) | **APROVADO** | `supabase db push --remote --dry-run` e `--yes` exit `0`. |
| Validação de integridade no PostgreSQL Staging (`pg_catalog`) | **APROVADO** | `14` tabelas, `23` FKs, `10` triggers, `47` índices, `btree_gist=true`, `excl_agend_instrutor_sobreposicao=true`, RLS nas `14` tabelas, bucket `instructor-documents` (`public=false`), `autoconecta_app` com privilégios mínimos validados. |
| Segurança e desempenho da Edge Function `auth-hash` (Staging remoto) | **APROVADO** | `noAuth=401`, `badAuth=401`, `wrongCT=415`, `oversized=413`, `cost14=400`, `hash=200` (`$2a$10$`, `175 ms`), `verifyOk=200` (`valid=true`, `187 ms`), `verifyBad=200` (`valid=false`), 5x concorrência (`200`, `477–488 ms`), `Cache-Control: no-store`. |
| Criação Cloudflare Hyperdrive `autoconecta-staging-db` | **APROVADO** | ID `e21409d1c3e64629bb91335844e15943` criado (`--caching-disabled`, `--sslmode require`, origin `autoconecta_app`). |
| Typecheck + Build + Auditoria (`npm run audit:all`) | **APROVADO** | Validados sem erros e com `0` vulnerabilidades high/critical (serão revalidados após atualização final de `wrangler.jsonc`). |
| Deploy `autoconecta-staging` + `/api/health` HTTP `200` + `scripts/test-api.mjs` remoto + Playwright E2E staging | **NÃO EXECUTADO (BLOQUEADO)** | Cloudflare API retornou `[code: 10034]` (*verificação de e-mail pendente em `hugo.arimateia@aluno.uepb.edu.br`*). |
| GitHub Actions CI & Deploy Staging automatizado | **NÃO EXECUTADO** | Aguardando cadastro dos secrets no GitHub Environment `staging` e liberação do Worker staging. |
