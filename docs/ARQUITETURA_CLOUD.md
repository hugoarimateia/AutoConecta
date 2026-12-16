# Arquitetura Cloud V3.6 — AutoConecta (UEPB)

A arquitetura cloud do AutoConecta executa frontend, API e proteção de borda em uma **única origem pública HTTPS**, preservando integralmente os contratos REST `/api/*`, o PostgreSQL relacional e as regras de negócio RN01–RN07.

---

## 1. Visão Geral da Infraestrutura

```mermaid
flowchart LR
  DEV["4+ Desenvolvedores (Windows / Linux / macOS)"] -->|"Feature Branches + PR"| GH["GitHub (main / develop / chore/*)"]
  GH -->|"CI (sem secrets admin)"| GHA["GitHub Actions"]
  GHA -->|"wrangler deploy --env staging"| CFW["Cloudflare Worker Único (API Express + Static Assets)"]
  GHA -->|"supabase db push + functions deploy"| SUPA["Supabase (PostgreSQL 17 + Storage Privado + Edge Function)"]
  USR["Navegadores (Candidato / Instrutor / Admin)"] -->|"HTTPS Mesma Origem"| CFW
  CFW -->|"frontend/dist (SPA fallback)"| ASSETS["Workers Static Assets"]
  CFW -->|"AUTH_RATE_LIMITER + AuthRateLimiterDO (SQLite)"| DO["Durable Object Rate Limiter"]
  CFW -->|"HYPERDRIVE (caching-disabled)"| HYP["Cloudflare Hyperdrive"]
  HYP -->|"Direct PostgreSQL TLS"| PG["Supabase PostgreSQL (14 tabelas, 23 FKs, btree_gist)"]
  CFW -->|"Bucket Privado stream"| STG["Supabase Storage (instructor-documents)"]
  CFW -->|"Alternativa A: X-Internal-Auth (timingSafeEqual)"| EDGE["Supabase Edge Function (auth-hash)"]
```

---

## 2. Comunicação Mesma Origem (Frontend + API + Durable Object)

```mermaid
sequenceDiagram
  autonumber
  participant U as Navegador (SPA)
  participant W as Cloudflare Worker (worker.ts)
  participant DO as AuthRateLimiterDO (SQLite)
  participant A as Static Assets (frontend/dist)
  participant E as Express App (app.ts)
  participant EF as Edge auth-hash
  participant H as Hyperdrive -> Supabase PG

  U->>W: GET /candidato/buscar
  W->>A: Rota não inicia com /api -> ASSETS.fetch()
  A-->>U: 200 OK (index.html SPA fallback)

  U->>W: GET /api/rota-inexistente
  W->>E: run_worker_first ["/api", "/api/*"] -> httpServerHandler
  E-->>U: 404 application/json (nunca index.html)

  U->>W: POST /api/auth/login
  W->>W: Camada 1 AUTH_RATE_LIMITER (cf-connecting-ip)
  W->>DO: Camada 2 /check-batch (SHA-256 ip e ip+email)
  alt Limite excedido
    DO-->>W: allowed=false, retryAfterSeconds
    W-->>U: 429 Too Many Requests + Retry-After (sem acionar DB/bcrypt)
  else Permitido
    W->>E: httpServerHandler -> auth.controller/service
    E->>H: SELECT usuario (Client por requisição)
    E->>EF: POST /functions/v1/auth-hash (verify cost 10)
    EF-->>E: valid=true
    E-->>U: 200 OK + Cookie HttpOnly + CSRF Double-Submit
  end
```

---

## 3. Fluxo de Autenticação, Sessão e Transações

```mermaid
flowchart TD
  LOGIN["POST /api/auth/login ou /register"] --> RL1["Camada 1: AUTH_RATE_LIMITER (borda)"]
  RL1 --> RL2["Camada 2: AuthRateLimiterDO SQLite (cf-connecting-ip + email normalizado)"]
  RL2 -->|"Excedido"| R429["429 + Retry-After"]
  RL2 -->|"DO indisponível em cloud"| R503["503 Fail-Closed"]
  RL2 -->|"Permitido"| ZOD["Validação Zod v4"]
  ZOD --> PG["Consulta parametrizada via Hyperdrive (role autoconecta_app)"]
  PG --> VER{"Verificação de Senha"}
  VER -->|"Staging/Prod Workers"| EF["Edge Function auth-hash (X-Internal-Auth)"]
  VER -->|"Node local / CI"| BC["bcryptjs 10 rounds"]
  EF --> JWT["Emissão JWT + Cookie HttpOnly + Cookie CSRF"]
  BC --> JWT
  JWT --> MUT["Mutação: CSRF Double-Submit + Origin Check + RBAC + Titularidade RN05 + Reuso ctx.pgClient"]
```

---

## 4. Modelo Entidade-Relacionamento (14 Tabelas)

```mermaid
erDiagram
  usuarios ||--o| candidatos : "1:0..1"
  usuarios ||--o| instrutores : "1:0..1"
  usuarios ||--o{ auditoria : "responsavel_id"
  usuarios ||--o{ mensagens : "remetente_id"
  usuarios ||--o{ denuncias : "autor / denunciado"
  instrutores ||--o{ documentos_instrutor : "1:N"
  instrutores ||--o{ veiculos : "1:N"
  instrutores ||--o{ disponibilidades : "1:N"
  candidatos ||--o{ agendamentos : "1:N"
  instrutores ||--o{ agendamentos : "1:N"
  veiculos ||--o{ agendamentos : "0..N"
  agendamentos ||--o{ historico_agendamentos : "1:N"
  agendamentos ||--o| pagamentos : "1:0..1"
  agendamentos ||--o| registros_aula : "1:0..1"
  agendamentos ||--o| avaliacoes : "1:0..1"
  agendamentos ||--o{ mensagens : "1:N"
  agendamentos ||--o{ denuncias : "0..N"
```
