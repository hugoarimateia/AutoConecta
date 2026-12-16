# AutoConecta V1.0 — Relatório de Código Linha a Linha (Índice Geral e Guia de Estudo)

Este documento foi gerado diretamente a partir dos **arquivos finais reais** do protótipo funcional **AutoConecta (UEPB)** para que todos os integrantes da equipe possam estudar cada módulo, compreender as decisões técnicas e explicar o sistema linha por linha na apresentação acadêmica.

## Cobertura da Documentação

- **Arquivos autorais analisados e numerados:** 143 arquivos (100% dos arquivos autorais de código, SQL, estilos, scripts e configurações).
- **Total de linhas reais documentadas:** 17.153 linhas.
- **Exclusões previstas:** `node_modules/`, builds compilados (`dist/`), lockfiles (`package-lock.json`), imagens/assets binários (`docs/referencias/`, `logo-autoconecta.png`), uploads locais e arquivo `.env` com segredos.
- **Arquivos autorais não documentados:** Nenhum (cobertura integral de 100%).

## Glossário Didático dos Conceitos Presentes no Código

- **`async` / `await` e `Promise`:** Operações assíncronas (consultas MySQL, hash de senha com bcryptjs, requisições `fetch`) retornam `Promise`. Marcar uma função como `async` permite pausar localmente com `await` até que o banco ou a API responda sem bloquear o event loop do Node.js nem travar o navegador.
- **`import` / `export`:** Modularização de código entre camadas (Routes → Controllers → Services → Repositories), evitando arquivos monolíticos e duplicação de regras.
- **Interfaces, Tipos e Generics (`<T>`):** Contratos TypeScript (como `query<T extends RowDataPacket[]>`, `apiRequest<T>`, `AuthUser`) que validam propriedades em tempo de compilação antes de executar o código.
- **Zod (`validators/`):** Validação de entrada em tempo de execução no servidor (impede campos vazios, formatos inválidos ou perfis não permitidos como `ADMIN` no cadastro público).
- **Middlewares Express:** Funções intermediárias executadas antes dos controllers (`helmet`, `cors`, `cookieParser`, `csrfAndOriginProtection`, `requireAuth`, `requireRoles`, `uploadDocument` e `errorMiddleware`).
- **JWT + Cookies `HttpOnly` + CSRF Double-Submit:** O token de sessão fica em cookie `HttpOnly` (inacessível ao JavaScript malicioso contra XSS). Para bloquear CSRF em requisições mutantes (`POST`, `PATCH`, `DELETE`), o cliente envia o cabeçalho `X-CSRF-Token` pareado ao cookie `autoconecta_csrf` e o servidor valida `Origin`/`Referer`.
- **Hash de senha (`bcryptjs`):** Senhas passam por função unidirecional com salt (`bcrypt.hash(senha, 10)`) e são conferidas com `bcrypt.compare`. O campo `senha_hash` nunca é retornado pela API.
- **Consultas SQL parametrizadas (`?`), Chaves Estrangeiras e Transações (`InnoDB`):** Todos os valores dinâmicos são passados por placeholders `?` (proteção contra SQL Injection). Operações críticas (agendamento, confirmação, pagamento, avaliação, validação) usam `BEGIN`/`COMMIT`/`ROLLBACK` e bloqueio de linha `FOR UPDATE` (RN02).
- **React Hooks (`useState`, `useEffect`, `useCallback`, `useContext`):** Gerenciam estado local, carregamento inicial de dados da API, polling do chat a cada 5 segundos e sessão compartilhada no `AuthContext`.

## Capítulos do Relatório Linha a Linha

- [Capítulo 1 — Banco de Dados (SQL Schema, Migrations e Seed)](codigo/01_banco_de_dados.md) — **3 arquivo(s)**
- [Capítulo 2 — Back-end: Configurações, Utilitários, Tipos e Middlewares](codigo/02_backend_config_utils_middlewares.md) — **16 arquivo(s)**
- [Capítulo 3 — Back-end: Validadores Zod e Repositórios SQL](codigo/03_backend_validators_repositories.md) — **21 arquivo(s)**
- [Capítulo 4 — Back-end: Serviços de Negócio (RN01–RN07)](codigo/04_backend_services.md) — **15 arquivo(s)**
- [Capítulo 5 — Back-end: Controllers, Rotas REST e Servidor Express](codigo/05_backend_controllers_routes.md) — **26 arquivo(s)**
- [Capítulo 6 — Front-end: Design System, Serviços HTTP, Contexto e Componentes](codigo/06_frontend_base_componentes.md) — **22 arquivo(s)**
- [Capítulo 7 — Front-end: Páginas Públicas e Módulo do Candidato](codigo/07_frontend_paginas_auth_candidato.md) — **14 arquivo(s)**
- [Capítulo 8 — Front-end: Módulos do Instrutor e do Administrador](codigo/08_frontend_paginas_instrutor_admin.md) — **16 arquivo(s)**
- [Capítulo 9 — Scripts de Automação, Testes e Configurações](codigo/09_scripts_e_configuracoes.md) — **10 arquivo(s)**

## Inventário Completo de Arquivos Analisados

| # | Arquivo | Linhas | Capítulo |
|---:|---|---:|---|
| 1 | `.env.example` | 23 | [09_scripts_e_configuracoes.md](codigo/09_scripts_e_configuracoes.md) |
| 2 | `backend/package.json` | 37 | [09_scripts_e_configuracoes.md](codigo/09_scripts_e_configuracoes.md) |
| 3 | `backend/src/app.ts` | 43 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 4 | `backend/src/config/constants.ts` | 82 | [02_backend_config_utils_middlewares.md](codigo/02_backend_config_utils_middlewares.md) |
| 5 | `backend/src/config/database.ts` | 61 | [02_backend_config_utils_middlewares.md](codigo/02_backend_config_utils_middlewares.md) |
| 6 | `backend/src/config/env.ts` | 34 | [02_backend_config_utils_middlewares.md](codigo/02_backend_config_utils_middlewares.md) |
| 7 | `backend/src/controllers/admin.controller.ts` | 125 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 8 | `backend/src/controllers/auth.controller.ts` | 47 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 9 | `backend/src/controllers/availability.controller.ts` | 50 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 10 | `backend/src/controllers/booking.controller.ts` | 107 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 11 | `backend/src/controllers/complaint.controller.ts` | 23 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 12 | `backend/src/controllers/document.controller.ts` | 49 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 13 | `backend/src/controllers/instructor.controller.ts` | 91 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 14 | `backend/src/controllers/lesson.controller.ts` | 43 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 15 | `backend/src/controllers/message.controller.ts` | 36 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 16 | `backend/src/controllers/payment.controller.ts` | 61 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 17 | `backend/src/controllers/review.controller.ts` | 52 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 18 | `backend/src/controllers/user.controller.ts` | 23 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 19 | `backend/src/controllers/vehicle.controller.ts` | 47 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 20 | `backend/src/database/init.ts` | 45 | [02_backend_config_utils_middlewares.md](codigo/02_backend_config_utils_middlewares.md) |
| 21 | `backend/src/database/seed.ts` | 770 | [02_backend_config_utils_middlewares.md](codigo/02_backend_config_utils_middlewares.md) |
| 22 | `backend/src/middlewares/auth.middleware.ts` | 92 | [02_backend_config_utils_middlewares.md](codigo/02_backend_config_utils_middlewares.md) |
| 23 | `backend/src/middlewares/csrf.middleware.ts` | 75 | [02_backend_config_utils_middlewares.md](codigo/02_backend_config_utils_middlewares.md) |
| 24 | `backend/src/middlewares/error.middleware.ts` | 65 | [02_backend_config_utils_middlewares.md](codigo/02_backend_config_utils_middlewares.md) |
| 25 | `backend/src/middlewares/upload.middleware.ts` | 42 | [02_backend_config_utils_middlewares.md](codigo/02_backend_config_utils_middlewares.md) |
| 26 | `backend/src/repositories/audit.repository.ts` | 68 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 27 | `backend/src/repositories/availability.repository.ts` | 87 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 28 | `backend/src/repositories/booking.repository.ts` | 210 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 29 | `backend/src/repositories/complaint.repository.ts` | 85 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 30 | `backend/src/repositories/document.repository.ts` | 67 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 31 | `backend/src/repositories/instructor.repository.ts` | 196 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 32 | `backend/src/repositories/lesson.repository.ts` | 110 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 33 | `backend/src/repositories/message.repository.ts` | 28 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 34 | `backend/src/repositories/payment.repository.ts` | 118 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 35 | `backend/src/repositories/review.repository.ts` | 73 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 36 | `backend/src/repositories/user.repository.ts` | 176 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 37 | `backend/src/repositories/vehicle.repository.ts` | 68 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 38 | `backend/src/routes/admin.routes.ts` | 20 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 39 | `backend/src/routes/auth.routes.ts` | 13 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 40 | `backend/src/routes/availability.routes.ts` | 14 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 41 | `backend/src/routes/booking.routes.ts` | 39 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 42 | `backend/src/routes/complaint.routes.ts` | 12 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 43 | `backend/src/routes/document.routes.ts` | 14 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 44 | `backend/src/routes/index.ts` | 48 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 45 | `backend/src/routes/instructor.routes.ts` | 15 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 46 | `backend/src/routes/payment.routes.ts` | 12 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 47 | `backend/src/routes/user.routes.ts` | 11 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 48 | `backend/src/routes/vehicle.routes.ts` | 14 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 49 | `backend/src/server.ts` | 29 | [05_backend_controllers_routes.md](codigo/05_backend_controllers_routes.md) |
| 50 | `backend/src/services/admin.service.ts` | 190 | [04_backend_services.md](codigo/04_backend_services.md) |
| 51 | `backend/src/services/audit.service.ts` | 18 | [04_backend_services.md](codigo/04_backend_services.md) |
| 52 | `backend/src/services/auth.service.ts` | 127 | [04_backend_services.md](codigo/04_backend_services.md) |
| 53 | `backend/src/services/availability.service.ts` | 165 | [04_backend_services.md](codigo/04_backend_services.md) |
| 54 | `backend/src/services/booking.service.ts` | 584 | [04_backend_services.md](codigo/04_backend_services.md) |
| 55 | `backend/src/services/complaint.service.ts` | 61 | [04_backend_services.md](codigo/04_backend_services.md) |
| 56 | `backend/src/services/document.service.ts` | 83 | [04_backend_services.md](codigo/04_backend_services.md) |
| 57 | `backend/src/services/instructor.service.ts` | 189 | [04_backend_services.md](codigo/04_backend_services.md) |
| 58 | `backend/src/services/lesson.service.ts` | 167 | [04_backend_services.md](codigo/04_backend_services.md) |
| 59 | `backend/src/services/message.service.ts` | 69 | [04_backend_services.md](codigo/04_backend_services.md) |
| 60 | `backend/src/services/payment.provider.ts` | 125 | [04_backend_services.md](codigo/04_backend_services.md) |
| 61 | `backend/src/services/payment.service.ts` | 205 | [04_backend_services.md](codigo/04_backend_services.md) |
| 62 | `backend/src/services/review.service.ts` | 69 | [04_backend_services.md](codigo/04_backend_services.md) |
| 63 | `backend/src/services/user.service.ts` | 38 | [04_backend_services.md](codigo/04_backend_services.md) |
| 64 | `backend/src/services/vehicle.service.ts` | 72 | [04_backend_services.md](codigo/04_backend_services.md) |
| 65 | `backend/src/types/express.d.ts` | 12 | [02_backend_config_utils_middlewares.md](codigo/02_backend_config_utils_middlewares.md) |
| 66 | `backend/src/types/index.ts` | 21 | [02_backend_config_utils_middlewares.md](codigo/02_backend_config_utils_middlewares.md) |
| 67 | `backend/src/utils/date.ts` | 49 | [02_backend_config_utils_middlewares.md](codigo/02_backend_config_utils_middlewares.md) |
| 68 | `backend/src/utils/errors.ts` | 23 | [02_backend_config_utils_middlewares.md](codigo/02_backend_config_utils_middlewares.md) |
| 69 | `backend/src/utils/geo.ts` | 20 | [02_backend_config_utils_middlewares.md](codigo/02_backend_config_utils_middlewares.md) |
| 70 | `backend/src/utils/jwt.ts` | 57 | [02_backend_config_utils_middlewares.md](codigo/02_backend_config_utils_middlewares.md) |
| 71 | `backend/src/utils/money.ts` | 33 | [02_backend_config_utils_middlewares.md](codigo/02_backend_config_utils_middlewares.md) |
| 72 | `backend/src/validators/admin.validator.ts` | 30 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 73 | `backend/src/validators/auth.validator.ts` | 49 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 74 | `backend/src/validators/booking.validator.ts` | 57 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 75 | `backend/src/validators/complaint.validator.ts` | 8 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 76 | `backend/src/validators/instructor.validator.ts` | 64 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 77 | `backend/src/validators/message.validator.ts` | 10 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 78 | `backend/src/validators/payment.validator.ts` | 14 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 79 | `backend/src/validators/review.validator.ts` | 7 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 80 | `backend/src/validators/user.validator.ts` | 18 | [03_backend_validators_repositories.md](codigo/03_backend_validators_repositories.md) |
| 81 | `backend/tsconfig.json` | 18 | [09_scripts_e_configuracoes.md](codigo/09_scripts_e_configuracoes.md) |
| 82 | `database/migrations/001_initial_schema.sql` | 362 | [01_banco_de_dados.md](codigo/01_banco_de_dados.md) |
| 83 | `database/schema.sql` | 362 | [01_banco_de_dados.md](codigo/01_banco_de_dados.md) |
| 84 | `database/seed.sql` | 19 | [01_banco_de_dados.md](codigo/01_banco_de_dados.md) |
| 85 | `frontend/index.html` | 14 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 86 | `frontend/package.json` | 25 | [09_scripts_e_configuracoes.md](codigo/09_scripts_e_configuracoes.md) |
| 87 | `frontend/src/App.tsx` | 287 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 88 | `frontend/src/components/AppShell.tsx` | 185 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 89 | `frontend/src/components/BookingChatView.tsx` | 218 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 90 | `frontend/src/components/DemoMap.tsx` | 46 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 91 | `frontend/src/components/Feedback.tsx` | 48 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 92 | `frontend/src/components/Icons.tsx` | 123 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 93 | `frontend/src/components/Modal.tsx` | 92 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 94 | `frontend/src/components/StatusBadge.tsx` | 37 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 95 | `frontend/src/contexts/AuthContext.tsx` | 78 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 96 | `frontend/src/main.tsx` | 12 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 97 | `frontend/src/pages/admin/AdminAuditPage.tsx` | 107 | [08_frontend_paginas_instrutor_admin.md](codigo/08_frontend_paginas_instrutor_admin.md) |
| 98 | `frontend/src/pages/admin/AdminBookingsPage.tsx` | 101 | [08_frontend_paginas_instrutor_admin.md](codigo/08_frontend_paginas_instrutor_admin.md) |
| 99 | `frontend/src/pages/admin/AdminComplaintsPage.tsx` | 184 | [08_frontend_paginas_instrutor_admin.md](codigo/08_frontend_paginas_instrutor_admin.md) |
| 100 | `frontend/src/pages/admin/AdminDashboardPage.tsx` | 218 | [08_frontend_paginas_instrutor_admin.md](codigo/08_frontend_paginas_instrutor_admin.md) |
| 101 | `frontend/src/pages/admin/AdminPaymentsPage.tsx` | 111 | [08_frontend_paginas_instrutor_admin.md](codigo/08_frontend_paginas_instrutor_admin.md) |
| 102 | `frontend/src/pages/admin/AdminUsersPage.tsx` | 103 | [08_frontend_paginas_instrutor_admin.md](codigo/08_frontend_paginas_instrutor_admin.md) |
| 103 | `frontend/src/pages/admin/AdminValidationPage.tsx` | 224 | [08_frontend_paginas_instrutor_admin.md](codigo/08_frontend_paginas_instrutor_admin.md) |
| 104 | `frontend/src/pages/auth/LegalPage.tsx` | 60 | [07_frontend_paginas_auth_candidato.md](codigo/07_frontend_paginas_auth_candidato.md) |
| 105 | `frontend/src/pages/auth/LoginPage.tsx` | 156 | [07_frontend_paginas_auth_candidato.md](codigo/07_frontend_paginas_auth_candidato.md) |
| 106 | `frontend/src/pages/auth/RegisterPage.tsx` | 392 | [07_frontend_paginas_auth_candidato.md](codigo/07_frontend_paginas_auth_candidato.md) |
| 107 | `frontend/src/pages/candidato/BookLessonPage.tsx` | 300 | [07_frontend_paginas_auth_candidato.md](codigo/07_frontend_paginas_auth_candidato.md) |
| 108 | `frontend/src/pages/candidato/CandidateBookingsPage.tsx` | 237 | [07_frontend_paginas_auth_candidato.md](codigo/07_frontend_paginas_auth_candidato.md) |
| 109 | `frontend/src/pages/candidato/CandidateComplaintsPage.tsx` | 176 | [07_frontend_paginas_auth_candidato.md](codigo/07_frontend_paginas_auth_candidato.md) |
| 110 | `frontend/src/pages/candidato/CandidateHomePage.tsx` | 245 | [07_frontend_paginas_auth_candidato.md](codigo/07_frontend_paginas_auth_candidato.md) |
| 111 | `frontend/src/pages/candidato/CandidateMessagesPage.tsx` | 20 | [07_frontend_paginas_auth_candidato.md](codigo/07_frontend_paginas_auth_candidato.md) |
| 112 | `frontend/src/pages/candidato/CandidatePaymentsPage.tsx` | 297 | [07_frontend_paginas_auth_candidato.md](codigo/07_frontend_paginas_auth_candidato.md) |
| 113 | `frontend/src/pages/candidato/CandidateProfilePage.tsx` | 167 | [07_frontend_paginas_auth_candidato.md](codigo/07_frontend_paginas_auth_candidato.md) |
| 114 | `frontend/src/pages/candidato/CandidateProgressPage.tsx` | 182 | [07_frontend_paginas_auth_candidato.md](codigo/07_frontend_paginas_auth_candidato.md) |
| 115 | `frontend/src/pages/candidato/CandidateReviewsPage.tsx` | 185 | [07_frontend_paginas_auth_candidato.md](codigo/07_frontend_paginas_auth_candidato.md) |
| 116 | `frontend/src/pages/candidato/InstructorProfilePage.tsx` | 166 | [07_frontend_paginas_auth_candidato.md](codigo/07_frontend_paginas_auth_candidato.md) |
| 117 | `frontend/src/pages/candidato/SearchInstructorsPage.tsx` | 299 | [07_frontend_paginas_auth_candidato.md](codigo/07_frontend_paginas_auth_candidato.md) |
| 118 | `frontend/src/pages/instrutor/InstructorAvailabilityPage.tsx` | 203 | [08_frontend_paginas_instrutor_admin.md](codigo/08_frontend_paginas_instrutor_admin.md) |
| 119 | `frontend/src/pages/instrutor/InstructorCredentialsPage.tsx` | 244 | [08_frontend_paginas_instrutor_admin.md](codigo/08_frontend_paginas_instrutor_admin.md) |
| 120 | `frontend/src/pages/instrutor/InstructorDashboardPage.tsx` | 316 | [08_frontend_paginas_instrutor_admin.md](codigo/08_frontend_paginas_instrutor_admin.md) |
| 121 | `frontend/src/pages/instrutor/InstructorFinancePage.tsx` | 182 | [08_frontend_paginas_instrutor_admin.md](codigo/08_frontend_paginas_instrutor_admin.md) |
| 122 | `frontend/src/pages/instrutor/InstructorLessonLogPage.tsx` | 306 | [08_frontend_paginas_instrutor_admin.md](codigo/08_frontend_paginas_instrutor_admin.md) |
| 123 | `frontend/src/pages/instrutor/InstructorMessagesPage.tsx` | 20 | [08_frontend_paginas_instrutor_admin.md](codigo/08_frontend_paginas_instrutor_admin.md) |
| 124 | `frontend/src/pages/instrutor/InstructorProfilePage.tsx` | 166 | [08_frontend_paginas_instrutor_admin.md](codigo/08_frontend_paginas_instrutor_admin.md) |
| 125 | `frontend/src/pages/instrutor/InstructorSchedulePage.tsx` | 319 | [08_frontend_paginas_instrutor_admin.md](codigo/08_frontend_paginas_instrutor_admin.md) |
| 126 | `frontend/src/pages/instrutor/InstructorVehiclesPage.tsx` | 235 | [08_frontend_paginas_instrutor_admin.md](codigo/08_frontend_paginas_instrutor_admin.md) |
| 127 | `frontend/src/routes/ProtectedRoute.tsx` | 33 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 128 | `frontend/src/services/admin.service.ts` | 87 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 129 | `frontend/src/services/api.ts` | 84 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 130 | `frontend/src/services/auth.service.ts` | 49 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 131 | `frontend/src/services/booking.service.ts` | 134 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 132 | `frontend/src/services/instructor.service.ts` | 92 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 133 | `frontend/src/styles/global.css` | 869 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 134 | `frontend/src/styles/tokens.css` | 40 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 135 | `frontend/src/types/index.ts` | 273 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 136 | `frontend/src/utils/format.ts` | 78 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 137 | `frontend/src/vite-env.d.ts` | 2 | [06_frontend_base_componentes.md](codigo/06_frontend_base_componentes.md) |
| 138 | `frontend/tsconfig.json` | 21 | [09_scripts_e_configuracoes.md](codigo/09_scripts_e_configuracoes.md) |
| 139 | `frontend/vite.config.ts` | 17 | [09_scripts_e_configuracoes.md](codigo/09_scripts_e_configuracoes.md) |
| 140 | `iniciar.bat` | 94 | [09_scripts_e_configuracoes.md](codigo/09_scripts_e_configuracoes.md) |
| 141 | `package.json` | 22 | [09_scripts_e_configuracoes.md](codigo/09_scripts_e_configuracoes.md) |
| 142 | `scripts/generate-line-report.mjs` | 561 | [09_scripts_e_configuracoes.md](codigo/09_scripts_e_configuracoes.md) |
| 143 | `scripts/test-api.mjs` | 566 | [09_scripts_e_configuracoes.md](codigo/09_scripts_e_configuracoes.md) |
