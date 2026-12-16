# AUTOCONECTA — AUDITORIA TÉCNICA E DIAGNÓSTICO DE INFRAESTRUTURA

**Data da auditoria:** 15 de dezembro de 2026  
**Escopo:** Inspeção integral e exclusivamente *read-only* do workspace `AutoConecta`  
**Objetivo:** Avaliar a arquitetura atual do protótipo acadêmico (UEPB) e elaborar diagnóstico técnico e plano de migração para ambiente online colaborativo (4+ desenvolvedores) com Git/GitHub, GitHub Actions, Supabase e Cloudflare.

---

## 1. Sumário Executivo e Limites da Verificação

O **AutoConecta** é uma aplicação web *full-stack* em **TypeScript** (React + Vite no front-end; Node.js + Express no back-end; MariaDB/MySQL via `mysql2/promise` no banco de dados), estruturada em três camadas com back-end monolítico modular (`routes → controllers → services → repositories`). O sistema implementa o protótipo funcional V1.0 para conectar candidatos à CNH e instrutores práticos, com validação cadastral por administradores, agendamento transacional sem sobreposição, registro de aulas, avaliações, chat por polling REST, denúncias, auditoria e pagamentos demonstrativos.

### 1.1 Distinção entre fatos verificados e itens não verificados / indisponíveis

| Categoria | Status na Auditoria | Evidência / Observação |
|---|---|---|
| Código-fonte completo (`frontend/`, `backend/`, `database/`, `scripts/`) | **Verificado diretamente** | Leitura e inspeção estática de todos os arquivos autorais do workspace. |
| Versões exatas de runtime e pacotes | **Verificado diretamente** | `node -v` (`v24.19.0`), `npm -v` (`11.17.0`), `git --version` (`2.55.0.windows.3`), `package-lock.json` na raiz, `backend/` e `frontend/`. |
| Estado de Git e GitHub Actions | **Verificado diretamente** | Diretórios `.git` e `.github` ausentes (`GIT_NOT_INITIALIZED`, `NO_GITHUB_DIR`). |
| Presença de variáveis em `.env` e `.env.example` | **Verificado diretamente (apenas nomes)** | 15 chaves listadas em `.env` e `.env.example`; valores mantidos ocultos. |
| Vulnerabilidades em dependências (`npm audit`) | **Verificado diretamente** | 0 vulnerabilidades na raiz e em `frontend/`; 1 vulnerabilidade **High** em `backend/` (`zod@3.25.76` — `GHSA-mrhx-c7xc-m3w5`); `multer@1.4.5-lts.2` marcado como obsoleto (1.x). |
| Diretórios de build e storage em disco | **Verificado diretamente** | `backend/dist` (154 arquivos, 0,42 MB), `frontend/dist` (4 arquivos, 0,44 MB), `backend/storage` (16 arquivos), `D:/Documentos/xampp/mysql/data/autoconecta` (29 arquivos, 1,50 MB). |
| Contagem ao vivo de linhas nas tabelas MySQL/MariaDB | **Não verificado em tempo real** | Portas `3306`, `3001` e `5173` estavam inativas durante a auditoria e o serviço MySQL não foi iniciado para preservar a restrição de não alterar o banco nem iniciar processos/migrations. Último snapshot documentado consta em `docs/TESTES_DE_ACEITACAO.md` e nos logs anteriores do ambiente. |
| Documento acadêmico `AutoConnect - EasyProcess(1).pdf` | **Indisponível no workspace** | O PDF original não está no diretório do projeto; suas extrações visuais (páginas 24, 25 e 26) e guia estão preservadas em `docs/referencias/AutoConecta_Referencias/`. |
| Painéis e contas externas (GitHub, Supabase, Cloudflare) | **Não verificado / Fora de escopo** | Nenhuma chamada ou consulta externa foi feita a contas de nuvem (somente consulta read-only do `npm audit` pelo npm local). |

---

## 2. Identificação do Projeto e Arquitetura Atual

### 2.1 Finalidade do AutoConecta
Plataforma acadêmica desenvolvida na **Universidade Estadual da Paraíba (UEPB)** para intermediar candidatos em busca de aulas práticas de direção veicular e instrutores práticos verificados, contemplando busca filtrada, agendamento com prevenção de conflito de horários, registro pedagógico interno de aulas, avaliações, chat vinculado à aula, denúncias, auditoria administrativa e simulação de pagamentos.

### 2.2 Funcionalidades implementadas vs. incompletas / simuladas

- **Implementadas com persistência real (`backend/src/services/`, `frontend/src/pages/`):**
  - Cadastro público restrito a `CANDIDATO` e `INSTRUTOR`, login com sessão em cookie `HttpOnly`, logout, edição de perfil e controle de acesso por perfil (`ADMIN`, `INSTRUTOR`, `CANDIDATO`) e titularidade (US01, US17, RN05).
  - Busca pública de instrutores aprovados e com autorização vigente, com filtros por texto, município, UF, preço máximo, nota mínima, câmbio, dia da semana, ordenação e cálculo aproximado de distância via Haversine (`backend/src/utils/geo.ts`) com `navigator.geolocation` opcional (US02, RN01).
  - Perfil público do instrutor exibindo veículos, disponibilidades e avaliações sem vazar documentos privados (US03).
  - Solicitação de agendamento com cálculo de preço no servidor, bloqueio pessimista (`FOR UPDATE`) contra sobreposição de horários confirmados (RN02), prevenção de solicitações duplicadas, confirmação/recusa/cancelamento e reagendamento bidirecional preservando o horário original em caso de recusa (US04, US11, RN03).
  - Gestão de veículos (CRUD com bloqueio de remoção quando há vínculos ativos) e suporte a atendimento sem veículo próprio (US09).
  - Gestão de janelas semanais de disponibilidade com bloqueio a intervalos inválidos (< 60 min), sobreposição ou alteração que invalide aula futura confirmada (US10).
  - Início e conclusão de aula pelo instrutor titular com exercícios e pontos de melhoria, alimentando o relatório de progresso do candidato com aviso explícito de que não substitui registros oficiais (US05, US12, RN07).
  - Avaliações (nota 1–5 e comentário) permitidas apenas após conclusão da aula, limitadas a uma por agendamento e com recálculo transacional da média (US07, RN06).
  - Envio de documentos do instrutor para diretório local privado e download autenticado restrito ao dono e administradores (US08).
  - Chat REST por agendamento autorizado (`CONFIRMADO` ou `CONCLUIDO`) com polling automático a cada 5s e bloqueio a terceiros (US15).
  - Registro e análise administrativa de denúncias (US16), validação documental/cadastral de instrutores (US14) e trilha de auditoria somente leitura.
  - Indicadores financeiros do instrutor calculados no banco (US13).

- **Incompletas, simuladas ou ausentes:**
  - **Pagamentos (`backend/src/services/payment.provider.ts`, `frontend/src/pages/candidato/CandidatePaymentsPage.tsx`):** simulados localmente pelo `MockPaymentProvider` (Pix, Cartão e Boleto demonstrativos, taxa padrão configurável via `PLATFORM_FEE_PERCENT`), sem gateway real (RN04).
  - **Mapa (`frontend/src/components/DemoMap.tsx`):** componente visual local demonstrativo em CSS grid sem integração com Google Maps/Mapbox/Leaflet.
  - **Upload de documentos em disco local (`backend/src/middlewares/upload.middleware.ts`, `backend/src/services/document.service.ts`):** incompatível com hospedagem *serverless* sem storage de objetos.
  - **Recuperação de senha por e-mail, MFA administrativo, HTTPS de produção e revogação/refresh de JWT:** ausentes na V1.0 (documentados em `docs/PENDENCIAS.md`).
  - **Gestão de pacotes multi-aulas:** somente aulas avulsas implementadas; pacotes registrados como evolução futura (`docs/MODELO_DE_DADOS.md`).
  - **Testes automatizados de interface (E2E em navegador):** `scripts/test-api.mjs` testa a API HTTP, mas a execução automatizada em Chrome falhou por falta de depuração remota configurada (`docs/TESTES_DE_ACEITACAO.md`), e `TA09.2` (bloqueio de exclusão de veículo vinculado) não tem caso automatizado dedicado.

### 2.3 Stack tecnológica, runtime e dependências verificadas

- **Runtime:** Node.js `v24.19.0` | **Gerenciador de pacotes:** npm `11.17.0` (com 3 `package-lock.json` independentes — não utiliza `npm workspaces`).
- **Raiz (`package.json`):** `concurrently@^9.1.2` (resolvido `9.2.5`).
- **Back-end (`backend/package.json` — CommonJS compilado com `tsc`, dev via `tsx watch`):**
  - Framework/HTTP: `express@^4.21.2` (`4.22.3`), `cors@^2.8.5` (`2.8.6`), `helmet@^8.0.0` (`8.3.0`), `cookie-parser@^1.4.7` (`1.4.7`), `multer@^1.4.5-lts.1` (`1.4.5-lts.2`).
  - Banco/Validação/Segurança: `mysql2@^3.12.0` (`3.26.0`), `zod@^3.24.2` (`3.25.76`), `bcryptjs@^2.4.3` (`2.4.3`), `jsonwebtoken@^9.0.2` (`9.0.3`), `dotenv@^16.4.7` (`16.6.1`).
  - DevDependencies: `typescript@^5.7.3` (`5.9.3`), `tsx@^4.19.2` (`4.23.15`), `@types/*`.
- **Front-end (`frontend/package.json` — ESM, Vite SPA):**
  - Framework/Rotas: `react@^19.0.0` (`19.3.1`), `react-dom@^19.0.0` (`19.3.1`), `react-router-dom@^7.2.0` (`7.18.7`).
  - Bundler/Compilação: `vite@^6.1.0` (`6.4.6`), `@vitejs/plugin-react@^4.3.4` (`4.7.0`), `typescript@^5.7.3` (`5.9.3`).
  - CSS puro modularizado com design tokens (`frontend/src/styles/tokens.css`, `frontend/src/styles/global.css`), sem Tailwind ou bibliotecas de UI externas.

### 2.4 Arquitetura, padrões, módulos e pontos de entrada

- **Front-end:** SPA (Single-Page Application) usando `BrowserRouter` (`frontend/src/App.tsx`). Entrada em `frontend/index.html` → `frontend/src/main.tsx` → `frontend/src/App.tsx`. Estado de autenticação centralizado em `AuthContext` (`frontend/src/contexts/AuthContext.tsx`) com guarda visual `ProtectedRoute` (`frontend/src/routes/ProtectedRoute.tsx`). Comunicação centralizada via `apiRequest<T>` (`frontend/src/services/api.ts`) usando `fetch('/api' + path, { credentials: 'include' })` e proxy do Vite (`frontend/vite.config.ts`) apontando `/api` para `http://127.0.0.1:3001`.
- **Back-end:** Monólito modular em 3 camadas sob `backend/src/`:
  - Entrada: `backend/src/server.ts` (verifica conexão com banco antes de `app.listen`) → `backend/src/app.ts` (middlewares globais `helmet`, `cors`, `express.json`, `cookieParser`, `csrfAndOriginProtection`, roteador `/api`, 404, `errorMiddleware`).
  - Camadas: `routes/*.routes.ts` → `controllers/*.controller.ts` (parsing Zod) → `services/*.service.ts` (regras RN01–RN07, transações, auditoria) → `repositories/*.repository.ts` (SQL parametrizado via `backend/src/config/database.ts`).

```mermaid
flowchart LR
  subgraph Client["Navegador (SPA React + Vite :5173)"]
    Pages["Páginas Auth / Candidato / Instrutor / Admin<br/>(frontend/src/pages/*)"]
    AuthCtx["AuthContext + ProtectedRoute"]
    ApiClient["apiRequest (frontend/src/services/api.ts)<br/>fetch('/api/*', credentials: include + X-CSRF-Token)"]
  end

  subgraph ViteDev["Vite Dev Server Proxy (frontend/vite.config.ts)"]
    Proxy["Proxy /api -> http://127.0.0.1:3001"]
  end

  subgraph Backend["API Monolítica Modular (Node/Express :3001)"]
    Entry["server.ts -> app.ts"]
    MW["helmet + cors + cookieParser + csrfAndOriginProtection + requireAuth/requireRoles"]
    Routes["routes/* (11 arquivos, 50 endpoints)"]
    Ctrl["controllers/* (13 arquivos) + validators/* (9 schemas Zod)"]
    Svc["services/* (15 módulos: RN01-RN07, MockPaymentProvider, Auditoria)"]
    Repo["repositories/* (12 módulos SQL)"]
    Multer["upload.middleware.ts (Multer diskStorage)"]
  end

  subgraph LocalInfra["Persistência Local (Máquina Única)"]
    MariaDB[("MariaDB 10.4.32 XAMPP :3306<br/>Banco: autoconecta (14 tabelas InnoDB)")]
    Disk["backend/storage/uploads/ & demo/"]
  end

  Pages --> AuthCtx --> ApiClient
  ApiClient --> Proxy --> Entry --> MW --> Routes --> Ctrl --> Svc --> Repo --> MariaDB
  Routes --> Multer --> Disk
  Svc --> Disk
```

---

## 3. Estrutura de Diretórios e Higiene do Workspace

### 3.1 Árvore principal (excluindo `node_modules/`)

```text
AutoConecta/
├── .env                         # Segredos locais (NÃO versionar - 400 B)
├── .env.example                 # Modelo de variáveis de ambiente (460 B)
├── .gitignore                   # Regras de exclusão Git (380 B)
├── iniciar.bat                  # Script Windows (XAMPP + db:init/seed + npm run dev)
├── package.json                 # Scripts globais (setup, db:init, db:seed, dev, build, typecheck, test)
├── package-lock.json            # Lockfile raiz (concurrently)
├── README.md                    # Documentação inicial do projeto
├── backend/
│   ├── package.json / package-lock.json / tsconfig.json
│   ├── dist/                    # Build TypeScript compilado (154 arquivos, 0,42 MB - GERADO)
│   ├── storage/
│   │   ├── demo/                # 14 arquivos .txt fictícios gerados pelo seed (NÃO está no .gitignore!)
│   │   └── uploads/             # .gitkeep + 1 arquivo .txt de teste (ignorado pelo .gitignore)
│   └── src/
│       ├── app.ts / server.ts
│       ├── config/              # constants.ts, database.ts, env.ts
│       ├── controllers/         # 13 controllers HTTP
│       ├── database/            # init.ts, seed.ts
│       ├── middlewares/         # auth, csrf, error, upload
│       ├── repositories/        # 12 repositórios SQL
│       ├── routes/              # index.ts + 10 módulos de rotas
│       ├── services/            # 14 services + payment.provider.ts
│       ├── types/               # express.d.ts, index.ts
│       ├── utils/               # date.ts, errors.ts, geo.ts, jwt.ts, money.ts
│       └── validators/          # 9 validadores Zod
├── database/
│   ├── schema.sql               # DDL completo das 14 tabelas (18.047 B)
│   ├── seed.sql                 # Script SQL informativo (aponta para npm run db:seed)
│   └── migrations/
│       └── 001_initial_schema.sql # Cópia exata de database/schema.sql (18.047 B)
├── docs/
│   ├── API.md / ARQUITETURA.md / MODELO_DE_DADOS.md / PENDENCIAS.md
│   ├── RELATORIO_TECNICO.md / ROTEIRO_DE_APRESENTACAO.md / TESTES_DE_ACEITACAO.md
│   ├── RELATORIO_CODIGO_LINHA_A_LINHA.md
│   ├── codigo/                  # 9 capítulos gerados automaticamente (2,68 MB)
│   └── referencias/             # AutoConecta_Referencias/ (18 arquivos PNG/HTML/MD, 4,97 MB)
├── frontend/
│   ├── index.html / package.json / package-lock.json / tsconfig.json / vite.config.ts
│   ├── dist/                    # Bundle Vite de produção (4 arquivos, 0,44 MB - GERADO)
│   └── src/
│       ├── App.tsx / main.tsx / vite-env.d.ts
│       ├── assets/logo-autoconecta.png
│       ├── components/          # AppShell, BookingChatView, DemoMap, Feedback, Icons, Modal, StatusBadge
│       ├── contexts/AuthContext.tsx
│       ├── pages/               # auth/ (3), candidato/ (11), instrutor/ (9), admin/ (7)
│       ├── routes/ProtectedRoute.tsx
│       ├── services/            # api.ts, auth, instructor, booking, admin
│       ├── styles/              # tokens.css, global.css
│       ├── types/index.ts
│       └── utils/format.ts
└── scripts/
    ├── test-api.mjs             # Suíte automatizada de 24 testes HTTP contra API + MySQL
    └── generate-line-report.mjs # Gerador dos arquivos em docs/codigo/ e RELATORIO_CODIGO_LINHA_A_LINHA.md
```

### 3.2 Classificação dos artefatos

- **Essenciais para versionamento:** `package.json`, `package-lock.json` (raiz, `backend/`, `frontend/`), `.env.example`, `.gitignore`, `README.md`, `backend/src/`, `backend/tsconfig.json`, `frontend/src/`, `frontend/index.html`, `frontend/vite.config.ts`, `frontend/tsconfig.json`, `database/`, `scripts/`, `docs/*.md`, `backend/storage/uploads/.gitkeep`.
- **Gerados automaticamente (NÃO versionar):** `node_modules/` (raiz, `backend/`, `frontend/`), `backend/dist/` (0,42 MB), `frontend/dist/` (0,44 MB), `.env`, `backend/storage/uploads/*` (contém 1 arquivo de teste `1796222967558_38e4274b-b3a8-4a89-9686-b93d53ab4851.txt`), `backend/storage/demo/*.txt` (14 arquivos criados pelo `seed.ts`).
- **Duplicidades identificadas:** `database/schema.sql` e `database/migrations/001_initial_schema.sql` são idênticos (`18.047 bytes`). Recomenda-se adotar uma fonte única de migrations no futuro para evitar divergência de schema entre devs.
- **Arquivos volumosos / avaliáveis para Git:** `docs/codigo/` (2,68 MB em 9 arquivos gerados por `scripts/generate-line-report.mjs`) e `docs/referencias/` (4,97 MB de PNGs/HTMLs de protótipo). Não contêm segredos, mas aumentam o tamanho do clone se mantidos sem critério.
- **Falha no `.gitignore` atual:** `.gitignore` ignora `backend/storage/uploads/*`, mas **não ignora `backend/storage/demo/*`**, o que enviaria 14 arquivos de seed gerados localmente para o repositório remoto no primeiro `git add .`.

---

## 4. Diagnóstico do Banco de Dados e Compatibilidade PostgreSQL / Supabase

### 4.1 Mecanismo de persistência atual
O sistema utiliza **exclusivamente banco relacional MySQL/MariaDB** (`10.4.32-MariaDB`, engine `InnoDB`, charset `utf8mb4_unicode_ci`) hospedado pelo XAMPP local na porta `3306`, acessado via driver `mysql2/promise` em `backend/src/config/database.ts`.
- **Ausência de mocks em memória / Web Storage no front-end:** Verificação estática confirmou zero chamadas a `localStorage` ou `sessionStorage` no projeto inteiro. A única referência a armazenamento no navegador é a leitura de `document.cookie` em `frontend/src/services/api.ts:22` para extrair o cookie CSRF `autoconecta_csrf`. Os botões de preenchimento rápido em `frontend/src/pages/auth/LoginPage.tsx` apenas preenchem o formulário de login e chamam a API real `POST /api/auth/login`. A única simulação de negócio (`MockPaymentProvider` em `backend/src/services/payment.provider.ts`) persiste transações reais na tabela `pagamentos` do MariaDB.

### 4.2 Mapeamento das 14 tabelas (`database/schema.sql`)

| # | Tabela | PK | FKs | Índices / Restrições Principais | Responsabilidade e Operações CRUD |
|---|---|---|---|---|---|
| 1 | `usuarios` | `id` (`INT UNSIGNED`) | — | `UNIQUE(email)`, `idx_usuarios_perfil`, `idx_usuarios_municipio_uf` | Cadastro/login (`user.repository.ts`), edição de perfil, listagem admin (`C,R,U`). |
| 2 | `candidatos` | `id` (`INT UNSIGNED`) | `usuario_id -> usuarios(id) CASCADE` | `UNIQUE(usuario_id)` | Objetivo e categoria pretendida (`user.repository.ts` - `C,R,U`). |
| 3 | `instrutores` | `id` (`INT UNSIGNED`) | `usuario_id -> usuarios(id) CASCADE`, `validado_por -> usuarios(id) SET NULL` | `UNIQUE(usuario_id)`, `idx_instrutores_validacao`, `idx_instrutores_preco`, `idx_instrutores_nota` | Preço (`DECIMAL(10,2)`), nota média (`DECIMAL(3,2)`), status validação, autorização, coordenadas (`instructor.repository.ts`, `review.repository.ts` - `C,R,U`). |
| 4 | `documentos_instrutor` | `id` (`INT UNSIGNED`) | `instrutor_id -> instrutores(id) CASCADE` | `idx_doc_instrutor(instrutor_id, status)` | Metadados e caminho privado de uploads (`document.repository.ts` - `C,R,U`). |
| 5 | `veiculos` | `id` (`INT UNSIGNED`) | `instrutor_id -> instrutores(id) CASCADE` | `UNIQUE(placa)`, `idx_veiculos_instrutor`, `idx_veiculos_cambio` | Veículos manual/automático do instrutor (`vehicle.repository.ts` - `C,R,U,D`). |
| 6 | `disponibilidades` | `id` (`INT UNSIGNED`) | `instrutor_id -> instrutores(id) CASCADE` | `idx_disp_instrutor_dia(instrutor_id, dia_semana, ativo)` | Janelas semanais `0..6` (`availability.repository.ts` - `C,R,U,D`). |
| 7 | `agendamentos` | `id` (`INT UNSIGNED`) | `candidato_id -> candidatos(id) RESTRICT`, `instrutor_id -> instrutores(id) RESTRICT`, `veiculo_id -> veiculos(id) SET NULL` | `idx_agend_candidato`, `idx_agend_instrutor_data`, `idx_agend_status` | Ciclo completo de aulas e reagendamentos (`booking.repository.ts`, `booking.service.ts` - `C,R,U`). |
| 8 | `pagamentos` | `id` (`INT UNSIGNED`) | `agendamento_id -> agendamentos(id) RESTRICT` | `UNIQUE(agendamento_id)`, `UNIQUE(transacao_externa_id)`, `idx_pag_status` | Cobrança e simulação idempotente `DECIMAL(10,2)` (`payment.repository.ts`, `payment.service.ts` - `C,R,U`). |
| 9 | `registros_aula` | `id` (`INT UNSIGNED`) | `agendamento_id -> agendamentos(id) RESTRICT` | `UNIQUE(agendamento_id)` | Horário real, exercícios, melhorias (`lesson.repository.ts` - `C,R,U`). |
| 10 | `avaliacoes` | `id` (`INT UNSIGNED`) | `agendamento_id -> agendamentos(id) RESTRICT`, `candidato_id -> candidatos(id) RESTRICT`, `instrutor_id -> instrutores(id) RESTRICT` | `UNIQUE(agendamento_id)`, `idx_aval_instrutor` | Nota `1..5` e comentário pós-conclusão (`review.repository.ts` - `C,R`). |
| 11 | `mensagens` | `id` (`INT UNSIGNED`) | `agendamento_id -> agendamentos(id) CASCADE`, `remetente_id -> usuarios(id) RESTRICT` | `idx_msg_agendamento_data` | Histórico de chat autorizado (`message.repository.ts` - `C,R`). |
| 12 | `denuncias` | `id` (`INT UNSIGNED`) | `agendamento_id -> agendamentos(id) SET NULL`, `autor_id -> usuarios(id) RESTRICT`, `denunciado_id -> usuarios(id) SET NULL`, `analisado_por -> usuarios(id) SET NULL` | `idx_denuncias_status`, `idx_denuncias_autor`, `idx_denuncias_agendamento` | Ocorrências e parecer administrativo (`complaint.repository.ts` - `C,R,U`). |
| 13 | `auditoria` | `id` (`BIGINT UNSIGNED`) | `responsavel_id -> usuarios(id) SET NULL` | `idx_audit_data`, `idx_audit_entidade`, `idx_audit_responsavel` | Log imutável (insert-only / read-only na UI) (`audit.repository.ts` - `C,R`). |
| 14 | `historico_agendamentos` | `id` (`BIGINT UNSIGNED`) | `agendamento_id -> agendamentos(id) CASCADE`, `usuario_id -> usuarios(id) SET NULL` | `idx_hist_agend(agendamento_id, criado_em)` | Trilha de transições de status e horários (`booking.repository.ts` - `C,R`). |

- **Dados de teste / Seed:** `backend/src/database/seed.ts` (770 linhas) cria de forma idempotente 1 admin, 2 candidatos, 7 instrutores (5 aprovados, 1 pendente, 1 recusado), veículos, disponibilidades futuras dinâmicas, 8 agendamentos iniciais, pagamentos, registros de aula, avaliações, mensagens, 1 denúncia e auditoria, além de 14 documentos `.txt` fictícios em `backend/storage/demo/`. `database/seed.sql` é apenas um arquivo auxiliar de aviso que orienta rodar `npm run db:seed` (e contém um hash placeholder no comentário diferente da execução via `bcryptjs`).
- **Volume atual:** Os arquivos físicos do banco em `D:/Documentos/xampp/mysql/data/autoconecta` totalizam **29 arquivos / 1,50 MB**. Com o servidor MySQL parado no momento desta auditoria, a contagem exata de linhas atual não pôde ser consultada ao vivo (no último teste registrado em `docs/TESTES_DE_ACEITACAO.md`, havia cerca de 12 usuários, 8 instrutores, 9 agendamentos e 25 registros de auditoria após a suíte `test-api.mjs`).

### 4.3 Diagrama Entidade-Relacionamento (ER)

```mermaid
erDiagram
  usuarios ||--o| candidatos : "1:0..1 (usuario_id)"
  usuarios ||--o| instrutores : "1:0..1 (usuario_id)"
  usuarios ||--o{ instrutores : "validado_por (0..N)"
  usuarios ||--o{ mensagens : "remetente_id (1:N)"
  usuarios ||--o{ denuncias : "autor / denunciado / analisado_por"
  usuarios ||--o{ auditoria : "responsavel_id (1:N)"
  usuarios ||--o{ historico_agendamentos : "usuario_id (0..N)"

  instrutores ||--o{ documentos_instrutor : "1:N"
  instrutores ||--o{ veiculos : "1:N"
  instrutores ||--o{ disponibilidades : "1:N"
  instrutores ||--o{ agendamentos : "1:N"
  instrutores ||--o{ avaliacoes : "1:N"

  candidatos ||--o{ agendamentos : "1:N"
  candidatos ||--o{ avaliacoes : "1:N"

  veiculos |o--o{ agendamentos : "0..1:N (veiculo_id)"

  agendamentos ||--o| pagamentos : "1:0..1 (UNIQUE agendamento_id)"
  agendamentos ||--o| registros_aula : "1:0..1 (UNIQUE agendamento_id)"
  agendamentos ||--o| avaliacoes : "1:0..1 (UNIQUE agendamento_id)"
  agendamentos ||--o{ mensagens : "1:N"
  agendamentos |o--o{ denuncias : "0..1:N"
  agendamentos ||--o{ historico_agendamentos : "1:N"
```

### 4.4 Compatibilidade com PostgreSQL e Supabase (Incompatibilidades Verificadas)

O banco atual **NÃO é compatível diretamente** com PostgreSQL/Supabase sem adaptação de DDL e SQL nos repositórios. Foram identificados os seguintes pontos exatos:

| Origem (Arquivo e Linha) | Sintaxe MySQL/MariaDB Atual | Equivalente PostgreSQL / Supabase |
|---|---|---|
| `database/schema.sql` (todas as tabelas) | `INT UNSIGNED AUTO_INCREMENT`, `BIGINT UNSIGNED`, crases `` ` ``, `ENGINE=InnoDB DEFAULT CHARSET=utf8mb4` | `INTEGER GENERATED ALWAYS AS IDENTITY` / `BIGINT GENERATED ALWAYS AS IDENTITY` (ou `SERIAL`/`BIGSERIAL`), aspas duplas ou sem delimitador, `CHECK (col > 0)` |
| `database/schema.sql` (8 colunas `ENUM`) | `ENUM(...)` inline na definição da coluna | `CREATE TYPE ... AS ENUM (...)` ou `TEXT CHECK (col IN (...))` |
| `database/schema.sql` (`instrutores`, `veiculos`, `disponibilidades`, `pagamentos`) | `TINYINT(1)` para booleanos (`aceita_solicitacoes`, `ativo`, `demonstrativo`, etc.) | `BOOLEAN` (`true`/`false`), ajustando comparações `= 1` nos `WHERE` SQL e conversões `1/0` nos services |
| `database/schema.sql` (colunas `atualizado_em`) | `DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP` | `TIMESTAMPTZ NOT NULL DEFAULT NOW()` + *trigger* `BEFORE UPDATE` para atualizar `atualizado_em` |
| `backend/src/config/database.ts` | `mysql2/promise` com placeholders `?` e `ResultSetHeader.insertId` | Driver `pg` (`Pool`) ou `postgres.js` com placeholders `$1, $2...` e `RETURNING id` |
| `backend/src/repositories/availability.repository.ts:8-9,19-20,77-78` | `TIME_FORMAT(hora_inicio, '%H:%i')` | `TO_CHAR(hora_inicio, 'HH24:MI')` |
| `backend/src/repositories/availability.repository.ts:83` | `(DAYOFWEEK(data_hora) - 1) = ?` | `EXTRACT(DOW FROM data_hora)::int = $n` (ambos usam `0=Domingo..6=Sábado`) |
| `backend/src/repositories/instructor.repository.ts:72,74` | `GROUP_CONCAT(DISTINCT ... ORDER BY ... SEPARATOR ',')` | `STRING_AGG(DISTINCT ..., ',' ORDER BY ...)` |
| `backend/src/repositories/instructor.repository.ts:174`, `complaint.repository.ts:37` | `ORDER BY FIELD(status, 'PENDENTE', ...)` | `ORDER BY CASE status WHEN 'PENDENTE' THEN 1 ... ELSE 99 END` |
| `backend/src/repositories/instructor.repository.ts:23`, `admin.service.ts:16` | `CURDATE()` | `CURRENT_DATE` |
| `backend/src/repositories/booking.repository.ts:138` | `DATE(data_hora) = ?` | `data_hora::date = $2` |
| `backend/src/repositories/audit.repository.ts:64` | `LIMIT ${limit}` interpolado | `LIMIT $n` parametrizado |
| `backend/src/middlewares/error.middleware.ts:42,49` | `mysqlErr.code === 'ER_DUP_ENTRY'` e `'ER_ROW_IS_REFERENCED_2'` | PostgreSQL SQLSTATE `'23505'` (unique violation) e `'23503'` (foreign key violation) |
| `backend/src/database/seed.ts:33-36`, `upload.middleware.ts` | Grava caminho físico Windows (`D:\...\backend\storage\...`) em `caminho_privado` | Gravar chave de objeto relativa no **Supabase Storage** (bucket privado `instructor-documents`) |

### 4.5 Estratégia Segura de Migração (Sem Executar Agora)
1. **Backup íntegro do MariaDB local:** Exportar estrutura e dados (`mysqldump --single-transaction --routines --triggers autoconecta > backup_autoconecta.sql`) e copiar `backend/storage/`.
2. **Schema PostgreSQL versionado:** Converter `database/schema.sql` para `supabase/migrations/0001_initial_schema.sql` usando `TIMESTAMPTZ`, `BOOLEAN`, `NUMERIC(10,2)` (equivalente exato a `DECIMAL(10,2)`), triggers de `atualizado_em` e `CHECK` constraints (`nota BETWEEN 1 AND 5`).
3. **Camada de acesso ao banco:** Introduzir adaptador `pg` (`Pool` apontando para o **Supavisor Transaction/Session Pooler** do Supabase, com `ssl: { rejectUnauthorized: true }`) e converter placeholders/dialeto SQL nos 12 repositórios.
4. **Migração de dados e arquivos:** Executar script ETL idempotente preservando IDs originais (`OVERRIDING SYSTEM VALUE` seguido de `setval()` nas sequences de `IDENTITY`) e subir os arquivos existentes de `backend/storage/` para um bucket privado no Supabase Storage, atualizando `caminho_privado` para o path do bucket.
5. **Validação pós-migração:** Comparar contagem de linhas nas 14 tabelas, validar todas as 23 FKs, testar `nota_media` e somatórios financeiros (`DECIMAL`), e executar a suíte `scripts/test-api.mjs` contra o ambiente de homologação antes de virar produção.

---

## 5. Autenticação e Autorização

### 5.1 Estado atual verificado
- **Login e Senha (`backend/src/services/auth.service.ts`, `backend/src/controllers/auth.controller.ts`):** Autenticação por e-mail e senha verificada com `bcryptjs` (`10` salt rounds). `senha_hash` é isolado apenas em `findUserByEmailWithPassword` e nunca retorna em `/auth/login`, `/auth/register`, `/auth/me` ou `/usuarios/me`.
- **Cadastro Público (`backend/src/validators/auth.validator.ts:15`):** Restringe o campo `perfil` via Zod a `['CANDIDATO', 'INSTRUTOR']`, bloqueando criação pública de `ADMIN`. Instrutores iniciam obrigatoriamente com `status_validacao = 'PENDENTE'`.
- **Sessão e Tokens (`backend/src/utils/jwt.ts`):** Emite JWT assinado com `JWT_SECRET` (expiração configurada em `JWT_EXPIRES_IN`, padrão `12h`) dentro de cookie `HttpOnly`, `SameSite=Lax`, `Secure` apenas quando `NODE_ENV=production`. Em paralelo, emite cookie não-HttpOnly `autoconecta_csrf` (32 bytes aleatórios) validado via cabeçalho `X-CSRF-Token` com `crypto.timingSafeEqual` em `backend/src/middlewares/csrf.middleware.ts`.
- **Perfis, RBAC e Propriedade:** `requireAuth` (`backend/src/middlewares/auth.middleware.ts`) consulta o usuário ativo a cada requisição (impedindo acesso se `status_conta !== 'ATIVO'`); `requireRoles(...roles)` restringe endpoints por perfil; services verificam propriedade do registro (ex.: `assertBookingAccessRN05` em `booking.service.ts`, titularidade do instrutor em `lesson.service.ts`, `vehicle.service.ts`, `availability.service.ts`, `document.service.ts` e `message.service.ts`).
- **Recuperação de senha e dependências externas:** Não existem recuperação por e-mail, MFA ou OAuth/provedores externos implementados.

### 5.2 Avaliação: Auth Própria vs. Supabase Auth + Row Level Security (RLS)

1. **Opção 1 — Manter Autenticação JWT Própria (Adaptada para Cloud):**
   - *Vantagens:* Preserva 100% da lógica atual (`bcryptjs`, `usuarios`, `auth.service.ts`, `csrf.middleware.ts`, `AuthContext.tsx`) sem reescrever fluxos de cadastro e perfis.
   - *Atenção crítica para Cloudflare:* Se o front-end ficar em `https://autoconecta.pages.dev` e a API em outro domínio (ex.: `https://api.onrender.com`), cookies `SameSite=Lax` **são bloqueados** em requisições cross-site e `document.cookie` no cliente não consegue ler o cookie `autoconecta_csrf` emitido pelo outro domínio! Exige ou **domínio customizado unificado + subdomínio/proxy** (ex.: `app.dominio.com` e `app.dominio.com/api` via Cloudflare Pages Functions/Workers proxy) ou migrar cookies para `SameSite=None; Secure` + entrega do token CSRF via JSON body (sem depender de `document.cookie`).
2. **Opção 2 — Migrar gradualmente para Supabase Auth + RLS:**
   - *Vantagens:* Ganha nativamente recuperação de senha por e-mail, MFA para administradores, rotação de refresh tokens, OAuth futuro (Google, presente no mockup original `01_login_e_busca.png`) e **Row Level Security (RLS)** no Postgres como segunda linha de defesa caso o front-end ou Edge Functions acessem o Supabase diretamente com a `anon key`.
   - *Impacto:* Exige adicionar coluna `auth_user_id UUID UNIQUE REFERENCES auth.users(id)` em `usuarios`, trigger/hook para sincronizar criação de perfil e adaptação do `AuthContext.tsx` e `requireAuth` (passando a validar o JWT emitido pelo Supabase Auth em vez de cookie próprio).
3. **Recomendação:** Para a entrega inicial colaborativa (MVP online rápido), **manter a Auth JWT própria por trás de um proxy `/api` no mesmo domínio (Cloudflare Pages/Worker)** preserva toda a segurança já testada; em uma segunda etapa (ou se precisarem de reset de senha e OAuth Google logo), adotar **Supabase Auth** mantendo a API como camada de regras de negócio (`RN01`–`RN07`). Caso o back-end continue acessando o Postgres via `service_role`/pooler, políticas **RLS restritivas** devem ser ativadas em todas as 14 tabelas bloqueando acesso direto anônimo pela `anon key` pública do Supabase.

### 5.3 Vulnerabilidades e riscos identificados na autenticação/autorização

| Severidade | Achado | Localização Exata | Risco |
|---|---|---|---|
| **Crítico (P0)** | Credenciais demonstrativas e botão de preenchimento rápido hardcoded no código-fonte do cliente | `frontend/src/pages/auth/LoginPage.tsx:8-13, 39-43` | Qualquer visitante em produção vê os e-mails e carrega a senha demonstrativa (`<VALOR_OCULTADO>`) no bundle JS público; se o seed rodar em produção/homologação aberta, permite login imediato até como `ADMIN`. |
| **Crítico (P0)** | Cookies `SameSite=Lax` + CSRF via `document.cookie` quebram em origens distintas | `backend/src/utils/jwt.ts:36-50`, `frontend/src/services/api.ts:18-24` | Ao separar front-end (Cloudflare Pages) e back-end (Workers/Render), a autenticação e o CSRF falharão se não houver proxy de mesmo domínio ou `SameSite=None; Secure` + token em header/body. |
| **Alta (P1)** | Ausência de *rate limiting* em `/api/auth/login` e `/api/auth/register` | `backend/src/routes/auth.routes.ts` | Vulnerável a ataques de força bruta e enumeração/criação em massa de contas. |
| **Alta (P1)** | Origens `localhost:5173` / `127.0.0.1:5173` liberadas de forma fixa em CORS e CSRF | `backend/src/app.ts:23`, `backend/src/middlewares/csrf.middleware.ts:9-15` | Mesmo em `NODE_ENV=production`, origens locais continuam na allowlist de CORS e CSRF. |
| **Média (P2)** | `Content-Disposition: inline` no download de documentos | `backend/src/controllers/document.controller.ts:40-43` | Se um atacante enviar arquivo malicioso disfarçado e enganar o MIME/extensão, `inline` facilita renderização direta no navegador; `attachment` + `X-Content-Type-Options: nosniff` é mais seguro. |
| **Média (P2)** | JWT de 12h sem mecanismo de revogação / *refresh token* | `backend/src/utils/jwt.ts:6-10` | Após logout, o cookie é limpo no cliente, mas um token capturado continua válido até expirar (12h), salvo se a conta for inativada no banco. |

---

## 6. Backend, APIs e Functions

### 6.1 Inventário completo de Rotas, Controllers, Services e Compatibilidade Serverless

Todos os **50 endpoints** sob `/api` (`backend/src/routes/index.ts` + 10 módulos de rota), seus **13 controllers** (`backend/src/controllers/*.ts`) e **15 services** (`backend/src/services/*.ts`) foram mapeados:

| Módulo / Rota Base | Arquivos Envolvidos (Controller / Service / Repository / Validator) | Endpoints Principais | Auth / RBAC | Acesso DB | Compatibilidade Serverless |
|---|---|---|---|---|---|
| `/api/health` | `routes/index.ts`, `config/database.ts` | `GET /health` | Público | `pool.ping()` | Requer driver Postgres HTTP/Pooler |
| `/api/auth/*` | `auth.routes.ts`, `auth.controller.ts`, `auth.service.ts`, `user.repository.ts`, `auth.validator.ts` | `POST /register`, `POST /login`, `POST /logout`, `GET /me` | Público (`GET /me` exige Auth) | `usuarios`, `candidatos`, `instrutores`, `auditoria` | **Atenção:** `bcryptjs` (CPU-bound em Workers Free) + cookies cross-origin |
| `/api/usuarios/*` | `user.routes.ts`, `user.controller.ts`, `user.service.ts`, `user.repository.ts`, `user.validator.ts` | `GET /me`, `PATCH /me` | Autenticado | `usuarios`, `candidatos` | Compatível após troca de driver DB |
| `/api/instrutores/*` | `instructor.routes.ts`, `instructor.controller.ts`, `review.controller.ts`, `instructor.service.ts`, `instructor.repository.ts` | `GET /`, `GET /:id`, `GET /:id/disponibilidade`, `GET /:id/avaliacoes`, `PATCH /me` | Público (`PATCH /me` exige `INSTRUTOR`) | `instrutores`, `usuarios`, `veiculos`, `disponibilidades`, `avaliacoes`, `agendamentos`, `auditoria` | Compatível após troca SQL (`GROUP_CONCAT`, `CURDATE`) e driver DB |
| `/api/veiculos/*` | `vehicle.routes.ts`, `vehicle.controller.ts`, `vehicle.service.ts`, `vehicle.repository.ts`, `instructor.validator.ts` | `GET /`, `POST /`, `PATCH /:id`, `DELETE /:id` | `INSTRUTOR` (dono) | `veiculos`, `agendamentos` | Compatível após troca de driver DB |
| `/api/disponibilidades/*` | `availability.routes.ts`, `availability.controller.ts`, `availability.service.ts`, `availability.repository.ts`, `instructor.validator.ts` | `GET /`, `POST /`, `PATCH /:id`, `DELETE /:id` | `INSTRUTOR` (dono) | `disponibilidades`, `agendamentos` | Compatível após troca SQL (`TIME_FORMAT`, `DAYOFWEEK`) |
| `/api/agendamentos/*` | `booking.routes.ts`, `booking.controller.ts`, `lesson.controller.ts`, `payment.controller.ts`, `review.controller.ts`, `message.controller.ts`, `booking.service.ts`, `lesson.service.ts`, `payment.service.ts`, `review.service.ts`, `message.service.ts` | `GET /`, `POST /`, `GET /:id`, `PATCH /:id/status`, `POST /:id/reagendar`, `POST /:id/responder-reagendamento`, `POST /:id/iniciar`, `POST /:id/concluir`, `POST /:id/pagamento`, `POST /:id/avaliacao`, `GET/POST /:id/mensagens` | Autenticado + RBAC por endpoint + propriedade RN05 | Transações InnoDB (`FOR UPDATE`) em `agendamentos`, `instrutores`, `historico_agendamentos`, `registros_aula`, `pagamentos`, `avaliacoes`, `mensagens`, `auditoria` | **Atenção:** Transações multi-step + `FOR UPDATE` exigem conexão persistente/transacional (Node/Express ou Postgres Pooler em modo Session/Transaction com `BEGIN..COMMIT` na mesma conexão; não funciona com chamadas REST isoladas no PostgREST sem RPC PL/pgSQL!) |
| `/api/registros-aula` | `routes/index.ts`, `lesson.controller.ts`, `lesson.service.ts`, `lesson.repository.ts` | `GET /registros-aula` | Autenticado | `registros_aula`, `agendamentos`, `avaliacoes` | Compatível após troca de driver DB |
| `/api/avaliacoes/minhas` | `routes/index.ts`, `review.controller.ts`, `review.service.ts`, `review.repository.ts` | `GET /avaliacoes/minhas` | `CANDIDATO` | `avaliacoes`, `agendamentos` | Compatível após troca de driver DB |
| `/api/pagamentos/*` | `payment.routes.ts`, `payment.controller.ts`, `payment.service.ts`, `payment.provider.ts`, `payment.repository.ts` | `GET /`, `POST /:id/simular` | Autenticado + titularidade | `pagamentos`, `agendamentos`, `auditoria` | Compatível após troca de driver DB; `MockPaymentProvider` é puro TS/Node |
| `/api/documentos/*` | `document.routes.ts`, `document.controller.ts`, `document.service.ts`, `document.repository.ts`, `upload.middleware.ts` | `GET /`, `POST /`, `GET /:id/download` | `INSTRUTOR` / `ADMIN` | `documentos_instrutor`, `auditoria` | **INCOMPATÍVEL com Serverless** (`multer.diskStorage`, `fs.existsSync`, `res.sendFile`) |
| `/api/denuncias/*` | `complaint.routes.ts`, `complaint.controller.ts`, `complaint.service.ts`, `complaint.repository.ts` | `GET /`, `POST /` | Autenticado | `denuncias`, `agendamentos`, `auditoria` | Compatível após troca de driver DB |
| `/api/admin/*` | `admin.routes.ts`, `admin.controller.ts`, `admin.service.ts`, `audit.service.ts`, `admin.validator.ts` | `GET /dashboard`, `GET /instrutores`, `PATCH /instrutores/:id/validacao`, `GET /usuarios`, `GET /agendamentos`, `GET /pagamentos`, `GET /denuncias`, `PATCH /denuncias/:id`, `GET /auditoria` | `ADMIN` | Todas as principais tabelas | Compatível após troca SQL (`FIELD`, `CURDATE`) e driver DB |

### 6.2 Incompatibilidades críticas para execução direta em Serverless

1. **Sistema de arquivos local (`fs`, `multer`, `res.sendFile`):** `backend/src/middlewares/upload.middleware.ts`, `backend/src/services/document.service.ts:73`, `backend/src/controllers/document.controller.ts:44` e `backend/src/database/seed.ts:33-36` gravam e leem arquivos em `backend/storage/`. Cloudflare Workers e Supabase Edge Functions não possuem disco persistente compartilhado. Solução: **Supabase Storage** com upload por *Signed URL* ou stream em memória (`Request.formData()`) para o bucket privado.
2. **Driver e Pool TCP MySQL (`mysql2/promise`):** Expressões SQL específicas de MariaDB e conexões TCP brutas em `backend/src/config/database.ts`. Em Cloudflare Workers, conexões TCP diretas ao Postgres exigem **Cloudflare Hyperdrive** ou uso de `@supabase/supabase-js` (HTTP). Já em Node.js tradicional (Render, Fly.io, Railway) ou Supabase Edge Functions (Deno `postgres` / `npm:pg`), transações `FOR UPDATE` funcionam nativamente via Supavisor.
3. **Framework Express (`express`, `helmet`, `cookie-parser`, `multer`):** `app.listen(env.PORT)` em `backend/src/server.ts` é um processo HTTP contínuo. Embora Cloudflare Workers possua `nodejs_compat`, rodar Express completo + `multer` + `mysql2` em Workers é frágil e exige reescrita de roteamento para **Hono** (Web Fetch API) se quiser 100% Workers, ou para **Deno.serve / Hono** em Supabase Edge Functions.
4. **`bcryptjs` puro JS em Workers Free:** Hashing com 10 rounds em JavaScript puro pode exceder o limite de **10 ms de CPU time** do plano gratuito do Cloudflare Workers (enquanto em Node PaaS ou Supabase Edge Functions tem limites muito maiores, ou usando WebCrypto PBKDF2/Argon2/Supabase Auth).
5. **Processos persistentes, WebSockets e Crons:** **Nenhum encontrado.** O chat (`frontend/src/components/BookingChatView.tsx:67`) usa polling REST (`setInterval` de 5.000 ms), o que funciona em ambientes *stateless/serverless*, apenas gerando 12 requisições/minuto por chat aberto.

### 6.3 Onde cada parte deve rodar (sem forçar substituição desnecessária)

- **Cloudflare Pages:** Front-end React/Vite (`frontend/dist`) + opcionalmente Pages Functions atuando como **proxy `/api/*`** (ou servidor BFF leve) para eliminar problemas de CORS e cookies cross-origin.
- **Backend existente (Node/Express adaptado para PostgreSQL `pg` + Supabase Storage):** Manter o back-end Express modular intacto rodando em contêiner/PaaS Node.js (ex.: Render, Fly.io, Railway ou VPS) conectado ao **Supabase Postgres + Supabase Storage**. Esta é a alternativa de **menor risco, zero reescrita de controllers/services e preservação total das transações `FOR UPDATE` (RN02)**.
- **Supabase Edge Functions / Cloudflare Workers:** Úteis opcionalmente para tarefas isoladas futuras (webhooks de gateway de pagamento real, envio de e-mails transacionais, cron de expiração de autorizações) ou caso a equipe decida futuramente portar as rotas Express para **Hono** (portável tanto em Cloudflare Workers quanto em Supabase Edge Functions).

---

## 7. Compatibilidade com Cloudflare

| Aspecto | Configuração Atual Verificada | Impacto na Cloudflare |
|---|---|---|
| **Instalação** | `npm --prefix frontend install` | Compatível (Pages usa `npm ci` no diretório `frontend` ou raiz). |
| **Desenvolvimento** | `npm --prefix frontend run dev` (`vite --port 5173 --strictPort`) | Local; proxy `/api` em `frontend/vite.config.ts` só existe em `vite dev`. |
| **Build** | `npm --prefix frontend run build` (`tsc -b && vite build`) | Gera `frontend/dist/` (4 arquivos, 0,44 MB). Compatível nativamente com Cloudflare Pages. |
| **Testes** | `npm test` (`node scripts/test-api.mjs`) | Testa apenas a API contra banco ativo; não há suíte unitária de front-end ainda. |
| **Runtime** | Node.js `v24.19.0` (front-end usa Vite 6 / React 19) | Definir versão Node >= 20 (`NODE_VERSION=22` ou `24` no Pages e `.nvmrc`). |
| **Modelo de Renderização** | **SPA puro** (`BrowserRouter`, sem SSR/SSG) | Todas as rotas (`/login`, `/candidato/instrutores/:id`, `/admin/*`, etc.) precisam cair em `/index.html`. |
| **Rotas e Redirecionamento** | Rotas dinâmicas cliente (`/candidato/instrutores/:id`, `/candidato/agendar/:id`) | Sem `frontend/public/_redirects` (`/* /index.html 200`) ou modo SPA no `wrangler.jsonc`, dar **F5** em subrotas retorna **404** no Cloudflare Pages. |
| **Prefixo `/api` fixo no front-end** | `frontend/src/services/api.ts:49` (`/api${path}`), `InstructorCredentialsPage.tsx:225` (`/api/documentos/${doc.id}/download`), `AdminValidationPage.tsx:149` | **Bloqueio crítico se não tratado:** em produção estática no Pages, `/api/*` baterá no próprio Pages (404/HTML) a menos que haja: (a) uma Cloudflare Pages Function proxy `/api/[[path]].ts` encaminhando para a API, ou (b) variável `VITE_API_BASE_URL` aplicada em **todos** esses pontos + ajuste de cookies cross-origin. |
| **Headers de segurança** | Apenas no back-end (`helmet`) | Recomenda-se `frontend/public/_headers` (CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`). |

### Recomendação para Cloudflare
Adotar **arquitetura híbrida: Cloudflare Pages para o front-end SPA** (com *Preview Deployments* automáticos por PR) **+ Cloudflare Pages Function proxy em `/api/[[path]].ts`** (ou domínio customizado com roteamento via Cloudflare Workers) encaminhando `/api/*` para o **Back-end Express/Postgres** (hospedado em PaaS Node.js) **+ Supabase (PostgreSQL + Storage)**.  
*Justificativa:* Usar o proxy `/api/*` no Cloudflare Pages mantém o front-end e a API sob a **mesma origem (`same-origin`)** para o navegador, evitando quebrar os cookies `HttpOnly` (`SameSite=Lax`) e o mecanismo CSRF Double-Submit já implementados.  
*Configurações que serão necessárias na fase de implementação (NÃO criadas agora):* `wrangler.toml` ou `wrangler.jsonc`, `frontend/public/_redirects`, `frontend/public/_headers` (ou `functions/api/[[path]].ts` caso use Pages proxy), e `.env.production` / variáveis `VITE_API_BASE_URL` e `VITE_DEMO_MODE`.

---

## 8. Diagnóstico Git e GitHub

### 8.1 Estado verificado
- `git --version`: `git version 2.55.0.windows.3`.
- **Repositório Git:** **Inexistente** (`.git/` não encontrado). Não há branch atual, commits, remotes, tags, nem conflitos.
- **CI/CD (`.github/workflows/`):** **Inexistente**.
- **`README.md`:** Presente e bem estruturado na raiz, porém voltado apenas ao fluxo local com XAMPP.
- **`.gitignore`:** Presente (`380 B`). Cobre `node_modules/`, `backend/dist/`, `frontend/dist/`, `.env`, `backend/storage/uploads/*`, `!backend/storage/uploads/.gitkeep`, logs. **Lacuna verificada:** falta `backend/storage/demo/*` (e opcionalmente `!backend/storage/demo/.gitkeep`), além de revisão sobre `docs/codigo/`.
- **Risco crítico de segredos no 1º commit:** O `.env` está protegido pelo `.gitignore`, porém a senha demonstrativa literal está no código-fonte (`LoginPage.tsx`, `seed.ts`, `seed.sql`, `iniciar.bat`, `test-api.mjs`). Antes do primeiro push para o GitHub, deve-se parametrizar via variáveis de ambiente.

### 8.2 Estratégia de Branches para 4+ Desenvolvedores

Recomenda-se **GitFlow Simplificado** (adequado para ambientes separados `dev`/`homologação`/`produção`):
- **`main` (Produção):** Protegida. Deploy automático para produção (Cloudflare Pages Prod + API Prod). Aceita apenas PRs vindos de `develop` ou `hotfix/*`, exigindo **1–2 aprovações** + CI verde (`typecheck`, `build`, `lint`, `test`).
- **`develop` (Homologação / Staging):** Protegida. Recebe merges de `feature/*` e `fix/*` via Pull Request (mínimo 1 revisão de par + CI verde). Dispara deploy automático para ambiente de homologação.
- **`feature/<us-ou-tema>` e `fix/<descricao>`:** Branches curtas criadas pelos desenvolvedores a partir de `develop`.
- **`hotfix/<descricao>`:** Criadas a partir de `main` apenas para correções urgentes em produção, com merge de volta em `main` e `develop`.
- *Alternativa mais simples (caso o time prefira menor atrito acadêmico):* **GitHub Flow (`main` + `feature/*`)**, usando os **Preview Deploys por PR** do Cloudflare Pages como ambiente de validação/homologação antes do merge em `main`. Para 4+ pessoas com banco compartilhado de homologação e produção, o **GitFlow Simplificado (`main` + `develop` + `feature/*`)** oferece maior previsibilidade contra quebras simultâneas.

---

## 9. Variáveis de Ambiente e Segurança

### 9.1 Inventário de Variáveis (Nomes e Finalidades — Valores 100% Ocultados)

#### Variáveis existentes em `.env` e `.env.example` (lidas por `backend/src/config/env.ts`)
| Variável | Finalidade | Ambientes Necessários | Observação / Mudança Futura |
|---|---|---|---|
| `DB_HOST` | Host do servidor MySQL/MariaDB | Local (legado XAMPP) | Substituir por `DATABASE_URL` no Supabase |
| `DB_PORT` | Porta do banco (`3306`) | Local (legado XAMPP) | No Supabase Postgres será `5432` / `6543` (Pooler) |
| `DB_NAME` | Nome do database (`autoconecta`) | Local (legado XAMPP) | Em Supabase geralmente `postgres` via `DATABASE_URL` |
| `DB_USER` | Usuário do banco | Local (legado XAMPP) | Substituído por credencial do pooler Supabase |
| `DB_PASSWORD` | Senha do banco | Local (legado XAMPP) | Nunca versionar |
| `PORT` | Porta HTTP da API Express | Dev, Homologação, Produção | Em PaaS é injetada automaticamente pelo provedor |
| `NODE_ENV` | `development` / `production` | Todos | Ativa `Secure` nos cookies em `production` |
| `FRONTEND_URL` | Origem principal permitida em CORS/CSRF | Todos | Evoluir para lista (`CORS_ALLOWED_ORIGINS`) para suportar previews |
| `JWT_SECRET` | Chave HMAC de assinatura JWT (**obrigatória**) | Todos | Gerar chave distinta (>= 256 bits) por ambiente |
| `JWT_EXPIRES_IN` | Tempo de expiração do token | Todos | Manter curto; adicionar refresh token no futuro |
| `COOKIE_NAME` | Nome do cookie de sessão | Todos | Em prod considerar prefixo `__Host-` se mesmo domínio HTTPS |
| `CSRF_COOKIE_NAME` | Nome do cookie CSRF | Todos | — |
| `DEMO_MODE` | Habilita `MockPaymentProvider` | Dev (`true`), Homologação (`true` controlada), Prod (`false` se real) | Controla se o provedor simulado pode operar |
| `PLATFORM_FEE_PERCENT` | Percentual da taxa de plataforma | Todos | — |
| `TZ` | Fuso horário do processo (`America/Fortaleza`) | Todos | Em Postgres usar `TIMESTAMPTZ` (UTC no banco, conversão na borda) |

#### Variáveis novas necessárias para a arquitetura alvo (Supabase + Cloudflare)
`DATABASE_URL` (conexão PostgreSQL/Supavisor), `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (somente back-end/CI — nunca no front-end!), `SUPABASE_STORAGE_BUCKET`, `CORS_ALLOWED_ORIGINS`, `VITE_API_BASE_URL` (se não usar proxy `/api` no Pages), `VITE_DEMO_MODE` (para ocultar botões de login rápido em produção), `DEMO_SEED_PASSWORD` (apenas para scripts de seed em dev/staging).

### 9.2 Credenciais e dados sensíveis expostos no código-fonte (valores ocultados)
1. **Senha demonstrativa hardcoded no bundle front-end (`frontend/src/pages/auth/LoginPage.tsx:8-13, 39-43`):** Botões de acesso rápido preenchem e-mails demonstrativos e atribuem literalmente `<VALOR_OCULTADO>` no estado `senha`. **Ação:** condicionar à flag `import.meta.env.VITE_DEMO_MODE === 'true'` e nunca distribuir em build de produção.
2. **Senha demonstrativa hardcoded no seeder e scripts:** `backend/src/database/seed.ts:45`, `database/seed.sql:7, 12, 15`, `iniciar.bat:84` e `scripts/test-api.mjs` (linhas `145, 146, 164, 165, 193, 199, 205, 212, 218, 225, 502, 503`) referenciam `<VALOR_OCULTADO>`. **Ação:** ler de `process.env.DEMO_SEED_PASSWORD` com falha segura fora de desenvolvimento.
3. **Referências a `localhost` / `127.0.0.1`:** Presentes em 19 linhas (`backend/src/app.ts:23`, `backend/src/middlewares/csrf.middleware.ts:10-13`, `backend/src/config/env.ts:17-18`, `frontend/vite.config.ts:11`, `scripts/test-api.mjs`, `iniciar.bat`). Em `app.ts` e `csrf.middleware.ts`, estão fixas mesmo em produção.

### 9.3 Análise de Segurança (OWASP / Camadas / Dependências)

- **SQL Injection:** Muito bem mitigado na maior parte do código pelo uso de placeholders `?` (`mysql2` prepared statements). Ponto de atenção em `backend/src/repositories/audit.repository.ts:64` (`LIMIT ${limit}`, embora sanitizado via `Math.min(Math.max(Number(...), 1), 300)`) — parametrizar na migração para Postgres (`LIMIT $n`).
- **XSS:** React escapa interpolações JSX por padrão; não há uso de `dangerouslySetInnerHTML`. Cookies de sessão são `HttpOnly`.
- **CSRF e CORS:** Implementação sólida via Double-Submit Cookie + `Origin`/`Referer` + `timingSafeEqual`. Porém, exige revisão para domínios de produção e remoção de `localhost` quando `NODE_ENV === 'production'`.
- **Validação de Entrada:** Cobertura consistente via Zod em todas as rotas de mutação (`backend/src/validators/*.ts`).
- **Exposição de Dados:** `errorMiddleware` oculta stack traces e erros SQL crus do cliente; `senha_hash` nunca é serializado. Ponto de melhoria: `document.controller.ts` usa `Content-Disposition: inline`.
- **Políticas RLS:** Inexistentes atualmente (MySQL não possui RLS). Ao migrar para Supabase, habilitar RLS obrigatório em todas as 14 tabelas.
- **Dependências potencialmente vulneráveis (verificado via `npm audit --json`):**
  - **Root (`package.json`):** 0 vulnerabilidades.
  - **Front-end (`frontend/package.json`):** 0 vulnerabilidades.
  - **Back-end (`backend/package.json`):** **1 vulnerabilidade High** — `zod@3.25.76` afetado por **GHSA-mrhx-c7xc-m3w5** (CWE-770, CVSS 7.5: *Zod can exhaust memory while validating oversized constrained collections*, corrigido em `zod >= 4.6.6`, quebra de versão major). Além disso, `multer@1.4.5-lts.2` emite aviso de descontinuação na instalação (ramo 1.x descontinuado em favor de 2.x — embora no novo design de upload direto ao Supabase Storage o `multer` em disco possa ser removido).

---

## 10. Preparação para Múltiplos Desenvolvedores (4+ Devs)

### 10.1 Barreiras identificadas para trabalho em máquinas diferentes
1. **Caminhos absolutos e ferramentas Windows-only:** `iniciar.bat:51-57` testa apenas `D:\Documentos\xampp\...` e `C:\xampp\...`, inutilizável em Linux/macOS e dependente de XAMPP instalado nesses caminhos.
2. **Caminhos Windows gravados no banco pelo seed:** `backend/src/database/seed.ts:33-36` grava `path.join(env.DEMO_DOCS_DIR, fileName)` (caminho absoluto da máquina que executou o seed) na coluna `documentos_instrutor.caminho_privado`. Se dois desenvolvedores compartilharem um banco remoto (ex.: Supabase Dev), um dev Windows quebrará o download para um dev Linux/macOS!
3. **Ausência de padronização de runtime e scripts:** Não há `.nvmrc`/`.node-version` nem campo `"engines"` nos `package.json`. Há três `package-lock.json` distintos sem `npm workspaces`.
4. **Riscos de conflito em código e migrations:** Sem Git/GitHub, não existe controle de concorrência em edição de arquivos centrais (`frontend/src/App.tsx`, `backend/src/routes/index.ts`, `database/schema.sql`). Editar `schema.sql` diretamente sem migrations sequenciais causará conflitos constantes entre os 4+ devs.
5. **Concorrência e dados compartilhados no banco:** Se os 4 devs apontarem para o mesmo projeto Supabase de desenvolvimento executando `seed` destrutivo ou testes `test-api.mjs` simultaneamente, ocorrerão colisões de dados e exclusões cruzadas. **Recomendação:** utilizar **Supabase CLI local (Docker)** para cada máquina dev *ou* projetos/schemas isolados por ambiente (`dev-local` via Supabase local/Docker; `staging` compartilhado via migrations versionadas no GitHub Actions; `production` isolado). Caso algum dev não possa usar Docker localmente, manter um projeto Supabase `autoconecta-dev` compartilhado **apenas** com migrations append-only (`supabase/migrations/`) e namespaces/e-mails isolados nos testes automatizados.

### 10.2 Procedimento Padronizado de Onboarding (Proposto)
1. Instalar **Node.js 22/24 LTS** (alinhado ao `.nvmrc`), **Git** e (opcionalmente para banco local isolado) **Docker + Supabase CLI**.
2. Clonar o repositório GitHub e trocar para `develop` (`git checkout develop`).
3. Copiar `.env.example` para `.env` (e `frontend/.env.example` para `frontend/.env`), preenchendo as credenciais do ambiente de desenvolvimento local/Supabase Dev e gerando um `JWT_SECRET` local.
4. Executar `npm run install:all`.
5. Subir o banco local (`supabase start` / aplicar migrations `supabase db reset`) e rodar o seed idempotente.
6. Executar `npm run dev` (front-end `:5173`, back-end `:3001`) e validar com `npm run typecheck` e `npm test`.
7. Para cada tarefa, criar uma branch `feature/<nome>` a partir de `develop`, abrir Pull Request e aguardar CI verde + revisão de 1 colega.

---

## 11. Arquitetura Futura Proposta

### 11.1 Diagrama da Arquitetura Alvo na Nuvem

```mermaid
flowchart TB
  subgraph Devs["4+ Desenvolvedores (Windows / Linux / macOS)"]
    DevMachine["IDE + Git + Node 22/24<br/>Supabase Local (Docker) ou Dev Project"]
  end

  subgraph GitHub["GitHub + GitHub Actions (CI/CD)"]
    Repo["Repositório (main / develop / feature/*)"]
    CI["Actions: typecheck + lint + build + test + supabase db push"]
  end

  subgraph Cloudflare["Cloudflare Edge"]
    CFPages["Cloudflare Pages<br/>SPA React/Vite (frontend/dist)<br/>Preview Deploys por PR"]
    CFProxy["Cloudflare Pages Function / Worker<br/>Proxy /api/* (same-origin) + Headers Segurança"]
  end

  subgraph Compute["Hospedagem da API (Node.js/Express + pg)"]
    ApiDev["API Staging / Homologação"]
    ApiProd["API Produção (Render / Fly.io / Railway)"]
  end

  subgraph Supabase["Supabase (Dev / Staging / Prod isolados)"]
    SupaPG[("PostgreSQL Gerenciado + Supavisor<br/>RLS + Migrations Versionadas + Backups")]
    SupaStore["Supabase Storage (Bucket Privado)<br/>Documentos de Instrutores"]
    SupaEdge["Supabase Edge Functions (Opcional/Futuro)<br/>E-mails / Webhooks / Crons"]
  end

  DevMachine -->|"Push / PR"| Repo
  Repo --> CI
  CI -->|"Deploy SPA + Proxy"| CFPages
  CI -->|"Deploy API"| ApiDev
  CI -->|"Deploy API"| ApiProd
  CI -->|"Apply Migrations"| SupaPG

  CFPages --> CFProxy
  CFProxy -->|"HTTPS"| ApiProd
  ApiProd -->|"SSL + Pooler"| SupaPG
  ApiProd -->|"Service Role / Signed URL"| SupaStore
  SupaEdge --> SupaPG
```

### 11.2 Fluxo de Desenvolvimento Colaborativo, CI/CD e Rollback

```mermaid
flowchart LR
  F["1. Branch feature/*<br/>(a partir de develop)"] --> PR1["2. Pull Request -> develop"]
  PR1 --> CI1["3. GitHub Actions CI<br/>(typecheck + build + testes)"]
  PR1 --> Prev["Preview Deploy Automático<br/>(Cloudflare Pages)"]
  CI1 --> Rev["4. Code Review<br/>(mín. 1 aprovação)"]
  Rev --> MergeDev["5. Merge em develop<br/>(Deploy Homologação + Migrations Staging)"]
  MergeDev --> PR2["6. Release PR<br/>develop -> main"]
  PR2 --> MergeProd["7. Merge em main<br/>(Backup pré-migration + Deploy Produção)"]
  MergeProd --> Monitor["8. Health Check /api/health<br/>Logs + Monitoramento"]
  Monitor -.->|"Falha detectada"| Rollback["Rollback: Cloudflare Instant Rollback<br/>+ Redeploy tag anterior API + Restore/Down Migration"]
```

### 11.3 Comparativo: Opção Econômica (Gratuita) vs. Opção Escalável

| Componente | Opção Econômica (Free Tier — ideal para faculdade/MVP) | Opção Escalável (Produção Real) |
|---|---|---|
| **Git & CI/CD** | GitHub Free (repositório privado/público, 2.000 min/mês Actions) | GitHub Team (regras avançadas, ambientes com aprovação manual) |
| **Front-end & Proxy** | Cloudflare Pages Free (banda ilimitada, 500 builds/mês, previews por PR, Workers/Functions até 100k req/dia) | Cloudflare Pages Pro / Workers Paid ($5/mês+, sem limite de 10 ms CPU, WAF avançado, Analytics) |
| **API Back-end** | Render Free / Koyeb Free / Fly.io (nota: Render Free hiberna após 15 min de inatividade — *cold start* de ~30–50s!) | Fly.io / Render Starter / Railway ($5–$15/mês sem hibernação, múltiplas instâncias e auto-restart) ou portar rotas para Workers Paid + Hyperdrive |
| **Banco e Storage** | Supabase Free (2 projetos gratuitos — usar 1 para Prod e 1 para Staging, 500 MB DB, 1 GB Storage; projetos Free pausam após 7 dias sem tráfego e não têm PITR) | Supabase Pro ($25/mês por projeto — 8 GB DB, 100 GB Storage, **backups diários automáticos**, sem pausa, opção de Branching e PITR) |
| **Monitoramento/Logs** | Logs nativos do provedor + Sentry Free + UptimeRobot Free (ping em `/api/health` também evita pausa no Supabase Free) | Sentry Team + Logtail/BetterStack + Cloudflare Web Analytics + Alertas em Slack/Discord |

---

## 12. Diagnóstico de Prontidão e Classificação de Riscos

### 12.1 Pontuação de Prontidão (0 a 100)

| Categoria | Nota (0–100) | Justificativa Baseada em Evidências |
|---|---:|---|
| **Organização do código** | **85** | Separação clara em `routes -> controllers -> services -> repositories`, `validators` Zod e páginas modulares por perfil; penalizado por duplicidade entre `database/schema.sql` e `001_initial_schema.sql`. |
| **Arquitetura** | **82** | Três camadas bem definidas, monólito modular limpo, abstração `PaymentProvider` pronta para evolução; penalizado por acoplamento a disco local (`multer.diskStorage`) e driver direto `mysql2`. |
| **Banco de dados** | **78** | Schema relacional bem normalizado (14 tabelas, 23 FKs, índices, `DECIMAL(10,2)`, `FOR UPDATE`); penalizado por dialeto MySQL/MariaDB incompatível diretamente com PostgreSQL/Supabase e ausência de migrations incrementais após `001`. |
| **Segurança** | **70** | Possui `bcryptjs`, cookies `HttpOnly`, CSRF Double-Submit com `timingSafeEqual`, RBAC, Zod e SQL parametrizado; penalizado pela senha demo hardcoded no `LoginPage.tsx`, ausência de rate limit, `zod@3.25.76` vulnerável (`GHSA-mrhx-c7xc-m3w5`), `localhost` fixo em CORS/CSRF e ausência de RLS. |
| **Versionamento** | **10** | `.gitignore` e `.env.example` existem, mas Git **não está inicializado** (`.git` ausente), sem commits, sem branches, sem remote e `.gitignore` esquece `backend/storage/demo/*`. |
| **Compatibilidade com Cloudflare** | **55** | Front-end Vite gera SPA enxuto em `frontend/dist` (0,44 MB), porém faltam `_redirects`/`wrangler.jsonc`, rotas `/api` são hardcoded para proxy local do Vite e o back-end Express + `fs` + `mysql2` não roda nativamente em Workers sem adaptação/arquitetura híbrida. |
| **Compatibilidade com Supabase** | **40** | Exige conversão completa de DDL e queries SQL (`UNSIGNED`, `ENUM`, `TINYINT(1)`, `TIME_FORMAT`, `GROUP_CONCAT`, `FIELD`, `DAYOFWEEK`, `CURDATE`), substituição do disco local pelo Supabase Storage e inclusão de políticas RLS. |
| **Preparação para CI/CD** | **25** | Possui scripts `npm run typecheck`, `npm run build` e `npm test` funcionais na raiz, mas zero arquivos `.github/workflows/`, zero testes unitários de UI e `test-api.mjs` depende de servidor e banco previamente populado. |
| **Desenvolvimento colaborativo** | **30** | Boa documentação de estudo (`docs/`), mas sem Git, sem `.nvmrc`/`engines`, caminhos absolutos Windows no `iniciar.bat` e no `seed.ts` (`caminho_privado`), e 3 lockfiles sem workspaces. |
| **Documentação** | **92** | Excelente cobertura em `README.md`, `ARQUITETURA.md`, `MODELO_DE_DADOS.md`, `API.md`, `TESTES_DE_ACEITACAO.md`, `ROTEIRO_DE_APRESENTACAO.md`, `PENDENCIAS.md` e relatório linha a linha (`docs/codigo/`). |
| **Prontidão para produção** | **35** | Maduro como protótipo acadêmico local, mas bloqueado para produção por ausência de Git/CI, banco MySQL local, upload em disco local, credenciais demo no bundle cliente, `MockPaymentProvider` ativo por padrão e falta de rate limiting/HTTPS/RLS. |

**Média geral ponderada de prontidão para ambiente online colaborativo:** **54 / 100** (base de código madura e bem estruturada localmente, exigindo adaptação de infraestrutura, banco e segurança antes de publicar).

### 12.2 Classificação Priorizada dos Problemas (P0 a P3)

- **P0 — Crítico (Bloqueadores de implantação e segurança):**
  1. Ausência de repositório Git inicializado e de `.gitignore` cobrindo `backend/storage/demo/*`.
  2. Senha e contas demonstrativas expostas no código-fonte de produção (`frontend/src/pages/auth/LoginPage.tsx:8-13, 39-43`) e seeders/scripts.
  3. Incompatibilidade total do dialeto MySQL/MariaDB (`schema.sql` + 12 repositórios) com PostgreSQL/Supabase.
  4. Armazenamento de documentos em filesystem local com caminhos absolutos Windows (`upload.middleware.ts`, `document.service.ts`, `seed.ts`), incompatível com múltiplos devs e ambientes cloud/serverless.
  5. Quebra de prefixo `/api` e cookies `SameSite=Lax` + CSRF `document.cookie` quando front-end (Cloudflare Pages) e back-end estiverem separados sem proxy same-origin.
- **P1 — Alta Prioridade:**
  1. Vulnerabilidade **High** no `zod@3.25.76` (`GHSA-mrhx-c7xc-m3w5`) e `multer@1.4.5-lts.2` obsoleto.
  2. Ausência de *rate limiting* nas rotas de autenticação (`/api/auth/login`, `/api/auth/register`).
  3. Origens `localhost` hardcoded na allowlist de CORS (`backend/src/app.ts:23`) e CSRF (`csrf.middleware.ts:10-13`).
  4. Ausência de `frontend/public/_redirects` (fallback SPA na Cloudflare) e headers de segurança (`_headers`).
  5. Falta de `.nvmrc`, `engines`, estratégia multi-SO para onboarding (substituindo dependência exclusiva do `iniciar.bat`/XAMPP).
  6. Ausência de RLS no Supabase e isolamento formal de ambientes (`dev`, `staging`, `prod`).
- **P2 — Média Prioridade:**
  1. Duplicidade entre `database/schema.sql` e `database/migrations/001_initial_schema.sql`.
  2. `Content-Disposition: inline` em `document.controller.ts:42` (trocar para `attachment` quando aplicável).
  3. Ausência de revogação de JWT / refresh token e de recuperação de senha por e-mail.
  4. Ausência de testes unitários de front-end e teste isolado para `TA09.2` + E2E em Playwright/headless no CI.
  5. Decisão sobre manter ou remover `docs/codigo/` (2,68 MB) e `docs/referencias/` (4,97 MB) do repositório principal.
- **P3 — Melhoria Futura:**
  1. Migração de pagamentos simulados para gateway real via implementação da interface `PaymentProvider`.
  2. Substituição do `DemoMap` por mapa interativo com tiles/geocodificação real.
  3. Evolução do chat REST (polling 5s) para Supabase Realtime ou WebSockets.
  4. MFA administrativo, gestão de pacotes de aulas e notificações por e-mail/push.

---

## 13. Plano de Implementação (9 Fases — Somente Planejamento)

> Nenhuma fase abaixo foi executada nesta etapa de auditoria.

### Fase 01 — Backup e preparação do projeto
- **Objetivos:** Garantir cópia de segurança íntegra e limpar riscos imediatos antes de versionar.
- **Dependências:** Acesso local à máquina com XAMPP.
- **Arquivos a alterar (futuramente):** `.gitignore` (adicionar `backend/storage/demo/*`), remover arquivos temporários de teste em `backend/storage/uploads/`, atualizar `zod` (`>= 4.6.6`, ajustando eventuais quebras da v4) e revisar uso de `multer`.
- **Configurações necessárias:** Backup completo (`mysqldump` do banco `autoconecta` local + cópia zipada da pasta fora do projeto).
- **Riscos:** Perda de dados de teste locais ou quebra de tipagem na atualização `zod` 3 → 4.
- **Critérios de conclusão:** Backup testado em restauração; `.gitignore` bloqueando `.env`, `storage/uploads/*`, `storage/demo/*` e `dist/`; `npm audit` sem vulnerabilidades High.
- **Rollback:** Restaurar backup zipado da pasta e dump `.sql` no XAMPP.
- **Responsabilidade:** Backup manual do XAMPP pelo **proprietário**; ajustes de `.gitignore`/dependências **automatizáveis pelo agente**.

### Fase 02 — Organização do Git e GitHub
- **Objetivos:** Versionar o código de forma limpa para 4+ desenvolvedores.
- **Dependências:** Fase 01 concluída; conta/organização no GitHub criada.
- **Arquivos a alterar (futuramente):** `README.md` (instruções colaborativas), `.github/CODEOWNERS`, `.github/pull_request_template.md`.
- **Configurações necessárias:** `git init`, criação das branches `main` e `develop`, *branch protection rules* no GitHub (PR obrigatório, 1 revisão, CI obrigatório).
- **Riscos:** Subir `.env` ou segredos no commit inicial (prevenido via checagem `git status` antes do primeiro commit).
- **Critérios de conclusão:** Repositório remoto ativo com `main` e `develop` sincronizadas, 0 segredos no histórico, 4+ colaboradores com acesso.
- **Rollback:** Remover remoto/histórico inicial antes de abrir aos demais devs caso vaze algum arquivo indevido.
- **Responsabilidade:** Criação do repositório GitHub, permissões dos devs e proteção de branches **manuais pelo proprietário**; preparo local, templates e auditoria pré-commit **automatizáveis pelo agente**.

### Fase 03 — Configuração e migração do banco Supabase
- **Objetivos:** Criar ambientes Supabase (Dev/Staging/Prod), converter schema e repositórios para PostgreSQL, ativar RLS e migrar documentos para Supabase Storage.
- **Dependências:** Fase 01 e Fase 02.
- **Arquivos a alterar (futuramente):** `database/schema.sql` e `supabase/migrations/0001_initial_schema.sql` (PostgreSQL DDL + triggers + RLS), `backend/package.json` (`pg` / `@supabase/supabase-js` em vez de `mysql2`), `backend/src/config/database.ts`, todos os 12 arquivos em `backend/src/repositories/*.ts`, `backend/src/middlewares/error.middleware.ts` (`23505`/`23503`), `backend/src/database/seed.ts`.
- **Configurações necessárias:** Criar projetos no Supabase (Staging e Prod), criar bucket privado `instructor-documents`, configurar `DATABASE_URL` (Transaction Pooler) e `SUPABASE_SERVICE_ROLE_KEY`.
- **Riscos:** Divergência de tipos (`BOOLEAN` vs `TINYINT(1)`, `TIMESTAMPTZ` vs `DATETIME`), quebra em `FOR UPDATE` se usar pooler incompatível ou erro na conversão de `GROUP_CONCAT`/`FIELD`/`DAYOFWEEK`.
- **Critérios de conclusão:** Todas as 14 tabelas e 23 FKs criadas via migration no Supabase; RLS ativada; dados demonstrativos migrados/seedados; `npm test` passando 100% contra PostgreSQL.
- **Rollback:** Manter o dump do MariaDB intacto; reverter migrations via script `down` ou recriação do projeto Supabase de Staging antes de apontar Prod.
- **Responsabilidade:** Criação dos projetos/chaves no painel Supabase **manual pelo proprietário**; conversão SQL/TypeScript, migrations e scripts de migração **automatizáveis pelo agente**.

### Fase 04 — Integração do backend e Functions
- **Objetivos:** Adaptar upload para Supabase Storage, remover credenciais demo de produção, aplicar *rate limiting* e preparar deploy da API (e opcionalmente proxy Function na Cloudflare).
- **Dependências:** Fase 03.
- **Arquivos a alterar (futuramente):** `backend/src/middlewares/upload.middleware.ts` (trocar `diskStorage` por `memoryStorage` ou Signed URL), `backend/src/services/document.service.ts` e `document.controller.ts` (Supabase Storage + `attachment`), `backend/src/app.ts` e `csrf.middleware.ts` (CORS dinâmico por `CORS_ALLOWED_ORIGINS` sem `localhost` em prod), `backend/src/routes/auth.routes.ts` (rate limiter), `frontend/src/pages/auth/LoginPage.tsx` (proteger botões demo com `VITE_DEMO_MODE`).
- **Configurações necessárias:** Provisionamento da API Node.js (Render/Fly.io/Railway) para Staging e Prod com variáveis de ambiente seguras.
- **Riscos:** Timeout/erro no envio de arquivos em memória ou perda de cookies de sessão se domínio da API não estiver sob proxy same-origin.
- **Critérios de conclusão:** Upload e download autenticado operando via Supabase Storage; zero senhas demo expostas com `VITE_DEMO_MODE=false`; health check verde em Staging.
- **Rollback:** Apontar deploy da API para revisão anterior estável no provedor PaaS.
- **Responsabilidade:** Criação das contas/serviços Render/Fly.io e injeção de segredos **manuais pelo proprietário**; refatoração de código e testes **automatizáveis pelo agente**.

### Fase 05 — Hospedagem na Cloudflare
- **Objetivos:** Publicar o front-end SPA no Cloudflare Pages (com Preview, Staging e Produção) e configurar roteamento `/api/*` e headers de segurança.
- **Dependências:** Fase 04.
- **Arquivos a alterar (futuramente):** `frontend/public/_redirects`, `frontend/public/_headers`, `functions/api/[[path]].ts` (caso adote Pages Function proxy same-origin) ou configuração `VITE_API_BASE_URL` em `frontend/src/services/api.ts`, `InstructorCredentialsPage.tsx` e `AdminValidationPage.tsx`, além de `wrangler.jsonc`/`wrangler.toml`.
- **Configurações necessárias:** Conectar repositório GitHub ao Cloudflare Pages (`Root directory: frontend` ou raiz com comando `npm --prefix frontend run build`, output `frontend/dist`), configurar variáveis de ambiente de proxy/API no painel Cloudflare.
- **Riscos:** 404 ao recarregar rotas SPA ou bloqueio de cookies `HttpOnly` caso o proxy `/api` não encaminhe corretamente cabeçalhos `Set-Cookie` e `Cookie`.
- **Critérios de conclusão:** Rotas SPA recarregam sem 404; login, CSRF, upload e chat funcionam ponta a ponta em URL `*.pages.dev` (Staging).
- **Rollback:** *Rollback* instantâneo de deployment no painel do Cloudflare Pages (1 clique para versão anterior).
- **Responsabilidade:** Conexão OAuth GitHub–Cloudflare, DNS e segredos no painel Cloudflare **manuais pelo proprietário**; criação de `_redirects`, `_headers`, `wrangler.jsonc` e proxy Function **automatizáveis pelo agente**.

### Fase 06 — Implementação de CI/CD
- **Objetivos:** Automatizar validação de código, migrations e deploys no GitHub Actions.
- **Dependências:** Fases 02, 03, 04 e 05.
- **Arquivos a alterar (futuramente):** `.github/workflows/ci.yml` (executar em todo PR: `npm ci`, `typecheck`, `build`, testes contra Postgres de serviço no runner), `.github/workflows/deploy-staging.yml` (push em `develop`), `.github/workflows/deploy-prod.yml` (push/release em `main` com aprovação manual).
- **Configurações necessárias:** Cadastrar *GitHub Actions Secrets* (`SUPABASE_ACCESS_TOKEN`, `SUPABASE_DB_PASSWORD`, `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, URLs/chaves de Staging e Prod).
- **Riscos:** Migration falha parcialmente no deploy automatizado ou vazamento de secrets em logs do CI.
- **Critérios de conclusão:** PRs bloqueiam merge se `typecheck`/`build`/`test` falharem; merges em `develop` e `main` atualizam seus respectivos ambientes sem intervenção manual.
- **Rollback:** Desabilitar workflow ou disparar re-run do commit/tag estável anterior.
- **Responsabilidade:** Cadastro de secrets e regras de aprovação de *Environments* no GitHub **manuais pelo proprietário**; escrita dos arquivos YAML de workflow **automatizável pelo agente**.

### Fase 07 — Configuração das máquinas dos desenvolvedores
- **Objetivos:** Padronizar o ambiente para 4+ desenvolvedores em Windows, Linux e macOS.
- **Dependências:** Fases 02 e 03.
- **Arquivos a alterar (futuramente):** `.nvmrc`, `package.json` (`engines` / scripts multiplataforma sem depender de `.bat`), `frontend/.env.example`, `docs/ONBOARDING.md` (substituindo dependência obrigatória do `iniciar.bat`/XAMPP).
- **Configurações necessárias:** Instruções de uso do Supabase CLI local (Docker) ou conexão isolada ao ambiente Dev.
- **Riscos:** Desenvolvedores com versões divergentes de Node ou usando caminhos Windows no banco compartilhado.
- **Critérios de conclusão:** Pelo menos 2 máquinas distintas além da original clonam, instalam, executam e passam nos testes sem ajustes manuais no código.
- **Rollback:** Manter `iniciar.bat` legado isolado em docs caso alguém ainda precise rodar localmente offline, ou reverter scripts de `package.json`.
- **Responsabilidade:** Execução do onboarding nas máquinas individuais pelos **desenvolvedores**; criação de `.nvmrc`, scripts multiplataforma e guia **automatizáveis pelo agente**.

### Fase 08 — Testes integrados, segurança e validação
- **Objetivos:** Validar funcionalmente o sistema completo em Homologação antes da publicação final.
- **Dependências:** Fases 04, 05, 06 e 07.
- **Arquivos a alterar (futuramente):** `scripts/test-api.mjs` (adicionar `TA09.2` e limpar registros de teste), adicionar suíte E2E em navegador (Playwright) testando desktop e mobile (390px) nos 3 perfis.
- **Configurações necessárias:** Ambiente de homologação populado com seed controlado e `DEMO_MODE=true` apenas em homologação.
- **Riscos:** Falsos positivos em testes locais que não refletem latência/cookies HTTPS reais.
- **Critérios de conclusão:** 100% dos cenários `TA01.1`–`TA17.2` aprovados em homologação; varredura `npm audit` limpa; testes de RBAC, CSRF, RLS e isolamento de documentos aprovados.
- **Rollback:** Bloquear promoção para `main` e corrigir falhas em branches `fix/*`.
- **Responsabilidade:** Escrita de testes automatizados **automatizável pelo agente**; revisão e aceite final de homologação pelo **proprietário e equipe**.

### Fase 09 — Publicação definitiva
- **Objetivos:** Promover a aplicação para Produção com monitoramento, backups e plano de contingência ativos.
- **Dependências:** Fase 08 100% aprovada.
- **Arquivos a alterar (futuramente):** Apenas ajustes finais de variáveis de produção (`DEMO_MODE=false` quando aplicável, `VITE_DEMO_MODE=false`, `NODE_ENV=production`) e tag de release `v1.0.0`.
- **Configurações necessárias:** Domínio customizado DNS na Cloudflare (SSL Full Strict), alertas de uptime/erro (Sentry + Uptime), verificação de política de backup diário no Supabase.
- **Riscos:** Esquecimento de credenciais demo ativas em produção ou queda sem alerta.
- **Critérios de conclusão:** Aplicação respondendo via HTTPS no domínio final, `/api/health` saudável, usuário administrador inicial provisionado com segurança (sem senha demo padrão), zero erros 5xx no monitoramento.
- **Rollback:** Rollback imediato no Cloudflare Pages + reversão do deploy da API + restauração de snapshot do banco no Supabase se houve alteração destrutiva de schema.
- **Responsabilidade:** Configuração de DNS final, criação segura do primeiro admin de produção e aprovação da janela de publicação **manuais pelo proprietário**; geração de tag/release notes e validação pós-deploy **automatizáveis pelo agente**.
