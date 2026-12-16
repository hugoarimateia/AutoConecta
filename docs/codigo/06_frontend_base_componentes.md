# Capítulo 6 — Front-end: Design System, Serviços HTTP, Contexto e Componentes

> Parte integrante do Relatório de Código Linha a Linha do projeto acadêmico **AutoConecta V1.0 (UEPB)**.
> Retornar ao índice principal: [RELATORIO_CODIGO_LINHA_A_LINHA.md](../RELATORIO_CODIGO_LINHA_A_LINHA.md)

Total de arquivos neste capítulo: **22**

---
## Arquivo: `frontend/index.html`

- **Caminho completo:** `frontend/index.html`
- **Total de linhas:** 14
- **Finalidade:** Módulo auxiliar de componentes, formatação, tipos ou serviços HTTP do front-end.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```html
   1 | <!doctype html>
   2 | <html lang="pt-BR">
   3 |   <head>
   4 |     <meta charset="UTF-8" />
   5 |     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
   6 |     <meta name="theme-color" content="#101113" />
   7 |     <title>AutoConecta — Plataforma de Aulas Práticas de Direção</title>
   8 |   </head>
   9 |   <body>
  10 |     <div id="root"></div>
  11 |     <script type="module" src="/src/main.tsx"></script>
  12 |   </body>
  13 | </html>
  14 | 
```

### Explicação linha por linha

- **Linha 1:** Declara documento HTML5 padrão.
- **Linha 2:** Marcação estrutural HTML: `<html lang="pt-BR">`.
- **Linha 3:** Marcação estrutural HTML: `<head>`.
- **Linha 4:** Configura metadados de codificação UTF-8, viewport responsivo e cor de tema escura.
- **Linha 5:** Configura metadados de codificação UTF-8, viewport responsivo e cor de tema escura.
- **Linha 6:** Configura metadados de codificação UTF-8, viewport responsivo e cor de tema escura.
- **Linha 7:** Define o título exibido na aba do navegador.
- **Linha 8:** Marcação estrutural HTML: `</head>`.
- **Linha 9:** Marcação estrutural HTML: `<body>`.
- **Linha 10:** Contêiner raiz onde o React monta toda a aplicação SPA.
- **Linha 11:** Carrega o ponto de entrada TypeScript/React gerenciado pelo Vite.
- **Linha 12:** Marcação estrutural HTML: `</body>`.
- **Linha 13:** Marcação estrutural HTML: `</html>`.
- **Linha 14:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/App.tsx`

- **Caminho completo:** `frontend/src/App.tsx`
- **Total de linhas:** 287
- **Finalidade:** Declara toda a árvore de rotas públicas e protegidas (Candidato, Instrutor e Admin) com React Router.
- **Dependências:** `react`, `react-router-dom`, `./contexts/AuthContext`, `./routes/ProtectedRoute`, `./pages/auth/LoginPage`, `./pages/auth/RegisterPage`, `./pages/auth/LegalPage`, `./pages/candidato/CandidateHomePage`, `./pages/candidato/SearchInstructorsPage`, `./pages/candidato/InstructorProfilePage`, `./pages/candidato/BookLessonPage`, `./pages/candidato/CandidateBookingsPage`, `./pages/candidato/CandidateProgressPage`, `./pages/candidato/CandidatePaymentsPage`, `./pages/candidato/CandidateReviewsPage`, `./pages/candidato/CandidateMessagesPage`, `./pages/candidato/CandidateProfilePage`, `./pages/candidato/CandidateComplaintsPage`, `./pages/instrutor/InstructorDashboardPage`, `./pages/instrutor/InstructorSchedulePage`, `./pages/instrutor/InstructorAvailabilityPage`, `./pages/instrutor/InstructorLessonLogPage`, `./pages/instrutor/InstructorVehiclesPage`, `./pages/instrutor/InstructorCredentialsPage`, `./pages/instrutor/InstructorFinancePage`, `./pages/instrutor/InstructorMessagesPage`, `./pages/instrutor/InstructorProfilePage`, `./pages/admin/AdminDashboardPage`, `./pages/admin/AdminValidationPage`, `./pages/admin/AdminUsersPage`, `./pages/admin/AdminBookingsPage`, `./pages/admin/AdminPaymentsPage`, `./pages/admin/AdminComplaintsPage`, `./pages/admin/AdminAuditPage`
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Renderizado pelo React/Vite dentro da árvore de componentes da aplicação web.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 40 | `RootRedirect` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 47 | `App` | Não | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React from 'react';
   2 | import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
   3 | import { AuthProvider, getHomePathForRole, useAuth } from './contexts/AuthContext';
   4 | import { ProtectedRoute } from './routes/ProtectedRoute';
   5 | 
   6 | import { LoginPage } from './pages/auth/LoginPage';
   7 | import { RegisterPage } from './pages/auth/RegisterPage';
   8 | import { LegalPage } from './pages/auth/LegalPage';
   9 | 
  10 | import { CandidateHomePage } from './pages/candidato/CandidateHomePage';
  11 | import { SearchInstructorsPage } from './pages/candidato/SearchInstructorsPage';
  12 | import { InstructorProfilePage as PublicInstructorProfilePage } from './pages/candidato/InstructorProfilePage';
  13 | import { BookLessonPage } from './pages/candidato/BookLessonPage';
  14 | import { CandidateBookingsPage } from './pages/candidato/CandidateBookingsPage';
  15 | import { CandidateProgressPage } from './pages/candidato/CandidateProgressPage';
  16 | import { CandidatePaymentsPage } from './pages/candidato/CandidatePaymentsPage';
  17 | import { CandidateReviewsPage } from './pages/candidato/CandidateReviewsPage';
  18 | import { CandidateMessagesPage } from './pages/candidato/CandidateMessagesPage';
  19 | import { CandidateProfilePage } from './pages/candidato/CandidateProfilePage';
  20 | import { CandidateComplaintsPage } from './pages/candidato/CandidateComplaintsPage';
  21 | 
  22 | import { InstructorDashboardPage } from './pages/instrutor/InstructorDashboardPage';
  23 | import { InstructorSchedulePage } from './pages/instrutor/InstructorSchedulePage';
  24 | import { InstructorAvailabilityPage } from './pages/instrutor/InstructorAvailabilityPage';
  25 | import { InstructorLessonLogPage } from './pages/instrutor/InstructorLessonLogPage';
  26 | import { InstructorVehiclesPage } from './pages/instrutor/InstructorVehiclesPage';
  27 | import { InstructorCredentialsPage } from './pages/instrutor/InstructorCredentialsPage';
  28 | import { InstructorFinancePage } from './pages/instrutor/InstructorFinancePage';
  29 | import { InstructorMessagesPage } from './pages/instrutor/InstructorMessagesPage';
  30 | import { InstructorProfilePage } from './pages/instrutor/InstructorProfilePage';
  31 | 
  32 | import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
  33 | import { AdminValidationPage } from './pages/admin/AdminValidationPage';
  34 | import { AdminUsersPage } from './pages/admin/AdminUsersPage';
  35 | import { AdminBookingsPage } from './pages/admin/AdminBookingsPage';
  36 | import { AdminPaymentsPage } from './pages/admin/AdminPaymentsPage';
  37 | import { AdminComplaintsPage } from './pages/admin/AdminComplaintsPage';
  38 | import { AdminAuditPage } from './pages/admin/AdminAuditPage';
  39 | 
  40 | function RootRedirect() {
  41 |   const { user, loading } = useAuth();
  42 |   if (loading) return null;
  43 |   if (!user) return <Navigate to="/login" replace />;
  44 |   return <Navigate to={getHomePathForRole(user.perfil)} replace />;
  45 | }
  46 | 
  47 | export function App() {
  48 |   return (
  49 |     <AuthProvider>
  50 |       <BrowserRouter>
  51 |         <Routes>
  52 |           <Route path="/" element={<RootRedirect />} />
  53 |           <Route path="/login" element={<LoginPage />} />
  54 |           <Route path="/cadastro" element={<RegisterPage />} />
  55 |           <Route path="/termos" element={<LegalPage />} />
  56 | 
  57 |           {/* Módulo Candidato */}
  58 |           <Route
  59 |             path="/candidato"
  60 |             element={
  61 |               <ProtectedRoute allowedRoles={['CANDIDATO']}>
  62 |                 <CandidateHomePage />
  63 |               </ProtectedRoute>
  64 |             }
  65 |           />
  66 |           <Route
  67 |             path="/candidato/buscar"
  68 |             element={
  69 |               <ProtectedRoute allowedRoles={['CANDIDATO']}>
  70 |                 <SearchInstructorsPage />
  71 |               </ProtectedRoute>
  72 |             }
  73 |           />
  74 |           <Route
  75 |             path="/candidato/instrutores/:id"
  76 |             element={
  77 |               <ProtectedRoute allowedRoles={['CANDIDATO']}>
  78 |                 <PublicInstructorProfilePage />
  79 |               </ProtectedRoute>
  80 |             }
  81 |           />
  82 |           <Route
  83 |             path="/candidato/agendar/:id"
  84 |             element={
  85 |               <ProtectedRoute allowedRoles={['CANDIDATO']}>
  86 |                 <BookLessonPage />
  87 |               </ProtectedRoute>
  88 |             }
  89 |           />
  90 |           <Route
  91 |             path="/candidato/aulas"
  92 |             element={
  93 |               <ProtectedRoute allowedRoles={['CANDIDATO']}>
  94 |                 <CandidateBookingsPage />
  95 |               </ProtectedRoute>
  96 |             }
  97 |           />
  98 |           <Route
  99 |             path="/candidato/progresso"
 100 |             element={
 101 |               <ProtectedRoute allowedRoles={['CANDIDATO']}>
 102 |                 <CandidateProgressPage />
 103 |               </ProtectedRoute>
 104 |             }
 105 |           />
 106 |           <Route
 107 |             path="/candidato/pagamentos"
 108 |             element={
 109 |               <ProtectedRoute allowedRoles={['CANDIDATO']}>
 110 |                 <CandidatePaymentsPage />
 111 |               </ProtectedRoute>
 112 |             }
 113 |           />
 114 |           <Route
 115 |             path="/candidato/avaliacoes"
 116 |             element={
 117 |               <ProtectedRoute allowedRoles={['CANDIDATO']}>
 118 |                 <CandidateReviewsPage />
 119 |               </ProtectedRoute>
 120 |             }
 121 |           />
 122 |           <Route
 123 |             path="/candidato/mensagens"
 124 |             element={
 125 |               <ProtectedRoute allowedRoles={['CANDIDATO']}>
 126 |                 <CandidateMessagesPage />
 127 |               </ProtectedRoute>
 128 |             }
 129 |           />
 130 |           <Route
 131 |             path="/candidato/denuncias"
 132 |             element={
 133 |               <ProtectedRoute allowedRoles={['CANDIDATO']}>
 134 |                 <CandidateComplaintsPage />
 135 |               </ProtectedRoute>
 136 |             }
 137 |           />
 138 |           <Route
 139 |             path="/candidato/perfil"
 140 |             element={
 141 |               <ProtectedRoute allowedRoles={['CANDIDATO']}>
 142 |                 <CandidateProfilePage />
 143 |               </ProtectedRoute>
 144 |             }
 145 |           />
 146 | 
 147 |           {/* Módulo Instrutor */}
 148 |           <Route
 149 |             path="/instrutor"
 150 |             element={
 151 |               <ProtectedRoute allowedRoles={['INSTRUTOR']}>
 152 |                 <InstructorDashboardPage />
 153 |               </ProtectedRoute>
 154 |             }
 155 |           />
 156 |           <Route
 157 |             path="/instrutor/agenda"
 158 |             element={
 159 |               <ProtectedRoute allowedRoles={['INSTRUTOR']}>
 160 |                 <InstructorSchedulePage />
 161 |               </ProtectedRoute>
 162 |             }
 163 |           />
 164 |           <Route
 165 |             path="/instrutor/disponibilidade"
 166 |             element={
 167 |               <ProtectedRoute allowedRoles={['INSTRUTOR']}>
 168 |                 <InstructorAvailabilityPage />
 169 |               </ProtectedRoute>
 170 |             }
 171 |           />
 172 |           <Route
 173 |             path="/instrutor/aulas"
 174 |             element={
 175 |               <ProtectedRoute allowedRoles={['INSTRUTOR']}>
 176 |                 <InstructorLessonLogPage />
 177 |               </ProtectedRoute>
 178 |             }
 179 |           />
 180 |           <Route
 181 |             path="/instrutor/veiculos"
 182 |             element={
 183 |               <ProtectedRoute allowedRoles={['INSTRUTOR']}>
 184 |                 <InstructorVehiclesPage />
 185 |               </ProtectedRoute>
 186 |             }
 187 |           />
 188 |           <Route
 189 |             path="/instrutor/credenciais"
 190 |             element={
 191 |               <ProtectedRoute allowedRoles={['INSTRUTOR']}>
 192 |                 <InstructorCredentialsPage />
 193 |               </ProtectedRoute>
 194 |             }
 195 |           />
 196 |           <Route
 197 |             path="/instrutor/financeiro"
 198 |             element={
 199 |               <ProtectedRoute allowedRoles={['INSTRUTOR']}>
 200 |                 <InstructorFinancePage />
 201 |               </ProtectedRoute>
 202 |             }
 203 |           />
 204 |           <Route
 205 |             path="/instrutor/mensagens"
 206 |             element={
 207 |               <ProtectedRoute allowedRoles={['INSTRUTOR']}>
 208 |                 <InstructorMessagesPage />
 209 |               </ProtectedRoute>
 210 |             }
 211 |           />
 212 |           <Route
 213 |             path="/instrutor/perfil"
 214 |             element={
 215 |               <ProtectedRoute allowedRoles={['INSTRUTOR']}>
 216 |                 <InstructorProfilePage />
 217 |               </ProtectedRoute>
 218 |             }
 219 |           />
 220 | 
 221 |           {/* Módulo Administrador */}
 222 |           <Route
 223 |             path="/admin"
 224 |             element={
 225 |               <ProtectedRoute allowedRoles={['ADMIN']}>
 226 |                 <AdminDashboardPage />
 227 |               </ProtectedRoute>
 228 |             }
 229 |           />
 230 |           <Route
 231 |             path="/admin/validacao"
 232 |             element={
 233 |               <ProtectedRoute allowedRoles={['ADMIN']}>
 234 |                 <AdminValidationPage />
 235 |               </ProtectedRoute>
 236 |             }
 237 |           />
 238 |           <Route
 239 |             path="/admin/usuarios"
 240 |             element={
 241 |               <ProtectedRoute allowedRoles={['ADMIN']}>
 242 |                 <AdminUsersPage />
 243 |               </ProtectedRoute>
 244 |             }
 245 |           />
 246 |           <Route
 247 |             path="/admin/agendamentos"
 248 |             element={
 249 |               <ProtectedRoute allowedRoles={['ADMIN']}>
 250 |                 <AdminBookingsPage />
 251 |               </ProtectedRoute>
 252 |             }
 253 |           />
 254 |           <Route
 255 |             path="/admin/pagamentos"
 256 |             element={
 257 |               <ProtectedRoute allowedRoles={['ADMIN']}>
 258 |                 <AdminPaymentsPage />
 259 |               </ProtectedRoute>
 260 |             }
 261 |           />
 262 |           <Route
 263 |             path="/admin/denuncias"
 264 |             element={
 265 |               <ProtectedRoute allowedRoles={['ADMIN']}>
 266 |                 <AdminComplaintsPage />
 267 |               </ProtectedRoute>
 268 |             }
 269 |           />
 270 |           <Route
 271 |             path="/admin/auditoria"
 272 |             element={
 273 |               <ProtectedRoute allowedRoles={['ADMIN']}>
 274 |                 <AdminAuditPage />
 275 |               </ProtectedRoute>
 276 |             }
 277 |           />
 278 | 
 279 |           <Route path="*" element={<RootRedirect />} />
 280 |         </Routes>
 281 |       </BrowserRouter>
 282 |     </AuthProvider>
 283 |   );
 284 | }
 285 | 
 286 | export default App;
 287 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `react-router-dom` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `./contexts/AuthContext` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `./routes/ProtectedRoute` para uso neste arquivo.
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Importa módulos, tipos ou utilitários de `./pages/auth/LoginPage` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `./pages/auth/RegisterPage` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `./pages/auth/LegalPage` para uso neste arquivo.
- **Linha 9:** Linha em branco para separação visual entre blocos.
- **Linha 10:** Importa módulos, tipos ou utilitários de `./pages/candidato/CandidateHomePage` para uso neste arquivo.
- **Linha 11:** Importa módulos, tipos ou utilitários de `./pages/candidato/SearchInstructorsPage` para uso neste arquivo.
- **Linha 12:** Importa módulos, tipos ou utilitários de `./pages/candidato/InstructorProfilePage` para uso neste arquivo.
- **Linha 13:** Importa módulos, tipos ou utilitários de `./pages/candidato/BookLessonPage` para uso neste arquivo.
- **Linha 14:** Importa módulos, tipos ou utilitários de `./pages/candidato/CandidateBookingsPage` para uso neste arquivo.
- **Linha 15:** Importa módulos, tipos ou utilitários de `./pages/candidato/CandidateProgressPage` para uso neste arquivo.
- **Linha 16:** Importa módulos, tipos ou utilitários de `./pages/candidato/CandidatePaymentsPage` para uso neste arquivo.
- **Linha 17:** Importa módulos, tipos ou utilitários de `./pages/candidato/CandidateReviewsPage` para uso neste arquivo.
- **Linha 18:** Importa módulos, tipos ou utilitários de `./pages/candidato/CandidateMessagesPage` para uso neste arquivo.
- **Linha 19:** Importa módulos, tipos ou utilitários de `./pages/candidato/CandidateProfilePage` para uso neste arquivo.
- **Linha 20:** Importa módulos, tipos ou utilitários de `./pages/candidato/CandidateComplaintsPage` para uso neste arquivo.
- **Linha 21:** Linha em branco para separação visual entre blocos.
- **Linha 22:** Importa módulos, tipos ou utilitários de `./pages/instrutor/InstructorDashboardPage` para uso neste arquivo.
- **Linha 23:** Importa módulos, tipos ou utilitários de `./pages/instrutor/InstructorSchedulePage` para uso neste arquivo.
- **Linha 24:** Importa módulos, tipos ou utilitários de `./pages/instrutor/InstructorAvailabilityPage` para uso neste arquivo.
- **Linha 25:** Importa módulos, tipos ou utilitários de `./pages/instrutor/InstructorLessonLogPage` para uso neste arquivo.
- **Linha 26:** Importa módulos, tipos ou utilitários de `./pages/instrutor/InstructorVehiclesPage` para uso neste arquivo.
- **Linha 27:** Importa módulos, tipos ou utilitários de `./pages/instrutor/InstructorCredentialsPage` para uso neste arquivo.
- **Linha 28:** Importa módulos, tipos ou utilitários de `./pages/instrutor/InstructorFinancePage` para uso neste arquivo.
- **Linha 29:** Importa módulos, tipos ou utilitários de `./pages/instrutor/InstructorMessagesPage` para uso neste arquivo.
- **Linha 30:** Importa módulos, tipos ou utilitários de `./pages/instrutor/InstructorProfilePage` para uso neste arquivo.
- **Linha 31:** Linha em branco para separação visual entre blocos.
- **Linha 32:** Importa módulos, tipos ou utilitários de `./pages/admin/AdminDashboardPage` para uso neste arquivo.
- **Linha 33:** Importa módulos, tipos ou utilitários de `./pages/admin/AdminValidationPage` para uso neste arquivo.
- **Linha 34:** Importa módulos, tipos ou utilitários de `./pages/admin/AdminUsersPage` para uso neste arquivo.
- **Linha 35:** Importa módulos, tipos ou utilitários de `./pages/admin/AdminBookingsPage` para uso neste arquivo.
- **Linha 36:** Importa módulos, tipos ou utilitários de `./pages/admin/AdminPaymentsPage` para uso neste arquivo.
- **Linha 37:** Importa módulos, tipos ou utilitários de `./pages/admin/AdminComplaintsPage` para uso neste arquivo.
- **Linha 38:** Importa módulos, tipos ou utilitários de `./pages/admin/AdminAuditPage` para uso neste arquivo.
- **Linha 39:** Linha em branco para separação visual entre blocos.
- **Linha 40:** Declara função ou componente funcional React reutilizável.
- **Linha 41:** Consome o contexto global `AuthContext` para acessar o usuário autenticado e funções de sessão.
- **Linha 42:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 43:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 44:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 45:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 46:** Linha em branco para separação visual entre blocos.
- **Linha 47:** Declara função ou componente funcional React reutilizável.
- **Linha 48:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 49:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AuthProvider>`).
- **Linha 50:** Elemento JSX estruturando a interface semântica e acessível do componente (`<BrowserRouter>`).
- **Linha 51:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Routes>`).
- **Linha 52:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route path="/" element={<RootRedirect />} />`).
- **Linha 53:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route path="/login" element={<LoginPage />} />`).
- **Linha 54:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route path="/cadastro" element={<RegisterPage />} />`).
- **Linha 55:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route path="/termos" element={<LegalPage />} />`).
- **Linha 56:** Linha em branco para separação visual entre blocos.
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{/* Módulo Candidato */}`).
- **Linha 58:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/candidato"`).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 61:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['CANDIDATO']}>`).
- **Linha 62:** Elemento JSX estruturando a interface semântica e acessível do componente (`<CandidateHomePage />`).
- **Linha 63:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 64:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 65:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 66:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/candidato/buscar"`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 69:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['CANDIDATO']}>`).
- **Linha 70:** Elemento JSX estruturando a interface semântica e acessível do componente (`<SearchInstructorsPage />`).
- **Linha 71:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 72:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 73:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 74:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/candidato/instrutores/:id"`).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 77:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['CANDIDATO']}>`).
- **Linha 78:** Elemento JSX estruturando a interface semântica e acessível do componente (`<PublicInstructorProfilePage />`).
- **Linha 79:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 80:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 81:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 82:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/candidato/agendar/:id"`).
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 85:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['CANDIDATO']}>`).
- **Linha 86:** Elemento JSX estruturando a interface semântica e acessível do componente (`<BookLessonPage />`).
- **Linha 87:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 88:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 89:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 90:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/candidato/aulas"`).
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 93:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['CANDIDATO']}>`).
- **Linha 94:** Elemento JSX estruturando a interface semântica e acessível do componente (`<CandidateBookingsPage />`).
- **Linha 95:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 96:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 97:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 98:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/candidato/progresso"`).
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 101:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['CANDIDATO']}>`).
- **Linha 102:** Elemento JSX estruturando a interface semântica e acessível do componente (`<CandidateProgressPage />`).
- **Linha 103:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 104:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 105:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 106:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 107:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/candidato/pagamentos"`).
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 109:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['CANDIDATO']}>`).
- **Linha 110:** Elemento JSX estruturando a interface semântica e acessível do componente (`<CandidatePaymentsPage />`).
- **Linha 111:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 112:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 113:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 114:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/candidato/avaliacoes"`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 117:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['CANDIDATO']}>`).
- **Linha 118:** Elemento JSX estruturando a interface semântica e acessível do componente (`<CandidateReviewsPage />`).
- **Linha 119:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 120:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 121:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 122:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 123:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/candidato/mensagens"`).
- **Linha 124:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 125:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['CANDIDATO']}>`).
- **Linha 126:** Elemento JSX estruturando a interface semântica e acessível do componente (`<CandidateMessagesPage />`).
- **Linha 127:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 128:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 129:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 130:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 131:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/candidato/denuncias"`).
- **Linha 132:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 133:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['CANDIDATO']}>`).
- **Linha 134:** Elemento JSX estruturando a interface semântica e acessível do componente (`<CandidateComplaintsPage />`).
- **Linha 135:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 136:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 137:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 138:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 139:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/candidato/perfil"`).
- **Linha 140:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 141:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['CANDIDATO']}>`).
- **Linha 142:** Elemento JSX estruturando a interface semântica e acessível do componente (`<CandidateProfilePage />`).
- **Linha 143:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 144:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 145:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 146:** Linha em branco para separação visual entre blocos.
- **Linha 147:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{/* Módulo Instrutor */}`).
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 149:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/instrutor"`).
- **Linha 150:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 151:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['INSTRUTOR']}>`).
- **Linha 152:** Elemento JSX estruturando a interface semântica e acessível do componente (`<InstructorDashboardPage />`).
- **Linha 153:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 154:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 155:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 156:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 157:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/instrutor/agenda"`).
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 159:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['INSTRUTOR']}>`).
- **Linha 160:** Elemento JSX estruturando a interface semântica e acessível do componente (`<InstructorSchedulePage />`).
- **Linha 161:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 162:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 163:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 164:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 165:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/instrutor/disponibilidade"`).
- **Linha 166:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 167:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['INSTRUTOR']}>`).
- **Linha 168:** Elemento JSX estruturando a interface semântica e acessível do componente (`<InstructorAvailabilityPage />`).
- **Linha 169:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 170:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 171:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 172:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 173:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/instrutor/aulas"`).
- **Linha 174:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 175:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['INSTRUTOR']}>`).
- **Linha 176:** Elemento JSX estruturando a interface semântica e acessível do componente (`<InstructorLessonLogPage />`).
- **Linha 177:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 178:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 179:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 180:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 181:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/instrutor/veiculos"`).
- **Linha 182:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 183:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['INSTRUTOR']}>`).
- **Linha 184:** Elemento JSX estruturando a interface semântica e acessível do componente (`<InstructorVehiclesPage />`).
- **Linha 185:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 186:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 187:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 188:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 189:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/instrutor/credenciais"`).
- **Linha 190:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 191:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['INSTRUTOR']}>`).
- **Linha 192:** Elemento JSX estruturando a interface semântica e acessível do componente (`<InstructorCredentialsPage />`).
- **Linha 193:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 194:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 195:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 196:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 197:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/instrutor/financeiro"`).
- **Linha 198:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 199:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['INSTRUTOR']}>`).
- **Linha 200:** Elemento JSX estruturando a interface semântica e acessível do componente (`<InstructorFinancePage />`).
- **Linha 201:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 202:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 203:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 204:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 205:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/instrutor/mensagens"`).
- **Linha 206:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 207:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['INSTRUTOR']}>`).
- **Linha 208:** Elemento JSX estruturando a interface semântica e acessível do componente (`<InstructorMessagesPage />`).
- **Linha 209:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 210:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 211:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 212:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 213:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/instrutor/perfil"`).
- **Linha 214:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 215:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['INSTRUTOR']}>`).
- **Linha 216:** Elemento JSX estruturando a interface semântica e acessível do componente (`<InstructorProfilePage />`).
- **Linha 217:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 218:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 219:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 220:** Linha em branco para separação visual entre blocos.
- **Linha 221:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{/* Módulo Administrador */}`).
- **Linha 222:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 223:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/admin"`).
- **Linha 224:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 225:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['ADMIN']}>`).
- **Linha 226:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AdminDashboardPage />`).
- **Linha 227:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 228:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 229:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 230:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 231:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/admin/validacao"`).
- **Linha 232:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 233:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['ADMIN']}>`).
- **Linha 234:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AdminValidationPage />`).
- **Linha 235:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 236:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 237:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 238:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 239:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/admin/usuarios"`).
- **Linha 240:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 241:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['ADMIN']}>`).
- **Linha 242:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AdminUsersPage />`).
- **Linha 243:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 244:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 245:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 246:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 247:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/admin/agendamentos"`).
- **Linha 248:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 249:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['ADMIN']}>`).
- **Linha 250:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AdminBookingsPage />`).
- **Linha 251:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 252:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 253:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 254:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 255:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/admin/pagamentos"`).
- **Linha 256:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 257:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['ADMIN']}>`).
- **Linha 258:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AdminPaymentsPage />`).
- **Linha 259:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 260:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 261:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 262:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 263:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/admin/denuncias"`).
- **Linha 264:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 265:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['ADMIN']}>`).
- **Linha 266:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AdminComplaintsPage />`).
- **Linha 267:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 268:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 269:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 270:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route`).
- **Linha 271:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path="/admin/auditoria"`).
- **Linha 272:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`element={`).
- **Linha 273:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ProtectedRoute allowedRoles={['ADMIN']}>`).
- **Linha 274:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AdminAuditPage />`).
- **Linha 275:** Elemento JSX estruturando a interface semântica e acessível do componente (`</ProtectedRoute>`).
- **Linha 276:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 277:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 278:** Linha em branco para separação visual entre blocos.
- **Linha 279:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Route path="*" element={<RootRedirect />} />`).
- **Linha 280:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Routes>`).
- **Linha 281:** Elemento JSX estruturando a interface semântica e acessível do componente (`</BrowserRouter>`).
- **Linha 282:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AuthProvider>`).
- **Linha 283:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 284:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 285:** Linha em branco para separação visual entre blocos.
- **Linha 286:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 287:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/components/AppShell.tsx`

- **Caminho completo:** `frontend/src/components/AppShell.tsx`
- **Total de linhas:** 185
- **Finalidade:** Layout principal responsivo com logotipo oficial, menu lateral desktop e barra inferior mobile adaptados por perfil.
- **Dependências:** `react`, `react-router-dom`, `../assets/logo-autoconecta.png`, `../contexts/AuthContext`, `../utils/format`, `./Icons`
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Renderizado pelo React/Vite dentro da árvore de componentes da aplicação web.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 96 | `handleLogout` | Sim (`async`) | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React from 'react';
   2 | import { NavLink, useNavigate } from 'react-router-dom';
   3 | import logoAutoConecta from '../assets/logo-autoconecta.png';
   4 | import { useAuth } from '../contexts/AuthContext';
   5 | import { getInitials } from '../utils/format';
   6 | import {
   7 |   AlertIcon,
   8 |   CalendarIcon,
   9 |   CarIcon,
  10 |   ChatIcon,
  11 |   DocumentIcon,
  12 |   HomeIcon,
  13 |   LogoutIcon,
  14 |   SearchIcon,
  15 |   SettingsIcon,
  16 |   ShieldIcon,
  17 |   StarIcon,
  18 |   UsersIcon,
  19 |   WalletIcon,
  20 | } from './Icons';
  21 | 
  22 | interface NavEntry {
  23 |   to: string;
  24 |   label: string;
  25 |   shortLabel?: string;
  26 |   icon: React.ReactNode;
  27 |   end?: boolean;
  28 |   mobilePrimary?: boolean;
  29 | }
  30 | 
  31 | const CANDIDATE_NAV: NavEntry[] = [
  32 |   { to: '/candidato', label: 'Início', icon: <HomeIcon />, end: true, mobilePrimary: true },
  33 |   { to: '/candidato/buscar', label: 'Buscar instrutores', shortLabel: 'Buscar', icon: <SearchIcon />, mobilePrimary: true },
  34 |   { to: '/candidato/aulas', label: 'Minhas aulas', shortLabel: 'Aulas', icon: <CalendarIcon />, mobilePrimary: true },
  35 |   { to: '/candidato/progresso', label: 'Meu progresso', shortLabel: 'Progresso', icon: <DocumentIcon /> },
  36 |   { to: '/candidato/pagamentos', label: 'Pagamentos', icon: <WalletIcon /> },
  37 |   { to: '/candidato/avaliacoes', label: 'Avaliações', icon: <StarIcon /> },
  38 |   { to: '/candidato/mensagens', label: 'Mensagens', shortLabel: 'Chat', icon: <ChatIcon />, mobilePrimary: true },
  39 |   { to: '/candidato/denuncias', label: 'Denúncias', icon: <AlertIcon /> },
  40 |   { to: '/candidato/perfil', label: 'Meu perfil', shortLabel: 'Perfil', icon: <SettingsIcon />, mobilePrimary: true },
  41 | ];
  42 | 
  43 | const INSTRUCTOR_NAV: NavEntry[] = [
  44 |   { to: '/instrutor', label: 'Início', icon: <HomeIcon />, end: true, mobilePrimary: true },
  45 |   { to: '/instrutor/agenda', label: 'Solicitações e agenda', shortLabel: 'Agenda', icon: <CalendarIcon />, mobilePrimary: true },
  46 |   { to: '/instrutor/disponibilidade', label: 'Disponibilidade', shortLabel: 'Horários', icon: <DocumentIcon /> },
  47 |   { to: '/instrutor/aulas', label: 'Registro de aulas', shortLabel: 'Registrar', icon: <StarIcon />, mobilePrimary: true },
  48 |   { to: '/instrutor/veiculos', label: 'Meus veículos', shortLabel: 'Veículos', icon: <CarIcon /> },
  49 |   { to: '/instrutor/credenciais', label: 'Credenciais e docs', shortLabel: 'Credenciais', icon: <ShieldIcon /> },
  50 |   { to: '/instrutor/financeiro', label: 'Financeiro', icon: <WalletIcon />, mobilePrimary: true },
  51 |   { to: '/instrutor/mensagens', label: 'Mensagens', shortLabel: 'Chat', icon: <ChatIcon /> },
  52 |   { to: '/instrutor/perfil', label: 'Configurações', shortLabel: 'Perfil', icon: <SettingsIcon />, mobilePrimary: true },
  53 | ];
  54 | 
  55 | const ADMIN_NAV: NavEntry[] = [
  56 |   { to: '/admin', label: 'Visão geral', shortLabel: 'Início', icon: <HomeIcon />, end: true, mobilePrimary: true },
  57 |   { to: '/admin/validacao', label: 'Validação profissional', shortLabel: 'Validação', icon: <ShieldIcon />, mobilePrimary: true },
  58 |   { to: '/admin/usuarios', label: 'Usuários', icon: <UsersIcon /> },
  59 |   { to: '/admin/agendamentos', label: 'Agendamentos', shortLabel: 'Aulas', icon: <CalendarIcon />, mobilePrimary: true },
  60 |   { to: '/admin/pagamentos', label: 'Pagamentos demo', shortLabel: 'Pagamentos', icon: <WalletIcon /> },
  61 |   { to: '/admin/denuncias', label: 'Denúncias', icon: <AlertIcon />, mobilePrimary: true },
  62 |   { to: '/admin/auditoria', label: 'Auditoria', icon: <DocumentIcon />, mobilePrimary: true },
  63 | ];
  64 | 
  65 | export function AppShell({
  66 |   sectionTitle,
  67 |   children,
  68 | }: {
  69 |   sectionTitle: string;
  70 |   children: React.ReactNode;
  71 | }) {
  72 |   const { user, logout } = useAuth();
  73 |   const navigate = useNavigate();
  74 | 
  75 |   const navItems =
  76 |     user?.perfil === 'ADMIN'
  77 |       ? ADMIN_NAV
  78 |       : user?.perfil === 'INSTRUTOR'
  79 |       ? INSTRUCTOR_NAV
  80 |       : CANDIDATE_NAV;
  81 | 
  82 |   const areaLabel =
  83 |     user?.perfil === 'ADMIN'
  84 |       ? 'Área do administrador'
  85 |       : user?.perfil === 'INSTRUTOR'
  86 |       ? 'Área do instrutor'
  87 |       : 'Área do candidato';
  88 | 
  89 |   const rolePathLabel =
  90 |     user?.perfil === 'ADMIN'
  91 |       ? 'administrador'
  92 |       : user?.perfil === 'INSTRUTOR'
  93 |       ? 'instrutor'
  94 |       : 'candidato';
  95 | 
  96 |   async function handleLogout() {
  97 |     await logout();
  98 |     navigate('/login', { replace: true });
  99 |   }
 100 | 
 101 |   return (
 102 |     <>
 103 |       {/* Cabeçalho mobile */}
 104 |       <header className="mobile-header">
 105 |         <img className="brand-img" src={logoAutoConecta} alt="AutoConecta" />
 106 |         <div className="row" style={{ gap: 8 }}>
 107 |           <span className="chip gray">Acadêmico</span>
 108 |           <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
 109 |             Sair
 110 |           </button>
 111 |         </div>
 112 |       </header>
 113 | 
 114 |       <div className="shell">
 115 |         <aside className="side" aria-label="Menu principal">
 116 |           <img className="brand-img" src={logoAutoConecta} alt="AutoConecta" />
 117 |           <div className="eyebrow">{areaLabel}</div>
 118 |           <nav className="nav">
 119 |             {navItems.map((item) => (
 120 |               <NavLink
 121 |                 key={item.to}
 122 |                 to={item.to}
 123 |                 end={item.end}
 124 |                 className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
 125 |               >
 126 |                 {item.icon}
 127 |                 <span>{item.label}</span>
 128 |               </NavLink>
 129 |             ))}
 130 |           </nav>
 131 |           <div className="spacer" />
 132 |           <div className="nav">
 133 |             <button type="button" className="nav-item" onClick={handleLogout}>
 134 |               <LogoutIcon />
 135 |               <span>Sair</span>
 136 |             </button>
 137 |           </div>
 138 |         </aside>
 139 | 
 140 |         <main className="main-area">
 141 |           <header className="topbar">
 142 |             <div className="eyebrow">
 143 |               AutoConecta / {rolePathLabel} / {sectionTitle}
 144 |             </div>
 145 |             <div className="row">
 146 |               <span className="chip gray">Ambiente acadêmico • UEPB</span>
 147 |               <span className="muted" style={{ fontSize: 12.5 }}>
 148 |                 {user?.nome}
 149 |               </span>
 150 |               <span className="avatar" title={user?.nome}>
 151 |                 {getInitials(user?.nome)}
 152 |               </span>
 153 |             </div>
 154 |           </header>
 155 | 
 156 |           {children}
 157 | 
 158 |           <footer className="foot">
 159 |             AutoConecta V1.0 • Projeto Acadêmico UEPB • Pagamentos e registros internos com caráter
 160 |             demonstrativo (RN04 e RN07).
 161 |           </footer>
 162 |         </main>
 163 |       </div>
 164 | 
 165 |       {/* Navegação inferior mobile */}
 166 |       <nav className="mobile-bottom-nav" aria-label="Navegação rápida">
 167 |         {navItems
 168 |           .filter((n) => n.mobilePrimary)
 169 |           .slice(0, 5)
 170 |           .map((item) => (
 171 |             <NavLink
 172 |               key={item.to}
 173 |               to={item.to}
 174 |               end={item.end}
 175 |               className={({ isActive }) => `mobile-bottom-link${isActive ? ' active' : ''}`}
 176 |             >
 177 |               {item.icon}
 178 |               <span>{item.shortLabel || item.label}</span>
 179 |             </NavLink>
 180 |           ))}
 181 |       </nav>
 182 |     </>
 183 |   );
 184 | }
 185 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `react-router-dom` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../assets/logo-autoconecta.png` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../contexts/AuthContext` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../utils/format` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `módulo local` para uso neste arquivo.
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`AlertIcon,`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`CalendarIcon,`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`CarIcon,`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ChatIcon,`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`DocumentIcon,`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`HomeIcon,`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LogoutIcon,`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SearchIcon,`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SettingsIcon,`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ShieldIcon,`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`StarIcon,`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`UsersIcon,`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WalletIcon,`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} from './Icons';`).
- **Linha 21:** Linha em branco para separação visual entre blocos.
- **Linha 22:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`to: string;`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`label: string;`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`shortLabel?: string;`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`icon: React.ReactNode;`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`end?: boolean;`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`mobilePrimary?: boolean;`).
- **Linha 29:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const CANDIDATE_NAV: NavEntry[] = [`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/candidato', label: 'Início', icon: <HomeIcon />, end: true, mobilePrimar`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/candidato/buscar', label: 'Buscar instrutores', shortLabel: 'Buscar', ic`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/candidato/aulas', label: 'Minhas aulas', shortLabel: 'Aulas', icon: <Cal`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/candidato/progresso', label: 'Meu progresso', shortLabel: 'Progresso', i`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/candidato/pagamentos', label: 'Pagamentos', icon: <WalletIcon /> },`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/candidato/avaliacoes', label: 'Avaliações', icon: <StarIcon /> },`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/candidato/mensagens', label: 'Mensagens', shortLabel: 'Chat', icon: <Cha`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/candidato/denuncias', label: 'Denúncias', icon: <AlertIcon /> },`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/candidato/perfil', label: 'Meu perfil', shortLabel: 'Perfil', icon: <Set`).
- **Linha 41:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 42:** Linha em branco para separação visual entre blocos.
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const INSTRUCTOR_NAV: NavEntry[] = [`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/instrutor', label: 'Início', icon: <HomeIcon />, end: true, mobilePrimar`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/instrutor/agenda', label: 'Solicitações e agenda', shortLabel: 'Agenda',`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/instrutor/disponibilidade', label: 'Disponibilidade', shortLabel: 'Horár`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/instrutor/aulas', label: 'Registro de aulas', shortLabel: 'Registrar', i`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/instrutor/veiculos', label: 'Meus veículos', shortLabel: 'Veículos', ico`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/instrutor/credenciais', label: 'Credenciais e docs', shortLabel: 'Creden`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/instrutor/financeiro', label: 'Financeiro', icon: <WalletIcon />, mobile`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/instrutor/mensagens', label: 'Mensagens', shortLabel: 'Chat', icon: <Cha`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/instrutor/perfil', label: 'Configurações', shortLabel: 'Perfil', icon: <`).
- **Linha 53:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 54:** Linha em branco para separação visual entre blocos.
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const ADMIN_NAV: NavEntry[] = [`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/admin', label: 'Visão geral', shortLabel: 'Início', icon: <HomeIcon />, `).
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/admin/validacao', label: 'Validação profissional', shortLabel: 'Validaçã`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/admin/usuarios', label: 'Usuários', icon: <UsersIcon /> },`).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/admin/agendamentos', label: 'Agendamentos', shortLabel: 'Aulas', icon: <`).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/admin/pagamentos', label: 'Pagamentos demo', shortLabel: 'Pagamentos', i`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/admin/denuncias', label: 'Denúncias', icon: <AlertIcon />, mobilePrimary`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ to: '/admin/auditoria', label: 'Auditoria', icon: <DocumentIcon />, mobilePrim`).
- **Linha 63:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 64:** Linha em branco para separação visual entre blocos.
- **Linha 65:** Declara função ou componente funcional React reutilizável.
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`sectionTitle,`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`children,`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}: {`).
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`sectionTitle: string;`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`children: React.ReactNode;`).
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}) {`).
- **Linha 72:** Consome o contexto global `AuthContext` para acessar o usuário autenticado e funções de sessão.
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const navigate = useNavigate();`).
- **Linha 74:** Linha em branco para separação visual entre blocos.
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const navItems =`).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`user?.perfil === 'ADMIN'`).
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? ADMIN_NAV`).
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: user?.perfil === 'INSTRUTOR'`).
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? INSTRUCTOR_NAV`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: CANDIDATE_NAV;`).
- **Linha 81:** Linha em branco para separação visual entre blocos.
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const areaLabel =`).
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`user?.perfil === 'ADMIN'`).
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? 'Área do administrador'`).
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: user?.perfil === 'INSTRUTOR'`).
- **Linha 86:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? 'Área do instrutor'`).
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: 'Área do candidato';`).
- **Linha 88:** Linha em branco para separação visual entre blocos.
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const rolePathLabel =`).
- **Linha 90:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`user?.perfil === 'ADMIN'`).
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? 'administrador'`).
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: user?.perfil === 'INSTRUTOR'`).
- **Linha 93:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? 'instrutor'`).
- **Linha 94:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: 'candidato';`).
- **Linha 95:** Linha em branco para separação visual entre blocos.
- **Linha 96:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 97:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`navigate('/login', { replace: true });`).
- **Linha 99:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 100:** Linha em branco para separação visual entre blocos.
- **Linha 101:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 102:** Elemento JSX estruturando a interface semântica e acessível do componente (`<>`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{/* Cabeçalho mobile */}`).
- **Linha 104:** Elemento JSX estruturando a interface semântica e acessível do componente (`<header className="mobile-header">`).
- **Linha 105:** Elemento JSX estruturando a interface semântica e acessível do componente (`<img className="brand-img" src={logoAutoConecta} alt="AutoConecta" />`).
- **Linha 106:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" style={{ gap: 8 }}>`).
- **Linha 107:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip gray">Acadêmico</span>`).
- **Linha 108:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="button" className="btn btn-outline btn-sm" onClick={handleLog`).
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Sair`).
- **Linha 110:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 111:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 112:** Elemento JSX estruturando a interface semântica e acessível do componente (`</header>`).
- **Linha 113:** Linha em branco para separação visual entre blocos.
- **Linha 114:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="shell">`).
- **Linha 115:** Elemento JSX estruturando a interface semântica e acessível do componente (`<aside className="side" aria-label="Menu principal">`).
- **Linha 116:** Elemento JSX estruturando a interface semântica e acessível do componente (`<img className="brand-img" src={logoAutoConecta} alt="AutoConecta" />`).
- **Linha 117:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="eyebrow">{areaLabel}</div>`).
- **Linha 118:** Elemento JSX estruturando a interface semântica e acessível do componente (`<nav className="nav">`).
- **Linha 119:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{navItems.map((item) => (`).
- **Linha 120:** Elemento JSX estruturando a interface semântica e acessível do componente (`<NavLink`).
- **Linha 121:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`key={item.to}`).
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`to={item.to}`).
- **Linha 123:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`end={item.end}`).
- **Linha 124:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}`).
- **Linha 125:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 126:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{item.icon}`).
- **Linha 127:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span>{item.label}</span>`).
- **Linha 128:** Elemento JSX estruturando a interface semântica e acessível do componente (`</NavLink>`).
- **Linha 129:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 130:** Elemento JSX estruturando a interface semântica e acessível do componente (`</nav>`).
- **Linha 131:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="spacer" />`).
- **Linha 132:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="nav">`).
- **Linha 133:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="button" className="nav-item" onClick={handleLogout}>`).
- **Linha 134:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LogoutIcon />`).
- **Linha 135:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span>Sair</span>`).
- **Linha 136:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 137:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 138:** Elemento JSX estruturando a interface semântica e acessível do componente (`</aside>`).
- **Linha 139:** Linha em branco para separação visual entre blocos.
- **Linha 140:** Elemento JSX estruturando a interface semântica e acessível do componente (`<main className="main-area">`).
- **Linha 141:** Elemento JSX estruturando a interface semântica e acessível do componente (`<header className="topbar">`).
- **Linha 142:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="eyebrow">`).
- **Linha 143:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`AutoConecta / {rolePathLabel} / {sectionTitle}`).
- **Linha 144:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 145:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 146:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip gray">Ambiente acadêmico • UEPB</span>`).
- **Linha 147:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="muted" style={{ fontSize: 12.5 }}>`).
- **Linha 148:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{user?.nome}`).
- **Linha 149:** Elemento JSX estruturando a interface semântica e acessível do componente (`</span>`).
- **Linha 150:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="avatar" title={user?.nome}>`).
- **Linha 151:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{getInitials(user?.nome)}`).
- **Linha 152:** Elemento JSX estruturando a interface semântica e acessível do componente (`</span>`).
- **Linha 153:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 154:** Elemento JSX estruturando a interface semântica e acessível do componente (`</header>`).
- **Linha 155:** Linha em branco para separação visual entre blocos.
- **Linha 156:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{children}`).
- **Linha 157:** Linha em branco para separação visual entre blocos.
- **Linha 158:** Elemento JSX estruturando a interface semântica e acessível do componente (`<footer className="foot">`).
- **Linha 159:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`AutoConecta V1.0 • Projeto Acadêmico UEPB • Pagamentos e registros internos com `).
- **Linha 160:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`demonstrativo (RN04 e RN07).`).
- **Linha 161:** Elemento JSX estruturando a interface semântica e acessível do componente (`</footer>`).
- **Linha 162:** Elemento JSX estruturando a interface semântica e acessível do componente (`</main>`).
- **Linha 163:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 164:** Linha em branco para separação visual entre blocos.
- **Linha 165:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{/* Navegação inferior mobile */}`).
- **Linha 166:** Elemento JSX estruturando a interface semântica e acessível do componente (`<nav className="mobile-bottom-nav" aria-label="Navegação rápida">`).
- **Linha 167:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{navItems`).
- **Linha 168:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.filter((n) => n.mobilePrimary)`).
- **Linha 169:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.slice(0, 5)`).
- **Linha 170:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.map((item) => (`).
- **Linha 171:** Elemento JSX estruturando a interface semântica e acessível do componente (`<NavLink`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`key={item.to}`).
- **Linha 173:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`to={item.to}`).
- **Linha 174:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`end={item.end}`).
- **Linha 175:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className={({ isActive }) => `mobile-bottom-link${isActive ? ' active' : ''}`}`).
- **Linha 176:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 177:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{item.icon}`).
- **Linha 178:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span>{item.shortLabel || item.label}</span>`).
- **Linha 179:** Elemento JSX estruturando a interface semântica e acessível do componente (`</NavLink>`).
- **Linha 180:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 181:** Elemento JSX estruturando a interface semântica e acessível do componente (`</nav>`).
- **Linha 182:** Elemento JSX estruturando a interface semântica e acessível do componente (`</>`).
- **Linha 183:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 184:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 185:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/components/BookingChatView.tsx`

- **Caminho completo:** `frontend/src/components/BookingChatView.tsx`
- **Total de linhas:** 218
- **Finalidade:** Interface reutilizável de chat autorizado (US15) com atualização periódica a cada 5 segundos.
- **Dependências:** `react`, `react-router-dom`, `../services/booking.service`, `../types`, `../contexts/AuthContext`, `../services/api`, `../utils/format`, `./Feedback`, `./StatusBadge`
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Renderizado pelo React/Vite dentro da árvore de componentes da aplicação web.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 11 | `BookingChatView` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 71 | `handleSend` | Sim (`async`) | `e: React.FormEvent` | `inferido pelo TypeScript` |
| 87 | `handleSelect` | Não | `id: number` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useCallback, useEffect, useState } from 'react';
   2 | import { useSearchParams } from 'react-router-dom';
   3 | import { bookingService } from '../services/booking.service';
   4 | import { Booking, MessageItem } from '../types';
   5 | import { useAuth } from '../contexts/AuthContext';
   6 | import { ApiError } from '../services/api';
   7 | import { formatDateTime } from '../utils/format';
   8 | import { EmptyState, ErrorBanner, LoadingState } from './Feedback';
   9 | import { StatusBadge } from './StatusBadge';
  10 | 
  11 | export function BookingChatView() {
  12 |   const { user } = useAuth();
  13 |   const [searchParams, setSearchParams] = useSearchParams();
  14 |   const initialId = Number(searchParams.get('agendamento') || 0);
  15 | 
  16 |   const [bookings, setBookings] = useState<Booking[]>([]);
  17 |   const [selectedId, setSelectedId] = useState<number>(initialId);
  18 |   const [messages, setMessages] = useState<MessageItem[]>([]);
  19 |   const [text, setText] = useState('');
  20 |   const [loadingList, setLoadingList] = useState(true);
  21 |   const [loadingMsgs, setLoadingMsgs] = useState(false);
  22 |   const [sending, setSending] = useState(false);
  23 |   const [error, setError] = useState<string | null>(null);
  24 | 
  25 |   const loadAuthorizedBookings = useCallback(async () => {
  26 |     try {
  27 |       const res = await bookingService.list();
  28 |       const authorized = res.agendamentos.filter(
  29 |         (b) => b.status === 'CONFIRMADO' || b.status === 'CONCLUIDO'
  30 |       );
  31 |       setBookings(authorized);
  32 |       if (authorized.length > 0) {
  33 |         const found = authorized.find((b) => b.id === initialId);
  34 |         const chosen = found ? found.id : authorized[0].id;
  35 |         setSelectedId((prev) => (prev && authorized.some((b) => b.id === prev) ? prev : chosen));
  36 |       }
  37 |     } catch (err) {
  38 |       setError(err instanceof ApiError ? err.message : 'Erro ao carregar conversas autorizadas.');
  39 |     } finally {
  40 |       setLoadingList(false);
  41 |     }
  42 |   }, [initialId]);
  43 | 
  44 |   useEffect(() => {
  45 |     loadAuthorizedBookings();
  46 |   }, [loadAuthorizedBookings]);
  47 | 
  48 |   const loadMessages = useCallback(async (bookingId: number, silent = false) => {
  49 |     if (!bookingId) return;
  50 |     if (!silent) setLoadingMsgs(true);
  51 |     try {
  52 |       const res = await bookingService.listMessages(bookingId);
  53 |       setMessages(res.mensagens);
  54 |       setError(null);
  55 |     } catch (err) {
  56 |       if (!silent) {
  57 |         setError(err instanceof ApiError ? err.message : 'Erro ao carregar mensagens.');
  58 |       }
  59 |     } finally {
  60 |       if (!silent) setLoadingMsgs(false);
  61 |     }
  62 |   }, []);
  63 | 
  64 |   useEffect(() => {
  65 |     if (!selectedId) return;
  66 |     loadMessages(selectedId, false);
  67 |     const timer = window.setInterval(() => loadMessages(selectedId, true), 5000);
  68 |     return () => window.clearInterval(timer);
  69 |   }, [selectedId, loadMessages]);
  70 | 
  71 |   async function handleSend(e: React.FormEvent) {
  72 |     e.preventDefault();
  73 |     if (!selectedId || !text.trim()) return;
  74 |     setSending(true);
  75 |     setError(null);
  76 |     try {
  77 |       await bookingService.sendMessage(selectedId, text.trim());
  78 |       setText('');
  79 |       await loadMessages(selectedId, true);
  80 |     } catch (err) {
  81 |       setError(err instanceof ApiError ? err.message : 'Erro ao enviar mensagem.');
  82 |     } finally {
  83 |       setSending(false);
  84 |     }
  85 |   }
  86 | 
  87 |   function handleSelect(id: number) {
  88 |     setSelectedId(id);
  89 |     setSearchParams({ agendamento: String(id) });
  90 |   }
  91 | 
  92 |   const activeBooking = bookings.find((b) => b.id === selectedId) || null;
  93 | 
  94 |   if (loadingList) return <LoadingState message="Carregando conversas autorizadas..." />;
  95 | 
  96 |   if (bookings.length === 0) {
  97 |     return (
  98 |       <EmptyState
  99 |         title="Nenhuma conversa disponível"
 100 |         description="O chat é liberado automaticamente quando um agendamento é confirmado ou concluído (US15)."
 101 |       />
 102 |     );
 103 |   }
 104 | 
 105 |   return (
 106 |     <div className="stack">
 107 |       <div className="note">
 108 |         US15 / RN05: Comunicação privada vinculada a agendamentos confirmados ou concluídos. O
 109 |         histórico permanece consultável após a conclusão, com atualização automática a cada 5s.
 110 |       </div>
 111 | 
 112 |       <ErrorBanner message={error} />
 113 | 
 114 |       <div className="grid" style={{ gridTemplateColumns: 'minmax(240px, 320px) minmax(0, 1fr)' }}>
 115 |         <div className="panel stack-sm">
 116 |           <h3>Conversas autorizadas</h3>
 117 |           {bookings.map((b) => {
 118 |             const otherName = user?.perfil === 'CANDIDATO' ? b.instrutor_nome : b.candidato_nome;
 119 |             const active = b.id === selectedId;
 120 |             return (
 121 |               <button
 122 |                 key={b.id}
 123 |                 type="button"
 124 |                 className="panel-compact"
 125 |                 onClick={() => handleSelect(b.id)}
 126 |                 style={{
 127 |                   textAlign: 'left',
 128 |                   cursor: 'pointer',
 129 |                   borderColor: active ? 'var(--accent)' : undefined,
 130 |                   background: active ? '#25231b' : undefined,
 131 |                   color: 'inherit',
 132 |                 }}
 133 |               >
 134 |                 <div className="row between" style={{ gap: 6 }}>
 135 |                   <strong>{otherName}</strong>
 136 |                   <StatusBadge status={b.status} />
 137 |                 </div>
 138 |                 <small>
 139 |                   Aula #{b.id} • {formatDateTime(b.data_hora)}
 140 |                 </small>
 141 |               </button>
 142 |             );
 143 |           })}
 144 |         </div>
 145 | 
 146 |         <div className="panel stack">
 147 |           {activeBooking && (
 148 |             <div className="row between">
 149 |               <div>
 150 |                 <h2>
 151 |                   {user?.perfil === 'CANDIDATO'
 152 |                     ? activeBooking.instrutor_nome
 153 |                     : activeBooking.candidato_nome}
 154 |                 </h2>
 155 |                 <small>
 156 |                   Aula #{activeBooking.id} • {formatDateTime(activeBooking.data_hora)} •{' '}
 157 |                   {activeBooking.ponto_encontro}
 158 |                 </small>
 159 |               </div>
 160 |               <StatusBadge status={activeBooking.status} />
 161 |             </div>
 162 |           )}
 163 | 
 164 |           {loadingMsgs ? (
 165 |             <LoadingState message="Carregando histórico da conversa..." />
 166 |           ) : (
 167 |             <div className="chat-box" aria-live="polite">
 168 |               {messages.length === 0 ? (
 169 |                 <p className="muted" style={{ textAlign: 'center', marginBlock: 24 }}>
 170 |                   Nenhuma mensagem enviada nesta aula ainda. Inicie a conversa abaixo.
 171 |                 </p>
 172 |               ) : (
 173 |                 messages.map((m) => {
 174 |                   const isMe = m.remetente_id === user?.id;
 175 |                   return (
 176 |                     <div key={m.id} className={`msg-bubble${isMe ? ' me' : ''}`}>
 177 |                       <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 3 }}>
 178 |                         {isMe ? 'Você' : m.remetente_nome}
 179 |                       </div>
 180 |                       <div>{m.conteudo}</div>
 181 |                       <small style={{ display: 'block', marginTop: 4, fontSize: 10.5 }}>
 182 |                         {formatDateTime(m.data_envio)}
 183 |                       </small>
 184 |                     </div>
 185 |                   );
 186 |                 })
 187 |               )}
 188 |             </div>
 189 |           )}
 190 | 
 191 |           <form onSubmit={handleSend} className="row-nowrap">
 192 |             <label htmlFor="chat-input" className="visually-hidden">
 193 |               Mensagem
 194 |             </label>
 195 |             <input
 196 |               id="chat-input"
 197 |               type="text"
 198 |               placeholder="Escreva uma mensagem para combinar detalhes da aula..."
 199 |               value={text}
 200 |               onChange={(e) => setText(e.target.value)}
 201 |               onKeyDown={(e) => {
 202 |                 if (e.key === 'Enter' && e.nativeEvent.isComposing) {
 203 |                   e.preventDefault();
 204 |                 }
 205 |               }}
 206 |               maxLength={1500}
 207 |               required
 208 |             />
 209 |             <button type="submit" className="btn" disabled={sending || !text.trim()}>
 210 |               {sending ? 'Enviando...' : 'Enviar'}
 211 |             </button>
 212 |           </form>
 213 |         </div>
 214 |       </div>
 215 |     </div>
 216 |   );
 217 | }
 218 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `react-router-dom` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../services/booking.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../contexts/AuthContext` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../services/api` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../utils/format` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `./Feedback` para uso neste arquivo.
- **Linha 9:** Importa módulos, tipos ou utilitários de `./StatusBadge` para uso neste arquivo.
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Declara função ou componente funcional React reutilizável.
- **Linha 12:** Consome o contexto global `AuthContext` para acessar o usuário autenticado e funções de sessão.
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const [searchParams, setSearchParams] = useSearchParams();`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const initialId = Number(searchParams.get('agendamento') || 0);`).
- **Linha 15:** Linha em branco para separação visual entre blocos.
- **Linha 16:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 17:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 18:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 19:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 20:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 21:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 22:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 23:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 24:** Linha em branco para separação visual entre blocos.
- **Linha 25:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 26:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 27:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const authorized = res.agendamentos.filter(`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(b) => b.status === 'CONFIRMADO' || b.status === 'CONCLUIDO'`).
- **Linha 30:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBookings(authorized);`).
- **Linha 32:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const found = authorized.find((b) => b.id === initialId);`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const chosen = found ? found.id : authorized[0].id;`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSelectedId((prev) => (prev && authorized.some((b) => b.id === prev) ? prev : `).
- **Linha 36:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 37:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao carregar conversas aut`).
- **Linha 39:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoadingList(false);`).
- **Linha 41:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [initialId]);`).
- **Linha 43:** Linha em branco para separação visual entre blocos.
- **Linha 44:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`loadAuthorizedBookings();`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [loadAuthorizedBookings]);`).
- **Linha 47:** Linha em branco para separação visual entre blocos.
- **Linha 48:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 49:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 50:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 51:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 52:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setMessages(res.mensagens);`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 55:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 56:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao carregar mensagens.');`).
- **Linha 58:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 59:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 60:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 61:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, []);`).
- **Linha 63:** Linha em branco para separação visual entre blocos.
- **Linha 64:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 65:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`loadMessages(selectedId, false);`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const timer = window.setInterval(() => loadMessages(selectedId, true), 5000);`).
- **Linha 68:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [selectedId, loadMessages]);`).
- **Linha 70:** Linha em branco para separação visual entre blocos.
- **Linha 71:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 73:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSending(true);`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 76:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 77:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setText('');`).
- **Linha 79:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 80:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao enviar mensagem.');`).
- **Linha 82:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSending(false);`).
- **Linha 84:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 85:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 86:** Linha em branco para separação visual entre blocos.
- **Linha 87:** Declara função ou componente funcional React reutilizável.
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSelectedId(id);`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSearchParams({ agendamento: String(id) });`).
- **Linha 90:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 91:** Linha em branco para separação visual entre blocos.
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const activeBooking = bookings.find((b) => b.id === selectedId) || null;`).
- **Linha 93:** Linha em branco para separação visual entre blocos.
- **Linha 94:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 95:** Linha em branco para separação visual entre blocos.
- **Linha 96:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 97:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 98:** Elemento JSX estruturando a interface semântica e acessível do componente (`<EmptyState`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title="Nenhuma conversa disponível"`).
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`description="O chat é liberado automaticamente quando um agendamento é confirmad`).
- **Linha 101:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 102:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 103:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 104:** Linha em branco para separação visual entre blocos.
- **Linha 105:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 106:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 107:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="note">`).
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`US15 / RN05: Comunicação privada vinculada a agendamentos confirmados ou concluí`).
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`histórico permanece consultável após a conclusão, com atualização automática a c`).
- **Linha 110:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 111:** Linha em branco para separação visual entre blocos.
- **Linha 112:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 113:** Linha em branco para separação visual entre blocos.
- **Linha 114:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid" style={{ gridTemplateColumns: 'minmax(240px, 320px) m`).
- **Linha 115:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack-sm">`).
- **Linha 116:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h3>Conversas autorizadas</h3>`).
- **Linha 117:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{bookings.map((b) => {`).
- **Linha 118:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const otherName = user?.perfil === 'CANDIDATO' ? b.instrutor_nome : b.candidato_`).
- **Linha 119:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const active = b.id === selectedId;`).
- **Linha 120:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 121:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`key={b.id}`).
- **Linha 123:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 124:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="panel-compact"`).
- **Linha 125:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => handleSelect(b.id)}`).
- **Linha 126:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`style={{`).
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`textAlign: 'left',`).
- **Linha 128:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cursor: 'pointer',`).
- **Linha 129:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`borderColor: active ? 'var(--accent)' : undefined,`).
- **Linha 130:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`background: active ? '#25231b' : undefined,`).
- **Linha 131:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`color: 'inherit',`).
- **Linha 132:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}}`).
- **Linha 133:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 134:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between" style={{ gap: 6 }}>`).
- **Linha 135:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{otherName}</strong>`).
- **Linha 136:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge status={b.status} />`).
- **Linha 137:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 138:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 139:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Aula #{b.id} • {formatDateTime(b.data_hora)}`).
- **Linha 140:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 141:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 142:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 143:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`})}`).
- **Linha 144:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 145:** Linha em branco para separação visual entre blocos.
- **Linha 146:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack">`).
- **Linha 147:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{activeBooking && (`).
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 149:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 150:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>`).
- **Linha 151:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{user?.perfil === 'CANDIDATO'`).
- **Linha 152:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? activeBooking.instrutor_nome`).
- **Linha 153:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: activeBooking.candidato_nome}`).
- **Linha 154:** Elemento JSX estruturando a interface semântica e acessível do componente (`</h2>`).
- **Linha 155:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 156:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Aula #{activeBooking.id} • {formatDateTime(activeBooking.data_hora)} •{' '}`).
- **Linha 157:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{activeBooking.ponto_encontro}`).
- **Linha 158:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 159:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 160:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge status={activeBooking.status} />`).
- **Linha 161:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 162:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 163:** Linha em branco para separação visual entre blocos.
- **Linha 164:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loadingMsgs ? (`).
- **Linha 165:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando histórico da conversa..." />`).
- **Linha 166:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 167:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="chat-box" aria-live="polite">`).
- **Linha 168:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{messages.length === 0 ? (`).
- **Linha 169:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ textAlign: 'center', marginBlock: 24 }}>`).
- **Linha 170:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Nenhuma mensagem enviada nesta aula ainda. Inicie a conversa abaixo.`).
- **Linha 171:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 173:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`messages.map((m) => {`).
- **Linha 174:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const isMe = m.remetente_id === user?.id;`).
- **Linha 175:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 176:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div key={m.id} className={`msg-bubble${isMe ? ' me' : ''}`}>`).
- **Linha 177:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div style={{ fontSize: 11, fontWeight: 700, marginBottom: 3 }}>`).
- **Linha 178:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{isMe ? 'Você' : m.remetente_nome}`).
- **Linha 179:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 180:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>{m.conteudo}</div>`).
- **Linha 181:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small style={{ display: 'block', marginTop: 4, fontSize: 10.5 }}>`).
- **Linha 182:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{formatDateTime(m.data_envio)}`).
- **Linha 183:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 184:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 185:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 186:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 187:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 188:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 189:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 190:** Linha em branco para separação visual entre blocos.
- **Linha 191:** Elemento JSX estruturando a interface semântica e acessível do componente (`<form onSubmit={handleSend} className="row-nowrap">`).
- **Linha 192:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label htmlFor="chat-input" className="visually-hidden">`).
- **Linha 193:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Mensagem`).
- **Linha 194:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 195:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 196:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="chat-input"`).
- **Linha 197:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 198:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Escreva uma mensagem para combinar detalhes da aula..."`).
- **Linha 199:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={text}`).
- **Linha 200:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setText(e.target.value)}`).
- **Linha 201:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onKeyDown={(e) => {`).
- **Linha 202:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 203:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 204:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 205:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}}`).
- **Linha 206:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`maxLength={1500}`).
- **Linha 207:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 208:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 209:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="submit" className="btn" disabled={sending || !text.trim()}>`).
- **Linha 210:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{sending ? 'Enviando...' : 'Enviar'}`).
- **Linha 211:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 212:** Elemento JSX estruturando a interface semântica e acessível do componente (`</form>`).
- **Linha 213:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 214:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 215:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 216:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 217:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 218:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/components/DemoMap.tsx`

- **Caminho completo:** `frontend/src/components/DemoMap.tsx`
- **Total de linhas:** 46
- **Finalidade:** Componente visual de mapa local demonstrativo sem dependência de chaves externas.
- **Dependências:** `react`, `react-router-dom`, `../types`
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Renderizado pelo React/Vite dentro da árvore de componentes da aplicação web.

### Código numerado

```tsx
   1 | import React from 'react';
   2 | import { useNavigate } from 'react-router-dom';
   3 | import { InstructorCard } from '../types';
   4 | 
   5 | export function DemoMap({
   6 |   instructors,
   7 |   userCoords,
   8 | }: {
   9 |   instructors: InstructorCard[];
  10 |   userCoords: { lat: number; lng: number } | null;
  11 | }) {
  12 |   const navigate = useNavigate();
  13 | 
  14 |   // Posiciona pins demonstrativos dentro da área visual do mapa local
  15 |   const positioned = instructors.slice(0, 6).map((inst, idx) => {
  16 |     const leftPositions = [22, 48, 74, 34, 62, 82];
  17 |     const topPositions = [42, 34, 52, 68, 66, 38];
  18 |     return {
  19 |       inst,
  20 |       left: `${leftPositions[idx % leftPositions.length]}%`,
  21 |       top: `${topPositions[idx % topPositions.length]}%`,
  22 |     };
  23 |   });
  24 | 
  25 |   return (
  26 |     <div className="demo-map" role="region" aria-label="Mapa demonstrativo de instrutores">
  27 |       {positioned.map(({ inst, left, top }) => (
  28 |         <button
  29 |           key={inst.id}
  30 |           type="button"
  31 |           className="demo-map-pin"
  32 |           style={{ left, top }}
  33 |           onClick={() => navigate(`/candidato/instrutores/${inst.id}`)}
  34 |           title={`${inst.nome} — ${inst.municipio}/${inst.uf}`}
  35 |         >
  36 |           {inst.nome.split(' ')[0]} • R$ {inst.preco_hora.toFixed(0)}
  37 |         </button>
  38 |       ))}
  39 |       <div className="demo-map-badge">
  40 |         Mapa local demonstrativo (sem API externa)
  41 |         {userCoords ? ` • Sua localização ativa (${userCoords.lat.toFixed(2)}, ${userCoords.lng.toFixed(2)})` : ''}
  42 |       </div>
  43 |     </div>
  44 |   );
  45 | }
  46 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `react-router-dom` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 4:** Linha em branco para separação visual entre blocos.
- **Linha 5:** Declara função ou componente funcional React reutilizável.
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instructors,`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`userCoords,`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}: {`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instructors: InstructorCard[];`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`userCoords: { lat: number; lng: number } | null;`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}) {`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const navigate = useNavigate();`).
- **Linha 13:** Linha em branco para separação visual entre blocos.
- **Linha 14:** Comentário explicativo de código / documentação interna.
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const positioned = instructors.slice(0, 6).map((inst, idx) => {`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const leftPositions = [22, 48, 74, 34, 62, 82];`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const topPositions = [42, 34, 52, 68, 66, 38];`).
- **Linha 18:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`inst,`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`left: `${leftPositions[idx % leftPositions.length]}%`,`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`top: `${topPositions[idx % topPositions.length]}%`,`).
- **Linha 22:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 23:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 24:** Linha em branco para separação visual entre blocos.
- **Linha 25:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 26:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="demo-map" role="region" aria-label="Mapa demonstrativo de i`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{positioned.map(({ inst, left, top }) => (`).
- **Linha 28:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`key={inst.id}`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="demo-map-pin"`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`style={{ left, top }}`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => navigate(`/candidato/instrutores/${inst.id}`)}`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title={`${inst.nome} — ${inst.municipio}/${inst.uf}`}`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{inst.nome.split(' ')[0]} • R$ {inst.preco_hora.toFixed(0)}`).
- **Linha 37:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 39:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="demo-map-badge">`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Mapa local demonstrativo (sem API externa)`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{userCoords ? ` • Sua localização ativa (${userCoords.lat.toFixed(2)}, ${userCoo`).
- **Linha 42:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 43:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 44:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 45:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 46:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/components/Feedback.tsx`

- **Caminho completo:** `frontend/src/components/Feedback.tsx`
- **Total de linhas:** 48
- **Finalidade:** Módulo auxiliar de componentes, formatação, tipos ou serviços HTTP do front-end.
- **Dependências:** `react`
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Renderizado pelo React/Vite dentro da árvore de componentes da aplicação web.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 3 | `LoadingState` | Não | `{ message = 'Carregando informações...' }: { message?: strin` | `inferido pelo TypeScript` |
| 31 | `ErrorBanner` | Não | `{ message }: { message: string \| null }` | `inferido pelo TypeScript` |
| 40 | `SuccessBanner` | Não | `{ message }: { message: string \| null }` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React from 'react';
   2 | 
   3 | export function LoadingState({ message = 'Carregando informações...' }: { message?: string }) {
   4 |   return (
   5 |     <div className="panel" role="status" aria-live="polite" style={{ textAlign: 'center', padding: 28 }}>
   6 |       <p className="muted">{message}</p>
   7 |     </div>
   8 |   );
   9 | }
  10 | 
  11 | export function EmptyState({
  12 |   title,
  13 |   description,
  14 |   action,
  15 | }: {
  16 |   title: string;
  17 |   description: string;
  18 |   action?: React.ReactNode;
  19 | }) {
  20 |   return (
  21 |     <div className="panel" style={{ textAlign: 'center', padding: 30 }}>
  22 |       <h3>{title}</h3>
  23 |       <p className="muted" style={{ marginTop: 6, marginBottom: action ? 16 : 0 }}>
  24 |         {description}
  25 |       </p>
  26 |       {action}
  27 |     </div>
  28 |   );
  29 | }
  30 | 
  31 | export function ErrorBanner({ message }: { message: string | null }) {
  32 |   if (!message) return null;
  33 |   return (
  34 |     <div className="alert alert-error" role="alert" aria-live="assertive">
  35 |       {message}
  36 |     </div>
  37 |   );
  38 | }
  39 | 
  40 | export function SuccessBanner({ message }: { message: string | null }) {
  41 |   if (!message) return null;
  42 |   return (
  43 |     <div className="alert alert-success" role="status" aria-live="polite">
  44 |       {message}
  45 |     </div>
  46 |   );
  47 | }
  48 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Linha em branco para separação visual entre blocos.
- **Linha 3:** Declara função ou componente funcional React reutilizável.
- **Linha 4:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 5:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel" role="status" aria-live="polite" style={{ textAlign:`).
- **Linha 6:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">{message}</p>`).
- **Linha 7:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 8:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 9:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Declara função ou componente funcional React reutilizável.
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title,`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`description,`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`action,`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}: {`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title: string;`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`description: string;`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`action?: React.ReactNode;`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}) {`).
- **Linha 20:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 21:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel" style={{ textAlign: 'center', padding: 30 }}>`).
- **Linha 22:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h3>{title}</h3>`).
- **Linha 23:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 6, marginBottom: action ? 16 : 0 }`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{description}`).
- **Linha 25:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{action}`).
- **Linha 27:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 28:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 29:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Declara função ou componente funcional React reutilizável.
- **Linha 32:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 33:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 34:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="alert alert-error" role="alert" aria-live="assertive">`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{message}`).
- **Linha 36:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 37:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 38:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 39:** Linha em branco para separação visual entre blocos.
- **Linha 40:** Declara função ou componente funcional React reutilizável.
- **Linha 41:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 42:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 43:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="alert alert-success" role="status" aria-live="polite">`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{message}`).
- **Linha 45:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 46:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 47:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 48:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/components/Icons.tsx`

- **Caminho completo:** `frontend/src/components/Icons.tsx`
- **Total de linhas:** 123
- **Finalidade:** Módulo auxiliar de componentes, formatação, tipos ou serviços HTTP do front-end.
- **Dependências:** `react`
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Renderizado pelo React/Vite dentro da árvore de componentes da aplicação web.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 7 | `HomeIcon` | Não | `{ className = 'ico' }: IconProps` | `inferido pelo TypeScript` |
| 15 | `SearchIcon` | Não | `{ className = 'ico' }: IconProps` | `inferido pelo TypeScript` |
| 23 | `CalendarIcon` | Não | `{ className = 'ico' }: IconProps` | `inferido pelo TypeScript` |
| 31 | `DocumentIcon` | Não | `{ className = 'ico' }: IconProps` | `inferido pelo TypeScript` |
| 39 | `WalletIcon` | Não | `{ className = 'ico' }: IconProps` | `inferido pelo TypeScript` |
| 47 | `ChatIcon` | Não | `{ className = 'ico' }: IconProps` | `inferido pelo TypeScript` |
| 55 | `CarIcon` | Não | `{ className = 'ico' }: IconProps` | `inferido pelo TypeScript` |
| 63 | `ShieldIcon` | Não | `{ className = 'ico' }: IconProps` | `inferido pelo TypeScript` |
| 71 | `UsersIcon` | Não | `{ className = 'ico' }: IconProps` | `inferido pelo TypeScript` |
| 79 | `AlertIcon` | Não | `{ className = 'ico' }: IconProps` | `inferido pelo TypeScript` |
| 87 | `SettingsIcon` | Não | `{ className = 'ico' }: IconProps` | `inferido pelo TypeScript` |
| 95 | `StarIcon` | Não | `{ className = 'ico', filled = false }: IconProps & { filled?` | `inferido pelo TypeScript` |
| 108 | `LogoutIcon` | Não | `{ className = 'ico' }: IconProps` | `inferido pelo TypeScript` |
| 116 | `MapPinIcon` | Não | `{ className = 'ico' }: IconProps` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React from 'react';
   2 | 
   3 | interface IconProps {
   4 |   className?: string;
   5 | }
   6 | 
   7 | export function HomeIcon({ className = 'ico' }: IconProps) {
   8 |   return (
   9 |     <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
  10 |       <path d="M3 10l9-7 9 7v10h-6v-6H9v6H3z" />
  11 |     </svg>
  12 |   );
  13 | }
  14 | 
  15 | export function SearchIcon({ className = 'ico' }: IconProps) {
  16 |   return (
  17 |     <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
  18 |       <path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z M16 16l5 5" />
  19 |     </svg>
  20 |   );
  21 | }
  22 | 
  23 | export function CalendarIcon({ className = 'ico' }: IconProps) {
  24 |   return (
  25 |     <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
  26 |       <path d="M4 5h16v16H4z M8 3v4 M16 3v4 M4 10h16" />
  27 |     </svg>
  28 |   );
  29 | }
  30 | 
  31 | export function DocumentIcon({ className = 'ico' }: IconProps) {
  32 |   return (
  33 |     <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
  34 |       <path d="M5 3h9l5 5v13H5z M14 3v5h5 M8 12h8 M8 16h8" />
  35 |     </svg>
  36 |   );
  37 | }
  38 | 
  39 | export function WalletIcon({ className = 'ico' }: IconProps) {
  40 |   return (
  41 |     <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
  42 |       <path d="M3 6h18v14H3z M3 6l14-3v3 M15 11h6v5h-6z" />
  43 |     </svg>
  44 |   );
  45 | }
  46 | 
  47 | export function ChatIcon({ className = 'ico' }: IconProps) {
  48 |   return (
  49 |     <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
  50 |       <path d="M3 4h18v13H9l-6 4z" />
  51 |     </svg>
  52 |   );
  53 | }
  54 | 
  55 | export function CarIcon({ className = 'ico' }: IconProps) {
  56 |   return (
  57 |     <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
  58 |       <path d="M3 11l3-6h12l3 6v7H3z M5 18v3 M19 18v3 M3 11h18 M7 15h2 M15 15h2" />
  59 |     </svg>
  60 |   );
  61 | }
  62 | 
  63 | export function ShieldIcon({ className = 'ico' }: IconProps) {
  64 |   return (
  65 |     <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
  66 |       <path d="M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6z M8 12l3 3 5-6" />
  67 |     </svg>
  68 |   );
  69 | }
  70 | 
  71 | export function UsersIcon({ className = 'ico' }: IconProps) {
  72 |   return (
  73 |     <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
  74 |       <path d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2 21v-2a6 6 0 0 1 12 0v2 M16 4a4 4 0 0 1 0 8 M16 15a5 5 0 0 1 6 5" />
  75 |     </svg>
  76 |   );
  77 | }
  78 | 
  79 | export function AlertIcon({ className = 'ico' }: IconProps) {
  80 |   return (
  81 |     <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
  82 |       <path d="M12 3l10 18H2z M12 9v5 M12 17h.01" />
  83 |     </svg>
  84 |   );
  85 | }
  86 | 
  87 | export function SettingsIcon({ className = 'ico' }: IconProps) {
  88 |   return (
  89 |     <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
  90 |       <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2.5 2.5 M16.5 16.5L19 19 M19 5l-2.5 2.5 M7.5 16.5L5 19" />
  91 |     </svg>
  92 |   );
  93 | }
  94 | 
  95 | export function StarIcon({ className = 'ico', filled = false }: IconProps & { filled?: boolean }) {
  96 |   return (
  97 |     <svg
  98 |       className={className}
  99 |       viewBox="0 0 24 24"
 100 |       aria-hidden="true"
 101 |       style={filled ? { fill: 'currentColor' } : undefined}
 102 |     >
 103 |       <path d="M12 3l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" />
 104 |     </svg>
 105 |   );
 106 | }
 107 | 
 108 | export function LogoutIcon({ className = 'ico' }: IconProps) {
 109 |   return (
 110 |     <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
 111 |       <path d="M10 4H4v16h6 M10 12h11 M17 8l4 4-4 4" />
 112 |     </svg>
 113 |   );
 114 | }
 115 | 
 116 | export function MapPinIcon({ className = 'ico' }: IconProps) {
 117 |   return (
 118 |     <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
 119 |       <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
 120 |     </svg>
 121 |   );
 122 | }
 123 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Linha em branco para separação visual entre blocos.
- **Linha 3:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className?: string;`).
- **Linha 5:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 6:** Linha em branco para separação visual entre blocos.
- **Linha 7:** Declara função ou componente funcional React reutilizável.
- **Linha 8:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 9:** Elemento JSX estruturando a interface semântica e acessível do componente (`<svg className={className} viewBox="0 0 24 24" aria-hidden="true">`).
- **Linha 10:** Elemento JSX estruturando a interface semântica e acessível do componente (`<path d="M3 10l9-7 9 7v10h-6v-6H9v6H3z" />`).
- **Linha 11:** Elemento JSX estruturando a interface semântica e acessível do componente (`</svg>`).
- **Linha 12:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 13:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Declara função ou componente funcional React reutilizável.
- **Linha 16:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 17:** Elemento JSX estruturando a interface semântica e acessível do componente (`<svg className={className} viewBox="0 0 24 24" aria-hidden="true">`).
- **Linha 18:** Elemento JSX estruturando a interface semântica e acessível do componente (`<path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z M16 16l5 5" />`).
- **Linha 19:** Elemento JSX estruturando a interface semântica e acessível do componente (`</svg>`).
- **Linha 20:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 21:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 22:** Linha em branco para separação visual entre blocos.
- **Linha 23:** Declara função ou componente funcional React reutilizável.
- **Linha 24:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 25:** Elemento JSX estruturando a interface semântica e acessível do componente (`<svg className={className} viewBox="0 0 24 24" aria-hidden="true">`).
- **Linha 26:** Elemento JSX estruturando a interface semântica e acessível do componente (`<path d="M4 5h16v16H4z M8 3v4 M16 3v4 M4 10h16" />`).
- **Linha 27:** Elemento JSX estruturando a interface semântica e acessível do componente (`</svg>`).
- **Linha 28:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 29:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Declara função ou componente funcional React reutilizável.
- **Linha 32:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 33:** Elemento JSX estruturando a interface semântica e acessível do componente (`<svg className={className} viewBox="0 0 24 24" aria-hidden="true">`).
- **Linha 34:** Elemento JSX estruturando a interface semântica e acessível do componente (`<path d="M5 3h9l5 5v13H5z M14 3v5h5 M8 12h8 M8 16h8" />`).
- **Linha 35:** Elemento JSX estruturando a interface semântica e acessível do componente (`</svg>`).
- **Linha 36:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 37:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 38:** Linha em branco para separação visual entre blocos.
- **Linha 39:** Declara função ou componente funcional React reutilizável.
- **Linha 40:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 41:** Elemento JSX estruturando a interface semântica e acessível do componente (`<svg className={className} viewBox="0 0 24 24" aria-hidden="true">`).
- **Linha 42:** Elemento JSX estruturando a interface semântica e acessível do componente (`<path d="M3 6h18v14H3z M3 6l14-3v3 M15 11h6v5h-6z" />`).
- **Linha 43:** Elemento JSX estruturando a interface semântica e acessível do componente (`</svg>`).
- **Linha 44:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 45:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 46:** Linha em branco para separação visual entre blocos.
- **Linha 47:** Declara função ou componente funcional React reutilizável.
- **Linha 48:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 49:** Elemento JSX estruturando a interface semântica e acessível do componente (`<svg className={className} viewBox="0 0 24 24" aria-hidden="true">`).
- **Linha 50:** Elemento JSX estruturando a interface semântica e acessível do componente (`<path d="M3 4h18v13H9l-6 4z" />`).
- **Linha 51:** Elemento JSX estruturando a interface semântica e acessível do componente (`</svg>`).
- **Linha 52:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 53:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 54:** Linha em branco para separação visual entre blocos.
- **Linha 55:** Declara função ou componente funcional React reutilizável.
- **Linha 56:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 57:** Elemento JSX estruturando a interface semântica e acessível do componente (`<svg className={className} viewBox="0 0 24 24" aria-hidden="true">`).
- **Linha 58:** Elemento JSX estruturando a interface semântica e acessível do componente (`<path d="M3 11l3-6h12l3 6v7H3z M5 18v3 M19 18v3 M3 11h18 M7 15h2 M15 15h2" `).
- **Linha 59:** Elemento JSX estruturando a interface semântica e acessível do componente (`</svg>`).
- **Linha 60:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 61:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 62:** Linha em branco para separação visual entre blocos.
- **Linha 63:** Declara função ou componente funcional React reutilizável.
- **Linha 64:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 65:** Elemento JSX estruturando a interface semântica e acessível do componente (`<svg className={className} viewBox="0 0 24 24" aria-hidden="true">`).
- **Linha 66:** Elemento JSX estruturando a interface semântica e acessível do componente (`<path d="M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6z M8 12l3 3 5-6" />`).
- **Linha 67:** Elemento JSX estruturando a interface semântica e acessível do componente (`</svg>`).
- **Linha 68:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 69:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 70:** Linha em branco para separação visual entre blocos.
- **Linha 71:** Declara função ou componente funcional React reutilizável.
- **Linha 72:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 73:** Elemento JSX estruturando a interface semântica e acessível do componente (`<svg className={className} viewBox="0 0 24 24" aria-hidden="true">`).
- **Linha 74:** Elemento JSX estruturando a interface semântica e acessível do componente (`<path d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2 21v-2a6 6 0 0 1 12 0v2 M16 4`).
- **Linha 75:** Elemento JSX estruturando a interface semântica e acessível do componente (`</svg>`).
- **Linha 76:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 77:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 78:** Linha em branco para separação visual entre blocos.
- **Linha 79:** Declara função ou componente funcional React reutilizável.
- **Linha 80:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 81:** Elemento JSX estruturando a interface semântica e acessível do componente (`<svg className={className} viewBox="0 0 24 24" aria-hidden="true">`).
- **Linha 82:** Elemento JSX estruturando a interface semântica e acessível do componente (`<path d="M12 3l10 18H2z M12 9v5 M12 17h.01" />`).
- **Linha 83:** Elemento JSX estruturando a interface semântica e acessível do componente (`</svg>`).
- **Linha 84:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 85:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 86:** Linha em branco para separação visual entre blocos.
- **Linha 87:** Declara função ou componente funcional React reutilizável.
- **Linha 88:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 89:** Elemento JSX estruturando a interface semântica e acessível do componente (`<svg className={className} viewBox="0 0 24 24" aria-hidden="true">`).
- **Linha 90:** Elemento JSX estruturando a interface semântica e acessível do componente (`<path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v3 M12 19v3 M2 12h3 M19 12`).
- **Linha 91:** Elemento JSX estruturando a interface semântica e acessível do componente (`</svg>`).
- **Linha 92:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 93:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 94:** Linha em branco para separação visual entre blocos.
- **Linha 95:** Declara função ou componente funcional React reutilizável.
- **Linha 96:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 97:** Elemento JSX estruturando a interface semântica e acessível do componente (`<svg`).
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className={className}`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`viewBox="0 0 24 24"`).
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aria-hidden="true"`).
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`style={filled ? { fill: 'currentColor' } : undefined}`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 103:** Elemento JSX estruturando a interface semântica e acessível do componente (`<path d="M12 3l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" />`).
- **Linha 104:** Elemento JSX estruturando a interface semântica e acessível do componente (`</svg>`).
- **Linha 105:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 106:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 107:** Linha em branco para separação visual entre blocos.
- **Linha 108:** Declara função ou componente funcional React reutilizável.
- **Linha 109:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 110:** Elemento JSX estruturando a interface semântica e acessível do componente (`<svg className={className} viewBox="0 0 24 24" aria-hidden="true">`).
- **Linha 111:** Elemento JSX estruturando a interface semântica e acessível do componente (`<path d="M10 4H4v16h6 M10 12h11 M17 8l4 4-4 4" />`).
- **Linha 112:** Elemento JSX estruturando a interface semântica e acessível do componente (`</svg>`).
- **Linha 113:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 114:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 115:** Linha em branco para separação visual entre blocos.
- **Linha 116:** Declara função ou componente funcional React reutilizável.
- **Linha 117:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 118:** Elemento JSX estruturando a interface semântica e acessível do componente (`<svg className={className} viewBox="0 0 24 24" aria-hidden="true">`).
- **Linha 119:** Elemento JSX estruturando a interface semântica e acessível do componente (`<path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z M12 13a3 3 0 1 0 0-6`).
- **Linha 120:** Elemento JSX estruturando a interface semântica e acessível do componente (`</svg>`).
- **Linha 121:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 122:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 123:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/components/Modal.tsx`

- **Caminho completo:** `frontend/src/components/Modal.tsx`
- **Total de linhas:** 92
- **Finalidade:** Componente modal acessível baseado no elemento nativo `<dialog>` com `showModal()` e fechamento por `Esc`/backdrop.
- **Dependências:** `react`
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Renderizado pelo React/Vite dentro da árvore de componentes da aplicação web.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 13 | `Modal` | Não | `{ open, title, onClose, children }: ModalProps` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useEffect, useId, useRef } from 'react';
   2 | 
   3 | interface ModalProps {
   4 |   open: boolean;
   5 |   title: string;
   6 |   onClose: () => void;
   7 |   children: React.ReactNode;
   8 | }
   9 | 
  10 | /**
  11 |  * Modal baseado no elemento nativo <dialog> (showModal), seguindo Modern Web Guidance.
  12 |  */
  13 | export function Modal({ open, title, onClose, children }: ModalProps) {
  14 |   const dialogRef = useRef<HTMLDialogElement>(null);
  15 |   const titleId = useId();
  16 | 
  17 |   useEffect(() => {
  18 |     const el = dialogRef.current;
  19 |     if (!el) return;
  20 |     if (open && !el.open) {
  21 |       el.showModal();
  22 |     } else if (!open && el.open) {
  23 |       el.close();
  24 |     }
  25 |   }, [open]);
  26 | 
  27 |   useEffect(() => {
  28 |     const el = dialogRef.current;
  29 |     if (!el) return;
  30 | 
  31 |     const handleClose = () => {
  32 |       el.returnValue = '';
  33 |       onClose();
  34 |     };
  35 |     el.addEventListener('close', handleClose);
  36 | 
  37 |     // Fallback de light-dismiss para navegadores sem suporte nativo a closedby="any"
  38 |     let pressedOutside = false;
  39 |     const isOutside = (e: PointerEvent) => {
  40 |       const r = el.getBoundingClientRect();
  41 |       return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  42 |     };
  43 |     const onPointerDown = (e: PointerEvent) => {
  44 |       pressedOutside = isOutside(e);
  45 |     };
  46 |     const onPointerUp = (e: PointerEvent) => {
  47 |       if (pressedOutside && isOutside(e)) {
  48 |         el.close();
  49 |       }
  50 |       pressedOutside = false;
  51 |     };
  52 | 
  53 |     const supportsClosedBy = 'closedBy' in HTMLDialogElement.prototype;
  54 |     if (!supportsClosedBy) {
  55 |       el.addEventListener('pointerdown', onPointerDown);
  56 |       el.addEventListener('pointerup', onPointerUp);
  57 |     }
  58 | 
  59 |     return () => {
  60 |       el.removeEventListener('close', handleClose);
  61 |       if (!supportsClosedBy) {
  62 |         el.removeEventListener('pointerdown', onPointerDown);
  63 |         el.removeEventListener('pointerup', onPointerUp);
  64 |       }
  65 |     };
  66 |   }, [onClose]);
  67 | 
  68 |   return (
  69 |     <dialog
  70 |       ref={dialogRef}
  71 |       className="ac-dialog"
  72 |       aria-labelledby={titleId}
  73 |       {...({ closedby: 'any' } as Record<string, string>)}
  74 |     >
  75 |       <div className="ac-dialog-header">
  76 |         <h2 id={titleId} style={{ fontSize: '1.08rem' }}>
  77 |           {title}
  78 |         </h2>
  79 |         <button
  80 |           type="button"
  81 |           className="btn btn-outline btn-sm"
  82 |           onClick={onClose}
  83 |           aria-label="Fechar janela"
  84 |         >
  85 |           Fechar
  86 |         </button>
  87 |       </div>
  88 |       <div className="ac-dialog-body">{children}</div>
  89 |     </dialog>
  90 |   );
  91 | }
  92 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Linha em branco para separação visual entre blocos.
- **Linha 3:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`open: boolean;`).
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title: string;`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClose: () => void;`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`children: React.ReactNode;`).
- **Linha 8:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 9:** Linha em branco para separação visual entre blocos.
- **Linha 10:** Comentário explicativo de código / documentação interna.
- **Linha 11:** Comentário explicativo de código / documentação interna.
- **Linha 12:** Comentário explicativo de código / documentação interna.
- **Linha 13:** Declara função ou componente funcional React reutilizável.
- **Linha 14:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const titleId = useId();`).
- **Linha 16:** Linha em branco para separação visual entre blocos.
- **Linha 17:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const el = dialogRef.current;`).
- **Linha 19:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 20:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`el.showModal();`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else if (!open && el.open) {`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`el.close();`).
- **Linha 24:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [open]);`).
- **Linha 26:** Linha em branco para separação visual entre blocos.
- **Linha 27:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const el = dialogRef.current;`).
- **Linha 29:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const handleClose = () => {`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`el.returnValue = '';`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClose();`).
- **Linha 34:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`el.addEventListener('close', handleClose);`).
- **Linha 36:** Linha em branco para separação visual entre blocos.
- **Linha 37:** Comentário explicativo de código / documentação interna.
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let pressedOutside = false;`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const isOutside = (e: PointerEvent) => {`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const r = el.getBoundingClientRect();`).
- **Linha 41:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 42:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const onPointerDown = (e: PointerEvent) => {`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pressedOutside = isOutside(e);`).
- **Linha 45:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const onPointerUp = (e: PointerEvent) => {`).
- **Linha 47:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`el.close();`).
- **Linha 49:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pressedOutside = false;`).
- **Linha 51:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 52:** Linha em branco para separação visual entre blocos.
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const supportsClosedBy = 'closedBy' in HTMLDialogElement.prototype;`).
- **Linha 54:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`el.addEventListener('pointerdown', onPointerDown);`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`el.addEventListener('pointerup', onPointerUp);`).
- **Linha 57:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 58:** Linha em branco para separação visual entre blocos.
- **Linha 59:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`el.removeEventListener('close', handleClose);`).
- **Linha 61:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`el.removeEventListener('pointerdown', onPointerDown);`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`el.removeEventListener('pointerup', onPointerUp);`).
- **Linha 64:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 65:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [onClose]);`).
- **Linha 67:** Linha em branco para separação visual entre blocos.
- **Linha 68:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 69:** Elemento JSX estruturando a interface semântica e acessível do componente (`<dialog`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ref={dialogRef}`).
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="ac-dialog"`).
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aria-labelledby={titleId}`).
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{...({ closedby: 'any' } as Record<string, string>)}`).
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 75:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="ac-dialog-header">`).
- **Linha 76:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2 id={titleId} style={{ fontSize: '1.08rem' }}>`).
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{title}`).
- **Linha 78:** Elemento JSX estruturando a interface semântica e acessível do componente (`</h2>`).
- **Linha 79:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-outline btn-sm"`).
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={onClose}`).
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aria-label="Fechar janela"`).
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Fechar`).
- **Linha 86:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 87:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 88:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="ac-dialog-body">{children}</div>`).
- **Linha 89:** Elemento JSX estruturando a interface semântica e acessível do componente (`</dialog>`).
- **Linha 90:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 91:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 92:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/components/StatusBadge.tsx`

- **Caminho completo:** `frontend/src/components/StatusBadge.tsx`
- **Total de linhas:** 37
- **Finalidade:** Módulo auxiliar de componentes, formatação, tipos ou serviços HTTP do front-end.
- **Dependências:** `react`
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Renderizado pelo React/Vite dentro da árvore de componentes da aplicação web.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 33 | `StatusBadge` | Não | `{ status, labelOverride }: { status: string; labelOverride?:` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React from 'react';
   2 | 
   3 | const STATUS_MAP: Record<string, { label: string; tone: '' | 'ok' | 'gray' | 'red' }> = {
   4 |   // Agendamento
   5 |   SOLICITADO: { label: 'Solicitado', tone: '' },
   6 |   CONFIRMADO: { label: 'Confirmado', tone: 'ok' },
   7 |   REAGENDAMENTO_PROPOSTO: { label: 'Reagendamento proposto', tone: '' },
   8 |   CONCLUIDO: { label: 'Concluído', tone: 'ok' },
   9 |   RECUSADO: { label: 'Recusado', tone: 'red' },
  10 |   CANCELADO: { label: 'Cancelado', tone: 'red' },
  11 | 
  12 |   // Validação profissional
  13 |   PENDENTE: { label: 'Pendente', tone: '' },
  14 |   APROVADO: { label: 'Aprovado', tone: 'ok' },
  15 |   CORRECAO_SOLICITADA: { label: 'Correção solicitada', tone: 'gray' },
  16 | 
  17 |   // Pagamentos
  18 |   AGUARDANDO_CONFIRMACAO: { label: 'Aguardando confirmação', tone: '' },
  19 |   ESTORNADO: { label: 'Estornado', tone: 'gray' },
  20 | 
  21 |   // Denúncias
  22 |   ABERTA: { label: 'Aberta', tone: '' },
  23 |   EM_ANALISE: { label: 'Em análise', tone: 'gray' },
  24 |   RESOLVIDA: { label: 'Resolvida', tone: 'ok' },
  25 |   ARQUIVADA: { label: 'Arquivada', tone: 'gray' },
  26 | 
  27 |   // Conta
  28 |   ATIVO: { label: 'Ativo', tone: 'ok' },
  29 |   INATIVO: { label: 'Inativo', tone: 'gray' },
  30 |   SUSPENSO: { label: 'Suspenso', tone: 'red' },
  31 | };
  32 | 
  33 | export function StatusBadge({ status, labelOverride }: { status: string; labelOverride?: string }) {
  34 |   const entry = STATUS_MAP[status] ?? { label: status, tone: 'gray' as const };
  35 |   return <span className={`chip ${entry.tone}`}>{labelOverride || entry.label}</span>;
  36 | }
  37 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Linha em branco para separação visual entre blocos.
- **Linha 3:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const STATUS_MAP: Record<string, { label: string; tone: '' | 'ok' | 'gray' | 're`).
- **Linha 4:** Comentário explicativo de código / documentação interna.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SOLICITADO: { label: 'Solicitado', tone: '' },`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`CONFIRMADO: { label: 'Confirmado', tone: 'ok' },`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`REAGENDAMENTO_PROPOSTO: { label: 'Reagendamento proposto', tone: '' },`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`CONCLUIDO: { label: 'Concluído', tone: 'ok' },`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`RECUSADO: { label: 'Recusado', tone: 'red' },`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`CANCELADO: { label: 'Cancelado', tone: 'red' },`).
- **Linha 11:** Linha em branco para separação visual entre blocos.
- **Linha 12:** Comentário explicativo de código / documentação interna.
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`PENDENTE: { label: 'Pendente', tone: '' },`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`APROVADO: { label: 'Aprovado', tone: 'ok' },`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`CORRECAO_SOLICITADA: { label: 'Correção solicitada', tone: 'gray' },`).
- **Linha 16:** Linha em branco para separação visual entre blocos.
- **Linha 17:** Comentário explicativo de código / documentação interna.
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`AGUARDANDO_CONFIRMACAO: { label: 'Aguardando confirmação', tone: '' },`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ESTORNADO: { label: 'Estornado', tone: 'gray' },`).
- **Linha 20:** Linha em branco para separação visual entre blocos.
- **Linha 21:** Comentário explicativo de código / documentação interna.
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ABERTA: { label: 'Aberta', tone: '' },`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`EM_ANALISE: { label: 'Em análise', tone: 'gray' },`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`RESOLVIDA: { label: 'Resolvida', tone: 'ok' },`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ARQUIVADA: { label: 'Arquivada', tone: 'gray' },`).
- **Linha 26:** Linha em branco para separação visual entre blocos.
- **Linha 27:** Comentário explicativo de código / documentação interna.
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ATIVO: { label: 'Ativo', tone: 'ok' },`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INATIVO: { label: 'Inativo', tone: 'gray' },`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SUSPENSO: { label: 'Suspenso', tone: 'red' },`).
- **Linha 31:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 32:** Linha em branco para separação visual entre blocos.
- **Linha 33:** Declara função ou componente funcional React reutilizável.
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const entry = STATUS_MAP[status] ?? { label: status, tone: 'gray' as const };`).
- **Linha 35:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 36:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 37:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/contexts/AuthContext.tsx`

- **Caminho completo:** `frontend/src/contexts/AuthContext.tsx`
- **Total de linhas:** 78
- **Finalidade:** Mantém o estado global da sessão autenticada no React, sincronizado com `GET /api/auth/me`.
- **Dependências:** `react`, `../types`, `../services/auth.service`, `../services/api`
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Renderizado pelo React/Vite dentro da árvore de componentes da aplicação web.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 17 | `AuthProvider` | Não | `{ children }: { children: React.ReactNode }` | `inferido pelo TypeScript` |
| 67 | `useAuth` | Não | `sem parâmetros` | `AuthContextValue` |
| 73 | `getHomePathForRole` | Não | `perfil?: string` | `string` |

### Código numerado

```tsx
   1 | import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
   2 | import { UserProfile } from '../types';
   3 | import { authService, RegisterPayload } from '../services/auth.service';
   4 | import { setCsrfToken } from '../services/api';
   5 | 
   6 | interface AuthContextValue {
   7 |   user: UserProfile | null;
   8 |   loading: boolean;
   9 |   login: (email: string, senha: string) => Promise<UserProfile>;
  10 |   register: (payload: RegisterPayload) => Promise<UserProfile>;
  11 |   logout: () => Promise<void>;
  12 |   refreshUser: () => Promise<void>;
  13 | }
  14 | 
  15 | const AuthContext = createContext<AuthContextValue | null>(null);
  16 | 
  17 | export function AuthProvider({ children }: { children: React.ReactNode }) {
  18 |   const [user, setUser] = useState<UserProfile | null>(null);
  19 |   const [loading, setLoading] = useState(true);
  20 | 
  21 |   const refreshUser = useCallback(async () => {
  22 |     try {
  23 |       const res = await authService.me();
  24 |       setUser(res.user);
  25 |       if (res.csrfToken) setCsrfToken(res.csrfToken);
  26 |     } catch {
  27 |       setUser(null);
  28 |     } finally {
  29 |       setLoading(false);
  30 |     }
  31 |   }, []);
  32 | 
  33 |   useEffect(() => {
  34 |     refreshUser();
  35 |   }, [refreshUser]);
  36 | 
  37 |   const login = useCallback(async (email: string, senha: string) => {
  38 |     const res = await authService.login(email, senha);
  39 |     setCsrfToken(res.csrfToken);
  40 |     setUser(res.user);
  41 |     return res.user;
  42 |   }, []);
  43 | 
  44 |   const register = useCallback(async (payload: RegisterPayload) => {
  45 |     const res = await authService.register(payload);
  46 |     setCsrfToken(res.csrfToken);
  47 |     setUser(res.user);
  48 |     return res.user;
  49 |   }, []);
  50 | 
  51 |   const logout = useCallback(async () => {
  52 |     try {
  53 |       await authService.logout();
  54 |     } finally {
  55 |       setUser(null);
  56 |       setCsrfToken(null);
  57 |     }
  58 |   }, []);
  59 | 
  60 |   return (
  61 |     <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>
  62 |       {children}
  63 |     </AuthContext.Provider>
  64 |   );
  65 | }
  66 | 
  67 | export function useAuth(): AuthContextValue {
  68 |   const ctx = useContext(AuthContext);
  69 |   if (!ctx) throw new Error('useAuth deve ser utilizado dentro de AuthProvider.');
  70 |   return ctx;
  71 | }
  72 | 
  73 | export function getHomePathForRole(perfil?: string): string {
  74 |   if (perfil === 'ADMIN') return '/admin';
  75 |   if (perfil === 'INSTRUTOR') return '/instrutor';
  76 |   return '/candidato';
  77 | }
  78 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../services/auth.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../services/api` para uso neste arquivo.
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`user: UserProfile | null;`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`loading: boolean;`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`login: (email: string, senha: string) => Promise<UserProfile>;`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`register: (payload: RegisterPayload) => Promise<UserProfile>;`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`logout: () => Promise<void>;`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`refreshUser: () => Promise<void>;`).
- **Linha 13:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const AuthContext = createContext<AuthContextValue | null>(null);`).
- **Linha 16:** Linha em branco para separação visual entre blocos.
- **Linha 17:** Declara função ou componente funcional React reutilizável.
- **Linha 18:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 19:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 20:** Linha em branco para separação visual entre blocos.
- **Linha 21:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 22:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 23:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setUser(res.user);`).
- **Linha 25:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 26:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setUser(null);`).
- **Linha 28:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 30:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, []);`).
- **Linha 32:** Linha em branco para separação visual entre blocos.
- **Linha 33:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`refreshUser();`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [refreshUser]);`).
- **Linha 36:** Linha em branco para separação visual entre blocos.
- **Linha 37:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 38:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setCsrfToken(res.csrfToken);`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setUser(res.user);`).
- **Linha 41:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, []);`).
- **Linha 43:** Linha em branco para separação visual entre blocos.
- **Linha 44:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 45:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setCsrfToken(res.csrfToken);`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setUser(res.user);`).
- **Linha 48:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, []);`).
- **Linha 50:** Linha em branco para separação visual entre blocos.
- **Linha 51:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 52:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 53:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 54:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setUser(null);`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setCsrfToken(null);`).
- **Linha 57:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, []);`).
- **Linha 59:** Linha em branco para separação visual entre blocos.
- **Linha 60:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 61:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AuthContext.Provider value={{ user, loading, login, register, logout, refr`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{children}`).
- **Linha 63:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AuthContext.Provider>`).
- **Linha 64:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 65:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 66:** Linha em branco para separação visual entre blocos.
- **Linha 67:** Declara função ou componente funcional React reutilizável.
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const ctx = useContext(AuthContext);`).
- **Linha 69:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 70:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 71:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 72:** Linha em branco para separação visual entre blocos.
- **Linha 73:** Declara função ou componente funcional React reutilizável.
- **Linha 74:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 75:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 76:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 77:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 78:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/main.tsx`

- **Caminho completo:** `frontend/src/main.tsx`
- **Total de linhas:** 12
- **Finalidade:** Módulo auxiliar de componentes, formatação, tipos ou serviços HTTP do front-end.
- **Dependências:** `react`, `react-dom/client`, `./App`
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Renderizado pelo React/Vite dentro da árvore de componentes da aplicação web.

### Código numerado

```tsx
   1 | import React from 'react';
   2 | import ReactDOM from 'react-dom/client';
   3 | import './styles/tokens.css';
   4 | import './styles/global.css';
   5 | import { App } from './App';
   6 | 
   7 | ReactDOM.createRoot(document.getElementById('root')!).render(
   8 |   <React.StrictMode>
   9 |     <App />
  10 |   </React.StrictMode>
  11 | );
  12 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `react-dom/client` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `./styles/tokens.css` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `./styles/global.css` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `./App` para uso neste arquivo.
- **Linha 6:** Linha em branco para separação visual entre blocos.
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ReactDOM.createRoot(document.getElementById('root')!).render(`).
- **Linha 8:** Elemento JSX estruturando a interface semântica e acessível do componente (`<React.StrictMode>`).
- **Linha 9:** Elemento JSX estruturando a interface semântica e acessível do componente (`<App />`).
- **Linha 10:** Elemento JSX estruturando a interface semântica e acessível do componente (`</React.StrictMode>`).
- **Linha 11:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 12:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/routes/ProtectedRoute.tsx`

- **Caminho completo:** `frontend/src/routes/ProtectedRoute.tsx`
- **Total de linhas:** 33
- **Finalidade:** Guarda rotas privadas no cliente verificando autenticação e perfil autorizado (complemento visual ao RBAC do servidor).
- **Dependências:** `react`, `react-router-dom`, `../contexts/AuthContext`, `../types`, `../components/Feedback`
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Renderizado pelo React/Vite dentro da árvore de componentes da aplicação web.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 12 | `ProtectedRoute` | Não | `{ allowedRoles, children }: ProtectedRouteProps` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React from 'react';
   2 | import { Navigate } from 'react-router-dom';
   3 | import { getHomePathForRole, useAuth } from '../contexts/AuthContext';
   4 | import { PerfilUsuario } from '../types';
   5 | import { LoadingState } from '../components/Feedback';
   6 | 
   7 | interface ProtectedRouteProps {
   8 |   allowedRoles: PerfilUsuario[];
   9 |   children: React.ReactNode;
  10 | }
  11 | 
  12 | export function ProtectedRoute({ allowedRoles, children }: ProtectedRouteProps) {
  13 |   const { user, loading } = useAuth();
  14 | 
  15 |   if (loading) {
  16 |     return (
  17 |       <div style={{ padding: 40 }}>
  18 |         <LoadingState message="Verificando sessão..." />
  19 |       </div>
  20 |     );
  21 |   }
  22 | 
  23 |   if (!user) {
  24 |     return <Navigate to="/login" replace />;
  25 |   }
  26 | 
  27 |   if (!allowedRoles.includes(user.perfil)) {
  28 |     return <Navigate to={getHomePathForRole(user.perfil)} replace />;
  29 |   }
  30 | 
  31 |   return <>{children}</>;
  32 | }
  33 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `react-router-dom` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../contexts/AuthContext` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../components/Feedback` para uso neste arquivo.
- **Linha 6:** Linha em branco para separação visual entre blocos.
- **Linha 7:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`allowedRoles: PerfilUsuario[];`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`children: React.ReactNode;`).
- **Linha 10:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 11:** Linha em branco para separação visual entre blocos.
- **Linha 12:** Declara função ou componente funcional React reutilizável.
- **Linha 13:** Consome o contexto global `AuthContext` para acessar o usuário autenticado e funções de sessão.
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 16:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 17:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div style={{ padding: 40 }}>`).
- **Linha 18:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Verificando sessão..." />`).
- **Linha 19:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 20:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 21:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 22:** Linha em branco para separação visual entre blocos.
- **Linha 23:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 24:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 25:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 26:** Linha em branco para separação visual entre blocos.
- **Linha 27:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 28:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 29:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 32:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 33:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/services/admin.service.ts`

- **Caminho completo:** `frontend/src/services/admin.service.ts`
- **Total de linhas:** 87
- **Finalidade:** Módulo auxiliar de componentes, formatação, tipos ou serviços HTTP do front-end.
- **Dependências:** `./api`, `../types`
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Código numerado

```ts
   1 | import { apiRequest } from './api';
   2 | import { AuditLog, Booking, ComplaintItem, InstructorDocument, PaymentItem, UserProfile } from '../types';
   3 | 
   4 | export interface AdminInstructorItem {
   5 |   id: number;
   6 |   usuario_id: number;
   7 |   nome: string;
   8 |   email: string;
   9 |   telefone: string;
  10 |   municipio: string;
  11 |   uf: string;
  12 |   status_validacao: 'PENDENTE' | 'APROVADO' | 'CORRECAO_SOLICITADA' | 'RECUSADO';
  13 |   preco_hora: number;
  14 |   nota_media: number;
  15 |   total_avaliacoes: number;
  16 |   regiao_atuacao: string;
  17 |   autorizacao_numero: string | null;
  18 |   autorizacao_validade: string | null;
  19 |   justificativa_validacao: string | null;
  20 |   validado_em: string | null;
  21 |   criado_em: string;
  22 |   total_documentos: number;
  23 |   total_veiculos: number;
  24 |   documentos: InstructorDocument[];
  25 | }
  26 | 
  27 | export const adminService = {
  28 |   async dashboard() {
  29 |     return apiRequest<{
  30 |       indicadores: {
  31 |         instrutores_ativos: number;
  32 |         instrutores_pendentes: number;
  33 |         total_candidatos: number;
  34 |         aulas_confirmadas: number;
  35 |         aulas_concluidas: number;
  36 |         denuncias_abertas: number;
  37 |         volume_demo_confirmado: number;
  38 |       };
  39 |       fila_validacao: AdminInstructorItem[];
  40 |       denuncias_recentes: ComplaintItem[];
  41 |       auditoria_recente: AuditLog[];
  42 |     }>('/admin/dashboard');
  43 |   },
  44 |   async listInstructors(status?: string) {
  45 |     const qs = status ? `?status=${encodeURIComponent(status)}` : '';
  46 |     return apiRequest<{ instrutores: AdminInstructorItem[] }>(`/admin/instrutores${qs}`);
  47 |   },
  48 |   async decideInstructor(
  49 |     id: number,
  50 |     payload: { status_validacao: string; justificativa: string }
  51 |   ) {
  52 |     return apiRequest<{ instrutor: AdminInstructorItem }>(`/admin/instrutores/${id}/validacao`, {
  53 |       method: 'PATCH',
  54 |       body: JSON.stringify(payload),
  55 |     });
  56 |   },
  57 |   async listUsers(perfil?: string) {
  58 |     const qs = perfil ? `?perfil=${encodeURIComponent(perfil)}` : '';
  59 |     return apiRequest<{ usuarios: UserProfile[] }>(`/admin/usuarios${qs}`);
  60 |   },
  61 |   async listBookings(status?: string) {
  62 |     const qs = status ? `?status=${encodeURIComponent(status)}` : '';
  63 |     return apiRequest<{ agendamentos: Booking[] }>(`/admin/agendamentos${qs}`);
  64 |   },
  65 |   async listPayments(status?: string) {
  66 |     const qs = status ? `?status=${encodeURIComponent(status)}` : '';
  67 |     return apiRequest<{ pagamentos: PaymentItem[] }>(`/admin/pagamentos${qs}`);
  68 |   },
  69 |   async listComplaints(status?: string) {
  70 |     const qs = status ? `?status=${encodeURIComponent(status)}` : '';
  71 |     return apiRequest<{ denuncias: ComplaintItem[] }>(`/admin/denuncias${qs}`);
  72 |   },
  73 |   async decideComplaint(id: number, payload: { status: string; justificativa_admin: string }) {
  74 |     return apiRequest<{ denuncia: ComplaintItem }>(`/admin/denuncias/${id}`, {
  75 |       method: 'PATCH',
  76 |       body: JSON.stringify(payload),
  77 |     });
  78 |   },
  79 |   async listAudit(params?: { entidade?: string; acao?: string; limit?: number }) {
  80 |     const qs = new URLSearchParams();
  81 |     if (params?.entidade) qs.set('entidade', params.entidade);
  82 |     if (params?.acao) qs.set('acao', params.acao);
  83 |     if (params?.limit) qs.set('limit', String(params.limit));
  84 |     return apiRequest<{ auditoria: AuditLog[] }>(`/admin/auditoria?${qs.toString()}`);
  85 |   },
  86 | };
  87 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `./api` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number;`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`usuario_id: number;`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: string;`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: string;`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: string;`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: string;`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: string;`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_validacao: 'PENDENTE' | 'APROVADO' | 'CORRECAO_SOLICITADA' | 'RECUSADO';`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora: number;`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nota_media: number;`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`total_avaliacoes: number;`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atuacao: string;`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_numero: string | null;`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_validade: string | null;`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa_validacao: string | null;`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`validado_em: string | null;`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`criado_em: string;`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`total_documentos: number;`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`total_veiculos: number;`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`documentos: InstructorDocument[];`).
- **Linha 25:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 26:** Linha em branco para separação visual entre blocos.
- **Linha 27:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async dashboard() {`).
- **Linha 29:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`indicadores: {`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutores_ativos: number;`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutores_pendentes: number;`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`total_candidatos: number;`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aulas_confirmadas: number;`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aulas_concluidas: number;`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`denuncias_abertas: number;`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`volume_demo_confirmado: number;`).
- **Linha 38:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fila_validacao: AdminInstructorItem[];`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`denuncias_recentes: ComplaintItem[];`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`auditoria_recente: AuditLog[];`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}>('/admin/dashboard');`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async listInstructors(status?: string) {`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const qs = status ? `?status=${encodeURIComponent(status)}` : '';`).
- **Linha 46:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async decideInstructor(`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number,`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`payload: { status_validacao: string; justificativa: string }`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 52:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'PATCH',`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify(payload),`).
- **Linha 55:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async listUsers(perfil?: string) {`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const qs = perfil ? `?perfil=${encodeURIComponent(perfil)}` : '';`).
- **Linha 59:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async listBookings(status?: string) {`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const qs = status ? `?status=${encodeURIComponent(status)}` : '';`).
- **Linha 63:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async listPayments(status?: string) {`).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const qs = status ? `?status=${encodeURIComponent(status)}` : '';`).
- **Linha 67:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async listComplaints(status?: string) {`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const qs = status ? `?status=${encodeURIComponent(status)}` : '';`).
- **Linha 71:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async decideComplaint(id: number, payload: { status: string; justificativa_admin`).
- **Linha 74:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'PATCH',`).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify(payload),`).
- **Linha 77:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async listAudit(params?: { entidade?: string; acao?: string; limit?: number }) {`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const qs = new URLSearchParams();`).
- **Linha 81:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 82:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 83:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 84:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 86:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 87:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/services/api.ts`

- **Caminho completo:** `frontend/src/services/api.ts`
- **Total de linhas:** 84
- **Finalidade:** Centraliza chamadas `fetch` com `credentials: include`, injeção automática do header `X-CSRF-Token` e tratamento de `ApiError`.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 16 | `setCsrfToken` | Não | `token?: string \| null` | `inferido pelo TypeScript` |
| 20 | `readCookie` | Não | `name: string` | `string \| null` |
| 26 | `getCsrfToken` | Não | `sem parâmetros` | `string \| null` |

### Código numerado

```ts
   1 | export class ApiError extends Error {
   2 |   public readonly status: number;
   3 |   public readonly code?: string;
   4 |   public readonly details?: unknown;
   5 | 
   6 |   constructor(message: string, status: number, code?: string, details?: unknown) {
   7 |     super(message);
   8 |     this.status = status;
   9 |     this.code = code;
  10 |     this.details = details;
  11 |   }
  12 | }
  13 | 
  14 | let cachedCsrfToken: string | null = null;
  15 | 
  16 | export function setCsrfToken(token?: string | null) {
  17 |   if (token) cachedCsrfToken = token;
  18 | }
  19 | 
  20 | function readCookie(name: string): string | null {
  21 |   const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  22 |   const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${escaped}=([^;]*)`));
  23 |   return match ? decodeURIComponent(match[1]) : null;
  24 | }
  25 | 
  26 | export function getCsrfToken(): string | null {
  27 |   return readCookie('autoconecta_csrf') || cachedCsrfToken;
  28 | }
  29 | 
  30 | export async function apiRequest<T>(
  31 |   path: string,
  32 |   options: RequestInit = {}
  33 | ): Promise<T> {
  34 |   const method = (options.method || 'GET').toUpperCase();
  35 |   const headers = new Headers(options.headers || {});
  36 | 
  37 |   const isFormData = options.body instanceof FormData;
  38 |   if (!isFormData && options.body && !headers.has('Content-Type')) {
  39 |     headers.set('Content-Type', 'application/json');
  40 |   }
  41 | 
  42 |   if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
  43 |     const csrf = getCsrfToken();
  44 |     if (csrf) {
  45 |       headers.set('X-CSRF-Token', csrf);
  46 |     }
  47 |   }
  48 | 
  49 |   const response = await fetch(`/api${path}`, {
  50 |     ...options,
  51 |     method,
  52 |     headers,
  53 |     credentials: 'include',
  54 |   });
  55 | 
  56 |   const text = await response.text();
  57 |   let data: Record<string, unknown> | null = null;
  58 |   if (text) {
  59 |     try {
  60 |       data = JSON.parse(text);
  61 |     } catch {
  62 |       data = null;
  63 |     }
  64 |   }
  65 | 
  66 |   if (!response.ok) {
  67 |     const message =
  68 |       (data && typeof data.error === 'string' && data.error) ||
  69 |       `Erro HTTP ${response.status} ao comunicar com a API.`;
  70 |     throw new ApiError(
  71 |       message,
  72 |       response.status,
  73 |       data && typeof data.code === 'string' ? data.code : undefined,
  74 |       data?.details
  75 |     );
  76 |   }
  77 | 
  78 |   if (data && typeof data.csrfToken === 'string') {
  79 |     setCsrfToken(data.csrfToken);
  80 |   }
  81 | 
  82 |   return data as T;
  83 | }
  84 | 
```

### Explicação linha por linha

- **Linha 1:** Declara classe TypeScript encapsulando estado e comportamento especializado.
- **Linha 2:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`public readonly status: number;`).
- **Linha 3:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`public readonly code?: string;`).
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`public readonly details?: unknown;`).
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`constructor(message: string, status: number, code?: string, details?: unknown) {`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`super(message);`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`this.status = status;`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`this.code = code;`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`this.details = details;`).
- **Linha 11:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 12:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 13:** Linha em branco para separação visual entre blocos.
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let cachedCsrfToken: string | null = null;`).
- **Linha 15:** Linha em branco para separação visual entre blocos.
- **Linha 16:** Declara função ou componente funcional React reutilizável.
- **Linha 17:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 18:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 19:** Linha em branco para separação visual entre blocos.
- **Linha 20:** Declara função ou componente funcional React reutilizável.
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${escaped}=([^;]*)`))`).
- **Linha 23:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 24:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 25:** Linha em branco para separação visual entre blocos.
- **Linha 26:** Declara função ou componente funcional React reutilizável.
- **Linha 27:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 28:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 29:** Linha em branco para separação visual entre blocos.
- **Linha 30:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path: string,`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`options: RequestInit = {}`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<T> {`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const method = (options.method || 'GET').toUpperCase();`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const headers = new Headers(options.headers || {});`).
- **Linha 36:** Linha em branco para separação visual entre blocos.
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const isFormData = options.body instanceof FormData;`).
- **Linha 38:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`headers.set('Content-Type', 'application/json');`).
- **Linha 40:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 41:** Linha em branco para separação visual entre blocos.
- **Linha 42:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const csrf = getCsrfToken();`).
- **Linha 44:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`headers.set('X-CSRF-Token', csrf);`).
- **Linha 46:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 47:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 48:** Linha em branco para separação visual entre blocos.
- **Linha 49:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`...options,`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method,`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`headers,`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`credentials: 'include',`).
- **Linha 54:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 55:** Linha em branco para separação visual entre blocos.
- **Linha 56:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let data: Record<string, unknown> | null = null;`).
- **Linha 58:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 59:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 60:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 61:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data = null;`).
- **Linha 63:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 64:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 65:** Linha em branco para separação visual entre blocos.
- **Linha 66:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const message =`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(data && typeof data.error === 'string' && data.error) ||`).
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``Erro HTTP ${response.status} ao comunicar com a API.`;`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`throw new ApiError(`).
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`message,`).
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`response.status,`).
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data && typeof data.code === 'string' ? data.code : undefined,`).
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data?.details`).
- **Linha 75:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 76:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 77:** Linha em branco para separação visual entre blocos.
- **Linha 78:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setCsrfToken(data.csrfToken);`).
- **Linha 80:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 81:** Linha em branco para separação visual entre blocos.
- **Linha 82:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 83:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 84:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/services/auth.service.ts`

- **Caminho completo:** `frontend/src/services/auth.service.ts`
- **Total de linhas:** 49
- **Finalidade:** Módulo auxiliar de componentes, formatação, tipos ou serviços HTTP do front-end.
- **Dependências:** `./api`, `../types`
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Código numerado

```ts
   1 | import { apiRequest } from './api';
   2 | import { UserProfile } from '../types';
   3 | 
   4 | export interface RegisterPayload {
   5 |   nome: string;
   6 |   email: string;
   7 |   telefone: string;
   8 |   municipio: string;
   9 |   uf: string;
  10 |   perfil: 'CANDIDATO' | 'INSTRUTOR';
  11 |   senha: string;
  12 |   confirmarSenha: string;
  13 |   objetivo?: string;
  14 |   categoria?: string;
  15 |   preco_hora?: number;
  16 |   regiao_atuacao?: string;
  17 |   autorizacao_numero?: string;
  18 |   autorizacao_validade?: string;
  19 |   bio?: string;
  20 |   aceitaTermos: boolean;
  21 | }
  22 | 
  23 | export const authService = {
  24 |   async login(email: string, senha: string) {
  25 |     return apiRequest<{ user: UserProfile; csrfToken: string }>('/auth/login', {
  26 |       method: 'POST',
  27 |       body: JSON.stringify({ email, senha }),
  28 |     });
  29 |   },
  30 |   async register(payload: RegisterPayload) {
  31 |     return apiRequest<{ user: UserProfile; csrfToken: string }>('/auth/register', {
  32 |       method: 'POST',
  33 |       body: JSON.stringify(payload),
  34 |     });
  35 |   },
  36 |   async logout() {
  37 |     return apiRequest<{ message: string }>('/auth/logout', { method: 'POST' });
  38 |   },
  39 |   async me() {
  40 |     return apiRequest<{ user: UserProfile; csrfToken?: string }>('/auth/me');
  41 |   },
  42 |   async updateMyProfile(payload: Record<string, unknown>) {
  43 |     return apiRequest<{ user: UserProfile }>('/usuarios/me', {
  44 |       method: 'PATCH',
  45 |       body: JSON.stringify(payload),
  46 |     });
  47 |   },
  48 | };
  49 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `./api` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: string;`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: string;`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: string;`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: string;`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: string;`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: 'CANDIDATO' | 'INSTRUTOR';`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`senha: string;`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`confirmarSenha: string;`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`objetivo?: string;`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`categoria?: string;`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora?: number;`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atuacao?: string;`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_numero?: string;`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_validade?: string;`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bio?: string;`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aceitaTermos: boolean;`).
- **Linha 21:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 22:** Linha em branco para separação visual entre blocos.
- **Linha 23:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async login(email: string, senha: string) {`).
- **Linha 25:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'POST',`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify({ email, senha }),`).
- **Linha 28:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async register(payload: RegisterPayload) {`).
- **Linha 31:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'POST',`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify(payload),`).
- **Linha 34:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async logout() {`).
- **Linha 37:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async me() {`).
- **Linha 40:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async updateMyProfile(payload: Record<string, unknown>) {`).
- **Linha 43:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'PATCH',`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify(payload),`).
- **Linha 46:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 48:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 49:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/services/booking.service.ts`

- **Caminho completo:** `frontend/src/services/booking.service.ts`
- **Total de linhas:** 134
- **Finalidade:** Módulo auxiliar de componentes, formatação, tipos ou serviços HTTP do front-end.
- **Dependências:** `./api`, `../types`
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Código numerado

```ts
   1 | import { apiRequest } from './api';
   2 | import { Booking, ComplaintItem, LessonLog, MessageItem, PaymentItem, Review } from '../types';
   3 | 
   4 | export const bookingService = {
   5 |   async list(status?: string) {
   6 |     const qs = status ? `?status=${encodeURIComponent(status)}` : '';
   7 |     return apiRequest<{ agendamentos: Booking[] }>(`/agendamentos${qs}`);
   8 |   },
   9 |   async getById(id: number) {
  10 |     return apiRequest<{ agendamento: Booking }>(`/agendamentos/${id}`);
  11 |   },
  12 |   async create(payload: {
  13 |     instrutor_id: number;
  14 |     veiculo_id?: number | null;
  15 |     data_hora: string;
  16 |     duracao_minutos: number;
  17 |     tipo_servico: string;
  18 |     ponto_encontro: string;
  19 |   }) {
  20 |     return apiRequest<{ agendamento: Booking }>('/agendamentos', {
  21 |       method: 'POST',
  22 |       body: JSON.stringify(payload),
  23 |     });
  24 |   },
  25 |   async updateStatus(id: number, acao: 'CONFIRMAR' | 'RECUSAR' | 'CANCELAR', motivo?: string) {
  26 |     return apiRequest<{ agendamento: Booking }>(`/agendamentos/${id}/status`, {
  27 |       method: 'PATCH',
  28 |       body: JSON.stringify({ acao, motivo }),
  29 |     });
  30 |   },
  31 |   async proposeReschedule(id: number, nova_data_hora: string, motivo: string) {
  32 |     return apiRequest<{ agendamento: Booking }>(`/agendamentos/${id}/reagendar`, {
  33 |       method: 'POST',
  34 |       body: JSON.stringify({ nova_data_hora, motivo }),
  35 |     });
  36 |   },
  37 |   async respondReschedule(id: number, decisao: 'ACEITAR' | 'RECUSAR', motivo?: string) {
  38 |     return apiRequest<{ agendamento: Booking }>(`/agendamentos/${id}/responder-reagendamento`, {
  39 |       method: 'POST',
  40 |       body: JSON.stringify({ decisao, motivo }),
  41 |     });
  42 |   },
  43 |   async startLesson(id: number, hora_inicio_real?: string) {
  44 |     return apiRequest<{ registro: LessonLog }>(`/agendamentos/${id}/iniciar`, {
  45 |       method: 'POST',
  46 |       body: JSON.stringify({ hora_inicio_real }),
  47 |     });
  48 |   },
  49 |   async completeLesson(
  50 |     id: number,
  51 |     payload: {
  52 |       hora_inicio_real?: string;
  53 |       hora_fim_real: string;
  54 |       exercicios: string;
  55 |       pontos_melhoria: string;
  56 |       observacoes?: string;
  57 |     }
  58 |   ) {
  59 |     return apiRequest<{ registro: LessonLog }>(`/agendamentos/${id}/concluir`, {
  60 |       method: 'POST',
  61 |       body: JSON.stringify(payload),
  62 |     });
  63 |   },
  64 |   async listLessonLogs() {
  65 |     return apiRequest<{ registros: LessonLog[] }>('/registros-aula');
  66 |   },
  67 |   async createPayment(agendamentoId: number, meio_pagamento: 'PIX_DEMO' | 'CARTAO_DEMO' | 'BOLETO_DEMO') {
  68 |     return apiRequest<{ pagamento: PaymentItem }>(`/agendamentos/${agendamentoId}/pagamento`, {
  69 |       method: 'POST',
  70 |       body: JSON.stringify({ meio_pagamento }),
  71 |     });
  72 |   },
  73 |   async listPayments(status?: string) {
  74 |     const qs = status ? `?status=${encodeURIComponent(status)}` : '';
  75 |     return apiRequest<{
  76 |       items: PaymentItem[];
  77 |       resumo: {
  78 |         receita_bruta: number;
  79 |         total_taxas: number;
  80 |         valor_liquido: number;
  81 |         total_pendente: number;
  82 |         qtd_confirmados: number;
  83 |         qtd_pendentes: number;
  84 |         qtd_recusados: number;
  85 |       } | null;
  86 |       demo_mode: boolean;
  87 |       percentual_taxa: number;
  88 |     }>(`/pagamentos${qs}`);
  89 |   },
  90 |   async simulatePayment(
  91 |     paymentId: number,
  92 |     evento: 'CONFIRMAR' | 'RECUSAR' | 'CANCELAR' | 'ESTORNAR',
  93 |     evento_idempotencia?: string
  94 |   ) {
  95 |     return apiRequest<{ idempotentReplay: boolean; payment: PaymentItem }>(
  96 |       `/pagamentos/${paymentId}/simular`,
  97 |       {
  98 |         method: 'POST',
  99 |         body: JSON.stringify({ evento, evento_idempotencia }),
 100 |       }
 101 |     );
 102 |   },
 103 |   async createReview(agendamentoId: number, nota: number, comentario: string) {
 104 |     return apiRequest<{ avaliacao: Review }>(`/agendamentos/${agendamentoId}/avaliacao`, {
 105 |       method: 'POST',
 106 |       body: JSON.stringify({ nota, comentario }),
 107 |     });
 108 |   },
 109 |   async listMyReviews() {
 110 |     return apiRequest<{ avaliacoes: Review[] }>('/avaliacoes/minhas');
 111 |   },
 112 |   async listMessages(agendamentoId: number) {
 113 |     return apiRequest<{
 114 |       agendamento: { id: number; status: string; data_hora: string; candidato_nome: string; instrutor_nome: string };
 115 |       mensagens: MessageItem[];
 116 |     }>(`/agendamentos/${agendamentoId}/mensagens`);
 117 |   },
 118 |   async sendMessage(agendamentoId: number, conteudo: string) {
 119 |     return apiRequest<{ mensagem: MessageItem }>(`/agendamentos/${agendamentoId}/mensagens`, {
 120 |       method: 'POST',
 121 |       body: JSON.stringify({ conteudo }),
 122 |     });
 123 |   },
 124 |   async listComplaints() {
 125 |     return apiRequest<{ denuncias: ComplaintItem[] }>('/denuncias');
 126 |   },
 127 |   async createComplaint(payload: { agendamento_id?: number | null; motivo: string; descricao: string }) {
 128 |     return apiRequest<{ denuncia: ComplaintItem }>('/denuncias', {
 129 |       method: 'POST',
 130 |       body: JSON.stringify(payload),
 131 |     });
 132 |   },
 133 | };
 134 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `./api` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async list(status?: string) {`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const qs = status ? `?status=${encodeURIComponent(status)}` : '';`).
- **Linha 7:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async getById(id: number) {`).
- **Linha 10:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async create(payload: {`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_id: number;`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculo_id?: number | null;`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora: string;`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`duracao_minutos: number;`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico: string;`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ponto_encontro: string;`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}) {`).
- **Linha 20:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'POST',`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify(payload),`).
- **Linha 23:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async updateStatus(id: number, acao: 'CONFIRMAR' | 'RECUSAR' | 'CANCELAR', motiv`).
- **Linha 26:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'PATCH',`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify({ acao, motivo }),`).
- **Linha 29:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async proposeReschedule(id: number, nova_data_hora: string, motivo: string) {`).
- **Linha 32:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'POST',`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify({ nova_data_hora, motivo }),`).
- **Linha 35:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async respondReschedule(id: number, decisao: 'ACEITAR' | 'RECUSAR', motivo?: str`).
- **Linha 38:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'POST',`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify({ decisao, motivo }),`).
- **Linha 41:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async startLesson(id: number, hora_inicio_real?: string) {`).
- **Linha 44:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'POST',`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify({ hora_inicio_real }),`).
- **Linha 47:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async completeLesson(`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number,`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`payload: {`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_inicio_real?: string;`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_fim_real: string;`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`exercicios: string;`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pontos_melhoria: string;`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacoes?: string;`).
- **Linha 57:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 59:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'POST',`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify(payload),`).
- **Linha 62:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async listLessonLogs() {`).
- **Linha 65:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async createPayment(agendamentoId: number, meio_pagamento: 'PIX_DEMO' | 'CARTAO_`).
- **Linha 68:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'POST',`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify({ meio_pagamento }),`).
- **Linha 71:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async listPayments(status?: string) {`).
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const qs = status ? `?status=${encodeURIComponent(status)}` : '';`).
- **Linha 75:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`items: PaymentItem[];`).
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`resumo: {`).
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`receita_bruta: number;`).
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`total_taxas: number;`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`valor_liquido: number;`).
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`total_pendente: number;`).
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`qtd_confirmados: number;`).
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`qtd_pendentes: number;`).
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`qtd_recusados: number;`).
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} | null;`).
- **Linha 86:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`demo_mode: boolean;`).
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`percentual_taxa: number;`).
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}>(`/pagamentos${qs}`);`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 90:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async simulatePayment(`).
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`paymentId: number,`).
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`evento: 'CONFIRMAR' | 'RECUSAR' | 'CANCELAR' | 'ESTORNAR',`).
- **Linha 93:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`evento_idempotencia?: string`).
- **Linha 94:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 95:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``/pagamentos/${paymentId}/simular`,`).
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'POST',`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify({ evento, evento_idempotencia }),`).
- **Linha 100:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 101:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async createReview(agendamentoId: number, nota: number, comentario: string) {`).
- **Linha 104:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'POST',`).
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify({ nota, comentario }),`).
- **Linha 107:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async listMyReviews() {`).
- **Linha 110:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 111:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 112:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async listMessages(agendamentoId: number) {`).
- **Linha 113:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 114:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamento: { id: number; status: string; data_hora: string; candidato_nome: st`).
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`mensagens: MessageItem[];`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}>(`/agendamentos/${agendamentoId}/mensagens`);`).
- **Linha 117:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 118:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async sendMessage(agendamentoId: number, conteudo: string) {`).
- **Linha 119:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'POST',`).
- **Linha 121:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify({ conteudo }),`).
- **Linha 122:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 123:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 124:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async listComplaints() {`).
- **Linha 125:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 126:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async createComplaint(payload: { agendamento_id?: number | null; motivo: string;`).
- **Linha 128:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 129:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'POST',`).
- **Linha 130:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify(payload),`).
- **Linha 131:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 132:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 133:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 134:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/services/instructor.service.ts`

- **Caminho completo:** `frontend/src/services/instructor.service.ts`
- **Total de linhas:** 92
- **Finalidade:** Módulo auxiliar de componentes, formatação, tipos ou serviços HTTP do front-end.
- **Dependências:** `./api`, `../types`
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Código numerado

```ts
   1 | import { apiRequest } from './api';
   2 | import { Availability, InstructorCard, InstructorDetail, InstructorDocument, Vehicle } from '../types';
   3 | 
   4 | export interface SearchInstructorsQuery {
   5 |   q?: string;
   6 |   municipio?: string;
   7 |   uf?: string;
   8 |   precoMax?: string;
   9 |   notaMin?: string;
  10 |   cambio?: string;
  11 |   diaSemana?: string;
  12 |   ordenar?: string;
  13 |   lat?: number;
  14 |   lng?: number;
  15 | }
  16 | 
  17 | export const instructorService = {
  18 |   async search(params: SearchInstructorsQuery) {
  19 |     const qs = new URLSearchParams();
  20 |     Object.entries(params).forEach(([k, v]) => {
  21 |       if (v !== undefined && v !== null && String(v).trim() !== '') {
  22 |         qs.set(k, String(v));
  23 |       }
  24 |     });
  25 |     return apiRequest<{ instrutores: InstructorCard[] }>(`/instrutores?${qs.toString()}`);
  26 |   },
  27 |   async getPublicProfile(id: number) {
  28 |     return apiRequest<{ instrutor: InstructorDetail }>(`/instrutores/${id}`);
  29 |   },
  30 |   async getSlots(id: number, data: string, duracao = 60) {
  31 |     return apiRequest<{
  32 |       instrutor_id: number;
  33 |       data: string;
  34 |       slots: Array<{ hora_inicio: string; hora_fim: string; disponivel: boolean }>;
  35 |     }>(`/instrutores/${id}/disponibilidade?data=${encodeURIComponent(data)}&duracao=${duracao}`);
  36 |   },
  37 |   async updateMyProfessionalProfile(payload: Record<string, unknown>) {
  38 |     return apiRequest<{ instrutor: Record<string, unknown> }>('/instrutores/me', {
  39 |       method: 'PATCH',
  40 |       body: JSON.stringify(payload),
  41 |     });
  42 |   },
  43 |   async listVehicles() {
  44 |     return apiRequest<{ veiculos: Vehicle[] }>('/veiculos');
  45 |   },
  46 |   async createVehicle(payload: Record<string, unknown>) {
  47 |     return apiRequest<{ veiculo: Vehicle }>('/veiculos', {
  48 |       method: 'POST',
  49 |       body: JSON.stringify(payload),
  50 |     });
  51 |   },
  52 |   async updateVehicle(id: number, payload: Record<string, unknown>) {
  53 |     return apiRequest<{ veiculo: Vehicle }>(`/veiculos/${id}`, {
  54 |       method: 'PATCH',
  55 |       body: JSON.stringify(payload),
  56 |     });
  57 |   },
  58 |   async deleteVehicle(id: number) {
  59 |     return apiRequest<{ message: string }>(`/veiculos/${id}`, { method: 'DELETE' });
  60 |   },
  61 |   async listAvailabilities() {
  62 |     return apiRequest<{ disponibilidades: Availability[] }>('/disponibilidades');
  63 |   },
  64 |   async createAvailability(payload: Record<string, unknown>) {
  65 |     return apiRequest<{ disponibilidade: Availability }>('/disponibilidades', {
  66 |       method: 'POST',
  67 |       body: JSON.stringify(payload),
  68 |     });
  69 |   },
  70 |   async updateAvailability(id: number, payload: Record<string, unknown>) {
  71 |     return apiRequest<{ disponibilidade: Availability }>(`/disponibilidades/${id}`, {
  72 |       method: 'PATCH',
  73 |       body: JSON.stringify(payload),
  74 |     });
  75 |   },
  76 |   async deleteAvailability(id: number) {
  77 |     return apiRequest<{ message: string }>(`/disponibilidades/${id}`, { method: 'DELETE' });
  78 |   },
  79 |   async listDocuments() {
  80 |     return apiRequest<{ documentos: InstructorDocument[] }>('/documentos');
  81 |   },
  82 |   async uploadDocument(tipo: string, file: File) {
  83 |     const fd = new FormData();
  84 |     fd.append('tipo', tipo);
  85 |     fd.append('arquivo', file);
  86 |     return apiRequest<{ documento: InstructorDocument }>('/documentos', {
  87 |       method: 'POST',
  88 |       body: fd,
  89 |     });
  90 |   },
  91 | };
  92 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `./api` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`q?: string;`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio?: string;`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf?: string;`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`precoMax?: string;`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`notaMin?: string;`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cambio?: string;`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`diaSemana?: string;`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ordenar?: string;`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`lat?: number;`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`lng?: number;`).
- **Linha 15:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 16:** Linha em branco para separação visual entre blocos.
- **Linha 17:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async search(params: SearchInstructorsQuery) {`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const qs = new URLSearchParams();`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Object.entries(params).forEach(([k, v]) => {`).
- **Linha 21:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`qs.set(k, String(v));`).
- **Linha 23:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 24:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 25:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async getPublicProfile(id: number) {`).
- **Linha 28:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async getSlots(id: number, data: string, duracao = 60) {`).
- **Linha 31:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_id: number;`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data: string;`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`slots: Array<{ hora_inicio: string; hora_fim: string; disponivel: boolean }>;`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}>(`/instrutores/${id}/disponibilidade?data=${encodeURIComponent(data)}&duracao=`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async updateMyProfessionalProfile(payload: Record<string, unknown>) {`).
- **Linha 38:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'PATCH',`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify(payload),`).
- **Linha 41:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async listVehicles() {`).
- **Linha 44:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async createVehicle(payload: Record<string, unknown>) {`).
- **Linha 47:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'POST',`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify(payload),`).
- **Linha 50:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async updateVehicle(id: number, payload: Record<string, unknown>) {`).
- **Linha 53:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'PATCH',`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify(payload),`).
- **Linha 56:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async deleteVehicle(id: number) {`).
- **Linha 59:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async listAvailabilities() {`).
- **Linha 62:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async createAvailability(payload: Record<string, unknown>) {`).
- **Linha 65:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'POST',`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify(payload),`).
- **Linha 68:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async updateAvailability(id: number, payload: Record<string, unknown>) {`).
- **Linha 71:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'PATCH',`).
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: JSON.stringify(payload),`).
- **Linha 74:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async deleteAvailability(id: number) {`).
- **Linha 77:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async listDocuments() {`).
- **Linha 80:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async uploadDocument(tipo: string, file: File) {`).
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const fd = new FormData();`).
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fd.append('tipo', tipo);`).
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fd.append('arquivo', file);`).
- **Linha 86:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method: 'POST',`).
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: fd,`).
- **Linha 89:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 90:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 91:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 92:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/styles/global.css`

- **Caminho completo:** `frontend/src/styles/global.css`
- **Total de linhas:** 869
- **Finalidade:** Define estilos globais responsivos (desktop sidebar 232px, mobile bottom bar, tabelas, formulários, `<dialog>` nativo e chat).
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```css
   1 | *,
   2 | *::before,
   3 | *::after {
   4 |   box-sizing: border-box;
   5 | }
   6 | 
   7 | html {
   8 |   color-scheme: dark;
   9 |   background: var(--bg-base);
  10 | }
  11 | 
  12 | body {
  13 |   margin: 0;
  14 |   background: var(--bg-base);
  15 |   color: var(--text-primary);
  16 |   font-family: var(--font-sans);
  17 |   font-size: 14px;
  18 |   line-height: 1.5;
  19 |   -webkit-font-smoothing: antialiased;
  20 |   overflow-x: hidden;
  21 | }
  22 | 
  23 | h1,
  24 | h2,
  25 | h3,
  26 | h4,
  27 | p {
  28 |   margin: 0;
  29 | }
  30 | 
  31 | h1 {
  32 |   font-size: clamp(1.5rem, 2.2vw, 2rem);
  33 |   line-height: 1.15;
  34 |   letter-spacing: -0.02em;
  35 | }
  36 | 
  37 | h2 {
  38 |   font-size: 1.2rem;
  39 |   letter-spacing: -0.015em;
  40 | }
  41 | 
  42 | h3 {
  43 |   font-size: 0.96rem;
  44 | }
  45 | 
  46 | a {
  47 |   color: var(--accent);
  48 |   text-decoration: none;
  49 | }
  50 | 
  51 | a:hover {
  52 |   text-decoration: underline;
  53 | }
  54 | 
  55 | small,
  56 | .muted {
  57 |   color: var(--text-secondary);
  58 | }
  59 | 
  60 | small {
  61 |   font-size: 12px;
  62 | }
  63 | 
  64 | .yellow {
  65 |   color: var(--accent);
  66 | }
  67 | 
  68 | .green {
  69 |   color: var(--ok-text);
  70 | }
  71 | 
  72 | .red {
  73 |   color: var(--err-text);
  74 | }
  75 | 
  76 | .number {
  77 |   font-variant-numeric: tabular-nums;
  78 | }
  79 | 
  80 | /* Acessibilidade */
  81 | :focus-visible {
  82 |   outline: 2px solid var(--accent);
  83 |   outline-offset: 2px;
  84 | }
  85 | 
  86 | .visually-hidden {
  87 |   position: absolute;
  88 |   clip-path: inset(50%);
  89 |   overflow: hidden;
  90 |   width: 1px;
  91 |   height: 1px;
  92 |   margin: -1px;
  93 |   padding: 0;
  94 |   border: 0;
  95 |   white-space: nowrap;
  96 | }
  97 | 
  98 | /* Utilitários de layout */
  99 | .row {
 100 |   display: flex;
 101 |   align-items: center;
 102 |   gap: 12px;
 103 |   flex-wrap: wrap;
 104 | }
 105 | 
 106 | .row-nowrap {
 107 |   display: flex;
 108 |   align-items: center;
 109 |   gap: 12px;
 110 | }
 111 | 
 112 | .between {
 113 |   justify-content: space-between;
 114 | }
 115 | 
 116 | .stack {
 117 |   display: grid;
 118 |   gap: 14px;
 119 | }
 120 | 
 121 | .stack-sm {
 122 |   display: grid;
 123 |   gap: 8px;
 124 | }
 125 | 
 126 | .grid {
 127 |   display: grid;
 128 |   gap: 16px;
 129 | }
 130 | 
 131 | .g2 {
 132 |   grid-template-columns: repeat(2, minmax(0, 1fr));
 133 | }
 134 | 
 135 | .g3 {
 136 |   grid-template-columns: repeat(3, minmax(0, 1fr));
 137 | }
 138 | 
 139 | .g4 {
 140 |   grid-template-columns: repeat(4, minmax(0, 1fr));
 141 | }
 142 | 
 143 | .g-asym {
 144 |   grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
 145 | }
 146 | 
 147 | .section {
 148 |   margin-block: 20px 14px;
 149 | }
 150 | 
 151 | .line {
 152 |   height: 1px;
 153 |   background: var(--border-subtle);
 154 |   margin-block: 12px;
 155 | }
 156 | 
 157 | .spacer {
 158 |   flex: 1;
 159 | }
 160 | 
 161 | /* Painéis e superfícies */
 162 | .panel {
 163 |   background: var(--bg-panel);
 164 |   border: 1px solid var(--border-panel);
 165 |   border-radius: var(--radius-lg);
 166 |   padding: 18px;
 167 | }
 168 | 
 169 | .panel-compact {
 170 |   background: var(--bg-panel);
 171 |   border: 1px solid var(--border-panel);
 172 |   border-radius: var(--radius-md);
 173 |   padding: 14px;
 174 | }
 175 | 
 176 | .metric {
 177 |   font-size: 1.75rem;
 178 |   font-weight: 700;
 179 |   letter-spacing: -0.02em;
 180 |   margin-top: 6px;
 181 |   font-variant-numeric: tabular-nums;
 182 | }
 183 | 
 184 | .eyebrow {
 185 |   font-size: 10px;
 186 |   text-transform: uppercase;
 187 |   letter-spacing: 1.5px;
 188 |   color: var(--text-secondary);
 189 |   font-weight: 700;
 190 | }
 191 | 
 192 | /* Botões */
 193 | .btn {
 194 |   display: inline-flex;
 195 |   align-items: center;
 196 |   justify-content: center;
 197 |   gap: 8px;
 198 |   min-height: 44px;
 199 |   padding: 10px 16px;
 200 |   border-radius: var(--radius-md);
 201 |   border: 1px solid transparent;
 202 |   background: var(--accent);
 203 |   color: var(--accent-text);
 204 |   font-family: inherit;
 205 |   font-size: 13px;
 206 |   font-weight: 700;
 207 |   cursor: pointer;
 208 |   white-space: nowrap;
 209 |   transition: background-color 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;
 210 | }
 211 | 
 212 | .btn:hover:not(:disabled) {
 213 |   background: var(--accent-hover);
 214 |   text-decoration: none;
 215 | }
 216 | 
 217 | .btn:disabled {
 218 |   opacity: 0.55;
 219 |   cursor: not-allowed;
 220 | }
 221 | 
 222 | .btn-outline {
 223 |   background: transparent;
 224 |   color: var(--text-primary);
 225 |   border-color: #42444c;
 226 | }
 227 | 
 228 | .btn-outline:hover:not(:disabled) {
 229 |   background: #23252b;
 230 |   border-color: #5b5e69;
 231 | }
 232 | 
 233 | .btn-danger {
 234 |   background: var(--err-bg);
 235 |   color: var(--err-text);
 236 |   border-color: #6b3c3f;
 237 | }
 238 | 
 239 | .btn-danger:hover:not(:disabled) {
 240 |   background: #573336;
 241 | }
 242 | 
 243 | .btn-success {
 244 |   background: var(--ok-bg);
 245 |   color: var(--ok-text);
 246 |   border-color: #2f5b40;
 247 | }
 248 | 
 249 | .btn-success:hover:not(:disabled) {
 250 |   background: #284936;
 251 | }
 252 | 
 253 | .btn-sm {
 254 |   min-height: 36px;
 255 |   padding: 6px 12px;
 256 |   font-size: 12px;
 257 | }
 258 | 
 259 | .btn-block {
 260 |   width: 100%;
 261 | }
 262 | 
 263 | /* Chips de status */
 264 | .chip {
 265 |   display: inline-flex;
 266 |   align-items: center;
 267 |   gap: 5px;
 268 |   padding: 4px 9px;
 269 |   border-radius: 5px;
 270 |   color: var(--accent);
 271 |   background: var(--accent-soft-bg);
 272 |   font-size: 11px;
 273 |   font-weight: 700;
 274 |   white-space: nowrap;
 275 | }
 276 | 
 277 | .chip.ok {
 278 |   color: var(--ok-text);
 279 |   background: var(--ok-bg);
 280 | }
 281 | 
 282 | .chip.gray {
 283 |   color: var(--gray-text);
 284 |   background: var(--gray-bg);
 285 | }
 286 | 
 287 | .chip.red {
 288 |   color: var(--err-text);
 289 |   background: var(--err-bg);
 290 | }
 291 | 
 292 | /* Formulários modernos e acessíveis */
 293 | .form-group {
 294 |   display: flex;
 295 |   flex-direction: column;
 296 |   gap: 6px;
 297 | }
 298 | 
 299 | .form-label {
 300 |   font-size: 12px;
 301 |   font-weight: 600;
 302 |   color: #cfd1d8;
 303 | }
 304 | 
 305 | .field,
 306 | input[type='text'],
 307 | input[type='email'],
 308 | input[type='password'],
 309 | input[type='tel'],
 310 | input[type='number'],
 311 | input[type='date'],
 312 | input[type='time'],
 313 | input[type='datetime-local'],
 314 | input[type='search'],
 315 | select,
 316 | textarea {
 317 |   width: 100%;
 318 |   min-height: 44px;
 319 |   padding: 10px 12px;
 320 |   border: 1px solid var(--border-input);
 321 |   border-radius: var(--radius-md);
 322 |   background: var(--bg-input);
 323 |   color: var(--text-primary);
 324 |   font-family: inherit;
 325 |   font-size: max(14px, 0.95rem);
 326 |   transition: border-color 0.15s ease;
 327 | }
 328 | 
 329 | textarea {
 330 |   min-height: 92px;
 331 |   resize: vertical;
 332 | }
 333 | 
 334 | input:user-invalid,
 335 | select:user-invalid,
 336 | textarea:user-invalid,
 337 | [aria-invalid='true'] {
 338 |   border-color: #e06c75;
 339 | }
 340 | 
 341 | input[type='checkbox'],
 342 | input[type='radio'] {
 343 |   accent-color: var(--accent);
 344 |   width: 18px;
 345 |   height: 18px;
 346 |   cursor: pointer;
 347 | }
 348 | 
 349 | .form-hint {
 350 |   font-size: 11px;
 351 |   color: var(--text-muted);
 352 | }
 353 | 
 354 | .password-wrap {
 355 |   position: relative;
 356 |   display: flex;
 357 |   align-items: center;
 358 | }
 359 | 
 360 | .password-wrap input {
 361 |   padding-right: 48px;
 362 | }
 363 | 
 364 | .password-toggle {
 365 |   position: absolute;
 366 |   right: 4px;
 367 |   min-width: 38px;
 368 |   min-height: 38px;
 369 |   border: 0;
 370 |   background: transparent;
 371 |   color: var(--text-secondary);
 372 |   cursor: pointer;
 373 |   display: grid;
 374 |   place-items: center;
 375 |   border-radius: 6px;
 376 | }
 377 | 
 378 | .password-toggle:hover {
 379 |   color: var(--text-primary);
 380 | }
 381 | 
 382 | /* Avisos e alertas */
 383 | .note {
 384 |   border-left: 3px solid var(--accent);
 385 |   background: var(--bg-note);
 386 |   padding: 10px 12px;
 387 |   border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
 388 |   color: var(--text-note);
 389 |   font-size: 12.5px;
 390 | }
 391 | 
 392 | .alert {
 393 |   padding: 12px 14px;
 394 |   border-radius: var(--radius-md);
 395 |   font-size: 13px;
 396 |   border: 1px solid transparent;
 397 | }
 398 | 
 399 | .alert-error {
 400 |   background: var(--err-bg);
 401 |   color: var(--err-text);
 402 |   border-color: #6b3c3f;
 403 | }
 404 | 
 405 | .alert-success {
 406 |   background: var(--ok-bg);
 407 |   color: var(--ok-text);
 408 |   border-color: #2f5b40;
 409 | }
 410 | 
 411 | /* Avatar */
 412 | .avatar {
 413 |   background: #34363d;
 414 |   color: var(--text-primary);
 415 |   border: 1px solid var(--border-strong);
 416 |   width: 40px;
 417 |   height: 40px;
 418 |   border-radius: 50%;
 419 |   display: grid;
 420 |   place-items: center;
 421 |   font-weight: 700;
 422 |   font-size: 13px;
 423 |   flex-shrink: 0;
 424 | }
 425 | 
 426 | .avatar-lg {
 427 |   width: 56px;
 428 |   height: 56px;
 429 |   font-size: 18px;
 430 |   border: 2px solid var(--accent);
 431 | }
 432 | 
 433 | /* Ícones SVG */
 434 | .ico {
 435 |   width: 19px;
 436 |   height: 19px;
 437 |   stroke: currentColor;
 438 |   fill: none;
 439 |   stroke-width: 1.8;
 440 |   stroke-linecap: round;
 441 |   stroke-linejoin: round;
 442 |   flex-shrink: 0;
 443 | }
 444 | 
 445 | /* Shell Principal Desktop + Mobile */
 446 | .shell {
 447 |   display: grid;
 448 |   grid-template-columns: var(--sidebar-width) minmax(0, 1fr);
 449 |   min-height: 100dvh;
 450 | }
 451 | 
 452 | .side {
 453 |   background: var(--bg-side);
 454 |   border-right: 1px solid var(--border-subtle);
 455 |   padding: 20px 14px;
 456 |   display: flex;
 457 |   flex-direction: column;
 458 |   gap: 18px;
 459 |   position: sticky;
 460 |   top: 0;
 461 |   height: 100dvh;
 462 |   overflow-y: auto;
 463 | }
 464 | 
 465 | .brand-img {
 466 |   width: 176px;
 467 |   height: 48px;
 468 |   object-fit: contain;
 469 |   object-position: left center;
 470 |   display: block;
 471 | }
 472 | 
 473 | .nav {
 474 |   display: grid;
 475 |   gap: 4px;
 476 | }
 477 | 
 478 | .nav-item {
 479 |   display: flex;
 480 |   align-items: center;
 481 |   gap: 11px;
 482 |   min-height: 42px;
 483 |   padding: 9px 12px;
 484 |   border-radius: 7px;
 485 |   color: #b5b6bd;
 486 |   font-size: 13.5px;
 487 |   font-weight: 500;
 488 |   border: 0;
 489 |   background: transparent;
 490 |   cursor: pointer;
 491 |   text-align: left;
 492 |   width: 100%;
 493 |   text-decoration: none;
 494 |   transition: background-color 0.12s ease, color 0.12s ease;
 495 | }
 496 | 
 497 | .nav-item:hover {
 498 |   background: #1c1d22;
 499 |   color: var(--text-primary);
 500 |   text-decoration: none;
 501 | }
 502 | 
 503 | .nav-item.active {
 504 |   background: #332c16;
 505 |   color: var(--accent);
 506 |   font-weight: 700;
 507 |   border-left: 3px solid var(--accent);
 508 |   padding-left: 9px;
 509 | }
 510 | 
 511 | .main-area {
 512 |   min-width: 0;
 513 |   padding: 24px 30px 40px;
 514 | }
 515 | 
 516 | .topbar {
 517 |   display: flex;
 518 |   justify-content: space-between;
 519 |   align-items: center;
 520 |   gap: 12px;
 521 |   padding-bottom: 18px;
 522 |   border-bottom: 1px solid var(--border-subtle);
 523 |   margin-bottom: 22px;
 524 | }
 525 | 
 526 | .mobile-header {
 527 |   display: none;
 528 | }
 529 | 
 530 | .mobile-bottom-nav {
 531 |   display: none;
 532 | }
 533 | 
 534 | /* Tabelas responsivas (Modern Web Guidance) */
 535 | .table-wrapper {
 536 |   overflow-x: auto;
 537 |   max-inline-size: 100%;
 538 |   container-type: inline-size;
 539 | }
 540 | 
 541 | .table {
 542 |   width: 100%;
 543 |   border-collapse: collapse;
 544 |   text-align: left;
 545 |   font-size: 13px;
 546 | }
 547 | 
 548 | .table th {
 549 |   color: #a4a5ac;
 550 |   font-weight: 600;
 551 |   font-size: 11px;
 552 |   letter-spacing: 0.4px;
 553 |   text-transform: uppercase;
 554 |   padding: 11px 10px;
 555 |   border-bottom: 1px solid #383a41;
 556 |   background: var(--bg-panel);
 557 |   position: sticky;
 558 |   top: 0;
 559 | }
 560 | 
 561 | .table td {
 562 |   padding: 13px 10px;
 563 |   border-bottom: 1px solid #2b2d32;
 564 |   vertical-align: middle;
 565 | }
 566 | 
 567 | .table tr:last-child td {
 568 |   border-bottom: 0;
 569 | }
 570 | 
 571 | /* Barra de progresso */
 572 | .bar {
 573 |   height: 7px;
 574 |   background: #33343a;
 575 |   border-radius: 4px;
 576 |   overflow: hidden;
 577 | }
 578 | 
 579 | .bar > span {
 580 |   display: block;
 581 |   height: 100%;
 582 |   background: var(--accent);
 583 |   border-radius: 4px;
 584 | }
 585 | 
 586 | /* Slots e datas */
 587 | .slots-grid {
 588 |   display: grid;
 589 |   grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
 590 |   gap: 8px;
 591 | }
 592 | 
 593 | .slot-btn {
 594 |   min-height: 44px;
 595 |   border: 1px solid #393a42;
 596 |   border-radius: var(--radius-sm);
 597 |   background: var(--bg-input);
 598 |   color: var(--text-primary);
 599 |   font-family: inherit;
 600 |   font-size: 13px;
 601 |   font-weight: 600;
 602 |   cursor: pointer;
 603 | }
 604 | 
 605 | .slot-btn:hover:not(:disabled) {
 606 |   border-color: var(--accent);
 607 | }
 608 | 
 609 | .slot-btn.selected {
 610 |   background: var(--accent);
 611 |   color: var(--accent-text);
 612 |   border-color: var(--accent);
 613 | }
 614 | 
 615 | .slot-btn:disabled {
 616 |   opacity: 0.35;
 617 |   cursor: not-allowed;
 618 |   text-decoration: line-through;
 619 | }
 620 | 
 621 | /* Chat */
 622 | .chat-box {
 623 |   display: flex;
 624 |   flex-direction: column;
 625 |   gap: 10px;
 626 |   max-height: 420px;
 627 |   overflow-y: auto;
 628 |   padding: 12px;
 629 |   background: #141518;
 630 |   border: 1px solid var(--border-subtle);
 631 |   border-radius: var(--radius-md);
 632 | }
 633 | 
 634 | .msg-bubble {
 635 |   padding: 10px 13px;
 636 |   background: var(--bg-msg);
 637 |   border-radius: 10px;
 638 |   max-width: 82%;
 639 |   font-size: 13px;
 640 |   align-self: flex-start;
 641 | }
 642 | 
 643 | .msg-bubble.me {
 644 |   background: var(--bg-msg-me);
 645 |   color: #f6e9a8;
 646 |   align-self: flex-end;
 647 | }
 648 | 
 649 | /* Modal nativo <dialog> (Modern Web Guidance) */
 650 | dialog.ac-dialog {
 651 |   margin: auto;
 652 |   padding: 0;
 653 |   border: 1px solid var(--border-strong);
 654 |   border-radius: var(--radius-lg);
 655 |   background: var(--bg-panel);
 656 |   color: var(--text-primary);
 657 |   width: min(540px, calc(100vw - 28px));
 658 |   max-height: calc(100dvh - 32px);
 659 |   overflow: auto;
 660 | }
 661 | 
 662 | dialog.ac-dialog:modal {
 663 |   overscroll-behavior: contain;
 664 | }
 665 | 
 666 | dialog.ac-dialog::backdrop {
 667 |   background: rgba(8, 9, 11, 0.78);
 668 |   overflow: hidden;
 669 |   overscroll-behavior: contain;
 670 | }
 671 | 
 672 | .ac-dialog-header {
 673 |   display: flex;
 674 |   align-items: center;
 675 |   justify-content: space-between;
 676 |   gap: 12px;
 677 |   padding: 16px 18px;
 678 |   border-bottom: 1px solid var(--border-subtle);
 679 | }
 680 | 
 681 | .ac-dialog-body {
 682 |   padding: 18px;
 683 | }
 684 | 
 685 | /* Auth screen */
 686 | .auth-page {
 687 |   min-height: 100dvh;
 688 |   display: grid;
 689 |   place-items: center;
 690 |   padding: 24px 16px;
 691 |   background:
 692 |     radial-gradient(circle at top center, rgba(255, 202, 22, 0.08), transparent 48%),
 693 |     var(--bg-base);
 694 | }
 695 | 
 696 | .auth-card {
 697 |   width: min(460px, 100%);
 698 |   background: var(--bg-panel);
 699 |   border: 1px solid var(--border-panel);
 700 |   border-radius: 14px;
 701 |   padding: 26px 24px;
 702 | }
 703 | 
 704 | .auth-tabs {
 705 |   display: grid;
 706 |   grid-template-columns: 1fr 1fr;
 707 |   background: #141518;
 708 |   border: 1px solid var(--border-subtle);
 709 |   border-radius: 10px;
 710 |   padding: 4px;
 711 |   gap: 4px;
 712 | }
 713 | 
 714 | .auth-tab {
 715 |   min-height: 40px;
 716 |   border-radius: 7px;
 717 |   display: grid;
 718 |   place-items: center;
 719 |   font-weight: 700;
 720 |   font-size: 13px;
 721 |   color: var(--text-secondary);
 722 |   text-decoration: none;
 723 | }
 724 | 
 725 | .auth-tab.active {
 726 |   background: var(--accent);
 727 |   color: var(--accent-text);
 728 | }
 729 | 
 730 | .auth-tab:hover {
 731 |   text-decoration: none;
 732 | }
 733 | 
 734 | /* Mapa demonstrativo local */
 735 | .demo-map {
 736 |   position: relative;
 737 |   height: 190px;
 738 |   border-radius: var(--radius-lg);
 739 |   border: 1px solid var(--border-panel);
 740 |   background:
 741 |     linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px) 0 0 / 32px 32px,
 742 |     linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px) 0 0 / 32px 32px,
 743 |     #16181e;
 744 |   overflow: hidden;
 745 | }
 746 | 
 747 | .demo-map-pin {
 748 |   position: absolute;
 749 |   transform: translate(-50%, -100%);
 750 |   background: var(--accent);
 751 |   color: var(--accent-text);
 752 |   font-size: 11px;
 753 |   font-weight: 700;
 754 |   padding: 4px 8px;
 755 |   border-radius: 999px;
 756 |   border: 1px solid #101113;
 757 |   cursor: pointer;
 758 |   white-space: nowrap;
 759 | }
 760 | 
 761 | .demo-map-badge {
 762 |   position: absolute;
 763 |   left: 12px;
 764 |   bottom: 10px;
 765 |   background: rgba(16, 17, 19, 0.88);
 766 |   border: 1px solid var(--border-panel);
 767 |   padding: 4px 9px;
 768 |   border-radius: 6px;
 769 |   font-size: 11px;
 770 |   color: var(--text-secondary);
 771 | }
 772 | 
 773 | .foot {
 774 |   margin-top: 28px;
 775 |   padding-top: 14px;
 776 |   border-top: 1px solid var(--border-subtle);
 777 |   font-size: 11.5px;
 778 |   color: var(--text-muted);
 779 | }
 780 | 
 781 | /* Responsividade Tablet / Mobile */
 782 | @media (max-width: 1024px) {
 783 |   .g4 {
 784 |     grid-template-columns: repeat(2, minmax(0, 1fr));
 785 |   }
 786 |   .g3 {
 787 |     grid-template-columns: repeat(2, minmax(0, 1fr));
 788 |   }
 789 |   .g-asym {
 790 |     grid-template-columns: 1fr;
 791 |   }
 792 | }
 793 | 
 794 | @media (max-width: 860px) {
 795 |   .shell {
 796 |     grid-template-columns: 1fr;
 797 |   }
 798 | 
 799 |   .side {
 800 |     display: none;
 801 |   }
 802 | 
 803 |   .mobile-header {
 804 |     display: flex;
 805 |     align-items: center;
 806 |     justify-content: space-between;
 807 |     gap: 10px;
 808 |     padding: 12px 16px;
 809 |     background: var(--bg-side);
 810 |     border-bottom: 1px solid var(--border-subtle);
 811 |     position: sticky;
 812 |     top: 0;
 813 |     z-index: 20;
 814 |   }
 815 | 
 816 |   .mobile-header .brand-img {
 817 |     width: 132px;
 818 |     height: 36px;
 819 |   }
 820 | 
 821 |   .topbar {
 822 |     display: none;
 823 |   }
 824 | 
 825 |   .main-area {
 826 |     padding: 16px 14px 88px;
 827 |   }
 828 | 
 829 |   .g2,
 830 |   .g3,
 831 |   .g4 {
 832 |     grid-template-columns: 1fr;
 833 |   }
 834 | 
 835 |   .mobile-bottom-nav {
 836 |     display: flex;
 837 |     justify-content: space-around;
 838 |     align-items: center;
 839 |     position: fixed;
 840 |     left: 0;
 841 |     right: 0;
 842 |     bottom: 0;
 843 |     background: var(--bg-side);
 844 |     border-top: 1px solid var(--border-subtle);
 845 |     padding: 6px 4px;
 846 |     z-index: 30;
 847 |   }
 848 | 
 849 |   .mobile-bottom-link {
 850 |     display: flex;
 851 |     flex-direction: column;
 852 |     align-items: center;
 853 |     justify-content: center;
 854 |     gap: 3px;
 855 |     min-width: 56px;
 856 |     min-height: 46px;
 857 |     padding: 4px 6px;
 858 |     font-size: 10.5px;
 859 |     color: var(--text-secondary);
 860 |     text-decoration: none;
 861 |     border-radius: 8px;
 862 |   }
 863 | 
 864 |   .mobile-bottom-link.active {
 865 |     color: var(--accent);
 866 |     font-weight: 700;
 867 |   }
 868 | }
 869 | 
```

### Explicação linha por linha

- **Linha 1:** Comentário CSS documentando bloco de estilização.
- **Linha 2:** Comentário CSS documentando bloco de estilização.
- **Linha 3:** Comentário CSS documentando bloco de estilização.
- **Linha 4:** Aplica propriedade visual `box-sizing` conforme identidade AutoConecta.
- **Linha 5:** Fecha o bloco de regras CSS atual.
- **Linha 6:** Linha em branco para separação visual entre blocos.
- **Linha 7:** Abre bloco de estilo para o seletor `html`.
- **Linha 8:** Aplica propriedade visual `color-scheme` conforme identidade AutoConecta.
- **Linha 9:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 10:** Fecha o bloco de regras CSS atual.
- **Linha 11:** Linha em branco para separação visual entre blocos.
- **Linha 12:** Abre bloco de estilo para o seletor `body`.
- **Linha 13:** Aplica propriedade visual `margin` conforme identidade AutoConecta.
- **Linha 14:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 15:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 16:** Aplica propriedade visual `font-family` conforme identidade AutoConecta.
- **Linha 17:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 18:** Aplica propriedade visual `line-height` conforme identidade AutoConecta.
- **Linha 19:** Aplica propriedade visual `-webkit-font-smoothing` conforme identidade AutoConecta.
- **Linha 20:** Aplica propriedade visual `overflow-x` conforme identidade AutoConecta.
- **Linha 21:** Fecha o bloco de regras CSS atual.
- **Linha 22:** Linha em branco para separação visual entre blocos.
- **Linha 23:** Aplica propriedade visual `h1,` conforme identidade AutoConecta.
- **Linha 24:** Aplica propriedade visual `h2,` conforme identidade AutoConecta.
- **Linha 25:** Aplica propriedade visual `h3,` conforme identidade AutoConecta.
- **Linha 26:** Aplica propriedade visual `h4,` conforme identidade AutoConecta.
- **Linha 27:** Abre bloco de estilo para o seletor `p`.
- **Linha 28:** Aplica propriedade visual `margin` conforme identidade AutoConecta.
- **Linha 29:** Fecha o bloco de regras CSS atual.
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Abre bloco de estilo para o seletor `h1`.
- **Linha 32:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 33:** Aplica propriedade visual `line-height` conforme identidade AutoConecta.
- **Linha 34:** Aplica propriedade visual `letter-spacing` conforme identidade AutoConecta.
- **Linha 35:** Fecha o bloco de regras CSS atual.
- **Linha 36:** Linha em branco para separação visual entre blocos.
- **Linha 37:** Abre bloco de estilo para o seletor `h2`.
- **Linha 38:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 39:** Aplica propriedade visual `letter-spacing` conforme identidade AutoConecta.
- **Linha 40:** Fecha o bloco de regras CSS atual.
- **Linha 41:** Linha em branco para separação visual entre blocos.
- **Linha 42:** Abre bloco de estilo para o seletor `h3`.
- **Linha 43:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 44:** Fecha o bloco de regras CSS atual.
- **Linha 45:** Linha em branco para separação visual entre blocos.
- **Linha 46:** Abre bloco de estilo para o seletor `a`.
- **Linha 47:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 48:** Aplica propriedade visual `text-decoration` conforme identidade AutoConecta.
- **Linha 49:** Fecha o bloco de regras CSS atual.
- **Linha 50:** Linha em branco para separação visual entre blocos.
- **Linha 51:** Abre bloco de estilo para o seletor `a:hover`.
- **Linha 52:** Aplica propriedade visual `text-decoration` conforme identidade AutoConecta.
- **Linha 53:** Fecha o bloco de regras CSS atual.
- **Linha 54:** Linha em branco para separação visual entre blocos.
- **Linha 55:** Aplica propriedade visual `small,` conforme identidade AutoConecta.
- **Linha 56:** Abre bloco de estilo para o seletor `.muted`.
- **Linha 57:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 58:** Fecha o bloco de regras CSS atual.
- **Linha 59:** Linha em branco para separação visual entre blocos.
- **Linha 60:** Abre bloco de estilo para o seletor `small`.
- **Linha 61:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 62:** Fecha o bloco de regras CSS atual.
- **Linha 63:** Linha em branco para separação visual entre blocos.
- **Linha 64:** Abre bloco de estilo para o seletor `.yellow`.
- **Linha 65:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 66:** Fecha o bloco de regras CSS atual.
- **Linha 67:** Linha em branco para separação visual entre blocos.
- **Linha 68:** Abre bloco de estilo para o seletor `.green`.
- **Linha 69:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 70:** Fecha o bloco de regras CSS atual.
- **Linha 71:** Linha em branco para separação visual entre blocos.
- **Linha 72:** Abre bloco de estilo para o seletor `.red`.
- **Linha 73:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 74:** Fecha o bloco de regras CSS atual.
- **Linha 75:** Linha em branco para separação visual entre blocos.
- **Linha 76:** Abre bloco de estilo para o seletor `.number`.
- **Linha 77:** Aplica propriedade visual `font-variant-numeric` conforme identidade AutoConecta.
- **Linha 78:** Fecha o bloco de regras CSS atual.
- **Linha 79:** Linha em branco para separação visual entre blocos.
- **Linha 80:** Comentário CSS documentando bloco de estilização.
- **Linha 81:** Abre bloco de estilo para o seletor `:focus-visible`.
- **Linha 82:** Aplica propriedade visual `outline` conforme identidade AutoConecta.
- **Linha 83:** Aplica propriedade visual `outline-offset` conforme identidade AutoConecta.
- **Linha 84:** Fecha o bloco de regras CSS atual.
- **Linha 85:** Linha em branco para separação visual entre blocos.
- **Linha 86:** Abre bloco de estilo para o seletor `.visually-hidden`.
- **Linha 87:** Aplica propriedade visual `position` conforme identidade AutoConecta.
- **Linha 88:** Aplica propriedade visual `clip-path` conforme identidade AutoConecta.
- **Linha 89:** Aplica propriedade visual `overflow` conforme identidade AutoConecta.
- **Linha 90:** Aplica propriedade visual `width` conforme identidade AutoConecta.
- **Linha 91:** Aplica propriedade visual `height` conforme identidade AutoConecta.
- **Linha 92:** Aplica propriedade visual `margin` conforme identidade AutoConecta.
- **Linha 93:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 94:** Aplica propriedade visual `border` conforme identidade AutoConecta.
- **Linha 95:** Aplica propriedade visual `white-space` conforme identidade AutoConecta.
- **Linha 96:** Fecha o bloco de regras CSS atual.
- **Linha 97:** Linha em branco para separação visual entre blocos.
- **Linha 98:** Comentário CSS documentando bloco de estilização.
- **Linha 99:** Abre bloco de estilo para o seletor `.row`.
- **Linha 100:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 101:** Aplica propriedade visual `align-items` conforme identidade AutoConecta.
- **Linha 102:** Aplica propriedade visual `gap` conforme identidade AutoConecta.
- **Linha 103:** Aplica propriedade visual `flex-wrap` conforme identidade AutoConecta.
- **Linha 104:** Fecha o bloco de regras CSS atual.
- **Linha 105:** Linha em branco para separação visual entre blocos.
- **Linha 106:** Abre bloco de estilo para o seletor `.row-nowrap`.
- **Linha 107:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 108:** Aplica propriedade visual `align-items` conforme identidade AutoConecta.
- **Linha 109:** Aplica propriedade visual `gap` conforme identidade AutoConecta.
- **Linha 110:** Fecha o bloco de regras CSS atual.
- **Linha 111:** Linha em branco para separação visual entre blocos.
- **Linha 112:** Abre bloco de estilo para o seletor `.between`.
- **Linha 113:** Aplica propriedade visual `justify-content` conforme identidade AutoConecta.
- **Linha 114:** Fecha o bloco de regras CSS atual.
- **Linha 115:** Linha em branco para separação visual entre blocos.
- **Linha 116:** Abre bloco de estilo para o seletor `.stack`.
- **Linha 117:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 118:** Aplica propriedade visual `gap` conforme identidade AutoConecta.
- **Linha 119:** Fecha o bloco de regras CSS atual.
- **Linha 120:** Linha em branco para separação visual entre blocos.
- **Linha 121:** Abre bloco de estilo para o seletor `.stack-sm`.
- **Linha 122:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 123:** Aplica propriedade visual `gap` conforme identidade AutoConecta.
- **Linha 124:** Fecha o bloco de regras CSS atual.
- **Linha 125:** Linha em branco para separação visual entre blocos.
- **Linha 126:** Abre bloco de estilo para o seletor `.grid`.
- **Linha 127:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 128:** Aplica propriedade visual `gap` conforme identidade AutoConecta.
- **Linha 129:** Fecha o bloco de regras CSS atual.
- **Linha 130:** Linha em branco para separação visual entre blocos.
- **Linha 131:** Abre bloco de estilo para o seletor `.g2`.
- **Linha 132:** Aplica propriedade visual `grid-template-columns` conforme identidade AutoConecta.
- **Linha 133:** Fecha o bloco de regras CSS atual.
- **Linha 134:** Linha em branco para separação visual entre blocos.
- **Linha 135:** Abre bloco de estilo para o seletor `.g3`.
- **Linha 136:** Aplica propriedade visual `grid-template-columns` conforme identidade AutoConecta.
- **Linha 137:** Fecha o bloco de regras CSS atual.
- **Linha 138:** Linha em branco para separação visual entre blocos.
- **Linha 139:** Abre bloco de estilo para o seletor `.g4`.
- **Linha 140:** Aplica propriedade visual `grid-template-columns` conforme identidade AutoConecta.
- **Linha 141:** Fecha o bloco de regras CSS atual.
- **Linha 142:** Linha em branco para separação visual entre blocos.
- **Linha 143:** Abre bloco de estilo para o seletor `.g-asym`.
- **Linha 144:** Aplica propriedade visual `grid-template-columns` conforme identidade AutoConecta.
- **Linha 145:** Fecha o bloco de regras CSS atual.
- **Linha 146:** Linha em branco para separação visual entre blocos.
- **Linha 147:** Abre bloco de estilo para o seletor `.section`.
- **Linha 148:** Aplica propriedade visual `margin-block` conforme identidade AutoConecta.
- **Linha 149:** Fecha o bloco de regras CSS atual.
- **Linha 150:** Linha em branco para separação visual entre blocos.
- **Linha 151:** Abre bloco de estilo para o seletor `.line`.
- **Linha 152:** Aplica propriedade visual `height` conforme identidade AutoConecta.
- **Linha 153:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 154:** Aplica propriedade visual `margin-block` conforme identidade AutoConecta.
- **Linha 155:** Fecha o bloco de regras CSS atual.
- **Linha 156:** Linha em branco para separação visual entre blocos.
- **Linha 157:** Abre bloco de estilo para o seletor `.spacer`.
- **Linha 158:** Aplica propriedade visual `flex` conforme identidade AutoConecta.
- **Linha 159:** Fecha o bloco de regras CSS atual.
- **Linha 160:** Linha em branco para separação visual entre blocos.
- **Linha 161:** Comentário CSS documentando bloco de estilização.
- **Linha 162:** Abre bloco de estilo para o seletor `.panel`.
- **Linha 163:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 164:** Aplica propriedade visual `border` conforme identidade AutoConecta.
- **Linha 165:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 166:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 167:** Fecha o bloco de regras CSS atual.
- **Linha 168:** Linha em branco para separação visual entre blocos.
- **Linha 169:** Abre bloco de estilo para o seletor `.panel-compact`.
- **Linha 170:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 171:** Aplica propriedade visual `border` conforme identidade AutoConecta.
- **Linha 172:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 173:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 174:** Fecha o bloco de regras CSS atual.
- **Linha 175:** Linha em branco para separação visual entre blocos.
- **Linha 176:** Abre bloco de estilo para o seletor `.metric`.
- **Linha 177:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 178:** Aplica propriedade visual `font-weight` conforme identidade AutoConecta.
- **Linha 179:** Aplica propriedade visual `letter-spacing` conforme identidade AutoConecta.
- **Linha 180:** Aplica propriedade visual `margin-top` conforme identidade AutoConecta.
- **Linha 181:** Aplica propriedade visual `font-variant-numeric` conforme identidade AutoConecta.
- **Linha 182:** Fecha o bloco de regras CSS atual.
- **Linha 183:** Linha em branco para separação visual entre blocos.
- **Linha 184:** Abre bloco de estilo para o seletor `.eyebrow`.
- **Linha 185:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 186:** Aplica propriedade visual `text-transform` conforme identidade AutoConecta.
- **Linha 187:** Aplica propriedade visual `letter-spacing` conforme identidade AutoConecta.
- **Linha 188:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 189:** Aplica propriedade visual `font-weight` conforme identidade AutoConecta.
- **Linha 190:** Fecha o bloco de regras CSS atual.
- **Linha 191:** Linha em branco para separação visual entre blocos.
- **Linha 192:** Comentário CSS documentando bloco de estilização.
- **Linha 193:** Abre bloco de estilo para o seletor `.btn`.
- **Linha 194:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 195:** Aplica propriedade visual `align-items` conforme identidade AutoConecta.
- **Linha 196:** Aplica propriedade visual `justify-content` conforme identidade AutoConecta.
- **Linha 197:** Aplica propriedade visual `gap` conforme identidade AutoConecta.
- **Linha 198:** Aplica propriedade visual `min-height` conforme identidade AutoConecta.
- **Linha 199:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 200:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 201:** Aplica propriedade visual `border` conforme identidade AutoConecta.
- **Linha 202:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 203:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 204:** Aplica propriedade visual `font-family` conforme identidade AutoConecta.
- **Linha 205:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 206:** Aplica propriedade visual `font-weight` conforme identidade AutoConecta.
- **Linha 207:** Aplica propriedade visual `cursor` conforme identidade AutoConecta.
- **Linha 208:** Aplica propriedade visual `white-space` conforme identidade AutoConecta.
- **Linha 209:** Aplica propriedade visual `transition` conforme identidade AutoConecta.
- **Linha 210:** Fecha o bloco de regras CSS atual.
- **Linha 211:** Linha em branco para separação visual entre blocos.
- **Linha 212:** Abre bloco de estilo para o seletor `.btn:hover:not(:disabled)`.
- **Linha 213:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 214:** Aplica propriedade visual `text-decoration` conforme identidade AutoConecta.
- **Linha 215:** Fecha o bloco de regras CSS atual.
- **Linha 216:** Linha em branco para separação visual entre blocos.
- **Linha 217:** Abre bloco de estilo para o seletor `.btn:disabled`.
- **Linha 218:** Aplica propriedade visual `opacity` conforme identidade AutoConecta.
- **Linha 219:** Aplica propriedade visual `cursor` conforme identidade AutoConecta.
- **Linha 220:** Fecha o bloco de regras CSS atual.
- **Linha 221:** Linha em branco para separação visual entre blocos.
- **Linha 222:** Abre bloco de estilo para o seletor `.btn-outline`.
- **Linha 223:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 224:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 225:** Aplica propriedade visual `border-color` conforme identidade AutoConecta.
- **Linha 226:** Fecha o bloco de regras CSS atual.
- **Linha 227:** Linha em branco para separação visual entre blocos.
- **Linha 228:** Abre bloco de estilo para o seletor `.btn-outline:hover:not(:disabled)`.
- **Linha 229:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 230:** Aplica propriedade visual `border-color` conforme identidade AutoConecta.
- **Linha 231:** Fecha o bloco de regras CSS atual.
- **Linha 232:** Linha em branco para separação visual entre blocos.
- **Linha 233:** Abre bloco de estilo para o seletor `.btn-danger`.
- **Linha 234:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 235:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 236:** Aplica propriedade visual `border-color` conforme identidade AutoConecta.
- **Linha 237:** Fecha o bloco de regras CSS atual.
- **Linha 238:** Linha em branco para separação visual entre blocos.
- **Linha 239:** Abre bloco de estilo para o seletor `.btn-danger:hover:not(:disabled)`.
- **Linha 240:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 241:** Fecha o bloco de regras CSS atual.
- **Linha 242:** Linha em branco para separação visual entre blocos.
- **Linha 243:** Abre bloco de estilo para o seletor `.btn-success`.
- **Linha 244:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 245:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 246:** Aplica propriedade visual `border-color` conforme identidade AutoConecta.
- **Linha 247:** Fecha o bloco de regras CSS atual.
- **Linha 248:** Linha em branco para separação visual entre blocos.
- **Linha 249:** Abre bloco de estilo para o seletor `.btn-success:hover:not(:disabled)`.
- **Linha 250:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 251:** Fecha o bloco de regras CSS atual.
- **Linha 252:** Linha em branco para separação visual entre blocos.
- **Linha 253:** Abre bloco de estilo para o seletor `.btn-sm`.
- **Linha 254:** Aplica propriedade visual `min-height` conforme identidade AutoConecta.
- **Linha 255:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 256:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 257:** Fecha o bloco de regras CSS atual.
- **Linha 258:** Linha em branco para separação visual entre blocos.
- **Linha 259:** Abre bloco de estilo para o seletor `.btn-block`.
- **Linha 260:** Aplica propriedade visual `width` conforme identidade AutoConecta.
- **Linha 261:** Fecha o bloco de regras CSS atual.
- **Linha 262:** Linha em branco para separação visual entre blocos.
- **Linha 263:** Comentário CSS documentando bloco de estilização.
- **Linha 264:** Abre bloco de estilo para o seletor `.chip`.
- **Linha 265:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 266:** Aplica propriedade visual `align-items` conforme identidade AutoConecta.
- **Linha 267:** Aplica propriedade visual `gap` conforme identidade AutoConecta.
- **Linha 268:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 269:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 270:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 271:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 272:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 273:** Aplica propriedade visual `font-weight` conforme identidade AutoConecta.
- **Linha 274:** Aplica propriedade visual `white-space` conforme identidade AutoConecta.
- **Linha 275:** Fecha o bloco de regras CSS atual.
- **Linha 276:** Linha em branco para separação visual entre blocos.
- **Linha 277:** Abre bloco de estilo para o seletor `.chip.ok`.
- **Linha 278:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 279:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 280:** Fecha o bloco de regras CSS atual.
- **Linha 281:** Linha em branco para separação visual entre blocos.
- **Linha 282:** Abre bloco de estilo para o seletor `.chip.gray`.
- **Linha 283:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 284:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 285:** Fecha o bloco de regras CSS atual.
- **Linha 286:** Linha em branco para separação visual entre blocos.
- **Linha 287:** Abre bloco de estilo para o seletor `.chip.red`.
- **Linha 288:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 289:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 290:** Fecha o bloco de regras CSS atual.
- **Linha 291:** Linha em branco para separação visual entre blocos.
- **Linha 292:** Comentário CSS documentando bloco de estilização.
- **Linha 293:** Abre bloco de estilo para o seletor `.form-group`.
- **Linha 294:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 295:** Aplica propriedade visual `flex-direction` conforme identidade AutoConecta.
- **Linha 296:** Aplica propriedade visual `gap` conforme identidade AutoConecta.
- **Linha 297:** Fecha o bloco de regras CSS atual.
- **Linha 298:** Linha em branco para separação visual entre blocos.
- **Linha 299:** Abre bloco de estilo para o seletor `.form-label`.
- **Linha 300:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 301:** Aplica propriedade visual `font-weight` conforme identidade AutoConecta.
- **Linha 302:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 303:** Fecha o bloco de regras CSS atual.
- **Linha 304:** Linha em branco para separação visual entre blocos.
- **Linha 305:** Aplica propriedade visual `.field,` conforme identidade AutoConecta.
- **Linha 306:** Aplica propriedade visual `input[type='text'],` conforme identidade AutoConecta.
- **Linha 307:** Aplica propriedade visual `input[type='email'],` conforme identidade AutoConecta.
- **Linha 308:** Aplica propriedade visual `input[type='password'],` conforme identidade AutoConecta.
- **Linha 309:** Aplica propriedade visual `input[type='tel'],` conforme identidade AutoConecta.
- **Linha 310:** Aplica propriedade visual `input[type='number'],` conforme identidade AutoConecta.
- **Linha 311:** Aplica propriedade visual `input[type='date'],` conforme identidade AutoConecta.
- **Linha 312:** Aplica propriedade visual `input[type='time'],` conforme identidade AutoConecta.
- **Linha 313:** Aplica propriedade visual `input[type='datetime-local'],` conforme identidade AutoConecta.
- **Linha 314:** Aplica propriedade visual `input[type='search'],` conforme identidade AutoConecta.
- **Linha 315:** Aplica propriedade visual `select,` conforme identidade AutoConecta.
- **Linha 316:** Abre bloco de estilo para o seletor `textarea`.
- **Linha 317:** Aplica propriedade visual `width` conforme identidade AutoConecta.
- **Linha 318:** Aplica propriedade visual `min-height` conforme identidade AutoConecta.
- **Linha 319:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 320:** Aplica propriedade visual `border` conforme identidade AutoConecta.
- **Linha 321:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 322:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 323:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 324:** Aplica propriedade visual `font-family` conforme identidade AutoConecta.
- **Linha 325:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 326:** Aplica propriedade visual `transition` conforme identidade AutoConecta.
- **Linha 327:** Fecha o bloco de regras CSS atual.
- **Linha 328:** Linha em branco para separação visual entre blocos.
- **Linha 329:** Abre bloco de estilo para o seletor `textarea`.
- **Linha 330:** Aplica propriedade visual `min-height` conforme identidade AutoConecta.
- **Linha 331:** Aplica propriedade visual `resize` conforme identidade AutoConecta.
- **Linha 332:** Fecha o bloco de regras CSS atual.
- **Linha 333:** Linha em branco para separação visual entre blocos.
- **Linha 334:** Aplica propriedade visual `input` conforme identidade AutoConecta.
- **Linha 335:** Aplica propriedade visual `select` conforme identidade AutoConecta.
- **Linha 336:** Aplica propriedade visual `textarea` conforme identidade AutoConecta.
- **Linha 337:** Abre bloco de estilo para o seletor `[aria-invalid='true']`.
- **Linha 338:** Aplica propriedade visual `border-color` conforme identidade AutoConecta.
- **Linha 339:** Fecha o bloco de regras CSS atual.
- **Linha 340:** Linha em branco para separação visual entre blocos.
- **Linha 341:** Aplica propriedade visual `input[type='checkbox'],` conforme identidade AutoConecta.
- **Linha 342:** Abre bloco de estilo para o seletor `input[type='radio']`.
- **Linha 343:** Aplica propriedade visual `accent-color` conforme identidade AutoConecta.
- **Linha 344:** Aplica propriedade visual `width` conforme identidade AutoConecta.
- **Linha 345:** Aplica propriedade visual `height` conforme identidade AutoConecta.
- **Linha 346:** Aplica propriedade visual `cursor` conforme identidade AutoConecta.
- **Linha 347:** Fecha o bloco de regras CSS atual.
- **Linha 348:** Linha em branco para separação visual entre blocos.
- **Linha 349:** Abre bloco de estilo para o seletor `.form-hint`.
- **Linha 350:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 351:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 352:** Fecha o bloco de regras CSS atual.
- **Linha 353:** Linha em branco para separação visual entre blocos.
- **Linha 354:** Abre bloco de estilo para o seletor `.password-wrap`.
- **Linha 355:** Aplica propriedade visual `position` conforme identidade AutoConecta.
- **Linha 356:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 357:** Aplica propriedade visual `align-items` conforme identidade AutoConecta.
- **Linha 358:** Fecha o bloco de regras CSS atual.
- **Linha 359:** Linha em branco para separação visual entre blocos.
- **Linha 360:** Abre bloco de estilo para o seletor `.password-wrap input`.
- **Linha 361:** Aplica propriedade visual `padding-right` conforme identidade AutoConecta.
- **Linha 362:** Fecha o bloco de regras CSS atual.
- **Linha 363:** Linha em branco para separação visual entre blocos.
- **Linha 364:** Abre bloco de estilo para o seletor `.password-toggle`.
- **Linha 365:** Aplica propriedade visual `position` conforme identidade AutoConecta.
- **Linha 366:** Aplica propriedade visual `right` conforme identidade AutoConecta.
- **Linha 367:** Aplica propriedade visual `min-width` conforme identidade AutoConecta.
- **Linha 368:** Aplica propriedade visual `min-height` conforme identidade AutoConecta.
- **Linha 369:** Aplica propriedade visual `border` conforme identidade AutoConecta.
- **Linha 370:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 371:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 372:** Aplica propriedade visual `cursor` conforme identidade AutoConecta.
- **Linha 373:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 374:** Aplica propriedade visual `place-items` conforme identidade AutoConecta.
- **Linha 375:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 376:** Fecha o bloco de regras CSS atual.
- **Linha 377:** Linha em branco para separação visual entre blocos.
- **Linha 378:** Abre bloco de estilo para o seletor `.password-toggle:hover`.
- **Linha 379:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 380:** Fecha o bloco de regras CSS atual.
- **Linha 381:** Linha em branco para separação visual entre blocos.
- **Linha 382:** Comentário CSS documentando bloco de estilização.
- **Linha 383:** Abre bloco de estilo para o seletor `.note`.
- **Linha 384:** Aplica propriedade visual `border-left` conforme identidade AutoConecta.
- **Linha 385:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 386:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 387:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 388:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 389:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 390:** Fecha o bloco de regras CSS atual.
- **Linha 391:** Linha em branco para separação visual entre blocos.
- **Linha 392:** Abre bloco de estilo para o seletor `.alert`.
- **Linha 393:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 394:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 395:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 396:** Aplica propriedade visual `border` conforme identidade AutoConecta.
- **Linha 397:** Fecha o bloco de regras CSS atual.
- **Linha 398:** Linha em branco para separação visual entre blocos.
- **Linha 399:** Abre bloco de estilo para o seletor `.alert-error`.
- **Linha 400:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 401:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 402:** Aplica propriedade visual `border-color` conforme identidade AutoConecta.
- **Linha 403:** Fecha o bloco de regras CSS atual.
- **Linha 404:** Linha em branco para separação visual entre blocos.
- **Linha 405:** Abre bloco de estilo para o seletor `.alert-success`.
- **Linha 406:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 407:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 408:** Aplica propriedade visual `border-color` conforme identidade AutoConecta.
- **Linha 409:** Fecha o bloco de regras CSS atual.
- **Linha 410:** Linha em branco para separação visual entre blocos.
- **Linha 411:** Comentário CSS documentando bloco de estilização.
- **Linha 412:** Abre bloco de estilo para o seletor `.avatar`.
- **Linha 413:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 414:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 415:** Aplica propriedade visual `border` conforme identidade AutoConecta.
- **Linha 416:** Aplica propriedade visual `width` conforme identidade AutoConecta.
- **Linha 417:** Aplica propriedade visual `height` conforme identidade AutoConecta.
- **Linha 418:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 419:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 420:** Aplica propriedade visual `place-items` conforme identidade AutoConecta.
- **Linha 421:** Aplica propriedade visual `font-weight` conforme identidade AutoConecta.
- **Linha 422:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 423:** Aplica propriedade visual `flex-shrink` conforme identidade AutoConecta.
- **Linha 424:** Fecha o bloco de regras CSS atual.
- **Linha 425:** Linha em branco para separação visual entre blocos.
- **Linha 426:** Abre bloco de estilo para o seletor `.avatar-lg`.
- **Linha 427:** Aplica propriedade visual `width` conforme identidade AutoConecta.
- **Linha 428:** Aplica propriedade visual `height` conforme identidade AutoConecta.
- **Linha 429:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 430:** Aplica propriedade visual `border` conforme identidade AutoConecta.
- **Linha 431:** Fecha o bloco de regras CSS atual.
- **Linha 432:** Linha em branco para separação visual entre blocos.
- **Linha 433:** Comentário CSS documentando bloco de estilização.
- **Linha 434:** Abre bloco de estilo para o seletor `.ico`.
- **Linha 435:** Aplica propriedade visual `width` conforme identidade AutoConecta.
- **Linha 436:** Aplica propriedade visual `height` conforme identidade AutoConecta.
- **Linha 437:** Aplica propriedade visual `stroke` conforme identidade AutoConecta.
- **Linha 438:** Aplica propriedade visual `fill` conforme identidade AutoConecta.
- **Linha 439:** Aplica propriedade visual `stroke-width` conforme identidade AutoConecta.
- **Linha 440:** Aplica propriedade visual `stroke-linecap` conforme identidade AutoConecta.
- **Linha 441:** Aplica propriedade visual `stroke-linejoin` conforme identidade AutoConecta.
- **Linha 442:** Aplica propriedade visual `flex-shrink` conforme identidade AutoConecta.
- **Linha 443:** Fecha o bloco de regras CSS atual.
- **Linha 444:** Linha em branco para separação visual entre blocos.
- **Linha 445:** Comentário CSS documentando bloco de estilização.
- **Linha 446:** Abre bloco de estilo para o seletor `.shell`.
- **Linha 447:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 448:** Aplica propriedade visual `grid-template-columns` conforme identidade AutoConecta.
- **Linha 449:** Aplica propriedade visual `min-height` conforme identidade AutoConecta.
- **Linha 450:** Fecha o bloco de regras CSS atual.
- **Linha 451:** Linha em branco para separação visual entre blocos.
- **Linha 452:** Abre bloco de estilo para o seletor `.side`.
- **Linha 453:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 454:** Aplica propriedade visual `border-right` conforme identidade AutoConecta.
- **Linha 455:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 456:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 457:** Aplica propriedade visual `flex-direction` conforme identidade AutoConecta.
- **Linha 458:** Aplica propriedade visual `gap` conforme identidade AutoConecta.
- **Linha 459:** Aplica propriedade visual `position` conforme identidade AutoConecta.
- **Linha 460:** Aplica propriedade visual `top` conforme identidade AutoConecta.
- **Linha 461:** Aplica propriedade visual `height` conforme identidade AutoConecta.
- **Linha 462:** Aplica propriedade visual `overflow-y` conforme identidade AutoConecta.
- **Linha 463:** Fecha o bloco de regras CSS atual.
- **Linha 464:** Linha em branco para separação visual entre blocos.
- **Linha 465:** Abre bloco de estilo para o seletor `.brand-img`.
- **Linha 466:** Aplica propriedade visual `width` conforme identidade AutoConecta.
- **Linha 467:** Aplica propriedade visual `height` conforme identidade AutoConecta.
- **Linha 468:** Aplica propriedade visual `object-fit` conforme identidade AutoConecta.
- **Linha 469:** Aplica propriedade visual `object-position` conforme identidade AutoConecta.
- **Linha 470:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 471:** Fecha o bloco de regras CSS atual.
- **Linha 472:** Linha em branco para separação visual entre blocos.
- **Linha 473:** Abre bloco de estilo para o seletor `.nav`.
- **Linha 474:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 475:** Aplica propriedade visual `gap` conforme identidade AutoConecta.
- **Linha 476:** Fecha o bloco de regras CSS atual.
- **Linha 477:** Linha em branco para separação visual entre blocos.
- **Linha 478:** Abre bloco de estilo para o seletor `.nav-item`.
- **Linha 479:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 480:** Aplica propriedade visual `align-items` conforme identidade AutoConecta.
- **Linha 481:** Aplica propriedade visual `gap` conforme identidade AutoConecta.
- **Linha 482:** Aplica propriedade visual `min-height` conforme identidade AutoConecta.
- **Linha 483:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 484:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 485:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 486:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 487:** Aplica propriedade visual `font-weight` conforme identidade AutoConecta.
- **Linha 488:** Aplica propriedade visual `border` conforme identidade AutoConecta.
- **Linha 489:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 490:** Aplica propriedade visual `cursor` conforme identidade AutoConecta.
- **Linha 491:** Aplica propriedade visual `text-align` conforme identidade AutoConecta.
- **Linha 492:** Aplica propriedade visual `width` conforme identidade AutoConecta.
- **Linha 493:** Aplica propriedade visual `text-decoration` conforme identidade AutoConecta.
- **Linha 494:** Aplica propriedade visual `transition` conforme identidade AutoConecta.
- **Linha 495:** Fecha o bloco de regras CSS atual.
- **Linha 496:** Linha em branco para separação visual entre blocos.
- **Linha 497:** Abre bloco de estilo para o seletor `.nav-item:hover`.
- **Linha 498:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 499:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 500:** Aplica propriedade visual `text-decoration` conforme identidade AutoConecta.
- **Linha 501:** Fecha o bloco de regras CSS atual.
- **Linha 502:** Linha em branco para separação visual entre blocos.
- **Linha 503:** Abre bloco de estilo para o seletor `.nav-item.active`.
- **Linha 504:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 505:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 506:** Aplica propriedade visual `font-weight` conforme identidade AutoConecta.
- **Linha 507:** Aplica propriedade visual `border-left` conforme identidade AutoConecta.
- **Linha 508:** Aplica propriedade visual `padding-left` conforme identidade AutoConecta.
- **Linha 509:** Fecha o bloco de regras CSS atual.
- **Linha 510:** Linha em branco para separação visual entre blocos.
- **Linha 511:** Abre bloco de estilo para o seletor `.main-area`.
- **Linha 512:** Aplica propriedade visual `min-width` conforme identidade AutoConecta.
- **Linha 513:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 514:** Fecha o bloco de regras CSS atual.
- **Linha 515:** Linha em branco para separação visual entre blocos.
- **Linha 516:** Abre bloco de estilo para o seletor `.topbar`.
- **Linha 517:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 518:** Aplica propriedade visual `justify-content` conforme identidade AutoConecta.
- **Linha 519:** Aplica propriedade visual `align-items` conforme identidade AutoConecta.
- **Linha 520:** Aplica propriedade visual `gap` conforme identidade AutoConecta.
- **Linha 521:** Aplica propriedade visual `padding-bottom` conforme identidade AutoConecta.
- **Linha 522:** Aplica propriedade visual `border-bottom` conforme identidade AutoConecta.
- **Linha 523:** Aplica propriedade visual `margin-bottom` conforme identidade AutoConecta.
- **Linha 524:** Fecha o bloco de regras CSS atual.
- **Linha 525:** Linha em branco para separação visual entre blocos.
- **Linha 526:** Abre bloco de estilo para o seletor `.mobile-header`.
- **Linha 527:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 528:** Fecha o bloco de regras CSS atual.
- **Linha 529:** Linha em branco para separação visual entre blocos.
- **Linha 530:** Abre bloco de estilo para o seletor `.mobile-bottom-nav`.
- **Linha 531:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 532:** Fecha o bloco de regras CSS atual.
- **Linha 533:** Linha em branco para separação visual entre blocos.
- **Linha 534:** Comentário CSS documentando bloco de estilização.
- **Linha 535:** Abre bloco de estilo para o seletor `.table-wrapper`.
- **Linha 536:** Aplica propriedade visual `overflow-x` conforme identidade AutoConecta.
- **Linha 537:** Aplica propriedade visual `max-inline-size` conforme identidade AutoConecta.
- **Linha 538:** Aplica propriedade visual `container-type` conforme identidade AutoConecta.
- **Linha 539:** Fecha o bloco de regras CSS atual.
- **Linha 540:** Linha em branco para separação visual entre blocos.
- **Linha 541:** Abre bloco de estilo para o seletor `.table`.
- **Linha 542:** Aplica propriedade visual `width` conforme identidade AutoConecta.
- **Linha 543:** Aplica propriedade visual `border-collapse` conforme identidade AutoConecta.
- **Linha 544:** Aplica propriedade visual `text-align` conforme identidade AutoConecta.
- **Linha 545:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 546:** Fecha o bloco de regras CSS atual.
- **Linha 547:** Linha em branco para separação visual entre blocos.
- **Linha 548:** Abre bloco de estilo para o seletor `.table th`.
- **Linha 549:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 550:** Aplica propriedade visual `font-weight` conforme identidade AutoConecta.
- **Linha 551:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 552:** Aplica propriedade visual `letter-spacing` conforme identidade AutoConecta.
- **Linha 553:** Aplica propriedade visual `text-transform` conforme identidade AutoConecta.
- **Linha 554:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 555:** Aplica propriedade visual `border-bottom` conforme identidade AutoConecta.
- **Linha 556:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 557:** Aplica propriedade visual `position` conforme identidade AutoConecta.
- **Linha 558:** Aplica propriedade visual `top` conforme identidade AutoConecta.
- **Linha 559:** Fecha o bloco de regras CSS atual.
- **Linha 560:** Linha em branco para separação visual entre blocos.
- **Linha 561:** Abre bloco de estilo para o seletor `.table td`.
- **Linha 562:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 563:** Aplica propriedade visual `border-bottom` conforme identidade AutoConecta.
- **Linha 564:** Aplica propriedade visual `vertical-align` conforme identidade AutoConecta.
- **Linha 565:** Fecha o bloco de regras CSS atual.
- **Linha 566:** Linha em branco para separação visual entre blocos.
- **Linha 567:** Abre bloco de estilo para o seletor `.table tr:last-child td`.
- **Linha 568:** Aplica propriedade visual `border-bottom` conforme identidade AutoConecta.
- **Linha 569:** Fecha o bloco de regras CSS atual.
- **Linha 570:** Linha em branco para separação visual entre blocos.
- **Linha 571:** Comentário CSS documentando bloco de estilização.
- **Linha 572:** Abre bloco de estilo para o seletor `.bar`.
- **Linha 573:** Aplica propriedade visual `height` conforme identidade AutoConecta.
- **Linha 574:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 575:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 576:** Aplica propriedade visual `overflow` conforme identidade AutoConecta.
- **Linha 577:** Fecha o bloco de regras CSS atual.
- **Linha 578:** Linha em branco para separação visual entre blocos.
- **Linha 579:** Abre bloco de estilo para o seletor `.bar > span`.
- **Linha 580:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 581:** Aplica propriedade visual `height` conforme identidade AutoConecta.
- **Linha 582:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 583:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 584:** Fecha o bloco de regras CSS atual.
- **Linha 585:** Linha em branco para separação visual entre blocos.
- **Linha 586:** Comentário CSS documentando bloco de estilização.
- **Linha 587:** Abre bloco de estilo para o seletor `.slots-grid`.
- **Linha 588:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 589:** Aplica propriedade visual `grid-template-columns` conforme identidade AutoConecta.
- **Linha 590:** Aplica propriedade visual `gap` conforme identidade AutoConecta.
- **Linha 591:** Fecha o bloco de regras CSS atual.
- **Linha 592:** Linha em branco para separação visual entre blocos.
- **Linha 593:** Abre bloco de estilo para o seletor `.slot-btn`.
- **Linha 594:** Aplica propriedade visual `min-height` conforme identidade AutoConecta.
- **Linha 595:** Aplica propriedade visual `border` conforme identidade AutoConecta.
- **Linha 596:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 597:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 598:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 599:** Aplica propriedade visual `font-family` conforme identidade AutoConecta.
- **Linha 600:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 601:** Aplica propriedade visual `font-weight` conforme identidade AutoConecta.
- **Linha 602:** Aplica propriedade visual `cursor` conforme identidade AutoConecta.
- **Linha 603:** Fecha o bloco de regras CSS atual.
- **Linha 604:** Linha em branco para separação visual entre blocos.
- **Linha 605:** Abre bloco de estilo para o seletor `.slot-btn:hover:not(:disabled)`.
- **Linha 606:** Aplica propriedade visual `border-color` conforme identidade AutoConecta.
- **Linha 607:** Fecha o bloco de regras CSS atual.
- **Linha 608:** Linha em branco para separação visual entre blocos.
- **Linha 609:** Abre bloco de estilo para o seletor `.slot-btn.selected`.
- **Linha 610:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 611:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 612:** Aplica propriedade visual `border-color` conforme identidade AutoConecta.
- **Linha 613:** Fecha o bloco de regras CSS atual.
- **Linha 614:** Linha em branco para separação visual entre blocos.
- **Linha 615:** Abre bloco de estilo para o seletor `.slot-btn:disabled`.
- **Linha 616:** Aplica propriedade visual `opacity` conforme identidade AutoConecta.
- **Linha 617:** Aplica propriedade visual `cursor` conforme identidade AutoConecta.
- **Linha 618:** Aplica propriedade visual `text-decoration` conforme identidade AutoConecta.
- **Linha 619:** Fecha o bloco de regras CSS atual.
- **Linha 620:** Linha em branco para separação visual entre blocos.
- **Linha 621:** Comentário CSS documentando bloco de estilização.
- **Linha 622:** Abre bloco de estilo para o seletor `.chat-box`.
- **Linha 623:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 624:** Aplica propriedade visual `flex-direction` conforme identidade AutoConecta.
- **Linha 625:** Aplica propriedade visual `gap` conforme identidade AutoConecta.
- **Linha 626:** Aplica propriedade visual `max-height` conforme identidade AutoConecta.
- **Linha 627:** Aplica propriedade visual `overflow-y` conforme identidade AutoConecta.
- **Linha 628:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 629:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 630:** Aplica propriedade visual `border` conforme identidade AutoConecta.
- **Linha 631:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 632:** Fecha o bloco de regras CSS atual.
- **Linha 633:** Linha em branco para separação visual entre blocos.
- **Linha 634:** Abre bloco de estilo para o seletor `.msg-bubble`.
- **Linha 635:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 636:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 637:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 638:** Aplica propriedade visual `max-width` conforme identidade AutoConecta.
- **Linha 639:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 640:** Aplica propriedade visual `align-self` conforme identidade AutoConecta.
- **Linha 641:** Fecha o bloco de regras CSS atual.
- **Linha 642:** Linha em branco para separação visual entre blocos.
- **Linha 643:** Abre bloco de estilo para o seletor `.msg-bubble.me`.
- **Linha 644:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 645:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 646:** Aplica propriedade visual `align-self` conforme identidade AutoConecta.
- **Linha 647:** Fecha o bloco de regras CSS atual.
- **Linha 648:** Linha em branco para separação visual entre blocos.
- **Linha 649:** Comentário CSS documentando bloco de estilização.
- **Linha 650:** Abre bloco de estilo para o seletor `dialog.ac-dialog`.
- **Linha 651:** Aplica propriedade visual `margin` conforme identidade AutoConecta.
- **Linha 652:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 653:** Aplica propriedade visual `border` conforme identidade AutoConecta.
- **Linha 654:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 655:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 656:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 657:** Aplica propriedade visual `width` conforme identidade AutoConecta.
- **Linha 658:** Aplica propriedade visual `max-height` conforme identidade AutoConecta.
- **Linha 659:** Aplica propriedade visual `overflow` conforme identidade AutoConecta.
- **Linha 660:** Fecha o bloco de regras CSS atual.
- **Linha 661:** Linha em branco para separação visual entre blocos.
- **Linha 662:** Abre bloco de estilo para o seletor `dialog.ac-dialog:modal`.
- **Linha 663:** Aplica propriedade visual `overscroll-behavior` conforme identidade AutoConecta.
- **Linha 664:** Fecha o bloco de regras CSS atual.
- **Linha 665:** Linha em branco para separação visual entre blocos.
- **Linha 666:** Abre bloco de estilo para o seletor `dialog.ac-dialog::backdrop`.
- **Linha 667:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 668:** Aplica propriedade visual `overflow` conforme identidade AutoConecta.
- **Linha 669:** Aplica propriedade visual `overscroll-behavior` conforme identidade AutoConecta.
- **Linha 670:** Fecha o bloco de regras CSS atual.
- **Linha 671:** Linha em branco para separação visual entre blocos.
- **Linha 672:** Abre bloco de estilo para o seletor `.ac-dialog-header`.
- **Linha 673:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 674:** Aplica propriedade visual `align-items` conforme identidade AutoConecta.
- **Linha 675:** Aplica propriedade visual `justify-content` conforme identidade AutoConecta.
- **Linha 676:** Aplica propriedade visual `gap` conforme identidade AutoConecta.
- **Linha 677:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 678:** Aplica propriedade visual `border-bottom` conforme identidade AutoConecta.
- **Linha 679:** Fecha o bloco de regras CSS atual.
- **Linha 680:** Linha em branco para separação visual entre blocos.
- **Linha 681:** Abre bloco de estilo para o seletor `.ac-dialog-body`.
- **Linha 682:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 683:** Fecha o bloco de regras CSS atual.
- **Linha 684:** Linha em branco para separação visual entre blocos.
- **Linha 685:** Comentário CSS documentando bloco de estilização.
- **Linha 686:** Abre bloco de estilo para o seletor `.auth-page`.
- **Linha 687:** Aplica propriedade visual `min-height` conforme identidade AutoConecta.
- **Linha 688:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 689:** Aplica propriedade visual `place-items` conforme identidade AutoConecta.
- **Linha 690:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 691:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 692:** Aplica propriedade visual `radial-gradient(circle at top center, rgba(255, 202, 22, 0.08), transparent 48%),` conforme identidade AutoConecta.
- **Linha 693:** Aplica propriedade visual `var(--bg-base);` conforme identidade AutoConecta.
- **Linha 694:** Fecha o bloco de regras CSS atual.
- **Linha 695:** Linha em branco para separação visual entre blocos.
- **Linha 696:** Abre bloco de estilo para o seletor `.auth-card`.
- **Linha 697:** Aplica propriedade visual `width` conforme identidade AutoConecta.
- **Linha 698:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 699:** Aplica propriedade visual `border` conforme identidade AutoConecta.
- **Linha 700:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 701:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 702:** Fecha o bloco de regras CSS atual.
- **Linha 703:** Linha em branco para separação visual entre blocos.
- **Linha 704:** Abre bloco de estilo para o seletor `.auth-tabs`.
- **Linha 705:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 706:** Aplica propriedade visual `grid-template-columns` conforme identidade AutoConecta.
- **Linha 707:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 708:** Aplica propriedade visual `border` conforme identidade AutoConecta.
- **Linha 709:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 710:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 711:** Aplica propriedade visual `gap` conforme identidade AutoConecta.
- **Linha 712:** Fecha o bloco de regras CSS atual.
- **Linha 713:** Linha em branco para separação visual entre blocos.
- **Linha 714:** Abre bloco de estilo para o seletor `.auth-tab`.
- **Linha 715:** Aplica propriedade visual `min-height` conforme identidade AutoConecta.
- **Linha 716:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 717:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 718:** Aplica propriedade visual `place-items` conforme identidade AutoConecta.
- **Linha 719:** Aplica propriedade visual `font-weight` conforme identidade AutoConecta.
- **Linha 720:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 721:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 722:** Aplica propriedade visual `text-decoration` conforme identidade AutoConecta.
- **Linha 723:** Fecha o bloco de regras CSS atual.
- **Linha 724:** Linha em branco para separação visual entre blocos.
- **Linha 725:** Abre bloco de estilo para o seletor `.auth-tab.active`.
- **Linha 726:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 727:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 728:** Fecha o bloco de regras CSS atual.
- **Linha 729:** Linha em branco para separação visual entre blocos.
- **Linha 730:** Abre bloco de estilo para o seletor `.auth-tab:hover`.
- **Linha 731:** Aplica propriedade visual `text-decoration` conforme identidade AutoConecta.
- **Linha 732:** Fecha o bloco de regras CSS atual.
- **Linha 733:** Linha em branco para separação visual entre blocos.
- **Linha 734:** Comentário CSS documentando bloco de estilização.
- **Linha 735:** Abre bloco de estilo para o seletor `.demo-map`.
- **Linha 736:** Aplica propriedade visual `position` conforme identidade AutoConecta.
- **Linha 737:** Aplica propriedade visual `height` conforme identidade AutoConecta.
- **Linha 738:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 739:** Aplica propriedade visual `border` conforme identidade AutoConecta.
- **Linha 740:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 741:** Aplica propriedade visual `linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px) 0 0 / 32px 32px,` conforme identidade AutoConecta.
- **Linha 742:** Aplica propriedade visual `linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px) 0 0 / 32px 32px,` conforme identidade AutoConecta.
- **Linha 743:** Aplica propriedade visual `#16181e;` conforme identidade AutoConecta.
- **Linha 744:** Aplica propriedade visual `overflow` conforme identidade AutoConecta.
- **Linha 745:** Fecha o bloco de regras CSS atual.
- **Linha 746:** Linha em branco para separação visual entre blocos.
- **Linha 747:** Abre bloco de estilo para o seletor `.demo-map-pin`.
- **Linha 748:** Aplica propriedade visual `position` conforme identidade AutoConecta.
- **Linha 749:** Aplica propriedade visual `transform` conforme identidade AutoConecta.
- **Linha 750:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 751:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 752:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 753:** Aplica propriedade visual `font-weight` conforme identidade AutoConecta.
- **Linha 754:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 755:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 756:** Aplica propriedade visual `border` conforme identidade AutoConecta.
- **Linha 757:** Aplica propriedade visual `cursor` conforme identidade AutoConecta.
- **Linha 758:** Aplica propriedade visual `white-space` conforme identidade AutoConecta.
- **Linha 759:** Fecha o bloco de regras CSS atual.
- **Linha 760:** Linha em branco para separação visual entre blocos.
- **Linha 761:** Abre bloco de estilo para o seletor `.demo-map-badge`.
- **Linha 762:** Aplica propriedade visual `position` conforme identidade AutoConecta.
- **Linha 763:** Aplica propriedade visual `left` conforme identidade AutoConecta.
- **Linha 764:** Aplica propriedade visual `bottom` conforme identidade AutoConecta.
- **Linha 765:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 766:** Aplica propriedade visual `border` conforme identidade AutoConecta.
- **Linha 767:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 768:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 769:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 770:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 771:** Fecha o bloco de regras CSS atual.
- **Linha 772:** Linha em branco para separação visual entre blocos.
- **Linha 773:** Abre bloco de estilo para o seletor `.foot`.
- **Linha 774:** Aplica propriedade visual `margin-top` conforme identidade AutoConecta.
- **Linha 775:** Aplica propriedade visual `padding-top` conforme identidade AutoConecta.
- **Linha 776:** Aplica propriedade visual `border-top` conforme identidade AutoConecta.
- **Linha 777:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 778:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 779:** Fecha o bloco de regras CSS atual.
- **Linha 780:** Linha em branco para separação visual entre blocos.
- **Linha 781:** Comentário CSS documentando bloco de estilização.
- **Linha 782:** Define media query responsiva para adaptação entre desktop, tablet e celular (`@media (max-width: 1024px) {`).
- **Linha 783:** Abre bloco de estilo para o seletor `.g4`.
- **Linha 784:** Aplica propriedade visual `grid-template-columns` conforme identidade AutoConecta.
- **Linha 785:** Fecha o bloco de regras CSS atual.
- **Linha 786:** Abre bloco de estilo para o seletor `.g3`.
- **Linha 787:** Aplica propriedade visual `grid-template-columns` conforme identidade AutoConecta.
- **Linha 788:** Fecha o bloco de regras CSS atual.
- **Linha 789:** Abre bloco de estilo para o seletor `.g-asym`.
- **Linha 790:** Aplica propriedade visual `grid-template-columns` conforme identidade AutoConecta.
- **Linha 791:** Fecha o bloco de regras CSS atual.
- **Linha 792:** Fecha o bloco de regras CSS atual.
- **Linha 793:** Linha em branco para separação visual entre blocos.
- **Linha 794:** Define media query responsiva para adaptação entre desktop, tablet e celular (`@media (max-width: 860px) {`).
- **Linha 795:** Abre bloco de estilo para o seletor `.shell`.
- **Linha 796:** Aplica propriedade visual `grid-template-columns` conforme identidade AutoConecta.
- **Linha 797:** Fecha o bloco de regras CSS atual.
- **Linha 798:** Linha em branco para separação visual entre blocos.
- **Linha 799:** Abre bloco de estilo para o seletor `.side`.
- **Linha 800:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 801:** Fecha o bloco de regras CSS atual.
- **Linha 802:** Linha em branco para separação visual entre blocos.
- **Linha 803:** Abre bloco de estilo para o seletor `.mobile-header`.
- **Linha 804:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 805:** Aplica propriedade visual `align-items` conforme identidade AutoConecta.
- **Linha 806:** Aplica propriedade visual `justify-content` conforme identidade AutoConecta.
- **Linha 807:** Aplica propriedade visual `gap` conforme identidade AutoConecta.
- **Linha 808:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 809:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 810:** Aplica propriedade visual `border-bottom` conforme identidade AutoConecta.
- **Linha 811:** Aplica propriedade visual `position` conforme identidade AutoConecta.
- **Linha 812:** Aplica propriedade visual `top` conforme identidade AutoConecta.
- **Linha 813:** Aplica propriedade visual `z-index` conforme identidade AutoConecta.
- **Linha 814:** Fecha o bloco de regras CSS atual.
- **Linha 815:** Linha em branco para separação visual entre blocos.
- **Linha 816:** Abre bloco de estilo para o seletor `.mobile-header .brand-img`.
- **Linha 817:** Aplica propriedade visual `width` conforme identidade AutoConecta.
- **Linha 818:** Aplica propriedade visual `height` conforme identidade AutoConecta.
- **Linha 819:** Fecha o bloco de regras CSS atual.
- **Linha 820:** Linha em branco para separação visual entre blocos.
- **Linha 821:** Abre bloco de estilo para o seletor `.topbar`.
- **Linha 822:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 823:** Fecha o bloco de regras CSS atual.
- **Linha 824:** Linha em branco para separação visual entre blocos.
- **Linha 825:** Abre bloco de estilo para o seletor `.main-area`.
- **Linha 826:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 827:** Fecha o bloco de regras CSS atual.
- **Linha 828:** Linha em branco para separação visual entre blocos.
- **Linha 829:** Aplica propriedade visual `.g2,` conforme identidade AutoConecta.
- **Linha 830:** Aplica propriedade visual `.g3,` conforme identidade AutoConecta.
- **Linha 831:** Abre bloco de estilo para o seletor `.g4`.
- **Linha 832:** Aplica propriedade visual `grid-template-columns` conforme identidade AutoConecta.
- **Linha 833:** Fecha o bloco de regras CSS atual.
- **Linha 834:** Linha em branco para separação visual entre blocos.
- **Linha 835:** Abre bloco de estilo para o seletor `.mobile-bottom-nav`.
- **Linha 836:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 837:** Aplica propriedade visual `justify-content` conforme identidade AutoConecta.
- **Linha 838:** Aplica propriedade visual `align-items` conforme identidade AutoConecta.
- **Linha 839:** Aplica propriedade visual `position` conforme identidade AutoConecta.
- **Linha 840:** Aplica propriedade visual `left` conforme identidade AutoConecta.
- **Linha 841:** Aplica propriedade visual `right` conforme identidade AutoConecta.
- **Linha 842:** Aplica propriedade visual `bottom` conforme identidade AutoConecta.
- **Linha 843:** Aplica propriedade visual `background` conforme identidade AutoConecta.
- **Linha 844:** Aplica propriedade visual `border-top` conforme identidade AutoConecta.
- **Linha 845:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 846:** Aplica propriedade visual `z-index` conforme identidade AutoConecta.
- **Linha 847:** Fecha o bloco de regras CSS atual.
- **Linha 848:** Linha em branco para separação visual entre blocos.
- **Linha 849:** Abre bloco de estilo para o seletor `.mobile-bottom-link`.
- **Linha 850:** Aplica propriedade visual `display` conforme identidade AutoConecta.
- **Linha 851:** Aplica propriedade visual `flex-direction` conforme identidade AutoConecta.
- **Linha 852:** Aplica propriedade visual `align-items` conforme identidade AutoConecta.
- **Linha 853:** Aplica propriedade visual `justify-content` conforme identidade AutoConecta.
- **Linha 854:** Aplica propriedade visual `gap` conforme identidade AutoConecta.
- **Linha 855:** Aplica propriedade visual `min-width` conforme identidade AutoConecta.
- **Linha 856:** Aplica propriedade visual `min-height` conforme identidade AutoConecta.
- **Linha 857:** Aplica propriedade visual `padding` conforme identidade AutoConecta.
- **Linha 858:** Aplica propriedade visual `font-size` conforme identidade AutoConecta.
- **Linha 859:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 860:** Aplica propriedade visual `text-decoration` conforme identidade AutoConecta.
- **Linha 861:** Aplica propriedade visual `border-radius` conforme identidade AutoConecta.
- **Linha 862:** Fecha o bloco de regras CSS atual.
- **Linha 863:** Linha em branco para separação visual entre blocos.
- **Linha 864:** Abre bloco de estilo para o seletor `.mobile-bottom-link.active`.
- **Linha 865:** Aplica propriedade visual `color` conforme identidade AutoConecta.
- **Linha 866:** Aplica propriedade visual `font-weight` conforme identidade AutoConecta.
- **Linha 867:** Fecha o bloco de regras CSS atual.
- **Linha 868:** Fecha o bloco de regras CSS atual.
- **Linha 869:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/styles/tokens.css`

- **Caminho completo:** `frontend/src/styles/tokens.css`
- **Total de linhas:** 40
- **Finalidade:** Define as variáveis CSS oficiais da identidade visual AutoConecta (preto `#101113`, grafite `#1B1C20`, amarelo `#FFCA16`).
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```css
   1 | :root {
   2 |   /* Paleta oficial AutoConecta (UEPB) */
   3 |   --bg-base: #101113;
   4 |   --bg-side: #131416;
   5 |   --bg-panel: #1b1c20;
   6 |   --bg-panel-hover: #22242a;
   7 |   --bg-input: #151619;
   8 |   --bg-note: #272419;
   9 |   --bg-msg: #292b31;
  10 |   --bg-msg-me: #352e17;
  11 | 
  12 |   --border-subtle: #292b30;
  13 |   --border-panel: #2d2f35;
  14 |   --border-input: #3a3c43;
  15 |   --border-strong: #4b4d56;
  16 | 
  17 |   --accent: #ffca16;
  18 |   --accent-hover: #f0bc0d;
  19 |   --accent-text: #151515;
  20 |   --accent-soft-bg: #342d16;
  21 | 
  22 |   --text-primary: #f2f2f4;
  23 |   --text-secondary: #a5a7ae;
  24 |   --text-muted: #85878e;
  25 |   --text-note: #e1d4a2;
  26 | 
  27 |   --ok-text: #8de0a4;
  28 |   --ok-bg: #20382a;
  29 |   --gray-text: #b8b9c0;
  30 |   --gray-bg: #303138;
  31 |   --err-text: #ffaaa5;
  32 |   --err-bg: #442b2d;
  33 | 
  34 |   --radius-sm: 6px;
  35 |   --radius-md: 8px;
  36 |   --radius-lg: 12px;
  37 |   --sidebar-width: 232px;
  38 |   --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
  39 | }
  40 | 
```

### Explicação linha por linha

- **Linha 1:** Abre bloco de estilo para o seletor `:root`.
- **Linha 2:** Comentário CSS documentando bloco de estilização.
- **Linha 3:** Declara variável CSS (design token) de cor, raio ou tipografia (`--bg-base`).
- **Linha 4:** Declara variável CSS (design token) de cor, raio ou tipografia (`--bg-side`).
- **Linha 5:** Declara variável CSS (design token) de cor, raio ou tipografia (`--bg-panel`).
- **Linha 6:** Declara variável CSS (design token) de cor, raio ou tipografia (`--bg-panel-hover`).
- **Linha 7:** Declara variável CSS (design token) de cor, raio ou tipografia (`--bg-input`).
- **Linha 8:** Declara variável CSS (design token) de cor, raio ou tipografia (`--bg-note`).
- **Linha 9:** Declara variável CSS (design token) de cor, raio ou tipografia (`--bg-msg`).
- **Linha 10:** Declara variável CSS (design token) de cor, raio ou tipografia (`--bg-msg-me`).
- **Linha 11:** Linha em branco para separação visual entre blocos.
- **Linha 12:** Declara variável CSS (design token) de cor, raio ou tipografia (`--border-subtle`).
- **Linha 13:** Declara variável CSS (design token) de cor, raio ou tipografia (`--border-panel`).
- **Linha 14:** Declara variável CSS (design token) de cor, raio ou tipografia (`--border-input`).
- **Linha 15:** Declara variável CSS (design token) de cor, raio ou tipografia (`--border-strong`).
- **Linha 16:** Linha em branco para separação visual entre blocos.
- **Linha 17:** Declara variável CSS (design token) de cor, raio ou tipografia (`--accent`).
- **Linha 18:** Declara variável CSS (design token) de cor, raio ou tipografia (`--accent-hover`).
- **Linha 19:** Declara variável CSS (design token) de cor, raio ou tipografia (`--accent-text`).
- **Linha 20:** Declara variável CSS (design token) de cor, raio ou tipografia (`--accent-soft-bg`).
- **Linha 21:** Linha em branco para separação visual entre blocos.
- **Linha 22:** Declara variável CSS (design token) de cor, raio ou tipografia (`--text-primary`).
- **Linha 23:** Declara variável CSS (design token) de cor, raio ou tipografia (`--text-secondary`).
- **Linha 24:** Declara variável CSS (design token) de cor, raio ou tipografia (`--text-muted`).
- **Linha 25:** Declara variável CSS (design token) de cor, raio ou tipografia (`--text-note`).
- **Linha 26:** Linha em branco para separação visual entre blocos.
- **Linha 27:** Declara variável CSS (design token) de cor, raio ou tipografia (`--ok-text`).
- **Linha 28:** Declara variável CSS (design token) de cor, raio ou tipografia (`--ok-bg`).
- **Linha 29:** Declara variável CSS (design token) de cor, raio ou tipografia (`--gray-text`).
- **Linha 30:** Declara variável CSS (design token) de cor, raio ou tipografia (`--gray-bg`).
- **Linha 31:** Declara variável CSS (design token) de cor, raio ou tipografia (`--err-text`).
- **Linha 32:** Declara variável CSS (design token) de cor, raio ou tipografia (`--err-bg`).
- **Linha 33:** Linha em branco para separação visual entre blocos.
- **Linha 34:** Declara variável CSS (design token) de cor, raio ou tipografia (`--radius-sm`).
- **Linha 35:** Declara variável CSS (design token) de cor, raio ou tipografia (`--radius-md`).
- **Linha 36:** Declara variável CSS (design token) de cor, raio ou tipografia (`--radius-lg`).
- **Linha 37:** Declara variável CSS (design token) de cor, raio ou tipografia (`--sidebar-width`).
- **Linha 38:** Declara variável CSS (design token) de cor, raio ou tipografia (`--font-sans`).
- **Linha 39:** Fecha o bloco de regras CSS atual.
- **Linha 40:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/types/index.ts`

- **Caminho completo:** `frontend/src/types/index.ts`
- **Total de linhas:** 273
- **Finalidade:** Módulo auxiliar de componentes, formatação, tipos ou serviços HTTP do front-end.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | export type PerfilUsuario = 'CANDIDATO' | 'INSTRUTOR' | 'ADMIN';
   2 | 
   3 | export type ObjetivoCandidato =
   4 |   | 'PRIMEIRA_HABILITACAO'
   5 |   | 'REFORCO_EXAME_PRATICO'
   6 |   | 'APRIMORAMENTO_RETOMADA';
   7 | 
   8 | export type CategoriaCNH = 'A' | 'B' | 'AB' | 'C' | 'D' | 'E';
   9 | 
  10 | export type StatusValidacao = 'PENDENTE' | 'APROVADO' | 'CORRECAO_SOLICITADA' | 'RECUSADO';
  11 | 
  12 | export type StatusAgendamento =
  13 |   | 'SOLICITADO'
  14 |   | 'CONFIRMADO'
  15 |   | 'REAGENDAMENTO_PROPOSTO'
  16 |   | 'RECUSADO'
  17 |   | 'CONCLUIDO'
  18 |   | 'CANCELADO';
  19 | 
  20 | export type MeioPagamento = 'PIX_DEMO' | 'CARTAO_DEMO' | 'BOLETO_DEMO';
  21 | 
  22 | export type StatusPagamento =
  23 |   | 'AGUARDANDO_CONFIRMACAO'
  24 |   | 'CONFIRMADO'
  25 |   | 'RECUSADO'
  26 |   | 'CANCELADO'
  27 |   | 'ESTORNADO';
  28 | 
  29 | export type StatusDenuncia = 'ABERTA' | 'EM_ANALISE' | 'RESOLVIDA' | 'ARQUIVADA';
  30 | 
  31 | export interface UserProfile {
  32 |   id: number;
  33 |   nome: string;
  34 |   email: string;
  35 |   telefone: string;
  36 |   municipio: string;
  37 |   uf: string;
  38 |   perfil: PerfilUsuario;
  39 |   status_conta: 'ATIVO' | 'INATIVO' | 'SUSPENSO';
  40 |   criado_em?: string;
  41 |   candidato_id?: number | null;
  42 |   objetivo?: ObjetivoCandidato | null;
  43 |   categoria?: CategoriaCNH | null;
  44 |   instrutor_id?: number | null;
  45 |   status_validacao?: StatusValidacao | null;
  46 |   preco_hora?: number | string | null;
  47 |   nota_media?: number | string | null;
  48 |   total_avaliacoes?: number | null;
  49 |   regiao_atuacao?: string | null;
  50 |   bio?: string | null;
  51 |   autorizacao_numero?: string | null;
  52 |   autorizacao_validade?: string | null;
  53 |   justificativa_validacao?: string | null;
  54 |   aceita_solicitacoes?: number | boolean | null;
  55 |   atende_sem_veiculo?: number | boolean | null;
  56 |   latitude?: number | string | null;
  57 |   longitude?: number | string | null;
  58 | }
  59 | 
  60 | export interface InstructorCard {
  61 |   id: number;
  62 |   usuario_id: number;
  63 |   nome: string;
  64 |   municipio: string;
  65 |   uf: string;
  66 |   status_validacao: StatusValidacao;
  67 |   preco_hora: number;
  68 |   nota_media: number;
  69 |   total_avaliacoes: number;
  70 |   regiao_atuacao: string;
  71 |   bio: string | null;
  72 |   autorizacao_validade: string | null;
  73 |   atende_sem_veiculo: number;
  74 |   latitude: number | string | null;
  75 |   longitude: number | string | null;
  76 |   cambios: string[];
  77 |   veiculos_resumo: string | null;
  78 |   total_horarios: number;
  79 |   verificado: boolean;
  80 |   distancia_km: number | null;
  81 | }
  82 | 
  83 | export interface Vehicle {
  84 |   id: number;
  85 |   instrutor_id: number;
  86 |   modelo: string;
  87 |   ano: number;
  88 |   placa: string;
  89 |   cambio: 'MANUAL' | 'AUTOMATICO';
  90 |   documento_info: string | null;
  91 |   ativo: number;
  92 | }
  93 | 
  94 | export interface Availability {
  95 |   id: number;
  96 |   instrutor_id: number;
  97 |   dia_semana: number;
  98 |   hora_inicio: string;
  99 |   hora_fim: string;
 100 |   regiao_atendimento: string | null;
 101 |   ativo: number;
 102 | }
 103 | 
 104 | export interface Review {
 105 |   id: number;
 106 |   agendamento_id: number;
 107 |   nota: number;
 108 |   comentario: string | null;
 109 |   criado_em: string;
 110 |   candidato_nome?: string;
 111 |   instrutor_nome?: string;
 112 |   tipo_servico?: string;
 113 |   data_hora?: string;
 114 | }
 115 | 
 116 | export interface InstructorDetail extends InstructorCard {
 117 |   apto_receber_solicitacoes: boolean;
 118 |   veiculos: Vehicle[];
 119 |   disponibilidades: Availability[];
 120 |   avaliacoes: Review[];
 121 | }
 122 | 
 123 | export interface Booking {
 124 |   id: number;
 125 |   candidato_id: number;
 126 |   instrutor_id: number;
 127 |   veiculo_id: number | null;
 128 |   data_hora: string;
 129 |   data_hora_fim: string;
 130 |   duracao_minutos: number;
 131 |   tipo_servico: string;
 132 |   ponto_encontro: string;
 133 |   preco_contratado: string | number;
 134 |   status: StatusAgendamento;
 135 |   status_anterior: StatusAgendamento | null;
 136 |   data_hora_proposta: string | null;
 137 |   data_hora_fim_proposta: string | null;
 138 |   proposto_por: 'CANDIDATO' | 'INSTRUTOR' | null;
 139 |   motivo_alteracao: string | null;
 140 |   candidato_usuario_id: number;
 141 |   candidato_nome: string;
 142 |   candidato_telefone: string;
 143 |   candidato_municipio: string;
 144 |   candidato_uf: string;
 145 |   instrutor_usuario_id: number;
 146 |   instrutor_nome: string;
 147 |   instrutor_telefone: string;
 148 |   instrutor_municipio: string;
 149 |   instrutor_uf: string;
 150 |   veiculo_modelo: string | null;
 151 |   veiculo_placa: string | null;
 152 |   veiculo_cambio: string | null;
 153 |   pagamento_id: number | null;
 154 |   pagamento_status: StatusPagamento | null;
 155 |   meio_pagamento: MeioPagamento | null;
 156 |   pagamento_valor_total: string | number | null;
 157 |   taxa_plataforma: string | number | null;
 158 |   valor_liquido: string | number | null;
 159 |   transacao_externa_id: string | null;
 160 |   registro_aula_id: number | null;
 161 |   hora_inicio_real: string | null;
 162 |   hora_fim_real: string | null;
 163 |   exercicios: string | null;
 164 |   pontos_melhoria: string | null;
 165 |   avaliacao_id: number | null;
 166 |   avaliacao_nota: number | null;
 167 |   avaliacao_comentario: string | null;
 168 |   historico?: Array<{
 169 |     id: number;
 170 |     status_anterior: string | null;
 171 |     status_novo: string;
 172 |     data_hora_anterior: string | null;
 173 |     data_hora_nova: string | null;
 174 |     observacao: string | null;
 175 |     criado_em: string;
 176 |     usuario_nome: string;
 177 |   }>;
 178 | }
 179 | 
 180 | export interface PaymentItem {
 181 |   id: number;
 182 |   agendamento_id: number;
 183 |   valor_total: string | number;
 184 |   taxa_plataforma: string | number;
 185 |   valor_liquido: string | number;
 186 |   percentual_taxa: string | number;
 187 |   meio_pagamento: MeioPagamento;
 188 |   status: StatusPagamento;
 189 |   provedor: string;
 190 |   transacao_externa_id: string;
 191 |   demonstrativo: number;
 192 |   confirmado_em: string | null;
 193 |   criado_em: string;
 194 |   agendamento_data_hora: string;
 195 |   agendamento_status: StatusAgendamento;
 196 |   tipo_servico: string;
 197 |   duracao_minutos: number;
 198 |   candidato_nome: string;
 199 |   instrutor_nome: string;
 200 | }
 201 | 
 202 | export interface LessonLog {
 203 |   id: number;
 204 |   agendamento_id: number;
 205 |   hora_inicio_real: string;
 206 |   hora_fim_real: string | null;
 207 |   exercicios: string | null;
 208 |   pontos_melhoria: string | null;
 209 |   observacoes: string | null;
 210 |   concluido_em: string | null;
 211 |   data_hora: string;
 212 |   duracao_minutos: number;
 213 |   tipo_servico: string;
 214 |   ponto_encontro: string;
 215 |   agendamento_status: StatusAgendamento;
 216 |   candidato_nome: string;
 217 |   instrutor_nome: string;
 218 |   avaliacao_id: number | null;
 219 |   avaliacao_nota: number | null;
 220 | }
 221 | 
 222 | export interface MessageItem {
 223 |   id: number;
 224 |   agendamento_id: number;
 225 |   remetente_id: number;
 226 |   remetente_nome: string;
 227 |   remetente_perfil: PerfilUsuario;
 228 |   conteudo: string;
 229 |   data_envio: string;
 230 | }
 231 | 
 232 | export interface InstructorDocument {
 233 |   id: number;
 234 |   instrutor_id: number;
 235 |   tipo: string;
 236 |   status: StatusValidacao;
 237 |   nome_original: string;
 238 |   mime_type: string;
 239 |   tamanho_bytes: number;
 240 |   observacao_admin: string | null;
 241 |   criado_em: string;
 242 | }
 243 | 
 244 | export interface ComplaintItem {
 245 |   id: number;
 246 |   agendamento_id: number | null;
 247 |   autor_id: number;
 248 |   autor_nome: string;
 249 |   autor_perfil: PerfilUsuario;
 250 |   denunciado_id: number | null;
 251 |   denunciado_nome: string | null;
 252 |   motivo: string;
 253 |   descricao: string;
 254 |   status: StatusDenuncia;
 255 |   justificativa_admin: string | null;
 256 |   analisado_por_nome: string | null;
 257 |   analisado_em: string | null;
 258 |   criado_em: string;
 259 | }
 260 | 
 261 | export interface AuditLog {
 262 |   id: number;
 263 |   responsavel_id: number | null;
 264 |   responsavel_nome: string;
 265 |   responsavel_perfil: PerfilUsuario | null;
 266 |   entidade: string;
 267 |   entidade_id: string;
 268 |   acao: string;
 269 |   detalhes: string | null;
 270 |   ip_origem: string | null;
 271 |   data_hora: string;
 272 | }
 273 | 
```

### Explicação linha por linha

- **Linha 1:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 2:** Linha em branco para separação visual entre blocos.
- **Linha 3:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`| 'PRIMEIRA_HABILITACAO'`).
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`| 'REFORCO_EXAME_PRATICO'`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`| 'APRIMORAMENTO_RETOMADA';`).
- **Linha 7:** Linha em branco para separação visual entre blocos.
- **Linha 8:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 9:** Linha em branco para separação visual entre blocos.
- **Linha 10:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 11:** Linha em branco para separação visual entre blocos.
- **Linha 12:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`| 'SOLICITADO'`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`| 'CONFIRMADO'`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`| 'REAGENDAMENTO_PROPOSTO'`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`| 'RECUSADO'`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`| 'CONCLUIDO'`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`| 'CANCELADO';`).
- **Linha 19:** Linha em branco para separação visual entre blocos.
- **Linha 20:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 21:** Linha em branco para separação visual entre blocos.
- **Linha 22:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`| 'AGUARDANDO_CONFIRMACAO'`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`| 'CONFIRMADO'`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`| 'RECUSADO'`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`| 'CANCELADO'`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`| 'ESTORNADO';`).
- **Linha 28:** Linha em branco para separação visual entre blocos.
- **Linha 29:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number;`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: string;`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: string;`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: string;`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: string;`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: string;`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: PerfilUsuario;`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_conta: 'ATIVO' | 'INATIVO' | 'SUSPENSO';`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`criado_em?: string;`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidato_id?: number | null;`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`objetivo?: ObjetivoCandidato | null;`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`categoria?: CategoriaCNH | null;`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_id?: number | null;`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_validacao?: StatusValidacao | null;`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora?: number | string | null;`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nota_media?: number | string | null;`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`total_avaliacoes?: number | null;`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atuacao?: string | null;`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bio?: string | null;`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_numero?: string | null;`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_validade?: string | null;`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa_validacao?: string | null;`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aceita_solicitacoes?: number | boolean | null;`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`atende_sem_veiculo?: number | boolean | null;`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`latitude?: number | string | null;`).
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`longitude?: number | string | null;`).
- **Linha 58:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 59:** Linha em branco para separação visual entre blocos.
- **Linha 60:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number;`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`usuario_id: number;`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: string;`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: string;`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: string;`).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_validacao: StatusValidacao;`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora: number;`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nota_media: number;`).
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`total_avaliacoes: number;`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atuacao: string;`).
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bio: string | null;`).
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_validade: string | null;`).
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`atende_sem_veiculo: number;`).
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`latitude: number | string | null;`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`longitude: number | string | null;`).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cambios: string[];`).
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculos_resumo: string | null;`).
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`total_horarios: number;`).
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`verificado: boolean;`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`distancia_km: number | null;`).
- **Linha 81:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 82:** Linha em branco para separação visual entre blocos.
- **Linha 83:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number;`).
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_id: number;`).
- **Linha 86:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`modelo: string;`).
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ano: number;`).
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placa: string;`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cambio: 'MANUAL' | 'AUTOMATICO';`).
- **Linha 90:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`documento_info: string | null;`).
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ativo: number;`).
- **Linha 92:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 93:** Linha em branco para separação visual entre blocos.
- **Linha 94:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 95:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number;`).
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_id: number;`).
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dia_semana: number;`).
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_inicio: string;`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_fim: string;`).
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atendimento: string | null;`).
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ativo: number;`).
- **Linha 102:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 103:** Linha em branco para separação visual entre blocos.
- **Linha 104:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number;`).
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamento_id: number;`).
- **Linha 107:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nota: number;`).
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`comentario: string | null;`).
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`criado_em: string;`).
- **Linha 110:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidato_nome?: string;`).
- **Linha 111:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_nome?: string;`).
- **Linha 112:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico?: string;`).
- **Linha 113:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora?: string;`).
- **Linha 114:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 115:** Linha em branco para separação visual entre blocos.
- **Linha 116:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 117:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`apto_receber_solicitacoes: boolean;`).
- **Linha 118:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculos: Vehicle[];`).
- **Linha 119:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disponibilidades: Availability[];`).
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`avaliacoes: Review[];`).
- **Linha 121:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 122:** Linha em branco para separação visual entre blocos.
- **Linha 123:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 124:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number;`).
- **Linha 125:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidato_id: number;`).
- **Linha 126:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_id: number;`).
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculo_id: number | null;`).
- **Linha 128:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora: string;`).
- **Linha 129:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora_fim: string;`).
- **Linha 130:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`duracao_minutos: number;`).
- **Linha 131:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico: string;`).
- **Linha 132:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ponto_encontro: string;`).
- **Linha 133:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_contratado: string | number;`).
- **Linha 134:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status: StatusAgendamento;`).
- **Linha 135:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_anterior: StatusAgendamento | null;`).
- **Linha 136:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora_proposta: string | null;`).
- **Linha 137:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora_fim_proposta: string | null;`).
- **Linha 138:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`proposto_por: 'CANDIDATO' | 'INSTRUTOR' | null;`).
- **Linha 139:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo_alteracao: string | null;`).
- **Linha 140:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidato_usuario_id: number;`).
- **Linha 141:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidato_nome: string;`).
- **Linha 142:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidato_telefone: string;`).
- **Linha 143:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidato_municipio: string;`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidato_uf: string;`).
- **Linha 145:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_usuario_id: number;`).
- **Linha 146:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_nome: string;`).
- **Linha 147:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_telefone: string;`).
- **Linha 148:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_municipio: string;`).
- **Linha 149:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_uf: string;`).
- **Linha 150:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculo_modelo: string | null;`).
- **Linha 151:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculo_placa: string | null;`).
- **Linha 152:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculo_cambio: string | null;`).
- **Linha 153:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pagamento_id: number | null;`).
- **Linha 154:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pagamento_status: StatusPagamento | null;`).
- **Linha 155:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meio_pagamento: MeioPagamento | null;`).
- **Linha 156:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pagamento_valor_total: string | number | null;`).
- **Linha 157:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`taxa_plataforma: string | number | null;`).
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`valor_liquido: string | number | null;`).
- **Linha 159:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`transacao_externa_id: string | null;`).
- **Linha 160:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`registro_aula_id: number | null;`).
- **Linha 161:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_inicio_real: string | null;`).
- **Linha 162:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_fim_real: string | null;`).
- **Linha 163:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`exercicios: string | null;`).
- **Linha 164:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pontos_melhoria: string | null;`).
- **Linha 165:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`avaliacao_id: number | null;`).
- **Linha 166:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`avaliacao_nota: number | null;`).
- **Linha 167:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`avaliacao_comentario: string | null;`).
- **Linha 168:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`historico?: Array<{`).
- **Linha 169:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number;`).
- **Linha 170:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_anterior: string | null;`).
- **Linha 171:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_novo: string;`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora_anterior: string | null;`).
- **Linha 173:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora_nova: string | null;`).
- **Linha 174:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacao: string | null;`).
- **Linha 175:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`criado_em: string;`).
- **Linha 176:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`usuario_nome: string;`).
- **Linha 177:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}>;`).
- **Linha 178:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 179:** Linha em branco para separação visual entre blocos.
- **Linha 180:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 181:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number;`).
- **Linha 182:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamento_id: number;`).
- **Linha 183:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`valor_total: string | number;`).
- **Linha 184:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`taxa_plataforma: string | number;`).
- **Linha 185:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`valor_liquido: string | number;`).
- **Linha 186:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`percentual_taxa: string | number;`).
- **Linha 187:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meio_pagamento: MeioPagamento;`).
- **Linha 188:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status: StatusPagamento;`).
- **Linha 189:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`provedor: string;`).
- **Linha 190:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`transacao_externa_id: string;`).
- **Linha 191:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`demonstrativo: number;`).
- **Linha 192:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`confirmado_em: string | null;`).
- **Linha 193:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`criado_em: string;`).
- **Linha 194:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamento_data_hora: string;`).
- **Linha 195:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamento_status: StatusAgendamento;`).
- **Linha 196:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico: string;`).
- **Linha 197:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`duracao_minutos: number;`).
- **Linha 198:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidato_nome: string;`).
- **Linha 199:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_nome: string;`).
- **Linha 200:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 201:** Linha em branco para separação visual entre blocos.
- **Linha 202:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 203:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number;`).
- **Linha 204:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamento_id: number;`).
- **Linha 205:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_inicio_real: string;`).
- **Linha 206:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_fim_real: string | null;`).
- **Linha 207:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`exercicios: string | null;`).
- **Linha 208:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pontos_melhoria: string | null;`).
- **Linha 209:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacoes: string | null;`).
- **Linha 210:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`concluido_em: string | null;`).
- **Linha 211:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora: string;`).
- **Linha 212:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`duracao_minutos: number;`).
- **Linha 213:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico: string;`).
- **Linha 214:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ponto_encontro: string;`).
- **Linha 215:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamento_status: StatusAgendamento;`).
- **Linha 216:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidato_nome: string;`).
- **Linha 217:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_nome: string;`).
- **Linha 218:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`avaliacao_id: number | null;`).
- **Linha 219:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`avaliacao_nota: number | null;`).
- **Linha 220:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 221:** Linha em branco para separação visual entre blocos.
- **Linha 222:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 223:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number;`).
- **Linha 224:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamento_id: number;`).
- **Linha 225:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`remetente_id: number;`).
- **Linha 226:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`remetente_nome: string;`).
- **Linha 227:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`remetente_perfil: PerfilUsuario;`).
- **Linha 228:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conteudo: string;`).
- **Linha 229:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_envio: string;`).
- **Linha 230:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 231:** Linha em branco para separação visual entre blocos.
- **Linha 232:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 233:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number;`).
- **Linha 234:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_id: number;`).
- **Linha 235:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo: string;`).
- **Linha 236:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status: StatusValidacao;`).
- **Linha 237:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome_original: string;`).
- **Linha 238:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`mime_type: string;`).
- **Linha 239:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tamanho_bytes: number;`).
- **Linha 240:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacao_admin: string | null;`).
- **Linha 241:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`criado_em: string;`).
- **Linha 242:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 243:** Linha em branco para separação visual entre blocos.
- **Linha 244:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 245:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number;`).
- **Linha 246:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamento_id: number | null;`).
- **Linha 247:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autor_id: number;`).
- **Linha 248:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autor_nome: string;`).
- **Linha 249:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autor_perfil: PerfilUsuario;`).
- **Linha 250:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`denunciado_id: number | null;`).
- **Linha 251:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`denunciado_nome: string | null;`).
- **Linha 252:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo: string;`).
- **Linha 253:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`descricao: string;`).
- **Linha 254:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status: StatusDenuncia;`).
- **Linha 255:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa_admin: string | null;`).
- **Linha 256:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`analisado_por_nome: string | null;`).
- **Linha 257:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`analisado_em: string | null;`).
- **Linha 258:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`criado_em: string;`).
- **Linha 259:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 260:** Linha em branco para separação visual entre blocos.
- **Linha 261:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 262:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number;`).
- **Linha 263:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavel_id: number | null;`).
- **Linha 264:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavel_nome: string;`).
- **Linha 265:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavel_perfil: PerfilUsuario | null;`).
- **Linha 266:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: string;`).
- **Linha 267:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade_id: string;`).
- **Linha 268:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: string;`).
- **Linha 269:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: string | null;`).
- **Linha 270:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ip_origem: string | null;`).
- **Linha 271:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora: string;`).
- **Linha 272:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 273:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/utils/format.ts`

- **Caminho completo:** `frontend/src/utils/format.ts`
- **Total de linhas:** 78
- **Finalidade:** Módulo auxiliar de componentes, formatação, tipos ou serviços HTTP do front-end.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 1 | `formatCurrency` | Não | `value: number \| string \| null \| undefined` | `string` |
| 6 | `formatDateTime` | Não | `value: string \| null \| undefined` | `string` |
| 20 | `formatDateOnly` | Não | `value: string \| null \| undefined` | `string` |
| 27 | `getInitials` | Não | `name: string \| null \| undefined` | `string` |
| 74 | `toSqlDateString` | Não | `date: Date` | `string` |

### Código numerado

```ts
   1 | export function formatCurrency(value: number | string | null | undefined): string {
   2 |   const num = Number(value || 0);
   3 |   return num.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
   4 | }
   5 | 
   6 | export function formatDateTime(value: string | null | undefined): string {
   7 |   if (!value) return '—';
   8 |   const normalized = value.replace(' ', 'T');
   9 |   const d = new Date(normalized);
  10 |   if (Number.isNaN(d.getTime())) return value;
  11 |   return d.toLocaleString('pt-BR', {
  12 |     day: '2-digit',
  13 |     month: '2-digit',
  14 |     year: 'numeric',
  15 |     hour: '2-digit',
  16 |     minute: '2-digit',
  17 |   });
  18 | }
  19 | 
  20 | export function formatDateOnly(value: string | null | undefined): string {
  21 |   if (!value) return '—';
  22 |   const parts = value.slice(0, 10).split('-');
  23 |   if (parts.length !== 3) return value;
  24 |   return `${parts[2]}/${parts[1]}/${parts[0]}`;
  25 | }
  26 | 
  27 | export function getInitials(name: string | null | undefined): string {
  28 |   if (!name) return 'AC';
  29 |   const parts = name.trim().split(/\s+/);
  30 |   if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  31 |   return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  32 | }
  33 | 
  34 | export const DIAS_SEMANA = [
  35 |   'Domingo',
  36 |   'Segunda-feira',
  37 |   'Terça-feira',
  38 |   'Quarta-feira',
  39 |   'Quinta-feira',
  40 |   'Sexta-feira',
  41 |   'Sábado',
  42 | ];
  43 | 
  44 | export const DIAS_CURTOS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  45 | 
  46 | export const LABELS_SERVICO: Record<string, string> = {
  47 |   AULA_AVULSA: 'Aula prática avulsa',
  48 |   REFORCO_EXAME: 'Reforço para exame prático',
  49 |   DIRECAO_URBANA: 'Direção urbana',
  50 |   BALIZA_MANOBRAS: 'Baliza e manobras',
  51 |   RODOVIA: 'Rodovia e via expressa',
  52 | };
  53 | 
  54 | export const LABELS_OBJETIVO: Record<string, string> = {
  55 |   PRIMEIRA_HABILITACAO: 'Primeira habilitação',
  56 |   REFORCO_EXAME_PRATICO: 'Reforço para exame prático',
  57 |   APRIMORAMENTO_RETOMADA: 'Aprimoramento ou retomada da direção',
  58 | };
  59 | 
  60 | export const LABELS_MEIO_PAGAMENTO: Record<string, string> = {
  61 |   PIX_DEMO: 'Pix demonstrativo',
  62 |   CARTAO_DEMO: 'Cartão demonstrativo',
  63 |   BOLETO_DEMO: 'Boleto demonstrativo',
  64 | };
  65 | 
  66 | export const LABELS_TIPO_DOC: Record<string, string> = {
  67 |   CREDENCIAL_INSTRUTOR: 'Credencial de Instrutor',
  68 |   CNH_PROFISSIONAL: 'CNH Profissional',
  69 |   DOCUMENTO_VEICULO: 'Documento do Veículo (CRLV)',
  70 |   COMPROVANTE_RESIDENCIA: 'Comprovante de Residência',
  71 |   OUTRO: 'Outro Documento',
  72 | };
  73 | 
  74 | export function toSqlDateString(date: Date): string {
  75 |   const pad = (n: number) => String(n).padStart(2, '0');
  76 |   return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  77 | }
  78 | 
```

### Explicação linha por linha

- **Linha 1:** Declara função ou componente funcional React reutilizável.
- **Linha 2:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const num = Number(value || 0);`).
- **Linha 3:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 4:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Declara função ou componente funcional React reutilizável.
- **Linha 7:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const normalized = value.replace(' ', 'T');`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const d = new Date(normalized);`).
- **Linha 10:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 11:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`day: '2-digit',`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`month: '2-digit',`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`year: 'numeric',`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hour: '2-digit',`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`minute: '2-digit',`).
- **Linha 17:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 18:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 19:** Linha em branco para separação visual entre blocos.
- **Linha 20:** Declara função ou componente funcional React reutilizável.
- **Linha 21:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const parts = value.slice(0, 10).split('-');`).
- **Linha 23:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 24:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 25:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 26:** Linha em branco para separação visual entre blocos.
- **Linha 27:** Declara função ou componente funcional React reutilizável.
- **Linha 28:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const parts = name.trim().split(/\s+/);`).
- **Linha 30:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 31:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 32:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 33:** Linha em branco para separação visual entre blocos.
- **Linha 34:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Domingo',`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Segunda-feira',`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Terça-feira',`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Quarta-feira',`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Quinta-feira',`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Sexta-feira',`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Sábado',`).
- **Linha 42:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 43:** Linha em branco para separação visual entre blocos.
- **Linha 44:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 45:** Linha em branco para separação visual entre blocos.
- **Linha 46:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`AULA_AVULSA: 'Aula prática avulsa',`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`REFORCO_EXAME: 'Reforço para exame prático',`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`DIRECAO_URBANA: 'Direção urbana',`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`BALIZA_MANOBRAS: 'Baliza e manobras',`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`RODOVIA: 'Rodovia e via expressa',`).
- **Linha 52:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 53:** Linha em branco para separação visual entre blocos.
- **Linha 54:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`PRIMEIRA_HABILITACAO: 'Primeira habilitação',`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`REFORCO_EXAME_PRATICO: 'Reforço para exame prático',`).
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`APRIMORAMENTO_RETOMADA: 'Aprimoramento ou retomada da direção',`).
- **Linha 58:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 59:** Linha em branco para separação visual entre blocos.
- **Linha 60:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`PIX_DEMO: 'Pix demonstrativo',`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`CARTAO_DEMO: 'Cartão demonstrativo',`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`BOLETO_DEMO: 'Boleto demonstrativo',`).
- **Linha 64:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 65:** Linha em branco para separação visual entre blocos.
- **Linha 66:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`CREDENCIAL_INSTRUTOR: 'Credencial de Instrutor',`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`CNH_PROFISSIONAL: 'CNH Profissional',`).
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`DOCUMENTO_VEICULO: 'Documento do Veículo (CRLV)',`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`COMPROVANTE_RESIDENCIA: 'Comprovante de Residência',`).
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`OUTRO: 'Outro Documento',`).
- **Linha 72:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 73:** Linha em branco para separação visual entre blocos.
- **Linha 74:** Declara função ou componente funcional React reutilizável.
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const pad = (n: number) => String(n).padStart(2, '0');`).
- **Linha 76:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 77:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 78:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/vite-env.d.ts`

- **Caminho completo:** `frontend/src/vite-env.d.ts`
- **Total de linhas:** 2
- **Finalidade:** Módulo auxiliar de componentes, formatação, tipos ou serviços HTTP do front-end.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.
- **Regras de negócio relacionadas:** RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | /// <reference types="vite/client" />
   2 | 
```

### Explicação linha por linha

- **Linha 1:** Comentário explicativo de código / documentação interna.
- **Linha 2:** Linha em branco para separação visual entre blocos.

---
