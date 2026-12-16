# Guia de Contribuição — AutoConecta (UEPB)

Este projeto utiliza fluxo colaborativo **GitFlow simplificado** para 4 ou mais desenvolvedores simultâneos.

---

## 1. Estrutura de Branches

- `main`: **Produção**. Aceita exclusivamente Pull Requests vindos de `develop` ou `hotfix/*`. Deploy controlado/manual.
- `develop`: **Homologação (Staging)**. Integra funcionalidades aprovadas em Pull Request e dispara deploy automático para o ambiente `autoconecta-staging`.
- `feature/<nome>`: Novas funcionalidades (criadas a partir de `develop`).
- `fix/<nome>`: Correções de bugs encontrados em desenvolvimento ou homologação (criadas a partir de `develop`).
- `chore/<nome>`: Manutenção, infraestrutura e CI/CD (criadas a partir de `develop`).
- `hotfix/<nome>`: Correções emergenciais de produção (criadas a partir de `main`, com merge obrigatório em `main` e `develop`).

---

## 2. Fluxo Diário Recomendado

1. Atualize sua branch local `develop`:
   ```bash
   git checkout develop
   git pull origin develop
   ```
2. Crie uma branch específica para sua tarefa:
   ```bash
   git checkout -b feature/agendamento-filtros
   ```
3. Desenvolva e valide localmente antes de commitar:
   ```bash
   npm run typecheck
   npm run build
   npm test
   ```
4. Utilize **Conventional Commits**:
   - `feat:` nova funcionalidade
   - `fix:` correção de bug
   - `docs:` alterações de documentação
   - `chore:` configuração, dependências ou infraestrutura
   - `refactor:` refatoração sem mudança de comportamento
   - `test:` criação ou ajuste de testes
5. Envie a branch e abra um **Pull Request** para `develop` (preenchendo o checklist).
6. Aguarde o **CI do GitHub Actions** passar e obtenha **revisão de pelo menos 1 colega** antes do merge.

---

## 3. Regras Críticas de Banco de Dados (Migrations)

- Toda alteração de schema deve ser criada como nova migration incremental em `supabase/migrations/` (`supabase migration new <descricao>`).
- **Nunca edite ou apague** uma migration já aplicada em `develop` ou `main`.
- **Nunca execute** `supabase db reset` contra ambientes remotos compartilhados (`staging` ou `prod`).
- **Nunca versione** `.env`, `.dev.vars`, dumps SQL, backups ou chaves privadas.
