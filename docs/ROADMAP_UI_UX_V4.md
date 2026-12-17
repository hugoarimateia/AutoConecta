# Roadmap de Evolução UI/UX V4.0 — AutoConecta (UEPB)

**Base técnica:** [`docs/UI_UX_AUDIT.md`](./UI_UX_AUDIT.md) + 12 evidências visuais em [`docs/evidencias/ui-ux/`](./evidencias/ui-ux/)  
**Pré-requisito de início:** Merge do PR `#1` (`chore/cloud-integration → develop`) e recebimento do pacote **ZIP oficial de identidade visual** (logotipos, paleta, referências e diretrizes).  
**Regra arquitetural:** Toda a evolução da V4.0 atua exclusivamente na camada `frontend/src/`, preservando 100% dos contratos REST `/api/*`, cookies `HttpOnly` + `X-CSRF-Token`, regras RN01–RN07 e testes automatizados existentes.

---

## 1. Checklist de Recebimento do Pacote Visual (Entrada da V4.0)

Antes de editar o primeiro componente visual, validar ao extrair o ZIP de identidade visual:
- [ ] Logotipo principal (SVG e/ou PNG com fundo transparente para card escuro `#1B1C20` e header claro/escuro).
- [ ] Ícone / favicon reduzido para aba do navegador e mobile header.
- [ ] Paleta exata (cores de superfície, acento, contraste texto/fundo validado para WCAG AA `>= 4.5:1`).
- [ ] Tipografia definida (local/self-hosted ou system stack compatível com CSP/offline sem bloquear LCP).
- [ ] Referências de interface por tela/perfil e diretrizes de espaçamento/bordas.

---

## 2. Backlog Priorizado e Organizado em Ondas (Derivado de `UI_UX_AUDIT.md`)

### Onda 1 — `V4.0-A`: Design System, Tokens Acessíveis e Navegação Responsiva

| ID | Entrega | Achado Origem | Arquivos-Alvo (`frontend/src/`) | Critério de Aceite |
| :-: | :--- | :---: | :--- | :--- |
| **V4-01** | **Design Tokens WCAG AA** | `UX-05` | `styles/tokens.css`, `styles/global.css` | **CONCLUÍDO** — Temas Light/Dark persistentes, escala base 4px, foco alto contraste (`765500`/`#FFC400`), `Plus Jakarta Sans`. |
| **V4-02** | **Biblioteca Base de Primitivas UI** | `UX-09` | `components/ui/` (17 módulos) | **CONCLUÍDO** — `Button`, `Card`, `DashboardStat`, `FormControls`, `Badge`, `Drawer`, `DataTable`, `Stepper`, `Tabs`, `ThemeSwitcher`, etc. |
| **V4-03** | **Menu Mobile/Tablet Completo (`AppShell` Drawer)** | `UX-01` (**Crítico**) | `components/AppShell.tsx`, `styles/global.css` | **CONCLUÍDO** — Botão de menu + `Mais` abrindo `#app-nav-drawer` (`<dialog>`) expondo 100% das rotas (9 Candidato, 9 Instrutor, 7 Admin). |
| **V4-04** | **Grid Responsivo para Tablet (`640px–960px`)** | `UX-03` (**Alta**) | `styles/global.css` | **CONCLUÍDO** — `.g3` e `.g4` preservadas em 2 colunas até `1023px`. |
| **V4-05** | **Identidade Visual & Logotipo Sem Fundo Opaco** | `UX-06` | `assets/brand/*`, `BrandLogo.tsx`, `index.html` | **CONCLUÍDO** — Ativos transparentes RGBA para Light/Dark + favicons oficiais sem fundo retangular. |

### Onda 2 — `V4.0-B`: Jornadas Core de Autenticação e Candidato

| ID | Entrega | Achado Origem | Arquivos-Alvo (`frontend/src/`) | Critério de Aceite |
| :-: | :--- | :---: | :--- | :--- |
| **V4-06** | **Filtros Colapsáveis Acima da Dobra no Mobile** | `UX-02` (**Alta**) | `pages/candidato/SearchInstructorsPage.tsx` | **CONCLUÍDO** — Barra `SearchBar` + `Drawer` de filtros + `FilterChip`; primeiro card visível acima da dobra em `390×844` (`v4-ui.spec.ts`). |
| **V4-07** | **Refatoração do `DemoMap` com Coordenadas Reais** | `UX-07` | `components/DemoMap.tsx` | **CONCLUÍDO** — Projeção relativa por `latitude`/`longitude` cadastradas e legenda clara de mapa esquemático local. |
| **V4-08** | **Steppers Visuais em Cadastro e Agendamento** | Densidade | `pages/auth/RegisterPage.tsx`, `pages/candidato/BookLessonPage.tsx` | **CONCLUÍDO** — Steppers de 3 etapas preservando todos os campos `#reg-*` e payloads da API. |
| **V4-09** | **Skeletons de Carregamento & Toasts Acessíveis** | `UX-08` | `components/Feedback.tsx`, `contexts/ToastContext.tsx` | **CONCLUÍDO** — `CardSkeleton` e região `aria-live="polite"` para notificações globais. |

### Onda 3 — `V4.0-C`: Painéis Instrutor/Admin, Copywriting e QA Final

| ID | Entrega | Achado Origem | Arquivos-Alvo (`frontend/src/`) | Critério de Aceite |
| :-: | :--- | :---: | :--- | :--- |
| **V4-10** | **Correção de Textos Legados ("MySQL" / "V1.0")** | `UX-04` (**Alta**) | `AdminDashboardPage.tsx`, `InstructorFinancePage.tsx`, `AppShell.tsx`, `LegalPage.tsx` | **CONCLUÍDO** — Varredura em `frontend/src` retornou `0` ocorrências. |
| **V4-11** | **Busca Textual e Paginação UI em Tabelas Admin** | `UX-08` | `AdminAuditPage.tsx`, `AdminUsersPage.tsx`, `AdminBookingsPage.tsx`, `AdminPaymentsPage.tsx` | **CONCLUÍDO** — `DataTable` responsiva com busca client-side, paginação e cards empilhados em container estreito. |
| **V4-12** | **Suíte Playwright E2E + Auditoria Responsiva/A11y** | QA V4.0 | `tests/e2e/autoconecta.spec.ts`, `tests/e2e/v4-ui.spec.ts`, `tests/e2e/helpers/access.ts` | **CONCLUÍDO (UI/Local)** — `4/4` testes V4 aprovados (`320px–1920px`, Light/Dark, `0` erros) e `15` evidências em `docs/evidencias/ui-ux-v4/`; suíte integrada contra staging aguarda liberação Access (`403`). |

---

## 3. Protocolo de Execução para a V4.0

1. Confirmar merge do PR `#1` (`chore/cloud-integration → develop`) e sincronizar `git checkout develop && git pull`.
2. Criar branch dedicada `feature/v4-design-system` a partir de `develop`.
3. Carregar obrigatoriamente as skills `modern-web-guidance` e `a11y-debugging` antes de alterar HTML/CSS/DOM React.
4. Garantir após cada onda: `npm run typecheck`, `npm run build`, `npm run test:e2e`, `npm run verify:demo-accounts` e validação sem quebra das APIs `/api/*`.
