# Identidade Visual Oficial AutoConecta V4.0

**Fonte oficial:** `docs/referencias-v4/01_marca/` e `docs/referencias-v4/02_especificacoes/DIRETRIZES_V4.md`

---

## 1. Paleta Cromática Institucional

| Cor | Hexadecimal | Uso Principal |
| :--- | :--- | :--- |
| **Amarelo AutoConecta** | `#FFC400` | Botões primários (`--accent`), estados ativos, destaques de marca e seleção de etapas |
| **Preto Profundo** | `#000000` / `#101012` | Texto sobre amarelo (`#000000`), fundo principal Dark Mode (`#101012`) |
| **Grafite Institucional** | `#1C1C1E` | Superfícies Dark Mode (`--bg-surface`) e bloco lateral institucional (`auth-brand-aside`) |
| **Branco / Cinza Claro** | `#FFFFFF` / `#F6F6F7` | Superfície Light Mode (`#FFFFFF`), base Light (`#F6F6F7`) e texto Dark (`#FFFFFF`) |
| **Dourado Acessível (Light)** | `#765500` / `#946400` | Links e palavra `conecta` sobre fundo claro respeitando contraste WCAG AA |

---

## 2. Ativos Extraídos e Otimizados

Extraídos de `docs/referencias-v4/01_marca/02_logotipo_e_simbolos.webp` com fundo **100% transparente (RGBA)** e recorte justo sem bordas externas:

- `frontend/src/assets/brand/logo-light-surface.webp` / `.png` (`1013×129`): símbolo grafite `#111113` + `auto` `#111113` + `conecta` dourado `#946400` para fundos claros.
- `frontend/src/assets/brand/logo-dark-surface.webp` / `.png` (`1013×129`): símbolo `#FFC400` + `auto` `#FFFFFF` + `conecta` `#FFC400` para fundos escuros.
- `frontend/src/assets/brand/logo-pill-yellow.webp` / `.png` (`1081×204`): variação em pílula amarela `#FFC400` para destaques institucionais.
- `frontend/src/assets/brand/symbol-black.png`, `symbol-white.png`, `symbol-yellow.png` (`125×126`): símbolo isolado por contraste.
- `frontend/public/favicon.png` (`192×192`), `favicon-32.png` (`32×32`) e `apple-touch-icon.png` (`180×180`): ícones de navegador/dispositivo referenciados em `frontend/index.html`.

---

## 3. Regras de Aplicação (`BrandLogo`)

1. Usar `variant="auto"` na barra superior, sidebar e cards adaptativos: `BrandLogo` observa `resolvedTheme` do `ThemeContext` e seleciona `logo-light-surface.webp` no Light Mode e `logo-dark-surface.webp` no Dark Mode.
2. Usar `variant="dark"` explicitamente em superfícies fixas grafite (`auth-brand-aside` nas páginas de Login e Cadastro).
3. Não aplicar caixas brancas ou retângulos artificiais atrás do logotipo em tema escuro.
4. Não utilizar o arquivo legado `logo-autoconecta.png` em novas telas.
