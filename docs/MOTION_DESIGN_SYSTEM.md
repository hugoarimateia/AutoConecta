# AutoConecta V4.2 — Motion Design System

**Versão:** V4.2 (`feature/v4-2-motion-performance`)
**Público-alvo:** Engenheiros frontend e revisores UI/UX do projeto AutoConecta (UEPB).

Este documento formaliza o sistema de movimento da plataforma AutoConecta, preservando integralmente a identidade visual V4.0 (paleta preto `#101012`, grafite `#1a1a1d`, amarelo `#FFC400`, branco, Light/Dark modes e tipografia original).

---

## 1. Princípios de Movimento

1. **Propósito funcional acima de ornamento:** toda animação orienta o olhar entre estados (carregamento → conteúdo, ação → feedback, tela → diálogo) e reduz quebras bruscas.
2. **Compositor-only como regra:** transições e keyframes operam exclusivamente sobre `transform` e `opacity` (com exceção controlada das cores em troca explícita de tema), evitando recálculos de *layout* (`width`, `height`, `top`, `left`).
3. **Acessibilidade via opt-in:** movimentos de deslocamento (`translateY`, `translateX`, `scale`) e varreduras *shimmer* são ativados exclusivamente sob `@media (prefers-reduced-motion: no-preference)`. Sob `@media (prefers-reduced-motion: reduce)`, permanecem apenas *fades* curtos de opacidade (`90ms`–`100ms`), mantendo compreensão de mudança de estado sem induzir desconforto vestibular.
4. **Duração previsível e compacta:** interações imediatas permanecem abaixo de `180ms`–`240ms`, respeitando a percepção de agilidade.

---

## 2. Tokens Semânticos (`frontend/src/styles/tokens.css`)

| Token | Valor | Uso recomendado |
| :--- | :--- | :--- |
| `--motion-instant` | `90ms` | Pressão tátil de botões (`.btn:active`) e trocas instantâneas |
| `--motion-fast` | `150ms` | Hover de controles, troca de cores em links, fechamento de toasts |
| `--motion-base` | `200ms` | Diálogos `<dialog>`, drawers, reveals sutis (`.ac-reveal`), troca de tema |
| `--motion-moderate` | `260ms` | Entrada de rota (`.ac-page-enter`) |
| `--motion-shimmer` | `1500ms` | Varredura de contraste dos skeletons em loading real |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Transições bidirecionais e estado padrão |
| `--ease-decelerate` | `cubic-bezier(0, 0, 0.2, 1)` | Entradas (páginas, cards, modais, toasts, painéis) |
| `--ease-accelerate` | `cubic-bezier(0.3, 0, 1, 1)` | Saídas discretas |
| `--ease-spring` | `cubic-bezier(0.22, 1.2, 0.36, 1)` | Uso pontual em destaques sem exagero elástico |
| `--motion-shift-xs` | `4px` | Deslocamento mínimo (saída de toast) |
| `--motion-shift-sm` | `8px` | Entrada sutil vertical (`.ac-enter-up`) |
| `--motion-shift-md` | `14px` | Deslocamento de modais e etapas (`ac-step-slide`) |

---

## 3. Catálogo de Classes e Mecanismos (`frontend/src/styles/motion.css`)

### 3.1 Troca Escopada de Tema (`Light ↔ Dark`)
- Acionada exclusivamente por clique explícito no seletor de tema (`ThemeContext.tsx`), que aplica `html[data-theme-transitioning="true"]` por `260ms`.
- Evita transições em `*` global: apenas superfícies estruturais (`body`, `.side`, `.mobile-header`, `.mobile-bottom-nav`, `.landing-nav`, `.ac-card`, `.panel`, `.auth-card`, `.table-wrapper`, `input`, `select`, `textarea`) transicionam `background-color`, `border-color` e `color`.
- No primeiro carregamento (hidratação inicial), nenhuma transição é aplicada, evitando *flash* de tema.

### 3.2 Entrada de Rotas, Etapas e Seções
- `.ac-page-enter`: entrada suave no container principal autenticado (`opacity` base + `translateY(8px)` apenas com `no-preference`).
- `.ac-step-enter`: avanço de etapas em cadastros e fluxos multi-step (`translateX(14px)` com `no-preference`).
- `.ac-reveal` e `.ac-stagger-1..4`: escalonamento curto (`35ms` por passo até `140ms`) em grupos de KPIs ou cartões da landing.
- `.ac-route-progress` / `.ac-route-progress-bar`: indicador superior não-bloqueante durante carregamento de chunks via `React.lazy` + `Suspense`.

### 3.3 Top-Layer Nativos (`<dialog>` em `Modal.tsx` e `Drawer.tsx`)
- Utiliza `transition-behavior: allow-discrete` com propriedades `opacity`, `transform`, `display` e `overlay`, combinadas a `@starting-style` para abertura nativa sem bibliotecas pesadas.
- Para fechamento animado consistente entre motores e eventos `Escape`/backdrop, `utils/dialogMotion.ts` coordena `data-closing` e aguarda o tempo da transição antes de `dialog.close()`, restaurando o foco ao elemento disparador (`previousFocusRef`).
- `body:has(dialog[open])` bloqueia a rolagem de fundo durante a abertura.

### 3.4 Botões, Spinners e Prevenção de Duplo Clique
- `Button` (`loading={true}`) define `disabled`, `aria-busy="true"` e renderiza `.ac-btn-spinner` (`ac-spin` apenas sob `no-preference`).
- Impede reenvios acidentais enquanto requisições mutantes (`POST`/`PATCH`/`DELETE`) estão em curso.

### 3.5 Toasts Acessíveis (`ToastContext.tsx`)
- Entrada via `.ac-toast` e saída com `.ac-toast-leaving` (`200ms` antes da remoção do estado).
- Deduplicação de mensagens ativas idênticas e limite máximo de `3` toasts simultâneos para evitar empilhamento visual.

### 3.6 Skeletons Contextuais e Estados de Erro/Vazio
- Tokens locais `--skeleton-tone` e `--skeleton-highlight` definidos com `color-mix(in oklab, ...)` sobre `--bg-surface` e `--text-primary` para respeitar Light e Dark modes com contraste suave.
- `@media (forced-colors: active)` desativa gradientes e usa `GrayText` com `forced-color-adjust: none`, preservando acessibilidade em alto contraste.
- Todo skeleton contextual expõe `aria-busy="true"` + `role="status"` externo enquanto a primeira carga ocorre; atualizações subsequentes em segundo plano preservam os dados visíveis e exibem `<RefreshingBar />`.
- Falhas são classificadas por `utils/errors.ts` (`network`, `session` HTTP 401 com CTA *Entrar novamente*, `forbidden` HTTP 403, `server` HTTP 5xx + *Tentar novamente* e `validation`).

---

## 4. Diretrizes para Novas Telas (V4.2+)

1. Nunca recriar spinners globais bloqueantes em páginas já equipadas com skeleton contextual (`DashboardSkeleton`, `InstructorCardsSkeleton`, `BookingListSkeleton`, `TableSkeleton`, `FinanceSkeleton`, `ChatSkeleton`, `DocumentsSkeleton`, `ReviewsSkeleton`, `ProgressSkeleton`).
2. Toda chamada GET inicial em páginas autenticadas deve preservar os dados já carregados em recargas subsequentes (`isRefresh`).
3. Verificar toda nova animação com `Reduce Motion` ativado no Chromium DevTools ou via `page.emulateMedia({ reducedMotion: 'reduce' })` no Playwright.
