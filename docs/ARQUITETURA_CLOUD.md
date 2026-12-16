# Arquitetura Cloud V2.0 — AutoConecta (UEPB)

A arquitetura V2.0 evolui o protótipo acadêmico AutoConecta para execução distribuída, segura e colaborativa (4+ desenvolvedores), mantendo **uma única origem pública HTTPS** e preservando integralmente o frontend React 19 + Vite, a API REST modular `/api/*` e as regras de negócio RN01–RN07.

---

## 1. Visão Geral da Infraestrutura

```mermaid
flowchart LR
  DEV["4+ Desenvolvedores (Windows / Linux / macOS)"] -->|"Feature Branches + PR"| GH["GitHub (main / develop)"]
  GH -->|"CI + Deploy Staging/Prod"| GHA["GitHub Actions"]
  GHA -->|"wrangler deploy"| CFW["Cloudflare Worker Único (API Express + Static Assets)"]
  GHA -->|"supabase db push"| SUPA["Supabase (PostgreSQL + Storage Privado + Edge Functions)"]
  USR["Navegadores (Candidato / Instrutor / Admin)"] -->|"HTTPS Mesma Origem"| CFW
  CFW -->|"frontend/dist (SPA fallback)"| ASSETS["Workers Static Assets"]
  CFW -->|"HYPERDRIVE (cache off)"| HYP["Cloudflare Hyperdrive"]
  HYP -->|"Direct PostgreSQL TLS"| PG["Supabase PostgreSQL (14 tabelas, 23 FKs)"]
  CFW -->|"Bucket Privado Signed/Stream"| STG["Supabase Storage (instructor-documents)"]
  CFW -.->|"Alternativa A (opcional): X-Internal-Auth"| EDGE["Supabase Edge Function (auth-hash)"]
```

---

## 2. Comunicação Mesma Origem (Frontend + API Express no Worker)

```mermaid
sequenceDiagram
  autonumber
  participant U as Navegador (SPA)
  participant W as Cloudflare Worker (worker.ts)
  participant A as Static Assets (frontend/dist)
  participant E as Express App (app.ts)
  participant H as Hyperdrive -> Supabase PG

  U->>W: GET /candidato/buscar
  W->>A: Rota não inicia com /api -> ASSETS.fetch()
  A-->>U: 200 OK (index.html SPA fallback)

  U->>W: GET /api/rota-inexistente
  W->>E: run_worker_first ["/api", "/api/*"] -> httpServerHandler
  E-->>U: 404 application/json (nunca index.html)

  U->>W: POST /api/agendamentos (Cookies + X-CSRF-Token)
  W->>E: runWithRuntimeContext + CSRF + Auth RBAC
  E->>H: Client PostgreSQL por requisição (BEGIN / FOR UPDATE / GIST / COMMIT)
  H-->>E: Linha persistida + auditoria
  E-->>U: 201 application/json (Cache-Control: private, no-store)
```

---

## 3. Fluxo de Autenticação e Sessão

```mermaid
flowchart TD
  LOGIN["POST /api/auth/login"] --> RL["Rate Limiter (AUTH_RATE_LIMITER)"]
  RL --> ZOD["Validação Zod v4"]
  ZOD --> PG["Busca usuário em Supabase PostgreSQL (Hyperdrive)"]
  PG --> VER{"Verificação de Senha"}
  VER -->|"Alternativa A configurada"| EF["Edge Function auth-hash (X-Internal-Auth)"]
  VER -->|"Padrão local / Workers Paid"| BC["bcryptjs 10 rounds"]
  EF --> JWT["Emissão JWT + Cookie HttpOnly + Cookie CSRF"]
  BC --> JWT
  JWT --> MUT["Mutação Autenticada: Double-Submit CSRF + Origin Check + RBAC + Titularidade RN05"]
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

---

## 5. Estratégia de Evolução Futura

- **Provedor de pagamento real:** `PaymentProvider` (`MockPaymentProvider`) isolado em `backend/src/services/payment.service.ts` permite plugar gateway real sem reescrever regras financeiras nem tabela `pagamentos`.
- **Chat tempo real:** Polling atual de `5s` (`BookingChatView.tsx`) pausa automaticamente quando a aba está oculta (`document.hidden`), podendo evoluir para Supabase Realtime ou Durable Objects apenas se o volume justificar.
- **Autenticação:** Se aprovado pelo proprietário, o projeto pode ativar `AUTH_HASH_FUNCTION_URL` (**Alternativa A**) imediatamente ou migrar identidades para Supabase Auth (**Alternativa B**).
