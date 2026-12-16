# Auditoria Completa de UI/UX e Roteiro Preparatório para V4.0 — AutoConecta

**Data da auditoria:** 16/12/2026  
**Escopo:** Análise estática completa de [`frontend/src/`](../../frontend/src/) e inspeção visual em navegador real (`@playwright/test@1.66.0` Chromium headless) sobre [`https://autoconecta-staging.hugo-arimateia.workers.dev`](https://autoconecta-staging.hugo-arimateia.workers.dev) nos viewports **Desktop (`1440×900`)**, **Tablet (`768×1024`)** e **Mobile (`390×844`)**.  
**Restrição preservada:** Nenhuma alteração visual ou de código foi aplicada ao frontend nesta versão V3.6.

---

## 1. Inventário Completo da Interface Atual

### 1.1 Stack e Sistema de Estilos
- **Framework UI:** React `19.3.1` + React Router DOM `7.18.7` + Vite `6.4.6` (sem biblioteca externa de UI ou ícones; CSS puro modularizado).
- **Estilos Globais:** [`tokens.css`](../../frontend/src/styles/tokens.css) (39 linhas) e [`global.css`](../../frontend/src/styles/global.css) (868 linhas).
- **Paleta Oficial (Dark Theme + Amarelo UEPB):**
  - Superfícies: `--bg-base: #101113`, `--bg-side: #131416`, `--bg-panel: #1b1c20`, `--bg-panel-hover: #22242a`, `--bg-input: #151619`, `--bg-note: #272419`.
  - Destaque primário: `--accent: #ffca16`, `--accent-hover: #f0bc0d`, `--accent-text: #151515`.
  - Textos e bordas: `--text-primary: #f2f2f4`, `--text-secondary: #a5a7ae`, `--text-muted: #85878e`, `--border-panel: #2d2f35`, `--border-input: #3a3c43`.
  - Semântica: `--ok-text: #8de0a4` / `--ok-bg: #20382a`; `--err-text: #ffaaa5` / `--err-bg: #442b2d`; `--gray-text: #b8b9c0` / `--gray-bg: #303138`.
- **Tipografia e Espaçamentos:** `Inter`, system stack, `14px` base (`line-height: 1.5`), raios `6px / 8px / 12px`, largura fixa da sidebar `--sidebar-width: 232px`.
- **Ícones:** Vetores SVG inline autorais centralizados em [`Icons.tsx`](../../frontend/src/components/Icons.tsx).

### 1.2 Componentes, Contextos, Serviços e Páginas (25 Rotas / 24 Páginas)
- **Componentes Reutilizáveis (7):** [`AppShell.tsx`](../../frontend/src/components/AppShell.tsx), [`BookingChatView.tsx`](../../frontend/src/components/BookingChatView.tsx), [`DemoMap.tsx`](../../frontend/src/components/DemoMap.tsx), [`Feedback.tsx`](../../frontend/src/components/Feedback.tsx) (`LoadingState`, `EmptyState`, `ErrorBanner`, `SuccessBanner`), [`Icons.tsx`](../../frontend/src/components/Icons.tsx), [`Modal.tsx`](../../frontend/src/components/Modal.tsx) (`<dialog>` nativo), [`StatusBadge.tsx`](../../frontend/src/components/StatusBadge.tsx).
- **Públicas / Auth (3):** `/login` (`LoginPage`), `/cadastro` (`RegisterPage`), `/termos` (`LegalPage`), além de `/` (`RootRedirect`).
- **Candidato (11):** `/candidato` (`CandidateHomePage`), `/candidato/buscar` (`SearchInstructorsPage`), `/candidato/instrutores/:id` (`InstructorProfilePage`), `/candidato/agendar/:id` (`BookLessonPage`), `/candidato/aulas` (`CandidateBookingsPage`), `/candidato/progresso` (`CandidateProgressPage`), `/candidato/pagamentos` (`CandidatePaymentsPage`), `/candidato/avaliacoes` (`CandidateReviewsPage`), `/candidato/mensagens` (`CandidateMessagesPage`), `/candidato/denuncias` (`CandidateComplaintsPage`), `/candidato/perfil` (`CandidateProfilePage`).
- **Instrutor (9):** `/instrutor` (`InstructorDashboardPage`), `/instrutor/agenda` (`InstructorSchedulePage`), `/instrutor/disponibilidade` (`InstructorAvailabilityPage`), `/instrutor/aulas` (`InstructorLessonLogPage`), `/instrutor/veiculos` (`InstructorVehiclesPage`), `/instrutor/credenciais` (`InstructorCredentialsPage`), `/instrutor/financeiro` (`InstructorFinancePage`), `/instrutor/mensagens` (`InstructorMessagesPage`), `/instrutor/perfil` (`InstructorProfilePage`).
- **Administrador (7):** `/admin` (`AdminDashboardPage`), `/admin/validacao` (`AdminValidationPage`), `/admin/usuarios` (`AdminUsersPage`), `/admin/agendamentos` (`AdminBookingsPage`), `/admin/pagamentos` (`AdminPaymentsPage`), `/admin/denuncias` (`AdminComplaintsPage`), `/admin/auditoria` (`AdminAuditPage`).

---

## 2. Mapa de Navegação

```mermaid
flowchart LR
  PUB["Público: /login | /cadastro | /termos"] -->|"AuthContext + ProtectedRoute"| ROLE{"Perfil"}
  ROLE -->|"CANDIDATO"| C["9 itens na sidebar / 5 atalhos no mobile bottom-nav:<br/>Início, Buscar, Aulas, Chat, Perfil"]
  ROLE -->|"INSTRUTOR"| I["9 itens na sidebar / 5 atalhos no mobile bottom-nav:<br/>Início, Agenda, Registrar, Financeiro, Perfil"]
  ROLE -->|"ADMIN"| A["7 itens na sidebar / 5 atalhos no mobile bottom-nav:<br/>Início, Validação, Aulas, Denúncias, Auditoria"]
```

- **Desktop (`> 860px`):** Sidebar fixa (`232px`) com todas as entradas + botão `Sair`, acompanhada de `.topbar` com breadcrumb textual e avatar do usuário.
- **Tablet & Mobile (`<= 860px`):** `.side` e `.topbar` são ocultados (`display: none`); entra `.mobile-header` (`Acadêmico` + `Sair`) e `.mobile-bottom-nav` fixada no rodapé com **apenas os 5 itens marcados com `mobilePrimary: true`**. **Não existe menu drawer/hambúrguer**, deixando páginas importantes sem entrada direta no menu mobile/tablet (`Progresso`, `Pagamentos`, `Avaliações`, `Denúncias` para Candidato; `Disponibilidade`, `Veículos`, `Credenciais`, `Mensagens` para Instrutor; `Usuários`, `Pagamentos` para Admin).

---

## 3. Jornada do Candidato

1. **Entrada e Descoberta:** Autentica em `/login` → cai em `/candidato` (`CandidateHomePage`), vê barra de busca rápida + botão `Próximos` (geolocalização nativa opcional), `DemoMap` estático e próximos cards.
2. **Busca e Escolha (US02/US03):** Em `/candidato/buscar`, preenche até 8 filtros (`Nome/região`, `Município`, `UF`, `Câmbio`, `Preço máximo`, `Nota mínima`, `Disponibilidade`, `Ordenar`), visualiza perfil público `/candidato/instrutores/:id` (veículos, disponibilidades, avaliações).
3. **Agendamento e Pós-Aula (US04–US07, US15–US16):** Seleciona dia, duração, slot e ponto de encontro em `/candidato/agendar/:id` → acompanha e responde reagendamentos em `/candidato/aulas` → simula pagamento em `/candidato/pagamentos` → conversa via `/candidato/mensagens` (polling `5s` pausável) → consulta relatórios em `/candidato/progresso` e avalia em `/candidato/avaliacoes`.

---

## 4. Jornada do Instrutor

1. **Onboarding Profissional (US08 / RN01):** Cria conta com status inicial `PENDENTE` (banner amarelo no topo de `/instrutor`), completa dados e envia documentos privados em `/instrutor/credenciais` (`.pdf`, `.png`, `.jpg`, `.txt` até `5 MB`).
2. **Configuração Operacional (US09/US10):** Cadastra veículos ou marca atendimento no veículo do aluno em `/instrutor/veiculos`, define faixas semanais em `/instrutor/disponibilidade` e alterna `Disponível para solicitações` no painel `/instrutor`.
3. **Execução e Repasses (US11–US13, US15):** Confirma/recusa/propõe reagendamento em `/instrutor/agenda`, registra início/fim real + exercícios + pontos de melhoria em `/instrutor/aulas`, acompanha métricas em `/instrutor/financeiro` e usa o chat em `/instrutor/mensagens`.

---

## 5. Jornada do Administrador

1. **Monitoramento Executivo:** `/admin` apresenta 4 KPIs (`Instrutores ativos`, `Aguardando análise`, `Aulas confirmadas / concluídas`, `Denúncias abertas`), fila resumida de validação, ocorrências recentes e últimas entradas da auditoria.
2. **Operação e Governança (US14, US16, US17):** Analisa documentos privados e decide (`APROVADO`, `CORRECAO_SOLICITADA`, `RECUSADO`) com justificativa obrigatória em `/admin/validacao`, acompanha usuários (`/admin/usuarios`), agendamentos (`/admin/agendamentos`), pagamentos (`/admin/pagamentos`), resolve denúncias (`/admin/denuncias`) e audita eventos em `/admin/auditoria`.

---

## 6. Problemas Encontrados na Interface Atual

| ID | Severidade | Problema Identificado | Evidência / Local |
| :--- | :---: | :--- | :--- |
| **UX-01** | **Crítica** | **Itens de menu inacessíveis no mobile/tablet (`<= 860px`):** `.side` desaparece e `.mobile-bottom-nav` exibe somente 5 itens sem drawer secundário, dificultando acesso direto a `Progresso`, `Pagamentos`, `Avaliações`, `Veículos`, `Disponibilidade`, `Credenciais`, `Usuários`. | [`AppShell.tsx`](../../frontend/src/components/AppShell.tsx#L165-L181), [`global.css`](../../frontend/src/styles/global.css#L794-L867) |
| **UX-02** | **Alta** | **Formulário de filtros ocupa toda a primeira dobra no Mobile (`390×844`):** 8 campos empilhados verticalmente empurram até o botão `Aplicar filtros` e todos os cards de instrutores para fora da tela inicial em `/candidato/buscar`. | [`candidato-buscar-mobile.png`](./evidencias/ui-ux/candidato-buscar-mobile.png) |
| **UX-03** | **Alta** | **Perda de aproveitamento de grid em Tablet (`768×1024`):** Breakpoint `@media (max-width: 860px)` colapsa `.g2`, `.g3`, `.g4` para `1` única coluna vertical, gerando rolagem excessiva no dashboard do instrutor e admin em tablets. | [`instrutor-dashboard-tablet.png`](./evidencias/ui-ux/instrutor-dashboard-tablet.png), [`global.css`](../../frontend/src/styles/global.css#L829-L833) |
| **UX-04** | **Alta** | **Textos legados incorretos citando "MySQL" na interface:** Dashboard Admin e Financeiro do Instrutor ainda exibem *"Agendamentos registrados no MySQL"* e *"banco de dados MySQL"* mesmo rodando em PostgreSQL. | [`admin-dashboard-desktop.png`](./evidencias/ui-ux/admin-dashboard-desktop.png), [`AdminDashboardPage.tsx`](../../frontend/src/pages/admin/AdminDashboardPage.tsx#L82), [`InstructorFinancePage.tsx`](../../frontend/src/pages/instrutor/InstructorFinancePage.tsx#L55) |
| **UX-05** | **Média** | **Contraste insuficiente em `--text-muted` (`#85878e`) sobre `--bg-panel` (`#1b1c20`):** Razão aproximada ~`4.2:1`, abaixo do mínimo WCAG AA (`4.5:1`) para rótulos pequenos (`11.5–12px`). | [`tokens.css`](../../frontend/src/styles/tokens.css#L24) |
| **UX-06** | **Média** | **Logotipo PNG com fundo retangular escuro visível dentro do card de autenticação (`#1b1c20`):** Cria recorte retangular contrastante acima do switcher `Entrar / Cadastrar`. | [`login-desktop.png`](./evidencias/ui-ux/login-desktop.png) |
| **UX-07** | **Média** | **`DemoMap` usa coordenadas percentuais fixas (`[22, 48, 74...]`) em vez de posicionar relativamente por `latitude`/`longitude`**, além de não informar visualmente distância ou seleção ativa no mapa. | [`DemoMap.tsx`](../../frontend/src/components/DemoMap.tsx#L15-L23) |
| **UX-08** | **Média** | **Ausência de skeletons de carregamento, sistema de toasts e paginação/busca em tabelas administrativas:** `LoadingState` usa apenas texto centralizado; mensagens de sucesso/erro inline ficam fora da dobra após rolar páginas longas; tabelas `/admin/usuarios` e `/admin/auditoria` carregam listas extensas sem busca ou paginação UI. | [`Feedback.tsx`](../../frontend/src/components/Feedback.tsx), [`AdminAuditPage.tsx`](../../frontend/src/pages/admin/AdminAuditPage.tsx) |
| **UX-09** | **Baixa** | **Dívida técnica de CSS inline e duplicação:** Uso frequente de `style={{ ... }}` inline em todas as páginas ao lado de classes utilitárias parciais; botões secundários e selects sem componente wrapper padronizado (`Input`, `Select`, `Card`, `Button`). | [`global.css`](../../frontend/src/styles/global.css), páginas em `frontend/src/pages/` |

---

## 7. Evidências Visuais Sanitizadas (Staging Real)

Capturadas em `16/12/2026` via Playwright headless em `Desktop (1440×900)`, `Tablet (768×1024)` e `Mobile (390×844)` (sem e-mails pessoais, senhas ou cookies):

| Tela | Desktop (`1440×900`) | Tablet (`768×1024`) | Mobile (`390×844`) |
| :--- | :--- | :--- | :--- |
| **Login (`/login`)** | [login-desktop.png](./evidencias/ui-ux/login-desktop.png) | [login-tablet.png](./evidencias/ui-ux/login-tablet.png) | [login-mobile.png](./evidencias/ui-ux/login-mobile.png) |
| **Buscar Instrutores (`/candidato/buscar`)** | [candidato-buscar-desktop.png](./evidencias/ui-ux/candidato-buscar-desktop.png) | [candidato-buscar-tablet.png](./evidencias/ui-ux/candidato-buscar-tablet.png) | [candidato-buscar-mobile.png](./evidencias/ui-ux/candidato-buscar-mobile.png) |
| **Dashboard Instrutor (`/instrutor`)** | [instrutor-dashboard-desktop.png](./evidencias/ui-ux/instrutor-dashboard-desktop.png) | [instrutor-dashboard-tablet.png](./evidencias/ui-ux/instrutor-dashboard-tablet.png) | [instrutor-dashboard-mobile.png](./evidencias/ui-ux/instrutor-dashboard-mobile.png) |
| **Dashboard Admin (`/admin`)** | [admin-dashboard-desktop.png](./evidencias/ui-ux/admin-dashboard-desktop.png) | [admin-dashboard-tablet.png](./evidencias/ui-ux/admin-dashboard-tablet.png) | [admin-dashboard-mobile.png](./evidencias/ui-ux/admin-dashboard-mobile.png) |

---

## 8. Componentes Que Podem Ser Reutilizados

- [`Modal.tsx`](../../frontend/src/components/Modal.tsx) — já implementa `<dialog>` nativo (`showModal`), `closedby="any"` e fallback pointer, exigindo apenas suporte opcional a tamanhos (`sm`, `md`, `lg`) na V4.0.
- [`StatusBadge.tsx`](../../frontend/src/components/StatusBadge.tsx) — mapeia integralmente os estados de agendamento, validação, pagamentos, denúncias e conta.
- [`BookingChatView.tsx`](../../frontend/src/components/BookingChatView.tsx) — lógica madura de polling (`5s`) com pausa automática quando `document.hidden === true`.
- [`Feedback.tsx`](../../frontend/src/components/Feedback.tsx) — fornece `LoadingState`, `EmptyState`, `ErrorBanner` e `SuccessBanner` como base semântica (`role="alert"` / `aria-live`).

---

## 9. Componentes Que Necessitam Refatoração

- [`AppShell.tsx`](../../frontend/src/components/AppShell.tsx): adicionar menu drawer/sheet mobile com `aria-expanded` para expor todas as rotas em `<= 860px`.
- [`SearchInstructorsPage.tsx`](../../frontend/src/pages/candidato/SearchInstructorsPage.tsx): colapsar filtros secundários em mobile/tablet, adicionar chips de filtros ativos e skeletons.
- [`DemoMap.tsx`](../../frontend/src/components/DemoMap.tsx): substituir posições fixas `[22, 48, 74...]` por projeção relativa baseada em `latitude` e `longitude` reais dos instrutores.
- [`RegisterPage.tsx`](../../frontend/src/pages/auth/RegisterPage.tsx) e [`BookLessonPage.tsx`](../../frontend/src/pages/candidato/BookLessonPage.tsx): quebrar formulários densos em etapas visuais claras (stepper) e feedback de validação por campo.
- [`AdminDashboardPage.tsx`](../../frontend/src/pages/admin/AdminDashboardPage.tsx) e [`InstructorFinancePage.tsx`](../../frontend/src/pages/instrutor/InstructorFinancePage.tsx): corrigir menções legadas a `"MySQL"` para `"PostgreSQL"`.

---

## 10. Prioridades de Melhoria (Crítica, Alta, Média e Baixa)

| Prioridade | Itens |
| :--- | :--- |
| **Crítica** | Navegação completa em Mobile/Tablet via drawer/sheet acessível no `AppShell` (`UX-01`). |
| **Alta** | Filtros colapsáveis acima da dobra no mobile (`UX-02`), layout responsivo 2 colunas em Tablet `640–960px` (`UX-03`), correção de textos legados "MySQL" → "PostgreSQL" (`UX-04`), contraste WCAG AA `>= 4.5:1` em `--text-muted` (`UX-05`). |
| **Média** | Remoção do fundo opaco da logo no card Auth (`UX-06`), sistema de toasts + skeletons (`UX-08`), busca/paginação em tabelas admin (`UX-08`), evolução visual de `DemoMap` (`UX-07`). |
| **Baixa** | Biblioteca interna tipada de UI (`Button`, `Card`, `Input`, `Select`, `DataTable`), eliminação gradual de estilos inline (`UX-09`), microinterações com `prefers-reduced-motion`. |

---

## 11. Sugestões para Design System

- Preservar a identidade escura (`#101113` base, `#1B1C20` cards) e o amarelo primário (`#FFCA16`), elevando `--text-muted` para `#9A9CA4` (`>= 5.1:1` de contraste sobre `#1B1C20`).
- Definir tokens semânticos explícitos de superfície (`--surface-0`..`--surface-3`), escala tipográfica fechada (`12px`, `14px`, `16px`, `20px`, `24px`, `32px`), espaçamentos em múltiplos de `4px` e anéis de foco padronizados.
- Consolidar primitivas de UI em `frontend/src/components/ui/` substituindo estilos `style={{ ... }}` repetidos nas 24 páginas.

---

## 12. Proposta de Organização da V4.0

1. **V4.0-A — Fundação Visual, Tokens & Responsividade:** Design tokens WCAG AA, componentes base `ui/`, `AppShell` com menu mobile completo e grid responsivo de Tablet (2 colunas em `640–960px`).
2. **V4.0-B — Fluxos Core de Candidato & Autenticação:** Logotipo SVG/PNG transparente no auth, login/cadastro em etapas, busca com filtros colapsáveis, skeletons e stepper de agendamento.
3. **V4.0-C — Operação Instrutor, Admin & Polimento Final:** Correção de textos legados, `DataTable` com busca/paginação em Auditoria e Usuários, sistema de toasts acessíveis e validação completa via `@playwright/test` + auditoria a11y (`0` violações críticas).
