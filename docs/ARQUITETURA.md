# Arquitetura do Sistema — AutoConecta V1.0

## 1. Visão geral em três camadas

O **AutoConecta** adota uma arquitetura **cliente-servidor em três camadas** com back-end **monolítico modular**:

1. **Camada de Apresentação (`frontend/`):** SPA responsiva construída em React + TypeScript + Vite, mobile-first, comunicando-se exclusivamente via API REST (`/api`) com proxy local configurado no Vite.
2. **Camada de Negócio (`backend/`):** API REST modular em Node.js + Express + TypeScript, responsável por autenticação JWT em cookie `HttpOnly`, proteção CSRF, autorização baseada em perfis (RBAC) e propriedade (RN05), validação de entrada (Zod) e regras de negócio RN01–RN07.
3. **Camada de Dados (`database/` + MariaDB/MySQL):** Banco relacional InnoDB com 14 tabelas, chaves estrangeiras, índices de busca, valores financeiros em `DECIMAL(10,2)` e transações com bloqueio de linha (`FOR UPDATE`).

```mermaid
flowchart LR
  subgraph Apresentacao["Camada de Apresentação (React + Vite :5173)"]
    UI["Páginas Candidato / Instrutor / Admin"]
    CTX["AuthContext + ProtectedRoute"]
    HTTP["api.ts (Fetch + Cookie + X-CSRF-Token)"]
  end

  subgraph Negocio["Camada de Negócio (Express + TS :3001)"]
    MW["Middlewares: Helmet, CORS, Cookie, CSRF, Auth/RBAC"]
    RT["Routes (/api/*)"]
    CT["Controllers (Zod parse + HTTP status)"]
    SV["Services (RN01–RN07, Transações, MockPaymentProvider)"]
    RP["Repositories (SQL Parametrizado)"]
  end

  subgraph Dados["Camada de Dados (MySQL/MariaDB XAMPP :3306)"]
    DB[("Banco autoconecta — 14 tabelas InnoDB")]
    FS["Armazenamento Local Privado (backend/storage/)"]
  end

  UI --> CTX --> HTTP
  HTTP -->|"JSON / Multipart + Cookies"| MW
  MW --> RT --> CT --> SV --> RP --> DB
  SV --> FS
```

---

## 2. Fluxo de uma requisição crítica (Agendamento / RN01–RN03)

```mermaid
sequenceDiagram
  participant C as Candidato (React)
  participant MW as Middleware (CSRF + Auth + RBAC)
  participant CT as BookingController (Zod)
  participant SV as BookingService
  participant DB as MariaDB (InnoDB)

  C->>MW: POST /api/agendamentos (Cookie HttpOnly + X-CSRF-Token)
  MW->>CT: Usuário autenticado (CANDIDATO)
  CT->>SV: createBooking(user, payloadValidado)
  SV->>DB: BEGIN TRANSACTION
  SV->>DB: SELECT * FROM instrutores WHERE id=? FOR UPDATE
  Note over SV,DB: Valida RN01 (APROVADO + autorização válida) e disponibilidade
  SV->>DB: SELECT conflitos WHERE status IN ('CONFIRMADO','REAGENDAMENTO_PROPOSTO')
  Note over SV,DB: Valida RN02 (início A < fim B AND fim A > início B) e duplicidade
  SV->>DB: INSERT agendamentos (preco_contratado calculado no servidor)
  SV->>DB: INSERT historico_agendamentos + INSERT auditoria
  SV->>DB: COMMIT
  SV-->>C: 201 Created (agendamento persistido)
```

---

## 3. Organização dos diretórios e responsabilidades

| Diretório | Responsabilidade |
|---|---|
| `database/` | `schema.sql`, `seed.sql` e `migrations/001_initial_schema.sql`. |
| `backend/src/config/` | Carregamento de variáveis de ambiente (`env.ts`), constantes de domínio (`constants.ts`) e pool `mysql2/promise` (`database.ts`). |
| `backend/src/database/` | Scripts TypeScript para criação (`init.ts`) e carga demonstrativa idempotente (`seed.ts`). |
| `backend/src/middlewares/` | Autenticação JWT (`auth.middleware.ts`), proteção CSRF/Origin (`csrf.middleware.ts`), upload privado (`upload.middleware.ts`) e tratamento centralizado de erros (`error.middleware.ts`). |
| `backend/src/validators/` | Esquemas Zod separados por domínio (`auth`, `user`, `instructor`, `booking`, `payment`, `review`, `message`, `complaint`, `admin`). |
| `backend/src/repositories/` | Consultas SQL parametrizadas puras sem regras de negócio misturadas. |
| `backend/src/services/` | Regras de negócio RN01–RN07, controle de transações, `MockPaymentProvider` e registro em `audit.service.ts`. |
| `backend/src/controllers/` | Orquestração HTTP (extração de params/query/body, status HTTP 200/201/400/401/403/404/409/500). |
| `backend/src/routes/` | Definição modular de endpoints sob `/api` com aplicação declarativa de `requireAuth` e `requireRoles`. |
| `frontend/src/styles/` | Design tokens (`tokens.css`) e estilos responsivos (`global.css`) fiéis à identidade visual AutoConecta. |
| `frontend/src/services/` | Cliente HTTP (`api.ts`) e módulos tipados (`auth`, `instructor`, `booking`, `admin`). |
| `frontend/src/contexts/` | Estado global da sessão (`AuthContext.tsx`). |
| `frontend/src/components/` | Componentes reutilizáveis (`AppShell`, `Modal`, `StatusBadge`, `BookingChatView`, `DemoMap`, `Feedback`, `Icons`). |
| `frontend/src/pages/` | Telas agrupadas por perfil: `auth/`, `candidato/`, `instrutor/` e `admin/`. |

---

## 4. Preparação para futura migração online (produção)

A arquitetura foi preparada para evoluir sem reescrita estrutural:

- **Front-end estático (`frontend/dist`):** pode ser hospedado em CDN/serviço estático apontando `FRONTEND_URL` no `.env` da API.
- **API stateless:** autenticação baseada em JWT permite escalar instâncias HTTP ajustando apenas `NODE_ENV=production` (ativa flag `Secure` nos cookies), HTTPS reverso e `FRONTEND_URL`.
- **Banco MySQL remoto:** todas as credenciais e fuso horário residem em `.env` (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`).
- **Gateway de pagamento real:** basta criar uma nova implementação da interface `PaymentProvider` em `backend/src/services/payment.provider.ts` e desativar `DEMO_MODE=false`.
- **Armazenamento em nuvem (S3/GCS):** o módulo `document.service.ts` isola a leitura/escrita física dos documentos privados.
- **Mapas, notificações, e-mail e MFA:** os pontos de extensão estão desacoplados nos serviços `instructor.service.ts` e `auth.service.ts`.
