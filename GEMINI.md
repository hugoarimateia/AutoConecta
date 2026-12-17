---
description: Regra permanente do workspace AutoConecta para validação contínua, versionamento, PR/CI em develop e publicação automática segura em homologação (staging).
---

# Regra Permanente de Entrega Contínua em Homologação — AutoConecta

Sempre que o proprietário solicitar uma implementação, correção ou melhoria no AutoConecta:

1. **Fluxo obrigatório completo de entrega:** considere a tarefa tecnicamente concluída **somente após** cumprir toda a sequência:
   `IMPLEMENTAÇÃO → VALIDAÇÃO (npm run validate) → COMMIT SELETIVO → PUSH (sem --force) → PR → CI REAL APROVADO (ci.yml) → MERGE EM develop → DEPLOY EM STAGING (quando aplicável/não redundante) → HEALTH CHECK (npm run health:staging)`.
2. **Sem pedidos repetitivos de autorização:** não solicite autorização a cada entrega rotineira em **homologação (`staging`)** já abrangida por esta regra nem execute deploy a cada salvamento de arquivo. Execute `npm run release:staging` apenas ao finalizar a tarefa completa.
3. **Verificação estrita de CI e anti-concorrência:** nunca considere checks ignorados ou neutros (como `Supabase Preview SKIPPED`) como aprovação de CI; exija execução concluída com `success` de `CI — Validação e Testes Integrados` (`.github/workflows/ci.yml`), lock exclusivo contra deploys simultâneos e sem republicação redundante quando não houver mudança de runtime (`backend/`, `frontend/`, `wrangler.jsonc`, `package*.json`).
4. **Quando parar e solicitar intervenção do proprietário:** interrompa e peça autorização ou ação explícita **apenas** quando ocorrer:
   - Falha de autenticação (Cloudflare, GitHub CLI/Git ou Supabase);
   - Conflito Git ou divergência de branches;
   - CI (`ci.yml`) reprovado ou ausente no GitHub Actions;
   - Revisão obrigatória ou proteção de branch impedindo o merge;
   - Alteração de segurança (Cloudflare Access, CORS, CSRF, secrets, rotação/redefinição de senhas);
   - Operação destrutiva (reset, exclusão/anonimização de registros, rollback destrutivo);
   - Mudança de banco de dados (`supabase/migrations/*`, schema, `db:seed`) ou Edge Function (`supabase/functions/auth-hash/*`) detectada no diff completo da tarefa;
   - Custo financeiro / alteração de plano;
   - Publicação em **produção** (`main`, `autoconecta-prod`, `--env production`, `jwwvzhmxciiyvfzscgjo`).
5. **Restrições absolutas:**
   - **Nunca** tocar em produção (`main` / `autoconecta-prod` / `jwwvzhmxciiyvfzscgjo`).
   - **Nunca** usar `git add .` ou `git add -A`, `git push --force`, `db:seed`, `supabase db reset`, ou alterar senhas/dados de usuários sem autorização expressa.
   - **Nunca** iniciar redesign completo autônomo; aguarde orientações específicas para evoluções visuais da V4.1+.
   - Consulte `AGENTS.md` e `docs/FLUXO_DESENVOLVIMENTO_CONTINUO.md` para detalhes dos comandos e identificadores oficiais.
