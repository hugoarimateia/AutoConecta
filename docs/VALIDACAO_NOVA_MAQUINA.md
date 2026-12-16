# Validação em Clone Limpo e Instruções Multiplataforma (Nova Máquina) — AutoConecta V3.6

**Data da simulação:** 16/12/2026  
**Diretório isolado utilizado:** `D:\Documentos\Projetos\AutoConecta_clean_clone_v36` *(removido após o término)*  
**Branch testada:** `chore/cloud-integration`  
**Observação crítica de honestidade técnica:** Esta validação comprova o funcionamento em **clone limpo nesta mesma estação Windows 11 (`Node v24.19.0`, `npm 11.17.0`, `Git 2.55.0.windows.3`)** sem copiar `.env`, `node_modules` ou caches. Ela **não** substitui testes físicos em outra máquina Windows com Docker Desktop, nem testes presenciais em Linux ou macOS.

---

## 1. Matriz de Cobertura Multi-Ambiente

| Dimensão | Estado | Evidência / Bloqueio |
| :--- | :---: | :--- |
| **Clone limpo em diretório separado (Windows)** | **CONCLUÍDO** | `git clone` (`7.69s`), `setup:local` (`180.72s`), `env:check` (`2.03s`), `typecheck` (`28.86s`), `build` (`27.48s`), `test:ratelimit` (`1.13s`), `deploy:dry-run` (`20.24s`), `checkout -b` (`0.37s`). |
| **Banco local via `supabase start` nesta máquina** | **BLOQUEADO** | `Docker` não instalado neste host Windows (`env:check` acusou `[PENDENTE] Docker`). |
| **Execução física em outra máquina Windows** | **PENDENTE** | Aguarda entrada do próximo colaborador após merge do PR em `develop`. |
| **Execução física em Linux / macOS** | **PENDENTE** | Aguarda teste pelos membros da equipe que utilizam Linux/macOS (pipeline CI Ubuntu 24 `postgres:17-alpine` valida o fluxo POSIX em container). |

---

## 2. Registro Cronológico do Teste em Clone Limpo (Windows)

```text
git clone --branch chore/cloud-integration https://github.com/hugoarimateia/AutoConecta.git D:\Documentos\Projetos\AutoConecta_clean_clone_v36   -> OK (7.69s)
npm run setup:local       -> OK (180.72s): criou .env com JWT_SECRET aleatório; npm ci nos 3 pacotes; 0 vulnerabilidades
npm run env:check         -> OK (2.03s): Node v24.19.0, npm 11.17.0, Git 2.55.0, .env presente; Docker ausente reportado
npm run typecheck         -> OK (28.86s): backend + frontend sem erros
npm run build             -> OK (27.48s): tsc + vite build (88 módulos)
npm run test:ratelimit    -> OK (1.13s): 6/6 cenários determinísticos aprovados
npm run deploy:dry-run    -> OK (20.24s): bundle 3394.93 KiB (gzip 713.16 KiB) com AuthRateLimiterDO + AUTH_RATE_LIMITER + ASSETS
git checkout -b feature/smoke-onboarding -> OK (0.37s)
```

---

## 3. Procedimentos Específicos Por Sistema Operacional (Para os Demais Desenvolvedores)

> **Pré-requisito de branch:** Execute o checkout em `develop` **após** o merge do PR `chore/cloud-integration → develop` (atualmente `develop` está no commit `49d56af`).

### 3.1. Windows (PowerShell + NVM Windows + Docker Desktop)
```powershell
nvm install 24; nvm use 24
git clone https://github.com/hugoarimateia/AutoConecta.git
cd AutoConecta
git checkout develop
npm run setup:local
# Inicie Docker Desktop, depois:
npx supabase start
# Copie DB URL e keys locais para .env e defina DEMO_ADMIN_PASSWORD, DEMO_CANDIDATE_PASSWORD e DEMO_INSTRUCTOR_PASSWORD
npm run db:migrate; npm run db:seed
npm run dev
```

### 3.2. Linux (Ubuntu / Debian / Fedora + nvm + Docker Engine)
```bash
nvm install 24 && nvm use 24
git clone https://github.com/hugoarimateia/AutoConecta.git
cd AutoConecta && git checkout develop
npm run setup:local
# Garanta usuário no grupo docker e serviço ativo: sudo systemctl start docker
npx supabase start
# Preencha .env (DATABASE_URL local e DEMO_*_PASSWORD)
npm run db:migrate && npm run db:seed
npm run dev
```

### 3.3. macOS (Apple Silicon / Intel + Homebrew / nvm + Docker Desktop)
```bash
nvm install 24 && nvm use 24
git clone https://github.com/hugoarimateia/AutoConecta.git
cd AutoConecta && git checkout develop
npm run setup:local
open -a Docker
npx supabase start
npm run db:migrate && npm run db:seed
npm run dev
```
