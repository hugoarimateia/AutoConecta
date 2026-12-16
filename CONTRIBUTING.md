# Guia de Contribuição — AutoConecta (UEPB)

Este projeto utiliza fluxo colaborativo **GitFlow simplificado** para 4 ou mais desenvolvedores simultâneos.

---

## 1. Estrutura de Branches

- `main`: **Produção**. Aceita exclusivamente Pull Requests vindos de `develop` ou `hotfix/*`. Deploy manual controlado pelo proprietário.
- `develop`: **Homologação (Staging)**. Integra funcionalidades aprovadas em Pull Request para validação contínua em `autoconecta-staging`.
- `feature/<nome>`: Novas funcionalidades (criadas a partir de `develop`).
- `fix/<nome>`: Correções de bugs encontrados em desenvolvimento ou homologação (criadas a partir de `develop`).
- `chore/<nome>`: Manutenção, infraestrutura e CI/CD (criadas a partir de `develop`).
- `hotfix/<nome>`: Correções emergenciais de produção (criadas a partir de `main`, com merge obrigatório em `main` e `develop`).

> **Nota sobre repositório privado no GitHub Free:** neste plano, regras obrigatórias de proteção de branches e aprovadores obrigatórios em *Environments* são limitadas pelo GitHub. `CODEOWNERS` e checklists de PR atuam como governança de equipe; mantenha credenciais de produção restritas ao proprietário e não altere workflows de deploy sem revisão explícita.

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
3. Desenvolva contra seu ambiente local (`.env` próprio, nunca contra produção ou staging compartilhado) e valide antes de commitar:
   ```bash
   npm run typecheck
   npm run build
   npm run test:ratelimit
   npm run deploy:dry-run
   # Com banco local populado e DEMO_*_PASSWORD definidas:
   npm test
   npm run test:e2e
   ```
4. Utilize **Conventional Commits**:
   - `feat:` nova funcionalidade
   - `fix:` correção de bug
   - `docs:` alterações de documentação
   - `chore:` configuração, dependências ou infraestrutura
   - `refactor:` refatoração sem mudança de comportamento
   - `test:` criação ou ajuste de testes
5. Envie a branch (sem `--force`) e abra um **Pull Request** para `develop` preenchendo o template.
6. Aguarde o **CI do GitHub Actions** passar e obtenha revisão antes do merge.

---

## 3. Regras Críticas de Banco de Dados e Segredos

- Toda alteração de schema deve ser criada como nova migration incremental em `supabase/migrations/` (`supabase migration new <descricao>`).
- **Nunca edite ou apague** uma migration já aplicada em `develop` ou `main`.
- **Nunca execute** `supabase db reset` contra ambientes remotos compartilhados (`staging` ou `prod`). O script local `db:migrate` / `db:seed` possui guarda explícita ([`db-guard.ts`](backend/src/database/db-guard.ts)) contra execução em produção ou hosts remotos sem opt-in.
- **Nunca versione** `.env`, `.dev.vars`, `DEMO_CREDENTIALS.local.md`, `*.local.md`, dumps SQL, backups ou chaves privadas.
