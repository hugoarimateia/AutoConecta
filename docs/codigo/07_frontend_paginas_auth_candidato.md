# Capítulo 7 — Front-end: Páginas Públicas e Módulo do Candidato

> Parte integrante do Relatório de Código Linha a Linha do projeto acadêmico **AutoConecta V1.0 (UEPB)**.
> Retornar ao índice principal: [RELATORIO_CODIGO_LINHA_A_LINHA.md](../RELATORIO_CODIGO_LINHA_A_LINHA.md)

Total de arquivos neste capítulo: **14**

---
## Arquivo: `frontend/src/pages/auth/LegalPage.tsx`

- **Caminho completo:** `frontend/src/pages/auth/LegalPage.tsx`
- **Total de linhas:** 60
- **Finalidade:** Implementa as telas públicas de autenticação, seleção de perfil no cadastro e termos acadêmicos demonstrativos.
- **Dependências:** `react`, `react-router-dom`, `../../assets/logo-autoconecta.png`
- **Relação com outros arquivos:** Utiliza `AppShell`, `AuthContext` e serviços em `frontend/src/services/`.
- **Regras de negócio relacionadas:** US01, US17, RN05 (bcryptjs, JWT HttpOnly, CSRF Double-Submit, cadastro público restrito a candidato/instrutor).
- **Exemplo prático de utilização:** Acessível via React Router conforme mapeamento em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 5 | `LegalPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React from 'react';
   2 | import { Link } from 'react-router-dom';
   3 | import logoAutoConecta from '../../assets/logo-autoconecta.png';
   4 | 
   5 | export function LegalPage() {
   6 |   return (
   7 |     <div className="auth-page" style={{ alignItems: 'start', paddingBlock: 32 }}>
   8 |       <div className="panel stack" style={{ width: 'min(760px, 100%)' }}>
   9 |         <div className="row between">
  10 |           <img src={logoAutoConecta} alt="AutoConecta" className="brand-img" />
  11 |           <Link to="/login" className="btn btn-outline btn-sm">
  12 |             Voltar ao login
  13 |           </Link>
  14 |         </div>
  15 | 
  16 |         <h1>Termos de Uso e Aviso de Privacidade (Demonstrativo)</h1>
  17 |         <span className="chip gray" style={{ width: 'fit-content' }}>
  18 |           Protótipo Acadêmico V1.0 — Universidade Estadual da Paraíba (UEPB)
  19 |         </span>
  20 | 
  21 |         <div className="note">
  22 |           Este sistema é um protótipo funcional acadêmico desenvolvido para demonstração local.
  23 |           Nenhum pagamento real é processado e nenhuma aprovação substitui credenciamento oficial
  24 |           junto aos órgãos de trânsito.
  25 |         </div>
  26 | 
  27 |         <section className="stack-sm">
  28 |           <h2>1. Natureza do serviço (RN01 e RN07)</h2>
  29 |           <p className="muted">
  30 |             O AutoConecta conecta candidatos à aprendizagem prática de direção com instrutores
  31 |             cadastrados e validados internamente pela administração da plataforma. Os relatórios de
  32 |             aulas e histórico de progresso possuem finalidade estritamente pedagógica e interna, não
  33 |             substituindo registros oficiais exigidos pelo DETRAN ou SENATRAN.
  34 |           </p>
  35 |         </section>
  36 | 
  37 |         <section className="stack-sm">
  38 |           <h2>2. Pagamentos simulados (RN04)</h2>
  39 |           <p className="muted">
  40 |             Nesta versão V1.0, as opções Pix demonstrativo, Cartão demonstrativo e Boleto
  41 |             demonstrativo são processadas exclusivamente pelo provedor local{' '}
  42 |             <code>MockPaymentProvider</code>. Não informe dados bancários reais, números de cartão
  43 |             ou senhas financeiras.
  44 |           </p>
  45 |         </section>
  46 | 
  47 |         <section className="stack-sm">
  48 |           <h2>3. Privacidade e controle de acesso (RN05)</h2>
  49 |           <p className="muted">
  50 |             As senhas são armazenadas com hash criptográfico (bcryptjs), sessões utilizam cookies
  51 |             HttpOnly e os documentos profissionais enviados pelos instrutores permanecem em
  52 |             armazenamento local privado, acessíveis somente ao próprio instrutor e à equipe
  53 |             administrativa autorizada.
  54 |           </p>
  55 |         </section>
  56 |       </div>
  57 |     </div>
  58 |   );
  59 | }
  60 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `react-router-dom` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../assets/logo-autoconecta.png` para uso neste arquivo.
- **Linha 4:** Linha em branco para separação visual entre blocos.
- **Linha 5:** Declara função ou componente funcional React reutilizável.
- **Linha 6:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 7:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="auth-page" style={{ alignItems: 'start', paddingBlock: 32 }`).
- **Linha 8:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack" style={{ width: 'min(760px, 100%)' }}>`).
- **Linha 9:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 10:** Elemento JSX estruturando a interface semântica e acessível do componente (`<img src={logoAutoConecta} alt="AutoConecta" className="brand-img" />`).
- **Linha 11:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/login" className="btn btn-outline btn-sm">`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Voltar ao login`).
- **Linha 13:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 14:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 15:** Linha em branco para separação visual entre blocos.
- **Linha 16:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Termos de Uso e Aviso de Privacidade (Demonstrativo)</h1>`).
- **Linha 17:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip gray" style={{ width: 'fit-content' }}>`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Protótipo Acadêmico V1.0 — Universidade Estadual da Paraíba (UEPB)`).
- **Linha 19:** Elemento JSX estruturando a interface semântica e acessível do componente (`</span>`).
- **Linha 20:** Linha em branco para separação visual entre blocos.
- **Linha 21:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="note">`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Este sistema é um protótipo funcional acadêmico desenvolvido para demonstração l`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Nenhum pagamento real é processado e nenhuma aprovação substitui credenciamento `).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`junto aos órgãos de trânsito.`).
- **Linha 25:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 26:** Linha em branco para separação visual entre blocos.
- **Linha 27:** Elemento JSX estruturando a interface semântica e acessível do componente (`<section className="stack-sm">`).
- **Linha 28:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>1. Natureza do serviço (RN01 e RN07)</h2>`).
- **Linha 29:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`O AutoConecta conecta candidatos à aprendizagem prática de direção com instrutor`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cadastrados e validados internamente pela administração da plataforma. Os relató`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aulas e histórico de progresso possuem finalidade estritamente pedagógica e inte`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`substituindo registros oficiais exigidos pelo DETRAN ou SENATRAN.`).
- **Linha 34:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 35:** Elemento JSX estruturando a interface semântica e acessível do componente (`</section>`).
- **Linha 36:** Linha em branco para separação visual entre blocos.
- **Linha 37:** Elemento JSX estruturando a interface semântica e acessível do componente (`<section className="stack-sm">`).
- **Linha 38:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>2. Pagamentos simulados (RN04)</h2>`).
- **Linha 39:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Nesta versão V1.0, as opções Pix demonstrativo, Cartão demonstrativo e Boleto`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`demonstrativo são processadas exclusivamente pelo provedor local{' '}`).
- **Linha 42:** Elemento JSX estruturando a interface semântica e acessível do componente (`<code>MockPaymentProvider</code>. Não informe dados bancários reais, número`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ou senhas financeiras.`).
- **Linha 44:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 45:** Elemento JSX estruturando a interface semântica e acessível do componente (`</section>`).
- **Linha 46:** Linha em branco para separação visual entre blocos.
- **Linha 47:** Elemento JSX estruturando a interface semântica e acessível do componente (`<section className="stack-sm">`).
- **Linha 48:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>3. Privacidade e controle de acesso (RN05)</h2>`).
- **Linha 49:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`As senhas são armazenadas com hash criptográfico (bcryptjs), sessões utilizam co`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`HttpOnly e os documentos profissionais enviados pelos instrutores permanecem em`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`armazenamento local privado, acessíveis somente ao próprio instrutor e à equipe`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`administrativa autorizada.`).
- **Linha 54:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 55:** Elemento JSX estruturando a interface semântica e acessível do componente (`</section>`).
- **Linha 56:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 57:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 58:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 59:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 60:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/auth/LoginPage.tsx`

- **Caminho completo:** `frontend/src/pages/auth/LoginPage.tsx`
- **Total de linhas:** 156
- **Finalidade:** Implementa as telas públicas de autenticação, seleção de perfil no cadastro e termos acadêmicos demonstrativos.
- **Dependências:** `react`, `react-router-dom`, `../../assets/logo-autoconecta.png`, `../../contexts/AuthContext`, `../../services/api`, `../../components/Feedback`
- **Relação com outros arquivos:** Utiliza `AppShell`, `AuthContext` e serviços em `frontend/src/services/`.
- **Regras de negócio relacionadas:** US01, US17, RN05 (bcryptjs, JWT HttpOnly, CSRF Double-Submit, cadastro público restrito a candidato/instrutor).
- **Exemplo prático de utilização:** Acessível via React Router conforme mapeamento em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 15 | `LoginPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 25 | `handleSubmit` | Sim (`async`) | `e: React.FormEvent` | `inferido pelo TypeScript` |
| 39 | `fillDemo` | Não | `demoEmail: string` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useState } from 'react';
   2 | import { Link, useNavigate } from 'react-router-dom';
   3 | import logoAutoConecta from '../../assets/logo-autoconecta.png';
   4 | import { getHomePathForRole, useAuth } from '../../contexts/AuthContext';
   5 | import { ApiError } from '../../services/api';
   6 | import { ErrorBanner } from '../../components/Feedback';
   7 | 
   8 | const DEMO_ACCOUNTS = [
   9 |   { label: 'Candidato (João)', email: 'candidato@autoconecta.test' },
  10 |   { label: 'Instrutor (Carlos)', email: 'instrutor@autoconecta.test' },
  11 |   { label: 'Instrutor Pendente (Rafael)', email: 'pendente@autoconecta.test' },
  12 |   { label: 'Administrador', email: 'admin@autoconecta.test' },
  13 | ];
  14 | 
  15 | export function LoginPage() {
  16 |   const { login } = useAuth();
  17 |   const navigate = useNavigate();
  18 | 
  19 |   const [email, setEmail] = useState('');
  20 |   const [senha, setSenha] = useState('');
  21 |   const [showPassword, setShowPassword] = useState(false);
  22 |   const [submitting, setSubmitting] = useState(false);
  23 |   const [error, setError] = useState<string | null>(null);
  24 | 
  25 |   async function handleSubmit(e: React.FormEvent) {
  26 |     e.preventDefault();
  27 |     setError(null);
  28 |     setSubmitting(true);
  29 |     try {
  30 |       const user = await login(email, senha);
  31 |       navigate(getHomePathForRole(user.perfil), { replace: true });
  32 |     } catch (err) {
  33 |       setError(err instanceof ApiError ? err.message : 'Não foi possível entrar. Tente novamente.');
  34 |     } finally {
  35 |       setSubmitting(false);
  36 |     }
  37 |   }
  38 | 
  39 |   function fillDemo(demoEmail: string) {
  40 |     setEmail(demoEmail);
  41 |     setSenha('AutoConecta@123');
  42 |     setError(null);
  43 |   }
  44 | 
  45 |   return (
  46 |     <div className="auth-page">
  47 |       <div className="auth-card stack">
  48 |         <div style={{ textAlign: 'center' }}>
  49 |           <img
  50 |             src={logoAutoConecta}
  51 |             alt="AutoConecta"
  52 |             style={{ width: 210, height: 'auto', margin: '0 auto 10px', display: 'block' }}
  53 |           />
  54 |           <p className="muted">Encontre o instrutor ideal para suas aulas práticas de direção.</p>
  55 |         </div>
  56 | 
  57 |         <div className="auth-tabs" role="tablist" aria-label="Modo de acesso">
  58 |           <Link to="/login" className="auth-tab active" aria-current="page">
  59 |             Entrar
  60 |           </Link>
  61 |           <Link to="/cadastro" className="auth-tab">
  62 |             Cadastrar
  63 |           </Link>
  64 |         </div>
  65 | 
  66 |         <div>
  67 |           <h1 style={{ fontSize: '1.45rem' }}>Bem-vindo!</h1>
  68 |           <p className="muted" style={{ marginTop: 4 }}>
  69 |             Faça login com seu e-mail e senha cadastrados.
  70 |           </p>
  71 |         </div>
  72 | 
  73 |         <ErrorBanner message={error} />
  74 | 
  75 |         <form onSubmit={handleSubmit} className="stack" noValidate>
  76 |           <div className="form-group">
  77 |             <label className="form-label" htmlFor="login-email">
  78 |               E-mail <span aria-hidden="true">*</span>
  79 |             </label>
  80 |             <input
  81 |               id="login-email"
  82 |               name="email"
  83 |               type="email"
  84 |               required
  85 |               autoComplete="username"
  86 |               autoCapitalize="none"
  87 |               autoCorrect="off"
  88 |               spellCheck={false}
  89 |               placeholder="seu.email@exemplo.com"
  90 |               value={email}
  91 |               onChange={(e) => setEmail(e.target.value)}
  92 |             />
  93 |           </div>
  94 | 
  95 |           <div className="form-group">
  96 |             <label className="form-label" htmlFor="login-password">
  97 |               Senha <span aria-hidden="true">*</span>
  98 |             </label>
  99 |             <div className="password-wrap">
 100 |               <input
 101 |                 id="login-password"
 102 |                 name="senha"
 103 |                 type={showPassword ? 'text' : 'password'}
 104 |                 required
 105 |                 autoComplete="current-password"
 106 |                 placeholder="Sua senha"
 107 |                 value={senha}
 108 |                 onChange={(e) => setSenha(e.target.value)}
 109 |               />
 110 |               <button
 111 |                 type="button"
 112 |                 className="password-toggle"
 113 |                 aria-pressed={showPassword}
 114 |                 aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
 115 |                 onClick={() => setShowPassword((prev) => !prev)}
 116 |               >
 117 |                 {showPassword ? 'Ocultar' : 'Ver'}
 118 |               </button>
 119 |             </div>
 120 |           </div>
 121 | 
 122 |           <button type="submit" className="btn btn-block" disabled={submitting}>
 123 |             {submitting ? 'Entrando...' : 'Entrar'}
 124 |           </button>
 125 |         </form>
 126 | 
 127 |         <div className="line" />
 128 | 
 129 |         <div className="stack-sm">
 130 |           <div className="eyebrow">Acesso rápido • Ambiente demonstrativo local</div>
 131 |           <div className="row" style={{ gap: 6 }}>
 132 |             {DEMO_ACCOUNTS.map((acc) => (
 133 |               <button
 134 |                 key={acc.email}
 135 |                 type="button"
 136 |                 className="btn btn-outline btn-sm"
 137 |                 onClick={() => fillDemo(acc.email)}
 138 |               >
 139 |                 {acc.label}
 140 |               </button>
 141 |             ))}
 142 |           </div>
 143 |           <small>
 144 |             Contas exclusivas para demonstração acadêmica (UEPB). Senha local preenchida ao selecionar.
 145 |           </small>
 146 |         </div>
 147 | 
 148 |         <p style={{ textAlign: 'center', fontSize: 13 }} className="muted">
 149 |           Não tem uma conta? <Link to="/cadastro">Cadastre-se</Link> •{' '}
 150 |           <Link to="/termos">Termos e privacidade</Link>
 151 |         </p>
 152 |       </div>
 153 |     </div>
 154 |   );
 155 | }
 156 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `react-router-dom` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../assets/logo-autoconecta.png` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../contexts/AuthContext` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../services/api` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 7:** Linha em branco para separação visual entre blocos.
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const DEMO_ACCOUNTS = [`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ label: 'Candidato (João)', email: 'candidato@autoconecta.test' },`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ label: 'Instrutor (Carlos)', email: 'instrutor@autoconecta.test' },`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ label: 'Instrutor Pendente (Rafael)', email: 'pendente@autoconecta.test' },`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ label: 'Administrador', email: 'admin@autoconecta.test' },`).
- **Linha 13:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Declara função ou componente funcional React reutilizável.
- **Linha 16:** Consome o contexto global `AuthContext` para acessar o usuário autenticado e funções de sessão.
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const navigate = useNavigate();`).
- **Linha 18:** Linha em branco para separação visual entre blocos.
- **Linha 19:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 20:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 21:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 22:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 23:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 24:** Linha em branco para separação visual entre blocos.
- **Linha 25:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSubmitting(true);`).
- **Linha 29:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 30:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`navigate(getHomePathForRole(user.perfil), { replace: true });`).
- **Linha 32:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Não foi possível entrar. Tente`).
- **Linha 34:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSubmitting(false);`).
- **Linha 36:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 37:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 38:** Linha em branco para separação visual entre blocos.
- **Linha 39:** Declara função ou componente funcional React reutilizável.
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setEmail(demoEmail);`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSenha('AutoConecta@123');`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 43:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 44:** Linha em branco para separação visual entre blocos.
- **Linha 45:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 46:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="auth-page">`).
- **Linha 47:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="auth-card stack">`).
- **Linha 48:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div style={{ textAlign: 'center' }}>`).
- **Linha 49:** Elemento JSX estruturando a interface semântica e acessível do componente (`<img`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`src={logoAutoConecta}`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`alt="AutoConecta"`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`style={{ width: 210, height: 'auto', margin: '0 auto 10px', display: 'block' }}`).
- **Linha 53:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 54:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">Encontre o instrutor ideal para suas aulas práticas de`).
- **Linha 55:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 56:** Linha em branco para separação visual entre blocos.
- **Linha 57:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="auth-tabs" role="tablist" aria-label="Modo de acesso">`).
- **Linha 58:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/login" className="auth-tab active" aria-current="page">`).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Entrar`).
- **Linha 60:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 61:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/cadastro" className="auth-tab">`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Cadastrar`).
- **Linha 63:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 64:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 65:** Linha em branco para separação visual entre blocos.
- **Linha 66:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 67:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1 style={{ fontSize: '1.45rem' }}>Bem-vindo!</h1>`).
- **Linha 68:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Faça login com seu e-mail e senha cadastrados.`).
- **Linha 70:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 71:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 72:** Linha em branco para separação visual entre blocos.
- **Linha 73:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 74:** Linha em branco para separação visual entre blocos.
- **Linha 75:** Elemento JSX estruturando a interface semântica e acessível do componente (`<form onSubmit={handleSubmit} className="stack" noValidate>`).
- **Linha 76:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 77:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="login-email">`).
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`E-mail <span aria-hidden="true">*</span>`).
- **Linha 79:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 80:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="login-email"`).
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`name="email"`).
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="email"`).
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autoComplete="username"`).
- **Linha 86:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autoCapitalize="none"`).
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autoCorrect="off"`).
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`spellCheck={false}`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="seu.email@exemplo.com"`).
- **Linha 90:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={email}`).
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setEmail(e.target.value)}`).
- **Linha 92:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 93:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 94:** Linha em branco para separação visual entre blocos.
- **Linha 95:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 96:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="login-password">`).
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Senha <span aria-hidden="true">*</span>`).
- **Linha 98:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 99:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="password-wrap">`).
- **Linha 100:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="login-password"`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`name="senha"`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type={showPassword ? 'text' : 'password'}`).
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autoComplete="current-password"`).
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Sua senha"`).
- **Linha 107:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={senha}`).
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setSenha(e.target.value)}`).
- **Linha 109:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 110:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 111:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 112:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="password-toggle"`).
- **Linha 113:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aria-pressed={showPassword}`).
- **Linha 114:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}`).
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => setShowPassword((prev) => !prev)}`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 117:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{showPassword ? 'Ocultar' : 'Ver'}`).
- **Linha 118:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 119:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 120:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 121:** Linha em branco para separação visual entre blocos.
- **Linha 122:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="submit" className="btn btn-block" disabled={submitting}>`).
- **Linha 123:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{submitting ? 'Entrando...' : 'Entrar'}`).
- **Linha 124:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 125:** Elemento JSX estruturando a interface semântica e acessível do componente (`</form>`).
- **Linha 126:** Linha em branco para separação visual entre blocos.
- **Linha 127:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="line" />`).
- **Linha 128:** Linha em branco para separação visual entre blocos.
- **Linha 129:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack-sm">`).
- **Linha 130:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="eyebrow">Acesso rápido • Ambiente demonstrativo local</div>`).
- **Linha 131:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" style={{ gap: 6 }}>`).
- **Linha 132:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{DEMO_ACCOUNTS.map((acc) => (`).
- **Linha 133:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 134:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`key={acc.email}`).
- **Linha 135:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 136:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-outline btn-sm"`).
- **Linha 137:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => fillDemo(acc.email)}`).
- **Linha 138:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 139:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{acc.label}`).
- **Linha 140:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 141:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 142:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 143:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Contas exclusivas para demonstração acadêmica (UEPB). Senha local preenchida ao `).
- **Linha 145:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 146:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 147:** Linha em branco para separação visual entre blocos.
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p style={{ textAlign: 'center', fontSize: 13 }} className="muted">`).
- **Linha 149:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Não tem uma conta? <Link to="/cadastro">Cadastre-se</Link> •{' '}`).
- **Linha 150:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/termos">Termos e privacidade</Link>`).
- **Linha 151:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 152:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 153:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 154:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 155:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 156:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/auth/RegisterPage.tsx`

- **Caminho completo:** `frontend/src/pages/auth/RegisterPage.tsx`
- **Total de linhas:** 392
- **Finalidade:** Implementa as telas públicas de autenticação, seleção de perfil no cadastro e termos acadêmicos demonstrativos.
- **Dependências:** `react`, `react-router-dom`, `../../assets/logo-autoconecta.png`, `../../contexts/AuthContext`, `../../services/api`, `../../components/Feedback`
- **Relação com outros arquivos:** Utiliza `AppShell`, `AuthContext` e serviços em `frontend/src/services/`.
- **Regras de negócio relacionadas:** US01, US17, RN05 (bcryptjs, JWT HttpOnly, CSRF Double-Submit, cadastro público restrito a candidato/instrutor).
- **Exemplo prático de utilização:** Acessível via React Router conforme mapeamento em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 8 | `RegisterPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 36 | `handleSubmit` | Sim (`async`) | `e: React.FormEvent` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useState } from 'react';
   2 | import { Link, useNavigate } from 'react-router-dom';
   3 | import logoAutoConecta from '../../assets/logo-autoconecta.png';
   4 | import { getHomePathForRole, useAuth } from '../../contexts/AuthContext';
   5 | import { ApiError } from '../../services/api';
   6 | import { ErrorBanner } from '../../components/Feedback';
   7 | 
   8 | export function RegisterPage() {
   9 |   const { register } = useAuth();
  10 |   const navigate = useNavigate();
  11 | 
  12 |   const [perfil, setPerfil] = useState<'CANDIDATO' | 'INSTRUTOR'>('CANDIDATO');
  13 |   const [nome, setNome] = useState('');
  14 |   const [email, setEmail] = useState('');
  15 |   const [telefone, setTelefone] = useState('');
  16 |   const [municipio, setMunicipio] = useState('Patos');
  17 |   const [uf, setUf] = useState('PB');
  18 |   const [senha, setSenha] = useState('');
  19 |   const [confirmarSenha, setConfirmarSenha] = useState('');
  20 | 
  21 |   // Candidato
  22 |   const [objetivo, setObjetivo] = useState('PRIMEIRA_HABILITACAO');
  23 |   const [categoria, setCategoria] = useState('B');
  24 | 
  25 |   // Instrutor
  26 |   const [precoHora, setPrecoHora] = useState('80');
  27 |   const [regiaoAtuacao, setRegiaoAtuacao] = useState('');
  28 |   const [autorizacaoNumero, setAutorizacaoNumero] = useState('');
  29 |   const [autorizacaoValidade, setAutorizacaoValidade] = useState('');
  30 |   const [bio, setBio] = useState('');
  31 | 
  32 |   const [aceitaTermos, setAceitaTermos] = useState(false);
  33 |   const [submitting, setSubmitting] = useState(false);
  34 |   const [error, setError] = useState<string | null>(null);
  35 | 
  36 |   async function handleSubmit(e: React.FormEvent) {
  37 |     e.preventDefault();
  38 |     setError(null);
  39 |     if (senha !== confirmarSenha) {
  40 |       setError('A confirmação de senha não confere.');
  41 |       return;
  42 |     }
  43 |     if (!aceitaTermos) {
  44 |       setError('É necessário aceitar os termos demonstrativos de uso e privacidade.');
  45 |       return;
  46 |     }
  47 |     setSubmitting(true);
  48 |     try {
  49 |       const user = await register({
  50 |         nome,
  51 |         email,
  52 |         telefone,
  53 |         municipio,
  54 |         uf: uf.toUpperCase(),
  55 |         perfil,
  56 |         senha,
  57 |         confirmarSenha,
  58 |         objetivo: perfil === 'CANDIDATO' ? objetivo : undefined,
  59 |         categoria: perfil === 'CANDIDATO' ? categoria : undefined,
  60 |         preco_hora: perfil === 'INSTRUTOR' ? Number(precoHora) : undefined,
  61 |         regiao_atuacao: perfil === 'INSTRUTOR' ? regiaoAtuacao : undefined,
  62 |         autorizacao_numero: perfil === 'INSTRUTOR' ? autorizacaoNumero : undefined,
  63 |         autorizacao_validade: perfil === 'INSTRUTOR' ? autorizacaoValidade : undefined,
  64 |         bio: perfil === 'INSTRUTOR' ? bio : undefined,
  65 |         aceitaTermos,
  66 |       });
  67 |       navigate(getHomePathForRole(user.perfil), { replace: true });
  68 |     } catch (err) {
  69 |       setError(err instanceof ApiError ? err.message : 'Erro ao concluir cadastro.');
  70 |     } finally {
  71 |       setSubmitting(false);
  72 |     }
  73 |   }
  74 | 
  75 |   return (
  76 |     <div className="auth-page">
  77 |       <div className="auth-card stack" style={{ width: 'min(560px, 100%)' }}>
  78 |         <div style={{ textAlign: 'center' }}>
  79 |           <img
  80 |             src={logoAutoConecta}
  81 |             alt="AutoConecta"
  82 |             style={{ width: 190, height: 'auto', margin: '0 auto 8px', display: 'block' }}
  83 |           />
  84 |           <p className="muted">Crie sua conta como candidato ou instrutor prático.</p>
  85 |         </div>
  86 | 
  87 |         <div className="auth-tabs">
  88 |           <Link to="/login" className="auth-tab">
  89 |             Entrar
  90 |           </Link>
  91 |           <Link to="/cadastro" className="auth-tab active" aria-current="page">
  92 |             Cadastrar
  93 |           </Link>
  94 |         </div>
  95 | 
  96 |         <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
  97 |           <legend className="form-label" style={{ marginBottom: 8 }}>
  98 |             Selecione seu perfil de acesso
  99 |           </legend>
 100 |           <div className="grid g2">
 101 |             <label
 102 |               className="panel-compact row"
 103 |               style={{
 104 |                 cursor: 'pointer',
 105 |                 borderColor: perfil === 'CANDIDATO' ? 'var(--accent)' : undefined,
 106 |               }}
 107 |             >
 108 |               <input
 109 |                 type="radio"
 110 |                 name="perfil"
 111 |                 value="CANDIDATO"
 112 |                 checked={perfil === 'CANDIDATO'}
 113 |                 onChange={() => setPerfil('CANDIDATO')}
 114 |               />
 115 |               <div>
 116 |                 <strong>Candidato</strong>
 117 |                 <br />
 118 |                 <small>Buscar instrutores e agendar aulas</small>
 119 |               </div>
 120 |             </label>
 121 |             <label
 122 |               className="panel-compact row"
 123 |               style={{
 124 |                 cursor: 'pointer',
 125 |                 borderColor: perfil === 'INSTRUTOR' ? 'var(--accent)' : undefined,
 126 |               }}
 127 |             >
 128 |               <input
 129 |                 type="radio"
 130 |                 name="perfil"
 131 |                 value="INSTRUTOR"
 132 |                 checked={perfil === 'INSTRUTOR'}
 133 |                 onChange={() => setPerfil('INSTRUTOR')}
 134 |               />
 135 |               <div>
 136 |                 <strong>Instrutor</strong>
 137 |                 <br />
 138 |                 <small>Oferecer aulas após validação (RN01)</small>
 139 |               </div>
 140 |             </label>
 141 |           </div>
 142 |         </fieldset>
 143 | 
 144 |         <ErrorBanner message={error} />
 145 | 
 146 |         <form onSubmit={handleSubmit} className="stack">
 147 |           <div className="form-group">
 148 |             <label className="form-label" htmlFor="reg-nome">
 149 |               Nome completo *
 150 |             </label>
 151 |             <input
 152 |               id="reg-nome"
 153 |               name="nome"
 154 |               type="text"
 155 |               required
 156 |               minLength={3}
 157 |               autoComplete="name"
 158 |               value={nome}
 159 |               onChange={(e) => setNome(e.target.value)}
 160 |             />
 161 |           </div>
 162 | 
 163 |           <div className="grid g2">
 164 |             <div className="form-group">
 165 |               <label className="form-label" htmlFor="reg-email">
 166 |                 E-mail *
 167 |               </label>
 168 |               <input
 169 |                 id="reg-email"
 170 |                 name="email"
 171 |                 type="email"
 172 |                 required
 173 |                 autoComplete="email"
 174 |                 autoCapitalize="none"
 175 |                 value={email}
 176 |                 onChange={(e) => setEmail(e.target.value)}
 177 |               />
 178 |             </div>
 179 | 
 180 |             <div className="form-group">
 181 |               <label className="form-label" htmlFor="reg-tel">
 182 |                 Telefone *
 183 |               </label>
 184 |               <input
 185 |                 id="reg-tel"
 186 |                 name="telefone"
 187 |                 type="tel"
 188 |                 required
 189 |                 autoComplete="tel"
 190 |                 placeholder="(83) 99999-0000"
 191 |                 value={telefone}
 192 |                 onChange={(e) => setTelefone(e.target.value)}
 193 |               />
 194 |             </div>
 195 |           </div>
 196 | 
 197 |           <div className="grid g2">
 198 |             <div className="form-group">
 199 |               <label className="form-label" htmlFor="reg-mun">
 200 |                 Município *
 201 |               </label>
 202 |               <input
 203 |                 id="reg-mun"
 204 |                 name="municipio"
 205 |                 type="text"
 206 |                 required
 207 |                 value={municipio}
 208 |                 onChange={(e) => setMunicipio(e.target.value)}
 209 |               />
 210 |             </div>
 211 | 
 212 |             <div className="form-group">
 213 |               <label className="form-label" htmlFor="reg-uf">
 214 |                 UF *
 215 |               </label>
 216 |               <input
 217 |                 id="reg-uf"
 218 |                 name="uf"
 219 |                 type="text"
 220 |                 required
 221 |                 maxLength={2}
 222 |                 value={uf}
 223 |                 onChange={(e) => setUf(e.target.value.toUpperCase())}
 224 |               />
 225 |             </div>
 226 |           </div>
 227 | 
 228 |           {perfil === 'CANDIDATO' ? (
 229 |             <div className="grid g2">
 230 |               <div className="form-group">
 231 |                 <label className="form-label" htmlFor="reg-obj">
 232 |                   Objetivo da aprendizagem
 233 |                 </label>
 234 |                 <select
 235 |                   id="reg-obj"
 236 |                   name="objetivo"
 237 |                   value={objetivo}
 238 |                   onChange={(e) => setObjetivo(e.target.value)}
 239 |                 >
 240 |                   <option value="PRIMEIRA_HABILITACAO">Primeira habilitação</option>
 241 |                   <option value="REFORCO_EXAME_PRATICO">Reforço para exame prático</option>
 242 |                   <option value="APRIMORAMENTO_RETOMADA">Aprimoramento ou retomada da direção</option>
 243 |                 </select>
 244 |               </div>
 245 |               <div className="form-group">
 246 |                 <label className="form-label" htmlFor="reg-cat">
 247 |                   Categoria pretendida
 248 |                 </label>
 249 |                 <select
 250 |                   id="reg-cat"
 251 |                   name="categoria"
 252 |                   value={categoria}
 253 |                   onChange={(e) => setCategoria(e.target.value)}
 254 |                 >
 255 |                   <option value="B">Categoria B (Automóvel)</option>
 256 |                   <option value="A">Categoria A (Motocicleta)</option>
 257 |                   <option value="AB">Categoria AB</option>
 258 |                   <option value="C">Categoria C</option>
 259 |                   <option value="D">Categoria D</option>
 260 |                   <option value="E">Categoria E</option>
 261 |                 </select>
 262 |               </div>
 263 |             </div>
 264 |           ) : (
 265 |             <div className="stack">
 266 |               <div className="note">
 267 |                 RN01: Todo instrutor inicia em situação <strong>PENDENTE</strong> e somente aparece
 268 |                 na busca ou recebe agendamentos após validação administrativa da plataforma.
 269 |               </div>
 270 |               <div className="grid g2">
 271 |                 <div className="form-group">
 272 |                   <label className="form-label" htmlFor="reg-preco">
 273 |                     Preço por hora (R$)
 274 |                   </label>
 275 |                   <input
 276 |                     id="reg-preco"
 277 |                     type="number"
 278 |                     min={20}
 279 |                     max={1000}
 280 |                     step="1"
 281 |                     value={precoHora}
 282 |                     onChange={(e) => setPrecoHora(e.target.value)}
 283 |                   />
 284 |                 </div>
 285 |                 <div className="form-group">
 286 |                   <label className="form-label" htmlFor="reg-regiao">
 287 |                     Região de atuação
 288 |                   </label>
 289 |                   <input
 290 |                     id="reg-regiao"
 291 |                     type="text"
 292 |                     placeholder="Ex.: Centro e bairros próximos"
 293 |                     value={regiaoAtuacao}
 294 |                     onChange={(e) => setRegiaoAtuacao(e.target.value)}
 295 |                   />
 296 |                 </div>
 297 |               </div>
 298 |               <div className="grid g2">
 299 |                 <div className="form-group">
 300 |                   <label className="form-label" htmlFor="reg-auth-num">
 301 |                     Autorização profissional (demo)
 302 |                   </label>
 303 |                   <input
 304 |                     id="reg-auth-num"
 305 |                     type="text"
 306 |                     placeholder="Ex.: DEMO-PB-2026-010"
 307 |                     value={autorizacaoNumero}
 308 |                     onChange={(e) => setAutorizacaoNumero(e.target.value)}
 309 |                   />
 310 |                 </div>
 311 |                 <div className="form-group">
 312 |                   <label className="form-label" htmlFor="reg-auth-val">
 313 |                     Validade da autorização
 314 |                   </label>
 315 |                   <input
 316 |                     id="reg-auth-val"
 317 |                     type="date"
 318 |                     value={autorizacaoValidade}
 319 |                     onChange={(e) => setAutorizacaoValidade(e.target.value)}
 320 |                   />
 321 |                 </div>
 322 |               </div>
 323 |               <div className="form-group">
 324 |                 <label className="form-label" htmlFor="reg-bio">
 325 |                   Apresentação profissional
 326 |                 </label>
 327 |                 <textarea
 328 |                   id="reg-bio"
 329 |                   placeholder="Descreva sua experiência e metodologia de ensino..."
 330 |                   value={bio}
 331 |                   onChange={(e) => setBio(e.target.value)}
 332 |                 />
 333 |               </div>
 334 |             </div>
 335 |           )}
 336 | 
 337 |           <div className="grid g2">
 338 |             <div className="form-group">
 339 |               <label className="form-label" htmlFor="reg-senha">
 340 |                 Senha * (mín. 8 caracteres)
 341 |               </label>
 342 |               <input
 343 |                 id="reg-senha"
 344 |                 name="senha"
 345 |                 type="password"
 346 |                 required
 347 |                 minLength={8}
 348 |                 autoComplete="new-password"
 349 |                 value={senha}
 350 |                 onChange={(e) => setSenha(e.target.value)}
 351 |               />
 352 |             </div>
 353 | 
 354 |             <div className="form-group">
 355 |               <label className="form-label" htmlFor="reg-conf">
 356 |                 Confirmar senha *
 357 |               </label>
 358 |               <input
 359 |                 id="reg-conf"
 360 |                 name="confirmarSenha"
 361 |                 type="password"
 362 |                 required
 363 |                 minLength={8}
 364 |                 autoComplete="new-password"
 365 |                 value={confirmarSenha}
 366 |                 onChange={(e) => setConfirmarSenha(e.target.value)}
 367 |               />
 368 |             </div>
 369 |           </div>
 370 | 
 371 |           <label className="row" style={{ cursor: 'pointer', alignItems: 'flex-start' }}>
 372 |             <input
 373 |               type="checkbox"
 374 |               checked={aceitaTermos}
 375 |               onChange={(e) => setAceitaTermos(e.target.checked)}
 376 |               style={{ marginTop: 3 }}
 377 |             />
 378 |             <span style={{ fontSize: 12.5 }}>
 379 |               Li e concordo com os <Link to="/termos">Termos de Uso e Aviso de Privacidade</Link>{' '}
 380 |               do protótipo acadêmico AutoConecta (UEPB).
 381 |             </span>
 382 |           </label>
 383 | 
 384 |           <button type="submit" className="btn btn-block" disabled={submitting}>
 385 |             {submitting ? 'Criando conta...' : 'Criar conta'}
 386 |           </button>
 387 |         </form>
 388 |       </div>
 389 |     </div>
 390 |   );
 391 | }
 392 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `react-router-dom` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../assets/logo-autoconecta.png` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../contexts/AuthContext` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../services/api` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 7:** Linha em branco para separação visual entre blocos.
- **Linha 8:** Declara função ou componente funcional React reutilizável.
- **Linha 9:** Consome o contexto global `AuthContext` para acessar o usuário autenticado e funções de sessão.
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const navigate = useNavigate();`).
- **Linha 11:** Linha em branco para separação visual entre blocos.
- **Linha 12:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 13:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 14:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 15:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 16:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 17:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 18:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 19:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 20:** Linha em branco para separação visual entre blocos.
- **Linha 21:** Comentário explicativo de código / documentação interna.
- **Linha 22:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 23:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 24:** Linha em branco para separação visual entre blocos.
- **Linha 25:** Comentário explicativo de código / documentação interna.
- **Linha 26:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 27:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 28:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 29:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 30:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 31:** Linha em branco para separação visual entre blocos.
- **Linha 32:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 33:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 34:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 35:** Linha em branco para separação visual entre blocos.
- **Linha 36:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 39:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('A confirmação de senha não confere.');`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`return;`).
- **Linha 42:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 43:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('É necessário aceitar os termos demonstrativos de uso e privacidade.');`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`return;`).
- **Linha 46:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSubmitting(true);`).
- **Linha 48:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 49:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome,`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email,`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone,`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio,`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: uf.toUpperCase(),`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil,`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`senha,`).
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`confirmarSenha,`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`objetivo: perfil === 'CANDIDATO' ? objetivo : undefined,`).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`categoria: perfil === 'CANDIDATO' ? categoria : undefined,`).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora: perfil === 'INSTRUTOR' ? Number(precoHora) : undefined,`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atuacao: perfil === 'INSTRUTOR' ? regiaoAtuacao : undefined,`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_numero: perfil === 'INSTRUTOR' ? autorizacaoNumero : undefined,`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_validade: perfil === 'INSTRUTOR' ? autorizacaoValidade : undefined,`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bio: perfil === 'INSTRUTOR' ? bio : undefined,`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aceitaTermos,`).
- **Linha 66:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`navigate(getHomePathForRole(user.perfil), { replace: true });`).
- **Linha 68:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao concluir cadastro.');`).
- **Linha 70:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSubmitting(false);`).
- **Linha 72:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 73:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 74:** Linha em branco para separação visual entre blocos.
- **Linha 75:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 76:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="auth-page">`).
- **Linha 77:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="auth-card stack" style={{ width: 'min(560px, 100%)' }}>`).
- **Linha 78:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div style={{ textAlign: 'center' }}>`).
- **Linha 79:** Elemento JSX estruturando a interface semântica e acessível do componente (`<img`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`src={logoAutoConecta}`).
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`alt="AutoConecta"`).
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`style={{ width: 190, height: 'auto', margin: '0 auto 8px', display: 'block' }}`).
- **Linha 83:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 84:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">Crie sua conta como candidato ou instrutor prático.</p`).
- **Linha 85:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 86:** Linha em branco para separação visual entre blocos.
- **Linha 87:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="auth-tabs">`).
- **Linha 88:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/login" className="auth-tab">`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Entrar`).
- **Linha 90:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 91:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/cadastro" className="auth-tab active" aria-current="page">`).
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Cadastrar`).
- **Linha 93:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 94:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 95:** Linha em branco para separação visual entre blocos.
- **Linha 96:** Elemento JSX estruturando a interface semântica e acessível do componente (`<fieldset style={{ border: 0, padding: 0, margin: 0 }}>`).
- **Linha 97:** Elemento JSX estruturando a interface semântica e acessível do componente (`<legend className="form-label" style={{ marginBottom: 8 }}>`).
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Selecione seu perfil de acesso`).
- **Linha 99:** Elemento JSX estruturando a interface semântica e acessível do componente (`</legend>`).
- **Linha 100:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 101:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="panel-compact row"`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`style={{`).
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cursor: 'pointer',`).
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`borderColor: perfil === 'CANDIDATO' ? 'var(--accent)' : undefined,`).
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}}`).
- **Linha 107:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 108:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="radio"`).
- **Linha 110:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`name="perfil"`).
- **Linha 111:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value="CANDIDATO"`).
- **Linha 112:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`checked={perfil === 'CANDIDATO'}`).
- **Linha 113:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={() => setPerfil('CANDIDATO')}`).
- **Linha 114:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 115:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 116:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>Candidato</strong>`).
- **Linha 117:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 118:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Buscar instrutores e agendar aulas</small>`).
- **Linha 119:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 120:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 121:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label`).
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="panel-compact row"`).
- **Linha 123:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`style={{`).
- **Linha 124:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cursor: 'pointer',`).
- **Linha 125:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`borderColor: perfil === 'INSTRUTOR' ? 'var(--accent)' : undefined,`).
- **Linha 126:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}}`).
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 128:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 129:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="radio"`).
- **Linha 130:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`name="perfil"`).
- **Linha 131:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value="INSTRUTOR"`).
- **Linha 132:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`checked={perfil === 'INSTRUTOR'}`).
- **Linha 133:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={() => setPerfil('INSTRUTOR')}`).
- **Linha 134:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 135:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 136:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>Instrutor</strong>`).
- **Linha 137:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 138:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Oferecer aulas após validação (RN01)</small>`).
- **Linha 139:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 140:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 141:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 142:** Elemento JSX estruturando a interface semântica e acessível do componente (`</fieldset>`).
- **Linha 143:** Linha em branco para separação visual entre blocos.
- **Linha 144:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 145:** Linha em branco para separação visual entre blocos.
- **Linha 146:** Elemento JSX estruturando a interface semântica e acessível do componente (`<form onSubmit={handleSubmit} className="stack">`).
- **Linha 147:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="reg-nome">`).
- **Linha 149:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Nome completo *`).
- **Linha 150:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 151:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 152:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="reg-nome"`).
- **Linha 153:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`name="nome"`).
- **Linha 154:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 155:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 156:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`minLength={3}`).
- **Linha 157:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autoComplete="name"`).
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={nome}`).
- **Linha 159:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setNome(e.target.value)}`).
- **Linha 160:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 161:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 162:** Linha em branco para separação visual entre blocos.
- **Linha 163:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 164:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 165:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="reg-email">`).
- **Linha 166:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`E-mail *`).
- **Linha 167:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 168:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 169:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="reg-email"`).
- **Linha 170:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`name="email"`).
- **Linha 171:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="email"`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 173:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autoComplete="email"`).
- **Linha 174:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autoCapitalize="none"`).
- **Linha 175:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={email}`).
- **Linha 176:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setEmail(e.target.value)}`).
- **Linha 177:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 178:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 179:** Linha em branco para separação visual entre blocos.
- **Linha 180:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 181:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="reg-tel">`).
- **Linha 182:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Telefone *`).
- **Linha 183:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 184:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 185:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="reg-tel"`).
- **Linha 186:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`name="telefone"`).
- **Linha 187:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="tel"`).
- **Linha 188:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 189:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autoComplete="tel"`).
- **Linha 190:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="(83) 99999-0000"`).
- **Linha 191:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={telefone}`).
- **Linha 192:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setTelefone(e.target.value)}`).
- **Linha 193:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 194:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 195:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 196:** Linha em branco para separação visual entre blocos.
- **Linha 197:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 198:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 199:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="reg-mun">`).
- **Linha 200:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Município *`).
- **Linha 201:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 202:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 203:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="reg-mun"`).
- **Linha 204:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`name="municipio"`).
- **Linha 205:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 206:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 207:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={municipio}`).
- **Linha 208:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setMunicipio(e.target.value)}`).
- **Linha 209:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 210:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 211:** Linha em branco para separação visual entre blocos.
- **Linha 212:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 213:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="reg-uf">`).
- **Linha 214:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`UF *`).
- **Linha 215:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 216:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 217:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="reg-uf"`).
- **Linha 218:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`name="uf"`).
- **Linha 219:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 220:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 221:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`maxLength={2}`).
- **Linha 222:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={uf}`).
- **Linha 223:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setUf(e.target.value.toUpperCase())}`).
- **Linha 224:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 225:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 226:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 227:** Linha em branco para separação visual entre blocos.
- **Linha 228:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{perfil === 'CANDIDATO' ? (`).
- **Linha 229:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 230:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 231:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="reg-obj">`).
- **Linha 232:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Objetivo da aprendizagem`).
- **Linha 233:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 234:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 235:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="reg-obj"`).
- **Linha 236:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`name="objetivo"`).
- **Linha 237:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={objetivo}`).
- **Linha 238:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setObjetivo(e.target.value)}`).
- **Linha 239:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 240:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="PRIMEIRA_HABILITACAO">Primeira habilitação</option>`).
- **Linha 241:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="REFORCO_EXAME_PRATICO">Reforço para exame prático</option>`).
- **Linha 242:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="APRIMORAMENTO_RETOMADA">Aprimoramento ou retomada da direção`).
- **Linha 243:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 244:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 245:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 246:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="reg-cat">`).
- **Linha 247:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Categoria pretendida`).
- **Linha 248:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 249:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 250:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="reg-cat"`).
- **Linha 251:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`name="categoria"`).
- **Linha 252:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={categoria}`).
- **Linha 253:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setCategoria(e.target.value)}`).
- **Linha 254:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 255:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="B">Categoria B (Automóvel)</option>`).
- **Linha 256:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="A">Categoria A (Motocicleta)</option>`).
- **Linha 257:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="AB">Categoria AB</option>`).
- **Linha 258:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="C">Categoria C</option>`).
- **Linha 259:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="D">Categoria D</option>`).
- **Linha 260:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="E">Categoria E</option>`).
- **Linha 261:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 262:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 263:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 264:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 265:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 266:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="note">`).
- **Linha 267:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`RN01: Todo instrutor inicia em situação <strong>PENDENTE</strong> e somente apar`).
- **Linha 268:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`na busca ou recebe agendamentos após validação administrativa da plataforma.`).
- **Linha 269:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 270:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 271:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 272:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="reg-preco">`).
- **Linha 273:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Preço por hora (R$)`).
- **Linha 274:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 275:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 276:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="reg-preco"`).
- **Linha 277:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="number"`).
- **Linha 278:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`min={20}`).
- **Linha 279:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`max={1000}`).
- **Linha 280:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`step="1"`).
- **Linha 281:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={precoHora}`).
- **Linha 282:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setPrecoHora(e.target.value)}`).
- **Linha 283:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 284:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 285:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 286:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="reg-regiao">`).
- **Linha 287:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Região de atuação`).
- **Linha 288:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 289:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 290:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="reg-regiao"`).
- **Linha 291:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 292:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Ex.: Centro e bairros próximos"`).
- **Linha 293:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={regiaoAtuacao}`).
- **Linha 294:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setRegiaoAtuacao(e.target.value)}`).
- **Linha 295:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 296:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 297:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 298:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 299:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 300:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="reg-auth-num">`).
- **Linha 301:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Autorização profissional (demo)`).
- **Linha 302:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 303:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 304:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="reg-auth-num"`).
- **Linha 305:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 306:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Ex.: DEMO-PB-2026-010"`).
- **Linha 307:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={autorizacaoNumero}`).
- **Linha 308:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setAutorizacaoNumero(e.target.value)}`).
- **Linha 309:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 310:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 311:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 312:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="reg-auth-val">`).
- **Linha 313:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Validade da autorização`).
- **Linha 314:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 315:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 316:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="reg-auth-val"`).
- **Linha 317:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="date"`).
- **Linha 318:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={autorizacaoValidade}`).
- **Linha 319:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setAutorizacaoValidade(e.target.value)}`).
- **Linha 320:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 321:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 322:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 323:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 324:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="reg-bio">`).
- **Linha 325:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Apresentação profissional`).
- **Linha 326:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 327:** Elemento JSX estruturando a interface semântica e acessível do componente (`<textarea`).
- **Linha 328:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="reg-bio"`).
- **Linha 329:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Descreva sua experiência e metodologia de ensino..."`).
- **Linha 330:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={bio}`).
- **Linha 331:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setBio(e.target.value)}`).
- **Linha 332:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 333:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 334:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 335:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 336:** Linha em branco para separação visual entre blocos.
- **Linha 337:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 338:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 339:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="reg-senha">`).
- **Linha 340:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Senha * (mín. 8 caracteres)`).
- **Linha 341:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 342:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 343:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="reg-senha"`).
- **Linha 344:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`name="senha"`).
- **Linha 345:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="password"`).
- **Linha 346:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 347:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`minLength={8}`).
- **Linha 348:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autoComplete="new-password"`).
- **Linha 349:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={senha}`).
- **Linha 350:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setSenha(e.target.value)}`).
- **Linha 351:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 352:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 353:** Linha em branco para separação visual entre blocos.
- **Linha 354:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 355:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="reg-conf">`).
- **Linha 356:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Confirmar senha *`).
- **Linha 357:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 358:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 359:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="reg-conf"`).
- **Linha 360:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`name="confirmarSenha"`).
- **Linha 361:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="password"`).
- **Linha 362:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 363:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`minLength={8}`).
- **Linha 364:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autoComplete="new-password"`).
- **Linha 365:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={confirmarSenha}`).
- **Linha 366:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setConfirmarSenha(e.target.value)}`).
- **Linha 367:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 368:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 369:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 370:** Linha em branco para separação visual entre blocos.
- **Linha 371:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="row" style={{ cursor: 'pointer', alignItems: 'flex-start'`).
- **Linha 372:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 373:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="checkbox"`).
- **Linha 374:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`checked={aceitaTermos}`).
- **Linha 375:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setAceitaTermos(e.target.checked)}`).
- **Linha 376:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`style={{ marginTop: 3 }}`).
- **Linha 377:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 378:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span style={{ fontSize: 12.5 }}>`).
- **Linha 379:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Li e concordo com os <Link to="/termos">Termos de Uso e Aviso de Privacidade</Li`).
- **Linha 380:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`do protótipo acadêmico AutoConecta (UEPB).`).
- **Linha 381:** Elemento JSX estruturando a interface semântica e acessível do componente (`</span>`).
- **Linha 382:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 383:** Linha em branco para separação visual entre blocos.
- **Linha 384:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="submit" className="btn btn-block" disabled={submitting}>`).
- **Linha 385:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{submitting ? 'Criando conta...' : 'Criar conta'}`).
- **Linha 386:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 387:** Elemento JSX estruturando a interface semântica e acessível do componente (`</form>`).
- **Linha 388:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 389:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 390:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 391:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 392:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/candidato/BookLessonPage.tsx`

- **Caminho completo:** `frontend/src/pages/candidato/BookLessonPage.tsx`
- **Total de linhas:** 300
- **Finalidade:** Implementa uma tela funcional do módulo do Candidato (US01–US07, US15, US16), integrada em tempo real à API REST.
- **Dependências:** `react`, `react-router-dom`, `../../components/AppShell`, `../../services/instructor.service`, `../../services/booking.service`, `../../types`, `../../services/api`, `../../utils/format`, `../../components/Feedback`
- **Relação com outros arquivos:** Utiliza `AppShell`, `AuthContext` e serviços em `frontend/src/services/`.
- **Regras de negócio relacionadas:** RN05 (somente instrutor titular conclui aula) e RN07 (relatório interno não substitui registro oficial de trânsito).
- **Exemplo prático de utilização:** Acessível via React Router conforme mapeamento em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 11 | `BookLessonPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 48 | `loadInstructor` | Sim (`async`) | `sem parâmetros` | `inferido pelo TypeScript` |
| 67 | `loadSlots` | Sim (`async`) | `sem parâmetros` | `inferido pelo TypeScript` |
| 85 | `handleSubmit` | Sim (`async`) | `e: React.FormEvent` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useEffect, useMemo, useState } from 'react';
   2 | import { Link, useNavigate, useParams } from 'react-router-dom';
   3 | import { AppShell } from '../../components/AppShell';
   4 | import { instructorService } from '../../services/instructor.service';
   5 | import { bookingService } from '../../services/booking.service';
   6 | import { InstructorDetail } from '../../types';
   7 | import { ApiError } from '../../services/api';
   8 | import { DIAS_CURTOS, formatCurrency, LABELS_SERVICO, toSqlDateString } from '../../utils/format';
   9 | import { ErrorBanner, LoadingState } from '../../components/Feedback';
  10 | 
  11 | export function BookLessonPage() {
  12 |   const { id } = useParams();
  13 |   const navigate = useNavigate();
  14 | 
  15 |   const [instructor, setInstructor] = useState<InstructorDetail | null>(null);
  16 |   const [tipoServico, setTipoServico] = useState('AULA_AVULSA');
  17 |   const [duracao, setDuracao] = useState(60);
  18 |   const [veiculoId, setVeiculoId] = useState<string>('');
  19 |   const [selectedDate, setSelectedDate] = useState(() => {
  20 |     const d = new Date();
  21 |     d.setDate(d.getDate() + 1);
  22 |     return toSqlDateString(d);
  23 |   });
  24 |   const [slots, setSlots] = useState<Array<{ hora_inicio: string; hora_fim: string; disponivel: boolean }>>([]);
  25 |   const [selectedSlot, setSelectedSlot] = useState('');
  26 |   const [pontoEncontro, setPontoEncontro] = useState('');
  27 | 
  28 |   const [loading, setLoading] = useState(true);
  29 |   const [loadingSlots, setLoadingSlots] = useState(false);
  30 |   const [submitting, setSubmitting] = useState(false);
  31 |   const [error, setError] = useState<string | null>(null);
  32 | 
  33 |   const upcomingDays = useMemo(() => {
  34 |     const list: Array<{ iso: string; dayShort: string; dayNum: string }> = [];
  35 |     for (let i = 1; i <= 10; i++) {
  36 |       const d = new Date();
  37 |       d.setDate(d.getDate() + i);
  38 |       list.push({
  39 |         iso: toSqlDateString(d),
  40 |         dayShort: DIAS_CURTOS[d.getDay()],
  41 |         dayNum: String(d.getDate()).padStart(2, '0'),
  42 |       });
  43 |     }
  44 |     return list;
  45 |   }, []);
  46 | 
  47 |   useEffect(() => {
  48 |     async function loadInstructor() {
  49 |       setLoading(true);
  50 |       try {
  51 |         const res = await instructorService.getPublicProfile(Number(id));
  52 |         setInstructor(res.instrutor);
  53 |         if (res.instrutor.veiculos.length > 0) {
  54 |           setVeiculoId(String(res.instrutor.veiculos[0].id));
  55 |         }
  56 |         setPontoEncontro(`Centro, ${res.instrutor.municipio} – ${res.instrutor.uf}`);
  57 |       } catch {
  58 |         setError('Instrutor não encontrado.');
  59 |       } finally {
  60 |         setLoading(false);
  61 |       }
  62 |     }
  63 |     loadInstructor();
  64 |   }, [id]);
  65 | 
  66 |   useEffect(() => {
  67 |     async function loadSlots() {
  68 |       if (!id || !selectedDate) return;
  69 |       setLoadingSlots(true);
  70 |       setSelectedSlot('');
  71 |       try {
  72 |         const res = await instructorService.getSlots(Number(id), selectedDate, duracao);
  73 |         setSlots(res.slots);
  74 |       } catch {
  75 |         setSlots([]);
  76 |       } finally {
  77 |         setLoadingSlots(false);
  78 |       }
  79 |     }
  80 |     loadSlots();
  81 |   }, [id, selectedDate, duracao]);
  82 | 
  83 |   const estimatedTotal = instructor ? (instructor.preco_hora * duracao) / 60 : 0;
  84 | 
  85 |   async function handleSubmit(e: React.FormEvent) {
  86 |     e.preventDefault();
  87 |     if (!instructor || !selectedSlot) {
  88 |       setError('Escolha um horário disponível antes de confirmar a solicitação.');
  89 |       return;
  90 |     }
  91 |     setSubmitting(true);
  92 |     setError(null);
  93 |     try {
  94 |       await bookingService.create({
  95 |         instrutor_id: instructor.id,
  96 |         veiculo_id: veiculoId ? Number(veiculoId) : null,
  97 |         data_hora: `${selectedDate} ${selectedSlot}:00`,
  98 |         duracao_minutos: duracao,
  99 |         tipo_servico: tipoServico,
 100 |         ponto_encontro: pontoEncontro,
 101 |       });
 102 |       navigate('/candidato/aulas', { state: { created: true } });
 103 |     } catch (err) {
 104 |       setError(err instanceof ApiError ? err.message : 'Não foi possível criar o agendamento.');
 105 |     } finally {
 106 |       setSubmitting(false);
 107 |     }
 108 |   }
 109 | 
 110 |   return (
 111 |     <AppShell sectionTitle="Agendar aula">
 112 |       <div className="stack">
 113 |         <div className="row between">
 114 |           <div>
 115 |             <h1>Agendar aula</h1>
 116 |             <small>1. Serviço / 2. Data e horário / 3. Revisão e confirmação</small>
 117 |           </div>
 118 |           <Link to={`/candidato/instrutores/${id}`} className="btn btn-outline btn-sm">
 119 |             ‹ Voltar ao perfil
 120 |           </Link>
 121 |         </div>
 122 | 
 123 |         <ErrorBanner message={error} />
 124 | 
 125 |         {loading ? (
 126 |           <LoadingState message="Carregando agenda do instrutor..." />
 127 |         ) : instructor ? (
 128 |           <form onSubmit={handleSubmit} className="grid g-asym">
 129 |             <div className="panel stack">
 130 |               <div className="grid g2">
 131 |                 <div className="form-group">
 132 |                   <label className="form-label" htmlFor="bk-service">
 133 |                     Tipo de serviço
 134 |                   </label>
 135 |                   <select
 136 |                     id="bk-service"
 137 |                     value={tipoServico}
 138 |                     onChange={(e) => setTipoServico(e.target.value)}
 139 |                   >
 140 |                     {Object.entries(LABELS_SERVICO).map(([key, label]) => (
 141 |                       <option key={key} value={key}>
 142 |                         {label}
 143 |                       </option>
 144 |                     ))}
 145 |                   </select>
 146 |                 </div>
 147 | 
 148 |                 <div className="form-group">
 149 |                   <label className="form-label" htmlFor="bk-dur">
 150 |                     Duração da aula
 151 |                   </label>
 152 |                   <select
 153 |                     id="bk-dur"
 154 |                     value={duracao}
 155 |                     onChange={(e) => setDuracao(Number(e.target.value))}
 156 |                   >
 157 |                     <option value={60}>60 minutos (1h)</option>
 158 |                     <option value={90}>90 minutos (1h30)</option>
 159 |                     <option value={120}>120 minutos (2h)</option>
 160 |                   </select>
 161 |                 </div>
 162 |               </div>
 163 | 
 164 |               {instructor.veiculos.length > 0 && (
 165 |                 <div className="form-group">
 166 |                   <label className="form-label" htmlFor="bk-veh">
 167 |                     Veículo
 168 |                   </label>
 169 |                   <select
 170 |                     id="bk-veh"
 171 |                     value={veiculoId}
 172 |                     onChange={(e) => setVeiculoId(e.target.value)}
 173 |                   >
 174 |                     {instructor.veiculos.map((v) => (
 175 |                       <option key={v.id} value={String(v.id)}>
 176 |                         {v.modelo} ({v.ano} • {v.cambio})
 177 |                       </option>
 178 |                     ))}
 179 |                     {Boolean(instructor.atende_sem_veiculo) && (
 180 |                       <option value="">Utilizar veículo próprio do candidato</option>
 181 |                     )}
 182 |                   </select>
 183 |                 </div>
 184 |               )}
 185 | 
 186 |               <div className="stack-sm">
 187 |                 <span className="form-label">Escolha uma data</span>
 188 |                 <div className="slots-grid">
 189 |                   {upcomingDays.map((day) => (
 190 |                     <button
 191 |                       key={day.iso}
 192 |                       type="button"
 193 |                       className={`slot-btn${selectedDate === day.iso ? ' selected' : ''}`}
 194 |                       onClick={() => setSelectedDate(day.iso)}
 195 |                     >
 196 |                       {day.dayShort}
 197 |                       <br />
 198 |                       {day.dayNum}
 199 |                     </button>
 200 |                   ))}
 201 |                 </div>
 202 |                 <div className="form-group" style={{ maxWidth: 220, marginTop: 6 }}>
 203 |                   <label className="form-label" htmlFor="bk-custom-date">
 204 |                     Ou selecione outra data
 205 |                   </label>
 206 |                   <input
 207 |                     id="bk-custom-date"
 208 |                     type="date"
 209 |                     value={selectedDate}
 210 |                     onChange={(e) => setSelectedDate(e.target.value)}
 211 |                   />
 212 |                 </div>
 213 |               </div>
 214 | 
 215 |               <div className="stack-sm">
 216 |                 <span className="form-label">Horários disponíveis em {selectedDate}</span>
 217 |                 {loadingSlots ? (
 218 |                   <small>Consultando horários livres no servidor...</small>
 219 |                 ) : slots.length === 0 ? (
 220 |                   <p className="muted">
 221 |                     O instrutor não possui janela de atendimento cadastrada para este dia da semana.
 222 |                   </p>
 223 |                 ) : (
 224 |                   <div className="slots-grid">
 225 |                     {slots.map((slot) => (
 226 |                       <button
 227 |                         key={slot.hora_inicio}
 228 |                         type="button"
 229 |                         disabled={!slot.disponivel}
 230 |                         className={`slot-btn${selectedSlot === slot.hora_inicio ? ' selected' : ''}`}
 231 |                         onClick={() => setSelectedSlot(slot.hora_inicio)}
 232 |                       >
 233 |                         {slot.hora_inicio}
 234 |                       </button>
 235 |                     ))}
 236 |                   </div>
 237 |                 )}
 238 |               </div>
 239 | 
 240 |               <div className="form-group">
 241 |                 <label className="form-label" htmlFor="bk-ponto">
 242 |                   Ponto de encontro *
 243 |                 </label>
 244 |                 <input
 245 |                   id="bk-ponto"
 246 |                   type="text"
 247 |                   required
 248 |                   minLength={5}
 249 |                   value={pontoEncontro}
 250 |                   onChange={(e) => setPontoEncontro(e.target.value)}
 251 |                   placeholder="Informe endereço ou ponto de referência"
 252 |                 />
 253 |               </div>
 254 |             </div>
 255 | 
 256 |             <aside className="panel stack" style={{ alignSelf: 'start' }}>
 257 |               <h2>Resumo da solicitação</h2>
 258 |               <div className="line" />
 259 |               <div className="row between">
 260 |                 <span className="muted">Instrutor</span>
 261 |                 <strong>{instructor.nome}</strong>
 262 |               </div>
 263 |               <div className="row between">
 264 |                 <span className="muted">Serviço</span>
 265 |                 <strong>{LABELS_SERVICO[tipoServico]}</strong>
 266 |               </div>
 267 |               <div className="row between">
 268 |                 <span className="muted">Data / horário</span>
 269 |                 <strong>{selectedSlot ? `${selectedDate} às ${selectedSlot}` : 'Selecione um horário'}</strong>
 270 |               </div>
 271 |               <div className="row between">
 272 |                 <span className="muted">Duração</span>
 273 |                 <strong>{duracao} minutos</strong>
 274 |               </div>
 275 |               <div className="line" />
 276 |               <div className="row between">
 277 |                 <span>Valor calculado</span>
 278 |                 <strong className="number yellow" style={{ fontSize: 22 }}>
 279 |                   {formatCurrency(estimatedTotal)}
 280 |                 </strong>
 281 |               </div>
 282 |               <div className="note">
 283 |                 O valor final é validado pelo servidor. A aula inicia no estado{' '}
 284 |                 <strong>SOLICITADO</strong> e aguarda confirmação do instrutor (RN02 / RN03).
 285 |               </div>
 286 |               <button
 287 |                 type="submit"
 288 |                 className="btn btn-block"
 289 |                 disabled={submitting || !selectedSlot || !instructor.apto_receber_solicitacoes}
 290 |               >
 291 |                 {submitting ? 'Enviando solicitação...' : 'Confirmar solicitação'}
 292 |               </button>
 293 |             </aside>
 294 |           </form>
 295 |         ) : null}
 296 |       </div>
 297 |     </AppShell>
 298 |   );
 299 | }
 300 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `react-router-dom` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../services/instructor.service` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../services/booking.service` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../services/api` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 9:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Declara função ou componente funcional React reutilizável.
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const { id } = useParams();`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const navigate = useNavigate();`).
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 16:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 17:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 18:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 19:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const d = new Date();`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`d.setDate(d.getDate() + 1);`).
- **Linha 22:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 23:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 24:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 25:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 26:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 27:** Linha em branco para separação visual entre blocos.
- **Linha 28:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 29:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 30:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 31:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 32:** Linha em branco para separação visual entre blocos.
- **Linha 33:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const list: Array<{ iso: string; dayShort: string; dayNum: string }> = [];`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (let i = 1; i <= 10; i++) {`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const d = new Date();`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`d.setDate(d.getDate() + i);`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`list.push({`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`iso: toSqlDateString(d),`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dayShort: DIAS_CURTOS[d.getDay()],`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dayNum: String(d.getDate()).padStart(2, '0'),`).
- **Linha 42:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 43:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 44:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, []);`).
- **Linha 46:** Linha em branco para separação visual entre blocos.
- **Linha 47:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 48:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 50:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 51:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setInstructor(res.instrutor);`).
- **Linha 53:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setVeiculoId(String(res.instrutor.veiculos[0].id));`).
- **Linha 55:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setPontoEncontro(`Centro, ${res.instrutor.municipio} – ${res.instrutor.uf}`);`).
- **Linha 57:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Instrutor não encontrado.');`).
- **Linha 59:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 61:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 62:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`loadInstructor();`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [id]);`).
- **Linha 65:** Linha em branco para separação visual entre blocos.
- **Linha 66:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 67:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 68:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoadingSlots(true);`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSelectedSlot('');`).
- **Linha 71:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 72:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSlots(res.slots);`).
- **Linha 74:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSlots([]);`).
- **Linha 76:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoadingSlots(false);`).
- **Linha 78:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 79:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`loadSlots();`).
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [id, selectedDate, duracao]);`).
- **Linha 82:** Linha em branco para separação visual entre blocos.
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const estimatedTotal = instructor ? (instructor.preco_hora * duracao) / 60 : 0;`).
- **Linha 84:** Linha em branco para separação visual entre blocos.
- **Linha 85:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 86:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 87:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Escolha um horário disponível antes de confirmar a solicitação.');`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`return;`).
- **Linha 90:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSubmitting(true);`).
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 93:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 94:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 95:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_id: instructor.id,`).
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculo_id: veiculoId ? Number(veiculoId) : null,`).
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora: `${selectedDate} ${selectedSlot}:00`,`).
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`duracao_minutos: duracao,`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico: tipoServico,`).
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ponto_encontro: pontoEncontro,`).
- **Linha 101:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`navigate('/candidato/aulas', { state: { created: true } });`).
- **Linha 103:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Não foi possível criar o agend`).
- **Linha 105:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSubmitting(false);`).
- **Linha 107:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 108:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 109:** Linha em branco para separação visual entre blocos.
- **Linha 110:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 111:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Agendar aula">`).
- **Linha 112:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 113:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 114:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 115:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Agendar aula</h1>`).
- **Linha 116:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>1. Serviço / 2. Data e horário / 3. Revisão e confirmação</small>`).
- **Linha 117:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 118:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to={`/candidato/instrutores/${id}`} className="btn btn-outline btn-sm`).
- **Linha 119:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`‹ Voltar ao perfil`).
- **Linha 120:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 121:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 122:** Linha em branco para separação visual entre blocos.
- **Linha 123:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 124:** Linha em branco para separação visual entre blocos.
- **Linha 125:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 126:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando agenda do instrutor..." />`).
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : instructor ? (`).
- **Linha 128:** Elemento JSX estruturando a interface semântica e acessível do componente (`<form onSubmit={handleSubmit} className="grid g-asym">`).
- **Linha 129:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack">`).
- **Linha 130:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 131:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 132:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="bk-service">`).
- **Linha 133:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Tipo de serviço`).
- **Linha 134:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 135:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 136:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="bk-service"`).
- **Linha 137:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={tipoServico}`).
- **Linha 138:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setTipoServico(e.target.value)}`).
- **Linha 139:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 140:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{Object.entries(LABELS_SERVICO).map(([key, label]) => (`).
- **Linha 141:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option key={key} value={key}>`).
- **Linha 142:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{label}`).
- **Linha 143:** Elemento JSX estruturando a interface semântica e acessível do componente (`</option>`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 145:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 146:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 147:** Linha em branco para separação visual entre blocos.
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 149:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="bk-dur">`).
- **Linha 150:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Duração da aula`).
- **Linha 151:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 152:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 153:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="bk-dur"`).
- **Linha 154:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={duracao}`).
- **Linha 155:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setDuracao(Number(e.target.value))}`).
- **Linha 156:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 157:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value={60}>60 minutos (1h)</option>`).
- **Linha 158:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value={90}>90 minutos (1h30)</option>`).
- **Linha 159:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value={120}>120 minutos (2h)</option>`).
- **Linha 160:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 161:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 162:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 163:** Linha em branco para separação visual entre blocos.
- **Linha 164:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{instructor.veiculos.length > 0 && (`).
- **Linha 165:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 166:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="bk-veh">`).
- **Linha 167:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Veículo`).
- **Linha 168:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 169:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 170:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="bk-veh"`).
- **Linha 171:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={veiculoId}`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setVeiculoId(e.target.value)}`).
- **Linha 173:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 174:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{instructor.veiculos.map((v) => (`).
- **Linha 175:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option key={v.id} value={String(v.id)}>`).
- **Linha 176:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{v.modelo} ({v.ano} • {v.cambio})`).
- **Linha 177:** Elemento JSX estruturando a interface semântica e acessível do componente (`</option>`).
- **Linha 178:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 179:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{Boolean(instructor.atende_sem_veiculo) && (`).
- **Linha 180:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="">Utilizar veículo próprio do candidato</option>`).
- **Linha 181:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 182:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 183:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 184:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 185:** Linha em branco para separação visual entre blocos.
- **Linha 186:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack-sm">`).
- **Linha 187:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="form-label">Escolha uma data</span>`).
- **Linha 188:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="slots-grid">`).
- **Linha 189:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{upcomingDays.map((day) => (`).
- **Linha 190:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 191:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`key={day.iso}`).
- **Linha 192:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 193:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className={`slot-btn${selectedDate === day.iso ? ' selected' : ''}`}`).
- **Linha 194:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => setSelectedDate(day.iso)}`).
- **Linha 195:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 196:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{day.dayShort}`).
- **Linha 197:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 198:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{day.dayNum}`).
- **Linha 199:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 200:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 201:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 202:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group" style={{ maxWidth: 220, marginTop: 6 }}>`).
- **Linha 203:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="bk-custom-date">`).
- **Linha 204:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Ou selecione outra data`).
- **Linha 205:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 206:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 207:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="bk-custom-date"`).
- **Linha 208:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="date"`).
- **Linha 209:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={selectedDate}`).
- **Linha 210:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setSelectedDate(e.target.value)}`).
- **Linha 211:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 212:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 213:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 214:** Linha em branco para separação visual entre blocos.
- **Linha 215:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack-sm">`).
- **Linha 216:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="form-label">Horários disponíveis em {selectedDate}</span>`).
- **Linha 217:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loadingSlots ? (`).
- **Linha 218:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Consultando horários livres no servidor...</small>`).
- **Linha 219:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : slots.length === 0 ? (`).
- **Linha 220:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">`).
- **Linha 221:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`O instrutor não possui janela de atendimento cadastrada para este dia da semana.`).
- **Linha 222:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 223:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 224:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="slots-grid">`).
- **Linha 225:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{slots.map((slot) => (`).
- **Linha 226:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 227:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`key={slot.hora_inicio}`).
- **Linha 228:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 229:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disabled={!slot.disponivel}`).
- **Linha 230:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className={`slot-btn${selectedSlot === slot.hora_inicio ? ' selected' : ''}`}`).
- **Linha 231:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => setSelectedSlot(slot.hora_inicio)}`).
- **Linha 232:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 233:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{slot.hora_inicio}`).
- **Linha 234:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 235:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 236:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 237:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 238:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 239:** Linha em branco para separação visual entre blocos.
- **Linha 240:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 241:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="bk-ponto">`).
- **Linha 242:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Ponto de encontro *`).
- **Linha 243:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 244:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 245:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="bk-ponto"`).
- **Linha 246:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 247:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 248:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`minLength={5}`).
- **Linha 249:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={pontoEncontro}`).
- **Linha 250:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setPontoEncontro(e.target.value)}`).
- **Linha 251:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Informe endereço ou ponto de referência"`).
- **Linha 252:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 253:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 254:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 255:** Linha em branco para separação visual entre blocos.
- **Linha 256:** Elemento JSX estruturando a interface semântica e acessível do componente (`<aside className="panel stack" style={{ alignSelf: 'start' }}>`).
- **Linha 257:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Resumo da solicitação</h2>`).
- **Linha 258:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="line" />`).
- **Linha 259:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 260:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="muted">Instrutor</span>`).
- **Linha 261:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{instructor.nome}</strong>`).
- **Linha 262:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 263:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 264:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="muted">Serviço</span>`).
- **Linha 265:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{LABELS_SERVICO[tipoServico]}</strong>`).
- **Linha 266:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 267:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 268:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="muted">Data / horário</span>`).
- **Linha 269:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{selectedSlot ? `${selectedDate} às ${selectedSlot}` : 'Selecione u`).
- **Linha 270:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 271:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 272:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="muted">Duração</span>`).
- **Linha 273:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{duracao} minutos</strong>`).
- **Linha 274:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 275:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="line" />`).
- **Linha 276:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 277:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span>Valor calculado</span>`).
- **Linha 278:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong className="number yellow" style={{ fontSize: 22 }}>`).
- **Linha 279:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{formatCurrency(estimatedTotal)}`).
- **Linha 280:** Elemento JSX estruturando a interface semântica e acessível do componente (`</strong>`).
- **Linha 281:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 282:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="note">`).
- **Linha 283:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`O valor final é validado pelo servidor. A aula inicia no estado{' '}`).
- **Linha 284:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>SOLICITADO</strong> e aguarda confirmação do instrutor (RN02 / RN03`).
- **Linha 285:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 286:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 287:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="submit"`).
- **Linha 288:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-block"`).
- **Linha 289:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disabled={submitting || !selectedSlot || !instructor.apto_receber_solicitacoes}`).
- **Linha 290:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 291:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{submitting ? 'Enviando solicitação...' : 'Confirmar solicitação'}`).
- **Linha 292:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 293:** Elemento JSX estruturando a interface semântica e acessível do componente (`</aside>`).
- **Linha 294:** Elemento JSX estruturando a interface semântica e acessível do componente (`</form>`).
- **Linha 295:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : null}`).
- **Linha 296:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 297:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 298:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 299:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 300:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/candidato/CandidateBookingsPage.tsx`

- **Caminho completo:** `frontend/src/pages/candidato/CandidateBookingsPage.tsx`
- **Total de linhas:** 237
- **Finalidade:** Implementa uma tela funcional do módulo do Candidato (US01–US07, US15, US16), integrada em tempo real à API REST.
- **Dependências:** `react`, `react-router-dom`, `../../components/AppShell`, `../../services/booking.service`, `../../types`, `../../services/api`, `../../utils/format`, `../../components/StatusBadge`, `../../components/Feedback`
- **Relação com outros arquivos:** Utiliza `AppShell`, `AuthContext` e serviços em `frontend/src/services/`.
- **Regras de negócio relacionadas:** RN01 (instrutor aprovado/válido), RN02 (bloqueio de sobreposição com `FOR UPDATE`), RN03 (máquina de estados explícita), RN05 (propriedade).
- **Exemplo prático de utilização:** Acessível via React Router conforme mapeamento em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 11 | `CandidateBookingsPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 36 | `handleCancel` | Sim (`async`) | `bookingId: number` | `inferido pelo TypeScript` |
| 51 | `handleRespondReschedule` | Sim (`async`) | `bookingId: number, decisao: 'ACEITAR' \| 'RECUSAR'` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useCallback, useEffect, useState } from 'react';
   2 | import { Link } from 'react-router-dom';
   3 | import { AppShell } from '../../components/AppShell';
   4 | import { bookingService } from '../../services/booking.service';
   5 | import { Booking } from '../../types';
   6 | import { ApiError } from '../../services/api';
   7 | import { formatCurrency, formatDateTime, LABELS_SERVICO } from '../../utils/format';
   8 | import { StatusBadge } from '../../components/StatusBadge';
   9 | import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';
  10 | 
  11 | export function CandidateBookingsPage() {
  12 |   const [bookings, setBookings] = useState<Booking[]>([]);
  13 |   const [statusFilter, setStatusFilter] = useState('');
  14 |   const [loading, setLoading] = useState(true);
  15 |   const [error, setError] = useState<string | null>(null);
  16 |   const [success, setSuccess] = useState<string | null>(null);
  17 |   const [busyId, setBusyId] = useState<number | null>(null);
  18 | 
  19 |   const load = useCallback(async () => {
  20 |     setLoading(true);
  21 |     try {
  22 |       const res = await bookingService.list(statusFilter || undefined);
  23 |       setBookings(res.agendamentos);
  24 |       setError(null);
  25 |     } catch {
  26 |       setError('Erro ao carregar seus agendamentos.');
  27 |     } finally {
  28 |       setLoading(false);
  29 |     }
  30 |   }, [statusFilter]);
  31 | 
  32 |   useEffect(() => {
  33 |     load();
  34 |   }, [load]);
  35 | 
  36 |   async function handleCancel(bookingId: number) {
  37 |     setBusyId(bookingId);
  38 |     setError(null);
  39 |     setSuccess(null);
  40 |     try {
  41 |       await bookingService.updateStatus(bookingId, 'CANCELAR', 'Cancelado pelo candidato.');
  42 |       setSuccess(`Agendamento #${bookingId} cancelado.`);
  43 |       await load();
  44 |     } catch (err) {
  45 |       setError(err instanceof ApiError ? err.message : 'Erro ao cancelar agendamento.');
  46 |     } finally {
  47 |       setBusyId(null);
  48 |     }
  49 |   }
  50 | 
  51 |   async function handleRespondReschedule(bookingId: number, decisao: 'ACEITAR' | 'RECUSAR') {
  52 |     setBusyId(bookingId);
  53 |     setError(null);
  54 |     setSuccess(null);
  55 |     try {
  56 |       await bookingService.respondReschedule(bookingId, decisao);
  57 |       setSuccess(
  58 |         decisao === 'ACEITAR'
  59 |           ? `Novo horário aceito e confirmado para a aula #${bookingId}.`
  60 |           : `Proposta recusada para a aula #${bookingId}.`
  61 |       );
  62 |       await load();
  63 |     } catch (err) {
  64 |       setError(err instanceof ApiError ? err.message : 'Erro ao responder reagendamento.');
  65 |     } finally {
  66 |       setBusyId(null);
  67 |     }
  68 |   }
  69 | 
  70 |   return (
  71 |     <AppShell sectionTitle="Minhas aulas">
  72 |       <div className="stack">
  73 |         <div className="row between">
  74 |           <div>
  75 |             <h1>Minhas aulas</h1>
  76 |             <p className="muted" style={{ marginTop: 4 }}>
  77 |               Acompanhe solicitações, confirmações, reagendamentos e pagamentos demonstrativos.
  78 |             </p>
  79 |           </div>
  80 |           <Link to="/candidato/buscar" className="btn">
  81 |             Nova aula
  82 |           </Link>
  83 |         </div>
  84 | 
  85 |         <div className="row">
  86 |           <label className="form-label" htmlFor="bk-filter">
  87 |             Filtrar estado:
  88 |           </label>
  89 |           <select
  90 |             id="bk-filter"
  91 |             value={statusFilter}
  92 |             onChange={(e) => setStatusFilter(e.target.value)}
  93 |             style={{ width: 230 }}
  94 |           >
  95 |             <option value="">Todos os estados</option>
  96 |             <option value="SOLICITADO">Solicitado</option>
  97 |             <option value="CONFIRMADO">Confirmado</option>
  98 |             <option value="REAGENDAMENTO_PROPOSTO">Reagendamento proposto</option>
  99 |             <option value="CONCLUIDO">Concluído</option>
 100 |             <option value="RECUSADO">Recusado</option>
 101 |             <option value="CANCELADO">Cancelado</option>
 102 |           </select>
 103 |         </div>
 104 | 
 105 |         <ErrorBanner message={error} />
 106 |         <SuccessBanner message={success} />
 107 | 
 108 |         {loading ? (
 109 |           <LoadingState message="Carregando agendamentos..." />
 110 |         ) : bookings.length === 0 ? (
 111 |           <EmptyState
 112 |             title="Nenhum agendamento encontrado"
 113 |             description="Pesquise um instrutor verificado para solicitar sua primeira aula prática."
 114 |             action={
 115 |               <Link to="/candidato/buscar" className="btn">
 116 |                 Buscar instrutores
 117 |               </Link>
 118 |             }
 119 |           />
 120 |         ) : (
 121 |           <div className="stack">
 122 |             {bookings.map((b) => (
 123 |               <article key={b.id} className="panel stack-sm">
 124 |                 <div className="row between">
 125 |                   <div>
 126 |                     <div className="row" style={{ gap: 8 }}>
 127 |                       <strong>
 128 |                         Aula #{b.id} • {LABELS_SERVICO[b.tipo_servico] || b.tipo_servico}
 129 |                       </strong>
 130 |                       <StatusBadge status={b.status} />
 131 |                       {b.pagamento_status && (
 132 |                         <StatusBadge
 133 |                           status={b.pagamento_status}
 134 |                           labelOverride={`Pgto: ${b.pagamento_status.replace(/_/g, ' ')}`}
 135 |                         />
 136 |                       )}
 137 |                     </div>
 138 |                     <small>
 139 |                       Instrutor: <strong>{b.instrutor_nome}</strong> • {formatDateTime(b.data_hora)}{' '}
 140 |                       ({b.duracao_minutos} min)
 141 |                     </small>
 142 |                   </div>
 143 |                   <strong className="number" style={{ fontSize: 17 }}>
 144 |                     {formatCurrency(b.preco_contratado)}
 145 |                   </strong>
 146 |                 </div>
 147 | 
 148 |                 <small>
 149 |                   Ponto de encontro: {b.ponto_encontro}
 150 |                   {b.veiculo_modelo ? ` • Veículo: ${b.veiculo_modelo} (${b.veiculo_cambio})` : ''}
 151 |                 </small>
 152 | 
 153 |                 {b.status === 'REAGENDAMENTO_PROPOSTO' && b.data_hora_proposta && (
 154 |                   <div className="note stack-sm">
 155 |                     <div>
 156 |                       <strong>Proposta de reagendamento ({b.proposto_por}):</strong> novo horário{' '}
 157 |                       <strong>{formatDateTime(b.data_hora_proposta)}</strong>
 158 |                       {b.motivo_alteracao ? ` — Motivo: ${b.motivo_alteracao}` : ''}
 159 |                     </div>
 160 |                     {b.proposto_por === 'INSTRUTOR' && (
 161 |                       <div className="row">
 162 |                         <button
 163 |                           type="button"
 164 |                           className="btn btn-sm"
 165 |                           disabled={busyId === b.id}
 166 |                           onClick={() => handleRespondReschedule(b.id, 'ACEITAR')}
 167 |                         >
 168 |                           Aceitar novo horário
 169 |                         </button>
 170 |                         <button
 171 |                           type="button"
 172 |                           className="btn btn-outline btn-sm"
 173 |                           disabled={busyId === b.id}
 174 |                           onClick={() => handleRespondReschedule(b.id, 'RECUSAR')}
 175 |                         >
 176 |                           Recusar proposta
 177 |                         </button>
 178 |                       </div>
 179 |                     )}
 180 |                   </div>
 181 |                 )}
 182 | 
 183 |                 <div className="line" />
 184 |                 <div className="row between">
 185 |                   <div className="row" style={{ gap: 8 }}>
 186 |                     {(b.status === 'CONFIRMADO' || b.status === 'CONCLUIDO') && (
 187 |                       <Link
 188 |                         to={`/candidato/mensagens?agendamento=${b.id}`}
 189 |                         className="btn btn-outline btn-sm"
 190 |                       >
 191 |                         Mensagens
 192 |                       </Link>
 193 |                     )}
 194 |                     {['SOLICITADO', 'CONFIRMADO', 'CONCLUIDO'].includes(b.status) &&
 195 |                       b.pagamento_status !== 'CONFIRMADO' && (
 196 |                         <Link
 197 |                           to={`/candidato/pagamentos?agendamento=${b.id}`}
 198 |                           className="btn btn-sm"
 199 |                         >
 200 |                           Pagamento demo
 201 |                         </Link>
 202 |                       )}
 203 |                     {b.status === 'CONCLUIDO' && !b.avaliacao_id && (
 204 |                       <Link
 205 |                         to={`/candidato/avaliacoes?agendamento=${b.id}`}
 206 |                         className="btn btn-sm"
 207 |                       >
 208 |                         Avaliar instrutor
 209 |                       </Link>
 210 |                     )}
 211 |                     {b.status === 'CONCLUIDO' && (
 212 |                       <Link to="/candidato/progresso" className="btn btn-outline btn-sm">
 213 |                         Ver relatório
 214 |                       </Link>
 215 |                     )}
 216 |                   </div>
 217 | 
 218 |                   {['SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO'].includes(b.status) && (
 219 |                     <button
 220 |                       type="button"
 221 |                       className="btn btn-danger btn-sm"
 222 |                       disabled={busyId === b.id}
 223 |                       onClick={() => handleCancel(b.id)}
 224 |                     >
 225 |                       Cancelar aula
 226 |                     </button>
 227 |                   )}
 228 |                 </div>
 229 |               </article>
 230 |             ))}
 231 |           </div>
 232 |         )}
 233 |       </div>
 234 |     </AppShell>
 235 |   );
 236 | }
 237 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `react-router-dom` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../services/booking.service` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../services/api` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `../../components/StatusBadge` para uso neste arquivo.
- **Linha 9:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Declara função ou componente funcional React reutilizável.
- **Linha 12:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 13:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 14:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 15:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 16:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 17:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 18:** Linha em branco para separação visual entre blocos.
- **Linha 19:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 21:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 22:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBookings(res.agendamentos);`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 25:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao carregar seus agendamentos.');`).
- **Linha 27:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 29:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [statusFilter]);`).
- **Linha 31:** Linha em branco para separação visual entre blocos.
- **Linha 32:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`load();`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [load]);`).
- **Linha 35:** Linha em branco para separação visual entre blocos.
- **Linha 36:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusyId(bookingId);`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 40:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 41:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(`Agendamento #${bookingId} cancelado.`);`).
- **Linha 43:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 44:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao cancelar agendamento.'`).
- **Linha 46:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusyId(null);`).
- **Linha 48:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 49:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 50:** Linha em branco para separação visual entre blocos.
- **Linha 51:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusyId(bookingId);`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 55:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 56:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`decisao === 'ACEITAR'`).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? `Novo horário aceito e confirmado para a aula #${bookingId}.``).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: `Proposta recusada para a aula #${bookingId}.``).
- **Linha 61:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 62:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 63:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao responder reagendament`).
- **Linha 65:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusyId(null);`).
- **Linha 67:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 68:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 69:** Linha em branco para separação visual entre blocos.
- **Linha 70:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 71:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Minhas aulas">`).
- **Linha 72:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 73:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 74:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 75:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Minhas aulas</h1>`).
- **Linha 76:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Acompanhe solicitações, confirmações, reagendamentos e pagamentos demonstrativos`).
- **Linha 78:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 79:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 80:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/candidato/buscar" className="btn">`).
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Nova aula`).
- **Linha 82:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 83:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 84:** Linha em branco para separação visual entre blocos.
- **Linha 85:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 86:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="bk-filter">`).
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Filtrar estado:`).
- **Linha 88:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 89:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 90:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="bk-filter"`).
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={statusFilter}`).
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setStatusFilter(e.target.value)}`).
- **Linha 93:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`style={{ width: 230 }}`).
- **Linha 94:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 95:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="">Todos os estados</option>`).
- **Linha 96:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="SOLICITADO">Solicitado</option>`).
- **Linha 97:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="CONFIRMADO">Confirmado</option>`).
- **Linha 98:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="REAGENDAMENTO_PROPOSTO">Reagendamento proposto</option>`).
- **Linha 99:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="CONCLUIDO">Concluído</option>`).
- **Linha 100:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="RECUSADO">Recusado</option>`).
- **Linha 101:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="CANCELADO">Cancelado</option>`).
- **Linha 102:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 103:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 104:** Linha em branco para separação visual entre blocos.
- **Linha 105:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 106:** Elemento JSX estruturando a interface semântica e acessível do componente (`<SuccessBanner message={success} />`).
- **Linha 107:** Linha em branco para separação visual entre blocos.
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 109:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando agendamentos..." />`).
- **Linha 110:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : bookings.length === 0 ? (`).
- **Linha 111:** Elemento JSX estruturando a interface semântica e acessível do componente (`<EmptyState`).
- **Linha 112:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title="Nenhum agendamento encontrado"`).
- **Linha 113:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`description="Pesquise um instrutor verificado para solicitar sua primeira aula p`).
- **Linha 114:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`action={`).
- **Linha 115:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/candidato/buscar" className="btn">`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Buscar instrutores`).
- **Linha 117:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 118:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 119:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 121:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{bookings.map((b) => (`).
- **Linha 123:** Elemento JSX estruturando a interface semântica e acessível do componente (`<article key={b.id} className="panel stack-sm">`).
- **Linha 124:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 125:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 126:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" style={{ gap: 8 }}>`).
- **Linha 127:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>`).
- **Linha 128:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Aula #{b.id} • {LABELS_SERVICO[b.tipo_servico] || b.tipo_servico}`).
- **Linha 129:** Elemento JSX estruturando a interface semântica e acessível do componente (`</strong>`).
- **Linha 130:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge status={b.status} />`).
- **Linha 131:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{b.pagamento_status && (`).
- **Linha 132:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge`).
- **Linha 133:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status={b.pagamento_status}`).
- **Linha 134:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`labelOverride={`Pgto: ${b.pagamento_status.replace(/_/g, ' ')}`}`).
- **Linha 135:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 136:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 137:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 138:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 139:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Instrutor: <strong>{b.instrutor_nome}</strong> • {formatDateTime(b.data_hora)}{'`).
- **Linha 140:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`({b.duracao_minutos} min)`).
- **Linha 141:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 142:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 143:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong className="number" style={{ fontSize: 17 }}>`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{formatCurrency(b.preco_contratado)}`).
- **Linha 145:** Elemento JSX estruturando a interface semântica e acessível do componente (`</strong>`).
- **Linha 146:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 147:** Linha em branco para separação visual entre blocos.
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 149:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Ponto de encontro: {b.ponto_encontro}`).
- **Linha 150:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{b.veiculo_modelo ? ` • Veículo: ${b.veiculo_modelo} (${b.veiculo_cambio})` : ''`).
- **Linha 151:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 152:** Linha em branco para separação visual entre blocos.
- **Linha 153:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{b.status === 'REAGENDAMENTO_PROPOSTO' && b.data_hora_proposta && (`).
- **Linha 154:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="note stack-sm">`).
- **Linha 155:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 156:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>Proposta de reagendamento ({b.proposto_por}):</strong> novo horário`).
- **Linha 157:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{formatDateTime(b.data_hora_proposta)}</strong>`).
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{b.motivo_alteracao ? ` — Motivo: ${b.motivo_alteracao}` : ''}`).
- **Linha 159:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 160:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{b.proposto_por === 'INSTRUTOR' && (`).
- **Linha 161:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 162:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 163:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 164:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-sm"`).
- **Linha 165:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disabled={busyId === b.id}`).
- **Linha 166:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => handleRespondReschedule(b.id, 'ACEITAR')}`).
- **Linha 167:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 168:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Aceitar novo horário`).
- **Linha 169:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 170:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 171:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-outline btn-sm"`).
- **Linha 173:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disabled={busyId === b.id}`).
- **Linha 174:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => handleRespondReschedule(b.id, 'RECUSAR')}`).
- **Linha 175:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 176:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Recusar proposta`).
- **Linha 177:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 178:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 179:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 180:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 181:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 182:** Linha em branco para separação visual entre blocos.
- **Linha 183:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="line" />`).
- **Linha 184:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 185:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" style={{ gap: 8 }}>`).
- **Linha 186:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{(b.status === 'CONFIRMADO' || b.status === 'CONCLUIDO') && (`).
- **Linha 187:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link`).
- **Linha 188:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`to={`/candidato/mensagens?agendamento=${b.id}`}`).
- **Linha 189:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-outline btn-sm"`).
- **Linha 190:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 191:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Mensagens`).
- **Linha 192:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 193:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 194:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{['SOLICITADO', 'CONFIRMADO', 'CONCLUIDO'].includes(b.status) &&`).
- **Linha 195:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`b.pagamento_status !== 'CONFIRMADO' && (`).
- **Linha 196:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link`).
- **Linha 197:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`to={`/candidato/pagamentos?agendamento=${b.id}`}`).
- **Linha 198:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-sm"`).
- **Linha 199:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 200:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Pagamento demo`).
- **Linha 201:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 202:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 203:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{b.status === 'CONCLUIDO' && !b.avaliacao_id && (`).
- **Linha 204:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link`).
- **Linha 205:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`to={`/candidato/avaliacoes?agendamento=${b.id}`}`).
- **Linha 206:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-sm"`).
- **Linha 207:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 208:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Avaliar instrutor`).
- **Linha 209:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 210:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 211:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{b.status === 'CONCLUIDO' && (`).
- **Linha 212:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/candidato/progresso" className="btn btn-outline btn-sm">`).
- **Linha 213:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Ver relatório`).
- **Linha 214:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 215:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 216:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 217:** Linha em branco para separação visual entre blocos.
- **Linha 218:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{['SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO'].includes(b.status) && (`).
- **Linha 219:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 220:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 221:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-danger btn-sm"`).
- **Linha 222:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disabled={busyId === b.id}`).
- **Linha 223:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => handleCancel(b.id)}`).
- **Linha 224:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 225:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Cancelar aula`).
- **Linha 226:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 227:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 228:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 229:** Elemento JSX estruturando a interface semântica e acessível do componente (`</article>`).
- **Linha 230:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 231:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 232:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 233:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 234:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 235:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 236:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 237:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/candidato/CandidateComplaintsPage.tsx`

- **Caminho completo:** `frontend/src/pages/candidato/CandidateComplaintsPage.tsx`
- **Total de linhas:** 176
- **Finalidade:** Implementa uma tela funcional do módulo do Candidato (US01–US07, US15, US16), integrada em tempo real à API REST.
- **Dependências:** `react`, `../../components/AppShell`, `../../services/booking.service`, `../../types`, `../../services/api`, `../../utils/format`, `../../components/StatusBadge`, `../../components/Feedback`
- **Relação com outros arquivos:** Utiliza `AppShell`, `AuthContext` e serviços em `frontend/src/services/`.
- **Regras de negócio relacionadas:** US16 e RN05 (registro vinculado ao atendimento do usuário e análise auditada pelo administrador).
- **Exemplo prático de utilização:** Acessível via React Router conforme mapeamento em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 10 | `CandidateComplaintsPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 43 | `handleSubmit` | Sim (`async`) | `e: React.FormEvent` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useCallback, useEffect, useState } from 'react';
   2 | import { AppShell } from '../../components/AppShell';
   3 | import { bookingService } from '../../services/booking.service';
   4 | import { Booking, ComplaintItem } from '../../types';
   5 | import { ApiError } from '../../services/api';
   6 | import { formatDateTime } from '../../utils/format';
   7 | import { StatusBadge } from '../../components/StatusBadge';
   8 | import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';
   9 | 
  10 | export function CandidateComplaintsPage() {
  11 |   const [bookings, setBookings] = useState<Booking[]>([]);
  12 |   const [complaints, setComplaints] = useState<ComplaintItem[]>([]);
  13 |   const [agendamentoId, setAgendamentoId] = useState('');
  14 |   const [motivo, setMotivo] = useState('');
  15 |   const [descricao, setDescricao] = useState('');
  16 | 
  17 |   const [loading, setLoading] = useState(true);
  18 |   const [submitting, setSubmitting] = useState(false);
  19 |   const [error, setError] = useState<string | null>(null);
  20 |   const [success, setSuccess] = useState<string | null>(null);
  21 | 
  22 |   const load = useCallback(async () => {
  23 |     setLoading(true);
  24 |     try {
  25 |       const [bookRes, compRes] = await Promise.all([
  26 |         bookingService.list(),
  27 |         bookingService.listComplaints(),
  28 |       ]);
  29 |       setBookings(bookRes.agendamentos);
  30 |       setComplaints(compRes.denuncias);
  31 |       setError(null);
  32 |     } catch {
  33 |       setError('Erro ao carregar ocorrências.');
  34 |     } finally {
  35 |       setLoading(false);
  36 |     }
  37 |   }, []);
  38 | 
  39 |   useEffect(() => {
  40 |     load();
  41 |   }, [load]);
  42 | 
  43 |   async function handleSubmit(e: React.FormEvent) {
  44 |     e.preventDefault();
  45 |     setSubmitting(true);
  46 |     setError(null);
  47 |     setSuccess(null);
  48 |     try {
  49 |       await bookingService.createComplaint({
  50 |         agendamento_id: agendamentoId ? Number(agendamentoId) : null,
  51 |         motivo: motivo.trim(),
  52 |         descricao: descricao.trim(),
  53 |       });
  54 |       setMotivo('');
  55 |       setDescricao('');
  56 |       setAgendamentoId('');
  57 |       setSuccess('Ocorrência registrada e encaminhada para análise administrativa (US16).');
  58 |       await load();
  59 |     } catch (err) {
  60 |       setError(err instanceof ApiError ? err.message : 'Erro ao registrar ocorrência.');
  61 |     } finally {
  62 |       setSubmitting(false);
  63 |     }
  64 |   }
  65 | 
  66 |   return (
  67 |     <AppShell sectionTitle="Denúncias e ocorrências">
  68 |       <div className="stack">
  69 |         <div>
  70 |           <h1>Denúncias e ocorrências</h1>
  71 |           <p className="muted" style={{ marginTop: 4 }}>
  72 |             Registre ocorrências relacionadas aos seus atendimentos para análise da administração
  73 |             (US16).
  74 |           </p>
  75 |         </div>
  76 | 
  77 |         <ErrorBanner message={error} />
  78 |         <SuccessBanner message={success} />
  79 | 
  80 |         {loading ? (
  81 |           <LoadingState message="Carregando ocorrências..." />
  82 |         ) : (
  83 |           <div className="grid g2">
  84 |             <form onSubmit={handleSubmit} className="panel stack">
  85 |               <h2>Nova ocorrência</h2>
  86 |               <div className="form-group">
  87 |                 <label className="form-label" htmlFor="comp-bk">
  88 |                   Agendamento relacionado (opcional)
  89 |                 </label>
  90 |                 <select
  91 |                   id="comp-bk"
  92 |                   value={agendamentoId}
  93 |                   onChange={(e) => setAgendamentoId(e.target.value)}
  94 |                 >
  95 |                   <option value="">Sem vínculo específico</option>
  96 |                   {bookings.map((b) => (
  97 |                     <option key={b.id} value={b.id}>
  98 |                       Aula #{b.id} — {b.instrutor_nome} ({formatDateTime(b.data_hora)})
  99 |                     </option>
 100 |                   ))}
 101 |                 </select>
 102 |               </div>
 103 | 
 104 |               <div className="form-group">
 105 |                 <label className="form-label" htmlFor="comp-mot">
 106 |                   Motivo *
 107 |                 </label>
 108 |                 <input
 109 |                   id="comp-mot"
 110 |                   type="text"
 111 |                   required
 112 |                   minLength={5}
 113 |                   placeholder="Ex.: Atraso excessivo, ponto de encontro incorreto..."
 114 |                   value={motivo}
 115 |                   onChange={(e) => setMotivo(e.target.value)}
 116 |                 />
 117 |               </div>
 118 | 
 119 |               <div className="form-group">
 120 |                 <label className="form-label" htmlFor="comp-desc">
 121 |                   Descrição detalhada *
 122 |                 </label>
 123 |                 <textarea
 124 |                   id="comp-desc"
 125 |                   required
 126 |                   minLength={10}
 127 |                   placeholder="Descreva o ocorrido com o máximo de clareza..."
 128 |                   value={descricao}
 129 |                   onChange={(e) => setDescricao(e.target.value)}
 130 |                 />
 131 |               </div>
 132 | 
 133 |               <button type="submit" className="btn" disabled={submitting}>
 134 |                 {submitting ? 'Registrando...' : 'Registrar ocorrência'}
 135 |               </button>
 136 |             </form>
 137 | 
 138 |             <div className="panel stack">
 139 |               <h2>Minhas ocorrências ({complaints.length})</h2>
 140 |               {complaints.length === 0 ? (
 141 |                 <EmptyState
 142 |                   title="Nenhuma ocorrência registrada"
 143 |                   description="Caso enfrente algum problema em um atendimento, registre no formulário ao lado."
 144 |                 />
 145 |               ) : (
 146 |                 complaints.map((c) => (
 147 |                   <div key={c.id} className="panel-compact stack-sm">
 148 |                     <div className="row between">
 149 |                       <strong>
 150 |                         #D-{String(c.id).padStart(3, '0')} • {c.motivo}
 151 |                       </strong>
 152 |                       <StatusBadge status={c.status} />
 153 |                     </div>
 154 |                     <p className="muted" style={{ fontSize: 13 }}>
 155 |                       {c.descricao}
 156 |                     </p>
 157 |                     <small>
 158 |                       Registrada em {formatDateTime(c.criado_em)}
 159 |                       {c.agendamento_id ? ` • Aula #${c.agendamento_id}` : ''}
 160 |                     </small>
 161 |                     {c.justificativa_admin && (
 162 |                       <div className="note">
 163 |                         <strong>Parecer administrativo:</strong> {c.justificativa_admin}
 164 |                       </div>
 165 |                     )}
 166 |                   </div>
 167 |                 ))
 168 |               )}
 169 |             </div>
 170 |           </div>
 171 |         )}
 172 |       </div>
 173 |     </AppShell>
 174 |   );
 175 | }
 176 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../services/booking.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../services/api` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../components/StatusBadge` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 9:** Linha em branco para separação visual entre blocos.
- **Linha 10:** Declara função ou componente funcional React reutilizável.
- **Linha 11:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 12:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 13:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 14:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 15:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 16:** Linha em branco para separação visual entre blocos.
- **Linha 17:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 18:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 19:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 20:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 21:** Linha em branco para separação visual entre blocos.
- **Linha 22:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 24:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 25:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingService.list(),`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingService.listComplaints(),`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`]);`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBookings(bookRes.agendamentos);`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setComplaints(compRes.denuncias);`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 32:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao carregar ocorrências.');`).
- **Linha 34:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 36:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, []);`).
- **Linha 38:** Linha em branco para separação visual entre blocos.
- **Linha 39:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`load();`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [load]);`).
- **Linha 42:** Linha em branco para separação visual entre blocos.
- **Linha 43:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSubmitting(true);`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 48:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 49:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamento_id: agendamentoId ? Number(agendamentoId) : null,`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo: motivo.trim(),`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`descricao: descricao.trim(),`).
- **Linha 53:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setMotivo('');`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setDescricao('');`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setAgendamentoId('');`).
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess('Ocorrência registrada e encaminhada para análise administrativa (US1`).
- **Linha 58:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 59:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao registrar ocorrência.'`).
- **Linha 61:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSubmitting(false);`).
- **Linha 63:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 64:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 65:** Linha em branco para separação visual entre blocos.
- **Linha 66:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 67:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Denúncias e ocorrências">`).
- **Linha 68:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 69:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 70:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Denúncias e ocorrências</h1>`).
- **Linha 71:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Registre ocorrências relacionadas aos seus atendimentos para análise da administ`).
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(US16).`).
- **Linha 74:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 75:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 76:** Linha em branco para separação visual entre blocos.
- **Linha 77:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 78:** Elemento JSX estruturando a interface semântica e acessível do componente (`<SuccessBanner message={success} />`).
- **Linha 79:** Linha em branco para separação visual entre blocos.
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 81:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando ocorrências..." />`).
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 83:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 84:** Elemento JSX estruturando a interface semântica e acessível do componente (`<form onSubmit={handleSubmit} className="panel stack">`).
- **Linha 85:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Nova ocorrência</h2>`).
- **Linha 86:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 87:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="comp-bk">`).
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Agendamento relacionado (opcional)`).
- **Linha 89:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 90:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="comp-bk"`).
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={agendamentoId}`).
- **Linha 93:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setAgendamentoId(e.target.value)}`).
- **Linha 94:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 95:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="">Sem vínculo específico</option>`).
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{bookings.map((b) => (`).
- **Linha 97:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option key={b.id} value={b.id}>`).
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Aula #{b.id} — {b.instrutor_nome} ({formatDateTime(b.data_hora)})`).
- **Linha 99:** Elemento JSX estruturando a interface semântica e acessível do componente (`</option>`).
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 101:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 102:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 103:** Linha em branco para separação visual entre blocos.
- **Linha 104:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 105:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="comp-mot">`).
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Motivo *`).
- **Linha 107:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 108:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="comp-mot"`).
- **Linha 110:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 111:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 112:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`minLength={5}`).
- **Linha 113:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Ex.: Atraso excessivo, ponto de encontro incorreto..."`).
- **Linha 114:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={motivo}`).
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setMotivo(e.target.value)}`).
- **Linha 116:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 117:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 118:** Linha em branco para separação visual entre blocos.
- **Linha 119:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 120:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="comp-desc">`).
- **Linha 121:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Descrição detalhada *`).
- **Linha 122:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 123:** Elemento JSX estruturando a interface semântica e acessível do componente (`<textarea`).
- **Linha 124:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="comp-desc"`).
- **Linha 125:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 126:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`minLength={10}`).
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Descreva o ocorrido com o máximo de clareza..."`).
- **Linha 128:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={descricao}`).
- **Linha 129:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setDescricao(e.target.value)}`).
- **Linha 130:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 131:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 132:** Linha em branco para separação visual entre blocos.
- **Linha 133:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="submit" className="btn" disabled={submitting}>`).
- **Linha 134:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{submitting ? 'Registrando...' : 'Registrar ocorrência'}`).
- **Linha 135:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 136:** Elemento JSX estruturando a interface semântica e acessível do componente (`</form>`).
- **Linha 137:** Linha em branco para separação visual entre blocos.
- **Linha 138:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack">`).
- **Linha 139:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Minhas ocorrências ({complaints.length})</h2>`).
- **Linha 140:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{complaints.length === 0 ? (`).
- **Linha 141:** Elemento JSX estruturando a interface semântica e acessível do componente (`<EmptyState`).
- **Linha 142:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title="Nenhuma ocorrência registrada"`).
- **Linha 143:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`description="Caso enfrente algum problema em um atendimento, registre no formulá`).
- **Linha 144:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 145:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 146:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`complaints.map((c) => (`).
- **Linha 147:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div key={c.id} className="panel-compact stack-sm">`).
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 149:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>`).
- **Linha 150:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`#D-{String(c.id).padStart(3, '0')} • {c.motivo}`).
- **Linha 151:** Elemento JSX estruturando a interface semântica e acessível do componente (`</strong>`).
- **Linha 152:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge status={c.status} />`).
- **Linha 153:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 154:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ fontSize: 13 }}>`).
- **Linha 155:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{c.descricao}`).
- **Linha 156:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 157:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Registrada em {formatDateTime(c.criado_em)}`).
- **Linha 159:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{c.agendamento_id ? ` • Aula #${c.agendamento_id}` : ''}`).
- **Linha 160:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 161:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{c.justificativa_admin && (`).
- **Linha 162:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="note">`).
- **Linha 163:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>Parecer administrativo:</strong> {c.justificativa_admin}`).
- **Linha 164:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 165:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 166:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 167:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))`).
- **Linha 168:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 169:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 170:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 171:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 172:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 173:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 174:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 175:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 176:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/candidato/CandidateHomePage.tsx`

- **Caminho completo:** `frontend/src/pages/candidato/CandidateHomePage.tsx`
- **Total de linhas:** 245
- **Finalidade:** Implementa uma tela funcional do módulo do Candidato (US01–US07, US15, US16), integrada em tempo real à API REST.
- **Dependências:** `react`, `react-router-dom`, `../../components/AppShell`, `../../contexts/AuthContext`, `../../services/instructor.service`, `../../services/booking.service`, `../../types`, `../../utils/format`, `../../components/DemoMap`, `../../components/StatusBadge`, `../../components/Feedback`, `../../components/Icons`
- **Relação com outros arquivos:** Utiliza `AppShell`, `AuthContext` e serviços em `frontend/src/services/`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Acessível via React Router conforme mapeamento em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 14 | `CandidateHomePage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 26 | `loadData` | Sim (`async`) | `lat?: number, lng?: number` | `inferido pelo TypeScript` |
| 47 | `handleQuickSearch` | Não | `e: React.FormEvent` | `inferido pelo TypeScript` |
| 52 | `handleUseGeolocation` | Não | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useEffect, useState } from 'react';
   2 | import { Link, useNavigate } from 'react-router-dom';
   3 | import { AppShell } from '../../components/AppShell';
   4 | import { useAuth } from '../../contexts/AuthContext';
   5 | import { instructorService } from '../../services/instructor.service';
   6 | import { bookingService } from '../../services/booking.service';
   7 | import { Booking, InstructorCard } from '../../types';
   8 | import { formatCurrency, formatDateTime, getInitials, LABELS_SERVICO } from '../../utils/format';
   9 | import { DemoMap } from '../../components/DemoMap';
  10 | import { StatusBadge } from '../../components/StatusBadge';
  11 | import { EmptyState, ErrorBanner, LoadingState } from '../../components/Feedback';
  12 | import { MapPinIcon, SearchIcon, StarIcon } from '../../components/Icons';
  13 | 
  14 | export function CandidateHomePage() {
  15 |   const { user } = useAuth();
  16 |   const navigate = useNavigate();
  17 | 
  18 |   const [quickQuery, setQuickQuery] = useState('');
  19 |   const [instructors, setInstructors] = useState<InstructorCard[]>([]);
  20 |   const [bookings, setBookings] = useState<Booking[]>([]);
  21 |   const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  22 |   const [geoMsg, setGeoMsg] = useState<string | null>(null);
  23 |   const [loading, setLoading] = useState(true);
  24 |   const [error, setError] = useState<string | null>(null);
  25 | 
  26 |   async function loadData(lat?: number, lng?: number) {
  27 |     setLoading(true);
  28 |     setError(null);
  29 |     try {
  30 |       const [instRes, bookRes] = await Promise.all([
  31 |         instructorService.search({ ordenar: 'nota_desc', lat, lng }),
  32 |         bookingService.list(),
  33 |       ]);
  34 |       setInstructors(instRes.instrutores);
  35 |       setBookings(bookRes.agendamentos);
  36 |     } catch {
  37 |       setError('Não foi possível carregar os dados iniciais.');
  38 |     } finally {
  39 |       setLoading(false);
  40 |     }
  41 |   }
  42 | 
  43 |   useEffect(() => {
  44 |     loadData();
  45 |   }, []);
  46 | 
  47 |   function handleQuickSearch(e: React.FormEvent) {
  48 |     e.preventDefault();
  49 |     navigate(`/candidato/buscar?q=${encodeURIComponent(quickQuery.trim())}`);
  50 |   }
  51 | 
  52 |   function handleUseGeolocation() {
  53 |     if (!('geolocation' in navigator)) {
  54 |       setGeoMsg('Geolocalização não suportada pelo navegador. Utilize a busca manual.');
  55 |       return;
  56 |     }
  57 |     navigator.geolocation.getCurrentPosition(
  58 |       (pos) => {
  59 |         const next = { lat: pos.coords.latitude, lng: pos.coords.longitude };
  60 |         setCoords(next);
  61 |         setGeoMsg('Localização do navegador ativada para cálculo aproximado de distância.');
  62 |         loadData(next.lat, next.lng);
  63 |       },
  64 |       () => {
  65 |         setGeoMsg('Permissão de localização recusada. A busca manual continua funcionando normalmente.');
  66 |       }
  67 |     );
  68 |   }
  69 | 
  70 |   const nextConfirmed = bookings.find((b) => b.status === 'CONFIRMADO');
  71 |   const completedCount = bookings.filter((b) => b.status === 'CONCLUIDO').length;
  72 |   const pendingReschedule = bookings.filter((b) => b.status === 'REAGENDAMENTO_PROPOSTO').length;
  73 | 
  74 |   return (
  75 |     <AppShell sectionTitle="Início">
  76 |       <div className="stack">
  77 |         <div className="row between">
  78 |           <div>
  79 |             <h1>Olá, {user?.nome.split(' ')[0]}!</h1>
  80 |             <p className="muted" style={{ marginTop: 4 }}>
  81 |               Encontre instrutores verificados próximos de você em {user?.municipio} – {user?.uf}.
  82 |             </p>
  83 |           </div>
  84 |           <Link to="/candidato/buscar" className="btn">
  85 |             <SearchIcon /> Buscar instrutores
  86 |           </Link>
  87 |         </div>
  88 | 
  89 |         <search>
  90 |           <form onSubmit={handleQuickSearch} className="row-nowrap">
  91 |             <label htmlFor="home-search" className="visually-hidden">
  92 |               Buscar instrutor por nome, município ou região
  93 |             </label>
  94 |             <input
  95 |               id="home-search"
  96 |               type="search"
  97 |               placeholder="Buscar por nome, município ou bairro..."
  98 |               value={quickQuery}
  99 |               onChange={(e) => setQuickQuery(e.target.value)}
 100 |             />
 101 |             <button type="submit" className="btn">
 102 |               Pesquisar
 103 |             </button>
 104 |             <button
 105 |               type="button"
 106 |               className="btn btn-outline"
 107 |               onClick={handleUseGeolocation}
 108 |               title="Usar localização do navegador"
 109 |             >
 110 |               <MapPinIcon /> Próximos
 111 |             </button>
 112 |           </form>
 113 |         </search>
 114 | 
 115 |         {geoMsg && <small className="yellow">{geoMsg}</small>}
 116 |         <ErrorBanner message={error} />
 117 | 
 118 |         {loading ? (
 119 |           <LoadingState message="Carregando instrutores e resumo das aulas..." />
 120 |         ) : (
 121 |           <>
 122 |             <div className="grid g3">
 123 |               <div className="panel">
 124 |                 <div className="muted">Instrutores aptos</div>
 125 |                 <div className="metric">{instructors.length}</div>
 126 |                 <small>Aprovados e com autorização válida (RN01)</small>
 127 |               </div>
 128 |               <div className="panel">
 129 |                 <div className="muted">Aulas concluídas</div>
 130 |                 <div className="metric">{completedCount}</div>
 131 |                 <small>
 132 |                   <Link to="/candidato/progresso">Consultar relatórios internos</Link>
 133 |                 </small>
 134 |               </div>
 135 |               <div className="panel">
 136 |                 <div className="muted">Agendamentos ativos</div>
 137 |                 <div className="metric">
 138 |                   {bookings.filter((b) => ['SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO'].includes(b.status)).length}
 139 |                 </div>
 140 |                 <small>
 141 |                   {pendingReschedule > 0
 142 |                     ? `${pendingReschedule} proposta(s) de reagendamento`
 143 |                     : 'Acompanhe em Minhas aulas'}
 144 |                 </small>
 145 |               </div>
 146 |             </div>
 147 | 
 148 |             <DemoMap instructors={instructors} userCoords={coords} />
 149 | 
 150 |             {nextConfirmed && (
 151 |               <div className="panel">
 152 |                 <div className="row between">
 153 |                   <div>
 154 |                     <div className="eyebrow yellow">Próxima aula confirmada</div>
 155 |                     <h2 style={{ marginTop: 4 }}>
 156 |                       {LABELS_SERVICO[nextConfirmed.tipo_servico] || nextConfirmed.tipo_servico} com{' '}
 157 |                       {nextConfirmed.instrutor_nome}
 158 |                     </h2>
 159 |                     <small>
 160 |                       {formatDateTime(nextConfirmed.data_hora)} • {nextConfirmed.ponto_encontro}
 161 |                     </small>
 162 |                   </div>
 163 |                   <div className="row">
 164 |                     <StatusBadge status={nextConfirmed.status} />
 165 |                     <Link
 166 |                       to={`/candidato/mensagens?agendamento=${nextConfirmed.id}`}
 167 |                       className="btn btn-outline btn-sm"
 168 |                     >
 169 |                       Abrir chat
 170 |                     </Link>
 171 |                     <Link to="/candidato/aulas" className="btn btn-sm">
 172 |                       Detalhes
 173 |                     </Link>
 174 |                   </div>
 175 |                 </div>
 176 |               </div>
 177 |             )}
 178 | 
 179 |             <div className="row between section" style={{ marginBottom: 4 }}>
 180 |               <h2>Instrutores recomendados</h2>
 181 |               <Link to="/candidato/buscar" className="yellow" style={{ fontSize: 13, fontWeight: 700 }}>
 182 |                 Ver todos ›
 183 |               </Link>
 184 |             </div>
 185 | 
 186 |             {instructors.length === 0 ? (
 187 |               <EmptyState
 188 |                 title="Nenhum instrutor disponível no momento"
 189 |                 description="Ainda não há instrutores aprovados com autorização válida."
 190 |               />
 191 |             ) : (
 192 |               <div className="grid g2">
 193 |                 {instructors.slice(0, 4).map((inst) => (
 194 |                   <article key={inst.id} className="panel">
 195 |                     <div className="row between" style={{ alignItems: 'flex-start' }}>
 196 |                       <div className="row">
 197 |                         <span className="avatar">{getInitials(inst.nome)}</span>
 198 |                         <div>
 199 |                           <strong>{inst.nome}</strong>
 200 |                           <div className="row" style={{ gap: 6, marginTop: 3 }}>
 201 |                             <span className="yellow row" style={{ gap: 4, fontSize: 12.5 }}>
 202 |                               <StarIcon className="ico" filled />{' '}
 203 |                               {inst.nota_media > 0 ? inst.nota_media.toFixed(1) : 'Novo'}
 204 |                             </span>
 205 |                             <small>({inst.total_avaliacoes} avaliações)</small>
 206 |                           </div>
 207 |                           <small>
 208 |                             {inst.municipio} – {inst.uf}
 209 |                             {inst.distancia_km !== null ? ` • ~${inst.distancia_km} km` : ''}
 210 |                           </small>
 211 |                         </div>
 212 |                       </div>
 213 |                       <div style={{ textAlign: 'right' }}>
 214 |                         <strong className="number" style={{ fontSize: 16 }}>
 215 |                           {formatCurrency(inst.preco_hora)}
 216 |                         </strong>
 217 |                         <br />
 218 |                         <small>por hora</small>
 219 |                       </div>
 220 |                     </div>
 221 |                     <div className="line" />
 222 |                     <div className="row between">
 223 |                       <div className="row" style={{ gap: 6 }}>
 224 |                         <span className="chip ok">Verificado</span>
 225 |                         {inst.cambios.map((c) => (
 226 |                           <span key={c} className="chip gray">
 227 |                             {c === 'AUTOMATICO' ? 'Automático' : 'Manual'}
 228 |                           </span>
 229 |                         ))}
 230 |                       </div>
 231 |                       <Link to={`/candidato/instrutores/${inst.id}`} className="btn btn-sm">
 232 |                         Ver perfil ›
 233 |                       </Link>
 234 |                     </div>
 235 |                   </article>
 236 |                 ))}
 237 |               </div>
 238 |             )}
 239 |           </>
 240 |         )}
 241 |       </div>
 242 |     </AppShell>
 243 |   );
 244 | }
 245 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `react-router-dom` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../contexts/AuthContext` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../services/instructor.service` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../services/booking.service` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 9:** Importa módulos, tipos ou utilitários de `../../components/DemoMap` para uso neste arquivo.
- **Linha 10:** Importa módulos, tipos ou utilitários de `../../components/StatusBadge` para uso neste arquivo.
- **Linha 11:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 12:** Importa módulos, tipos ou utilitários de `../../components/Icons` para uso neste arquivo.
- **Linha 13:** Linha em branco para separação visual entre blocos.
- **Linha 14:** Declara função ou componente funcional React reutilizável.
- **Linha 15:** Consome o contexto global `AuthContext` para acessar o usuário autenticado e funções de sessão.
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const navigate = useNavigate();`).
- **Linha 17:** Linha em branco para separação visual entre blocos.
- **Linha 18:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 19:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 20:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 21:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 22:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 23:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 24:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 25:** Linha em branco para separação visual entre blocos.
- **Linha 26:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 29:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 30:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instructorService.search({ ordenar: 'nota_desc', lat, lng }),`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingService.list(),`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`]);`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setInstructors(instRes.instrutores);`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBookings(bookRes.agendamentos);`).
- **Linha 36:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Não foi possível carregar os dados iniciais.');`).
- **Linha 38:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 40:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 41:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 42:** Linha em branco para separação visual entre blocos.
- **Linha 43:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`loadData();`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, []);`).
- **Linha 46:** Linha em branco para separação visual entre blocos.
- **Linha 47:** Declara função ou componente funcional React reutilizável.
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`navigate(`/candidato/buscar?q=${encodeURIComponent(quickQuery.trim())}`);`).
- **Linha 50:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 51:** Linha em branco para separação visual entre blocos.
- **Linha 52:** Declara função ou componente funcional React reutilizável.
- **Linha 53:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setGeoMsg('Geolocalização não suportada pelo navegador. Utilize a busca manual.'`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`return;`).
- **Linha 56:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`navigator.geolocation.getCurrentPosition(`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(pos) => {`).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const next = { lat: pos.coords.latitude, lng: pos.coords.longitude };`).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setCoords(next);`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setGeoMsg('Localização do navegador ativada para cálculo aproximado de distância`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`loadData(next.lat, next.lng);`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`() => {`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setGeoMsg('Permissão de localização recusada. A busca manual continua funcionand`).
- **Linha 66:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 67:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 68:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 69:** Linha em branco para separação visual entre blocos.
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const nextConfirmed = bookings.find((b) => b.status === 'CONFIRMADO');`).
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const completedCount = bookings.filter((b) => b.status === 'CONCLUIDO').length;`).
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const pendingReschedule = bookings.filter((b) => b.status === 'REAGENDAMENTO_PRO`).
- **Linha 73:** Linha em branco para separação visual entre blocos.
- **Linha 74:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 75:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Início">`).
- **Linha 76:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 77:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 78:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 79:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Olá, {user?.nome.split(' ')[0]}!</h1>`).
- **Linha 80:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Encontre instrutores verificados próximos de você em {user?.municipio} – {user?.`).
- **Linha 82:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 83:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 84:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/candidato/buscar" className="btn">`).
- **Linha 85:** Elemento JSX estruturando a interface semântica e acessível do componente (`<SearchIcon /> Buscar instrutores`).
- **Linha 86:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 87:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 88:** Linha em branco para separação visual entre blocos.
- **Linha 89:** Elemento JSX estruturando a interface semântica e acessível do componente (`<search>`).
- **Linha 90:** Elemento JSX estruturando a interface semântica e acessível do componente (`<form onSubmit={handleQuickSearch} className="row-nowrap">`).
- **Linha 91:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label htmlFor="home-search" className="visually-hidden">`).
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Buscar instrutor por nome, município ou região`).
- **Linha 93:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 94:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 95:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="home-search"`).
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="search"`).
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Buscar por nome, município ou bairro..."`).
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={quickQuery}`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setQuickQuery(e.target.value)}`).
- **Linha 100:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 101:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="submit" className="btn">`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Pesquisar`).
- **Linha 103:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 104:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-outline"`).
- **Linha 107:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={handleUseGeolocation}`).
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title="Usar localização do navegador"`).
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 110:** Elemento JSX estruturando a interface semântica e acessível do componente (`<MapPinIcon /> Próximos`).
- **Linha 111:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 112:** Elemento JSX estruturando a interface semântica e acessível do componente (`</form>`).
- **Linha 113:** Elemento JSX estruturando a interface semântica e acessível do componente (`</search>`).
- **Linha 114:** Linha em branco para separação visual entre blocos.
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{geoMsg && <small className="yellow">{geoMsg}</small>}`).
- **Linha 116:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 117:** Linha em branco para separação visual entre blocos.
- **Linha 118:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 119:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando instrutores e resumo das aulas..." />`).
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 121:** Elemento JSX estruturando a interface semântica e acessível do componente (`<>`).
- **Linha 122:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g3">`).
- **Linha 123:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 124:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="muted">Instrutores aptos</div>`).
- **Linha 125:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="metric">{instructors.length}</div>`).
- **Linha 126:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Aprovados e com autorização válida (RN01)</small>`).
- **Linha 127:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 128:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 129:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="muted">Aulas concluídas</div>`).
- **Linha 130:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="metric">{completedCount}</div>`).
- **Linha 131:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 132:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/candidato/progresso">Consultar relatórios internos</Link>`).
- **Linha 133:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 134:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 135:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 136:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="muted">Agendamentos ativos</div>`).
- **Linha 137:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="metric">`).
- **Linha 138:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{bookings.filter((b) => ['SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO'].i`).
- **Linha 139:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 140:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 141:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{pendingReschedule > 0`).
- **Linha 142:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? `${pendingReschedule} proposta(s) de reagendamento``).
- **Linha 143:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: 'Acompanhe em Minhas aulas'}`).
- **Linha 144:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 145:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 146:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 147:** Linha em branco para separação visual entre blocos.
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`<DemoMap instructors={instructors} userCoords={coords} />`).
- **Linha 149:** Linha em branco para separação visual entre blocos.
- **Linha 150:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{nextConfirmed && (`).
- **Linha 151:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 152:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 153:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 154:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="eyebrow yellow">Próxima aula confirmada</div>`).
- **Linha 155:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2 style={{ marginTop: 4 }}>`).
- **Linha 156:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{LABELS_SERVICO[nextConfirmed.tipo_servico] || nextConfirmed.tipo_servico} com{'`).
- **Linha 157:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{nextConfirmed.instrutor_nome}`).
- **Linha 158:** Elemento JSX estruturando a interface semântica e acessível do componente (`</h2>`).
- **Linha 159:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 160:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{formatDateTime(nextConfirmed.data_hora)} • {nextConfirmed.ponto_encontro}`).
- **Linha 161:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 162:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 163:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 164:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge status={nextConfirmed.status} />`).
- **Linha 165:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link`).
- **Linha 166:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`to={`/candidato/mensagens?agendamento=${nextConfirmed.id}`}`).
- **Linha 167:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-outline btn-sm"`).
- **Linha 168:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 169:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Abrir chat`).
- **Linha 170:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 171:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/candidato/aulas" className="btn btn-sm">`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Detalhes`).
- **Linha 173:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 174:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 175:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 176:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 177:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 178:** Linha em branco para separação visual entre blocos.
- **Linha 179:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between section" style={{ marginBottom: 4 }}>`).
- **Linha 180:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Instrutores recomendados</h2>`).
- **Linha 181:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/candidato/buscar" className="yellow" style={{ fontSize: 13, font`).
- **Linha 182:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Ver todos ›`).
- **Linha 183:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 184:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 185:** Linha em branco para separação visual entre blocos.
- **Linha 186:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{instructors.length === 0 ? (`).
- **Linha 187:** Elemento JSX estruturando a interface semântica e acessível do componente (`<EmptyState`).
- **Linha 188:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title="Nenhum instrutor disponível no momento"`).
- **Linha 189:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`description="Ainda não há instrutores aprovados com autorização válida."`).
- **Linha 190:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 191:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 192:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 193:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{instructors.slice(0, 4).map((inst) => (`).
- **Linha 194:** Elemento JSX estruturando a interface semântica e acessível do componente (`<article key={inst.id} className="panel">`).
- **Linha 195:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between" style={{ alignItems: 'flex-start' }}>`).
- **Linha 196:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 197:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="avatar">{getInitials(inst.nome)}</span>`).
- **Linha 198:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 199:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{inst.nome}</strong>`).
- **Linha 200:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" style={{ gap: 6, marginTop: 3 }}>`).
- **Linha 201:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="yellow row" style={{ gap: 4, fontSize: 12.5 }}>`).
- **Linha 202:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StarIcon className="ico" filled />{' '}`).
- **Linha 203:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{inst.nota_media > 0 ? inst.nota_media.toFixed(1) : 'Novo'}`).
- **Linha 204:** Elemento JSX estruturando a interface semântica e acessível do componente (`</span>`).
- **Linha 205:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>({inst.total_avaliacoes} avaliações)</small>`).
- **Linha 206:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 207:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 208:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{inst.municipio} – {inst.uf}`).
- **Linha 209:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{inst.distancia_km !== null ? ` • ~${inst.distancia_km} km` : ''}`).
- **Linha 210:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 211:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 212:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 213:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div style={{ textAlign: 'right' }}>`).
- **Linha 214:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong className="number" style={{ fontSize: 16 }}>`).
- **Linha 215:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{formatCurrency(inst.preco_hora)}`).
- **Linha 216:** Elemento JSX estruturando a interface semântica e acessível do componente (`</strong>`).
- **Linha 217:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 218:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>por hora</small>`).
- **Linha 219:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 220:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 221:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="line" />`).
- **Linha 222:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 223:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" style={{ gap: 6 }}>`).
- **Linha 224:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip ok">Verificado</span>`).
- **Linha 225:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{inst.cambios.map((c) => (`).
- **Linha 226:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span key={c} className="chip gray">`).
- **Linha 227:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{c === 'AUTOMATICO' ? 'Automático' : 'Manual'}`).
- **Linha 228:** Elemento JSX estruturando a interface semântica e acessível do componente (`</span>`).
- **Linha 229:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 230:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 231:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to={`/candidato/instrutores/${inst.id}`} className="btn btn-sm">`).
- **Linha 232:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Ver perfil ›`).
- **Linha 233:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 234:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 235:** Elemento JSX estruturando a interface semântica e acessível do componente (`</article>`).
- **Linha 236:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 237:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 238:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 239:** Elemento JSX estruturando a interface semântica e acessível do componente (`</>`).
- **Linha 240:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 241:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 242:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 243:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 244:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 245:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/candidato/CandidateMessagesPage.tsx`

- **Caminho completo:** `frontend/src/pages/candidato/CandidateMessagesPage.tsx`
- **Total de linhas:** 20
- **Finalidade:** Implementa uma tela funcional do módulo do Candidato (US01–US07, US15, US16), integrada em tempo real à API REST.
- **Dependências:** `react`, `../../components/AppShell`, `../../components/BookingChatView`
- **Relação com outros arquivos:** Utiliza `AppShell`, `AuthContext` e serviços em `frontend/src/services/`.
- **Regras de negócio relacionadas:** US15 e RN05 (chat restrito aos participantes de agendamentos confirmados/concluídos).
- **Exemplo prático de utilização:** Acessível via React Router conforme mapeamento em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 5 | `CandidateMessagesPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React from 'react';
   2 | import { AppShell } from '../../components/AppShell';
   3 | import { BookingChatView } from '../../components/BookingChatView';
   4 | 
   5 | export function CandidateMessagesPage() {
   6 |   return (
   7 |     <AppShell sectionTitle="Mensagens">
   8 |       <div className="stack">
   9 |         <div>
  10 |           <h1>Mensagens</h1>
  11 |           <p className="muted" style={{ marginTop: 4 }}>
  12 |             Converse com seu instrutor sobre aulas confirmadas ou concluídas.
  13 |           </p>
  14 |         </div>
  15 |         <BookingChatView />
  16 |       </div>
  17 |     </AppShell>
  18 |   );
  19 | }
  20 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../components/BookingChatView` para uso neste arquivo.
- **Linha 4:** Linha em branco para separação visual entre blocos.
- **Linha 5:** Declara função ou componente funcional React reutilizável.
- **Linha 6:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 7:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Mensagens">`).
- **Linha 8:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 9:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 10:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Mensagens</h1>`).
- **Linha 11:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Converse com seu instrutor sobre aulas confirmadas ou concluídas.`).
- **Linha 13:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 14:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 15:** Elemento JSX estruturando a interface semântica e acessível do componente (`<BookingChatView />`).
- **Linha 16:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 17:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 18:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 19:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 20:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/candidato/CandidatePaymentsPage.tsx`

- **Caminho completo:** `frontend/src/pages/candidato/CandidatePaymentsPage.tsx`
- **Total de linhas:** 297
- **Finalidade:** Implementa uma tela funcional do módulo do Candidato (US01–US07, US15, US16), integrada em tempo real à API REST.
- **Dependências:** `react`, `react-router-dom`, `../../components/AppShell`, `../../services/booking.service`, `../../types`, `../../services/api`, `../../utils/format`, `../../components/StatusBadge`, `../../components/Feedback`
- **Relação com outros arquivos:** Utiliza `AppShell`, `AuthContext` e serviços em `frontend/src/services/`.
- **Regras de negócio relacionadas:** RN04 (pagamento demonstrativo via MockPaymentProvider com idempotência e cálculo no servidor).
- **Exemplo prático de utilização:** Acessível via React Router conforme mapeamento em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 11 | `CandidatePaymentsPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 67 | `handleStartPayment` | Sim (`async`) | `e: React.FormEvent` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useCallback, useEffect, useState } from 'react';
   2 | import { useSearchParams } from 'react-router-dom';
   3 | import { AppShell } from '../../components/AppShell';
   4 | import { bookingService } from '../../services/booking.service';
   5 | import { Booking, MeioPagamento, PaymentItem } from '../../types';
   6 | import { ApiError } from '../../services/api';
   7 | import { formatCurrency, formatDateTime, LABELS_MEIO_PAGAMENTO } from '../../utils/format';
   8 | import { StatusBadge } from '../../components/StatusBadge';
   9 | import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';
  10 | 
  11 | export function CandidatePaymentsPage() {
  12 |   const [searchParams] = useSearchParams();
  13 |   const preselectedBookingId = Number(searchParams.get('agendamento') || 0);
  14 | 
  15 |   const [bookings, setBookings] = useState<Booking[]>([]);
  16 |   const [payments, setPayments] = useState<PaymentItem[]>([]);
  17 |   const [feePercent, setFeePercent] = useState(10);
  18 |   const [selectedBookingId, setSelectedBookingId] = useState<number>(preselectedBookingId);
  19 |   const [meioPagamento, setMeioPagamento] = useState<MeioPagamento>('PIX_DEMO');
  20 | 
  21 |   const [loading, setLoading] = useState(true);
  22 |   const [busy, setBusy] = useState(false);
  23 |   const [error, setError] = useState<string | null>(null);
  24 |   const [success, setSuccess] = useState<string | null>(null);
  25 | 
  26 |   const load = useCallback(async () => {
  27 |     setLoading(true);
  28 |     try {
  29 |       const [bookRes, payRes] = await Promise.all([
  30 |         bookingService.list(),
  31 |         bookingService.listPayments(),
  32 |       ]);
  33 |       setBookings(bookRes.agendamentos);
  34 |       setPayments(payRes.items);
  35 |       setFeePercent(payRes.percentual_taxa);
  36 | 
  37 |       const payable = bookRes.agendamentos.filter(
  38 |         (b) =>
  39 |           ['SOLICITADO', 'CONFIRMADO', 'CONCLUIDO'].includes(b.status) &&
  40 |           b.pagamento_status !== 'CONFIRMADO' &&
  41 |           b.pagamento_status !== 'AGUARDANDO_CONFIRMACAO'
  42 |       );
  43 |       if (preselectedBookingId && payable.some((b) => b.id === preselectedBookingId)) {
  44 |         setSelectedBookingId(preselectedBookingId);
  45 |       } else if (payable.length > 0 && !selectedBookingId) {
  46 |         setSelectedBookingId(payable[0].id);
  47 |       }
  48 |       setError(null);
  49 |     } catch {
  50 |       setError('Erro ao carregar dados financeiros demonstrativos.');
  51 |     } finally {
  52 |       setLoading(false);
  53 |     }
  54 |   }, [preselectedBookingId, selectedBookingId]);
  55 | 
  56 |   useEffect(() => {
  57 |     load();
  58 |   }, [load]);
  59 | 
  60 |   const payableBookings = bookings.filter(
  61 |     (b) =>
  62 |       ['SOLICITADO', 'CONFIRMADO', 'CONCLUIDO'].includes(b.status) &&
  63 |       b.pagamento_status !== 'CONFIRMADO' &&
  64 |       b.pagamento_status !== 'AGUARDANDO_CONFIRMACAO'
  65 |   );
  66 | 
  67 |   async function handleStartPayment(e: React.FormEvent) {
  68 |     e.preventDefault();
  69 |     if (!selectedBookingId) return;
  70 |     setBusy(true);
  71 |     setError(null);
  72 |     setSuccess(null);
  73 |     try {
  74 |       const res = await bookingService.createPayment(selectedBookingId, meioPagamento);
  75 |       setSuccess(
  76 |         `Transação demonstrativa ${res.pagamento.transacao_externa_id} criada em AGUARDANDO_CONFIRMACAO. Simule o evento do provedor abaixo.`
  77 |       );
  78 |       await load();
  79 |     } catch (err) {
  80 |       setError(err instanceof ApiError ? err.message : 'Erro ao iniciar pagamento demonstrativo.');
  81 |     } finally {
  82 |       setBusy(false);
  83 |     }
  84 |   }
  85 | 
  86 |   async function handleSimulate(
  87 |     paymentId: number,
  88 |     evento: 'CONFIRMAR' | 'RECUSAR' | 'CANCELAR' | 'ESTORNAR'
  89 |   ) {
  90 |     setBusy(true);
  91 |     setError(null);
  92 |     setSuccess(null);
  93 |     try {
  94 |       const idempotencyKey = `ui-${paymentId}-${evento}-${Date.now()}`;
  95 |       const res = await bookingService.simulatePayment(paymentId, evento, idempotencyKey);
  96 |       setSuccess(
  97 |         `Evento ${evento} processado pelo MockPaymentProvider. Novo estado: ${res.payment.status}.`
  98 |       );
  99 |       await load();
 100 |     } catch (err) {
 101 |       setError(err instanceof ApiError ? err.message : 'Erro ao simular evento de pagamento.');
 102 |     } finally {
 103 |       setBusy(false);
 104 |     }
 105 |   }
 106 | 
 107 |   return (
 108 |     <AppShell sectionTitle="Pagamentos demonstrativos">
 109 |       <div className="stack">
 110 |         <div className="row between">
 111 |           <div>
 112 |             <h1>Pagamentos</h1>
 113 |             <p className="muted" style={{ marginTop: 4 }}>
 114 |               Fluxo financeiro exclusivamente demonstrativo processado pelo provedor local (RN04).
 115 |             </p>
 116 |           </div>
 117 |           <span className="chip">Simulação acadêmica • Taxa demo {feePercent}%</span>
 118 |         </div>
 119 | 
 120 |         <div className="note">
 121 |           <strong>Aviso importante (RN04):</strong> Nenhum pagamento real é efetuado neste ambiente.
 122 |           Não informe dados reais de cartão, CVV ou contas bancárias. Os estados somente mudam após
 123 |           evento inequívoco do <code>MockPaymentProvider</code> no servidor.
 124 |         </div>
 125 | 
 126 |         <ErrorBanner message={error} />
 127 |         <SuccessBanner message={success} />
 128 | 
 129 |         {loading ? (
 130 |           <LoadingState message="Carregando pagamentos..." />
 131 |         ) : (
 132 |           <>
 133 |             <div className="panel stack">
 134 |               <h2>Iniciar novo pagamento demonstrativo</h2>
 135 |               {payableBookings.length === 0 ? (
 136 |                 <p className="muted">
 137 |                   Todos os seus agendamentos ativos já possuem pagamento iniciado ou confirmado.
 138 |                 </p>
 139 |               ) : (
 140 |                 <form onSubmit={handleStartPayment} className="stack">
 141 |                   <div className="grid g2">
 142 |                     <div className="form-group">
 143 |                       <label className="form-label" htmlFor="pay-booking">
 144 |                         Selecione a aula
 145 |                       </label>
 146 |                       <select
 147 |                         id="pay-booking"
 148 |                         value={selectedBookingId || ''}
 149 |                         onChange={(e) => setSelectedBookingId(Number(e.target.value))}
 150 |                         required
 151 |                       >
 152 |                         <option value="">Selecione...</option>
 153 |                         {payableBookings.map((b) => (
 154 |                           <option key={b.id} value={b.id}>
 155 |                             Aula #{b.id} — {b.instrutor_nome} ({formatDateTime(b.data_hora)}) •{' '}
 156 |                             {formatCurrency(b.preco_contratado)}
 157 |                           </option>
 158 |                         ))}
 159 |                       </select>
 160 |                     </div>
 161 | 
 162 |                     <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
 163 |                       <legend className="form-label" style={{ marginBottom: 6 }}>
 164 |                         Meio de pagamento demonstrativo
 165 |                       </legend>
 166 |                       <div className="row">
 167 |                         {(['PIX_DEMO', 'CARTAO_DEMO', 'BOLETO_DEMO'] as MeioPagamento[]).map(
 168 |                           (meio) => (
 169 |                             <label
 170 |                               key={meio}
 171 |                               className="panel-compact row"
 172 |                               style={{
 173 |                                 cursor: 'pointer',
 174 |                                 borderColor: meioPagamento === meio ? 'var(--accent)' : undefined,
 175 |                               }}
 176 |                             >
 177 |                               <input
 178 |                                 type="radio"
 179 |                                 name="meio_pagamento"
 180 |                                 value={meio}
 181 |                                 checked={meioPagamento === meio}
 182 |                                 onChange={() => setMeioPagamento(meio)}
 183 |                               />
 184 |                               <span>{LABELS_MEIO_PAGAMENTO[meio]}</span>
 185 |                             </label>
 186 |                           )
 187 |                         )}
 188 |                       </div>
 189 |                     </fieldset>
 190 |                   </div>
 191 | 
 192 |                   <div>
 193 |                     <button type="submit" className="btn" disabled={busy || !selectedBookingId}>
 194 |                       {busy ? 'Gerando transação...' : 'Gerar cobrança demonstrativa'}
 195 |                     </button>
 196 |                   </div>
 197 |                 </form>
 198 |               )}
 199 |             </div>
 200 | 
 201 |             <div className="panel stack">
 202 |               <h2>Histórico e simulação de eventos ({payments.length})</h2>
 203 |               {payments.length === 0 ? (
 204 |                 <EmptyState
 205 |                   title="Nenhum pagamento registrado"
 206 |                   description="Inicie uma cobrança demonstrativa acima para testar os eventos do provedor local."
 207 |                 />
 208 |               ) : (
 209 |                 <div className="table-wrapper" tabIndex={0} role="region" aria-label="Tabela de pagamentos">
 210 |                   <table className="table">
 211 |                     <thead>
 212 |                       <tr>
 213 |                         <th scope="col">Aula / Instrutor</th>
 214 |                         <th scope="col">Transação</th>
 215 |                         <th scope="col">Meio</th>
 216 |                         <th scope="col">Total</th>
 217 |                         <th scope="col">Estado</th>
 218 |                         <th scope="col">Simular evento (Provedor local)</th>
 219 |                       </tr>
 220 |                     </thead>
 221 |                     <tbody>
 222 |                       {payments.map((p) => (
 223 |                         <tr key={p.id}>
 224 |                           <td>
 225 |                             <strong>Aula #{p.agendamento_id}</strong>
 226 |                             <br />
 227 |                             <small>{p.instrutor_nome}</small>
 228 |                           </td>
 229 |                           <td>
 230 |                             <code style={{ fontSize: 11 }}>{p.transacao_externa_id}</code>
 231 |                           </td>
 232 |                           <td>{LABELS_MEIO_PAGAMENTO[p.meio_pagamento] || p.meio_pagamento}</td>
 233 |                           <td className="number">
 234 |                             <strong>{formatCurrency(p.valor_total)}</strong>
 235 |                           </td>
 236 |                           <td>
 237 |                             <StatusBadge status={p.status} />
 238 |                           </td>
 239 |                           <td>
 240 |                             <div className="row" style={{ gap: 6 }}>
 241 |                               {p.status === 'AGUARDANDO_CONFIRMACAO' && (
 242 |                                 <>
 243 |                                   <button
 244 |                                     type="button"
 245 |                                     className="btn btn-success btn-sm"
 246 |                                     disabled={busy}
 247 |                                     onClick={() => handleSimulate(p.id, 'CONFIRMAR')}
 248 |                                   >
 249 |                                     Confirmar
 250 |                                   </button>
 251 |                                   <button
 252 |                                     type="button"
 253 |                                     className="btn btn-danger btn-sm"
 254 |                                     disabled={busy}
 255 |                                     onClick={() => handleSimulate(p.id, 'RECUSAR')}
 256 |                                   >
 257 |                                     Recusar
 258 |                                   </button>
 259 |                                   <button
 260 |                                     type="button"
 261 |                                     className="btn btn-outline btn-sm"
 262 |                                     disabled={busy}
 263 |                                     onClick={() => handleSimulate(p.id, 'CANCELAR')}
 264 |                                   >
 265 |                                     Cancelar
 266 |                                   </button>
 267 |                                 </>
 268 |                               )}
 269 |                               {p.status === 'CONFIRMADO' && (
 270 |                                 <button
 271 |                                   type="button"
 272 |                                   className="btn btn-outline btn-sm"
 273 |                                   disabled={busy}
 274 |                                   onClick={() => handleSimulate(p.id, 'ESTORNAR')}
 275 |                                 >
 276 |                                   Simular estorno
 277 |                                 </button>
 278 |                               )}
 279 |                               {['RECUSADO', 'CANCELADO', 'ESTORNADO'].includes(p.status) && (
 280 |                                 <small>Finalizado</small>
 281 |                               )}
 282 |                             </div>
 283 |                           </td>
 284 |                         </tr>
 285 |                       ))}
 286 |                     </tbody>
 287 |                   </table>
 288 |                 </div>
 289 |               )}
 290 |             </div>
 291 |           </>
 292 |         )}
 293 |       </div>
 294 |     </AppShell>
 295 |   );
 296 | }
 297 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `react-router-dom` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../services/booking.service` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../services/api` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `../../components/StatusBadge` para uso neste arquivo.
- **Linha 9:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Declara função ou componente funcional React reutilizável.
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const [searchParams] = useSearchParams();`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const preselectedBookingId = Number(searchParams.get('agendamento') || 0);`).
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 16:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 17:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 18:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 19:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 20:** Linha em branco para separação visual entre blocos.
- **Linha 21:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 22:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 23:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 24:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 25:** Linha em branco para separação visual entre blocos.
- **Linha 26:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 28:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 29:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingService.list(),`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingService.listPayments(),`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`]);`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBookings(bookRes.agendamentos);`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setPayments(payRes.items);`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setFeePercent(payRes.percentual_taxa);`).
- **Linha 36:** Linha em branco para separação visual entre blocos.
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const payable = bookRes.agendamentos.filter(`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(b) =>`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`['SOLICITADO', 'CONFIRMADO', 'CONCLUIDO'].includes(b.status) &&`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`b.pagamento_status !== 'CONFIRMADO' &&`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`b.pagamento_status !== 'AGUARDANDO_CONFIRMACAO'`).
- **Linha 42:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 43:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSelectedBookingId(preselectedBookingId);`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else if (payable.length > 0 && !selectedBookingId) {`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSelectedBookingId(payable[0].id);`).
- **Linha 47:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 49:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao carregar dados financeiros demonstrativos.');`).
- **Linha 51:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 53:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [preselectedBookingId, selectedBookingId]);`).
- **Linha 55:** Linha em branco para separação visual entre blocos.
- **Linha 56:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`load();`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [load]);`).
- **Linha 59:** Linha em branco para separação visual entre blocos.
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const payableBookings = bookings.filter(`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(b) =>`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`['SOLICITADO', 'CONFIRMADO', 'CONCLUIDO'].includes(b.status) &&`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`b.pagamento_status !== 'CONFIRMADO' &&`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`b.pagamento_status !== 'AGUARDANDO_CONFIRMACAO'`).
- **Linha 65:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 66:** Linha em branco para separação visual entre blocos.
- **Linha 67:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 69:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusy(true);`).
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 73:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 74:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(`).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``Transação demonstrativa ${res.pagamento.transacao_externa_id} criada em AGUARDA`).
- **Linha 77:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 78:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 79:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao iniciar pagamento demo`).
- **Linha 81:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusy(false);`).
- **Linha 83:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 84:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 85:** Linha em branco para separação visual entre blocos.
- **Linha 86:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`paymentId: number,`).
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`evento: 'CONFIRMAR' | 'RECUSAR' | 'CANCELAR' | 'ESTORNAR'`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 90:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusy(true);`).
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 93:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 94:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const idempotencyKey = `ui-${paymentId}-${evento}-${Date.now()}`;`).
- **Linha 95:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(`).
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``Evento ${evento} processado pelo MockPaymentProvider. Novo estado: ${res.paymen`).
- **Linha 98:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 99:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 100:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao simular evento de paga`).
- **Linha 102:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusy(false);`).
- **Linha 104:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 105:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 106:** Linha em branco para separação visual entre blocos.
- **Linha 107:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 108:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Pagamentos demonstrativos">`).
- **Linha 109:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 110:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 111:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 112:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Pagamentos</h1>`).
- **Linha 113:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 114:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Fluxo financeiro exclusivamente demonstrativo processado pelo provedor local (RN`).
- **Linha 115:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 116:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 117:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip">Simulação acadêmica • Taxa demo {feePercent}%</span>`).
- **Linha 118:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 119:** Linha em branco para separação visual entre blocos.
- **Linha 120:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="note">`).
- **Linha 121:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>Aviso importante (RN04):</strong> Nenhum pagamento real é efetuado `).
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Não informe dados reais de cartão, CVV ou contas bancárias. Os estados somente m`).
- **Linha 123:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`evento inequívoco do <code>MockPaymentProvider</code> no servidor.`).
- **Linha 124:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 125:** Linha em branco para separação visual entre blocos.
- **Linha 126:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 127:** Elemento JSX estruturando a interface semântica e acessível do componente (`<SuccessBanner message={success} />`).
- **Linha 128:** Linha em branco para separação visual entre blocos.
- **Linha 129:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 130:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando pagamentos..." />`).
- **Linha 131:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 132:** Elemento JSX estruturando a interface semântica e acessível do componente (`<>`).
- **Linha 133:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack">`).
- **Linha 134:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Iniciar novo pagamento demonstrativo</h2>`).
- **Linha 135:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{payableBookings.length === 0 ? (`).
- **Linha 136:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">`).
- **Linha 137:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Todos os seus agendamentos ativos já possuem pagamento iniciado ou confirmado.`).
- **Linha 138:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 139:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 140:** Elemento JSX estruturando a interface semântica e acessível do componente (`<form onSubmit={handleStartPayment} className="stack">`).
- **Linha 141:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 142:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 143:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="pay-booking">`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Selecione a aula`).
- **Linha 145:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 146:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 147:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="pay-booking"`).
- **Linha 148:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={selectedBookingId || ''}`).
- **Linha 149:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setSelectedBookingId(Number(e.target.value))}`).
- **Linha 150:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 151:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 152:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="">Selecione...</option>`).
- **Linha 153:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{payableBookings.map((b) => (`).
- **Linha 154:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option key={b.id} value={b.id}>`).
- **Linha 155:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Aula #{b.id} — {b.instrutor_nome} ({formatDateTime(b.data_hora)}) •{' '}`).
- **Linha 156:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{formatCurrency(b.preco_contratado)}`).
- **Linha 157:** Elemento JSX estruturando a interface semântica e acessível do componente (`</option>`).
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 159:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 160:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 161:** Linha em branco para separação visual entre blocos.
- **Linha 162:** Elemento JSX estruturando a interface semântica e acessível do componente (`<fieldset style={{ border: 0, padding: 0, margin: 0 }}>`).
- **Linha 163:** Elemento JSX estruturando a interface semântica e acessível do componente (`<legend className="form-label" style={{ marginBottom: 6 }}>`).
- **Linha 164:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Meio de pagamento demonstrativo`).
- **Linha 165:** Elemento JSX estruturando a interface semântica e acessível do componente (`</legend>`).
- **Linha 166:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 167:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{(['PIX_DEMO', 'CARTAO_DEMO', 'BOLETO_DEMO'] as MeioPagamento[]).map(`).
- **Linha 168:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(meio) => (`).
- **Linha 169:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label`).
- **Linha 170:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`key={meio}`).
- **Linha 171:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="panel-compact row"`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`style={{`).
- **Linha 173:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cursor: 'pointer',`).
- **Linha 174:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`borderColor: meioPagamento === meio ? 'var(--accent)' : undefined,`).
- **Linha 175:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}}`).
- **Linha 176:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 177:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 178:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="radio"`).
- **Linha 179:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`name="meio_pagamento"`).
- **Linha 180:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={meio}`).
- **Linha 181:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`checked={meioPagamento === meio}`).
- **Linha 182:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={() => setMeioPagamento(meio)}`).
- **Linha 183:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 184:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span>{LABELS_MEIO_PAGAMENTO[meio]}</span>`).
- **Linha 185:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 186:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)`).
- **Linha 187:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 188:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 189:** Elemento JSX estruturando a interface semântica e acessível do componente (`</fieldset>`).
- **Linha 190:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 191:** Linha em branco para separação visual entre blocos.
- **Linha 192:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 193:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="submit" className="btn" disabled={busy || !selectedBookingId}`).
- **Linha 194:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{busy ? 'Gerando transação...' : 'Gerar cobrança demonstrativa'}`).
- **Linha 195:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 196:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 197:** Elemento JSX estruturando a interface semântica e acessível do componente (`</form>`).
- **Linha 198:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 199:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 200:** Linha em branco para separação visual entre blocos.
- **Linha 201:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack">`).
- **Linha 202:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Histórico e simulação de eventos ({payments.length})</h2>`).
- **Linha 203:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{payments.length === 0 ? (`).
- **Linha 204:** Elemento JSX estruturando a interface semântica e acessível do componente (`<EmptyState`).
- **Linha 205:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title="Nenhum pagamento registrado"`).
- **Linha 206:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`description="Inicie uma cobrança demonstrativa acima para testar os eventos do p`).
- **Linha 207:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 208:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 209:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="table-wrapper" tabIndex={0} role="region" aria-label="Tabel`).
- **Linha 210:** Elemento JSX estruturando a interface semântica e acessível do componente (`<table className="table">`).
- **Linha 211:** Elemento JSX estruturando a interface semântica e acessível do componente (`<thead>`).
- **Linha 212:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr>`).
- **Linha 213:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Aula / Instrutor</th>`).
- **Linha 214:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Transação</th>`).
- **Linha 215:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Meio</th>`).
- **Linha 216:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Total</th>`).
- **Linha 217:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Estado</th>`).
- **Linha 218:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Simular evento (Provedor local)</th>`).
- **Linha 219:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 220:** Elemento JSX estruturando a interface semântica e acessível do componente (`</thead>`).
- **Linha 221:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tbody>`).
- **Linha 222:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{payments.map((p) => (`).
- **Linha 223:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr key={p.id}>`).
- **Linha 224:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 225:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>Aula #{p.agendamento_id}</strong>`).
- **Linha 226:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 227:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>{p.instrutor_nome}</small>`).
- **Linha 228:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 229:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 230:** Elemento JSX estruturando a interface semântica e acessível do componente (`<code style={{ fontSize: 11 }}>{p.transacao_externa_id}</code>`).
- **Linha 231:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 232:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>{LABELS_MEIO_PAGAMENTO[p.meio_pagamento] || p.meio_pagamento}</td>`).
- **Linha 233:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td className="number">`).
- **Linha 234:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{formatCurrency(p.valor_total)}</strong>`).
- **Linha 235:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 236:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 237:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge status={p.status} />`).
- **Linha 238:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 239:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 240:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" style={{ gap: 6 }}>`).
- **Linha 241:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{p.status === 'AGUARDANDO_CONFIRMACAO' && (`).
- **Linha 242:** Elemento JSX estruturando a interface semântica e acessível do componente (`<>`).
- **Linha 243:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 244:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 245:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-success btn-sm"`).
- **Linha 246:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disabled={busy}`).
- **Linha 247:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => handleSimulate(p.id, 'CONFIRMAR')}`).
- **Linha 248:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 249:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Confirmar`).
- **Linha 250:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 251:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 252:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 253:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-danger btn-sm"`).
- **Linha 254:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disabled={busy}`).
- **Linha 255:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => handleSimulate(p.id, 'RECUSAR')}`).
- **Linha 256:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 257:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Recusar`).
- **Linha 258:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 259:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 260:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 261:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-outline btn-sm"`).
- **Linha 262:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disabled={busy}`).
- **Linha 263:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => handleSimulate(p.id, 'CANCELAR')}`).
- **Linha 264:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 265:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Cancelar`).
- **Linha 266:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 267:** Elemento JSX estruturando a interface semântica e acessível do componente (`</>`).
- **Linha 268:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 269:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{p.status === 'CONFIRMADO' && (`).
- **Linha 270:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 271:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 272:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-outline btn-sm"`).
- **Linha 273:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disabled={busy}`).
- **Linha 274:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => handleSimulate(p.id, 'ESTORNAR')}`).
- **Linha 275:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 276:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Simular estorno`).
- **Linha 277:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 278:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 279:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{['RECUSADO', 'CANCELADO', 'ESTORNADO'].includes(p.status) && (`).
- **Linha 280:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Finalizado</small>`).
- **Linha 281:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 282:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 283:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 284:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 285:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 286:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tbody>`).
- **Linha 287:** Elemento JSX estruturando a interface semântica e acessível do componente (`</table>`).
- **Linha 288:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 289:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 290:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 291:** Elemento JSX estruturando a interface semântica e acessível do componente (`</>`).
- **Linha 292:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 293:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 294:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 295:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 296:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 297:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/candidato/CandidateProfilePage.tsx`

- **Caminho completo:** `frontend/src/pages/candidato/CandidateProfilePage.tsx`
- **Total de linhas:** 167
- **Finalidade:** Implementa uma tela funcional do módulo do Candidato (US01–US07, US15, US16), integrada em tempo real à API REST.
- **Dependências:** `react`, `../../components/AppShell`, `../../contexts/AuthContext`, `../../services/auth.service`, `../../services/api`, `../../components/Feedback`
- **Relação com outros arquivos:** Utiliza `AppShell`, `AuthContext` e serviços em `frontend/src/services/`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Acessível via React Router conforme mapeamento em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 8 | `CandidateProfilePage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 22 | `handleSubmit` | Sim (`async`) | `e: React.FormEvent` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useState } from 'react';
   2 | import { AppShell } from '../../components/AppShell';
   3 | import { useAuth } from '../../contexts/AuthContext';
   4 | import { authService } from '../../services/auth.service';
   5 | import { ApiError } from '../../services/api';
   6 | import { ErrorBanner, SuccessBanner } from '../../components/Feedback';
   7 | 
   8 | export function CandidateProfilePage() {
   9 |   const { user, refreshUser } = useAuth();
  10 | 
  11 |   const [nome, setNome] = useState(user?.nome || '');
  12 |   const [telefone, setTelefone] = useState(user?.telefone || '');
  13 |   const [municipio, setMunicipio] = useState(user?.municipio || '');
  14 |   const [uf, setUf] = useState(user?.uf || 'PB');
  15 |   const [objetivo, setObjetivo] = useState<string>(user?.objetivo || 'PRIMEIRA_HABILITACAO');
  16 |   const [categoria, setCategoria] = useState<string>(user?.categoria || 'B');
  17 | 
  18 |   const [saving, setSaving] = useState(false);
  19 |   const [error, setError] = useState<string | null>(null);
  20 |   const [success, setSuccess] = useState<string | null>(null);
  21 | 
  22 |   async function handleSubmit(e: React.FormEvent) {
  23 |     e.preventDefault();
  24 |     setSaving(true);
  25 |     setError(null);
  26 |     setSuccess(null);
  27 |     try {
  28 |       await authService.updateMyProfile({
  29 |         nome,
  30 |         telefone,
  31 |         municipio,
  32 |         uf: uf.toUpperCase(),
  33 |         objetivo,
  34 |         categoria,
  35 |       });
  36 |       await refreshUser();
  37 |       setSuccess('Dados cadastrais atualizados com sucesso!');
  38 |     } catch (err) {
  39 |       setError(err instanceof ApiError ? err.message : 'Erro ao salvar perfil.');
  40 |     } finally {
  41 |       setSaving(false);
  42 |     }
  43 |   }
  44 | 
  45 |   return (
  46 |     <AppShell sectionTitle="Meu perfil">
  47 |       <div className="stack" style={{ maxWidth: 680 }}>
  48 |         <div>
  49 |           <h1>Meu perfil</h1>
  50 |           <p className="muted" style={{ marginTop: 4 }}>
  51 |             Mantenha seus dados de contato e objetivo de aprendizagem atualizados (US01).
  52 |           </p>
  53 |         </div>
  54 | 
  55 |         <ErrorBanner message={error} />
  56 |         <SuccessBanner message={success} />
  57 | 
  58 |         <form onSubmit={handleSubmit} className="panel stack">
  59 |           <div className="form-group">
  60 |             <label className="form-label" htmlFor="cp-email">
  61 |               E-mail (identificação da conta)
  62 |             </label>
  63 |             <input id="cp-email" type="email" value={user?.email || ''} disabled />
  64 |           </div>
  65 | 
  66 |           <div className="form-group">
  67 |             <label className="form-label" htmlFor="cp-nome">
  68 |               Nome completo
  69 |             </label>
  70 |             <input
  71 |               id="cp-nome"
  72 |               type="text"
  73 |               required
  74 |               minLength={3}
  75 |               value={nome}
  76 |               onChange={(e) => setNome(e.target.value)}
  77 |             />
  78 |           </div>
  79 | 
  80 |           <div className="grid g3">
  81 |             <div className="form-group">
  82 |               <label className="form-label" htmlFor="cp-tel">
  83 |                 Telefone
  84 |               </label>
  85 |               <input
  86 |                 id="cp-tel"
  87 |                 type="tel"
  88 |                 required
  89 |                 value={telefone}
  90 |                 onChange={(e) => setTelefone(e.target.value)}
  91 |               />
  92 |             </div>
  93 | 
  94 |             <div className="form-group">
  95 |               <label className="form-label" htmlFor="cp-mun">
  96 |                 Município
  97 |               </label>
  98 |               <input
  99 |                 id="cp-mun"
 100 |                 type="text"
 101 |                 required
 102 |                 value={municipio}
 103 |                 onChange={(e) => setMunicipio(e.target.value)}
 104 |               />
 105 |             </div>
 106 | 
 107 |             <div className="form-group">
 108 |               <label className="form-label" htmlFor="cp-uf">
 109 |                 UF
 110 |               </label>
 111 |               <input
 112 |                 id="cp-uf"
 113 |                 type="text"
 114 |                 required
 115 |                 maxLength={2}
 116 |                 value={uf}
 117 |                 onChange={(e) => setUf(e.target.value.toUpperCase())}
 118 |               />
 119 |             </div>
 120 |           </div>
 121 | 
 122 |           <div className="grid g2">
 123 |             <div className="form-group">
 124 |               <label className="form-label" htmlFor="cp-obj">
 125 |                 Objetivo da aprendizagem
 126 |               </label>
 127 |               <select
 128 |                 id="cp-obj"
 129 |                 value={objetivo}
 130 |                 onChange={(e) => setObjetivo(e.target.value)}
 131 |               >
 132 |                 <option value="PRIMEIRA_HABILITACAO">Primeira habilitação</option>
 133 |                 <option value="REFORCO_EXAME_PRATICO">Reforço para exame prático</option>
 134 |                 <option value="APRIMORAMENTO_RETOMADA">Aprimoramento ou retomada da direção</option>
 135 |               </select>
 136 |             </div>
 137 | 
 138 |             <div className="form-group">
 139 |               <label className="form-label" htmlFor="cp-cat">
 140 |                 Categoria pretendida
 141 |               </label>
 142 |               <select
 143 |                 id="cp-cat"
 144 |                 value={categoria}
 145 |                 onChange={(e) => setCategoria(e.target.value)}
 146 |               >
 147 |                 <option value="B">B</option>
 148 |                 <option value="A">A</option>
 149 |                 <option value="AB">AB</option>
 150 |                 <option value="C">C</option>
 151 |                 <option value="D">D</option>
 152 |                 <option value="E">E</option>
 153 |               </select>
 154 |             </div>
 155 |           </div>
 156 | 
 157 |           <div>
 158 |             <button type="submit" className="btn" disabled={saving}>
 159 |               {saving ? 'Salvando...' : 'Salvar alterações'}
 160 |             </button>
 161 |           </div>
 162 |         </form>
 163 |       </div>
 164 |     </AppShell>
 165 |   );
 166 | }
 167 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../contexts/AuthContext` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../services/auth.service` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../services/api` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 7:** Linha em branco para separação visual entre blocos.
- **Linha 8:** Declara função ou componente funcional React reutilizável.
- **Linha 9:** Consome o contexto global `AuthContext` para acessar o usuário autenticado e funções de sessão.
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 12:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 13:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 14:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 15:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 16:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 17:** Linha em branco para separação visual entre blocos.
- **Linha 18:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 19:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 20:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 21:** Linha em branco para separação visual entre blocos.
- **Linha 22:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSaving(true);`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 27:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 28:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome,`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone,`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio,`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: uf.toUpperCase(),`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`objetivo,`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`categoria,`).
- **Linha 35:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 36:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess('Dados cadastrais atualizados com sucesso!');`).
- **Linha 38:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao salvar perfil.');`).
- **Linha 40:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSaving(false);`).
- **Linha 42:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 43:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 44:** Linha em branco para separação visual entre blocos.
- **Linha 45:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 46:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Meu perfil">`).
- **Linha 47:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack" style={{ maxWidth: 680 }}>`).
- **Linha 48:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 49:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Meu perfil</h1>`).
- **Linha 50:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Mantenha seus dados de contato e objetivo de aprendizagem atualizados (US01).`).
- **Linha 52:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 53:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 54:** Linha em branco para separação visual entre blocos.
- **Linha 55:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 56:** Elemento JSX estruturando a interface semântica e acessível do componente (`<SuccessBanner message={success} />`).
- **Linha 57:** Linha em branco para separação visual entre blocos.
- **Linha 58:** Elemento JSX estruturando a interface semântica e acessível do componente (`<form onSubmit={handleSubmit} className="panel stack">`).
- **Linha 59:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 60:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="cp-email">`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`E-mail (identificação da conta)`).
- **Linha 62:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 63:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input id="cp-email" type="email" value={user?.email || ''} disabled />`).
- **Linha 64:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 65:** Linha em branco para separação visual entre blocos.
- **Linha 66:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 67:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="cp-nome">`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Nome completo`).
- **Linha 69:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 70:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="cp-nome"`).
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`minLength={3}`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={nome}`).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setNome(e.target.value)}`).
- **Linha 77:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 78:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 79:** Linha em branco para separação visual entre blocos.
- **Linha 80:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g3">`).
- **Linha 81:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 82:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="cp-tel">`).
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Telefone`).
- **Linha 84:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 85:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 86:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="cp-tel"`).
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="tel"`).
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={telefone}`).
- **Linha 90:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setTelefone(e.target.value)}`).
- **Linha 91:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 92:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 93:** Linha em branco para separação visual entre blocos.
- **Linha 94:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 95:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="cp-mun">`).
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Município`).
- **Linha 97:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 98:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="cp-mun"`).
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={municipio}`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setMunicipio(e.target.value)}`).
- **Linha 104:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 105:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 106:** Linha em branco para separação visual entre blocos.
- **Linha 107:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 108:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="cp-uf">`).
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`UF`).
- **Linha 110:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 111:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 112:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="cp-uf"`).
- **Linha 113:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 114:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`maxLength={2}`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={uf}`).
- **Linha 117:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setUf(e.target.value.toUpperCase())}`).
- **Linha 118:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 119:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 120:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 121:** Linha em branco para separação visual entre blocos.
- **Linha 122:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 123:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 124:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="cp-obj">`).
- **Linha 125:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Objetivo da aprendizagem`).
- **Linha 126:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 127:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 128:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="cp-obj"`).
- **Linha 129:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={objetivo}`).
- **Linha 130:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setObjetivo(e.target.value)}`).
- **Linha 131:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 132:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="PRIMEIRA_HABILITACAO">Primeira habilitação</option>`).
- **Linha 133:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="REFORCO_EXAME_PRATICO">Reforço para exame prático</option>`).
- **Linha 134:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="APRIMORAMENTO_RETOMADA">Aprimoramento ou retomada da direção`).
- **Linha 135:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 136:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 137:** Linha em branco para separação visual entre blocos.
- **Linha 138:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 139:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="cp-cat">`).
- **Linha 140:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Categoria pretendida`).
- **Linha 141:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 142:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 143:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="cp-cat"`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={categoria}`).
- **Linha 145:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setCategoria(e.target.value)}`).
- **Linha 146:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 147:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="B">B</option>`).
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="A">A</option>`).
- **Linha 149:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="AB">AB</option>`).
- **Linha 150:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="C">C</option>`).
- **Linha 151:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="D">D</option>`).
- **Linha 152:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="E">E</option>`).
- **Linha 153:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 154:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 155:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 156:** Linha em branco para separação visual entre blocos.
- **Linha 157:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 158:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="submit" className="btn" disabled={saving}>`).
- **Linha 159:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{saving ? 'Salvando...' : 'Salvar alterações'}`).
- **Linha 160:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 161:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 162:** Elemento JSX estruturando a interface semântica e acessível do componente (`</form>`).
- **Linha 163:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 164:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 165:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 166:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 167:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/candidato/CandidateProgressPage.tsx`

- **Caminho completo:** `frontend/src/pages/candidato/CandidateProgressPage.tsx`
- **Total de linhas:** 182
- **Finalidade:** Implementa uma tela funcional do módulo do Candidato (US01–US07, US15, US16), integrada em tempo real à API REST.
- **Dependências:** `react`, `react-router-dom`, `../../components/AppShell`, `../../services/booking.service`, `../../types`, `../../utils/format`, `../../components/StatusBadge`, `../../components/Feedback`
- **Relação com outros arquivos:** Utiliza `AppShell`, `AuthContext` e serviços em `frontend/src/services/`.
- **Regras de negócio relacionadas:** RN05 (somente instrutor titular conclui aula) e RN07 (relatório interno não substitui registro oficial de trânsito).
- **Exemplo prático de utilização:** Acessível via React Router conforme mapeamento em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 10 | `CandidateProgressPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 18 | `load` | Sim (`async`) | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useEffect, useState } from 'react';
   2 | import { Link } from 'react-router-dom';
   3 | import { AppShell } from '../../components/AppShell';
   4 | import { bookingService } from '../../services/booking.service';
   5 | import { Booking, LessonLog } from '../../types';
   6 | import { formatDateTime, getInitials, LABELS_SERVICO } from '../../utils/format';
   7 | import { StatusBadge } from '../../components/StatusBadge';
   8 | import { EmptyState, ErrorBanner, LoadingState } from '../../components/Feedback';
   9 | 
  10 | export function CandidateProgressPage() {
  11 |   const [logs, setLogs] = useState<LessonLog[]>([]);
  12 |   const [bookings, setBookings] = useState<Booking[]>([]);
  13 |   const [selectedId, setSelectedId] = useState<number | null>(null);
  14 |   const [loading, setLoading] = useState(true);
  15 |   const [error, setError] = useState<string | null>(null);
  16 | 
  17 |   useEffect(() => {
  18 |     async function load() {
  19 |       setLoading(true);
  20 |       try {
  21 |         const [logsRes, bookRes] = await Promise.all([
  22 |           bookingService.listLessonLogs(),
  23 |           bookingService.list(),
  24 |         ]);
  25 |         setLogs(logsRes.registros);
  26 |         setBookings(bookRes.agendamentos);
  27 |         if (logsRes.registros.length > 0) {
  28 |           setSelectedId(logsRes.registros[0].id);
  29 |         }
  30 |       } catch {
  31 |         setError('Erro ao carregar histórico de progresso.');
  32 |       } finally {
  33 |         setLoading(false);
  34 |       }
  35 |     }
  36 |     load();
  37 |   }, []);
  38 | 
  39 |   const totalMinutes = logs.reduce((acc, l) => acc + Number(l.duracao_minutos || 0), 0);
  40 |   const nextConfirmed = bookings.find((b) => b.status === 'CONFIRMADO');
  41 |   const selected = logs.find((l) => l.id === selectedId) || logs[0] || null;
  42 | 
  43 |   return (
  44 |     <AppShell sectionTitle="Meu progresso">
  45 |       <div className="stack">
  46 |         <div className="row between">
  47 |           <div>
  48 |             <h1>Meu progresso</h1>
  49 |             <p className="muted" style={{ marginTop: 4 }}>
  50 |               Acompanhe aulas concluídas, exercícios praticados e pontos de melhoria.
  51 |             </p>
  52 |           </div>
  53 |           <Link to="/candidato/buscar" className="btn">
  54 |             Buscar instrutores
  55 |           </Link>
  56 |         </div>
  57 | 
  58 |         <ErrorBanner message={error} />
  59 | 
  60 |         {loading ? (
  61 |           <LoadingState message="Carregando relatórios de aula..." />
  62 |         ) : (
  63 |           <>
  64 |             <div className="grid g3">
  65 |               <div className="panel">
  66 |                 <div className="muted">Aulas concluídas</div>
  67 |                 <div className="metric">{logs.length}</div>
  68 |                 <small>Relatórios internos registrados</small>
  69 |               </div>
  70 |               <div className="panel">
  71 |                 <div className="muted">Tempo de prática</div>
  72 |                 <div className="metric">{(totalMinutes / 60).toFixed(1)}h</div>
  73 |                 <small>{totalMinutes} minutos acumulados</small>
  74 |               </div>
  75 |               <div className="panel">
  76 |                 <div className="muted">Próxima aula</div>
  77 |                 <div className="metric" style={{ fontSize: '1.25rem' }}>
  78 |                   {nextConfirmed ? formatDateTime(nextConfirmed.data_hora) : 'Sem aula marcada'}
  79 |                 </div>
  80 |                 <small>{nextConfirmed ? nextConfirmed.instrutor_nome : 'Agende sua próxima prática'}</small>
  81 |               </div>
  82 |             </div>
  83 | 
  84 |             {logs.length === 0 ? (
  85 |               <EmptyState
  86 |                 title="Nenhum relatório de aula concluída ainda"
  87 |                 description="Quando seu instrutor concluir uma aula prática, o relatório aparecerá aqui."
  88 |               />
  89 |             ) : (
  90 |               <div className="grid g-asym">
  91 |                 <div className="panel stack-sm">
  92 |                   <h2>Histórico de aulas</h2>
  93 |                   <small>Selecione uma aula para consultar o relatório completo.</small>
  94 |                   <div className="line" />
  95 |                   {logs.map((log) => (
  96 |                     <button
  97 |                       key={log.id}
  98 |                       type="button"
  99 |                       className="panel-compact row between"
 100 |                       onClick={() => setSelectedId(log.id)}
 101 |                       style={{
 102 |                         cursor: 'pointer',
 103 |                         textAlign: 'left',
 104 |                         color: 'inherit',
 105 |                         borderColor: selected?.id === log.id ? 'var(--accent)' : undefined,
 106 |                         background: selected?.id === log.id ? '#242219' : undefined,
 107 |                       }}
 108 |                     >
 109 |                       <div className="row">
 110 |                         <span className="avatar">{getInitials(log.instrutor_nome)}</span>
 111 |                         <div>
 112 |                           <strong>{LABELS_SERVICO[log.tipo_servico] || log.tipo_servico}</strong>
 113 |                           <br />
 114 |                           <small>
 115 |                             {log.instrutor_nome} • {log.duracao_minutos} min •{' '}
 116 |                             {formatDateTime(log.hora_inicio_real)}
 117 |                           </small>
 118 |                         </div>
 119 |                       </div>
 120 |                       <StatusBadge status={log.agendamento_status} />
 121 |                     </button>
 122 |                   ))}
 123 |                 </div>
 124 | 
 125 |                 {selected && (
 126 |                   <div className="panel stack">
 127 |                     <div className="eyebrow yellow">Relatório interno • Aula #{selected.agendamento_id}</div>
 128 |                     <h2>{LABELS_SERVICO[selected.tipo_servico] || selected.tipo_servico}</h2>
 129 |                     <small>
 130 |                       Instrutor {selected.instrutor_nome} • Início real:{' '}
 131 |                       {formatDateTime(selected.hora_inicio_real)} • Fim real:{' '}
 132 |                       {formatDateTime(selected.hora_fim_real)}
 133 |                     </small>
 134 |                     <div className="line" />
 135 |                     <div>
 136 |                       <h3>Exercícios realizados</h3>
 137 |                       <p className="muted" style={{ marginTop: 6 }}>
 138 |                         {selected.exercicios || 'Não informado.'}
 139 |                       </p>
 140 |                     </div>
 141 |                     <div>
 142 |                       <h3>Pontos de melhoria</h3>
 143 |                       <p className="muted" style={{ marginTop: 6 }}>
 144 |                         {selected.pontos_melhoria || 'Não informado.'}
 145 |                       </p>
 146 |                     </div>
 147 |                     {selected.observacoes && (
 148 |                       <div>
 149 |                         <h3>Observações</h3>
 150 |                         <p className="muted" style={{ marginTop: 6 }}>
 151 |                           {selected.observacoes}
 152 |                         </p>
 153 |                       </div>
 154 |                     )}
 155 |                     <div className="note">
 156 |                       RN07: Este relatório possui finalidade pedagógica interna na plataforma
 157 |                       AutoConecta e não substitui registros oficiais exigidos pelos órgãos de
 158 |                       trânsito.
 159 |                     </div>
 160 |                     {!selected.avaliacao_id && selected.agendamento_status === 'CONCLUIDO' ? (
 161 |                       <Link
 162 |                         to={`/candidato/avaliacoes?agendamento=${selected.agendamento_id}`}
 163 |                         className="btn"
 164 |                       >
 165 |                         Avaliar instrutor
 166 |                       </Link>
 167 |                     ) : selected.avaliacao_nota ? (
 168 |                       <span className="chip ok" style={{ width: 'fit-content' }}>
 169 |                         Aula avaliada: {selected.avaliacao_nota},0 / 5
 170 |                       </span>
 171 |                     ) : null}
 172 |                   </div>
 173 |                 )}
 174 |               </div>
 175 |             )}
 176 |           </>
 177 |         )}
 178 |       </div>
 179 |     </AppShell>
 180 |   );
 181 | }
 182 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `react-router-dom` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../services/booking.service` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../components/StatusBadge` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 9:** Linha em branco para separação visual entre blocos.
- **Linha 10:** Declara função ou componente funcional React reutilizável.
- **Linha 11:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 12:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 13:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 14:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 15:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 16:** Linha em branco para separação visual entre blocos.
- **Linha 17:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 18:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 20:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 21:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingService.listLessonLogs(),`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingService.list(),`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`]);`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLogs(logsRes.registros);`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBookings(bookRes.agendamentos);`).
- **Linha 27:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSelectedId(logsRes.registros[0].id);`).
- **Linha 29:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 30:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao carregar histórico de progresso.');`).
- **Linha 32:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 34:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 35:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`load();`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, []);`).
- **Linha 38:** Linha em branco para separação visual entre blocos.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const totalMinutes = logs.reduce((acc, l) => acc + Number(l.duracao_minutos || 0`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const nextConfirmed = bookings.find((b) => b.status === 'CONFIRMADO');`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const selected = logs.find((l) => l.id === selectedId) || logs[0] || null;`).
- **Linha 42:** Linha em branco para separação visual entre blocos.
- **Linha 43:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 44:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Meu progresso">`).
- **Linha 45:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 46:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 47:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 48:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Meu progresso</h1>`).
- **Linha 49:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Acompanhe aulas concluídas, exercícios praticados e pontos de melhoria.`).
- **Linha 51:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 52:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 53:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/candidato/buscar" className="btn">`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Buscar instrutores`).
- **Linha 55:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 56:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 57:** Linha em branco para separação visual entre blocos.
- **Linha 58:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 59:** Linha em branco para separação visual entre blocos.
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 61:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando relatórios de aula..." />`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 63:** Elemento JSX estruturando a interface semântica e acessível do componente (`<>`).
- **Linha 64:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g3">`).
- **Linha 65:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 66:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="muted">Aulas concluídas</div>`).
- **Linha 67:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="metric">{logs.length}</div>`).
- **Linha 68:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Relatórios internos registrados</small>`).
- **Linha 69:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 70:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 71:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="muted">Tempo de prática</div>`).
- **Linha 72:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="metric">{(totalMinutes / 60).toFixed(1)}h</div>`).
- **Linha 73:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>{totalMinutes} minutos acumulados</small>`).
- **Linha 74:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 75:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 76:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="muted">Próxima aula</div>`).
- **Linha 77:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="metric" style={{ fontSize: '1.25rem' }}>`).
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{nextConfirmed ? formatDateTime(nextConfirmed.data_hora) : 'Sem aula marcada'}`).
- **Linha 79:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 80:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>{nextConfirmed ? nextConfirmed.instrutor_nome : 'Agende sua próxima `).
- **Linha 81:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 82:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 83:** Linha em branco para separação visual entre blocos.
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{logs.length === 0 ? (`).
- **Linha 85:** Elemento JSX estruturando a interface semântica e acessível do componente (`<EmptyState`).
- **Linha 86:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title="Nenhum relatório de aula concluída ainda"`).
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`description="Quando seu instrutor concluir uma aula prática, o relatório aparece`).
- **Linha 88:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 90:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g-asym">`).
- **Linha 91:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack-sm">`).
- **Linha 92:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Histórico de aulas</h2>`).
- **Linha 93:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Selecione uma aula para consultar o relatório completo.</small>`).
- **Linha 94:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="line" />`).
- **Linha 95:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{logs.map((log) => (`).
- **Linha 96:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`key={log.id}`).
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="panel-compact row between"`).
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => setSelectedId(log.id)}`).
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`style={{`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cursor: 'pointer',`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`textAlign: 'left',`).
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`color: 'inherit',`).
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`borderColor: selected?.id === log.id ? 'var(--accent)' : undefined,`).
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`background: selected?.id === log.id ? '#242219' : undefined,`).
- **Linha 107:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}}`).
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 109:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 110:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="avatar">{getInitials(log.instrutor_nome)}</span>`).
- **Linha 111:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 112:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{LABELS_SERVICO[log.tipo_servico] || log.tipo_servico}</strong>`).
- **Linha 113:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 114:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{log.instrutor_nome} • {log.duracao_minutos} min •{' '}`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{formatDateTime(log.hora_inicio_real)}`).
- **Linha 117:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 118:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 119:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 120:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge status={log.agendamento_status} />`).
- **Linha 121:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 123:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 124:** Linha em branco para separação visual entre blocos.
- **Linha 125:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{selected && (`).
- **Linha 126:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack">`).
- **Linha 127:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="eyebrow yellow">Relatório interno • Aula #{selected.agendam`).
- **Linha 128:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>{LABELS_SERVICO[selected.tipo_servico] || selected.tipo_servico}</h2>`).
- **Linha 129:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 130:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Instrutor {selected.instrutor_nome} • Início real:{' '}`).
- **Linha 131:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{formatDateTime(selected.hora_inicio_real)} • Fim real:{' '}`).
- **Linha 132:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{formatDateTime(selected.hora_fim_real)}`).
- **Linha 133:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 134:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="line" />`).
- **Linha 135:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 136:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h3>Exercícios realizados</h3>`).
- **Linha 137:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 6 }}>`).
- **Linha 138:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{selected.exercicios || 'Não informado.'}`).
- **Linha 139:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 140:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 141:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 142:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h3>Pontos de melhoria</h3>`).
- **Linha 143:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 6 }}>`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{selected.pontos_melhoria || 'Não informado.'}`).
- **Linha 145:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 146:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 147:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{selected.observacoes && (`).
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 149:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h3>Observações</h3>`).
- **Linha 150:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 6 }}>`).
- **Linha 151:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{selected.observacoes}`).
- **Linha 152:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 153:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 154:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 155:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="note">`).
- **Linha 156:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`RN07: Este relatório possui finalidade pedagógica interna na plataforma`).
- **Linha 157:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`AutoConecta e não substitui registros oficiais exigidos pelos órgãos de`).
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`trânsito.`).
- **Linha 159:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 160:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{!selected.avaliacao_id && selected.agendamento_status === 'CONCLUIDO' ? (`).
- **Linha 161:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link`).
- **Linha 162:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`to={`/candidato/avaliacoes?agendamento=${selected.agendamento_id}`}`).
- **Linha 163:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn"`).
- **Linha 164:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 165:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Avaliar instrutor`).
- **Linha 166:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 167:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : selected.avaliacao_nota ? (`).
- **Linha 168:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip ok" style={{ width: 'fit-content' }}>`).
- **Linha 169:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Aula avaliada: {selected.avaliacao_nota},0 / 5`).
- **Linha 170:** Elemento JSX estruturando a interface semântica e acessível do componente (`</span>`).
- **Linha 171:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : null}`).
- **Linha 172:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 173:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 174:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 175:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 176:** Elemento JSX estruturando a interface semântica e acessível do componente (`</>`).
- **Linha 177:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 178:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 179:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 180:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 181:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 182:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/candidato/CandidateReviewsPage.tsx`

- **Caminho completo:** `frontend/src/pages/candidato/CandidateReviewsPage.tsx`
- **Total de linhas:** 185
- **Finalidade:** Implementa uma tela funcional do módulo do Candidato (US01–US07, US15, US16), integrada em tempo real à API REST.
- **Dependências:** `react`, `react-router-dom`, `../../components/AppShell`, `../../services/booking.service`, `../../types`, `../../services/api`, `../../utils/format`, `../../components/Feedback`, `../../components/Icons`
- **Relação com outros arquivos:** Utiliza `AppShell`, `AuthContext` e serviços em `frontend/src/services/`.
- **Regras de negócio relacionadas:** RN06 (avaliação apenas após aula concluída, 1 por agendamento, recálculo de média).
- **Exemplo prático de utilização:** Acessível via React Router conforme mapeamento em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 13 | `CandidateReviewsPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 55 | `handleSubmit` | Sim (`async`) | `e: React.FormEvent` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useCallback, useEffect, useState } from 'react';
   2 | import { useSearchParams } from 'react-router-dom';
   3 | import { AppShell } from '../../components/AppShell';
   4 | import { bookingService } from '../../services/booking.service';
   5 | import { Booking, Review } from '../../types';
   6 | import { ApiError } from '../../services/api';
   7 | import { formatDateOnly, formatDateTime, LABELS_SERVICO } from '../../utils/format';
   8 | import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';
   9 | import { StarIcon } from '../../components/Icons';
  10 | 
  11 | const LABELS_NOTA = ['', 'Muito insatisfeito', 'Insatisfeito', 'Regular', 'Muito bom', 'Excelente'];
  12 | 
  13 | export function CandidateReviewsPage() {
  14 |   const [searchParams] = useSearchParams();
  15 |   const preselected = Number(searchParams.get('agendamento') || 0);
  16 | 
  17 |   const [eligibleBookings, setEligibleBookings] = useState<Booking[]>([]);
  18 |   const [myReviews, setMyReviews] = useState<Review[]>([]);
  19 |   const [selectedBookingId, setSelectedBookingId] = useState<number>(preselected);
  20 |   const [nota, setNota] = useState(5);
  21 |   const [comentario, setComentario] = useState('');
  22 | 
  23 |   const [loading, setLoading] = useState(true);
  24 |   const [submitting, setSubmitting] = useState(false);
  25 |   const [error, setError] = useState<string | null>(null);
  26 |   const [success, setSuccess] = useState<string | null>(null);
  27 | 
  28 |   const load = useCallback(async () => {
  29 |     setLoading(true);
  30 |     try {
  31 |       const [bookRes, revRes] = await Promise.all([
  32 |         bookingService.list('CONCLUIDO'),
  33 |         bookingService.listMyReviews(),
  34 |       ]);
  35 |       const pending = bookRes.agendamentos.filter((b) => !b.avaliacao_id);
  36 |       setEligibleBookings(pending);
  37 |       setMyReviews(revRes.avaliacoes);
  38 |       if (preselected && pending.some((b) => b.id === preselected)) {
  39 |         setSelectedBookingId(preselected);
  40 |       } else if (pending.length > 0 && !pending.some((b) => b.id === selectedBookingId)) {
  41 |         setSelectedBookingId(pending[0].id);
  42 |       }
  43 |       setError(null);
  44 |     } catch {
  45 |       setError('Erro ao carregar avaliações.');
  46 |     } finally {
  47 |       setLoading(false);
  48 |     }
  49 |   }, [preselected, selectedBookingId]);
  50 | 
  51 |   useEffect(() => {
  52 |     load();
  53 |   }, [load]);
  54 | 
  55 |   async function handleSubmit(e: React.FormEvent) {
  56 |     e.preventDefault();
  57 |     if (!selectedBookingId) return;
  58 |     setSubmitting(true);
  59 |     setError(null);
  60 |     setSuccess(null);
  61 |     try {
  62 |       await bookingService.createReview(selectedBookingId, nota, comentario.trim());
  63 |       setSuccess('Avaliação enviada com sucesso! A média do instrutor foi recalculada.');
  64 |       setComentario('');
  65 |       setNota(5);
  66 |       await load();
  67 |     } catch (err) {
  68 |       setError(err instanceof ApiError ? err.message : 'Erro ao enviar avaliação.');
  69 |     } finally {
  70 |       setSubmitting(false);
  71 |     }
  72 |   }
  73 | 
  74 |   return (
  75 |     <AppShell sectionTitle="Avaliações">
  76 |       <div className="stack">
  77 |         <div>
  78 |           <h1>Avaliações</h1>
  79 |           <p className="muted" style={{ marginTop: 4 }}>
  80 |             RN06: Avalie seus instrutores após a conclusão efetiva de cada aula prática (uma
  81 |             avaliação por aula).
  82 |           </p>
  83 |         </div>
  84 | 
  85 |         <ErrorBanner message={error} />
  86 |         <SuccessBanner message={success} />
  87 | 
  88 |         {loading ? (
  89 |           <LoadingState message="Carregando avaliações..." />
  90 |         ) : (
  91 |           <div className="grid g2">
  92 |             <div className="panel stack">
  93 |               <h2>Avaliar aula concluída</h2>
  94 |               {eligibleBookings.length === 0 ? (
  95 |                 <EmptyState
  96 |                   title="Nenhuma aula pendente de avaliação"
  97 |                   description="Todas as suas aulas concluídas já foram avaliadas. Assim que uma nova aula for concluída, ela aparecerá aqui."
  98 |                 />
  99 |               ) : (
 100 |                 <form onSubmit={handleSubmit} className="stack">
 101 |                   <div className="form-group">
 102 |                     <label className="form-label" htmlFor="rev-booking">
 103 |                       Aula concluída
 104 |                     </label>
 105 |                     <select
 106 |                       id="rev-booking"
 107 |                       value={selectedBookingId || ''}
 108 |                       onChange={(e) => setSelectedBookingId(Number(e.target.value))}
 109 |                       required
 110 |                     >
 111 |                       {eligibleBookings.map((b) => (
 112 |                         <option key={b.id} value={b.id}>
 113 |                           Aula #{b.id} — {b.instrutor_nome} ({formatDateTime(b.data_hora)})
 114 |                         </option>
 115 |                       ))}
 116 |                     </select>
 117 |                   </div>
 118 | 
 119 |                   <div className="stack-sm">
 120 |                     <span className="form-label">Como foi sua experiência?</span>
 121 |                     <div className="row" role="radiogroup" aria-label="Nota de 1 a 5 estrelas">
 122 |                       {[1, 2, 3, 4, 5].map((star) => (
 123 |                         <button
 124 |                           key={star}
 125 |                           type="button"
 126 |                           className={`btn btn-sm ${star <= nota ? '' : 'btn-outline'}`}
 127 |                           aria-label={`${star} estrela${star > 1 ? 's' : ''}`}
 128 |                           onClick={() => setNota(star)}
 129 |                         >
 130 |                           <StarIcon filled={star <= nota} /> {star}
 131 |                         </button>
 132 |                       ))}
 133 |                     </div>
 134 |                     <small className="yellow">
 135 |                       Nota selecionada: <strong>{nota} de 5</strong> — {LABELS_NOTA[nota]}
 136 |                     </small>
 137 |                   </div>
 138 | 
 139 |                   <div className="form-group">
 140 |                     <label className="form-label" htmlFor="rev-comment">
 141 |                       Comentário (opcional)
 142 |                     </label>
 143 |                     <textarea
 144 |                       id="rev-comment"
 145 |                       placeholder="Conte como foi a didática, pontualidade e clareza das orientações..."
 146 |                       value={comentario}
 147 |                       onChange={(e) => setComentario(e.target.value)}
 148 |                     />
 149 |                   </div>
 150 | 
 151 |                   <button type="submit" className="btn" disabled={submitting}>
 152 |                     {submitting ? 'Enviando...' : 'Enviar avaliação'}
 153 |                   </button>
 154 |                 </form>
 155 |               )}
 156 |             </div>
 157 | 
 158 |             <div className="panel stack">
 159 |               <h2>Minhas avaliações enviadas ({myReviews.length})</h2>
 160 |               {myReviews.length === 0 ? (
 161 |                 <p className="muted">Você ainda não enviou avaliações.</p>
 162 |               ) : (
 163 |                 myReviews.map((r) => (
 164 |                   <div key={r.id} className="panel-compact stack-sm">
 165 |                     <div className="row between">
 166 |                       <strong>{r.instrutor_nome}</strong>
 167 |                       <span className="chip">{r.nota},0 / 5</span>
 168 |                     </div>
 169 |                     <small>
 170 |                       Aula #{r.agendamento_id} •{' '}
 171 |                       {r.tipo_servico ? LABELS_SERVICO[r.tipo_servico] || r.tipo_servico : ''} •{' '}
 172 |                       {formatDateOnly(r.criado_em)}
 173 |                     </small>
 174 |                     <p className="muted">{r.comentario || 'Sem comentário.'}</p>
 175 |                   </div>
 176 |                 ))
 177 |               )}
 178 |             </div>
 179 |           </div>
 180 |         )}
 181 |       </div>
 182 |     </AppShell>
 183 |   );
 184 | }
 185 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `react-router-dom` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../services/booking.service` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../services/api` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 9:** Importa módulos, tipos ou utilitários de `../../components/Icons` para uso neste arquivo.
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const LABELS_NOTA = ['', 'Muito insatisfeito', 'Insatisfeito', 'Regular', 'Muito`).
- **Linha 12:** Linha em branco para separação visual entre blocos.
- **Linha 13:** Declara função ou componente funcional React reutilizável.
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const [searchParams] = useSearchParams();`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const preselected = Number(searchParams.get('agendamento') || 0);`).
- **Linha 16:** Linha em branco para separação visual entre blocos.
- **Linha 17:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 18:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 19:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 20:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 21:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 22:** Linha em branco para separação visual entre blocos.
- **Linha 23:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 24:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 25:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 26:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 27:** Linha em branco para separação visual entre blocos.
- **Linha 28:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 30:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 31:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingService.list('CONCLUIDO'),`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingService.listMyReviews(),`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`]);`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const pending = bookRes.agendamentos.filter((b) => !b.avaliacao_id);`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setEligibleBookings(pending);`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setMyReviews(revRes.avaliacoes);`).
- **Linha 38:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSelectedBookingId(preselected);`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else if (pending.length > 0 && !pending.some((b) => b.id === selectedBookingId`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSelectedBookingId(pending[0].id);`).
- **Linha 42:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 44:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao carregar avaliações.');`).
- **Linha 46:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 48:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [preselected, selectedBookingId]);`).
- **Linha 50:** Linha em branco para separação visual entre blocos.
- **Linha 51:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`load();`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [load]);`).
- **Linha 54:** Linha em branco para separação visual entre blocos.
- **Linha 55:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 57:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSubmitting(true);`).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 61:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 62:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess('Avaliação enviada com sucesso! A média do instrutor foi recalculada.`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setComentario('');`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setNota(5);`).
- **Linha 66:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 67:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao enviar avaliação.');`).
- **Linha 69:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSubmitting(false);`).
- **Linha 71:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 72:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 73:** Linha em branco para separação visual entre blocos.
- **Linha 74:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 75:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Avaliações">`).
- **Linha 76:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 77:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 78:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Avaliações</h1>`).
- **Linha 79:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`RN06: Avalie seus instrutores após a conclusão efetiva de cada aula prática (uma`).
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`avaliação por aula).`).
- **Linha 82:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 83:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 84:** Linha em branco para separação visual entre blocos.
- **Linha 85:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 86:** Elemento JSX estruturando a interface semântica e acessível do componente (`<SuccessBanner message={success} />`).
- **Linha 87:** Linha em branco para separação visual entre blocos.
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 89:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando avaliações..." />`).
- **Linha 90:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 91:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 92:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack">`).
- **Linha 93:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Avaliar aula concluída</h2>`).
- **Linha 94:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{eligibleBookings.length === 0 ? (`).
- **Linha 95:** Elemento JSX estruturando a interface semântica e acessível do componente (`<EmptyState`).
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title="Nenhuma aula pendente de avaliação"`).
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`description="Todas as suas aulas concluídas já foram avaliadas. Assim que uma no`).
- **Linha 98:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 100:** Elemento JSX estruturando a interface semântica e acessível do componente (`<form onSubmit={handleSubmit} className="stack">`).
- **Linha 101:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 102:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="rev-booking">`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Aula concluída`).
- **Linha 104:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 105:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="rev-booking"`).
- **Linha 107:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={selectedBookingId || ''}`).
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setSelectedBookingId(Number(e.target.value))}`).
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 110:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 111:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{eligibleBookings.map((b) => (`).
- **Linha 112:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option key={b.id} value={b.id}>`).
- **Linha 113:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Aula #{b.id} — {b.instrutor_nome} ({formatDateTime(b.data_hora)})`).
- **Linha 114:** Elemento JSX estruturando a interface semântica e acessível do componente (`</option>`).
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 116:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 117:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 118:** Linha em branco para separação visual entre blocos.
- **Linha 119:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack-sm">`).
- **Linha 120:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="form-label">Como foi sua experiência?</span>`).
- **Linha 121:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" role="radiogroup" aria-label="Nota de 1 a 5 estrelas">`).
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{[1, 2, 3, 4, 5].map((star) => (`).
- **Linha 123:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 124:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`key={star}`).
- **Linha 125:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 126:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className={`btn btn-sm ${star <= nota ? '' : 'btn-outline'}`}`).
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aria-label={`${star} estrela${star > 1 ? 's' : ''}`}`).
- **Linha 128:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => setNota(star)}`).
- **Linha 129:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 130:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StarIcon filled={star <= nota} /> {star}`).
- **Linha 131:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 132:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 133:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 134:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small className="yellow">`).
- **Linha 135:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Nota selecionada: <strong>{nota} de 5</strong> — {LABELS_NOTA[nota]}`).
- **Linha 136:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 137:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 138:** Linha em branco para separação visual entre blocos.
- **Linha 139:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 140:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="rev-comment">`).
- **Linha 141:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Comentário (opcional)`).
- **Linha 142:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 143:** Elemento JSX estruturando a interface semântica e acessível do componente (`<textarea`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="rev-comment"`).
- **Linha 145:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Conte como foi a didática, pontualidade e clareza das orientações..`).
- **Linha 146:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={comentario}`).
- **Linha 147:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setComentario(e.target.value)}`).
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 149:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 150:** Linha em branco para separação visual entre blocos.
- **Linha 151:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="submit" className="btn" disabled={submitting}>`).
- **Linha 152:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{submitting ? 'Enviando...' : 'Enviar avaliação'}`).
- **Linha 153:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 154:** Elemento JSX estruturando a interface semântica e acessível do componente (`</form>`).
- **Linha 155:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 156:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 157:** Linha em branco para separação visual entre blocos.
- **Linha 158:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack">`).
- **Linha 159:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Minhas avaliações enviadas ({myReviews.length})</h2>`).
- **Linha 160:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{myReviews.length === 0 ? (`).
- **Linha 161:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">Você ainda não enviou avaliações.</p>`).
- **Linha 162:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 163:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`myReviews.map((r) => (`).
- **Linha 164:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div key={r.id} className="panel-compact stack-sm">`).
- **Linha 165:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 166:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{r.instrutor_nome}</strong>`).
- **Linha 167:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip">{r.nota},0 / 5</span>`).
- **Linha 168:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 169:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 170:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Aula #{r.agendamento_id} •{' '}`).
- **Linha 171:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{r.tipo_servico ? LABELS_SERVICO[r.tipo_servico] || r.tipo_servico : ''} •{' '}`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{formatDateOnly(r.criado_em)}`).
- **Linha 173:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 174:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">{r.comentario || 'Sem comentário.'}</p>`).
- **Linha 175:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 176:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))`).
- **Linha 177:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 178:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 179:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 180:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 181:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 182:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 183:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 184:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 185:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/candidato/InstructorProfilePage.tsx`

- **Caminho completo:** `frontend/src/pages/candidato/InstructorProfilePage.tsx`
- **Total de linhas:** 166
- **Finalidade:** Implementa uma tela funcional do módulo do Candidato (US01–US07, US15, US16), integrada em tempo real à API REST.
- **Dependências:** `react`, `react-router-dom`, `../../components/AppShell`, `../../services/instructor.service`, `../../types`, `../../utils/format`, `../../components/Feedback`, `../../components/Icons`
- **Relação com outros arquivos:** Utiliza `AppShell`, `AuthContext` e serviços em `frontend/src/services/`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Acessível via React Router conforme mapeamento em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 10 | `InstructorProfilePage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 17 | `load` | Sim (`async`) | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useEffect, useState } from 'react';
   2 | import { Link, useParams } from 'react-router-dom';
   3 | import { AppShell } from '../../components/AppShell';
   4 | import { instructorService } from '../../services/instructor.service';
   5 | import { InstructorDetail } from '../../types';
   6 | import { DIAS_SEMANA, formatCurrency, formatDateOnly, getInitials } from '../../utils/format';
   7 | import { ErrorBanner, LoadingState } from '../../components/Feedback';
   8 | import { CarIcon, StarIcon } from '../../components/Icons';
   9 | 
  10 | export function InstructorProfilePage() {
  11 |   const { id } = useParams();
  12 |   const [instructor, setInstructor] = useState<InstructorDetail | null>(null);
  13 |   const [loading, setLoading] = useState(true);
  14 |   const [error, setError] = useState<string | null>(null);
  15 | 
  16 |   useEffect(() => {
  17 |     async function load() {
  18 |       setLoading(true);
  19 |       setError(null);
  20 |       try {
  21 |         const res = await instructorService.getPublicProfile(Number(id));
  22 |         setInstructor(res.instrutor);
  23 |       } catch {
  24 |         setError('Não foi possível carregar o perfil do instrutor.');
  25 |       } finally {
  26 |         setLoading(false);
  27 |       }
  28 |     }
  29 |     load();
  30 |   }, [id]);
  31 | 
  32 |   return (
  33 |     <AppShell sectionTitle="Perfil do instrutor">
  34 |       <div className="stack">
  35 |         <div className="row between">
  36 |           <Link to="/candidato/buscar" className="btn btn-outline btn-sm">
  37 |             ‹ Voltar à busca
  38 |           </Link>
  39 |           {instructor?.apto_receber_solicitacoes && (
  40 |             <Link to={`/candidato/agendar/${instructor.id}`} className="btn">
  41 |               Solicitar aula
  42 |             </Link>
  43 |           )}
  44 |         </div>
  45 | 
  46 |         <ErrorBanner message={error} />
  47 | 
  48 |         {loading ? (
  49 |           <LoadingState message="Carregando perfil profissional..." />
  50 |         ) : instructor ? (
  51 |           <>
  52 |             <div className="panel">
  53 |               <div className="row between" style={{ alignItems: 'flex-start' }}>
  54 |                 <div className="row">
  55 |                   <span className="avatar avatar-lg">{getInitials(instructor.nome)}</span>
  56 |                   <div>
  57 |                     <div className="row" style={{ gap: 8 }}>
  58 |                       <h1>{instructor.nome}</h1>
  59 |                       {instructor.apto_receber_solicitacoes ? (
  60 |                         <span className="chip ok">Instrutor verificado</span>
  61 |                       ) : (
  62 |                         <span className="chip red">Indisponível (RN01)</span>
  63 |                       )}
  64 |                     </div>
  65 |                     <p className="muted" style={{ marginTop: 4 }}>
  66 |                       {instructor.municipio} – {instructor.uf} • {instructor.regiao_atuacao}
  67 |                     </p>
  68 |                   </div>
  69 |                 </div>
  70 |                 <div style={{ textAlign: 'right' }}>
  71 |                   <small>Preço por hora</small>
  72 |                   <div className="metric number">{formatCurrency(instructor.preco_hora)}</div>
  73 |                   <div className="yellow row" style={{ justifyContent: 'flex-end', gap: 4 }}>
  74 |                     <StarIcon filled />{' '}
  75 |                     <strong>
  76 |                       {instructor.nota_media > 0 ? instructor.nota_media.toFixed(1) : 'Novo'}
  77 |                     </strong>
  78 |                     <small>({instructor.total_avaliacoes} avaliações)</small>
  79 |                   </div>
  80 |                 </div>
  81 |               </div>
  82 | 
  83 |               <div className="line" />
  84 |               <p className="muted">{instructor.bio || 'Sem descrição adicional informada.'}</p>
  85 |               <div className="row" style={{ marginTop: 12 }}>
  86 |                 <small>
  87 |                   Autorização demonstrativa válida até:{' '}
  88 |                   <strong>{formatDateOnly(instructor.autorizacao_validade)}</strong>
  89 |                 </small>
  90 |                 {Boolean(instructor.atende_sem_veiculo) && (
  91 |                   <span className="chip gray">Também atende no veículo do candidato</span>
  92 |                 )}
  93 |               </div>
  94 |             </div>
  95 | 
  96 |             <div className="grid g2">
  97 |               <div className="panel stack-sm">
  98 |                 <h2>Veículos disponíveis</h2>
  99 |                 {instructor.veiculos.length === 0 ? (
 100 |                   <p className="muted">
 101 |                     Este instrutor realiza atendimentos sem veículo próprio cadastrado.
 102 |                   </p>
 103 |                 ) : (
 104 |                   instructor.veiculos.map((v) => (
 105 |                     <div key={v.id} className="panel-compact row between">
 106 |                       <div className="row">
 107 |                         <CarIcon />
 108 |                         <div>
 109 |                           <strong>
 110 |                             {v.modelo} ({v.ano})
 111 |                           </strong>
 112 |                           <br />
 113 |                           <small>
 114 |                             Câmbio: {v.cambio === 'AUTOMATICO' ? 'Automático' : 'Manual'}
 115 |                           </small>
 116 |                         </div>
 117 |                       </div>
 118 |                       <span className="chip ok">Ativo</span>
 119 |                     </div>
 120 |                   ))
 121 |                 )}
 122 |               </div>
 123 | 
 124 |               <div className="panel stack-sm">
 125 |                 <h2>Disponibilidade semanal</h2>
 126 |                 {instructor.disponibilidades.length === 0 ? (
 127 |                   <p className="muted">Nenhuma disponibilidade cadastrada.</p>
 128 |                 ) : (
 129 |                   <div className="stack-sm">
 130 |                     {instructor.disponibilidades.map((d) => (
 131 |                       <div key={d.id} className="row between panel-compact">
 132 |                         <strong>{DIAS_SEMANA[d.dia_semana]}</strong>
 133 |                         <span className="number">
 134 |                           {d.hora_inicio} às {d.hora_fim}
 135 |                         </span>
 136 |                       </div>
 137 |                     ))}
 138 |                   </div>
 139 |                 )}
 140 |               </div>
 141 |             </div>
 142 | 
 143 |             <div className="panel stack-sm">
 144 |               <h2>Avaliações dos alunos ({instructor.avaliacoes.length})</h2>
 145 |               {instructor.avaliacoes.length === 0 ? (
 146 |                 <p className="muted">Este instrutor ainda não possui avaliações registradas.</p>
 147 |               ) : (
 148 |                 instructor.avaliacoes.map((av) => (
 149 |                   <div key={av.id} className="panel-compact stack-sm">
 150 |                     <div className="row between">
 151 |                       <strong>{av.candidato_nome}</strong>
 152 |                       <span className="chip">{av.nota},0 / 5</span>
 153 |                     </div>
 154 |                     <p className="muted">{av.comentario || 'Avaliação registrada sem comentário.'}</p>
 155 |                     <small>{formatDateOnly(av.criado_em)}</small>
 156 |                   </div>
 157 |                 ))
 158 |               )}
 159 |             </div>
 160 |           </>
 161 |         ) : null}
 162 |       </div>
 163 |     </AppShell>
 164 |   );
 165 | }
 166 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `react-router-dom` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../services/instructor.service` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `../../components/Icons` para uso neste arquivo.
- **Linha 9:** Linha em branco para separação visual entre blocos.
- **Linha 10:** Declara função ou componente funcional React reutilizável.
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const { id } = useParams();`).
- **Linha 12:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 13:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 14:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 15:** Linha em branco para separação visual entre blocos.
- **Linha 16:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 17:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 20:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 21:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setInstructor(res.instrutor);`).
- **Linha 23:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Não foi possível carregar o perfil do instrutor.');`).
- **Linha 25:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 27:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 28:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`load();`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [id]);`).
- **Linha 31:** Linha em branco para separação visual entre blocos.
- **Linha 32:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 33:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Perfil do instrutor">`).
- **Linha 34:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 35:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 36:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/candidato/buscar" className="btn btn-outline btn-sm">`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`‹ Voltar à busca`).
- **Linha 38:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{instructor?.apto_receber_solicitacoes && (`).
- **Linha 40:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to={`/candidato/agendar/${instructor.id}`} className="btn">`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Solicitar aula`).
- **Linha 42:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 44:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 45:** Linha em branco para separação visual entre blocos.
- **Linha 46:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 47:** Linha em branco para separação visual entre blocos.
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 49:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando perfil profissional..." />`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : instructor ? (`).
- **Linha 51:** Elemento JSX estruturando a interface semântica e acessível do componente (`<>`).
- **Linha 52:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 53:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between" style={{ alignItems: 'flex-start' }}>`).
- **Linha 54:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 55:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="avatar avatar-lg">{getInitials(instructor.nome)}</span>`).
- **Linha 56:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 57:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" style={{ gap: 8 }}>`).
- **Linha 58:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>{instructor.nome}</h1>`).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{instructor.apto_receber_solicitacoes ? (`).
- **Linha 60:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip ok">Instrutor verificado</span>`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 62:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip red">Indisponível (RN01)</span>`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 64:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 65:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{instructor.municipio} – {instructor.uf} • {instructor.regiao_atuacao}`).
- **Linha 67:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 68:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 69:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 70:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div style={{ textAlign: 'right' }}>`).
- **Linha 71:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Preço por hora</small>`).
- **Linha 72:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="metric number">{formatCurrency(instructor.preco_hora)}</div`).
- **Linha 73:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="yellow row" style={{ justifyContent: 'flex-end', gap: 4 }}>`).
- **Linha 74:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StarIcon filled />{' '}`).
- **Linha 75:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>`).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{instructor.nota_media > 0 ? instructor.nota_media.toFixed(1) : 'Novo'}`).
- **Linha 77:** Elemento JSX estruturando a interface semântica e acessível do componente (`</strong>`).
- **Linha 78:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>({instructor.total_avaliacoes} avaliações)</small>`).
- **Linha 79:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 80:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 81:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 82:** Linha em branco para separação visual entre blocos.
- **Linha 83:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="line" />`).
- **Linha 84:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">{instructor.bio || 'Sem descrição adicional informada.`).
- **Linha 85:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" style={{ marginTop: 12 }}>`).
- **Linha 86:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Autorização demonstrativa válida até:{' '}`).
- **Linha 88:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{formatDateOnly(instructor.autorizacao_validade)}</strong>`).
- **Linha 89:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 90:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{Boolean(instructor.atende_sem_veiculo) && (`).
- **Linha 91:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip gray">Também atende no veículo do candidato</span>`).
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 93:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 94:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 95:** Linha em branco para separação visual entre blocos.
- **Linha 96:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 97:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack-sm">`).
- **Linha 98:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Veículos disponíveis</h2>`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{instructor.veiculos.length === 0 ? (`).
- **Linha 100:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">`).
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Este instrutor realiza atendimentos sem veículo próprio cadastrado.`).
- **Linha 102:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instructor.veiculos.map((v) => (`).
- **Linha 105:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div key={v.id} className="panel-compact row between">`).
- **Linha 106:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 107:** Elemento JSX estruturando a interface semântica e acessível do componente (`<CarIcon />`).
- **Linha 108:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 109:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>`).
- **Linha 110:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{v.modelo} ({v.ano})`).
- **Linha 111:** Elemento JSX estruturando a interface semântica e acessível do componente (`</strong>`).
- **Linha 112:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 113:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 114:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Câmbio: {v.cambio === 'AUTOMATICO' ? 'Automático' : 'Manual'}`).
- **Linha 115:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 116:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 117:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 118:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip ok">Ativo</span>`).
- **Linha 119:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))`).
- **Linha 121:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 122:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 123:** Linha em branco para separação visual entre blocos.
- **Linha 124:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack-sm">`).
- **Linha 125:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Disponibilidade semanal</h2>`).
- **Linha 126:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{instructor.disponibilidades.length === 0 ? (`).
- **Linha 127:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">Nenhuma disponibilidade cadastrada.</p>`).
- **Linha 128:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 129:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack-sm">`).
- **Linha 130:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{instructor.disponibilidades.map((d) => (`).
- **Linha 131:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div key={d.id} className="row between panel-compact">`).
- **Linha 132:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{DIAS_SEMANA[d.dia_semana]}</strong>`).
- **Linha 133:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="number">`).
- **Linha 134:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{d.hora_inicio} às {d.hora_fim}`).
- **Linha 135:** Elemento JSX estruturando a interface semântica e acessível do componente (`</span>`).
- **Linha 136:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 137:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 138:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 139:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 140:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 141:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 142:** Linha em branco para separação visual entre blocos.
- **Linha 143:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack-sm">`).
- **Linha 144:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Avaliações dos alunos ({instructor.avaliacoes.length})</h2>`).
- **Linha 145:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{instructor.avaliacoes.length === 0 ? (`).
- **Linha 146:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">Este instrutor ainda não possui avaliações registradas`).
- **Linha 147:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 148:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instructor.avaliacoes.map((av) => (`).
- **Linha 149:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div key={av.id} className="panel-compact stack-sm">`).
- **Linha 150:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 151:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{av.candidato_nome}</strong>`).
- **Linha 152:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip">{av.nota},0 / 5</span>`).
- **Linha 153:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 154:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">{av.comentario || 'Avaliação registrada sem comentário`).
- **Linha 155:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>{formatDateOnly(av.criado_em)}</small>`).
- **Linha 156:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 157:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))`).
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 159:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 160:** Elemento JSX estruturando a interface semântica e acessível do componente (`</>`).
- **Linha 161:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : null}`).
- **Linha 162:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 163:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 164:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 165:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 166:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/candidato/SearchInstructorsPage.tsx`

- **Caminho completo:** `frontend/src/pages/candidato/SearchInstructorsPage.tsx`
- **Total de linhas:** 299
- **Finalidade:** Implementa uma tela funcional do módulo do Candidato (US01–US07, US15, US16), integrada em tempo real à API REST.
- **Dependências:** `react`, `react-router-dom`, `../../components/AppShell`, `../../services/instructor.service`, `../../types`, `../../utils/format`, `../../components/Feedback`, `../../components/Icons`
- **Relação com outros arquivos:** Utiliza `AppShell`, `AuthContext` e serviços em `frontend/src/services/`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Acessível via React Router conforme mapeamento em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 10 | `SearchInstructorsPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 55 | `handleSubmit` | Não | `e: React.FormEvent` | `inferido pelo TypeScript` |
| 60 | `clearFilters` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 71 | `requestGeo` | Não | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useCallback, useEffect, useState } from 'react';
   2 | import { Link, useSearchParams } from 'react-router-dom';
   3 | import { AppShell } from '../../components/AppShell';
   4 | import { instructorService } from '../../services/instructor.service';
   5 | import { InstructorCard } from '../../types';
   6 | import { DIAS_SEMANA, formatCurrency, getInitials } from '../../utils/format';
   7 | import { EmptyState, ErrorBanner, LoadingState } from '../../components/Feedback';
   8 | import { MapPinIcon, StarIcon } from '../../components/Icons';
   9 | 
  10 | export function SearchInstructorsPage() {
  11 |   const [searchParams] = useSearchParams();
  12 | 
  13 |   const [q, setQ] = useState(searchParams.get('q') || '');
  14 |   const [municipio, setMunicipio] = useState('');
  15 |   const [uf, setUf] = useState('');
  16 |   const [precoMax, setPrecoMax] = useState('');
  17 |   const [notaMin, setNotaMin] = useState('');
  18 |   const [cambio, setCambio] = useState('');
  19 |   const [diaSemana, setDiaSemana] = useState('');
  20 |   const [ordenar, setOrdenar] = useState('nota_desc');
  21 |   const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  22 | 
  23 |   const [instructors, setInstructors] = useState<InstructorCard[]>([]);
  24 |   const [loading, setLoading] = useState(true);
  25 |   const [error, setError] = useState<string | null>(null);
  26 | 
  27 |   const fetchResults = useCallback(async () => {
  28 |     setLoading(true);
  29 |     setError(null);
  30 |     try {
  31 |       const res = await instructorService.search({
  32 |         q,
  33 |         municipio,
  34 |         uf,
  35 |         precoMax,
  36 |         notaMin,
  37 |         cambio,
  38 |         diaSemana,
  39 |         ordenar,
  40 |         lat: coords?.lat,
  41 |         lng: coords?.lng,
  42 |       });
  43 |       setInstructors(res.instrutores);
  44 |     } catch {
  45 |       setError('Erro ao consultar instrutores disponíveis.');
  46 |     } finally {
  47 |       setLoading(false);
  48 |     }
  49 |   }, [q, municipio, uf, precoMax, notaMin, cambio, diaSemana, ordenar, coords]);
  50 | 
  51 |   useEffect(() => {
  52 |     fetchResults();
  53 |   }, [fetchResults]);
  54 | 
  55 |   function handleSubmit(e: React.FormEvent) {
  56 |     e.preventDefault();
  57 |     fetchResults();
  58 |   }
  59 | 
  60 |   function clearFilters() {
  61 |     setQ('');
  62 |     setMunicipio('');
  63 |     setUf('');
  64 |     setPrecoMax('');
  65 |     setNotaMin('');
  66 |     setCambio('');
  67 |     setDiaSemana('');
  68 |     setOrdenar('nota_desc');
  69 |   }
  70 | 
  71 |   function requestGeo() {
  72 |     if (!('geolocation' in navigator)) return;
  73 |     navigator.geolocation.getCurrentPosition((pos) => {
  74 |       setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
  75 |     });
  76 |   }
  77 | 
  78 |   return (
  79 |     <AppShell sectionTitle="Buscar instrutores">
  80 |       <div className="stack">
  81 |         <div className="row between">
  82 |           <div>
  83 |             <h1>Buscar instrutores</h1>
  84 |             <p className="muted" style={{ marginTop: 4 }}>
  85 |               Somente profissionais aprovados e com autorização válida são exibidos (RN01).
  86 |             </p>
  87 |           </div>
  88 |           <button type="button" className="btn btn-outline btn-sm" onClick={requestGeo}>
  89 |             <MapPinIcon /> {coords ? 'Localização ativa' : 'Calcular distância aproximada'}
  90 |           </button>
  91 |         </div>
  92 | 
  93 |         <search>
  94 |           <form onSubmit={handleSubmit} className="panel stack">
  95 |             <div className="grid g4">
  96 |               <div className="form-group">
  97 |                 <label className="form-label" htmlFor="f-q">
  98 |                   Nome ou região
  99 |                 </label>
 100 |                 <input
 101 |                   id="f-q"
 102 |                   type="search"
 103 |                   placeholder="Ex.: Carlos, Centro..."
 104 |                   value={q}
 105 |                   onChange={(e) => setQ(e.target.value)}
 106 |                 />
 107 |               </div>
 108 | 
 109 |               <div className="form-group">
 110 |                 <label className="form-label" htmlFor="f-mun">
 111 |                   Município
 112 |                 </label>
 113 |                 <input
 114 |                   id="f-mun"
 115 |                   type="text"
 116 |                   placeholder="Ex.: Patos, Campina Grande"
 117 |                   value={municipio}
 118 |                   onChange={(e) => setMunicipio(e.target.value)}
 119 |                 />
 120 |               </div>
 121 | 
 122 |               <div className="form-group">
 123 |                 <label className="form-label" htmlFor="f-uf">
 124 |                   UF
 125 |                 </label>
 126 |                 <input
 127 |                   id="f-uf"
 128 |                   type="text"
 129 |                   maxLength={2}
 130 |                   placeholder="PB"
 131 |                   value={uf}
 132 |                   onChange={(e) => setUf(e.target.value.toUpperCase())}
 133 |                 />
 134 |               </div>
 135 | 
 136 |               <div className="form-group">
 137 |                 <label className="form-label" htmlFor="f-cambio">
 138 |                   Câmbio
 139 |                 </label>
 140 |                 <select id="f-cambio" value={cambio} onChange={(e) => setCambio(e.target.value)}>
 141 |                   <option value="">Todos</option>
 142 |                   <option value="MANUAL">Manual</option>
 143 |                   <option value="AUTOMATICO">Automático</option>
 144 |                 </select>
 145 |               </div>
 146 |             </div>
 147 | 
 148 |             <div className="grid g4">
 149 |               <div className="form-group">
 150 |                 <label className="form-label" htmlFor="f-preco">
 151 |                   Preço máximo (R$/h)
 152 |                 </label>
 153 |                 <input
 154 |                   id="f-preco"
 155 |                   type="number"
 156 |                   min={20}
 157 |                   max={500}
 158 |                   placeholder="Ex.: 90"
 159 |                   value={precoMax}
 160 |                   onChange={(e) => setPrecoMax(e.target.value)}
 161 |                 />
 162 |               </div>
 163 | 
 164 |               <div className="form-group">
 165 |                 <label className="form-label" htmlFor="f-nota">
 166 |                   Nota mínima
 167 |                 </label>
 168 |                 <select id="f-nota" value={notaMin} onChange={(e) => setNotaMin(e.target.value)}>
 169 |                   <option value="">Qualquer nota</option>
 170 |                   <option value="4.5">4,5 ou mais</option>
 171 |                   <option value="4">4,0 ou mais</option>
 172 |                   <option value="3">3,0 ou mais</option>
 173 |                 </select>
 174 |               </div>
 175 | 
 176 |               <div className="form-group">
 177 |                 <label className="form-label" htmlFor="f-dia">
 178 |                   Disponibilidade (dia)
 179 |                 </label>
 180 |                 <select id="f-dia" value={diaSemana} onChange={(e) => setDiaSemana(e.target.value)}>
 181 |                   <option value="">Qualquer dia</option>
 182 |                   {DIAS_SEMANA.map((label, idx) => (
 183 |                     <option key={label} value={String(idx)}>
 184 |                       {label}
 185 |                     </option>
 186 |                   ))}
 187 |                 </select>
 188 |               </div>
 189 | 
 190 |               <div className="form-group">
 191 |                 <label className="form-label" htmlFor="f-ord">
 192 |                   Ordenar por
 193 |                 </label>
 194 |                 <select id="f-ord" value={ordenar} onChange={(e) => setOrdenar(e.target.value)}>
 195 |                   <option value="nota_desc">Melhor avaliação</option>
 196 |                   <option value="preco_asc">Menor preço</option>
 197 |                   <option value="preco_desc">Maior preço</option>
 198 |                 </select>
 199 |               </div>
 200 |             </div>
 201 | 
 202 |             <div className="row">
 203 |               <button type="submit" className="btn">
 204 |                 Aplicar filtros
 205 |               </button>
 206 |               <button type="button" className="btn btn-outline" onClick={clearFilters}>
 207 |                 Limpar filtros
 208 |               </button>
 209 |               <span className="muted" style={{ fontSize: 12.5 }}>
 210 |                 {instructors.length} resultado(s) encontrado(s)
 211 |               </span>
 212 |             </div>
 213 |           </form>
 214 |         </search>
 215 | 
 216 |         <ErrorBanner message={error} />
 217 | 
 218 |         {loading ? (
 219 |           <LoadingState message="Buscando instrutores verificados..." />
 220 |         ) : instructors.length === 0 ? (
 221 |           <EmptyState
 222 |             title="Nenhum instrutor encontrado"
 223 |             description="Tente ajustar o município, preço máximo, tipo de câmbio ou dia da semana."
 224 |             action={
 225 |               <button type="button" className="btn btn-outline" onClick={clearFilters}>
 226 |                 Limpar filtros
 227 |               </button>
 228 |             }
 229 |           />
 230 |         ) : (
 231 |           <div className="grid g2">
 232 |             {instructors.map((inst) => (
 233 |               <article key={inst.id} className="panel stack-sm">
 234 |                 <div className="row between" style={{ alignItems: 'flex-start' }}>
 235 |                   <div className="row">
 236 |                     <span className="avatar">{getInitials(inst.nome)}</span>
 237 |                     <div>
 238 |                       <h2 style={{ fontSize: '1.05rem' }}>{inst.nome}</h2>
 239 |                       <small>
 240 |                         {inst.municipio} – {inst.uf} • {inst.regiao_atuacao}
 241 |                       </small>
 242 |                     </div>
 243 |                   </div>
 244 |                   <div style={{ textAlign: 'right' }}>
 245 |                     <div className="number" style={{ fontWeight: 700, fontSize: 17 }}>
 246 |                       {formatCurrency(inst.preco_hora)}
 247 |                     </div>
 248 |                     <small>por hora</small>
 249 |                   </div>
 250 |                 </div>
 251 | 
 252 |                 {inst.bio && (
 253 |                   <p className="muted" style={{ fontSize: 13 }}>
 254 |                     {inst.bio}
 255 |                   </p>
 256 |                 )}
 257 | 
 258 |                 <div className="row" style={{ gap: 6 }}>
 259 |                   <span className="chip ok">Perfil verificado</span>
 260 |                   <span className="chip">
 261 |                     <StarIcon className="ico" filled />{' '}
 262 |                     {inst.nota_media > 0 ? `${inst.nota_media.toFixed(1)} (${inst.total_avaliacoes})` : 'Sem avaliações'}
 263 |                   </span>
 264 |                   {inst.cambios.map((c) => (
 265 |                     <span key={c} className="chip gray">
 266 |                       {c === 'AUTOMATICO' ? 'Automático' : 'Manual'}
 267 |                     </span>
 268 |                   ))}
 269 |                   {Boolean(inst.atende_sem_veiculo) && (
 270 |                     <span className="chip gray">Atende no veículo do aluno</span>
 271 |                   )}
 272 |                   {inst.distancia_km !== null && (
 273 |                     <span className="chip gray">~{inst.distancia_km} km</span>
 274 |                   )}
 275 |                 </div>
 276 | 
 277 |                 {inst.veiculos_resumo && <small>Veículos: {inst.veiculos_resumo}</small>}
 278 | 
 279 |                 <div className="line" />
 280 |                 <div className="row between">
 281 |                   <small>{inst.total_horarios} janelas semanais configuradas</small>
 282 |                   <div className="row" style={{ gap: 8 }}>
 283 |                     <Link to={`/candidato/instrutores/${inst.id}`} className="btn btn-outline btn-sm">
 284 |                       Ver perfil
 285 |                     </Link>
 286 |                     <Link to={`/candidato/agendar/${inst.id}`} className="btn btn-sm">
 287 |                       Agendar aula
 288 |                     </Link>
 289 |                   </div>
 290 |                 </div>
 291 |               </article>
 292 |             ))}
 293 |           </div>
 294 |         )}
 295 |       </div>
 296 |     </AppShell>
 297 |   );
 298 | }
 299 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `react-router-dom` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../services/instructor.service` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `../../components/Icons` para uso neste arquivo.
- **Linha 9:** Linha em branco para separação visual entre blocos.
- **Linha 10:** Declara função ou componente funcional React reutilizável.
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const [searchParams] = useSearchParams();`).
- **Linha 12:** Linha em branco para separação visual entre blocos.
- **Linha 13:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 14:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 15:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 16:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 17:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 18:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 19:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 20:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 21:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 22:** Linha em branco para separação visual entre blocos.
- **Linha 23:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 24:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 25:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 26:** Linha em branco para separação visual entre blocos.
- **Linha 27:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 30:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 31:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`q,`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio,`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf,`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`precoMax,`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`notaMin,`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cambio,`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`diaSemana,`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ordenar,`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`lat: coords?.lat,`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`lng: coords?.lng,`).
- **Linha 42:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setInstructors(res.instrutores);`).
- **Linha 44:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao consultar instrutores disponíveis.');`).
- **Linha 46:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 48:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [q, municipio, uf, precoMax, notaMin, cambio, diaSemana, ordenar, coords]);`).
- **Linha 50:** Linha em branco para separação visual entre blocos.
- **Linha 51:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fetchResults();`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [fetchResults]);`).
- **Linha 54:** Linha em branco para separação visual entre blocos.
- **Linha 55:** Declara função ou componente funcional React reutilizável.
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fetchResults();`).
- **Linha 58:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 59:** Linha em branco para separação visual entre blocos.
- **Linha 60:** Declara função ou componente funcional React reutilizável.
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setQ('');`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setMunicipio('');`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setUf('');`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setPrecoMax('');`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setNotaMin('');`).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setCambio('');`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setDiaSemana('');`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setOrdenar('nota_desc');`).
- **Linha 69:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 70:** Linha em branco para separação visual entre blocos.
- **Linha 71:** Declara função ou componente funcional React reutilizável.
- **Linha 72:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`navigator.geolocation.getCurrentPosition((pos) => {`).
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });`).
- **Linha 75:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 76:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 77:** Linha em branco para separação visual entre blocos.
- **Linha 78:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 79:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Buscar instrutores">`).
- **Linha 80:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 81:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 82:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 83:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Buscar instrutores</h1>`).
- **Linha 84:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Somente profissionais aprovados e com autorização válida são exibidos (RN01).`).
- **Linha 86:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 87:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 88:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="button" className="btn btn-outline btn-sm" onClick={requestGe`).
- **Linha 89:** Elemento JSX estruturando a interface semântica e acessível do componente (`<MapPinIcon /> {coords ? 'Localização ativa' : 'Calcular distância aproxima`).
- **Linha 90:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 91:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 92:** Linha em branco para separação visual entre blocos.
- **Linha 93:** Elemento JSX estruturando a interface semântica e acessível do componente (`<search>`).
- **Linha 94:** Elemento JSX estruturando a interface semântica e acessível do componente (`<form onSubmit={handleSubmit} className="panel stack">`).
- **Linha 95:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g4">`).
- **Linha 96:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 97:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="f-q">`).
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Nome ou região`).
- **Linha 99:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 100:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="f-q"`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="search"`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Ex.: Carlos, Centro..."`).
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={q}`).
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setQ(e.target.value)}`).
- **Linha 106:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 107:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 108:** Linha em branco para separação visual entre blocos.
- **Linha 109:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 110:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="f-mun">`).
- **Linha 111:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Município`).
- **Linha 112:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 113:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 114:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="f-mun"`).
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Ex.: Patos, Campina Grande"`).
- **Linha 117:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={municipio}`).
- **Linha 118:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setMunicipio(e.target.value)}`).
- **Linha 119:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 120:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 121:** Linha em branco para separação visual entre blocos.
- **Linha 122:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 123:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="f-uf">`).
- **Linha 124:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`UF`).
- **Linha 125:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 126:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="f-uf"`).
- **Linha 128:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 129:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`maxLength={2}`).
- **Linha 130:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="PB"`).
- **Linha 131:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={uf}`).
- **Linha 132:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setUf(e.target.value.toUpperCase())}`).
- **Linha 133:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 134:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 135:** Linha em branco para separação visual entre blocos.
- **Linha 136:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 137:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="f-cambio">`).
- **Linha 138:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Câmbio`).
- **Linha 139:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 140:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select id="f-cambio" value={cambio} onChange={(e) => setCambio(e.target.va`).
- **Linha 141:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="">Todos</option>`).
- **Linha 142:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="MANUAL">Manual</option>`).
- **Linha 143:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="AUTOMATICO">Automático</option>`).
- **Linha 144:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 145:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 146:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 147:** Linha em branco para separação visual entre blocos.
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g4">`).
- **Linha 149:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 150:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="f-preco">`).
- **Linha 151:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Preço máximo (R$/h)`).
- **Linha 152:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 153:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 154:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="f-preco"`).
- **Linha 155:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="number"`).
- **Linha 156:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`min={20}`).
- **Linha 157:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`max={500}`).
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Ex.: 90"`).
- **Linha 159:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={precoMax}`).
- **Linha 160:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setPrecoMax(e.target.value)}`).
- **Linha 161:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 162:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 163:** Linha em branco para separação visual entre blocos.
- **Linha 164:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 165:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="f-nota">`).
- **Linha 166:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Nota mínima`).
- **Linha 167:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 168:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select id="f-nota" value={notaMin} onChange={(e) => setNotaMin(e.target.va`).
- **Linha 169:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="">Qualquer nota</option>`).
- **Linha 170:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="4.5">4,5 ou mais</option>`).
- **Linha 171:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="4">4,0 ou mais</option>`).
- **Linha 172:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="3">3,0 ou mais</option>`).
- **Linha 173:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 174:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 175:** Linha em branco para separação visual entre blocos.
- **Linha 176:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 177:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="f-dia">`).
- **Linha 178:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Disponibilidade (dia)`).
- **Linha 179:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 180:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select id="f-dia" value={diaSemana} onChange={(e) => setDiaSemana(e.target`).
- **Linha 181:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="">Qualquer dia</option>`).
- **Linha 182:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{DIAS_SEMANA.map((label, idx) => (`).
- **Linha 183:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option key={label} value={String(idx)}>`).
- **Linha 184:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{label}`).
- **Linha 185:** Elemento JSX estruturando a interface semântica e acessível do componente (`</option>`).
- **Linha 186:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 187:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 188:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 189:** Linha em branco para separação visual entre blocos.
- **Linha 190:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 191:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="f-ord">`).
- **Linha 192:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Ordenar por`).
- **Linha 193:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 194:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select id="f-ord" value={ordenar} onChange={(e) => setOrdenar(e.target.val`).
- **Linha 195:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="nota_desc">Melhor avaliação</option>`).
- **Linha 196:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="preco_asc">Menor preço</option>`).
- **Linha 197:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="preco_desc">Maior preço</option>`).
- **Linha 198:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 199:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 200:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 201:** Linha em branco para separação visual entre blocos.
- **Linha 202:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 203:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="submit" className="btn">`).
- **Linha 204:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Aplicar filtros`).
- **Linha 205:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 206:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="button" className="btn btn-outline" onClick={clearFilters}>`).
- **Linha 207:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Limpar filtros`).
- **Linha 208:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 209:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="muted" style={{ fontSize: 12.5 }}>`).
- **Linha 210:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{instructors.length} resultado(s) encontrado(s)`).
- **Linha 211:** Elemento JSX estruturando a interface semântica e acessível do componente (`</span>`).
- **Linha 212:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 213:** Elemento JSX estruturando a interface semântica e acessível do componente (`</form>`).
- **Linha 214:** Elemento JSX estruturando a interface semântica e acessível do componente (`</search>`).
- **Linha 215:** Linha em branco para separação visual entre blocos.
- **Linha 216:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 217:** Linha em branco para separação visual entre blocos.
- **Linha 218:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 219:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Buscando instrutores verificados..." />`).
- **Linha 220:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : instructors.length === 0 ? (`).
- **Linha 221:** Elemento JSX estruturando a interface semântica e acessível do componente (`<EmptyState`).
- **Linha 222:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title="Nenhum instrutor encontrado"`).
- **Linha 223:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`description="Tente ajustar o município, preço máximo, tipo de câmbio ou dia da s`).
- **Linha 224:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`action={`).
- **Linha 225:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="button" className="btn btn-outline" onClick={clearFilters}>`).
- **Linha 226:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Limpar filtros`).
- **Linha 227:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 228:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 229:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 230:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 231:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 232:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{instructors.map((inst) => (`).
- **Linha 233:** Elemento JSX estruturando a interface semântica e acessível do componente (`<article key={inst.id} className="panel stack-sm">`).
- **Linha 234:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between" style={{ alignItems: 'flex-start' }}>`).
- **Linha 235:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 236:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="avatar">{getInitials(inst.nome)}</span>`).
- **Linha 237:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 238:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2 style={{ fontSize: '1.05rem' }}>{inst.nome}</h2>`).
- **Linha 239:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 240:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{inst.municipio} – {inst.uf} • {inst.regiao_atuacao}`).
- **Linha 241:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 242:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 243:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 244:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div style={{ textAlign: 'right' }}>`).
- **Linha 245:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="number" style={{ fontWeight: 700, fontSize: 17 }}>`).
- **Linha 246:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{formatCurrency(inst.preco_hora)}`).
- **Linha 247:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 248:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>por hora</small>`).
- **Linha 249:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 250:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 251:** Linha em branco para separação visual entre blocos.
- **Linha 252:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{inst.bio && (`).
- **Linha 253:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ fontSize: 13 }}>`).
- **Linha 254:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{inst.bio}`).
- **Linha 255:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 256:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 257:** Linha em branco para separação visual entre blocos.
- **Linha 258:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" style={{ gap: 6 }}>`).
- **Linha 259:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip ok">Perfil verificado</span>`).
- **Linha 260:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip">`).
- **Linha 261:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StarIcon className="ico" filled />{' '}`).
- **Linha 262:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{inst.nota_media > 0 ? `${inst.nota_media.toFixed(1)} (${inst.total_avaliacoes})`).
- **Linha 263:** Elemento JSX estruturando a interface semântica e acessível do componente (`</span>`).
- **Linha 264:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{inst.cambios.map((c) => (`).
- **Linha 265:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span key={c} className="chip gray">`).
- **Linha 266:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{c === 'AUTOMATICO' ? 'Automático' : 'Manual'}`).
- **Linha 267:** Elemento JSX estruturando a interface semântica e acessível do componente (`</span>`).
- **Linha 268:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 269:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{Boolean(inst.atende_sem_veiculo) && (`).
- **Linha 270:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip gray">Atende no veículo do aluno</span>`).
- **Linha 271:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 272:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{inst.distancia_km !== null && (`).
- **Linha 273:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip gray">~{inst.distancia_km} km</span>`).
- **Linha 274:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 275:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 276:** Linha em branco para separação visual entre blocos.
- **Linha 277:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{inst.veiculos_resumo && <small>Veículos: {inst.veiculos_resumo}</small>}`).
- **Linha 278:** Linha em branco para separação visual entre blocos.
- **Linha 279:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="line" />`).
- **Linha 280:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 281:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>{inst.total_horarios} janelas semanais configuradas</small>`).
- **Linha 282:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" style={{ gap: 8 }}>`).
- **Linha 283:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to={`/candidato/instrutores/${inst.id}`} className="btn btn-outline b`).
- **Linha 284:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Ver perfil`).
- **Linha 285:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 286:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to={`/candidato/agendar/${inst.id}`} className="btn btn-sm">`).
- **Linha 287:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Agendar aula`).
- **Linha 288:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 289:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 290:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 291:** Elemento JSX estruturando a interface semântica e acessível do componente (`</article>`).
- **Linha 292:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 293:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 294:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 295:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 296:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 297:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 298:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 299:** Linha em branco para separação visual entre blocos.

---
