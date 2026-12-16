# Guia de Onboarding e Colaboração (4+ Desenvolvedores)

Este documento padroniza a configuração local e o fluxo diário de colaboração da equipe **AutoConecta (UEPB)** em **Windows, Linux e macOS**.

> **Atenção importante sobre branches:** As alterações da arquitetura cloud V2.0/V3.5 estão na branch `chore/cloud-integration` e dependem do merge do Pull Request `chore/cloud-integration → develop` para chegarem oficialmente em `develop` (`49d56af` atualmente). Os novos desenvolvedores devem iniciar o clone após o merge desse PR em `develop` (ou fazer checkout em `chore/cloud-integration` caso precisem validar antes do merge).

---

## 1. Pré-requisitos Multiplataforma

| Ferramenta | Versão Mínima / Padrão | Finalidade |
| :--- | :--- | :--- |
| **Node.js** | **24 LTS** (definido em `.nvmrc`; mínimo `>= 20.0.0`) | Execução de scripts, backend Node e build Vite |
| **npm** | `>= 10.0.0` | Instalação reproduzível via `npm ci` (`npm run install:all`) |
| **Git** | Atualizado | Controle de versão e fluxo GitFlow |
| **Docker** *(recomendado)* | Docker Desktop / Docker Engine | Subir stack local isolada (`npx supabase start`) |
| **Supabase CLI** | Executável via `npx supabase` | Banco local isolado e gestão de migrations em `supabase/migrations/` |
| **Wrangler** | `4.173.1` (já incluído em `devDependencies`) | Emulação local de Worker + Durable Objects (`npm run dev:worker`) |

---

## 2. Setup Inicial Rápido (Windows, Linux e macOS)

### Opção Automatizada (Recomendada)

```bash
# 1. Clonar o repositório oficial com sua conta individual do GitHub
git clone https://github.com/hugoarimateia/AutoConecta.git
cd AutoConecta

# 2. Mudar para a branch de homologação (após o merge do PR V3.5)
git checkout develop

# 3. Configurar identidade Git individual
git config user.name "Seu Nome Completo"
git config user.email "seu.email@exemplo.com"

# 4. Executar o assistente multiplataforma de setup local
# (verifica Node/npm/Git/Docker, gera .env com JWT_SECRET aleatório se não existir e roda npm run install:all)
npm run setup:local
```

> **Windows (PowerShell / NVM):** caso use `nvm-windows`, rode `nvm install 24 && nvm use 24`. No Linux/macOS com `nvm` ou `fnm`, rode `nvm use`.

### Configuração do Banco Local Isolado

**Cenário A — Com Docker instalado (equivalência máxima com Supabase):**

```bash
npm run supabase:start
# Copie a DB URL e Service Key locais exibidas por `supabase status` para o seu .env
npm run db:migrate
```

**Cenário B — Com PostgreSQL 17 instalado localmente (sem Docker):**

1. Crie um banco local (ex.: `autoconecta_local`) e o schema `storage` / roles auxiliares conforme descrito no `.github/workflows/ci.yml`.
2. Ajuste `DATABASE_URL` no `.env` apontando para `127.0.0.1:5432`.
3. Rode as migrations e o seed fictício local definindo uma senha temporária:

**Linux / macOS:**
```bash
export DEMO_ADMIN_PASSWORD="<senha_admin_local>"
export DEMO_CANDIDATE_PASSWORD="<senha_candidato_local>"
export DEMO_INSTRUCTOR_PASSWORD="<senha_instrutor_local>"
npm run db:migrate
npm run db:seed
```

**Windows (PowerShell):**
```powershell
$env:DEMO_ADMIN_PASSWORD = "<senha_admin_local>"
$env:DEMO_CANDIDATE_PASSWORD = "<senha_candidato_local>"
$env:DEMO_INSTRUCTOR_PASSWORD = "<senha_instrutor_local>"
npm run db:migrate
npm run db:seed
```

> **Proteção embutida contra acidentes (`db-guard.ts`):** `npm run db:init` / `db:migrate` e `npm run db:seed` bloqueiam automaticamente qualquer tentativa de execução contra o banco de produção (`jwwvzhmxciiyvfzscgjo`) ou contra hosts remotos que não sejam locais (`127.0.0.1`/`localhost`).

---

## 3. Executando e Testando Localmente

- **Modo desenvolvimento rápido (API Node + Vite HMR):**
  ```bash
  npm run dev
  ```
- **Validação obrigatória antes de abrir Pull Request:**
  ```bash
  npm run typecheck
  npm run build
  npm run test:ratelimit
  npx wrangler deploy --env="" --dry-run --outdir .wrangler/dry-run
  ```
- **Suíte completa da API e Playwright E2E headless:**
  ```bash
  # Instalar navegador do Playwright (apenas na primeira vez)
  npx playwright install chromium

  # Com o backend e o frontend em execução e variáveis DEMO_*_PASSWORD definidas no .env:
  E2E_BASE_URL=http://localhost:5173 npm run test:e2e
  API_BASE_URL=http://127.0.0.1:3001/api npm test
  API_BASE_URL=http://127.0.0.1:3001/api npm run verify:demo-accounts
  # Se apontar contra staging protegido por Cloudflare Access, exporte também CF_ACCESS_CLIENT_ID e CF_ACCESS_CLIENT_SECRET.
  ```

---

## 4. Fluxo Colaborativo (GitFlow Simplificado)

| Branch | Finalidade | Quem faz merge |
| :--- | :--- | :--- |
| **`main`** | Produção oficial | Somente via PR aprovado de `develop` ou `hotfix/*` |
| **`develop`** | Homologação integrada (`autoconecta-staging`) | PR aprovado a partir de `feature/*`, `fix/*`, `chore/*` |
| **`feature/*`** | Novas funcionalidades | Cada dev na sua branch |
| **`fix/*`** | Correções de defeitos | Cada dev na sua branch |
| **`hotfix/*`** | Correções emergenciais em `main` | Deve ser sincronizada de volta para `develop` |

### Rotina Diária e Atualização de Máquinas

1. Antes de começar uma tarefa, sincronize `develop`:
   ```bash
   git checkout develop
   git pull origin develop
   npm run install:all
   ```
2. Crie sua branch:
   ```bash
   git checkout -b feature/minha-entrega
   ```
3. **Nunca** commite `.env`, `.dev.vars`, dumps SQL ou arquivos em `backend/storage/uploads/` / `playwright-report/` / `test-results/`.
4. **Coordenação de migrations SQL:**
   - Migrations novas ficam em `supabase/migrations/` com timestamp único (`AAAAMMDDHHMMSS_descricao.sql`).
   - Se outro colega adicionou uma migration em `develop` enquanto sua branch estava aberta, faça `git fetch origin && git rebase origin/develop`, ajuste o timestamp da sua migration se houver colisão e teste no banco local antes do PR.
5. **Resolução de conflitos:**
   - Em `package-lock.json`, prefira regenerar com `npm install` após aceitar `develop` em vez de editar manualmente milhares de linhas.
   - Nunca force push (`git push --force`) em branches compartilhadas (`develop` ou `main`).
6. **Credenciais:** Nenhum desenvolvedor da equipe precisa de tokens administrativos da Cloudflare (`CLOUDFLARE_API_TOKEN`) ou senhas de banco de staging/produção para programar, testar ou abrir Pull Requests. Toda a validação colaborativa roda no ambiente local + GitHub Actions CI.
