---
description: Regra permanente do workspace AutoConecta para validação contínua, versionamento, PR/CI em develop e publicação automática segura em homologação (staging).
---

# Regra Permanente de Entrega Contínua em Homologação — AutoConecta

Sempre que o proprietário solicitar uma implementação, correção ou melhoria no AutoConecta:

1. **Definição de tarefa concluída:** considere a tarefa tecnicamente concluída **somente após** implementar o solicitado, executar `npm run validate`, versionar seletivamente em branch de tarefa (`feature/*`, `fix/*` ou `chore/*` criada a partir de `develop`), realizar `git push` (sem `--force`), cumprir a integração em `develop` (Pull Request + aprovação do CI no GitHub Actions), publicar em homologação (`npm run deploy:staging` no modo local atual, ou acompanhar `deploy-staging.yml` quando `STAGING_DEPLOY_ENABLED=true`) e validar `npm run health:staging` — sempre que autorizado e tecnicamente seguro.
2. **Sem pedidos repetitivos de autorização:** não solicite autorização a cada entrega rotineira em `staging` já abrangida por esta regra nem execute deploy a cada salvamento de arquivo. Execute o pipeline apenas ao finalizar a tarefa completa.
3. **Quando parar e solicitar intervenção do proprietário:** interrompa e peça ação explícita **apenas** quando ocorrer:
   - Falha de autenticação (Cloudflare, GitHub CLI/Git ou Supabase);
   - Conflito Git ou divergência de branches;
   - CI reprovado no GitHub Actions;
   - Revisão obrigatória / falta de CLI autenticada para abrir ou integrar o PR;
   - Alteração de segurança (Cloudflare Access, CORS, CSRF, secrets, credenciais/senhas);
   - Operação destrutiva (reset, exclusão de registros, rollback destrutivo);
   - Mudança de banco de dados (`supabase/migrations/*`, schema, `db:seed`) ou Edge Function (`supabase/functions/auth-hash/*`);
   - Custo financeiro / alteração de plano;
   - Publicação em **produção** (`main`, `autoconecta-prod`, `--env production`, `jwwvzhmxciiyvfzscgjo`).
4. **Restrições absolutas:**
   - **Nunca** tocar em produção (`main` / `autoconecta-prod` / `jwwvzhmxciiyvfzscgjo`).
   - **Nunca** usar `git add .` ou `git add -A`, `git push --force`, `db:seed`, `supabase db reset`, ou alterar senhas/dados de usuários sem autorização expressa.
   - **Nunca** iniciar redesign completo autônomo; siga apenas os refinamentos solicitados pelo proprietário sobre a V4.0.
   - Consulte `AGENTS.md` e `docs/FLUXO_DESENVOLVIMENTO_CONTINUO.md` para detalhes dos comandos e identificadores oficiais.
