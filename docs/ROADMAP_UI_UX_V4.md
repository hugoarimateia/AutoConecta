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
| **V4-01** | **Design Tokens WCAG AA** | `UX-05` | `styles/tokens.css`, `styles/global.css` | Elevação de `--text-muted` para contraste `>= 4.5:1` sobre `--bg-panel`, escala tipográfica fechada, tokens semânticos de superfície, foco visível de alto contraste. |
| **V4-02** | **Biblioteca Base de Primitivas UI** | `UX-09` | `components/ui/` (`Button`, `Card`, `Input`, `Select`, `Badge`, `Toast`) | Eliminar gradualmente `style={{ ... }}` inline repetidos e padronizar estados (`hover`, `focus-visible`, `disabled`, `loading`). |
| **V4-03** | **Menu Mobile/Tablet Completo (`AppShell` Drawer)** | `UX-01` (**Crítico**) | `components/AppShell.tsx`, `styles/global.css` | Em viewports `<= 860px`, botão acessível ("Menu" / "Mais" com `aria-expanded` e suporte Esc/light-dismiss) dando acesso a **100% das rotas** de Candidato (9), Instrutor (9) e Admin (7). |
| **V4-04** | **Grid Responsivo para Tablet (`640px–960px`)** | `UX-03` (**Alta**) | `styles/global.css` | Manter grid de `2` colunas em KPIs e cards na faixa Tablet (`768×1024`), evitando colapso prematuro para `1` coluna vertical única. |
| **V4-05** | **Identidade Visual & Logotipo Sem Fundo Opaco** | `UX-06` | `assets/*`, `pages/auth/LoginPage.tsx`, `RegisterPage.tsx`, `AppShell.tsx`, `index.html` | Logotipo transparente integrado ao card escuro sem retângulo contrastante + aplicação da nova identidade do ZIP. |

### Onda 2 — `V4.0-B`: Jornadas Core de Autenticação e Candidato

| ID | Entrega | Achado Origem | Arquivos-Alvo (`frontend/src/`) | Critério de Aceite |
| :-: | :--- | :---: | :--- | :--- |
| **V4-06** | **Filtros Colapsáveis Acima da Dobra no Mobile** | `UX-02` (**Alta**) | `pages/candidato/SearchInstructorsPage.tsx` | Em `390×844`, barra de busca rápida + chips de filtros ativos + botão "Filtros" deixam pelo menos 1 card de instrutor visível na primeira dobra. |
| **V4-07** | **Refatoração do `DemoMap` com Coordenadas Reais** | `UX-07` | `components/DemoMap.tsx` | Projeção relativa por `latitude`/`longitude` reais dos instrutores retornados, destacando distância aproximada e item selecionado sem depender de chaves pagas. |
| **V4-08** | **Steppers Visuais em Cadastro e Agendamento** | Densidade | `pages/auth/RegisterPage.tsx`, `pages/candidato/BookLessonPage.tsx` | Etapas claras com indicador de progresso visual e mensagens de validação por campo preservando todos os campos exigidos pela API Zod. |
| **V4-09** | **Skeletons de Carregamento & Toasts Acessíveis** | `UX-08` | `components/Feedback.tsx`, contexto de Toast | Substituir texto estático `LoadingState` por skeletons proporcionais e adicionar notificações `aria-live="polite"` visíveis independentemente da rolagem. |

### Onda 3 — `V4.0-C`: Painéis Instrutor/Admin, Copywriting e QA Final

| ID | Entrega | Achado Origem | Arquivos-Alvo (`frontend/src/`) | Critério de Aceite |
| :-: | :--- | :---: | :--- | :--- |
| **V4-10** | **Correção de Textos Legados ("MySQL" → "PostgreSQL")** | `UX-04` (**Alta**) | `pages/admin/AdminDashboardPage.tsx`, `pages/instrutor/InstructorFinancePage.tsx` | Zero referências incorretas a "MySQL" em toda a interface entregue ao usuário. |
| **V4-11** | **Busca Textual e Paginação UI em Tabelas Admin** | `UX-08` | `pages/admin/AdminAuditPage.tsx`, `AdminUsersPage.tsx`, `AdminBookingsPage.tsx` | Filtro client-side rápido + paginação em tabelas longas sem alterar contratos obrigatórios da API. |
| **V4-12** | **Suíte Playwright E2E Expandida + Auditoria A11y** | QA V4.0 | `tests/e2e/autoconecta.spec.ts` | Cobertura completa Desktop (`1440×900`), Tablet (`768×1024`) e Mobile (`390×844`) incluindo drawer mobile, contraste, zero `console.error`/`pageerror` e compatibilidade com `CF_ACCESS_CLIENT_ID`/`SECRET`. |

---

## 3. Protocolo de Execução para a V4.0

1. Confirmar merge do PR `#1` (`chore/cloud-integration → develop`) e sincronizar `git checkout develop && git pull`.
2. Criar branch dedicada `feature/v4-design-system` a partir de `develop`.
3. Carregar obrigatoriamente as skills `modern-web-guidance` e `a11y-debugging` antes de alterar HTML/CSS/DOM React.
4. Garantir após cada onda: `npm run typecheck`, `npm run build`, `npm run test:e2e`, `npm run verify:demo-accounts` e validação sem quebra das APIs `/api/*`.
