# Guia de Onboarding e Colaboração (4+ Desenvolvedores)

Este documento padroniza a configuração local e o fluxo diário de colaboração da equipe AutoConecta (UEPB) em **Windows, Linux e macOS**.

---

## 1. Pré-requisitos Multiplataforma

| Ferramenta | Versão Mínima / Padrão | Finalidade |
| :--- | :--- | :--- |
| **Node.js** | `>= 20.0.0` (LTS recomendado: v24 via `.nvmrc`) | Execução de scripts, backend Node e build Vite |
| **npm** | `>= 10.0.0` | Instalação reproduzível com `npm ci` (`npm run install:all`) |
| **Git** | Atualizado | Controle de versão e fluxo GitFlow |
| **Docker** | Atualizado | Subir Supabase local isolado por desenvolvedor |
| **Supabase CLI** | Atualizado | `supabase start`, `supabase db reset`, migrations e Edge Functions |
| **Wrangler** | `4.173.1` (instalado localmente em `devDependencies`) | Executar e validar o Worker full-stack (`npm run dev:worker`) |

> **Observação:** XAMPP e `iniciar.bat` pertencem ao procedimento **legado (V1.0)** e **não** são necessários para o desenvolvimento em nuvem V2.0.

---

## 2. Primeiro Setup em Máquina Nova

```bash
# 1. Clonar o repositório oficial (cada dev com sua própria conta GitHub)
git clone https://github.com/hugoarimateia/AutoConecta.git
cd AutoConecta

# 2. Garantir checkout a partir da branch de integração/homologação
git checkout develop

# 2. Configurar sua identidade Git individual (nunca compartilhar contas)
git config user.name "Seu Nome Completo"
git config user.email "seu.email@exemplo.com"

# 3. Selecionar versão Node do .nvmrc (se usar nvm / fnm)
nvm use

# 4. Instalar dependências reproduzíveis nos três pacotes
npm run install:all

# 5. Criar arquivos locais de configuração (NUNCA versionados)
cp .env.example .env
cp .dev.vars.example .dev.vars
# Em PowerShell (Windows):
# Copy-Item .env.example .env; Copy-Item .dev.vars.example .dev.vars

# 6. Verificar ferramentas instaladas
npm run env:check

# 7. Subir Supabase local isolado (via Docker)
npm run supabase:start

# 8. Ajustar DATABASE_URL / SUPABASE_URL / SUPABASE_SECRET_KEY / JWT_SECRET e DEMO_SEED_PASSWORD no .env e .dev.vars
# 9. Aplicar migrations e seed demonstrativo local
npm run db:migrate
npm run db:seed
```

---

## 3. Estrutura de Branches (GitFlow Simplificado)

```mermaid
gitGraph
   commit id: "baseline"
   branch develop
   checkout develop
   branch feature/agendamentos
   checkout feature/agendamentos
   commit id: "feat: filtro horario"
   checkout develop
   merge feature/agendamentos tag: "CI OK + PR aprovado -> Deploy Staging"
   checkout main
   merge develop tag: "Release Manual -> Deploy Prod"
```

- **`main`**: Produção oficial. Recebe código somente via Pull Request aprovado a partir de `develop` (ou `hotfix/*`), com deploy manual autorizado após verificação de backup.
- **`develop`**: Homologação integrada (`autoconecta-staging`). Toda integração de funcionalidades entra aqui primeiro via Pull Request e CI verde.
- **`feature/*`**: Novas funcionalidades (ex.: `feature/interface`, `feature/agendamentos`, `feature/database`, `feature/testes`).
- **`fix/*`**: Correções de bugs antes da produção.
- **`hotfix/*`**: Correções emergenciais a partir de `main` (devem ser mescladas de volta em `main` e `develop`).
- **`chore/*`**: Infraestrutura, dependências e CI/CD (ex.: `chore/cloud-integration`).

---

## 4. Procedimento Diário de Trabalho

1. Atualizar `develop` local:
   ```bash
   git checkout develop
   git pull origin develop
   ```
2. Criar branch da tarefa:
   ```bash
   git checkout -b feature/nome-da-tarefa
   ```
3. Desenvolver e testar localmente contra o **seu** Supabase local (nunca contra produção):
   - Modo HMR rápido (API Node + Vite): `npm run dev`
   - Modo runtime Cloudflare Workers full-stack: `npm run build && npm run dev:worker`
4. Rodar validações locais obrigatórias antes do commit:
   ```bash
   npm run typecheck
   npm run build
   npm run deploy:dry-run
   ```
5. Commitar seguindo Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`).
6. Enviar branch e abrir Pull Request para `develop` (nunca direto em `main`):
   ```bash
   git push -u origin feature/nome-da-tarefa
   ```
7. Aguardar aprovação do CI (`.github/workflows/ci.yml` com PostgreSQL 17 isolado) e revisão de código (`CODEOWNERS`).
8. Após o merge aprovado em `develop`, o workflow `.github/workflows/deploy-staging.yml` (quando habilitado no repositório) aplica migrations pendentes em `tuxqikpnzzpcnxkpupru`, publica `auth-hash` e atualiza `https://autoconecta-staging.hugo-arimateia.workers.dev`.
9. **Credenciais:** Desenvolvedores não precisam nem devem possuir credenciais administrativas de produção (`jwwvzhmxciiyvfzscgjo`). Todo desenvolvimento diário roda contra o ambiente local de cada máquina.

---

## 5. Regras Críticas para 4+ Desenvolvedores

1. **Banco isolado por máquina:** Cada desenvolvedor usa seu próprio `supabase start` local. Desenvolvedores individuais **não** possuem acesso para resetar staging ou produção.
2. **Migrations append-only:** Depois que uma migration em `supabase/migrations/` for mesclada em `develop`, **nunca edite** o arquivo antigo. Crie sempre uma nova migration incremental (`YYYYMMDDHHMMSS_descricao.sql`).
3. **Conflitos e sincronização:** Se outro PR adicionou migration ou alterou rotas, faça `git fetch origin && git rebase origin/develop` (ou `git merge origin/develop`), execute `npm run supabase:reset` localmente e reteste antes de pedir merge.
4. **Zero segredos versionados:** Nunca coloque senhas, tokens, chaves `service_role`, dumps `.sql` ou conteúdo de `.env` / `.dev.vars` em commits.
5. **Recuperação do ambiente local:** Caso o banco local fique inconsistente, execute `npm run supabase:reset` e em seguida `npm run db:seed`.
