## Descrição da Alteração

Explique objetivamente o que foi alterado e qual história de usuário / issue está sendo atendida.

## Tipo de Alteração

- [ ] `feat` (Nova funcionalidade)
- [ ] `fix` (Correção de erro)
- [ ] `chore` (Infraestrutura / dependências / CI)
- [ ] `refactor` (Refatoração)
- [ ] `docs` (Documentação)
- [ ] `test` (Testes)

## Banco de Dados / Migrations

- [ ] Não altera o schema do banco de dados
- [ ] Adiciona nova migration **append-only** em `supabase/migrations/` (sem editar migrations antigas)

## Checklist Obrigatório antes do Merge

- [ ] `npm run typecheck` executado sem erros
- [ ] `npm run build` executado sem erros
- [ ] Testes executados localmente sem regressões
- [ ] Nenhum segredo, `.env`, `.dev.vars` ou senha demonstrativa hardcoded foi incluído
- [ ] Compatibilidade preservada com Cloudflare Workers e Supabase (sem `fs` em runtime Worker)
