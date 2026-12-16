# Design System AutoConecta V4.0

**Versão:** V4.0  
**Referências:** `docs/referencias-v4/02_especificacoes/DIRETRIZES_V4.md`, `frontend/src/styles/tokens.css`, `frontend/src/styles/global.css`

---

## 1. Princípios Visuais

- **Foco em clareza e confiança:** hierarquia editorial limpa, cartões com elevação sutil e bordas definidas (`1px solid var(--border-panel)`), sem excesso de sombras ou glassmorphism decorativo.
- **Escala espacial base 4px:** `--space-1` (`4px`) até `--space-16` (`64px`).
- **Raios consistentes:** `--radius-sm` (`8px`), `--radius-md` (`12px`), `--radius-lg` (`16px`), `--radius-xl` (`24px`), `--radius-pill` (`9999px`).
- **Tipografia:** `Plus Jakarta Sans` (licença OFL, carregada em `frontend/index.html`) com fallback de sistema (`-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `Roboto`).

---

## 2. Tokens Semânticos (Temas Light & Dark WCAG AA)

Definidos em `frontend/src/styles/tokens.css` com suporte automático a `prefers-color-scheme` e alternância persistida em `localStorage` (`autoconecta-theme`) via `ThemeContext`:

| Token | Light Mode | Dark Mode | Finalidade |
| :--- | :--- | :--- | :--- |
| `--bg-base` | `#f6f6f7` | `#101012` | Fundo principal da aplicação |
| `--bg-side` | `#ffffff` | `#141417` | Barra lateral e cabeçalho móvel |
| `--bg-surface` | `#ffffff` | `#1c1c1e` | Superfície padrão de cards e modais |
| `--bg-elevated` | `#f0f0f2` | `#252527` | Superfícies internas e blocos elevados |
| `--text-primary` | `#111113` | `#ffffff` | Títulos e texto principal |
| `--text-secondary` | `#434349` | `#cfcfd6` | Textos de apoio |
| `--text-muted` | `#595960` | `#b5b5be` | Metadados e legendas |
| `--accent` | `#ffc400` | `#ffc400` | Amarelo institucional AutoConecta |
| `--accent-ink` | `#765500` | `#ffc400` | Texto/ícone em destaque acessível |
| `--accent-text` | `#000000` | `#000000` | Texto sobre fundo `--accent` |
| `--border-panel` | `#dadadf` | `#36363c` | Borda estrutural de painéis |

Prevenção de FOUC (flash visual no carregamento): script síncrono no `<head>` de `frontend/index.html` aplica `data-theme`, `data-theme-pref` e `<meta name="color-scheme">` antes do primeiro render React.

---

## 3. Catálogo de Primitivas UI (`frontend/src/components/ui/`)

- **`BrandLogo`**: logotipos transparentes com seleção automática (`auto`, `dark`, `light`, `pill`, `symbol`).
- **`ThemeSwitcher`**: alternador compacto (header/topbar) e completo de 3 estados (`Sistema / Claro / Escuro`) nas configurações de perfil.
- **`Button` / `IconButton`**: variantes `primary`, `secondary`, `outline`, `ghost`, `danger`, tamanhos `sm`/`md`, `block`, `loading` e altura mínima acessível `44px`.
- **`FormField`, `Input`, `Select`, `PasswordInput`, `Checkbox`, `RadioGroup`, `Switch`**: controles com `<label>` associado (`htmlFor`), `aria-invalid`, mensagens de erro em `role="alert"` e alternância acessível de visualização de senha.
- **`Card` / `DashboardStat`**: painéis elevados/interativos e cards de KPIs numéricos com `tabular-nums`.
- **`Badge` / `FilterChip` / `StatusBadge`**: badges com quebra automática (`width: fit-content; max-width: 100%; white-space: normal`) e símbolos de estado não dependentes apenas de cor.
- **`Drawer` / `Modal`**: implementados sobre `<dialog>` nativo (`showModal()`), com backdrop acessível, retorno de foco e botão de fechamento explícito.
- **`DataTable`**: tabela semântica com `<caption>`, `scope="col"`, busca instantânea (`SearchBar`), paginação (`Pagination`) e layout responsivo em cards empilhados (`@container (max-width: 580px)` com `.responsive-stack` e `data-label`).
- **`Stepper`, `Tabs`, `Breadcrumb`, `SearchBar`, `Avatar`, `Skeleton`, `Tooltip`, `Dropdown`**: componentes compartilhados com suporte a `@media (prefers-reduced-motion: reduce)` e `@media (forced-colors: active)`.

---

## 4. Breakpoints e Navegação Responsiva (`AppShell`)

- **Desktop (`>= 1024px`):** sidebar fixa sticky (`248px`), topbar com `Breadcrumb` e `ThemeSwitcher`, grid `.g2` / `.g3` / `.g4` / `.g-asym`.
- **Tablet (`640px – 1023px`):** `.g3` e `.g4` preservam **2 colunas** (`repeat(2, minmax(0, 1fr))`, atendendo `UX-03`), topbar compacta e navegação via bottom nav + `Drawer` completo.
- **Mobile (`<= 639px`):** grids em 1 coluna, header sticky com botão de menu (`#app-nav-drawer`), barra inferior com 4 atalhos primários + `Mais`, e `Drawer` expondo 100% das rotas de cada perfil (9 Candidato, 9 Instrutor, 7 Admin — atendendo `UX-01`).
