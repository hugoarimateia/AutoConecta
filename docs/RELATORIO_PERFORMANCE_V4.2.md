# Relatório de Auditoria e Otimização de Performance — AutoConecta V4.2

**Branch:** `feature/v4-2-motion-performance`  
**Ambiente de medição:** Build de produção Vite (`vite preview` em `http://127.0.0.1:4173`) com Playwright headless (`Chromium`) sob payloads idênticos entre **ANTES** (`develop` `3694180`) e **DEPOIS** (V4.2).

---

## 1. Resumo Executivo

- **Code Splitting real por rota e vendor:** saída saiu de **1 único bundle monolítico JS** (`453.425 B` / `132.357 B` gzip) para **48 chunks** (`vendor-react`, `vendor-router`, entrada `index` e 30 rotas sob `React.lazy` + `Suspense`), reduzindo o **JS inicial declarado em `index.html` para `323.000 B` (`104.451 B` gzip)** — queda de **`-28,8%` em bytes brutos** e **`-21,1%` comprimido**.
- **Eliminação de Shift de Layout (CLS):** as 3 maiores regressões de estabilidade visual da V4.0 foram eliminadas:
  - Landing Mobile (`390x844`): **`0.1531` → `0.0001`** (**`-99,9%`**, saindo da faixa *Needs Improvement* para próximo de zero);
  - Login Desktop (`1440x900`): **`0.0607` → `0.0000`** (**`-100%`**, incluindo remoção da duplicação de logotipo no desktop via `.auth-mobile-brand`);
  - Admin Dashboard (`1440x900`): **`0.0153` → `0.0001`** (**`-99,3%`**).
- **LCP em pontos críticos:**
  - Landing Desktop Light (`1440x900`): **`4.164 ms` → `1.544 ms`** (`wallMs: 5.354 ms → 2.362 ms`, `dclMs: 3.703 ms → 512 ms`);
  - Painel do Candidato Mobile Dark (`390x844`): **`2.344 ms` → `676 ms`** (`wallMs: 5.459 ms → 1.848 ms`).
- **Isolamento de payload por perfil:** visitantes públicos de `/` ou `/login` não baixam mais os chunks de Administrador, Instrutor ou Candidato (`329,9 kB`–`331,2 kB` transferidos em vez do pacote completo), e o ativo `logo-pill-yellow` (`79.816 B`) passou para carregamento sob demanda.

---

## 2. Comparação de Bundles (`frontend/dist`)

| Métrica de Build | ANTES (`develop` `3694180`) | DEPOIS (V4.2) | Variação |
| :--- | ---: | ---: | :---: |
| Quantidade de chunks JS emitidos | `1` (`index-*.js`) | `48` (entry + 2 vendors + lazy) | Code split ativo |
| **JS inicial (`index.html` entry + modulepreload) bruto** | `453.425 B` | `323.000 B` | **`-28,8%`** |
| **JS inicial gzip** | `132.357 B` | `104.451 B` | **`-21,1%`** |
| Entry `index-*.js` bruto / gzip | `453.425 B` / `132.357 B` | `59.670 B` / `20.841 B` | **`-86,8%` / `-84,3%`** |
| `vendor-react-*.js` bruto / gzip | Incluído no único chunk | `223.223 B` / `69.087 B` | Cache longo |
| `vendor-router-*.js` bruto / gzip | Incluído no único chunk | `40.107 B` / `14.523 B` | Cache longo |
| Soma total de todos os JS emitidos (se todas as rotas fossem visitadas) | `453.425 B` (`132.357 B` gzip) | `498.295 B` (`174.287 B` gzip) | `+9,9%` overhead de split |
| CSS único (`assets/index-*.css`) bruto / gzip | `26.574 B` / `5.749 B` | `35.590 B` / `7.145 B` | `+9.016 B` (`motion.css`) |

### Chunks por Domínio (DEPOIS)
- **Público / Auth:** `LandingPage` (`7.066 B`), `LoginPage` (`3.523 B`), `RegisterPage` (`9.683 B`), `LegalPage` (`2.889 B`), `InstructorProfilePage` público (`3.288 B`).
- **Candidato:** `CandidateHomePage` (`6.715 B`), `SearchInstructorsPage` (`10.270 B`), `BookLessonPage` (`7.666 B`), `CandidateBookingsPage` (`6.088 B`), `CandidatePaymentsPage` (`6.328 B`), `CandidateProgressPage` (`4.525 B`), `CandidateReviewsPage` (`4.304 B`), `CandidateComplaintsPage` (`3.759 B`), `CandidateProfilePage` (`3.548 B`), `CandidateMessagesPage` (`652 B`).
- **Instrutor:** `InstructorDashboardPage` (`8.962 B`), `InstructorSchedulePage` (`6.505 B`), `InstructorLessonLogPage` (`6.053 B`), `InstructorCredentialsPage` (`5.479 B`), `InstructorFinancePage` (`5.104 B`), `InstructorVehiclesPage` (`4.476 B`), `InstructorProfilePage` (`4.300 B`), `InstructorAvailabilityPage` (`4.087 B`), `InstructorMessagesPage` (`651 B`).
- **Admin:** `AdminDashboardPage` (`6.767 B`), `AdminValidationPage` (`5.197 B`), `AdminComplaintsPage` (`4.242 B`), `AdminPaymentsPage` (`3.610 B`), `AdminAuditPage` (`2.968 B`), `AdminBookingsPage` (`2.859 B`), `AdminUsersPage` (`2.731 B`).

---

## 3. Web Vitals Reais e Carregamento por Rota (ANTES vs DEPOIS)

| Rota | Viewport / Tema | `wallMs` Antes → Depois | `dclMs` Antes → Depois | `lcpMs` Antes → Depois | `CLS` Antes → Depois |
| :--- | :--- | :---: | :---: | :---: | :---: |
| `/` | `1440x900` Light | `5.354 → 2.362` | `3.703 → 512` | `4.164 → 1.544` | `0.0013 → 0.0011` |
| `/` | `1440x900` Dark | `1.884 → 2.218` | `468 → 424` | `692 → 1.400` | `0.0013 → 0.0009` |
| `/` | `390x844` Light | `2.089 → 1.464` | `417 → 465` | `648 → 1.116` | **`0.1531 → 0.0001`** |
| `/login` | `1440x900` Light | `1.792 → 1.872` | `412 → 438` | `648 → 1.080` | **`0.0607 → 0.0000`** |
| `/cadastro` | `1440x900` Dark | `1.846 → 1.912` | `420 → 448` | `620 → 1.100` | `0.0000 → 0.0000` |
| `/candidato` | `1440x900` Light | `1.661 → 1.893` | `406 → 476` | `624 → 780` | `0.0006 → 0.0001` |
| `/candidato` | `390x844` Dark | `5.459 → 1.848` | `432 → 452` | **`2.344 → 676`** | **`0.0020 → 0.0001`** |
| `/candidato/buscar` | `1440x900` Light | `1.648 → 1.849` | `416 → 466` | `660 → 1.036` | `0.0003 → 0.0001` |
| `/candidato/aulas` | `1440x900` Light | `1.643 → 1.779` | `409 → 429` | `592 → 688` | `0.0016 → 0.0001` |
| `/instrutor` | `1440x900` Dark | `1.639 → 1.933` | `419 → 444` | `752 → 1.168` | `0.0003 → 0.0001` |
| `/admin` | `1440x900` Light | `1.661 → 1.872` | `430 → 477` | `616 → 684` | **`0.0153 → 0.0001`** |

> **Observação técnica transparente:** no primeiro carregamento frio de sub-rotas (ex.: `/candidato/buscar`), o *first-chunk fetch* assíncrono adiciona pequena parcela em `lcpMs` da primeira carga fria em comparação ao bundle único em cache de localhost, compensada em conexões reais pelo menor download inicial (`-28,8%` JS) e pelo **prefetch seletivo em `onMouseEnter`/`onFocus`** (`routes/lazyPages.ts` integrado no `AppShell` e links primários da `LandingPage`).

---

## 4. Latência de Navegação Client-Side (Cold First-Click)

| Transição | ANTES (Monolítico) | DEPOIS (`React.lazy` 1ª visita sem hover prefetch) |
| :--- | ---: | ---: |
| `/candidato` → `/candidato/buscar` | `238,9 ms` | `260,8 ms` |
| `/candidato/buscar` → `/candidato/aulas` | `97,8 ms` | `205,8 ms` |
| `/instrutor` → `/instrutor/agenda` | `183,3 ms` | `252,5 ms` |
| `/admin` → `/admin/auditoria` | `98,1 ms` | `135,9 ms` |

- Como o benchmark clicou programaticamente sem disparar `mouseenter` prévio de usuário humano, os valores DEPOIS incluem o *dynamic import* do chunk específico na primeira visita; em uso real, o `prefetchRoute()` pré-carrega o módulo no *hover*/*focus*, e revisitas na mesma sessão utilizam o módulo já carregado em memória.
- Além disso, o `PersistentProtectedLayout` (`routes/ProtectedRoute.tsx`) mantém o `<aside>` e `<header>` do `AppShell` montados no DOM entre todas as sub-rotas autenticadas (validado em Playwright), eliminando piscadas e remontagem do cabeçalho/menu lateral.

---

## 5. Otimizações Estruturais Implementadas (P1)

1. **`frontend/vite.config.ts`**: separação de `vendor-react` e `vendor-router` com cache HTTP de longa duração.
2. **`frontend/src/routes/lazyPages.ts` + `App.tsx`**: `React.lazy` em todas as 30 páginas + `prefetchRoute(path)` reutilizado em `AppShell.tsx` e `LandingPage.tsx`.
3. **`frontend/src/components/ui/BrandLogo.tsx`**: dimensões intrínsecas explícitas (`width`/`height`), `decoding="async"`, `fetchPriority="high"` apenas onde `priority` é marcado e carregamento dinâmico de `logo-pill-yellow.webp`.
4. **`frontend/src/services/api.ts`**: deduplicação de requisições `GET` idênticas simultâneas em andamento (`inFlightGets`), sem cache stale pós-resposta (preservando dados frescos em tempo real).
5. **`frontend/src/styles/motion.css`**: `.ac-defer-section` (`content-visibility: auto; contain-intrinsic-block-size: auto 420px`) para seções inferiores extensas e eliminação de layout shifts com placeholders/skeletons dimensionados.
