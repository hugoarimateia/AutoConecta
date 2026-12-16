# Capítulo 8 — Front-end: Módulos do Instrutor e do Administrador

> Parte integrante do Relatório de Código Linha a Linha do projeto acadêmico **AutoConecta V1.0 (UEPB)**.
> Retornar ao índice principal: [RELATORIO_CODIGO_LINHA_A_LINHA.md](../RELATORIO_CODIGO_LINHA_A_LINHA.md)

Total de arquivos neste capítulo: **16**

---
## Arquivo: `frontend/src/pages/admin/AdminAuditPage.tsx`

- **Caminho completo:** `frontend/src/pages/admin/AdminAuditPage.tsx`
- **Total de linhas:** 107
- **Finalidade:** Implementa tela administrativa (US14, US16, US17) restrita ao perfil ADMIN com decisões registradas em auditoria.
- **Dependências:** `react`, `../../components/AppShell`, `../../services/admin.service`, `../../types`, `../../utils/format`, `../../components/Feedback`
- **Relação com outros arquivos:** Protegida por `ProtectedRoute`, utiliza `AppShell` e serviços de API correspondentes.
- **Regras de negócio relacionadas:** RN01 (aprovação administrativa), RN05/US17 (acesso exclusivo ADMIN) e trilha de auditoria imutável.
- **Exemplo prático de utilização:** Acessível após login como INSTRUTOR ou ADMIN conforme rotas em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 8 | `AdminAuditPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 15 | `load` | Sim (`async`) | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useEffect, useState } from 'react';
   2 | import { AppShell } from '../../components/AppShell';
   3 | import { adminService } from '../../services/admin.service';
   4 | import { AuditLog } from '../../types';
   5 | import { formatDateTime } from '../../utils/format';
   6 | import { ErrorBanner, LoadingState } from '../../components/Feedback';
   7 | 
   8 | export function AdminAuditPage() {
   9 |   const [logs, setLogs] = useState<AuditLog[]>([]);
  10 |   const [entidade, setEntidade] = useState('');
  11 |   const [loading, setLoading] = useState(true);
  12 |   const [error, setError] = useState<string | null>(null);
  13 | 
  14 |   useEffect(() => {
  15 |     async function load() {
  16 |       setLoading(true);
  17 |       try {
  18 |         const res = await adminService.listAudit({ entidade: entidade || undefined, limit: 150 });
  19 |         setLogs(res.auditoria);
  20 |         setError(null);
  21 |       } catch {
  22 |         setError('Erro ao carregar registros de auditoria.');
  23 |       } finally {
  24 |         setLoading(false);
  25 |       }
  26 |     }
  27 |     load();
  28 |   }, [entidade]);
  29 | 
  30 |   return (
  31 |     <AppShell sectionTitle="Auditoria">
  32 |       <div className="stack">
  33 |         <div className="row between">
  34 |           <div>
  35 |             <h1>Trilha de auditoria (somente leitura)</h1>
  36 |             <p className="muted" style={{ marginTop: 4 }}>
  37 |               Registro imutável de validações, agendamentos, pagamentos demonstrativos e denúncias.
  38 |             </p>
  39 |           </div>
  40 |           <select
  41 |             aria-label="Filtrar auditoria por entidade"
  42 |             value={entidade}
  43 |             onChange={(e) => setEntidade(e.target.value)}
  44 |             style={{ width: 220 }}
  45 |           >
  46 |             <option value="">Todas as entidades</option>
  47 |             <option value="INSTRUTOR">Instrutor</option>
  48 |             <option value="AGENDAMENTO">Agendamento</option>
  49 |             <option value="PAGAMENTO">Pagamento</option>
  50 |             <option value="AVALIACAO">Avaliação</option>
  51 |             <option value="DENUNCIA">Denúncia</option>
  52 |             <option value="DOCUMENTO_INSTRUTOR">Documento</option>
  53 |             <option value="USUARIO">Usuário</option>
  54 |           </select>
  55 |         </div>
  56 | 
  57 |         <ErrorBanner message={error} />
  58 | 
  59 |         {loading ? (
  60 |           <LoadingState message="Carregando trilha de auditoria..." />
  61 |         ) : (
  62 |           <div className="panel">
  63 |             <div className="table-wrapper" tabIndex={0}>
  64 |               <table className="table">
  65 |                 <thead>
  66 |                   <tr>
  67 |                     <th scope="col">Data / hora</th>
  68 |                     <th scope="col">Responsável</th>
  69 |                     <th scope="col">Entidade</th>
  70 |                     <th scope="col">Ação</th>
  71 |                     <th scope="col">Detalhes</th>
  72 |                   </tr>
  73 |                 </thead>
  74 |                 <tbody>
  75 |                   {logs.map((log) => (
  76 |                     <tr key={log.id}>
  77 |                       <td className="number">{formatDateTime(log.data_hora)}</td>
  78 |                       <td>
  79 |                         <strong>{log.responsavel_nome}</strong>
  80 |                         {log.responsavel_perfil && (
  81 |                           <>
  82 |                             <br />
  83 |                             <small>{log.responsavel_perfil}</small>
  84 |                           </>
  85 |                         )}
  86 |                       </td>
  87 |                       <td>
  88 |                         <span className="chip gray">
  89 |                           {log.entidade} #{log.entidade_id}
  90 |                         </span>
  91 |                       </td>
  92 |                       <td>
  93 |                         <strong>{log.acao}</strong>
  94 |                       </td>
  95 |                       <td>{log.detalhes || '—'}</td>
  96 |                     </tr>
  97 |                   ))}
  98 |                 </tbody>
  99 |               </table>
 100 |             </div>
 101 |           </div>
 102 |         )}
 103 |       </div>
 104 |     </AppShell>
 105 |   );
 106 | }
 107 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../services/admin.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 7:** Linha em branco para separação visual entre blocos.
- **Linha 8:** Declara função ou componente funcional React reutilizável.
- **Linha 9:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 10:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 11:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 12:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 13:** Linha em branco para separação visual entre blocos.
- **Linha 14:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 15:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 17:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 18:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLogs(res.auditoria);`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 21:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao carregar registros de auditoria.');`).
- **Linha 23:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 25:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 26:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`load();`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [entidade]);`).
- **Linha 29:** Linha em branco para separação visual entre blocos.
- **Linha 30:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 31:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Auditoria">`).
- **Linha 32:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 33:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 34:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 35:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Trilha de auditoria (somente leitura)</h1>`).
- **Linha 36:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Registro imutável de validações, agendamentos, pagamentos demonstrativos e denún`).
- **Linha 38:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 39:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 40:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aria-label="Filtrar auditoria por entidade"`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={entidade}`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setEntidade(e.target.value)}`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`style={{ width: 220 }}`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 46:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="">Todas as entidades</option>`).
- **Linha 47:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="INSTRUTOR">Instrutor</option>`).
- **Linha 48:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="AGENDAMENTO">Agendamento</option>`).
- **Linha 49:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="PAGAMENTO">Pagamento</option>`).
- **Linha 50:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="AVALIACAO">Avaliação</option>`).
- **Linha 51:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="DENUNCIA">Denúncia</option>`).
- **Linha 52:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="DOCUMENTO_INSTRUTOR">Documento</option>`).
- **Linha 53:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="USUARIO">Usuário</option>`).
- **Linha 54:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 55:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 56:** Linha em branco para separação visual entre blocos.
- **Linha 57:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 58:** Linha em branco para separação visual entre blocos.
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 60:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando trilha de auditoria..." />`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 62:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 63:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="table-wrapper" tabIndex={0}>`).
- **Linha 64:** Elemento JSX estruturando a interface semântica e acessível do componente (`<table className="table">`).
- **Linha 65:** Elemento JSX estruturando a interface semântica e acessível do componente (`<thead>`).
- **Linha 66:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr>`).
- **Linha 67:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Data / hora</th>`).
- **Linha 68:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Responsável</th>`).
- **Linha 69:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Entidade</th>`).
- **Linha 70:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Ação</th>`).
- **Linha 71:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Detalhes</th>`).
- **Linha 72:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 73:** Elemento JSX estruturando a interface semântica e acessível do componente (`</thead>`).
- **Linha 74:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tbody>`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{logs.map((log) => (`).
- **Linha 76:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr key={log.id}>`).
- **Linha 77:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td className="number">{formatDateTime(log.data_hora)}</td>`).
- **Linha 78:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 79:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{log.responsavel_nome}</strong>`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{log.responsavel_perfil && (`).
- **Linha 81:** Elemento JSX estruturando a interface semântica e acessível do componente (`<>`).
- **Linha 82:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 83:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>{log.responsavel_perfil}</small>`).
- **Linha 84:** Elemento JSX estruturando a interface semântica e acessível do componente (`</>`).
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 86:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 87:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 88:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip gray">`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{log.entidade} #{log.entidade_id}`).
- **Linha 90:** Elemento JSX estruturando a interface semântica e acessível do componente (`</span>`).
- **Linha 91:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 92:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 93:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{log.acao}</strong>`).
- **Linha 94:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 95:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>{log.detalhes || '—'}</td>`).
- **Linha 96:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 98:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tbody>`).
- **Linha 99:** Elemento JSX estruturando a interface semântica e acessível do componente (`</table>`).
- **Linha 100:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 101:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 103:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 104:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 105:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 106:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 107:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/admin/AdminBookingsPage.tsx`

- **Caminho completo:** `frontend/src/pages/admin/AdminBookingsPage.tsx`
- **Total de linhas:** 101
- **Finalidade:** Implementa tela administrativa (US14, US16, US17) restrita ao perfil ADMIN com decisões registradas em auditoria.
- **Dependências:** `react`, `../../components/AppShell`, `../../services/admin.service`, `../../types`, `../../utils/format`, `../../components/StatusBadge`, `../../components/Feedback`
- **Relação com outros arquivos:** Protegida por `ProtectedRoute`, utiliza `AppShell` e serviços de API correspondentes.
- **Regras de negócio relacionadas:** RN01 (instrutor aprovado/válido), RN02 (bloqueio de sobreposição com `FOR UPDATE`), RN03 (máquina de estados explícita), RN05 (propriedade).
- **Exemplo prático de utilização:** Acessível após login como INSTRUTOR ou ADMIN conforme rotas em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 9 | `AdminBookingsPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 16 | `load` | Sim (`async`) | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useEffect, useState } from 'react';
   2 | import { AppShell } from '../../components/AppShell';
   3 | import { adminService } from '../../services/admin.service';
   4 | import { Booking } from '../../types';
   5 | import { formatCurrency, formatDateTime, LABELS_SERVICO } from '../../utils/format';
   6 | import { StatusBadge } from '../../components/StatusBadge';
   7 | import { ErrorBanner, LoadingState } from '../../components/Feedback';
   8 | 
   9 | export function AdminBookingsPage() {
  10 |   const [bookings, setBookings] = useState<Booking[]>([]);
  11 |   const [status, setStatus] = useState('');
  12 |   const [loading, setLoading] = useState(true);
  13 |   const [error, setError] = useState<string | null>(null);
  14 | 
  15 |   useEffect(() => {
  16 |     async function load() {
  17 |       setLoading(true);
  18 |       try {
  19 |         const res = await adminService.listBookings(status || undefined);
  20 |         setBookings(res.agendamentos);
  21 |         setError(null);
  22 |       } catch {
  23 |         setError('Erro ao carregar agendamentos.');
  24 |       } finally {
  25 |         setLoading(false);
  26 |       }
  27 |     }
  28 |     load();
  29 |   }, [status]);
  30 | 
  31 |   return (
  32 |     <AppShell sectionTitle="Agendamentos">
  33 |       <div className="stack">
  34 |         <div className="row between">
  35 |           <div>
  36 |             <h1>Agendamentos da plataforma</h1>
  37 |             <p className="muted" style={{ marginTop: 4 }}>
  38 |               Visão consolidada de todas as aulas registradas no banco de dados.
  39 |             </p>
  40 |           </div>
  41 |           <select
  42 |             aria-label="Filtrar agendamentos"
  43 |             value={status}
  44 |             onChange={(e) => setStatus(e.target.value)}
  45 |             style={{ width: 220 }}
  46 |           >
  47 |             <option value="">Todos os estados</option>
  48 |             <option value="SOLICITADO">Solicitado</option>
  49 |             <option value="CONFIRMADO">Confirmado</option>
  50 |             <option value="REAGENDAMENTO_PROPOSTO">Reagendamento proposto</option>
  51 |             <option value="CONCLUIDO">Concluído</option>
  52 |             <option value="RECUSADO">Recusado</option>
  53 |             <option value="CANCELADO">Cancelado</option>
  54 |           </select>
  55 |         </div>
  56 | 
  57 |         <ErrorBanner message={error} />
  58 | 
  59 |         {loading ? (
  60 |           <LoadingState message="Carregando agendamentos..." />
  61 |         ) : (
  62 |           <div className="panel">
  63 |             <div className="table-wrapper" tabIndex={0}>
  64 |               <table className="table">
  65 |                 <thead>
  66 |                   <tr>
  67 |                     <th scope="col">Aula</th>
  68 |                     <th scope="col">Candidato</th>
  69 |                     <th scope="col">Instrutor</th>
  70 |                     <th scope="col">Data / hora</th>
  71 |                     <th scope="col">Valor</th>
  72 |                     <th scope="col">Estado</th>
  73 |                   </tr>
  74 |                 </thead>
  75 |                 <tbody>
  76 |                   {bookings.map((b) => (
  77 |                     <tr key={b.id}>
  78 |                       <td>
  79 |                         <strong>#{b.id}</strong>
  80 |                         <br />
  81 |                         <small>{LABELS_SERVICO[b.tipo_servico] || b.tipo_servico}</small>
  82 |                       </td>
  83 |                       <td>{b.candidato_nome}</td>
  84 |                       <td>{b.instrutor_nome}</td>
  85 |                       <td className="number">{formatDateTime(b.data_hora)}</td>
  86 |                       <td className="number">{formatCurrency(b.preco_contratado)}</td>
  87 |                       <td>
  88 |                         <StatusBadge status={b.status} />
  89 |                       </td>
  90 |                     </tr>
  91 |                   ))}
  92 |                 </tbody>
  93 |               </table>
  94 |             </div>
  95 |           </div>
  96 |         )}
  97 |       </div>
  98 |     </AppShell>
  99 |   );
 100 | }
 101 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../services/admin.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../components/StatusBadge` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 8:** Linha em branco para separação visual entre blocos.
- **Linha 9:** Declara função ou componente funcional React reutilizável.
- **Linha 10:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 11:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 12:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 13:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 16:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 18:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 19:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBookings(res.agendamentos);`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 22:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao carregar agendamentos.');`).
- **Linha 24:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 26:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 27:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`load();`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [status]);`).
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 32:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Agendamentos">`).
- **Linha 33:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 34:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 35:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 36:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Agendamentos da plataforma</h1>`).
- **Linha 37:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Visão consolidada de todas as aulas registradas no banco de dados.`).
- **Linha 39:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 40:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 41:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aria-label="Filtrar agendamentos"`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={status}`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setStatus(e.target.value)}`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`style={{ width: 220 }}`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 47:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="">Todos os estados</option>`).
- **Linha 48:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="SOLICITADO">Solicitado</option>`).
- **Linha 49:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="CONFIRMADO">Confirmado</option>`).
- **Linha 50:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="REAGENDAMENTO_PROPOSTO">Reagendamento proposto</option>`).
- **Linha 51:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="CONCLUIDO">Concluído</option>`).
- **Linha 52:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="RECUSADO">Recusado</option>`).
- **Linha 53:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="CANCELADO">Cancelado</option>`).
- **Linha 54:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 55:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 56:** Linha em branco para separação visual entre blocos.
- **Linha 57:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 58:** Linha em branco para separação visual entre blocos.
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 60:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando agendamentos..." />`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 62:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 63:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="table-wrapper" tabIndex={0}>`).
- **Linha 64:** Elemento JSX estruturando a interface semântica e acessível do componente (`<table className="table">`).
- **Linha 65:** Elemento JSX estruturando a interface semântica e acessível do componente (`<thead>`).
- **Linha 66:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr>`).
- **Linha 67:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Aula</th>`).
- **Linha 68:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Candidato</th>`).
- **Linha 69:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Instrutor</th>`).
- **Linha 70:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Data / hora</th>`).
- **Linha 71:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Valor</th>`).
- **Linha 72:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Estado</th>`).
- **Linha 73:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 74:** Elemento JSX estruturando a interface semântica e acessível do componente (`</thead>`).
- **Linha 75:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tbody>`).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{bookings.map((b) => (`).
- **Linha 77:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr key={b.id}>`).
- **Linha 78:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 79:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>#{b.id}</strong>`).
- **Linha 80:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 81:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>{LABELS_SERVICO[b.tipo_servico] || b.tipo_servico}</small>`).
- **Linha 82:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 83:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>{b.candidato_nome}</td>`).
- **Linha 84:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>{b.instrutor_nome}</td>`).
- **Linha 85:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td className="number">{formatDateTime(b.data_hora)}</td>`).
- **Linha 86:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td className="number">{formatCurrency(b.preco_contratado)}</td>`).
- **Linha 87:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 88:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge status={b.status} />`).
- **Linha 89:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 90:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 92:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tbody>`).
- **Linha 93:** Elemento JSX estruturando a interface semântica e acessível do componente (`</table>`).
- **Linha 94:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 95:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 97:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 98:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 99:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 100:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 101:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/admin/AdminComplaintsPage.tsx`

- **Caminho completo:** `frontend/src/pages/admin/AdminComplaintsPage.tsx`
- **Total de linhas:** 184
- **Finalidade:** Implementa tela administrativa (US14, US16, US17) restrita ao perfil ADMIN com decisões registradas em auditoria.
- **Dependências:** `react`, `../../components/AppShell`, `../../services/admin.service`, `../../types`, `../../services/api`, `../../utils/format`, `../../components/StatusBadge`, `../../components/Modal`, `../../components/Feedback`
- **Relação com outros arquivos:** Protegida por `ProtectedRoute`, utiliza `AppShell` e serviços de API correspondentes.
- **Regras de negócio relacionadas:** RN01 (aprovação administrativa), RN05/US17 (acesso exclusivo ADMIN) e trilha de auditoria imutável.
- **Exemplo prático de utilização:** Acessível após login como INSTRUTOR ou ADMIN conforme rotas em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 11 | `AdminComplaintsPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 40 | `openModal` | Não | `item: ComplaintItem` | `inferido pelo TypeScript` |
| 46 | `handleSave` | Sim (`async`) | `e: React.FormEvent` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useCallback, useEffect, useState } from 'react';
   2 | import { AppShell } from '../../components/AppShell';
   3 | import { adminService } from '../../services/admin.service';
   4 | import { ComplaintItem } from '../../types';
   5 | import { ApiError } from '../../services/api';
   6 | import { formatDateTime } from '../../utils/format';
   7 | import { StatusBadge } from '../../components/StatusBadge';
   8 | import { Modal } from '../../components/Modal';
   9 | import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';
  10 | 
  11 | export function AdminComplaintsPage() {
  12 |   const [complaints, setComplaints] = useState<ComplaintItem[]>([]);
  13 |   const [statusFilter, setStatusFilter] = useState('');
  14 |   const [selected, setSelected] = useState<ComplaintItem | null>(null);
  15 |   const [nextStatus, setNextStatus] = useState('EM_ANALISE');
  16 |   const [justificativa, setJustificativa] = useState('');
  17 | 
  18 |   const [loading, setLoading] = useState(true);
  19 |   const [saving, setSaving] = useState(false);
  20 |   const [error, setError] = useState<string | null>(null);
  21 |   const [success, setSuccess] = useState<string | null>(null);
  22 | 
  23 |   const load = useCallback(async () => {
  24 |     setLoading(true);
  25 |     try {
  26 |       const res = await adminService.listComplaints(statusFilter || undefined);
  27 |       setComplaints(res.denuncias);
  28 |       setError(null);
  29 |     } catch {
  30 |       setError('Erro ao carregar denúncias.');
  31 |     } finally {
  32 |       setLoading(false);
  33 |     }
  34 |   }, [statusFilter]);
  35 | 
  36 |   useEffect(() => {
  37 |     load();
  38 |   }, [load]);
  39 | 
  40 |   function openModal(item: ComplaintItem) {
  41 |     setSelected(item);
  42 |     setNextStatus(item.status === 'ABERTA' ? 'RESOLVIDA' : item.status);
  43 |     setJustificativa(item.justificativa_admin || '');
  44 |   }
  45 | 
  46 |   async function handleSave(e: React.FormEvent) {
  47 |     e.preventDefault();
  48 |     if (!selected) return;
  49 |     setSaving(true);
  50 |     setError(null);
  51 |     setSuccess(null);
  52 |     try {
  53 |       await adminService.decideComplaint(selected.id, {
  54 |         status: nextStatus,
  55 |         justificativa_admin: justificativa.trim(),
  56 |       });
  57 |       setSuccess(`Ocorrência #D-${String(selected.id).padStart(3, '0')} atualizada e auditada.`);
  58 |       setSelected(null);
  59 |       await load();
  60 |     } catch (err) {
  61 |       setError(err instanceof ApiError ? err.message : 'Erro ao atualizar ocorrência.');
  62 |     } finally {
  63 |       setSaving(false);
  64 |     }
  65 |   }
  66 | 
  67 |   return (
  68 |     <AppShell sectionTitle="Denúncias">
  69 |       <div className="stack">
  70 |         <div className="row between">
  71 |           <div>
  72 |             <h1>Gestão de denúncias</h1>
  73 |             <p className="muted" style={{ marginTop: 4 }}>
  74 |               Analise ocorrências registradas por usuários e documente a decisão administrativa
  75 |               (US16).
  76 |             </p>
  77 |           </div>
  78 |           <select
  79 |             aria-label="Filtrar denúncias"
  80 |             value={statusFilter}
  81 |             onChange={(e) => setStatusFilter(e.target.value)}
  82 |             style={{ width: 200 }}
  83 |           >
  84 |             <option value="">Todos os estados</option>
  85 |             <option value="ABERTA">Aberta</option>
  86 |             <option value="EM_ANALISE">Em análise</option>
  87 |             <option value="RESOLVIDA">Resolvida</option>
  88 |             <option value="ARQUIVADA">Arquivada</option>
  89 |           </select>
  90 |         </div>
  91 | 
  92 |         <ErrorBanner message={error} />
  93 |         <SuccessBanner message={success} />
  94 | 
  95 |         {loading ? (
  96 |           <LoadingState message="Carregando ocorrências..." />
  97 |         ) : complaints.length === 0 ? (
  98 |           <EmptyState
  99 |             title="Nenhuma ocorrência encontrada"
 100 |             description="Não há denúncias registradas para este filtro."
 101 |           />
 102 |         ) : (
 103 |           <div className="stack">
 104 |             {complaints.map((c) => (
 105 |               <article key={c.id} className="panel stack-sm">
 106 |                 <div className="row between">
 107 |                   <div className="row" style={{ gap: 8 }}>
 108 |                     <strong>
 109 |                       #D-{String(c.id).padStart(3, '0')} • {c.motivo}
 110 |                     </strong>
 111 |                     <StatusBadge status={c.status} />
 112 |                   </div>
 113 |                   <button type="button" className="btn btn-sm" onClick={() => openModal(c)}>
 114 |                     Analisar ocorrência
 115 |                   </button>
 116 |                 </div>
 117 |                 <p className="muted">{c.descricao}</p>
 118 |                 <small>
 119 |                   Autor: <strong>{c.autor_nome}</strong> ({c.autor_perfil})
 120 |                   {c.denunciado_nome ? ` • Envolvido: ${c.denunciado_nome}` : ''}
 121 |                   {c.agendamento_id ? ` • Aula #${c.agendamento_id}` : ''} •{' '}
 122 |                   {formatDateTime(c.criado_em)}
 123 |                 </small>
 124 |                 {c.justificativa_admin && (
 125 |                   <div className="note">
 126 |                     <strong>Parecer ({c.analisado_por_nome || 'Admin'}):</strong>{' '}
 127 |                     {c.justificativa_admin}
 128 |                   </div>
 129 |                 )}
 130 |               </article>
 131 |             ))}
 132 |           </div>
 133 |         )}
 134 | 
 135 |         <Modal
 136 |           open={Boolean(selected)}
 137 |           title={`Tratar denúncia #D-${selected ? String(selected.id).padStart(3, '0') : ''}`}
 138 |           onClose={() => setSelected(null)}
 139 |         >
 140 |           <form onSubmit={handleSave} className="stack">
 141 |             <div className="form-group">
 142 |               <label className="form-label" htmlFor="dc-st">
 143 |                 Novo status *
 144 |               </label>
 145 |               <select
 146 |                 id="dc-st"
 147 |                 value={nextStatus}
 148 |                 onChange={(e) => setNextStatus(e.target.value)}
 149 |               >
 150 |                 <option value="ABERTA">Aberta</option>
 151 |                 <option value="EM_ANALISE">Em análise</option>
 152 |                 <option value="RESOLVIDA">Resolvida</option>
 153 |                 <option value="ARQUIVADA">Arquivada</option>
 154 |               </select>
 155 |             </div>
 156 | 
 157 |             <div className="form-group">
 158 |               <label className="form-label" htmlFor="dc-just">
 159 |                 Justificativa administrativa *
 160 |               </label>
 161 |               <textarea
 162 |                 id="dc-just"
 163 |                 required
 164 |                 minLength={5}
 165 |                 value={justificativa}
 166 |                 onChange={(e) => setJustificativa(e.target.value)}
 167 |               />
 168 |             </div>
 169 | 
 170 |             <div className="row">
 171 |               <button type="submit" className="btn" disabled={saving}>
 172 |                 {saving ? 'Salvando...' : 'Salvar parecer'}
 173 |               </button>
 174 |               <button type="button" className="btn btn-outline" onClick={() => setSelected(null)}>
 175 |                 Cancelar
 176 |               </button>
 177 |             </div>
 178 |           </form>
 179 |         </Modal>
 180 |       </div>
 181 |     </AppShell>
 182 |   );
 183 | }
 184 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../services/admin.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../services/api` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../components/StatusBadge` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `../../components/Modal` para uso neste arquivo.
- **Linha 9:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Declara função ou componente funcional React reutilizável.
- **Linha 12:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 13:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 14:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 15:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 16:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 17:** Linha em branco para separação visual entre blocos.
- **Linha 18:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 19:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 20:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 21:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 22:** Linha em branco para separação visual entre blocos.
- **Linha 23:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 25:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 26:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setComplaints(res.denuncias);`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 29:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao carregar denúncias.');`).
- **Linha 31:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 33:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [statusFilter]);`).
- **Linha 35:** Linha em branco para separação visual entre blocos.
- **Linha 36:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`load();`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [load]);`).
- **Linha 39:** Linha em branco para separação visual entre blocos.
- **Linha 40:** Declara função ou componente funcional React reutilizável.
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSelected(item);`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setNextStatus(item.status === 'ABERTA' ? 'RESOLVIDA' : item.status);`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setJustificativa(item.justificativa_admin || '');`).
- **Linha 44:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 45:** Linha em branco para separação visual entre blocos.
- **Linha 46:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 48:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSaving(true);`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 52:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 53:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status: nextStatus,`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa_admin: justificativa.trim(),`).
- **Linha 56:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(`Ocorrência #D-${String(selected.id).padStart(3, '0')} atualizada e a`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSelected(null);`).
- **Linha 59:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 60:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao atualizar ocorrência.'`).
- **Linha 62:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSaving(false);`).
- **Linha 64:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 65:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 66:** Linha em branco para separação visual entre blocos.
- **Linha 67:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 68:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Denúncias">`).
- **Linha 69:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 70:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 71:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 72:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Gestão de denúncias</h1>`).
- **Linha 73:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Analise ocorrências registradas por usuários e documente a decisão administrativ`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(US16).`).
- **Linha 76:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 77:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 78:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aria-label="Filtrar denúncias"`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={statusFilter}`).
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setStatusFilter(e.target.value)}`).
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`style={{ width: 200 }}`).
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 84:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="">Todos os estados</option>`).
- **Linha 85:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="ABERTA">Aberta</option>`).
- **Linha 86:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="EM_ANALISE">Em análise</option>`).
- **Linha 87:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="RESOLVIDA">Resolvida</option>`).
- **Linha 88:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="ARQUIVADA">Arquivada</option>`).
- **Linha 89:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 90:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 91:** Linha em branco para separação visual entre blocos.
- **Linha 92:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 93:** Elemento JSX estruturando a interface semântica e acessível do componente (`<SuccessBanner message={success} />`).
- **Linha 94:** Linha em branco para separação visual entre blocos.
- **Linha 95:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 96:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando ocorrências..." />`).
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : complaints.length === 0 ? (`).
- **Linha 98:** Elemento JSX estruturando a interface semântica e acessível do componente (`<EmptyState`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title="Nenhuma ocorrência encontrada"`).
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`description="Não há denúncias registradas para este filtro."`).
- **Linha 101:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 103:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{complaints.map((c) => (`).
- **Linha 105:** Elemento JSX estruturando a interface semântica e acessível do componente (`<article key={c.id} className="panel stack-sm">`).
- **Linha 106:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 107:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" style={{ gap: 8 }}>`).
- **Linha 108:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>`).
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`#D-{String(c.id).padStart(3, '0')} • {c.motivo}`).
- **Linha 110:** Elemento JSX estruturando a interface semântica e acessível do componente (`</strong>`).
- **Linha 111:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge status={c.status} />`).
- **Linha 112:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 113:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="button" className="btn btn-sm" onClick={() => openModal(c)}>`).
- **Linha 114:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Analisar ocorrência`).
- **Linha 115:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 116:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 117:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">{c.descricao}</p>`).
- **Linha 118:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 119:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Autor: <strong>{c.autor_nome}</strong> ({c.autor_perfil})`).
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{c.denunciado_nome ? ` • Envolvido: ${c.denunciado_nome}` : ''}`).
- **Linha 121:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{c.agendamento_id ? ` • Aula #${c.agendamento_id}` : ''} •{' '}`).
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{formatDateTime(c.criado_em)}`).
- **Linha 123:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 124:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{c.justificativa_admin && (`).
- **Linha 125:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="note">`).
- **Linha 126:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>Parecer ({c.analisado_por_nome || 'Admin'}):</strong>{' '}`).
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{c.justificativa_admin}`).
- **Linha 128:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 129:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 130:** Elemento JSX estruturando a interface semântica e acessível do componente (`</article>`).
- **Linha 131:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 132:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 133:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 134:** Linha em branco para separação visual entre blocos.
- **Linha 135:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Modal`).
- **Linha 136:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`open={Boolean(selected)}`).
- **Linha 137:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title={`Tratar denúncia #D-${selected ? String(selected.id).padStart(3, '0') : '`).
- **Linha 138:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClose={() => setSelected(null)}`).
- **Linha 139:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 140:** Elemento JSX estruturando a interface semântica e acessível do componente (`<form onSubmit={handleSave} className="stack">`).
- **Linha 141:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 142:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="dc-st">`).
- **Linha 143:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Novo status *`).
- **Linha 144:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 145:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 146:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="dc-st"`).
- **Linha 147:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={nextStatus}`).
- **Linha 148:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setNextStatus(e.target.value)}`).
- **Linha 149:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 150:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="ABERTA">Aberta</option>`).
- **Linha 151:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="EM_ANALISE">Em análise</option>`).
- **Linha 152:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="RESOLVIDA">Resolvida</option>`).
- **Linha 153:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="ARQUIVADA">Arquivada</option>`).
- **Linha 154:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 155:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 156:** Linha em branco para separação visual entre blocos.
- **Linha 157:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 158:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="dc-just">`).
- **Linha 159:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Justificativa administrativa *`).
- **Linha 160:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 161:** Elemento JSX estruturando a interface semântica e acessível do componente (`<textarea`).
- **Linha 162:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="dc-just"`).
- **Linha 163:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 164:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`minLength={5}`).
- **Linha 165:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={justificativa}`).
- **Linha 166:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setJustificativa(e.target.value)}`).
- **Linha 167:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 168:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 169:** Linha em branco para separação visual entre blocos.
- **Linha 170:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 171:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="submit" className="btn" disabled={saving}>`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{saving ? 'Salvando...' : 'Salvar parecer'}`).
- **Linha 173:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 174:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="button" className="btn btn-outline" onClick={() => setSelecte`).
- **Linha 175:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Cancelar`).
- **Linha 176:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 177:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 178:** Elemento JSX estruturando a interface semântica e acessível do componente (`</form>`).
- **Linha 179:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Modal>`).
- **Linha 180:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 181:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 182:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 183:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 184:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/admin/AdminDashboardPage.tsx`

- **Caminho completo:** `frontend/src/pages/admin/AdminDashboardPage.tsx`
- **Total de linhas:** 218
- **Finalidade:** Implementa tela administrativa (US14, US16, US17) restrita ao perfil ADMIN com decisões registradas em auditoria.
- **Dependências:** `react`, `react-router-dom`, `../../components/AppShell`, `../../services/admin.service`, `../../types`, `../../utils/format`, `../../components/StatusBadge`, `../../components/Feedback`
- **Relação com outros arquivos:** Protegida por `ProtectedRoute`, utiliza `AppShell` e serviços de API correspondentes.
- **Regras de negócio relacionadas:** RN01 (aprovação administrativa), RN05/US17 (acesso exclusivo ADMIN) e trilha de auditoria imutável.
- **Exemplo prático de utilização:** Acessível após login como INSTRUTOR ou ADMIN conforme rotas em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 10 | `AdminDashboardPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 27 | `load` | Sim (`async`) | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useEffect, useState } from 'react';
   2 | import { Link } from 'react-router-dom';
   3 | import { AppShell } from '../../components/AppShell';
   4 | import { adminService, AdminInstructorItem } from '../../services/admin.service';
   5 | import { AuditLog, ComplaintItem } from '../../types';
   6 | import { formatDateTime, getInitials } from '../../utils/format';
   7 | import { StatusBadge } from '../../components/StatusBadge';
   8 | import { ErrorBanner, LoadingState } from '../../components/Feedback';
   9 | 
  10 | export function AdminDashboardPage() {
  11 |   const [indicadores, setIndicadores] = useState({
  12 |     instrutores_ativos: 0,
  13 |     instrutores_pendentes: 0,
  14 |     total_candidatos: 0,
  15 |     aulas_confirmadas: 0,
  16 |     aulas_concluidas: 0,
  17 |     denuncias_abertas: 0,
  18 |     volume_demo_confirmado: 0,
  19 |   });
  20 |   const [fila, setFila] = useState<AdminInstructorItem[]>([]);
  21 |   const [denuncias, setDenuncias] = useState<ComplaintItem[]>([]);
  22 |   const [auditoria, setAuditoria] = useState<AuditLog[]>([]);
  23 |   const [loading, setLoading] = useState(true);
  24 |   const [error, setError] = useState<string | null>(null);
  25 | 
  26 |   useEffect(() => {
  27 |     async function load() {
  28 |       setLoading(true);
  29 |       try {
  30 |         const res = await adminService.dashboard();
  31 |         setIndicadores(res.indicadores);
  32 |         setFila(res.fila_validacao);
  33 |         setDenuncias(res.denuncias_recentes);
  34 |         setAuditoria(res.auditoria_recente);
  35 |         setError(null);
  36 |       } catch {
  37 |         setError('Erro ao carregar o painel administrativo.');
  38 |       } finally {
  39 |         setLoading(false);
  40 |       }
  41 |     }
  42 |     load();
  43 |   }, []);
  44 | 
  45 |   return (
  46 |     <AppShell sectionTitle="Visão geral">
  47 |       <div className="stack">
  48 |         <div className="row between">
  49 |           <div>
  50 |             <h1>Visão geral</h1>
  51 |             <p className="muted" style={{ marginTop: 4 }}>
  52 |               Acompanhe cadastros profissionais, denúncias e auditoria da plataforma AutoConecta.
  53 |             </p>
  54 |           </div>
  55 |           <Link to="/admin/validacao" className="btn">
  56 |             Analisar cadastros
  57 |           </Link>
  58 |         </div>
  59 | 
  60 |         <ErrorBanner message={error} />
  61 | 
  62 |         {loading ? (
  63 |           <LoadingState message="Carregando indicadores administrativos..." />
  64 |         ) : (
  65 |           <>
  66 |             <div className="grid g4">
  67 |               <div className="panel">
  68 |                 <div className="muted">Instrutores ativos</div>
  69 |                 <div className="metric">{indicadores.instrutores_ativos}</div>
  70 |                 <small>Aprovados com autorização válida</small>
  71 |               </div>
  72 |               <div className="panel">
  73 |                 <div className="muted">Aguardando análise</div>
  74 |                 <div className="metric yellow">{indicadores.instrutores_pendentes}</div>
  75 |                 <small>Credenciais pendentes ou correção</small>
  76 |               </div>
  77 |               <div className="panel">
  78 |                 <div className="muted">Aulas confirmadas / concluídas</div>
  79 |                 <div className="metric">
  80 |                   {indicadores.aulas_confirmadas} / {indicadores.aulas_concluidas}
  81 |                 </div>
  82 |                 <small>Agendamentos registrados no MySQL</small>
  83 |               </div>
  84 |               <div className="panel">
  85 |                 <div className="muted">Denúncias abertas</div>
  86 |                 <div className="metric">{indicadores.denuncias_abertas}</div>
  87 |                 <small>Aguardando encaminhamento</small>
  88 |               </div>
  89 |             </div>
  90 | 
  91 |             <div className="grid g-asym">
  92 |               <div className="panel stack-sm">
  93 |                 <div className="row between">
  94 |                   <h2>Validação profissional</h2>
  95 |                   <Link to="/admin/validacao" className="yellow" style={{ fontSize: 13 }}>
  96 |                     Ver todos ›
  97 |                   </Link>
  98 |                 </div>
  99 |                 <small>Cadastros que exigem revisão documental (US14).</small>
 100 |                 {fila.length === 0 ? (
 101 |                   <p className="muted" style={{ marginTop: 10 }}>
 102 |                     Nenhum instrutor pendente na fila de validação.
 103 |                   </p>
 104 |                 ) : (
 105 |                   <div className="table-wrapper" tabIndex={0}>
 106 |                     <table className="table">
 107 |                       <thead>
 108 |                         <tr>
 109 |                           <th scope="col">Instrutor</th>
 110 |                           <th scope="col">Docs</th>
 111 |                           <th scope="col">Situação</th>
 112 |                           <th scope="col">Ação</th>
 113 |                         </tr>
 114 |                       </thead>
 115 |                       <tbody>
 116 |                         {fila.map((inst) => (
 117 |                           <tr key={inst.id}>
 118 |                             <td>
 119 |                               <div className="row">
 120 |                                 <span className="avatar">{getInitials(inst.nome)}</span>
 121 |                                 <div>
 122 |                                   <strong>{inst.nome}</strong>
 123 |                                   <br />
 124 |                                   <small>
 125 |                                     {inst.municipio} – {inst.uf}
 126 |                                   </small>
 127 |                                 </div>
 128 |                               </div>
 129 |                             </td>
 130 |                             <td>{inst.total_documentos}</td>
 131 |                             <td>
 132 |                               <StatusBadge status={inst.status_validacao} />
 133 |                             </td>
 134 |                             <td>
 135 |                               <Link to="/admin/validacao" className="btn btn-outline btn-sm">
 136 |                                 Analisar
 137 |                               </Link>
 138 |                             </td>
 139 |                           </tr>
 140 |                         ))}
 141 |                       </tbody>
 142 |                     </table>
 143 |                   </div>
 144 |                 )}
 145 |               </div>
 146 | 
 147 |               <div className="panel stack-sm">
 148 |                 <div className="row between">
 149 |                   <h2>Ocorrências</h2>
 150 |                   <Link to="/admin/denuncias" className="yellow" style={{ fontSize: 13 }}>
 151 |                     Gerenciar ›
 152 |                   </Link>
 153 |                 </div>
 154 |                 <small>Denúncias em acompanhamento (US16).</small>
 155 |                 <div className="line" />
 156 |                 {denuncias.length === 0 ? (
 157 |                   <p className="muted">Nenhuma denúncia registrada.</p>
 158 |                 ) : (
 159 |                   denuncias.slice(0, 3).map((d) => (
 160 |                     <div key={d.id} className="panel-compact stack-sm">
 161 |                       <div className="row between">
 162 |                         <strong>#D-{String(d.id).padStart(3, '0')}</strong>
 163 |                         <StatusBadge status={d.status} />
 164 |                       </div>
 165 |                       <p style={{ fontSize: 13 }}>{d.motivo}</p>
 166 |                       <small>
 167 |                         Autor: {d.autor_nome}
 168 |                         {d.agendamento_id ? ` • Aula #${d.agendamento_id}` : ''}
 169 |                       </small>
 170 |                     </div>
 171 |                   ))
 172 |                 )}
 173 |               </div>
 174 |             </div>
 175 | 
 176 |             <div className="panel stack-sm">
 177 |               <div className="row between">
 178 |                 <h2>Atividade recente (Auditoria)</h2>
 179 |                 <Link to="/admin/auditoria" className="yellow" style={{ fontSize: 13 }}>
 180 |                   Consultar auditoria ›
 181 |                 </Link>
 182 |               </div>
 183 |               <div className="table-wrapper" tabIndex={0}>
 184 |                 <table className="table">
 185 |                   <thead>
 186 |                     <tr>
 187 |                       <th scope="col">Ação</th>
 188 |                       <th scope="col">Responsável</th>
 189 |                       <th scope="col">Referência</th>
 190 |                       <th scope="col">Data / hora</th>
 191 |                     </tr>
 192 |                   </thead>
 193 |                   <tbody>
 194 |                     {auditoria.map((log) => (
 195 |                       <tr key={log.id}>
 196 |                         <td>
 197 |                           <strong>{log.acao}</strong>
 198 |                           <br />
 199 |                           <small>{log.detalhes}</small>
 200 |                         </td>
 201 |                         <td>{log.responsavel_nome}</td>
 202 |                         <td>
 203 |                           {log.entidade} #{log.entidade_id}
 204 |                         </td>
 205 |                         <td className="number">{formatDateTime(log.data_hora)}</td>
 206 |                       </tr>
 207 |                     ))}
 208 |                   </tbody>
 209 |                 </table>
 210 |               </div>
 211 |             </div>
 212 |           </>
 213 |         )}
 214 |       </div>
 215 |     </AppShell>
 216 |   );
 217 | }
 218 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `react-router-dom` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../services/admin.service` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../components/StatusBadge` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 9:** Linha em branco para separação visual entre blocos.
- **Linha 10:** Declara função ou componente funcional React reutilizável.
- **Linha 11:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutores_ativos: 0,`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutores_pendentes: 0,`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`total_candidatos: 0,`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aulas_confirmadas: 0,`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aulas_concluidas: 0,`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`denuncias_abertas: 0,`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`volume_demo_confirmado: 0,`).
- **Linha 19:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 20:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 21:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 22:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 23:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 24:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 25:** Linha em branco para separação visual entre blocos.
- **Linha 26:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 27:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 29:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 30:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setIndicadores(res.indicadores);`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setFila(res.fila_validacao);`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setDenuncias(res.denuncias_recentes);`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setAuditoria(res.auditoria_recente);`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 36:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao carregar o painel administrativo.');`).
- **Linha 38:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 40:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 41:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`load();`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, []);`).
- **Linha 44:** Linha em branco para separação visual entre blocos.
- **Linha 45:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 46:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Visão geral">`).
- **Linha 47:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 48:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 49:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 50:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Visão geral</h1>`).
- **Linha 51:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Acompanhe cadastros profissionais, denúncias e auditoria da plataforma AutoConec`).
- **Linha 53:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 54:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 55:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/admin/validacao" className="btn">`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Analisar cadastros`).
- **Linha 57:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 58:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 59:** Linha em branco para separação visual entre blocos.
- **Linha 60:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 61:** Linha em branco para separação visual entre blocos.
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 63:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando indicadores administrativos..." />`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 65:** Elemento JSX estruturando a interface semântica e acessível do componente (`<>`).
- **Linha 66:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g4">`).
- **Linha 67:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 68:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="muted">Instrutores ativos</div>`).
- **Linha 69:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="metric">{indicadores.instrutores_ativos}</div>`).
- **Linha 70:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Aprovados com autorização válida</small>`).
- **Linha 71:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 72:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 73:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="muted">Aguardando análise</div>`).
- **Linha 74:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="metric yellow">{indicadores.instrutores_pendentes}</div>`).
- **Linha 75:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Credenciais pendentes ou correção</small>`).
- **Linha 76:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 77:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 78:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="muted">Aulas confirmadas / concluídas</div>`).
- **Linha 79:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="metric">`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{indicadores.aulas_confirmadas} / {indicadores.aulas_concluidas}`).
- **Linha 81:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 82:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Agendamentos registrados no MySQL</small>`).
- **Linha 83:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 84:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 85:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="muted">Denúncias abertas</div>`).
- **Linha 86:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="metric">{indicadores.denuncias_abertas}</div>`).
- **Linha 87:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Aguardando encaminhamento</small>`).
- **Linha 88:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 89:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 90:** Linha em branco para separação visual entre blocos.
- **Linha 91:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g-asym">`).
- **Linha 92:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack-sm">`).
- **Linha 93:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 94:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Validação profissional</h2>`).
- **Linha 95:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/admin/validacao" className="yellow" style={{ fontSize: 13 }}>`).
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Ver todos ›`).
- **Linha 97:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 98:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 99:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Cadastros que exigem revisão documental (US14).</small>`).
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{fila.length === 0 ? (`).
- **Linha 101:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 10 }}>`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Nenhum instrutor pendente na fila de validação.`).
- **Linha 103:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 105:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="table-wrapper" tabIndex={0}>`).
- **Linha 106:** Elemento JSX estruturando a interface semântica e acessível do componente (`<table className="table">`).
- **Linha 107:** Elemento JSX estruturando a interface semântica e acessível do componente (`<thead>`).
- **Linha 108:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr>`).
- **Linha 109:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Instrutor</th>`).
- **Linha 110:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Docs</th>`).
- **Linha 111:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Situação</th>`).
- **Linha 112:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Ação</th>`).
- **Linha 113:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 114:** Elemento JSX estruturando a interface semântica e acessível do componente (`</thead>`).
- **Linha 115:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tbody>`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{fila.map((inst) => (`).
- **Linha 117:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr key={inst.id}>`).
- **Linha 118:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 119:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 120:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="avatar">{getInitials(inst.nome)}</span>`).
- **Linha 121:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 122:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{inst.nome}</strong>`).
- **Linha 123:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 124:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 125:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{inst.municipio} – {inst.uf}`).
- **Linha 126:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 127:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 128:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 129:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 130:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>{inst.total_documentos}</td>`).
- **Linha 131:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 132:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge status={inst.status_validacao} />`).
- **Linha 133:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 134:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 135:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/admin/validacao" className="btn btn-outline btn-sm">`).
- **Linha 136:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Analisar`).
- **Linha 137:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 138:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 139:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 140:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 141:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tbody>`).
- **Linha 142:** Elemento JSX estruturando a interface semântica e acessível do componente (`</table>`).
- **Linha 143:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 145:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 146:** Linha em branco para separação visual entre blocos.
- **Linha 147:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack-sm">`).
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 149:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Ocorrências</h2>`).
- **Linha 150:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/admin/denuncias" className="yellow" style={{ fontSize: 13 }}>`).
- **Linha 151:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Gerenciar ›`).
- **Linha 152:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 153:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 154:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Denúncias em acompanhamento (US16).</small>`).
- **Linha 155:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="line" />`).
- **Linha 156:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{denuncias.length === 0 ? (`).
- **Linha 157:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">Nenhuma denúncia registrada.</p>`).
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 159:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`denuncias.slice(0, 3).map((d) => (`).
- **Linha 160:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div key={d.id} className="panel-compact stack-sm">`).
- **Linha 161:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 162:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>#D-{String(d.id).padStart(3, '0')}</strong>`).
- **Linha 163:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge status={d.status} />`).
- **Linha 164:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 165:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p style={{ fontSize: 13 }}>{d.motivo}</p>`).
- **Linha 166:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 167:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Autor: {d.autor_nome}`).
- **Linha 168:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{d.agendamento_id ? ` • Aula #${d.agendamento_id}` : ''}`).
- **Linha 169:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 170:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 171:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 173:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 174:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 175:** Linha em branco para separação visual entre blocos.
- **Linha 176:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack-sm">`).
- **Linha 177:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 178:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Atividade recente (Auditoria)</h2>`).
- **Linha 179:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/admin/auditoria" className="yellow" style={{ fontSize: 13 }}>`).
- **Linha 180:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Consultar auditoria ›`).
- **Linha 181:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 182:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 183:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="table-wrapper" tabIndex={0}>`).
- **Linha 184:** Elemento JSX estruturando a interface semântica e acessível do componente (`<table className="table">`).
- **Linha 185:** Elemento JSX estruturando a interface semântica e acessível do componente (`<thead>`).
- **Linha 186:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr>`).
- **Linha 187:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Ação</th>`).
- **Linha 188:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Responsável</th>`).
- **Linha 189:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Referência</th>`).
- **Linha 190:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Data / hora</th>`).
- **Linha 191:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 192:** Elemento JSX estruturando a interface semântica e acessível do componente (`</thead>`).
- **Linha 193:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tbody>`).
- **Linha 194:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{auditoria.map((log) => (`).
- **Linha 195:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr key={log.id}>`).
- **Linha 196:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 197:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{log.acao}</strong>`).
- **Linha 198:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 199:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>{log.detalhes}</small>`).
- **Linha 200:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 201:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>{log.responsavel_nome}</td>`).
- **Linha 202:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 203:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{log.entidade} #{log.entidade_id}`).
- **Linha 204:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 205:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td className="number">{formatDateTime(log.data_hora)}</td>`).
- **Linha 206:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 207:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 208:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tbody>`).
- **Linha 209:** Elemento JSX estruturando a interface semântica e acessível do componente (`</table>`).
- **Linha 210:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 211:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 212:** Elemento JSX estruturando a interface semântica e acessível do componente (`</>`).
- **Linha 213:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 214:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 215:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 216:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 217:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 218:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/admin/AdminPaymentsPage.tsx`

- **Caminho completo:** `frontend/src/pages/admin/AdminPaymentsPage.tsx`
- **Total de linhas:** 111
- **Finalidade:** Implementa tela administrativa (US14, US16, US17) restrita ao perfil ADMIN com decisões registradas em auditoria.
- **Dependências:** `react`, `../../components/AppShell`, `../../services/admin.service`, `../../types`, `../../utils/format`, `../../components/StatusBadge`, `../../components/Feedback`
- **Relação com outros arquivos:** Protegida por `ProtectedRoute`, utiliza `AppShell` e serviços de API correspondentes.
- **Regras de negócio relacionadas:** RN04 (pagamento demonstrativo via MockPaymentProvider com idempotência e cálculo no servidor).
- **Exemplo prático de utilização:** Acessível após login como INSTRUTOR ou ADMIN conforme rotas em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 9 | `AdminPaymentsPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 16 | `load` | Sim (`async`) | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useEffect, useState } from 'react';
   2 | import { AppShell } from '../../components/AppShell';
   3 | import { adminService } from '../../services/admin.service';
   4 | import { PaymentItem } from '../../types';
   5 | import { formatCurrency, formatDateTime, LABELS_MEIO_PAGAMENTO } from '../../utils/format';
   6 | import { StatusBadge } from '../../components/StatusBadge';
   7 | import { ErrorBanner, LoadingState } from '../../components/Feedback';
   8 | 
   9 | export function AdminPaymentsPage() {
  10 |   const [payments, setPayments] = useState<PaymentItem[]>([]);
  11 |   const [status, setStatus] = useState('');
  12 |   const [loading, setLoading] = useState(true);
  13 |   const [error, setError] = useState<string | null>(null);
  14 | 
  15 |   useEffect(() => {
  16 |     async function load() {
  17 |       setLoading(true);
  18 |       try {
  19 |         const res = await adminService.listPayments(status || undefined);
  20 |         setPayments(res.pagamentos);
  21 |         setError(null);
  22 |       } catch {
  23 |         setError('Erro ao carregar pagamentos demonstrativos.');
  24 |       } finally {
  25 |         setLoading(false);
  26 |       }
  27 |     }
  28 |     load();
  29 |   }, [status]);
  30 | 
  31 |   return (
  32 |     <AppShell sectionTitle="Pagamentos demonstrativos">
  33 |       <div className="stack">
  34 |         <div className="row between">
  35 |           <div>
  36 |             <h1>Pagamentos demonstrativos</h1>
  37 |             <p className="muted" style={{ marginTop: 4 }}>
  38 |               Transações simuladas processadas pelo MockPaymentProvider (RN04).
  39 |             </p>
  40 |           </div>
  41 |           <select
  42 |             aria-label="Filtrar pagamentos"
  43 |             value={status}
  44 |             onChange={(e) => setStatus(e.target.value)}
  45 |             style={{ width: 220 }}
  46 |           >
  47 |             <option value="">Todos os estados</option>
  48 |             <option value="AGUARDANDO_CONFIRMACAO">Aguardando confirmação</option>
  49 |             <option value="CONFIRMADO">Confirmado</option>
  50 |             <option value="RECUSADO">Recusado</option>
  51 |             <option value="CANCELADO">Cancelado</option>
  52 |             <option value="ESTORNADO">Estornado</option>
  53 |           </select>
  54 |         </div>
  55 | 
  56 |         <ErrorBanner message={error} />
  57 | 
  58 |         {loading ? (
  59 |           <LoadingState message="Carregando transações..." />
  60 |         ) : (
  61 |           <div className="panel">
  62 |             <div className="table-wrapper" tabIndex={0}>
  63 |               <table className="table">
  64 |                 <thead>
  65 |                   <tr>
  66 |                     <th scope="col">Transação</th>
  67 |                     <th scope="col">Participantes</th>
  68 |                     <th scope="col">Meio</th>
  69 |                     <th scope="col">Bruto / Taxa / Líquido</th>
  70 |                     <th scope="col">Estado</th>
  71 |                     <th scope="col">Data</th>
  72 |                   </tr>
  73 |                 </thead>
  74 |                 <tbody>
  75 |                   {payments.map((p) => (
  76 |                     <tr key={p.id}>
  77 |                       <td>
  78 |                         <code style={{ fontSize: 11 }}>{p.transacao_externa_id}</code>
  79 |                         <br />
  80 |                         <small>Aula #{p.agendamento_id}</small>
  81 |                       </td>
  82 |                       <td>
  83 |                         {p.candidato_nome}
  84 |                         <br />
  85 |                         <small>Instrutor: {p.instrutor_nome}</small>
  86 |                       </td>
  87 |                       <td>{LABELS_MEIO_PAGAMENTO[p.meio_pagamento] || p.meio_pagamento}</td>
  88 |                       <td className="number">
  89 |                         <strong>{formatCurrency(p.valor_total)}</strong>
  90 |                         <br />
  91 |                         <small>
  92 |                           Taxa {formatCurrency(p.taxa_plataforma)} • Líq.{' '}
  93 |                           {formatCurrency(p.valor_liquido)}
  94 |                         </small>
  95 |                       </td>
  96 |                       <td>
  97 |                         <StatusBadge status={p.status} />
  98 |                       </td>
  99 |                       <td className="number">{formatDateTime(p.criado_em)}</td>
 100 |                     </tr>
 101 |                   ))}
 102 |                 </tbody>
 103 |               </table>
 104 |             </div>
 105 |           </div>
 106 |         )}
 107 |       </div>
 108 |     </AppShell>
 109 |   );
 110 | }
 111 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../services/admin.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../components/StatusBadge` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 8:** Linha em branco para separação visual entre blocos.
- **Linha 9:** Declara função ou componente funcional React reutilizável.
- **Linha 10:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 11:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 12:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 13:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 16:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 18:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 19:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setPayments(res.pagamentos);`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 22:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao carregar pagamentos demonstrativos.');`).
- **Linha 24:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 26:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 27:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`load();`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [status]);`).
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 32:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Pagamentos demonstrativos">`).
- **Linha 33:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 34:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 35:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 36:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Pagamentos demonstrativos</h1>`).
- **Linha 37:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Transações simuladas processadas pelo MockPaymentProvider (RN04).`).
- **Linha 39:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 40:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 41:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aria-label="Filtrar pagamentos"`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={status}`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setStatus(e.target.value)}`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`style={{ width: 220 }}`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 47:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="">Todos os estados</option>`).
- **Linha 48:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="AGUARDANDO_CONFIRMACAO">Aguardando confirmação</option>`).
- **Linha 49:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="CONFIRMADO">Confirmado</option>`).
- **Linha 50:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="RECUSADO">Recusado</option>`).
- **Linha 51:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="CANCELADO">Cancelado</option>`).
- **Linha 52:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="ESTORNADO">Estornado</option>`).
- **Linha 53:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 54:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 55:** Linha em branco para separação visual entre blocos.
- **Linha 56:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 57:** Linha em branco para separação visual entre blocos.
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 59:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando transações..." />`).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 61:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 62:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="table-wrapper" tabIndex={0}>`).
- **Linha 63:** Elemento JSX estruturando a interface semântica e acessível do componente (`<table className="table">`).
- **Linha 64:** Elemento JSX estruturando a interface semântica e acessível do componente (`<thead>`).
- **Linha 65:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr>`).
- **Linha 66:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Transação</th>`).
- **Linha 67:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Participantes</th>`).
- **Linha 68:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Meio</th>`).
- **Linha 69:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Bruto / Taxa / Líquido</th>`).
- **Linha 70:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Estado</th>`).
- **Linha 71:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Data</th>`).
- **Linha 72:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 73:** Elemento JSX estruturando a interface semântica e acessível do componente (`</thead>`).
- **Linha 74:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tbody>`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{payments.map((p) => (`).
- **Linha 76:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr key={p.id}>`).
- **Linha 77:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 78:** Elemento JSX estruturando a interface semântica e acessível do componente (`<code style={{ fontSize: 11 }}>{p.transacao_externa_id}</code>`).
- **Linha 79:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 80:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Aula #{p.agendamento_id}</small>`).
- **Linha 81:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 82:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{p.candidato_nome}`).
- **Linha 84:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 85:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Instrutor: {p.instrutor_nome}</small>`).
- **Linha 86:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 87:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>{LABELS_MEIO_PAGAMENTO[p.meio_pagamento] || p.meio_pagamento}</td>`).
- **Linha 88:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td className="number">`).
- **Linha 89:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{formatCurrency(p.valor_total)}</strong>`).
- **Linha 90:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 91:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Taxa {formatCurrency(p.taxa_plataforma)} • Líq.{' '}`).
- **Linha 93:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{formatCurrency(p.valor_liquido)}`).
- **Linha 94:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 95:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 96:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 97:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge status={p.status} />`).
- **Linha 98:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 99:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td className="number">{formatDateTime(p.criado_em)}</td>`).
- **Linha 100:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 102:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tbody>`).
- **Linha 103:** Elemento JSX estruturando a interface semântica e acessível do componente (`</table>`).
- **Linha 104:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 105:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 107:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 108:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 109:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 110:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 111:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/admin/AdminUsersPage.tsx`

- **Caminho completo:** `frontend/src/pages/admin/AdminUsersPage.tsx`
- **Total de linhas:** 103
- **Finalidade:** Implementa tela administrativa (US14, US16, US17) restrita ao perfil ADMIN com decisões registradas em auditoria.
- **Dependências:** `react`, `../../components/AppShell`, `../../services/admin.service`, `../../types`, `../../utils/format`, `../../components/StatusBadge`, `../../components/Feedback`
- **Relação com outros arquivos:** Protegida por `ProtectedRoute`, utiliza `AppShell` e serviços de API correspondentes.
- **Regras de negócio relacionadas:** RN01 (aprovação administrativa), RN05/US17 (acesso exclusivo ADMIN) e trilha de auditoria imutável.
- **Exemplo prático de utilização:** Acessível após login como INSTRUTOR ou ADMIN conforme rotas em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 9 | `AdminUsersPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 16 | `load` | Sim (`async`) | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useEffect, useState } from 'react';
   2 | import { AppShell } from '../../components/AppShell';
   3 | import { adminService } from '../../services/admin.service';
   4 | import { UserProfile } from '../../types';
   5 | import { formatDateOnly } from '../../utils/format';
   6 | import { StatusBadge } from '../../components/StatusBadge';
   7 | import { ErrorBanner, LoadingState } from '../../components/Feedback';
   8 | 
   9 | export function AdminUsersPage() {
  10 |   const [users, setUsers] = useState<UserProfile[]>([]);
  11 |   const [perfil, setPerfil] = useState('');
  12 |   const [loading, setLoading] = useState(true);
  13 |   const [error, setError] = useState<string | null>(null);
  14 | 
  15 |   useEffect(() => {
  16 |     async function load() {
  17 |       setLoading(true);
  18 |       try {
  19 |         const res = await adminService.listUsers(perfil || undefined);
  20 |         setUsers(res.usuarios);
  21 |         setError(null);
  22 |       } catch {
  23 |         setError('Erro ao carregar lista de usuários.');
  24 |       } finally {
  25 |         setLoading(false);
  26 |       }
  27 |     }
  28 |     load();
  29 |   }, [perfil]);
  30 | 
  31 |   return (
  32 |     <AppShell sectionTitle="Usuários">
  33 |       <div className="stack">
  34 |         <div className="row between">
  35 |           <div>
  36 |             <h1>Usuários cadastrados</h1>
  37 |             <p className="muted" style={{ marginTop: 4 }}>
  38 |               Consulta geral de candidatos, instrutores e administradores.
  39 |             </p>
  40 |           </div>
  41 |           <select
  42 |             aria-label="Filtrar usuários por perfil"
  43 |             value={perfil}
  44 |             onChange={(e) => setPerfil(e.target.value)}
  45 |             style={{ width: 200 }}
  46 |           >
  47 |             <option value="">Todos os perfis</option>
  48 |             <option value="CANDIDATO">Candidatos</option>
  49 |             <option value="INSTRUTOR">Instrutores</option>
  50 |             <option value="ADMIN">Administradores</option>
  51 |           </select>
  52 |         </div>
  53 | 
  54 |         <ErrorBanner message={error} />
  55 | 
  56 |         {loading ? (
  57 |           <LoadingState message="Carregando usuários..." />
  58 |         ) : (
  59 |           <div className="panel">
  60 |             <div className="table-wrapper" tabIndex={0}>
  61 |               <table className="table">
  62 |                 <thead>
  63 |                   <tr>
  64 |                     <th scope="col">ID</th>
  65 |                     <th scope="col">Nome / E-mail</th>
  66 |                     <th scope="col">Perfil</th>
  67 |                     <th scope="col">Município</th>
  68 |                     <th scope="col">Situação</th>
  69 |                     <th scope="col">Cadastro</th>
  70 |                   </tr>
  71 |                 </thead>
  72 |                 <tbody>
  73 |                   {users.map((u) => (
  74 |                     <tr key={u.id}>
  75 |                       <td>#{u.id}</td>
  76 |                       <td>
  77 |                         <strong>{u.nome}</strong>
  78 |                         <br />
  79 |                         <small>{u.email}</small>
  80 |                       </td>
  81 |                       <td>
  82 |                         <span className="chip gray">{u.perfil}</span>
  83 |                       </td>
  84 |                       <td>
  85 |                         {u.municipio} – {u.uf}
  86 |                       </td>
  87 |                       <td>
  88 |                         <StatusBadge status={u.status_conta} />{' '}
  89 |                         {u.status_validacao && <StatusBadge status={u.status_validacao} />}
  90 |                       </td>
  91 |                       <td className="number">{formatDateOnly(u.criado_em)}</td>
  92 |                     </tr>
  93 |                   ))}
  94 |                 </tbody>
  95 |               </table>
  96 |             </div>
  97 |           </div>
  98 |         )}
  99 |       </div>
 100 |     </AppShell>
 101 |   );
 102 | }
 103 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../services/admin.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../components/StatusBadge` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 8:** Linha em branco para separação visual entre blocos.
- **Linha 9:** Declara função ou componente funcional React reutilizável.
- **Linha 10:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 11:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 12:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 13:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 16:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 18:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 19:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setUsers(res.usuarios);`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 22:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao carregar lista de usuários.');`).
- **Linha 24:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 26:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 27:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`load();`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [perfil]);`).
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 32:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Usuários">`).
- **Linha 33:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 34:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 35:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 36:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Usuários cadastrados</h1>`).
- **Linha 37:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Consulta geral de candidatos, instrutores e administradores.`).
- **Linha 39:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 40:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 41:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aria-label="Filtrar usuários por perfil"`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={perfil}`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setPerfil(e.target.value)}`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`style={{ width: 200 }}`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 47:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="">Todos os perfis</option>`).
- **Linha 48:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="CANDIDATO">Candidatos</option>`).
- **Linha 49:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="INSTRUTOR">Instrutores</option>`).
- **Linha 50:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="ADMIN">Administradores</option>`).
- **Linha 51:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 52:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 53:** Linha em branco para separação visual entre blocos.
- **Linha 54:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 55:** Linha em branco para separação visual entre blocos.
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 57:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando usuários..." />`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 59:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 60:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="table-wrapper" tabIndex={0}>`).
- **Linha 61:** Elemento JSX estruturando a interface semântica e acessível do componente (`<table className="table">`).
- **Linha 62:** Elemento JSX estruturando a interface semântica e acessível do componente (`<thead>`).
- **Linha 63:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr>`).
- **Linha 64:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">ID</th>`).
- **Linha 65:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Nome / E-mail</th>`).
- **Linha 66:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Perfil</th>`).
- **Linha 67:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Município</th>`).
- **Linha 68:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Situação</th>`).
- **Linha 69:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Cadastro</th>`).
- **Linha 70:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 71:** Elemento JSX estruturando a interface semântica e acessível do componente (`</thead>`).
- **Linha 72:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tbody>`).
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{users.map((u) => (`).
- **Linha 74:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr key={u.id}>`).
- **Linha 75:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>#{u.id}</td>`).
- **Linha 76:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 77:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{u.nome}</strong>`).
- **Linha 78:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 79:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>{u.email}</small>`).
- **Linha 80:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 81:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 82:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip gray">{u.perfil}</span>`).
- **Linha 83:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 84:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{u.municipio} – {u.uf}`).
- **Linha 86:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 87:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 88:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge status={u.status_conta} />{' '}`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{u.status_validacao && <StatusBadge status={u.status_validacao} />}`).
- **Linha 90:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 91:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td className="number">{formatDateOnly(u.criado_em)}</td>`).
- **Linha 92:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 93:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 94:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tbody>`).
- **Linha 95:** Elemento JSX estruturando a interface semântica e acessível do componente (`</table>`).
- **Linha 96:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 97:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 99:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 100:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 101:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 102:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 103:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/admin/AdminValidationPage.tsx`

- **Caminho completo:** `frontend/src/pages/admin/AdminValidationPage.tsx`
- **Total de linhas:** 224
- **Finalidade:** Implementa tela administrativa (US14, US16, US17) restrita ao perfil ADMIN com decisões registradas em auditoria.
- **Dependências:** `react`, `../../components/AppShell`, `../../services/admin.service`, `../../services/api`, `../../utils/format`, `../../components/StatusBadge`, `../../components/Modal`, `../../components/Feedback`
- **Relação com outros arquivos:** Protegida por `ProtectedRoute`, utiliza `AppShell` e serviços de API correspondentes.
- **Regras de negócio relacionadas:** RN01 (aprovação administrativa), RN05/US17 (acesso exclusivo ADMIN) e trilha de auditoria imutável.
- **Exemplo prático de utilização:** Acessível após login como INSTRUTOR ou ADMIN conforme rotas em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 10 | `AdminValidationPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 39 | `openAnalysis` | Não | `inst: AdminInstructorItem` | `inferido pelo TypeScript` |
| 45 | `handleSubmitDecision` | Sim (`async`) | `e: React.FormEvent` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useCallback, useEffect, useState } from 'react';
   2 | import { AppShell } from '../../components/AppShell';
   3 | import { adminService, AdminInstructorItem } from '../../services/admin.service';
   4 | import { ApiError } from '../../services/api';
   5 | import { formatCurrency, formatDateOnly, LABELS_TIPO_DOC } from '../../utils/format';
   6 | import { StatusBadge } from '../../components/StatusBadge';
   7 | import { Modal } from '../../components/Modal';
   8 | import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';
   9 | 
  10 | export function AdminValidationPage() {
  11 |   const [instructors, setInstructors] = useState<AdminInstructorItem[]>([]);
  12 |   const [statusFilter, setStatusFilter] = useState('');
  13 |   const [selected, setSelected] = useState<AdminInstructorItem | null>(null);
  14 |   const [decisaoStatus, setDecisaoStatus] = useState('APROVADO');
  15 |   const [justificativa, setJustificativa] = useState('');
  16 | 
  17 |   const [loading, setLoading] = useState(true);
  18 |   const [saving, setSaving] = useState(false);
  19 |   const [error, setError] = useState<string | null>(null);
  20 |   const [success, setSuccess] = useState<string | null>(null);
  21 | 
  22 |   const load = useCallback(async () => {
  23 |     setLoading(true);
  24 |     try {
  25 |       const res = await adminService.listInstructors(statusFilter || undefined);
  26 |       setInstructors(res.instrutores);
  27 |       setError(null);
  28 |     } catch {
  29 |       setError('Erro ao carregar fila de instrutores.');
  30 |     } finally {
  31 |       setLoading(false);
  32 |     }
  33 |   }, [statusFilter]);
  34 | 
  35 |   useEffect(() => {
  36 |     load();
  37 |   }, [load]);
  38 | 
  39 |   function openAnalysis(inst: AdminInstructorItem) {
  40 |     setSelected(inst);
  41 |     setDecisaoStatus(inst.status_validacao === 'PENDENTE' ? 'APROVADO' : inst.status_validacao);
  42 |     setJustificativa(inst.justificativa_validacao || '');
  43 |   }
  44 | 
  45 |   async function handleSubmitDecision(e: React.FormEvent) {
  46 |     e.preventDefault();
  47 |     if (!selected) return;
  48 |     setSaving(true);
  49 |     setError(null);
  50 |     setSuccess(null);
  51 |     try {
  52 |       await adminService.decideInstructor(selected.id, {
  53 |         status_validacao: decisaoStatus,
  54 |         justificativa: justificativa.trim(),
  55 |       });
  56 |       setSuccess(
  57 |         `Decisão (${decisaoStatus}) registrada na auditoria para o instrutor ${selected.nome}.`
  58 |       );
  59 |       setSelected(null);
  60 |       await load();
  61 |     } catch (err) {
  62 |       setError(err instanceof ApiError ? err.message : 'Erro ao registrar decisão.');
  63 |     } finally {
  64 |       setSaving(false);
  65 |     }
  66 |   }
  67 | 
  68 |   return (
  69 |     <AppShell sectionTitle="Validação profissional">
  70 |       <div className="stack">
  71 |         <div className="row between">
  72 |           <div>
  73 |             <h1>Validação profissional</h1>
  74 |             <p className="muted" style={{ marginTop: 4 }}>
  75 |               Analise credenciais, documentos privados e registre decisões auditadas (US14 / RN01).
  76 |             </p>
  77 |           </div>
  78 |           <select
  79 |             aria-label="Filtrar instrutores por situação"
  80 |             value={statusFilter}
  81 |             onChange={(e) => setStatusFilter(e.target.value)}
  82 |             style={{ width: 220 }}
  83 |           >
  84 |             <option value="">Todas as situações</option>
  85 |             <option value="PENDENTE">Pendente</option>
  86 |             <option value="CORRECAO_SOLICITADA">Correção solicitada</option>
  87 |             <option value="APROVADO">Aprovado</option>
  88 |             <option value="RECUSADO">Recusado</option>
  89 |           </select>
  90 |         </div>
  91 | 
  92 |         <div className="note">
  93 |           A aprovação nesta tela refere-se exclusivamente à validação cadastral interna no protótipo
  94 |           acadêmico AutoConecta e não representa credenciamento oficial emitido por órgãos de
  95 |           trânsito.
  96 |         </div>
  97 | 
  98 |         <ErrorBanner message={error} />
  99 |         <SuccessBanner message={success} />
 100 | 
 101 |         {loading ? (
 102 |           <LoadingState message="Carregando cadastros profissionais..." />
 103 |         ) : instructors.length === 0 ? (
 104 |           <EmptyState
 105 |             title="Nenhum instrutor encontrado"
 106 |             description="Não existem instrutores no filtro selecionado."
 107 |           />
 108 |         ) : (
 109 |           <div className="stack">
 110 |             {instructors.map((inst) => (
 111 |               <article key={inst.id} className="panel stack-sm">
 112 |                 <div className="row between">
 113 |                   <div>
 114 |                     <div className="row" style={{ gap: 8 }}>
 115 |                       <strong>
 116 |                         #I-{String(inst.id).padStart(3, '0')} • {inst.nome}
 117 |                       </strong>
 118 |                       <StatusBadge status={inst.status_validacao} />
 119 |                     </div>
 120 |                     <small>
 121 |                       {inst.email} • {inst.municipio} – {inst.uf} • {formatCurrency(inst.preco_hora)}
 122 |                       /h
 123 |                     </small>
 124 |                   </div>
 125 |                   <button
 126 |                     type="button"
 127 |                     className="btn btn-sm"
 128 |                     onClick={() => openAnalysis(inst)}
 129 |                   >
 130 |                     Analisar / Decidir
 131 |                   </button>
 132 |                 </div>
 133 | 
 134 |                 <div className="row" style={{ gap: 16 }}>
 135 |                   <small>
 136 |                     Autorização demo: <strong>{inst.autorizacao_numero || 'Não informada'}</strong>
 137 |                   </small>
 138 |                   <small>
 139 |                     Validade: <strong>{formatDateOnly(inst.autorizacao_validade)}</strong>
 140 |                   </small>
 141 |                   <small>Documentos enviados: {inst.documentos.length}</small>
 142 |                 </div>
 143 | 
 144 |                 {inst.documentos.length > 0 && (
 145 |                   <div className="row" style={{ gap: 8 }}>
 146 |                     {inst.documentos.map((doc) => (
 147 |                       <a
 148 |                         key={doc.id}
 149 |                         href={`/api/documentos/${doc.id}/download`}
 150 |                         target="_blank"
 151 |                         rel="noreferrer"
 152 |                         className="btn btn-outline btn-sm"
 153 |                       >
 154 |                         {LABELS_TIPO_DOC[doc.tipo] || doc.tipo} ({doc.nome_original})
 155 |                       </a>
 156 |                     ))}
 157 |                   </div>
 158 |                 )}
 159 | 
 160 |                 {inst.justificativa_validacao && (
 161 |                   <small className="muted">
 162 |                     Último parecer: <em>{inst.justificativa_validacao}</em>
 163 |                   </small>
 164 |                 )}
 165 |               </article>
 166 |             ))}
 167 |           </div>
 168 |         )}
 169 | 
 170 |         <Modal
 171 |           open={Boolean(selected)}
 172 |           title={`Análise profissional — ${selected?.nome || ''}`}
 173 |           onClose={() => setSelected(null)}
 174 |         >
 175 |           <form onSubmit={handleSubmitDecision} className="stack">
 176 |             <div className="form-group">
 177 |               <label className="form-label" htmlFor="adm-status">
 178 |                 Decisão administrativa *
 179 |               </label>
 180 |               <select
 181 |                 id="adm-status"
 182 |                 value={decisaoStatus}
 183 |                 onChange={(e) => setDecisaoStatus(e.target.value)}
 184 |               >
 185 |                 <option value="APROVADO">Aprovar instrutor (libera agendamentos RN01)</option>
 186 |                 <option value="CORRECAO_SOLICITADA">Solicitar correções documentais</option>
 187 |                 <option value="RECUSADO">Recusar cadastro</option>
 188 |                 <option value="PENDENTE">Retornar para pendente</option>
 189 |               </select>
 190 |             </div>
 191 | 
 192 |             <div className="form-group">
 193 |               <label className="form-label" htmlFor="adm-just">
 194 |                 Justificativa da decisão * (registrada em auditoria)
 195 |               </label>
 196 |               <textarea
 197 |                 id="adm-just"
 198 |                 required
 199 |                 minLength={5}
 200 |                 placeholder="Informe o motivo da aprovação, solicitação de correção ou recusa..."
 201 |                 value={justificativa}
 202 |                 onChange={(e) => setJustificativa(e.target.value)}
 203 |               />
 204 |             </div>
 205 | 
 206 |             <div className="row">
 207 |               <button type="submit" className="btn" disabled={saving}>
 208 |                 {saving ? 'Salvando decisão...' : 'Confirmar decisão'}
 209 |               </button>
 210 |               <button
 211 |                 type="button"
 212 |                 className="btn btn-outline"
 213 |                 onClick={() => setSelected(null)}
 214 |               >
 215 |                 Cancelar
 216 |               </button>
 217 |             </div>
 218 |           </form>
 219 |         </Modal>
 220 |       </div>
 221 |     </AppShell>
 222 |   );
 223 | }
 224 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../services/admin.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../services/api` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../components/StatusBadge` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../components/Modal` para uso neste arquivo.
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
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setInstructors(res.instrutores);`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 28:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao carregar fila de instrutores.');`).
- **Linha 30:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 32:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [statusFilter]);`).
- **Linha 34:** Linha em branco para separação visual entre blocos.
- **Linha 35:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`load();`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [load]);`).
- **Linha 38:** Linha em branco para separação visual entre blocos.
- **Linha 39:** Declara função ou componente funcional React reutilizável.
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSelected(inst);`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setDecisaoStatus(inst.status_validacao === 'PENDENTE' ? 'APROVADO' : inst.status`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setJustificativa(inst.justificativa_validacao || '');`).
- **Linha 43:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 44:** Linha em branco para separação visual entre blocos.
- **Linha 45:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 47:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSaving(true);`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 51:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 52:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_validacao: decisaoStatus,`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa: justificativa.trim(),`).
- **Linha 55:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(`).
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``Decisão (${decisaoStatus}) registrada na auditoria para o instrutor ${selected.`).
- **Linha 58:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSelected(null);`).
- **Linha 60:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 61:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao registrar decisão.');`).
- **Linha 63:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSaving(false);`).
- **Linha 65:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 66:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 67:** Linha em branco para separação visual entre blocos.
- **Linha 68:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 69:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Validação profissional">`).
- **Linha 70:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 71:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 72:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 73:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Validação profissional</h1>`).
- **Linha 74:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Analise credenciais, documentos privados e registre decisões auditadas (US14 / R`).
- **Linha 76:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 77:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 78:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aria-label="Filtrar instrutores por situação"`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={statusFilter}`).
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setStatusFilter(e.target.value)}`).
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`style={{ width: 220 }}`).
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 84:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="">Todas as situações</option>`).
- **Linha 85:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="PENDENTE">Pendente</option>`).
- **Linha 86:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="CORRECAO_SOLICITADA">Correção solicitada</option>`).
- **Linha 87:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="APROVADO">Aprovado</option>`).
- **Linha 88:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="RECUSADO">Recusado</option>`).
- **Linha 89:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 90:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 91:** Linha em branco para separação visual entre blocos.
- **Linha 92:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="note">`).
- **Linha 93:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`A aprovação nesta tela refere-se exclusivamente à validação cadastral interna no`).
- **Linha 94:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acadêmico AutoConecta e não representa credenciamento oficial emitido por órgãos`).
- **Linha 95:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`trânsito.`).
- **Linha 96:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 97:** Linha em branco para separação visual entre blocos.
- **Linha 98:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 99:** Elemento JSX estruturando a interface semântica e acessível do componente (`<SuccessBanner message={success} />`).
- **Linha 100:** Linha em branco para separação visual entre blocos.
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 102:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando cadastros profissionais..." />`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : instructors.length === 0 ? (`).
- **Linha 104:** Elemento JSX estruturando a interface semântica e acessível do componente (`<EmptyState`).
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title="Nenhum instrutor encontrado"`).
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`description="Não existem instrutores no filtro selecionado."`).
- **Linha 107:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 109:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 110:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{instructors.map((inst) => (`).
- **Linha 111:** Elemento JSX estruturando a interface semântica e acessível do componente (`<article key={inst.id} className="panel stack-sm">`).
- **Linha 112:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 113:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 114:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" style={{ gap: 8 }}>`).
- **Linha 115:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`#I-{String(inst.id).padStart(3, '0')} • {inst.nome}`).
- **Linha 117:** Elemento JSX estruturando a interface semântica e acessível do componente (`</strong>`).
- **Linha 118:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge status={inst.status_validacao} />`).
- **Linha 119:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 120:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 121:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{inst.email} • {inst.municipio} – {inst.uf} • {formatCurrency(inst.preco_hora)}`).
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`/h`).
- **Linha 123:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 124:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 125:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 126:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-sm"`).
- **Linha 128:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => openAnalysis(inst)}`).
- **Linha 129:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 130:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Analisar / Decidir`).
- **Linha 131:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 132:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 133:** Linha em branco para separação visual entre blocos.
- **Linha 134:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" style={{ gap: 16 }}>`).
- **Linha 135:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 136:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Autorização demo: <strong>{inst.autorizacao_numero || 'Não informada'}</strong>`).
- **Linha 137:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 138:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 139:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Validade: <strong>{formatDateOnly(inst.autorizacao_validade)}</strong>`).
- **Linha 140:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 141:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Documentos enviados: {inst.documentos.length}</small>`).
- **Linha 142:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 143:** Linha em branco para separação visual entre blocos.
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{inst.documentos.length > 0 && (`).
- **Linha 145:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" style={{ gap: 8 }}>`).
- **Linha 146:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{inst.documentos.map((doc) => (`).
- **Linha 147:** Elemento JSX estruturando a interface semântica e acessível do componente (`<a`).
- **Linha 148:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`key={doc.id}`).
- **Linha 149:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`href={`/api/documentos/${doc.id}/download`}`).
- **Linha 150:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`target="_blank"`).
- **Linha 151:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`rel="noreferrer"`).
- **Linha 152:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-outline btn-sm"`).
- **Linha 153:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 154:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{LABELS_TIPO_DOC[doc.tipo] || doc.tipo} ({doc.nome_original})`).
- **Linha 155:** Elemento JSX estruturando a interface semântica e acessível do componente (`</a>`).
- **Linha 156:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 157:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 159:** Linha em branco para separação visual entre blocos.
- **Linha 160:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{inst.justificativa_validacao && (`).
- **Linha 161:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small className="muted">`).
- **Linha 162:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Último parecer: <em>{inst.justificativa_validacao}</em>`).
- **Linha 163:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 164:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 165:** Elemento JSX estruturando a interface semântica e acessível do componente (`</article>`).
- **Linha 166:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 167:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 168:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 169:** Linha em branco para separação visual entre blocos.
- **Linha 170:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Modal`).
- **Linha 171:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`open={Boolean(selected)}`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title={`Análise profissional — ${selected?.nome || ''}`}`).
- **Linha 173:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClose={() => setSelected(null)}`).
- **Linha 174:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 175:** Elemento JSX estruturando a interface semântica e acessível do componente (`<form onSubmit={handleSubmitDecision} className="stack">`).
- **Linha 176:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 177:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="adm-status">`).
- **Linha 178:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Decisão administrativa *`).
- **Linha 179:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 180:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 181:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="adm-status"`).
- **Linha 182:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={decisaoStatus}`).
- **Linha 183:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setDecisaoStatus(e.target.value)}`).
- **Linha 184:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 185:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="APROVADO">Aprovar instrutor (libera agendamentos RN01)</opti`).
- **Linha 186:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="CORRECAO_SOLICITADA">Solicitar correções documentais</option`).
- **Linha 187:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="RECUSADO">Recusar cadastro</option>`).
- **Linha 188:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="PENDENTE">Retornar para pendente</option>`).
- **Linha 189:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 190:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 191:** Linha em branco para separação visual entre blocos.
- **Linha 192:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 193:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="adm-just">`).
- **Linha 194:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Justificativa da decisão * (registrada em auditoria)`).
- **Linha 195:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 196:** Elemento JSX estruturando a interface semântica e acessível do componente (`<textarea`).
- **Linha 197:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="adm-just"`).
- **Linha 198:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 199:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`minLength={5}`).
- **Linha 200:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Informe o motivo da aprovação, solicitação de correção ou recusa...`).
- **Linha 201:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={justificativa}`).
- **Linha 202:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setJustificativa(e.target.value)}`).
- **Linha 203:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 204:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 205:** Linha em branco para separação visual entre blocos.
- **Linha 206:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 207:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="submit" className="btn" disabled={saving}>`).
- **Linha 208:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{saving ? 'Salvando decisão...' : 'Confirmar decisão'}`).
- **Linha 209:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 210:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 211:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 212:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-outline"`).
- **Linha 213:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => setSelected(null)}`).
- **Linha 214:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 215:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Cancelar`).
- **Linha 216:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 217:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 218:** Elemento JSX estruturando a interface semântica e acessível do componente (`</form>`).
- **Linha 219:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Modal>`).
- **Linha 220:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 221:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 222:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 223:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 224:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/instrutor/InstructorAvailabilityPage.tsx`

- **Caminho completo:** `frontend/src/pages/instrutor/InstructorAvailabilityPage.tsx`
- **Total de linhas:** 203
- **Finalidade:** Implementa tela operacional do módulo do Instrutor (US08–US13, US15), conectada ao banco MySQL.
- **Dependências:** `react`, `../../components/AppShell`, `../../services/instructor.service`, `../../types`, `../../services/api`, `../../utils/format`, `../../components/Feedback`
- **Relação com outros arquivos:** Protegida por `ProtectedRoute`, utiliza `AppShell` e serviços de API correspondentes.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Acessível após login como INSTRUTOR ou ADMIN conforme rotas em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 9 | `InstructorAvailabilityPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 38 | `handleCreate` | Sim (`async`) | `e: React.FormEvent` | `inferido pelo TypeScript` |
| 60 | `handleDelete` | Sim (`async`) | `id: number` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useCallback, useEffect, useState } from 'react';
   2 | import { AppShell } from '../../components/AppShell';
   3 | import { instructorService } from '../../services/instructor.service';
   4 | import { Availability } from '../../types';
   5 | import { ApiError } from '../../services/api';
   6 | import { DIAS_SEMANA } from '../../utils/format';
   7 | import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';
   8 | 
   9 | export function InstructorAvailabilityPage() {
  10 |   const [items, setItems] = useState<Availability[]>([]);
  11 |   const [diaSemana, setDiaSemana] = useState('1');
  12 |   const [horaInicio, setHoraInicio] = useState('08:00');
  13 |   const [horaFim, setHoraFim] = useState('12:00');
  14 |   const [regiao, setRegiao] = useState('');
  15 | 
  16 |   const [loading, setLoading] = useState(true);
  17 |   const [saving, setSaving] = useState(false);
  18 |   const [error, setError] = useState<string | null>(null);
  19 |   const [success, setSuccess] = useState<string | null>(null);
  20 | 
  21 |   const load = useCallback(async () => {
  22 |     setLoading(true);
  23 |     try {
  24 |       const res = await instructorService.listAvailabilities();
  25 |       setItems(res.disponibilidades);
  26 |       setError(null);
  27 |     } catch {
  28 |       setError('Erro ao carregar horários configurados.');
  29 |     } finally {
  30 |       setLoading(false);
  31 |     }
  32 |   }, []);
  33 | 
  34 |   useEffect(() => {
  35 |     load();
  36 |   }, [load]);
  37 | 
  38 |   async function handleCreate(e: React.FormEvent) {
  39 |     e.preventDefault();
  40 |     setSaving(true);
  41 |     setError(null);
  42 |     setSuccess(null);
  43 |     try {
  44 |       await instructorService.createAvailability({
  45 |         dia_semana: Number(diaSemana),
  46 |         hora_inicio: horaInicio,
  47 |         hora_fim: horaFim,
  48 |         regiao_atendimento: regiao.trim() || undefined,
  49 |       });
  50 |       setSuccess('Janela de disponibilidade adicionada!');
  51 |       setRegiao('');
  52 |       await load();
  53 |     } catch (err) {
  54 |       setError(err instanceof ApiError ? err.message : 'Erro ao criar disponibilidade.');
  55 |     } finally {
  56 |       setSaving(false);
  57 |     }
  58 |   }
  59 | 
  60 |   async function handleDelete(id: number) {
  61 |     setError(null);
  62 |     setSuccess(null);
  63 |     try {
  64 |       await instructorService.deleteAvailability(id);
  65 |       setSuccess('Janela removida com sucesso.');
  66 |       await load();
  67 |     } catch (err) {
  68 |       setError(err instanceof ApiError ? err.message : 'Erro ao remover disponibilidade.');
  69 |     }
  70 |   }
  71 | 
  72 |   return (
  73 |     <AppShell sectionTitle="Disponibilidade">
  74 |       <div className="stack">
  75 |         <div>
  76 |           <h1>Minha disponibilidade</h1>
  77 |           <p className="muted" style={{ marginTop: 4 }}>
  78 |             Defina os dias e intervalos disponíveis para receber alunos. Alterações que invalidem
  79 |             aulas confirmadas são bloqueadas automaticamente (US10).
  80 |           </p>
  81 |         </div>
  82 | 
  83 |         <ErrorBanner message={error} />
  84 |         <SuccessBanner message={success} />
  85 | 
  86 |         <div className="grid g-asym">
  87 |           <div className="panel stack">
  88 |             <h2>Horários configurados ({items.length})</h2>
  89 |             {loading ? (
  90 |               <LoadingState message="Carregando horários..." />
  91 |             ) : items.length === 0 ? (
  92 |               <EmptyState
  93 |                 title="Nenhuma disponibilidade cadastrada"
  94 |                 description="Adicione pelo menos uma janela semanal no formulário ao lado."
  95 |               />
  96 |             ) : (
  97 |               <div className="table-wrapper" tabIndex={0}>
  98 |                 <table className="table">
  99 |                   <thead>
 100 |                     <tr>
 101 |                       <th scope="col">Dia da semana</th>
 102 |                       <th scope="col">Horário</th>
 103 |                       <th scope="col">Região</th>
 104 |                       <th scope="col">Ação</th>
 105 |                     </tr>
 106 |                   </thead>
 107 |                   <tbody>
 108 |                     {items.map((item) => (
 109 |                       <tr key={item.id}>
 110 |                         <td>
 111 |                           <strong>{DIAS_SEMANA[item.dia_semana]}</strong>
 112 |                         </td>
 113 |                         <td className="number">
 114 |                           {item.hora_inicio} – {item.hora_fim}
 115 |                         </td>
 116 |                         <td>{item.regiao_atendimento || 'Região padrão'}</td>
 117 |                         <td>
 118 |                           <button
 119 |                             type="button"
 120 |                             className="btn btn-danger btn-sm"
 121 |                             onClick={() => handleDelete(item.id)}
 122 |                           >
 123 |                             Remover
 124 |                           </button>
 125 |                         </td>
 126 |                       </tr>
 127 |                     ))}
 128 |                   </tbody>
 129 |                 </table>
 130 |               </div>
 131 |             )}
 132 |           </div>
 133 | 
 134 |           <form onSubmit={handleCreate} className="panel stack" style={{ alignSelf: 'start' }}>
 135 |             <h2>Adicionar intervalo</h2>
 136 |             <div className="form-group">
 137 |               <label className="form-label" htmlFor="disp-dia">
 138 |                 Dia da semana
 139 |               </label>
 140 |               <select
 141 |                 id="disp-dia"
 142 |                 value={diaSemana}
 143 |                 onChange={(e) => setDiaSemana(e.target.value)}
 144 |               >
 145 |                 {DIAS_SEMANA.map((label, idx) => (
 146 |                   <option key={label} value={String(idx)}>
 147 |                     {label}
 148 |                   </option>
 149 |                 ))}
 150 |               </select>
 151 |             </div>
 152 | 
 153 |             <div className="grid g2">
 154 |               <div className="form-group">
 155 |                 <label className="form-label" htmlFor="disp-ini">
 156 |                   Hora inicial
 157 |                 </label>
 158 |                 <input
 159 |                   id="disp-ini"
 160 |                   type="time"
 161 |                   required
 162 |                   value={horaInicio}
 163 |                   onChange={(e) => setHoraInicio(e.target.value)}
 164 |                 />
 165 |               </div>
 166 | 
 167 |               <div className="form-group">
 168 |                 <label className="form-label" htmlFor="disp-fim">
 169 |                   Hora final
 170 |                 </label>
 171 |                 <input
 172 |                   id="disp-fim"
 173 |                   type="time"
 174 |                   required
 175 |                   value={horaFim}
 176 |                   onChange={(e) => setHoraFim(e.target.value)}
 177 |                 />
 178 |               </div>
 179 |             </div>
 180 | 
 181 |             <div className="form-group">
 182 |               <label className="form-label" htmlFor="disp-reg">
 183 |                 Região de atendimento (opcional)
 184 |               </label>
 185 |               <input
 186 |                 id="disp-reg"
 187 |                 type="text"
 188 |                 placeholder="Ex.: Centro e zona sul"
 189 |                 value={regiao}
 190 |                 onChange={(e) => setRegiao(e.target.value)}
 191 |               />
 192 |             </div>
 193 | 
 194 |             <button type="submit" className="btn" disabled={saving}>
 195 |               {saving ? 'Salvando...' : 'Salvar disponibilidade'}
 196 |             </button>
 197 |           </form>
 198 |         </div>
 199 |       </div>
 200 |     </AppShell>
 201 |   );
 202 | }
 203 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../services/instructor.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../services/api` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 8:** Linha em branco para separação visual entre blocos.
- **Linha 9:** Declara função ou componente funcional React reutilizável.
- **Linha 10:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 11:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 12:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 13:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 14:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 15:** Linha em branco para separação visual entre blocos.
- **Linha 16:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 17:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 18:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 19:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 20:** Linha em branco para separação visual entre blocos.
- **Linha 21:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 23:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 24:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setItems(res.disponibilidades);`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 27:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao carregar horários configurados.');`).
- **Linha 29:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 31:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, []);`).
- **Linha 33:** Linha em branco para separação visual entre blocos.
- **Linha 34:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`load();`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [load]);`).
- **Linha 37:** Linha em branco para separação visual entre blocos.
- **Linha 38:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSaving(true);`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 43:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 44:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dia_semana: Number(diaSemana),`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_inicio: horaInicio,`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_fim: horaFim,`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atendimento: regiao.trim() || undefined,`).
- **Linha 49:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess('Janela de disponibilidade adicionada!');`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setRegiao('');`).
- **Linha 52:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 53:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao criar disponibilidade.`).
- **Linha 55:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSaving(false);`).
- **Linha 57:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 58:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 59:** Linha em branco para separação visual entre blocos.
- **Linha 60:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 63:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 64:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess('Janela removida com sucesso.');`).
- **Linha 66:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 67:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao remover disponibilidad`).
- **Linha 69:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 70:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 71:** Linha em branco para separação visual entre blocos.
- **Linha 72:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 73:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Disponibilidade">`).
- **Linha 74:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 75:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 76:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Minha disponibilidade</h1>`).
- **Linha 77:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Defina os dias e intervalos disponíveis para receber alunos. Alterações que inva`).
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aulas confirmadas são bloqueadas automaticamente (US10).`).
- **Linha 80:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 81:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 82:** Linha em branco para separação visual entre blocos.
- **Linha 83:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 84:** Elemento JSX estruturando a interface semântica e acessível do componente (`<SuccessBanner message={success} />`).
- **Linha 85:** Linha em branco para separação visual entre blocos.
- **Linha 86:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g-asym">`).
- **Linha 87:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack">`).
- **Linha 88:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Horários configurados ({items.length})</h2>`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 90:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando horários..." />`).
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : items.length === 0 ? (`).
- **Linha 92:** Elemento JSX estruturando a interface semântica e acessível do componente (`<EmptyState`).
- **Linha 93:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title="Nenhuma disponibilidade cadastrada"`).
- **Linha 94:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`description="Adicione pelo menos uma janela semanal no formulário ao lado."`).
- **Linha 95:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 97:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="table-wrapper" tabIndex={0}>`).
- **Linha 98:** Elemento JSX estruturando a interface semântica e acessível do componente (`<table className="table">`).
- **Linha 99:** Elemento JSX estruturando a interface semântica e acessível do componente (`<thead>`).
- **Linha 100:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr>`).
- **Linha 101:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Dia da semana</th>`).
- **Linha 102:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Horário</th>`).
- **Linha 103:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Região</th>`).
- **Linha 104:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Ação</th>`).
- **Linha 105:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 106:** Elemento JSX estruturando a interface semântica e acessível do componente (`</thead>`).
- **Linha 107:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tbody>`).
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{items.map((item) => (`).
- **Linha 109:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr key={item.id}>`).
- **Linha 110:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 111:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{DIAS_SEMANA[item.dia_semana]}</strong>`).
- **Linha 112:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 113:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td className="number">`).
- **Linha 114:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{item.hora_inicio} – {item.hora_fim}`).
- **Linha 115:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 116:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>{item.regiao_atendimento || 'Região padrão'}</td>`).
- **Linha 117:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 118:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 119:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-danger btn-sm"`).
- **Linha 121:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => handleDelete(item.id)}`).
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 123:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Remover`).
- **Linha 124:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 125:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 126:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 128:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tbody>`).
- **Linha 129:** Elemento JSX estruturando a interface semântica e acessível do componente (`</table>`).
- **Linha 130:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 131:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 132:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 133:** Linha em branco para separação visual entre blocos.
- **Linha 134:** Elemento JSX estruturando a interface semântica e acessível do componente (`<form onSubmit={handleCreate} className="panel stack" style={{ alignSelf: '`).
- **Linha 135:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Adicionar intervalo</h2>`).
- **Linha 136:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 137:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="disp-dia">`).
- **Linha 138:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Dia da semana`).
- **Linha 139:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 140:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 141:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="disp-dia"`).
- **Linha 142:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={diaSemana}`).
- **Linha 143:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setDiaSemana(e.target.value)}`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 145:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{DIAS_SEMANA.map((label, idx) => (`).
- **Linha 146:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option key={label} value={String(idx)}>`).
- **Linha 147:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{label}`).
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`</option>`).
- **Linha 149:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 150:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 151:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 152:** Linha em branco para separação visual entre blocos.
- **Linha 153:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 154:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 155:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="disp-ini">`).
- **Linha 156:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Hora inicial`).
- **Linha 157:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 158:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 159:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="disp-ini"`).
- **Linha 160:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="time"`).
- **Linha 161:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 162:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={horaInicio}`).
- **Linha 163:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setHoraInicio(e.target.value)}`).
- **Linha 164:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 165:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 166:** Linha em branco para separação visual entre blocos.
- **Linha 167:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 168:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="disp-fim">`).
- **Linha 169:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Hora final`).
- **Linha 170:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 171:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="disp-fim"`).
- **Linha 173:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="time"`).
- **Linha 174:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 175:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={horaFim}`).
- **Linha 176:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setHoraFim(e.target.value)}`).
- **Linha 177:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 178:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 179:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 180:** Linha em branco para separação visual entre blocos.
- **Linha 181:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 182:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="disp-reg">`).
- **Linha 183:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Região de atendimento (opcional)`).
- **Linha 184:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 185:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 186:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="disp-reg"`).
- **Linha 187:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 188:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Ex.: Centro e zona sul"`).
- **Linha 189:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={regiao}`).
- **Linha 190:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setRegiao(e.target.value)}`).
- **Linha 191:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 192:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 193:** Linha em branco para separação visual entre blocos.
- **Linha 194:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="submit" className="btn" disabled={saving}>`).
- **Linha 195:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{saving ? 'Salvando...' : 'Salvar disponibilidade'}`).
- **Linha 196:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 197:** Elemento JSX estruturando a interface semântica e acessível do componente (`</form>`).
- **Linha 198:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 199:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 200:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 201:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 202:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 203:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/instrutor/InstructorCredentialsPage.tsx`

- **Caminho completo:** `frontend/src/pages/instrutor/InstructorCredentialsPage.tsx`
- **Total de linhas:** 244
- **Finalidade:** Implementa tela operacional do módulo do Instrutor (US08–US13, US15), conectada ao banco MySQL.
- **Dependências:** `react`, `../../components/AppShell`, `../../contexts/AuthContext`, `../../services/instructor.service`, `../../types`, `../../services/api`, `../../utils/format`, `../../components/StatusBadge`, `../../components/Feedback`
- **Relação com outros arquivos:** Protegida por `ProtectedRoute`, utiliza `AppShell` e serviços de API correspondentes.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Acessível após login como INSTRUTOR ou ADMIN conforme rotas em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 11 | `InstructorCredentialsPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 44 | `handleSaveCredentials` | Sim (`async`) | `e: React.FormEvent` | `inferido pelo TypeScript` |
| 63 | `handleUpload` | Sim (`async`) | `e: React.FormEvent` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useCallback, useEffect, useState } from 'react';
   2 | import { AppShell } from '../../components/AppShell';
   3 | import { useAuth } from '../../contexts/AuthContext';
   4 | import { instructorService } from '../../services/instructor.service';
   5 | import { InstructorDocument } from '../../types';
   6 | import { ApiError } from '../../services/api';
   7 | import { formatDateOnly, LABELS_TIPO_DOC } from '../../utils/format';
   8 | import { StatusBadge } from '../../components/StatusBadge';
   9 | import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';
  10 | 
  11 | export function InstructorCredentialsPage() {
  12 |   const { user, refreshUser } = useAuth();
  13 | 
  14 |   const [docs, setDocs] = useState<InstructorDocument[]>([]);
  15 |   const [authNum, setAuthNum] = useState(user?.autorizacao_numero || '');
  16 |   const [authVal, setAuthVal] = useState(
  17 |     user?.autorizacao_validade ? String(user.autorizacao_validade).slice(0, 10) : ''
  18 |   );
  19 |   const [tipoDoc, setTipoDoc] = useState('CREDENCIAL_INSTRUTOR');
  20 |   const [file, setFile] = useState<File | null>(null);
  21 | 
  22 |   const [loading, setLoading] = useState(true);
  23 |   const [busy, setBusy] = useState(false);
  24 |   const [error, setError] = useState<string | null>(null);
  25 |   const [success, setSuccess] = useState<string | null>(null);
  26 | 
  27 |   const loadDocs = useCallback(async () => {
  28 |     setLoading(true);
  29 |     try {
  30 |       const res = await instructorService.listDocuments();
  31 |       setDocs(res.documentos);
  32 |       setError(null);
  33 |     } catch {
  34 |       setError('Erro ao carregar documentos enviados.');
  35 |     } finally {
  36 |       setLoading(false);
  37 |     }
  38 |   }, []);
  39 | 
  40 |   useEffect(() => {
  41 |     loadDocs();
  42 |   }, [loadDocs]);
  43 | 
  44 |   async function handleSaveCredentials(e: React.FormEvent) {
  45 |     e.preventDefault();
  46 |     setBusy(true);
  47 |     setError(null);
  48 |     setSuccess(null);
  49 |     try {
  50 |       await instructorService.updateMyProfessionalProfile({
  51 |         autorizacao_numero: authNum.trim(),
  52 |         autorizacao_validade: authVal,
  53 |       });
  54 |       await refreshUser();
  55 |       setSuccess('Dados de autorização profissional atualizados.');
  56 |     } catch (err) {
  57 |       setError(err instanceof ApiError ? err.message : 'Erro ao salvar credenciais.');
  58 |     } finally {
  59 |       setBusy(false);
  60 |     }
  61 |   }
  62 | 
  63 |   async function handleUpload(e: React.FormEvent) {
  64 |     e.preventDefault();
  65 |     if (!file) {
  66 |       setError('Selecione um arquivo (PDF, PNG, JPG ou TXT de até 5 MB).');
  67 |       return;
  68 |     }
  69 |     setBusy(true);
  70 |     setError(null);
  71 |     setSuccess(null);
  72 |     try {
  73 |       await instructorService.uploadDocument(tipoDoc, file);
  74 |       setFile(null);
  75 |       setSuccess('Documento demonstrativo enviado para o armazenamento privado!');
  76 |       await loadDocs();
  77 |     } catch (err) {
  78 |       setError(err instanceof ApiError ? err.message : 'Erro no envio do documento.');
  79 |     } finally {
  80 |       setBusy(false);
  81 |     }
  82 |   }
  83 | 
  84 |   return (
  85 |     <AppShell sectionTitle="Credenciais e documentos">
  86 |       <div className="stack">
  87 |         <div className="row between">
  88 |           <div>
  89 |             <h1>Credenciais e documentos</h1>
  90 |             <p className="muted" style={{ marginTop: 4 }}>
  91 |               Acompanhe sua situação de validação profissional e envie documentos demonstrativos
  92 |               (US08 / RN01).
  93 |             </p>
  94 |           </div>
  95 |           <StatusBadge status={user?.status_validacao || 'PENDENTE'} />
  96 |         </div>
  97 | 
  98 |         {user?.justificativa_validacao && (
  99 |           <div className="note">
 100 |             <strong>Parecer administrativo atual:</strong> {user.justificativa_validacao}
 101 |           </div>
 102 |         )}
 103 | 
 104 |         <ErrorBanner message={error} />
 105 |         <SuccessBanner message={success} />
 106 | 
 107 |         <div className="grid g2">
 108 |           <form onSubmit={handleSaveCredentials} className="panel stack">
 109 |             <h2>Autorização profissional</h2>
 110 |             <div className="form-group">
 111 |               <label className="form-label" htmlFor="cred-num">
 112 |                 Número da autorização (demonstrativo)
 113 |               </label>
 114 |               <input
 115 |                 id="cred-num"
 116 |                 type="text"
 117 |                 required
 118 |                 value={authNum}
 119 |                 onChange={(e) => setAuthNum(e.target.value)}
 120 |               />
 121 |             </div>
 122 | 
 123 |             <div className="form-group">
 124 |               <label className="form-label" htmlFor="cred-val">
 125 |                 Data de validade *
 126 |               </label>
 127 |               <input
 128 |                 id="cred-val"
 129 |                 type="date"
 130 |                 required
 131 |                 value={authVal}
 132 |                 onChange={(e) => setAuthVal(e.target.value)}
 133 |               />
 134 |             </div>
 135 | 
 136 |             <small>
 137 |               Validade atual registrada: <strong>{formatDateOnly(user?.autorizacao_validade)}</strong>
 138 |             </small>
 139 | 
 140 |             <button type="submit" className="btn" disabled={busy}>
 141 |               Salvar dados de autorização
 142 |             </button>
 143 |           </form>
 144 | 
 145 |           <form onSubmit={handleUpload} className="panel stack">
 146 |             <h2>Enviar documento demonstrativo</h2>
 147 |             <div className="form-group">
 148 |               <label className="form-label" htmlFor="doc-tipo">
 149 |                 Tipo do documento
 150 |               </label>
 151 |               <select
 152 |                 id="doc-tipo"
 153 |                 value={tipoDoc}
 154 |                 onChange={(e) => setTipoDoc(e.target.value)}
 155 |               >
 156 |                 {Object.entries(LABELS_TIPO_DOC).map(([key, label]) => (
 157 |                   <option key={key} value={key}>
 158 |                     {label}
 159 |                   </option>
 160 |                 ))}
 161 |               </select>
 162 |             </div>
 163 | 
 164 |             <div className="form-group">
 165 |               <label className="form-label" htmlFor="doc-file">
 166 |                 Arquivo (PDF, PNG, JPG ou TXT — máx. 5 MB)
 167 |               </label>
 168 |               <input
 169 |                 id="doc-file"
 170 |                 type="file"
 171 |                 accept=".pdf,.png,.jpg,.jpeg,.txt"
 172 |                 onChange={(e) => setFile(e.target.files?.[0] || null)}
 173 |               />
 174 |             </div>
 175 | 
 176 |             <small>
 177 |               Os arquivos são gravados em diretório local privado e protegidos por autenticação.
 178 |               Utilize apenas documentos fictícios neste ambiente acadêmico.
 179 |             </small>
 180 | 
 181 |             <button type="submit" className="btn" disabled={busy || !file}>
 182 |               {busy ? 'Enviando...' : 'Enviar documento'}
 183 |             </button>
 184 |           </form>
 185 |         </div>
 186 | 
 187 |         <div className="panel stack">
 188 |           <h2>Documentos enviados ({docs.length})</h2>
 189 |           {loading ? (
 190 |             <LoadingState message="Carregando documentos..." />
 191 |           ) : docs.length === 0 ? (
 192 |             <EmptyState
 193 |               title="Nenhum documento enviado"
 194 |               description="Envie sua credencial e CNH demonstrativa acima para análise administrativa."
 195 |             />
 196 |           ) : (
 197 |             <div className="table-wrapper" tabIndex={0}>
 198 |               <table className="table">
 199 |                 <thead>
 200 |                   <tr>
 201 |                     <th scope="col">Tipo</th>
 202 |                     <th scope="col">Arquivo</th>
 203 |                     <th scope="col">Situação</th>
 204 |                     <th scope="col">Observação</th>
 205 |                     <th scope="col">Acesso privado</th>
 206 |                   </tr>
 207 |                 </thead>
 208 |                 <tbody>
 209 |                   {docs.map((doc) => (
 210 |                     <tr key={doc.id}>
 211 |                       <td>
 212 |                         <strong>{LABELS_TIPO_DOC[doc.tipo] || doc.tipo}</strong>
 213 |                       </td>
 214 |                       <td>
 215 |                         {doc.nome_original}
 216 |                         <br />
 217 |                         <small>{Math.max(1, Math.round(doc.tamanho_bytes / 1024))} KB</small>
 218 |                       </td>
 219 |                       <td>
 220 |                         <StatusBadge status={doc.status} />
 221 |                       </td>
 222 |                       <td>{doc.observacao_admin || '—'}</td>
 223 |                       <td>
 224 |                         <a
 225 |                           href={`/api/documentos/${doc.id}/download`}
 226 |                           target="_blank"
 227 |                           rel="noreferrer"
 228 |                           className="btn btn-outline btn-sm"
 229 |                         >
 230 |                           Visualizar
 231 |                         </a>
 232 |                       </td>
 233 |                     </tr>
 234 |                   ))}
 235 |                 </tbody>
 236 |               </table>
 237 |             </div>
 238 |           )}
 239 |         </div>
 240 |       </div>
 241 |     </AppShell>
 242 |   );
 243 | }
 244 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../contexts/AuthContext` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../services/instructor.service` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../services/api` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `../../components/StatusBadge` para uso neste arquivo.
- **Linha 9:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Declara função ou componente funcional React reutilizável.
- **Linha 12:** Consome o contexto global `AuthContext` para acessar o usuário autenticado e funções de sessão.
- **Linha 13:** Linha em branco para separação visual entre blocos.
- **Linha 14:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 15:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 16:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`user?.autorizacao_validade ? String(user.autorizacao_validade).slice(0, 10) : ''`).
- **Linha 18:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 19:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 20:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 21:** Linha em branco para separação visual entre blocos.
- **Linha 22:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 23:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 24:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 25:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 26:** Linha em branco para separação visual entre blocos.
- **Linha 27:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 29:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 30:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setDocs(res.documentos);`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 33:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao carregar documentos enviados.');`).
- **Linha 35:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 37:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, []);`).
- **Linha 39:** Linha em branco para separação visual entre blocos.
- **Linha 40:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`loadDocs();`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [loadDocs]);`).
- **Linha 43:** Linha em branco para separação visual entre blocos.
- **Linha 44:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusy(true);`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 49:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 50:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_numero: authNum.trim(),`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_validade: authVal,`).
- **Linha 53:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 54:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess('Dados de autorização profissional atualizados.');`).
- **Linha 56:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao salvar credenciais.');`).
- **Linha 58:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusy(false);`).
- **Linha 60:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 61:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 62:** Linha em branco para separação visual entre blocos.
- **Linha 63:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 65:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Selecione um arquivo (PDF, PNG, JPG ou TXT de até 5 MB).');`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`return;`).
- **Linha 68:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusy(true);`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 72:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 73:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setFile(null);`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess('Documento demonstrativo enviado para o armazenamento privado!');`).
- **Linha 76:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 77:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro no envio do documento.');`).
- **Linha 79:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusy(false);`).
- **Linha 81:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 82:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 83:** Linha em branco para separação visual entre blocos.
- **Linha 84:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 85:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Credenciais e documentos">`).
- **Linha 86:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 87:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 88:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 89:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Credenciais e documentos</h1>`).
- **Linha 90:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Acompanhe sua situação de validação profissional e envie documentos demonstrativ`).
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(US08 / RN01).`).
- **Linha 93:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 94:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 95:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge status={user?.status_validacao || 'PENDENTE'} />`).
- **Linha 96:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 97:** Linha em branco para separação visual entre blocos.
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{user?.justificativa_validacao && (`).
- **Linha 99:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="note">`).
- **Linha 100:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>Parecer administrativo atual:</strong> {user.justificativa_validaca`).
- **Linha 101:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 103:** Linha em branco para separação visual entre blocos.
- **Linha 104:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 105:** Elemento JSX estruturando a interface semântica e acessível do componente (`<SuccessBanner message={success} />`).
- **Linha 106:** Linha em branco para separação visual entre blocos.
- **Linha 107:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 108:** Elemento JSX estruturando a interface semântica e acessível do componente (`<form onSubmit={handleSaveCredentials} className="panel stack">`).
- **Linha 109:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Autorização profissional</h2>`).
- **Linha 110:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 111:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="cred-num">`).
- **Linha 112:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Número da autorização (demonstrativo)`).
- **Linha 113:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 114:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="cred-num"`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 117:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 118:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={authNum}`).
- **Linha 119:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setAuthNum(e.target.value)}`).
- **Linha 120:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 121:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 122:** Linha em branco para separação visual entre blocos.
- **Linha 123:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 124:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="cred-val">`).
- **Linha 125:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Data de validade *`).
- **Linha 126:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 127:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 128:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="cred-val"`).
- **Linha 129:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="date"`).
- **Linha 130:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 131:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={authVal}`).
- **Linha 132:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setAuthVal(e.target.value)}`).
- **Linha 133:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 134:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 135:** Linha em branco para separação visual entre blocos.
- **Linha 136:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 137:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Validade atual registrada: <strong>{formatDateOnly(user?.autorizacao_validade)}<`).
- **Linha 138:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 139:** Linha em branco para separação visual entre blocos.
- **Linha 140:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="submit" className="btn" disabled={busy}>`).
- **Linha 141:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Salvar dados de autorização`).
- **Linha 142:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 143:** Elemento JSX estruturando a interface semântica e acessível do componente (`</form>`).
- **Linha 144:** Linha em branco para separação visual entre blocos.
- **Linha 145:** Elemento JSX estruturando a interface semântica e acessível do componente (`<form onSubmit={handleUpload} className="panel stack">`).
- **Linha 146:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Enviar documento demonstrativo</h2>`).
- **Linha 147:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="doc-tipo">`).
- **Linha 149:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Tipo do documento`).
- **Linha 150:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 151:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 152:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="doc-tipo"`).
- **Linha 153:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={tipoDoc}`).
- **Linha 154:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setTipoDoc(e.target.value)}`).
- **Linha 155:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 156:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{Object.entries(LABELS_TIPO_DOC).map(([key, label]) => (`).
- **Linha 157:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option key={key} value={key}>`).
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{label}`).
- **Linha 159:** Elemento JSX estruturando a interface semântica e acessível do componente (`</option>`).
- **Linha 160:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 161:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 162:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 163:** Linha em branco para separação visual entre blocos.
- **Linha 164:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 165:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="doc-file">`).
- **Linha 166:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Arquivo (PDF, PNG, JPG ou TXT — máx. 5 MB)`).
- **Linha 167:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 168:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 169:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="doc-file"`).
- **Linha 170:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="file"`).
- **Linha 171:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`accept=".pdf,.png,.jpg,.jpeg,.txt"`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setFile(e.target.files?.[0] || null)}`).
- **Linha 173:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 174:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 175:** Linha em branco para separação visual entre blocos.
- **Linha 176:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 177:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Os arquivos são gravados em diretório local privado e protegidos por autenticaçã`).
- **Linha 178:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Utilize apenas documentos fictícios neste ambiente acadêmico.`).
- **Linha 179:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 180:** Linha em branco para separação visual entre blocos.
- **Linha 181:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="submit" className="btn" disabled={busy || !file}>`).
- **Linha 182:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{busy ? 'Enviando...' : 'Enviar documento'}`).
- **Linha 183:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 184:** Elemento JSX estruturando a interface semântica e acessível do componente (`</form>`).
- **Linha 185:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 186:** Linha em branco para separação visual entre blocos.
- **Linha 187:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack">`).
- **Linha 188:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Documentos enviados ({docs.length})</h2>`).
- **Linha 189:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 190:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando documentos..." />`).
- **Linha 191:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : docs.length === 0 ? (`).
- **Linha 192:** Elemento JSX estruturando a interface semântica e acessível do componente (`<EmptyState`).
- **Linha 193:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title="Nenhum documento enviado"`).
- **Linha 194:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`description="Envie sua credencial e CNH demonstrativa acima para análise adminis`).
- **Linha 195:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 196:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 197:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="table-wrapper" tabIndex={0}>`).
- **Linha 198:** Elemento JSX estruturando a interface semântica e acessível do componente (`<table className="table">`).
- **Linha 199:** Elemento JSX estruturando a interface semântica e acessível do componente (`<thead>`).
- **Linha 200:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr>`).
- **Linha 201:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Tipo</th>`).
- **Linha 202:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Arquivo</th>`).
- **Linha 203:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Situação</th>`).
- **Linha 204:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Observação</th>`).
- **Linha 205:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Acesso privado</th>`).
- **Linha 206:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 207:** Elemento JSX estruturando a interface semântica e acessível do componente (`</thead>`).
- **Linha 208:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tbody>`).
- **Linha 209:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{docs.map((doc) => (`).
- **Linha 210:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr key={doc.id}>`).
- **Linha 211:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 212:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{LABELS_TIPO_DOC[doc.tipo] || doc.tipo}</strong>`).
- **Linha 213:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 214:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 215:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{doc.nome_original}`).
- **Linha 216:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 217:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>{Math.max(1, Math.round(doc.tamanho_bytes / 1024))} KB</small>`).
- **Linha 218:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 219:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 220:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge status={doc.status} />`).
- **Linha 221:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 222:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>{doc.observacao_admin || '—'}</td>`).
- **Linha 223:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 224:** Elemento JSX estruturando a interface semântica e acessível do componente (`<a`).
- **Linha 225:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`href={`/api/documentos/${doc.id}/download`}`).
- **Linha 226:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`target="_blank"`).
- **Linha 227:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`rel="noreferrer"`).
- **Linha 228:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-outline btn-sm"`).
- **Linha 229:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 230:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Visualizar`).
- **Linha 231:** Elemento JSX estruturando a interface semântica e acessível do componente (`</a>`).
- **Linha 232:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 233:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 234:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 235:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tbody>`).
- **Linha 236:** Elemento JSX estruturando a interface semântica e acessível do componente (`</table>`).
- **Linha 237:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 238:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 239:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 240:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 241:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 242:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 243:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 244:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/instrutor/InstructorDashboardPage.tsx`

- **Caminho completo:** `frontend/src/pages/instrutor/InstructorDashboardPage.tsx`
- **Total de linhas:** 316
- **Finalidade:** Implementa tela operacional do módulo do Instrutor (US08–US13, US15), conectada ao banco MySQL.
- **Dependências:** `react`, `react-router-dom`, `../../components/AppShell`, `../../contexts/AuthContext`, `../../services/booking.service`, `../../services/instructor.service`, `../../types`, `../../services/api`, `../../utils/format`, `../../components/StatusBadge`, `../../components/Feedback`, `../../components/Icons`
- **Relação com outros arquivos:** Protegida por `ProtectedRoute`, utiliza `AppShell` e serviços de API correspondentes.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Acessível após login como INSTRUTOR ou ADMIN conforme rotas em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 14 | `InstructorDashboardPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 50 | `handleQuickDecision` | Sim (`async`) | `id: number, acao: 'CONFIRMAR' \| 'RECUSAR'` | `inferido pelo TypeScript` |
| 69 | `handleToggleAvailability` | Sim (`async`) | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useCallback, useEffect, useState } from 'react';
   2 | import { Link } from 'react-router-dom';
   3 | import { AppShell } from '../../components/AppShell';
   4 | import { useAuth } from '../../contexts/AuthContext';
   5 | import { bookingService } from '../../services/booking.service';
   6 | import { instructorService } from '../../services/instructor.service';
   7 | import { Booking, Vehicle } from '../../types';
   8 | import { ApiError } from '../../services/api';
   9 | import { formatCurrency, formatDateTime, getInitials, LABELS_SERVICO } from '../../utils/format';
  10 | import { StatusBadge } from '../../components/StatusBadge';
  11 | import { ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';
  12 | import { CalendarIcon, CarIcon, ShieldIcon, StarIcon, WalletIcon } from '../../components/Icons';
  13 | 
  14 | export function InstructorDashboardPage() {
  15 |   const { user, refreshUser } = useAuth();
  16 |   const [bookings, setBookings] = useState<Booking[]>([]);
  17 |   const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  18 |   const [receitaBruta, setReceitaBruta] = useState(0);
  19 |   const [valorLiquido, setValorLiquido] = useState(0);
  20 |   const [loading, setLoading] = useState(true);
  21 |   const [busyId, setBusyId] = useState<number | null>(null);
  22 |   const [toggling, setToggling] = useState(false);
  23 |   const [error, setError] = useState<string | null>(null);
  24 |   const [success, setSuccess] = useState<string | null>(null);
  25 | 
  26 |   const load = useCallback(async () => {
  27 |     setLoading(true);
  28 |     try {
  29 |       const [bookRes, payRes, vehRes] = await Promise.all([
  30 |         bookingService.list(),
  31 |         bookingService.listPayments(),
  32 |         instructorService.listVehicles(),
  33 |       ]);
  34 |       setBookings(bookRes.agendamentos);
  35 |       setVehicles(vehRes.veiculos);
  36 |       setReceitaBruta(payRes.resumo?.receita_bruta ?? 0);
  37 |       setValorLiquido(payRes.resumo?.valor_liquido ?? 0);
  38 |       setError(null);
  39 |     } catch {
  40 |       setError('Erro ao carregar dados do painel do instrutor.');
  41 |     } finally {
  42 |       setLoading(false);
  43 |     }
  44 |   }, []);
  45 | 
  46 |   useEffect(() => {
  47 |     load();
  48 |   }, [load]);
  49 | 
  50 |   async function handleQuickDecision(id: number, acao: 'CONFIRMAR' | 'RECUSAR') {
  51 |     setBusyId(id);
  52 |     setError(null);
  53 |     setSuccess(null);
  54 |     try {
  55 |       await bookingService.updateStatus(id, acao);
  56 |       setSuccess(
  57 |         acao === 'CONFIRMAR'
  58 |           ? `Solicitação #${id} confirmada na sua agenda!`
  59 |           : `Solicitação #${id} recusada.`
  60 |       );
  61 |       await load();
  62 |     } catch (err) {
  63 |       setError(err instanceof ApiError ? err.message : 'Erro ao atualizar solicitação.');
  64 |     } finally {
  65 |       setBusyId(null);
  66 |     }
  67 |   }
  68 | 
  69 |   async function handleToggleAvailability() {
  70 |     setToggling(true);
  71 |     setError(null);
  72 |     try {
  73 |       const nextValue = !Boolean(user?.aceita_solicitacoes);
  74 |       await instructorService.updateMyProfessionalProfile({ aceita_solicitacoes: nextValue });
  75 |       await refreshUser();
  76 |       setSuccess(
  77 |         nextValue
  78 |           ? 'Você está disponível para receber novas solicitações.'
  79 |           : 'Novas solicitações pausadas temporariamente.'
  80 |       );
  81 |     } catch (err) {
  82 |       setError(err instanceof ApiError ? err.message : 'Erro ao atualizar disponibilidade.');
  83 |     } finally {
  84 |       setToggling(false);
  85 |     }
  86 |   }
  87 | 
  88 |   const pendingRequests = bookings.filter((b) => b.status === 'SOLICITADO');
  89 |   const confirmedCount = bookings.filter((b) => b.status === 'CONFIRMADO').length;
  90 |   const completedCount = bookings.filter((b) => b.status === 'CONCLUIDO').length;
  91 |   const primaryVehicle = vehicles.find((v) => Boolean(v.ativo));
  92 | 
  93 |   return (
  94 |     <AppShell sectionTitle="Início">
  95 |       <div className="stack">
  96 |         {user?.status_validacao !== 'APROVADO' && (
  97 |           <div className="note">
  98 |             <strong>Situação profissional ({user?.status_validacao}):</strong> Pela regra RN01,
  99 |             seu perfil somente aparece nas buscas e recebe novos agendamentos após aprovação
 100 |             administrativa e autorização dentro da validade.{' '}
 101 |             <Link to="/instrutor/credenciais">Verificar credenciais e documentos ›</Link>
 102 |           </div>
 103 |         )}
 104 | 
 105 |         <div className="panel">
 106 |           <div className="row between" style={{ alignItems: 'flex-start' }}>
 107 |             <div className="row">
 108 |               <span className="avatar avatar-lg">{getInitials(user?.nome)}</span>
 109 |               <div>
 110 |                 <div className="row" style={{ gap: 8 }}>
 111 |                   <h1>{user?.nome}</h1>
 112 |                   <StatusBadge
 113 |                     status={user?.status_validacao || 'PENDENTE'}
 114 |                     labelOverride={
 115 |                       user?.status_validacao === 'APROVADO'
 116 |                         ? 'Instrutor Verificado'
 117 |                         : undefined
 118 |                     }
 119 |                   />
 120 |                 </div>
 121 |                 <div className="row" style={{ marginTop: 4, gap: 8 }}>
 122 |                   <span className="yellow row" style={{ gap: 4 }}>
 123 |                     <StarIcon filled />{' '}
 124 |                     <strong>
 125 |                       {Number(user?.nota_media || 0) > 0
 126 |                         ? Number(user?.nota_media).toFixed(1)
 127 |                         : 'Sem avaliações'}
 128 |                     </strong>
 129 |                   </span>
 130 |                   <small>({user?.total_avaliacoes || 0} avaliações)</small>
 131 |                   <small>
 132 |                     • {user?.municipio} – {user?.uf}
 133 |                   </small>
 134 |                 </div>
 135 |               </div>
 136 |             </div>
 137 | 
 138 |             <div className="row">
 139 |               <label className="row" style={{ cursor: 'pointer' }}>
 140 |                 <input
 141 |                   type="checkbox"
 142 |                   checked={Boolean(user?.aceita_solicitacoes)}
 143 |                   disabled={toggling}
 144 |                   onChange={handleToggleAvailability}
 145 |                 />
 146 |                 <span>Disponível para solicitações</span>
 147 |               </label>
 148 |             </div>
 149 |           </div>
 150 |         </div>
 151 | 
 152 |         <ErrorBanner message={error} />
 153 |         <SuccessBanner message={success} />
 154 | 
 155 |         {loading ? (
 156 |           <LoadingState message="Carregando painel do instrutor..." />
 157 |         ) : (
 158 |           <>
 159 |             <div className="grid g4">
 160 |               <div className="panel">
 161 |                 <div className="muted">Ganhos líquidos (demo)</div>
 162 |                 <div className="metric number yellow">{formatCurrency(valorLiquido)}</div>
 163 |                 <small>Bruto: {formatCurrency(receitaBruta)}</small>
 164 |               </div>
 165 |               <div className="panel">
 166 |                 <div className="muted">Solicitações pendentes</div>
 167 |                 <div className="metric">{pendingRequests.length}</div>
 168 |                 <small>Aguardando sua decisão</small>
 169 |               </div>
 170 |               <div className="panel">
 171 |                 <div className="muted">Aulas confirmadas</div>
 172 |                 <div className="metric">{confirmedCount}</div>
 173 |                 <small>Prontas para execução</small>
 174 |               </div>
 175 |               <div className="panel">
 176 |                 <div className="muted">Aulas concluídas</div>
 177 |                 <div className="metric">{completedCount}</div>
 178 |                 <small>Com relatório registrado</small>
 179 |               </div>
 180 |             </div>
 181 | 
 182 |             <div className="grid g4">
 183 |               <Link to="/instrutor/disponibilidade" className="panel-compact row">
 184 |                 <CalendarIcon />
 185 |                 <div>
 186 |                   <strong>Minha agenda</strong>
 187 |                   <br />
 188 |                   <small>Horários semanais</small>
 189 |                 </div>
 190 |               </Link>
 191 |               <Link to="/instrutor/veiculos" className="panel-compact row">
 192 |                 <CarIcon />
 193 |                 <div>
 194 |                   <strong>Meus veículos</strong>
 195 |                   <br />
 196 |                   <small>{vehicles.length} cadastrado(s)</small>
 197 |                 </div>
 198 |               </Link>
 199 |               <Link to="/instrutor/credenciais" className="panel-compact row">
 200 |                 <ShieldIcon />
 201 |                 <div>
 202 |                   <strong>Credenciais</strong>
 203 |                   <br />
 204 |                   <small>Documentos e validade</small>
 205 |                 </div>
 206 |               </Link>
 207 |               <Link to="/instrutor/financeiro" className="panel-compact row">
 208 |                 <WalletIcon />
 209 |                 <div>
 210 |                   <strong>Financeiro</strong>
 211 |                   <br />
 212 |                   <small>Repasses demonstrativos</small>
 213 |                 </div>
 214 |               </Link>
 215 |             </div>
 216 | 
 217 |             <div className="grid g-asym">
 218 |               <div className="panel stack">
 219 |                 <div className="row between">
 220 |                   <h2>Solicitações de aulas</h2>
 221 |                   <Link to="/instrutor/agenda" className="yellow" style={{ fontSize: 13 }}>
 222 |                     Ver todas ›
 223 |                   </Link>
 224 |                 </div>
 225 |                 {pendingRequests.length === 0 ? (
 226 |                   <p className="muted">Nenhuma solicitação aguardando resposta no momento.</p>
 227 |                 ) : (
 228 |                   pendingRequests.map((req) => (
 229 |                     <div key={req.id} className="panel-compact stack-sm">
 230 |                       <div className="row between">
 231 |                         <div className="row">
 232 |                           <span className="avatar">{getInitials(req.candidato_nome)}</span>
 233 |                           <div>
 234 |                             <strong>{req.candidato_nome}</strong>
 235 |                             <br />
 236 |                             <small>
 237 |                               {LABELS_SERVICO[req.tipo_servico] || req.tipo_servico} •{' '}
 238 |                               {formatDateTime(req.data_hora)} ({req.duracao_minutos} min)
 239 |                             </small>
 240 |                           </div>
 241 |                         </div>
 242 |                         <strong className="number">{formatCurrency(req.preco_contratado)}</strong>
 243 |                       </div>
 244 |                       <small>Ponto de encontro: {req.ponto_encontro}</small>
 245 |                       <div className="row">
 246 |                         <button
 247 |                           type="button"
 248 |                           className="btn btn-sm"
 249 |                           disabled={busyId === req.id}
 250 |                           onClick={() => handleQuickDecision(req.id, 'CONFIRMAR')}
 251 |                         >
 252 |                           Aceitar
 253 |                         </button>
 254 |                         <button
 255 |                           type="button"
 256 |                           className="btn btn-outline btn-sm"
 257 |                           disabled={busyId === req.id}
 258 |                           onClick={() => handleQuickDecision(req.id, 'RECUSAR')}
 259 |                         >
 260 |                           Recusar
 261 |                         </button>
 262 |                         <Link to="/instrutor/agenda" className="btn btn-outline btn-sm">
 263 |                           Propor reagendamento
 264 |                         </Link>
 265 |                       </div>
 266 |                     </div>
 267 |                   ))
 268 |                 )}
 269 |               </div>
 270 | 
 271 |               <div className="panel stack">
 272 |                 <div className="row between">
 273 |                   <h2>Seu veículo principal</h2>
 274 |                   <Link to="/instrutor/veiculos" className="yellow" style={{ fontSize: 13 }}>
 275 |                     Gerenciar ›
 276 |                   </Link>
 277 |                 </div>
 278 |                 {primaryVehicle ? (
 279 |                   <div className="panel-compact stack-sm">
 280 |                     <div className="row between">
 281 |                       <strong>{primaryVehicle.modelo}</strong>
 282 |                       <span className="chip ok">Ativo</span>
 283 |                     </div>
 284 |                     <small>
 285 |                       {primaryVehicle.ano} • Placa {primaryVehicle.placa} • Câmbio{' '}
 286 |                       {primaryVehicle.cambio}
 287 |                     </small>
 288 |                     {primaryVehicle.documento_info && (
 289 |                       <small className="green">{primaryVehicle.documento_info}</small>
 290 |                     )}
 291 |                   </div>
 292 |                 ) : (
 293 |                   <p className="muted">
 294 |                     Nenhum veículo próprio ativo cadastrado.{' '}
 295 |                     {Boolean(user?.atende_sem_veiculo)
 296 |                       ? 'Modo sem veículo próprio habilitado.'
 297 |                       : 'Cadastre um veículo ou habilite atendimento no veículo do aluno.'}
 298 |                   </p>
 299 |                 )}
 300 | 
 301 |                 <div className="line" />
 302 |                 <div className="row between">
 303 |                   <strong>Registrar aulas confirmadas</strong>
 304 |                   <Link to="/instrutor/aulas" className="btn btn-outline btn-sm">
 305 |                     Abrir registros
 306 |                   </Link>
 307 |                 </div>
 308 |               </div>
 309 |             </div>
 310 |           </>
 311 |         )}
 312 |       </div>
 313 |     </AppShell>
 314 |   );
 315 | }
 316 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `react-router-dom` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../contexts/AuthContext` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../services/booking.service` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../services/instructor.service` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `../../services/api` para uso neste arquivo.
- **Linha 9:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 10:** Importa módulos, tipos ou utilitários de `../../components/StatusBadge` para uso neste arquivo.
- **Linha 11:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 12:** Importa módulos, tipos ou utilitários de `../../components/Icons` para uso neste arquivo.
- **Linha 13:** Linha em branco para separação visual entre blocos.
- **Linha 14:** Declara função ou componente funcional React reutilizável.
- **Linha 15:** Consome o contexto global `AuthContext` para acessar o usuário autenticado e funções de sessão.
- **Linha 16:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 17:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 18:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 19:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 20:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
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
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instructorService.listVehicles(),`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`]);`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBookings(bookRes.agendamentos);`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setVehicles(vehRes.veiculos);`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setReceitaBruta(payRes.resumo?.receita_bruta ?? 0);`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setValorLiquido(payRes.resumo?.valor_liquido ?? 0);`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 39:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao carregar dados do painel do instrutor.');`).
- **Linha 41:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 43:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, []);`).
- **Linha 45:** Linha em branco para separação visual entre blocos.
- **Linha 46:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`load();`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [load]);`).
- **Linha 49:** Linha em branco para separação visual entre blocos.
- **Linha 50:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusyId(id);`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 54:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 55:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(`).
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao === 'CONFIRMAR'`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? `Solicitação #${id} confirmada na sua agenda!``).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: `Solicitação #${id} recusada.``).
- **Linha 60:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 61:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 62:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao atualizar solicitação.`).
- **Linha 64:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusyId(null);`).
- **Linha 66:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 67:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 68:** Linha em branco para separação visual entre blocos.
- **Linha 69:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setToggling(true);`).
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 72:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const nextValue = !Boolean(user?.aceita_solicitacoes);`).
- **Linha 74:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 75:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(`).
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nextValue`).
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? 'Você está disponível para receber novas solicitações.'`).
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: 'Novas solicitações pausadas temporariamente.'`).
- **Linha 80:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 81:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao atualizar disponibilid`).
- **Linha 83:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setToggling(false);`).
- **Linha 85:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 86:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 87:** Linha em branco para separação visual entre blocos.
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const pendingRequests = bookings.filter((b) => b.status === 'SOLICITADO');`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const confirmedCount = bookings.filter((b) => b.status === 'CONFIRMADO').length;`).
- **Linha 90:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const completedCount = bookings.filter((b) => b.status === 'CONCLUIDO').length;`).
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const primaryVehicle = vehicles.find((v) => Boolean(v.ativo));`).
- **Linha 92:** Linha em branco para separação visual entre blocos.
- **Linha 93:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 94:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Início">`).
- **Linha 95:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{user?.status_validacao !== 'APROVADO' && (`).
- **Linha 97:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="note">`).
- **Linha 98:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>Situação profissional ({user?.status_validacao}):</strong> Pela reg`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`seu perfil somente aparece nas buscas e recebe novos agendamentos após aprovação`).
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`administrativa e autorização dentro da validade.{' '}`).
- **Linha 101:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/instrutor/credenciais">Verificar credenciais e documentos ›</Lin`).
- **Linha 102:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 104:** Linha em branco para separação visual entre blocos.
- **Linha 105:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 106:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between" style={{ alignItems: 'flex-start' }}>`).
- **Linha 107:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 108:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="avatar avatar-lg">{getInitials(user?.nome)}</span>`).
- **Linha 109:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 110:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" style={{ gap: 8 }}>`).
- **Linha 111:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>{user?.nome}</h1>`).
- **Linha 112:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge`).
- **Linha 113:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status={user?.status_validacao || 'PENDENTE'}`).
- **Linha 114:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`labelOverride={`).
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`user?.status_validacao === 'APROVADO'`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? 'Instrutor Verificado'`).
- **Linha 117:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: undefined`).
- **Linha 118:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 119:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 120:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 121:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" style={{ marginTop: 4, gap: 8 }}>`).
- **Linha 122:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="yellow row" style={{ gap: 4 }}>`).
- **Linha 123:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StarIcon filled />{' '}`).
- **Linha 124:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>`).
- **Linha 125:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{Number(user?.nota_media || 0) > 0`).
- **Linha 126:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? Number(user?.nota_media).toFixed(1)`).
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: 'Sem avaliações'}`).
- **Linha 128:** Elemento JSX estruturando a interface semântica e acessível do componente (`</strong>`).
- **Linha 129:** Elemento JSX estruturando a interface semântica e acessível do componente (`</span>`).
- **Linha 130:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>({user?.total_avaliacoes || 0} avaliações)</small>`).
- **Linha 131:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 132:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`• {user?.municipio} – {user?.uf}`).
- **Linha 133:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 134:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 135:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 136:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 137:** Linha em branco para separação visual entre blocos.
- **Linha 138:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 139:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="row" style={{ cursor: 'pointer' }}>`).
- **Linha 140:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 141:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="checkbox"`).
- **Linha 142:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`checked={Boolean(user?.aceita_solicitacoes)}`).
- **Linha 143:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disabled={toggling}`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={handleToggleAvailability}`).
- **Linha 145:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 146:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span>Disponível para solicitações</span>`).
- **Linha 147:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 149:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 150:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 151:** Linha em branco para separação visual entre blocos.
- **Linha 152:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 153:** Elemento JSX estruturando a interface semântica e acessível do componente (`<SuccessBanner message={success} />`).
- **Linha 154:** Linha em branco para separação visual entre blocos.
- **Linha 155:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 156:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando painel do instrutor..." />`).
- **Linha 157:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 158:** Elemento JSX estruturando a interface semântica e acessível do componente (`<>`).
- **Linha 159:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g4">`).
- **Linha 160:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 161:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="muted">Ganhos líquidos (demo)</div>`).
- **Linha 162:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="metric number yellow">{formatCurrency(valorLiquido)}</div>`).
- **Linha 163:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Bruto: {formatCurrency(receitaBruta)}</small>`).
- **Linha 164:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 165:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 166:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="muted">Solicitações pendentes</div>`).
- **Linha 167:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="metric">{pendingRequests.length}</div>`).
- **Linha 168:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Aguardando sua decisão</small>`).
- **Linha 169:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 170:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 171:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="muted">Aulas confirmadas</div>`).
- **Linha 172:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="metric">{confirmedCount}</div>`).
- **Linha 173:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Prontas para execução</small>`).
- **Linha 174:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 175:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 176:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="muted">Aulas concluídas</div>`).
- **Linha 177:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="metric">{completedCount}</div>`).
- **Linha 178:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Com relatório registrado</small>`).
- **Linha 179:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 180:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 181:** Linha em branco para separação visual entre blocos.
- **Linha 182:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g4">`).
- **Linha 183:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/instrutor/disponibilidade" className="panel-compact row">`).
- **Linha 184:** Elemento JSX estruturando a interface semântica e acessível do componente (`<CalendarIcon />`).
- **Linha 185:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 186:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>Minha agenda</strong>`).
- **Linha 187:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 188:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Horários semanais</small>`).
- **Linha 189:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 190:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 191:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/instrutor/veiculos" className="panel-compact row">`).
- **Linha 192:** Elemento JSX estruturando a interface semântica e acessível do componente (`<CarIcon />`).
- **Linha 193:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 194:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>Meus veículos</strong>`).
- **Linha 195:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 196:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>{vehicles.length} cadastrado(s)</small>`).
- **Linha 197:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 198:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 199:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/instrutor/credenciais" className="panel-compact row">`).
- **Linha 200:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ShieldIcon />`).
- **Linha 201:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 202:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>Credenciais</strong>`).
- **Linha 203:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 204:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Documentos e validade</small>`).
- **Linha 205:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 206:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 207:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/instrutor/financeiro" className="panel-compact row">`).
- **Linha 208:** Elemento JSX estruturando a interface semântica e acessível do componente (`<WalletIcon />`).
- **Linha 209:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 210:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>Financeiro</strong>`).
- **Linha 211:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 212:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Repasses demonstrativos</small>`).
- **Linha 213:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 214:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 215:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 216:** Linha em branco para separação visual entre blocos.
- **Linha 217:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g-asym">`).
- **Linha 218:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack">`).
- **Linha 219:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 220:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Solicitações de aulas</h2>`).
- **Linha 221:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/instrutor/agenda" className="yellow" style={{ fontSize: 13 }}>`).
- **Linha 222:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Ver todas ›`).
- **Linha 223:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 224:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 225:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{pendingRequests.length === 0 ? (`).
- **Linha 226:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">Nenhuma solicitação aguardando resposta no momento.</p`).
- **Linha 227:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 228:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pendingRequests.map((req) => (`).
- **Linha 229:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div key={req.id} className="panel-compact stack-sm">`).
- **Linha 230:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 231:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 232:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="avatar">{getInitials(req.candidato_nome)}</span>`).
- **Linha 233:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 234:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{req.candidato_nome}</strong>`).
- **Linha 235:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 236:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 237:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{LABELS_SERVICO[req.tipo_servico] || req.tipo_servico} •{' '}`).
- **Linha 238:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{formatDateTime(req.data_hora)} ({req.duracao_minutos} min)`).
- **Linha 239:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 240:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 241:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 242:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong className="number">{formatCurrency(req.preco_contratado)}</strong>`).
- **Linha 243:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 244:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Ponto de encontro: {req.ponto_encontro}</small>`).
- **Linha 245:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 246:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 247:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 248:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-sm"`).
- **Linha 249:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disabled={busyId === req.id}`).
- **Linha 250:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => handleQuickDecision(req.id, 'CONFIRMAR')}`).
- **Linha 251:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 252:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Aceitar`).
- **Linha 253:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 254:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 255:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 256:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-outline btn-sm"`).
- **Linha 257:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disabled={busyId === req.id}`).
- **Linha 258:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => handleQuickDecision(req.id, 'RECUSAR')}`).
- **Linha 259:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 260:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Recusar`).
- **Linha 261:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 262:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/instrutor/agenda" className="btn btn-outline btn-sm">`).
- **Linha 263:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Propor reagendamento`).
- **Linha 264:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 265:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 266:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 267:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))`).
- **Linha 268:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 269:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 270:** Linha em branco para separação visual entre blocos.
- **Linha 271:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack">`).
- **Linha 272:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 273:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Seu veículo principal</h2>`).
- **Linha 274:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/instrutor/veiculos" className="yellow" style={{ fontSize: 13 }}>`).
- **Linha 275:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Gerenciar ›`).
- **Linha 276:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 277:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 278:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{primaryVehicle ? (`).
- **Linha 279:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel-compact stack-sm">`).
- **Linha 280:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 281:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{primaryVehicle.modelo}</strong>`).
- **Linha 282:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip ok">Ativo</span>`).
- **Linha 283:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 284:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 285:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{primaryVehicle.ano} • Placa {primaryVehicle.placa} • Câmbio{' '}`).
- **Linha 286:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{primaryVehicle.cambio}`).
- **Linha 287:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 288:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{primaryVehicle.documento_info && (`).
- **Linha 289:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small className="green">{primaryVehicle.documento_info}</small>`).
- **Linha 290:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 291:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 292:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 293:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">`).
- **Linha 294:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Nenhum veículo próprio ativo cadastrado.{' '}`).
- **Linha 295:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{Boolean(user?.atende_sem_veiculo)`).
- **Linha 296:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? 'Modo sem veículo próprio habilitado.'`).
- **Linha 297:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: 'Cadastre um veículo ou habilite atendimento no veículo do aluno.'}`).
- **Linha 298:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 299:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 300:** Linha em branco para separação visual entre blocos.
- **Linha 301:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="line" />`).
- **Linha 302:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 303:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>Registrar aulas confirmadas</strong>`).
- **Linha 304:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/instrutor/aulas" className="btn btn-outline btn-sm">`).
- **Linha 305:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Abrir registros`).
- **Linha 306:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 307:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 308:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 309:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 310:** Elemento JSX estruturando a interface semântica e acessível do componente (`</>`).
- **Linha 311:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 312:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 313:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 314:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 315:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 316:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/instrutor/InstructorFinancePage.tsx`

- **Caminho completo:** `frontend/src/pages/instrutor/InstructorFinancePage.tsx`
- **Total de linhas:** 182
- **Finalidade:** Implementa tela operacional do módulo do Instrutor (US08–US13, US15), conectada ao banco MySQL.
- **Dependências:** `react`, `../../components/AppShell`, `../../services/booking.service`, `../../types`, `../../utils/format`, `../../components/StatusBadge`, `../../components/Feedback`
- **Relação com outros arquivos:** Protegida por `ProtectedRoute`, utiliza `AppShell` e serviços de API correspondentes.
- **Regras de negócio relacionadas:** RN04 (pagamento demonstrativo via MockPaymentProvider com idempotência e cálculo no servidor).
- **Exemplo prático de utilização:** Acessível após login como INSTRUTOR ou ADMIN conforme rotas em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 9 | `InstructorFinancePage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useCallback, useEffect, useState } from 'react';
   2 | import { AppShell } from '../../components/AppShell';
   3 | import { bookingService } from '../../services/booking.service';
   4 | import { PaymentItem } from '../../types';
   5 | import { formatCurrency, formatDateTime, LABELS_MEIO_PAGAMENTO } from '../../utils/format';
   6 | import { StatusBadge } from '../../components/StatusBadge';
   7 | import { EmptyState, ErrorBanner, LoadingState } from '../../components/Feedback';
   8 | 
   9 | export function InstructorFinancePage() {
  10 |   const [items, setItems] = useState<PaymentItem[]>([]);
  11 |   const [statusFilter, setStatusFilter] = useState('');
  12 |   const [feePercent, setFeePercent] = useState(10);
  13 |   const [resumo, setResumo] = useState({
  14 |     receita_bruta: 0,
  15 |     total_taxas: 0,
  16 |     valor_liquido: 0,
  17 |     total_pendente: 0,
  18 |     qtd_confirmados: 0,
  19 |     qtd_pendentes: 0,
  20 |     qtd_recusados: 0,
  21 |   });
  22 |   const [loading, setLoading] = useState(true);
  23 |   const [error, setError] = useState<string | null>(null);
  24 | 
  25 |   const load = useCallback(async () => {
  26 |     setLoading(true);
  27 |     try {
  28 |       const res = await bookingService.listPayments(statusFilter || undefined);
  29 |       setItems(res.items);
  30 |       setFeePercent(res.percentual_taxa);
  31 |       if (res.resumo) setResumo(res.resumo);
  32 |       setError(null);
  33 |     } catch {
  34 |       setError('Erro ao carregar dados financeiros do banco.');
  35 |     } finally {
  36 |       setLoading(false);
  37 |     }
  38 |   }, [statusFilter]);
  39 | 
  40 |   useEffect(() => {
  41 |     load();
  42 |   }, [load]);
  43 | 
  44 |   const totalCombined = resumo.receita_bruta + resumo.total_pendente;
  45 |   const confirmedPct = totalCombined > 0 ? Math.round((resumo.receita_bruta / totalCombined) * 100) : 0;
  46 |   const pendingPct = totalCombined > 0 ? 100 - confirmedPct : 0;
  47 | 
  48 |   return (
  49 |     <AppShell sectionTitle="Financeiro">
  50 |       <div className="stack">
  51 |         <div className="row between">
  52 |           <div>
  53 |             <h1>Financeiro</h1>
  54 |             <p className="muted" style={{ marginTop: 4 }}>
  55 |               Indicadores calculados diretamente a partir do banco de dados MySQL (US13).
  56 |             </p>
  57 |           </div>
  58 |           <span className="chip">Simulação acadêmica • Taxa {feePercent}%</span>
  59 |         </div>
  60 | 
  61 |         <ErrorBanner message={error} />
  62 | 
  63 |         {loading ? (
  64 |           <LoadingState message="Calculando resumo financeiro..." />
  65 |         ) : (
  66 |           <>
  67 |             <div className="grid g3">
  68 |               <div className="panel">
  69 |                 <div className="muted">Receita bruta</div>
  70 |                 <div className="metric number">{formatCurrency(resumo.receita_bruta)}</div>
  71 |                 <small>{resumo.qtd_confirmados} pagamento(s) demonstrativo(s) confirmado(s)</small>
  72 |               </div>
  73 |               <div className="panel">
  74 |                 <div className="muted">Taxas da plataforma ({feePercent}%)</div>
  75 |                 <div className="metric number">{formatCurrency(resumo.total_taxas)}</div>
  76 |                 <small>Percentual demonstrativo configurável</small>
  77 |               </div>
  78 |               <div className="panel">
  79 |                 <div className="muted">Valor líquido</div>
  80 |                 <div className="metric number yellow">{formatCurrency(resumo.valor_liquido)}</div>
  81 |                 <small>Receita bruta menos taxas (repasse demonstrativo)</small>
  82 |               </div>
  83 |             </div>
  84 | 
  85 |             <div className="panel stack">
  86 |               <h2>Situação demonstrativa dos repasses</h2>
  87 |               <div className="row between">
  88 |                 <span>Confirmado (simulado)</span>
  89 |                 <strong className="number">{formatCurrency(resumo.receita_bruta)}</strong>
  90 |               </div>
  91 |               <div className="bar">
  92 |                 <span style={{ width: `${confirmedPct}%` }} />
  93 |               </div>
  94 | 
  95 |               <div className="row between">
  96 |                 <span>Aguardando confirmação ({resumo.qtd_pendentes})</span>
  97 |                 <strong className="number">{formatCurrency(resumo.total_pendente)}</strong>
  98 |               </div>
  99 |               <div className="bar">
 100 |                 <span style={{ width: `${pendingPct}%`, background: '#85878e' }} />
 101 |               </div>
 102 | 
 103 |               <div className="note">
 104 |                 Nenhum pagamento ou repasse bancário real é realizado neste ambiente acadêmico (RN04).
 105 |               </div>
 106 |             </div>
 107 | 
 108 |             <div className="panel stack">
 109 |               <div className="row between">
 110 |                 <h2>Histórico de pagamentos ({items.length})</h2>
 111 |                 <select
 112 |                   aria-label="Filtrar pagamentos por estado"
 113 |                   value={statusFilter}
 114 |                   onChange={(e) => setStatusFilter(e.target.value)}
 115 |                   style={{ width: 230 }}
 116 |                 >
 117 |                   <option value="">Todos os estados</option>
 118 |                   <option value="CONFIRMADO">Confirmado</option>
 119 |                   <option value="AGUARDANDO_CONFIRMACAO">Aguardando confirmação</option>
 120 |                   <option value="RECUSADO">Recusado</option>
 121 |                   <option value="CANCELADO">Cancelado</option>
 122 |                   <option value="ESTORNADO">Estornado</option>
 123 |                 </select>
 124 |               </div>
 125 | 
 126 |               {items.length === 0 ? (
 127 |                 <EmptyState
 128 |                   title="Nenhum lançamento encontrado"
 129 |                   description="Pagamentos demonstrativos vinculados às suas aulas aparecerão aqui."
 130 |                 />
 131 |               ) : (
 132 |                 <div className="table-wrapper" tabIndex={0}>
 133 |                   <table className="table">
 134 |                     <thead>
 135 |                       <tr>
 136 |                         <th scope="col">Aula / Candidato</th>
 137 |                         <th scope="col">Meio</th>
 138 |                         <th scope="col">Valor bruto</th>
 139 |                         <th scope="col">Taxa</th>
 140 |                         <th scope="col">Líquido</th>
 141 |                         <th scope="col">Estado</th>
 142 |                       </tr>
 143 |                     </thead>
 144 |                     <tbody>
 145 |                       {items.map((p) => (
 146 |                         <tr key={p.id}>
 147 |                           <td>
 148 |                             <strong>
 149 |                               Aula #{p.agendamento_id} • {p.candidato_nome}
 150 |                             </strong>
 151 |                             <br />
 152 |                             <small>{formatDateTime(p.agendamento_data_hora)}</small>
 153 |                           </td>
 154 |                           <td>{LABELS_MEIO_PAGAMENTO[p.meio_pagamento] || p.meio_pagamento}</td>
 155 |                           <td className="number">{formatCurrency(p.valor_total)}</td>
 156 |                           <td className="number">
 157 |                             {p.status === 'CONFIRMADO' ? formatCurrency(p.taxa_plataforma) : '—'}
 158 |                           </td>
 159 |                           <td className="number">
 160 |                             {p.status === 'CONFIRMADO' ? (
 161 |                               <strong className="yellow">{formatCurrency(p.valor_liquido)}</strong>
 162 |                             ) : (
 163 |                               '—'
 164 |                             )}
 165 |                           </td>
 166 |                           <td>
 167 |                             <StatusBadge status={p.status} />
 168 |                           </td>
 169 |                         </tr>
 170 |                       ))}
 171 |                     </tbody>
 172 |                   </table>
 173 |                 </div>
 174 |               )}
 175 |             </div>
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
- **Linha 2:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../services/booking.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../utils/format` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../components/StatusBadge` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 8:** Linha em branco para separação visual entre blocos.
- **Linha 9:** Declara função ou componente funcional React reutilizável.
- **Linha 10:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 11:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 12:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 13:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`receita_bruta: 0,`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`total_taxas: 0,`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`valor_liquido: 0,`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`total_pendente: 0,`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`qtd_confirmados: 0,`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`qtd_pendentes: 0,`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`qtd_recusados: 0,`).
- **Linha 21:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 22:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 23:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 24:** Linha em branco para separação visual entre blocos.
- **Linha 25:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 27:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 28:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setItems(res.items);`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setFeePercent(res.percentual_taxa);`).
- **Linha 31:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 33:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao carregar dados financeiros do banco.');`).
- **Linha 35:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 37:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [statusFilter]);`).
- **Linha 39:** Linha em branco para separação visual entre blocos.
- **Linha 40:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`load();`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [load]);`).
- **Linha 43:** Linha em branco para separação visual entre blocos.
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const totalCombined = resumo.receita_bruta + resumo.total_pendente;`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const confirmedPct = totalCombined > 0 ? Math.round((resumo.receita_bruta / tota`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const pendingPct = totalCombined > 0 ? 100 - confirmedPct : 0;`).
- **Linha 47:** Linha em branco para separação visual entre blocos.
- **Linha 48:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 49:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Financeiro">`).
- **Linha 50:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 51:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 52:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 53:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Financeiro</h1>`).
- **Linha 54:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Indicadores calculados diretamente a partir do banco de dados MySQL (US13).`).
- **Linha 56:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 57:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 58:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span className="chip">Simulação acadêmica • Taxa {feePercent}%</span>`).
- **Linha 59:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 60:** Linha em branco para separação visual entre blocos.
- **Linha 61:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 62:** Linha em branco para separação visual entre blocos.
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 64:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Calculando resumo financeiro..." />`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 66:** Elemento JSX estruturando a interface semântica e acessível do componente (`<>`).
- **Linha 67:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g3">`).
- **Linha 68:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 69:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="muted">Receita bruta</div>`).
- **Linha 70:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="metric number">{formatCurrency(resumo.receita_bruta)}</div>`).
- **Linha 71:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>{resumo.qtd_confirmados} pagamento(s) demonstrativo(s) confirmado(s)`).
- **Linha 72:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 73:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 74:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="muted">Taxas da plataforma ({feePercent}%)</div>`).
- **Linha 75:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="metric number">{formatCurrency(resumo.total_taxas)}</div>`).
- **Linha 76:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Percentual demonstrativo configurável</small>`).
- **Linha 77:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 78:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel">`).
- **Linha 79:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="muted">Valor líquido</div>`).
- **Linha 80:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="metric number yellow">{formatCurrency(resumo.valor_liquido)`).
- **Linha 81:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>Receita bruta menos taxas (repasse demonstrativo)</small>`).
- **Linha 82:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 83:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 84:** Linha em branco para separação visual entre blocos.
- **Linha 85:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack">`).
- **Linha 86:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Situação demonstrativa dos repasses</h2>`).
- **Linha 87:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 88:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span>Confirmado (simulado)</span>`).
- **Linha 89:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong className="number">{formatCurrency(resumo.receita_bruta)}</strong>`).
- **Linha 90:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 91:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="bar">`).
- **Linha 92:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span style={{ width: `${confirmedPct}%` }} />`).
- **Linha 93:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 94:** Linha em branco para separação visual entre blocos.
- **Linha 95:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 96:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span>Aguardando confirmação ({resumo.qtd_pendentes})</span>`).
- **Linha 97:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong className="number">{formatCurrency(resumo.total_pendente)}</strong>`).
- **Linha 98:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 99:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="bar">`).
- **Linha 100:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span style={{ width: `${pendingPct}%`, background: '#85878e' }} />`).
- **Linha 101:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 102:** Linha em branco para separação visual entre blocos.
- **Linha 103:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="note">`).
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Nenhum pagamento ou repasse bancário real é realizado neste ambiente acadêmico (`).
- **Linha 105:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 106:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 107:** Linha em branco para separação visual entre blocos.
- **Linha 108:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack">`).
- **Linha 109:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 110:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Histórico de pagamentos ({items.length})</h2>`).
- **Linha 111:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 112:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aria-label="Filtrar pagamentos por estado"`).
- **Linha 113:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={statusFilter}`).
- **Linha 114:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setStatusFilter(e.target.value)}`).
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`style={{ width: 230 }}`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 117:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="">Todos os estados</option>`).
- **Linha 118:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="CONFIRMADO">Confirmado</option>`).
- **Linha 119:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="AGUARDANDO_CONFIRMACAO">Aguardando confirmação</option>`).
- **Linha 120:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="RECUSADO">Recusado</option>`).
- **Linha 121:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="CANCELADO">Cancelado</option>`).
- **Linha 122:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="ESTORNADO">Estornado</option>`).
- **Linha 123:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 124:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 125:** Linha em branco para separação visual entre blocos.
- **Linha 126:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{items.length === 0 ? (`).
- **Linha 127:** Elemento JSX estruturando a interface semântica e acessível do componente (`<EmptyState`).
- **Linha 128:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title="Nenhum lançamento encontrado"`).
- **Linha 129:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`description="Pagamentos demonstrativos vinculados às suas aulas aparecerão aqui.`).
- **Linha 130:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 131:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 132:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="table-wrapper" tabIndex={0}>`).
- **Linha 133:** Elemento JSX estruturando a interface semântica e acessível do componente (`<table className="table">`).
- **Linha 134:** Elemento JSX estruturando a interface semântica e acessível do componente (`<thead>`).
- **Linha 135:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr>`).
- **Linha 136:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Aula / Candidato</th>`).
- **Linha 137:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Meio</th>`).
- **Linha 138:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Valor bruto</th>`).
- **Linha 139:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Taxa</th>`).
- **Linha 140:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Líquido</th>`).
- **Linha 141:** Elemento JSX estruturando a interface semântica e acessível do componente (`<th scope="col">Estado</th>`).
- **Linha 142:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 143:** Elemento JSX estruturando a interface semântica e acessível do componente (`</thead>`).
- **Linha 144:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tbody>`).
- **Linha 145:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{items.map((p) => (`).
- **Linha 146:** Elemento JSX estruturando a interface semântica e acessível do componente (`<tr key={p.id}>`).
- **Linha 147:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>`).
- **Linha 149:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Aula #{p.agendamento_id} • {p.candidato_nome}`).
- **Linha 150:** Elemento JSX estruturando a interface semântica e acessível do componente (`</strong>`).
- **Linha 151:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 152:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>{formatDateTime(p.agendamento_data_hora)}</small>`).
- **Linha 153:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 154:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>{LABELS_MEIO_PAGAMENTO[p.meio_pagamento] || p.meio_pagamento}</td>`).
- **Linha 155:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td className="number">{formatCurrency(p.valor_total)}</td>`).
- **Linha 156:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td className="number">`).
- **Linha 157:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{p.status === 'CONFIRMADO' ? formatCurrency(p.taxa_plataforma) : '—'}`).
- **Linha 158:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 159:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td className="number">`).
- **Linha 160:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{p.status === 'CONFIRMADO' ? (`).
- **Linha 161:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong className="yellow">{formatCurrency(p.valor_liquido)}</strong>`).
- **Linha 162:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 163:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'—'`).
- **Linha 164:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 165:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 166:** Elemento JSX estruturando a interface semântica e acessível do componente (`<td>`).
- **Linha 167:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge status={p.status} />`).
- **Linha 168:** Elemento JSX estruturando a interface semântica e acessível do componente (`</td>`).
- **Linha 169:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tr>`).
- **Linha 170:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 171:** Elemento JSX estruturando a interface semântica e acessível do componente (`</tbody>`).
- **Linha 172:** Elemento JSX estruturando a interface semântica e acessível do componente (`</table>`).
- **Linha 173:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 174:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 175:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 176:** Elemento JSX estruturando a interface semântica e acessível do componente (`</>`).
- **Linha 177:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 178:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 179:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 180:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 181:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 182:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/instrutor/InstructorLessonLogPage.tsx`

- **Caminho completo:** `frontend/src/pages/instrutor/InstructorLessonLogPage.tsx`
- **Total de linhas:** 306
- **Finalidade:** Implementa tela operacional do módulo do Instrutor (US08–US13, US15), conectada ao banco MySQL.
- **Dependências:** `react`, `react-router-dom`, `../../components/AppShell`, `../../services/booking.service`, `../../types`, `../../services/api`, `../../utils/format`, `../../components/StatusBadge`, `../../components/Feedback`
- **Relação com outros arquivos:** Protegida por `ProtectedRoute`, utiliza `AppShell` e serviços de API correspondentes.
- **Regras de negócio relacionadas:** RN05 (somente instrutor titular conclui aula) e RN07 (relatório interno não substitui registro oficial de trânsito).
- **Exemplo prático de utilização:** Acessível após login como INSTRUTOR ou ADMIN conforme rotas em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 11 | `toLocalDateTimeInput` | Não | `sqlDateTime?: string \| null` | `string` |
| 20 | `InstructorLessonLogPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 70 | `handleSelectBooking` | Não | `bookingId: number` | `inferido pelo TypeScript` |
| 79 | `handleStartLesson` | Sim (`async`) | `sem parâmetros` | `inferido pelo TypeScript` |
| 98 | `handleCompleteLesson` | Sim (`async`) | `e: React.FormEvent` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useCallback, useEffect, useState } from 'react';
   2 | import { useSearchParams } from 'react-router-dom';
   3 | import { AppShell } from '../../components/AppShell';
   4 | import { bookingService } from '../../services/booking.service';
   5 | import { Booking, LessonLog } from '../../types';
   6 | import { ApiError } from '../../services/api';
   7 | import { formatDateTime, LABELS_SERVICO } from '../../utils/format';
   8 | import { StatusBadge } from '../../components/StatusBadge';
   9 | import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';
  10 | 
  11 | function toLocalDateTimeInput(sqlDateTime?: string | null): string {
  12 |   if (!sqlDateTime) {
  13 |     const now = new Date();
  14 |     const pad = (n: number) => String(n).padStart(2, '0');
  15 |     return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
  16 |   }
  17 |   return sqlDateTime.slice(0, 16).replace(' ', 'T');
  18 | }
  19 | 
  20 | export function InstructorLessonLogPage() {
  21 |   const [searchParams] = useSearchParams();
  22 |   const preselectedId = Number(searchParams.get('agendamento') || 0);
  23 | 
  24 |   const [confirmedBookings, setConfirmedBookings] = useState<Booking[]>([]);
  25 |   const [logs, setLogs] = useState<LessonLog[]>([]);
  26 |   const [selectedBookingId, setSelectedBookingId] = useState<number>(preselectedId);
  27 | 
  28 |   const [horaInicioReal, setHoraInicioReal] = useState('');
  29 |   const [horaFimReal, setHoraFimReal] = useState('');
  30 |   const [exercicios, setExercicios] = useState('');
  31 |   const [pontosMelhoria, setPontosMelhoria] = useState('');
  32 |   const [observacoes, setObservacoes] = useState('');
  33 | 
  34 |   const [loading, setLoading] = useState(true);
  35 |   const [busy, setBusy] = useState(false);
  36 |   const [error, setError] = useState<string | null>(null);
  37 |   const [success, setSuccess] = useState<string | null>(null);
  38 | 
  39 |   const load = useCallback(async () => {
  40 |     setLoading(true);
  41 |     try {
  42 |       const [bookRes, logsRes] = await Promise.all([
  43 |         bookingService.list('CONFIRMADO'),
  44 |         bookingService.listLessonLogs(),
  45 |       ]);
  46 |       setConfirmedBookings(bookRes.agendamentos);
  47 |       setLogs(logsRes.registros);
  48 | 
  49 |       const target =
  50 |         bookRes.agendamentos.find((b) => b.id === preselectedId) || bookRes.agendamentos[0];
  51 |       if (target) {
  52 |         setSelectedBookingId(target.id);
  53 |         setHoraInicioReal(toLocalDateTimeInput(target.hora_inicio_real || target.data_hora));
  54 |         setHoraFimReal(toLocalDateTimeInput(target.data_hora_fim));
  55 |       } else {
  56 |         setSelectedBookingId(0);
  57 |       }
  58 |       setError(null);
  59 |     } catch {
  60 |       setError('Erro ao carregar aulas para registro.');
  61 |     } finally {
  62 |       setLoading(false);
  63 |     }
  64 |   }, [preselectedId]);
  65 | 
  66 |   useEffect(() => {
  67 |     load();
  68 |   }, [load]);
  69 | 
  70 |   function handleSelectBooking(bookingId: number) {
  71 |     setSelectedBookingId(bookingId);
  72 |     const b = confirmedBookings.find((item) => item.id === bookingId);
  73 |     if (b) {
  74 |       setHoraInicioReal(toLocalDateTimeInput(b.hora_inicio_real || b.data_hora));
  75 |       setHoraFimReal(toLocalDateTimeInput(b.data_hora_fim));
  76 |     }
  77 |   }
  78 | 
  79 |   async function handleStartLesson() {
  80 |     if (!selectedBookingId) return;
  81 |     setBusy(true);
  82 |     setError(null);
  83 |     setSuccess(null);
  84 |     try {
  85 |       await bookingService.startLesson(
  86 |         selectedBookingId,
  87 |         horaInicioReal ? horaInicioReal.replace('T', ' ') : undefined
  88 |       );
  89 |       setSuccess(`Início da aula #${selectedBookingId} registrado!`);
  90 |       await load();
  91 |     } catch (err) {
  92 |       setError(err instanceof ApiError ? err.message : 'Erro ao iniciar aula.');
  93 |     } finally {
  94 |       setBusy(false);
  95 |     }
  96 |   }
  97 | 
  98 |   async function handleCompleteLesson(e: React.FormEvent) {
  99 |     e.preventDefault();
 100 |     if (!selectedBookingId) return;
 101 |     setBusy(true);
 102 |     setError(null);
 103 |     setSuccess(null);
 104 |     try {
 105 |       await bookingService.completeLesson(selectedBookingId, {
 106 |         hora_inicio_real: horaInicioReal.replace('T', ' '),
 107 |         hora_fim_real: horaFimReal.replace('T', ' '),
 108 |         exercicios: exercicios.trim(),
 109 |         pontos_melhoria: pontosMelhoria.trim(),
 110 |         observacoes: observacoes.trim() || undefined,
 111 |       });
 112 |       setSuccess(
 113 |         `Aula #${selectedBookingId} concluída! O relatório já está disponível no painel de progresso do candidato.`
 114 |       );
 115 |       setExercicios('');
 116 |       setPontosMelhoria('');
 117 |       setObservacoes('');
 118 |       await load();
 119 |     } catch (err) {
 120 |       setError(err instanceof ApiError ? err.message : 'Erro ao concluir aula.');
 121 |     } finally {
 122 |       setBusy(false);
 123 |     }
 124 |   }
 125 | 
 126 |   const activeBooking = confirmedBookings.find((b) => b.id === selectedBookingId) || null;
 127 | 
 128 |   return (
 129 |     <AppShell sectionTitle="Registro de aulas">
 130 |       <div className="stack">
 131 |         <div>
 132 |           <h1>Registro de aulas</h1>
 133 |           <p className="muted" style={{ marginTop: 4 }}>
 134 |             Inicie aulas confirmadas, registre exercícios realizados e conclua com feedback
 135 |             pedagógico ao candidato (US12).
 136 |           </p>
 137 |         </div>
 138 | 
 139 |         <ErrorBanner message={error} />
 140 |         <SuccessBanner message={success} />
 141 | 
 142 |         {loading ? (
 143 |           <LoadingState message="Carregando aulas confirmadas..." />
 144 |         ) : (
 145 |           <div className="grid g2">
 146 |             <div className="panel stack">
 147 |               <h2>Concluir aula confirmada</h2>
 148 |               {confirmedBookings.length === 0 ? (
 149 |                 <EmptyState
 150 |                   title="Nenhuma aula confirmada pendente de conclusão"
 151 |                   description="Confirme solicitações na aba Agenda para poder registrá-las aqui."
 152 |                 />
 153 |               ) : (
 154 |                 <form onSubmit={handleCompleteLesson} className="stack">
 155 |                   <div className="form-group">
 156 |                     <label className="form-label" htmlFor="reg-bk">
 157 |                       Selecione a aula confirmada
 158 |                     </label>
 159 |                     <select
 160 |                       id="reg-bk"
 161 |                       value={selectedBookingId}
 162 |                       onChange={(e) => handleSelectBooking(Number(e.target.value))}
 163 |                     >
 164 |                       {confirmedBookings.map((b) => (
 165 |                         <option key={b.id} value={b.id}>
 166 |                           Aula #{b.id} — {b.candidato_nome} ({formatDateTime(b.data_hora)})
 167 |                         </option>
 168 |                       ))}
 169 |                     </select>
 170 |                   </div>
 171 | 
 172 |                   {activeBooking && (
 173 |                     <div className="panel-compact row between">
 174 |                       <div>
 175 |                         <strong>{activeBooking.candidato_nome}</strong>
 176 |                         <br />
 177 |                         <small>
 178 |                           {LABELS_SERVICO[activeBooking.tipo_servico]} •{' '}
 179 |                           {activeBooking.duracao_minutos} min
 180 |                         </small>
 181 |                       </div>
 182 |                       <button
 183 |                         type="button"
 184 |                         className="btn btn-outline btn-sm"
 185 |                         disabled={busy || Boolean(activeBooking.registro_aula_id)}
 186 |                         onClick={handleStartLesson}
 187 |                       >
 188 |                         {activeBooking.registro_aula_id ? 'Aula já iniciada' : 'Registrar início'}
 189 |                       </button>
 190 |                     </div>
 191 |                   )}
 192 | 
 193 |                   <div className="grid g2">
 194 |                     <div className="form-group">
 195 |                       <label className="form-label" htmlFor="rl-ini">
 196 |                         Horário inicial real *
 197 |                       </label>
 198 |                       <input
 199 |                         id="rl-ini"
 200 |                         type="datetime-local"
 201 |                         required
 202 |                         value={horaInicioReal}
 203 |                         onChange={(e) => setHoraInicioReal(e.target.value)}
 204 |                       />
 205 |                     </div>
 206 |                     <div className="form-group">
 207 |                       <label className="form-label" htmlFor="rl-fim">
 208 |                         Horário final real *
 209 |                       </label>
 210 |                       <input
 211 |                         id="rl-fim"
 212 |                         type="datetime-local"
 213 |                         required
 214 |                         value={horaFimReal}
 215 |                         onChange={(e) => setHoraFimReal(e.target.value)}
 216 |                       />
 217 |                     </div>
 218 |                   </div>
 219 | 
 220 |                   <div className="form-group">
 221 |                     <label className="form-label" htmlFor="rl-ex">
 222 |                       Exercícios realizados * (mín. 10 caracteres)
 223 |                     </label>
 224 |                     <textarea
 225 |                       id="rl-ex"
 226 |                       required
 227 |                       minLength={10}
 228 |                       placeholder="Ex.: Saída em aclive, controle de embreagem, baliza e conversões..."
 229 |                       value={exercicios}
 230 |                       onChange={(e) => setExercicios(e.target.value)}
 231 |                     />
 232 |                   </div>
 233 | 
 234 |                   <div className="form-group">
 235 |                     <label className="form-label" htmlFor="rl-mel">
 236 |                       Pontos de melhoria * (mín. 5 caracteres)
 237 |                     </label>
 238 |                     <textarea
 239 |                       id="rl-mel"
 240 |                       required
 241 |                       minLength={5}
 242 |                       placeholder="Ex.: Suavizar troca de marchas e antecipar sinalização..."
 243 |                       value={pontosMelhoria}
 244 |                       onChange={(e) => setPontosMelhoria(e.target.value)}
 245 |                     />
 246 |                   </div>
 247 | 
 248 |                   <div className="form-group">
 249 |                     <label className="form-label" htmlFor="rl-obs">
 250 |                       Observações adicionais (opcional)
 251 |                     </label>
 252 |                     <input
 253 |                       id="rl-obs"
 254 |                       type="text"
 255 |                       value={observacoes}
 256 |                       onChange={(e) => setObservacoes(e.target.value)}
 257 |                     />
 258 |                   </div>
 259 | 
 260 |                   <div className="note">
 261 |                     RN07: Registro pedagógico interno, sem validade de registro oficial junto à
 262 |                     autoridade de trânsito.
 263 |                   </div>
 264 | 
 265 |                   <button type="submit" className="btn" disabled={busy}>
 266 |                     {busy ? 'Concluindo aula...' : 'Concluir aula e liberar relatório'}
 267 |                   </button>
 268 |                 </form>
 269 |               )}
 270 |             </div>
 271 | 
 272 |             <div className="panel stack">
 273 |               <h2>Relatórios já registrados ({logs.length})</h2>
 274 |               {logs.length === 0 ? (
 275 |                 <p className="muted">Nenhum relatório registrado ainda.</p>
 276 |               ) : (
 277 |                 logs.map((log) => (
 278 |                   <div key={log.id} className="panel-compact stack-sm">
 279 |                     <div className="row between">
 280 |                       <strong>
 281 |                         Aula #{log.agendamento_id} — {log.candidato_nome}
 282 |                       </strong>
 283 |                       <StatusBadge status={log.agendamento_status} />
 284 |                     </div>
 285 |                     <small>
 286 |                       {formatDateTime(log.hora_inicio_real)} até {formatDateTime(log.hora_fim_real)}
 287 |                     </small>
 288 |                     <p className="muted" style={{ fontSize: 12.5 }}>
 289 |                       <strong>Exercícios:</strong> {log.exercicios || 'Em andamento'}
 290 |                     </p>
 291 |                     {log.pontos_melhoria && (
 292 |                       <p className="muted" style={{ fontSize: 12.5 }}>
 293 |                         <strong>Melhorias:</strong> {log.pontos_melhoria}
 294 |                       </p>
 295 |                     )}
 296 |                   </div>
 297 |                 ))
 298 |               )}
 299 |             </div>
 300 |           </div>
 301 |         )}
 302 |       </div>
 303 |     </AppShell>
 304 |   );
 305 | }
 306 | 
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
- **Linha 12:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const now = new Date();`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const pad = (n: number) => String(n).padStart(2, '0');`).
- **Linha 15:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 16:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 17:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 18:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 19:** Linha em branco para separação visual entre blocos.
- **Linha 20:** Declara função ou componente funcional React reutilizável.
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const [searchParams] = useSearchParams();`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const preselectedId = Number(searchParams.get('agendamento') || 0);`).
- **Linha 23:** Linha em branco para separação visual entre blocos.
- **Linha 24:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 25:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 26:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 27:** Linha em branco para separação visual entre blocos.
- **Linha 28:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 29:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 30:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 31:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 32:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 33:** Linha em branco para separação visual entre blocos.
- **Linha 34:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 35:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 36:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 37:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 38:** Linha em branco para separação visual entre blocos.
- **Linha 39:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 41:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 42:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingService.list('CONFIRMADO'),`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingService.listLessonLogs(),`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`]);`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setConfirmedBookings(bookRes.agendamentos);`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLogs(logsRes.registros);`).
- **Linha 48:** Linha em branco para separação visual entre blocos.
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const target =`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookRes.agendamentos.find((b) => b.id === preselectedId) || bookRes.agendamentos`).
- **Linha 51:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSelectedBookingId(target.id);`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setHoraInicioReal(toLocalDateTimeInput(target.hora_inicio_real || target.data_ho`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setHoraFimReal(toLocalDateTimeInput(target.data_hora_fim));`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else {`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSelectedBookingId(0);`).
- **Linha 57:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 59:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao carregar aulas para registro.');`).
- **Linha 61:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 63:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [preselectedId]);`).
- **Linha 65:** Linha em branco para separação visual entre blocos.
- **Linha 66:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`load();`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [load]);`).
- **Linha 69:** Linha em branco para separação visual entre blocos.
- **Linha 70:** Declara função ou componente funcional React reutilizável.
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSelectedBookingId(bookingId);`).
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const b = confirmedBookings.find((item) => item.id === bookingId);`).
- **Linha 73:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setHoraInicioReal(toLocalDateTimeInput(b.hora_inicio_real || b.data_hora));`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setHoraFimReal(toLocalDateTimeInput(b.data_hora_fim));`).
- **Linha 76:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 77:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 78:** Linha em branco para separação visual entre blocos.
- **Linha 79:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 80:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusy(true);`).
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 84:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 85:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 86:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`selectedBookingId,`).
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`horaInicioReal ? horaInicioReal.replace('T', ' ') : undefined`).
- **Linha 88:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(`Início da aula #${selectedBookingId} registrado!`);`).
- **Linha 90:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 91:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao iniciar aula.');`).
- **Linha 93:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 94:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusy(false);`).
- **Linha 95:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 96:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 97:** Linha em branco para separação visual entre blocos.
- **Linha 98:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 100:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusy(true);`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 104:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 105:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_inicio_real: horaInicioReal.replace('T', ' '),`).
- **Linha 107:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_fim_real: horaFimReal.replace('T', ' '),`).
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`exercicios: exercicios.trim(),`).
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pontos_melhoria: pontosMelhoria.trim(),`).
- **Linha 110:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacoes: observacoes.trim() || undefined,`).
- **Linha 111:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 112:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(`).
- **Linha 113:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``Aula #${selectedBookingId} concluída! O relatório já está disponível no painel `).
- **Linha 114:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setExercicios('');`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setPontosMelhoria('');`).
- **Linha 117:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setObservacoes('');`).
- **Linha 118:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 119:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao concluir aula.');`).
- **Linha 121:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusy(false);`).
- **Linha 123:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 124:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 125:** Linha em branco para separação visual entre blocos.
- **Linha 126:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const activeBooking = confirmedBookings.find((b) => b.id === selectedBookingId) `).
- **Linha 127:** Linha em branco para separação visual entre blocos.
- **Linha 128:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 129:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Registro de aulas">`).
- **Linha 130:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 131:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 132:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Registro de aulas</h1>`).
- **Linha 133:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 134:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Inicie aulas confirmadas, registre exercícios realizados e conclua com feedback`).
- **Linha 135:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pedagógico ao candidato (US12).`).
- **Linha 136:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 137:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 138:** Linha em branco para separação visual entre blocos.
- **Linha 139:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 140:** Elemento JSX estruturando a interface semântica e acessível do componente (`<SuccessBanner message={success} />`).
- **Linha 141:** Linha em branco para separação visual entre blocos.
- **Linha 142:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 143:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando aulas confirmadas..." />`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 145:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 146:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack">`).
- **Linha 147:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Concluir aula confirmada</h2>`).
- **Linha 148:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{confirmedBookings.length === 0 ? (`).
- **Linha 149:** Elemento JSX estruturando a interface semântica e acessível do componente (`<EmptyState`).
- **Linha 150:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title="Nenhuma aula confirmada pendente de conclusão"`).
- **Linha 151:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`description="Confirme solicitações na aba Agenda para poder registrá-las aqui."`).
- **Linha 152:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 153:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 154:** Elemento JSX estruturando a interface semântica e acessível do componente (`<form onSubmit={handleCompleteLesson} className="stack">`).
- **Linha 155:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 156:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="reg-bk">`).
- **Linha 157:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Selecione a aula confirmada`).
- **Linha 158:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 159:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 160:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="reg-bk"`).
- **Linha 161:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={selectedBookingId}`).
- **Linha 162:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => handleSelectBooking(Number(e.target.value))}`).
- **Linha 163:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 164:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{confirmedBookings.map((b) => (`).
- **Linha 165:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option key={b.id} value={b.id}>`).
- **Linha 166:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Aula #{b.id} — {b.candidato_nome} ({formatDateTime(b.data_hora)})`).
- **Linha 167:** Elemento JSX estruturando a interface semântica e acessível do componente (`</option>`).
- **Linha 168:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 169:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 170:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 171:** Linha em branco para separação visual entre blocos.
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{activeBooking && (`).
- **Linha 173:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel-compact row between">`).
- **Linha 174:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 175:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>{activeBooking.candidato_nome}</strong>`).
- **Linha 176:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 177:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 178:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{LABELS_SERVICO[activeBooking.tipo_servico]} •{' '}`).
- **Linha 179:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{activeBooking.duracao_minutos} min`).
- **Linha 180:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 181:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 182:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 183:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 184:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-outline btn-sm"`).
- **Linha 185:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disabled={busy || Boolean(activeBooking.registro_aula_id)}`).
- **Linha 186:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={handleStartLesson}`).
- **Linha 187:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 188:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{activeBooking.registro_aula_id ? 'Aula já iniciada' : 'Registrar início'}`).
- **Linha 189:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 190:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 191:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 192:** Linha em branco para separação visual entre blocos.
- **Linha 193:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 194:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 195:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="rl-ini">`).
- **Linha 196:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Horário inicial real *`).
- **Linha 197:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 198:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 199:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="rl-ini"`).
- **Linha 200:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="datetime-local"`).
- **Linha 201:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 202:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={horaInicioReal}`).
- **Linha 203:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setHoraInicioReal(e.target.value)}`).
- **Linha 204:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 205:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 206:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 207:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="rl-fim">`).
- **Linha 208:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Horário final real *`).
- **Linha 209:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 210:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 211:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="rl-fim"`).
- **Linha 212:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="datetime-local"`).
- **Linha 213:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 214:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={horaFimReal}`).
- **Linha 215:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setHoraFimReal(e.target.value)}`).
- **Linha 216:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 217:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 218:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 219:** Linha em branco para separação visual entre blocos.
- **Linha 220:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 221:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="rl-ex">`).
- **Linha 222:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Exercícios realizados * (mín. 10 caracteres)`).
- **Linha 223:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 224:** Elemento JSX estruturando a interface semântica e acessível do componente (`<textarea`).
- **Linha 225:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="rl-ex"`).
- **Linha 226:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 227:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`minLength={10}`).
- **Linha 228:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Ex.: Saída em aclive, controle de embreagem, baliza e conversões...`).
- **Linha 229:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={exercicios}`).
- **Linha 230:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setExercicios(e.target.value)}`).
- **Linha 231:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 232:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 233:** Linha em branco para separação visual entre blocos.
- **Linha 234:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 235:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="rl-mel">`).
- **Linha 236:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Pontos de melhoria * (mín. 5 caracteres)`).
- **Linha 237:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 238:** Elemento JSX estruturando a interface semântica e acessível do componente (`<textarea`).
- **Linha 239:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="rl-mel"`).
- **Linha 240:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 241:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`minLength={5}`).
- **Linha 242:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Ex.: Suavizar troca de marchas e antecipar sinalização..."`).
- **Linha 243:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={pontosMelhoria}`).
- **Linha 244:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setPontosMelhoria(e.target.value)}`).
- **Linha 245:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 246:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 247:** Linha em branco para separação visual entre blocos.
- **Linha 248:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 249:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="rl-obs">`).
- **Linha 250:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Observações adicionais (opcional)`).
- **Linha 251:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 252:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 253:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="rl-obs"`).
- **Linha 254:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 255:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={observacoes}`).
- **Linha 256:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setObservacoes(e.target.value)}`).
- **Linha 257:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 258:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 259:** Linha em branco para separação visual entre blocos.
- **Linha 260:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="note">`).
- **Linha 261:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`RN07: Registro pedagógico interno, sem validade de registro oficial junto à`).
- **Linha 262:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autoridade de trânsito.`).
- **Linha 263:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 264:** Linha em branco para separação visual entre blocos.
- **Linha 265:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="submit" className="btn" disabled={busy}>`).
- **Linha 266:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{busy ? 'Concluindo aula...' : 'Concluir aula e liberar relatório'}`).
- **Linha 267:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 268:** Elemento JSX estruturando a interface semântica e acessível do componente (`</form>`).
- **Linha 269:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 270:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 271:** Linha em branco para separação visual entre blocos.
- **Linha 272:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack">`).
- **Linha 273:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Relatórios já registrados ({logs.length})</h2>`).
- **Linha 274:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{logs.length === 0 ? (`).
- **Linha 275:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">Nenhum relatório registrado ainda.</p>`).
- **Linha 276:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 277:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`logs.map((log) => (`).
- **Linha 278:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div key={log.id} className="panel-compact stack-sm">`).
- **Linha 279:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 280:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>`).
- **Linha 281:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Aula #{log.agendamento_id} — {log.candidato_nome}`).
- **Linha 282:** Elemento JSX estruturando a interface semântica e acessível do componente (`</strong>`).
- **Linha 283:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge status={log.agendamento_status} />`).
- **Linha 284:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 285:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 286:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{formatDateTime(log.hora_inicio_real)} até {formatDateTime(log.hora_fim_real)}`).
- **Linha 287:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 288:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ fontSize: 12.5 }}>`).
- **Linha 289:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>Exercícios:</strong> {log.exercicios || 'Em andamento'}`).
- **Linha 290:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 291:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{log.pontos_melhoria && (`).
- **Linha 292:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ fontSize: 12.5 }}>`).
- **Linha 293:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>Melhorias:</strong> {log.pontos_melhoria}`).
- **Linha 294:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 295:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 296:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 297:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))`).
- **Linha 298:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 299:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 300:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 301:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 302:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 303:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 304:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 305:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 306:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/instrutor/InstructorMessagesPage.tsx`

- **Caminho completo:** `frontend/src/pages/instrutor/InstructorMessagesPage.tsx`
- **Total de linhas:** 20
- **Finalidade:** Implementa tela operacional do módulo do Instrutor (US08–US13, US15), conectada ao banco MySQL.
- **Dependências:** `react`, `../../components/AppShell`, `../../components/BookingChatView`
- **Relação com outros arquivos:** Protegida por `ProtectedRoute`, utiliza `AppShell` e serviços de API correspondentes.
- **Regras de negócio relacionadas:** US15 e RN05 (chat restrito aos participantes de agendamentos confirmados/concluídos).
- **Exemplo prático de utilização:** Acessível após login como INSTRUTOR ou ADMIN conforme rotas em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 5 | `InstructorMessagesPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React from 'react';
   2 | import { AppShell } from '../../components/AppShell';
   3 | import { BookingChatView } from '../../components/BookingChatView';
   4 | 
   5 | export function InstructorMessagesPage() {
   6 |   return (
   7 |     <AppShell sectionTitle="Mensagens">
   8 |       <div className="stack">
   9 |         <div>
  10 |           <h1>Mensagens</h1>
  11 |           <p className="muted" style={{ marginTop: 4 }}>
  12 |             Converse com seus alunos sobre aulas confirmadas ou concluídas.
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
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Converse com seus alunos sobre aulas confirmadas ou concluídas.`).
- **Linha 13:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 14:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 15:** Elemento JSX estruturando a interface semântica e acessível do componente (`<BookingChatView />`).
- **Linha 16:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 17:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 18:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 19:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 20:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/instrutor/InstructorProfilePage.tsx`

- **Caminho completo:** `frontend/src/pages/instrutor/InstructorProfilePage.tsx`
- **Total de linhas:** 166
- **Finalidade:** Implementa tela operacional do módulo do Instrutor (US08–US13, US15), conectada ao banco MySQL.
- **Dependências:** `react`, `../../components/AppShell`, `../../contexts/AuthContext`, `../../services/auth.service`, `../../services/instructor.service`, `../../services/api`, `../../components/Feedback`
- **Relação com outros arquivos:** Protegida por `ProtectedRoute`, utiliza `AppShell` e serviços de API correspondentes.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Acessível após login como INSTRUTOR ou ADMIN conforme rotas em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 9 | `InstructorProfilePage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 24 | `handleSubmit` | Sim (`async`) | `e: React.FormEvent` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useState } from 'react';
   2 | import { AppShell } from '../../components/AppShell';
   3 | import { useAuth } from '../../contexts/AuthContext';
   4 | import { authService } from '../../services/auth.service';
   5 | import { instructorService } from '../../services/instructor.service';
   6 | import { ApiError } from '../../services/api';
   7 | import { ErrorBanner, SuccessBanner } from '../../components/Feedback';
   8 | 
   9 | export function InstructorProfilePage() {
  10 |   const { user, refreshUser } = useAuth();
  11 | 
  12 |   const [nome, setNome] = useState(user?.nome || '');
  13 |   const [telefone, setTelefone] = useState(user?.telefone || '');
  14 |   const [municipio, setMunicipio] = useState(user?.municipio || '');
  15 |   const [uf, setUf] = useState(user?.uf || 'PB');
  16 |   const [precoHora, setPrecoHora] = useState(String(user?.preco_hora || 80));
  17 |   const [regiaoAtuacao, setRegiaoAtuacao] = useState(user?.regiao_atuacao || '');
  18 |   const [bio, setBio] = useState(user?.bio || '');
  19 | 
  20 |   const [saving, setSaving] = useState(false);
  21 |   const [error, setError] = useState<string | null>(null);
  22 |   const [success, setSuccess] = useState<string | null>(null);
  23 | 
  24 |   async function handleSubmit(e: React.FormEvent) {
  25 |     e.preventDefault();
  26 |     setSaving(true);
  27 |     setError(null);
  28 |     setSuccess(null);
  29 |     try {
  30 |       await Promise.all([
  31 |         authService.updateMyProfile({ nome, telefone, municipio, uf: uf.toUpperCase() }),
  32 |         instructorService.updateMyProfessionalProfile({
  33 |           preco_hora: Number(precoHora),
  34 |           regiao_atuacao: regiaoAtuacao,
  35 |           bio,
  36 |         }),
  37 |       ]);
  38 |       await refreshUser();
  39 |       setSuccess('Perfil profissional atualizado com sucesso!');
  40 |     } catch (err) {
  41 |       setError(err instanceof ApiError ? err.message : 'Erro ao atualizar perfil.');
  42 |     } finally {
  43 |       setSaving(false);
  44 |     }
  45 |   }
  46 | 
  47 |   return (
  48 |     <AppShell sectionTitle="Configurações de perfil">
  49 |       <div className="stack" style={{ maxWidth: 720 }}>
  50 |         <div>
  51 |           <h1>Configurações do instrutor</h1>
  52 |           <p className="muted" style={{ marginTop: 4 }}>
  53 |             Edite seus dados de contato, valor por hora, região de atuação e apresentação pública
  54 |             (US08).
  55 |           </p>
  56 |         </div>
  57 | 
  58 |         <ErrorBanner message={error} />
  59 |         <SuccessBanner message={success} />
  60 | 
  61 |         <form onSubmit={handleSubmit} className="panel stack">
  62 |           <div className="grid g2">
  63 |             <div className="form-group">
  64 |               <label className="form-label" htmlFor="ip-nome">
  65 |                 Nome completo
  66 |               </label>
  67 |               <input
  68 |                 id="ip-nome"
  69 |                 type="text"
  70 |                 required
  71 |                 value={nome}
  72 |                 onChange={(e) => setNome(e.target.value)}
  73 |               />
  74 |             </div>
  75 |             <div className="form-group">
  76 |               <label className="form-label" htmlFor="ip-tel">
  77 |                 Telefone
  78 |               </label>
  79 |               <input
  80 |                 id="ip-tel"
  81 |                 type="tel"
  82 |                 required
  83 |                 value={telefone}
  84 |                 onChange={(e) => setTelefone(e.target.value)}
  85 |               />
  86 |             </div>
  87 |           </div>
  88 | 
  89 |           <div className="grid g3">
  90 |             <div className="form-group">
  91 |               <label className="form-label" htmlFor="ip-mun">
  92 |                 Município
  93 |               </label>
  94 |               <input
  95 |                 id="ip-mun"
  96 |                 type="text"
  97 |                 required
  98 |                 value={municipio}
  99 |                 onChange={(e) => setMunicipio(e.target.value)}
 100 |               />
 101 |             </div>
 102 |             <div className="form-group">
 103 |               <label className="form-label" htmlFor="ip-uf">
 104 |                 UF
 105 |               </label>
 106 |               <input
 107 |                 id="ip-uf"
 108 |                 type="text"
 109 |                 required
 110 |                 maxLength={2}
 111 |                 value={uf}
 112 |                 onChange={(e) => setUf(e.target.value.toUpperCase())}
 113 |               />
 114 |             </div>
 115 |             <div className="form-group">
 116 |               <label className="form-label" htmlFor="ip-preco">
 117 |                 Preço por hora (R$)
 118 |               </label>
 119 |               <input
 120 |                 id="ip-preco"
 121 |                 type="number"
 122 |                 required
 123 |                 min={20}
 124 |                 max={1000}
 125 |                 step="1"
 126 |                 value={precoHora}
 127 |                 onChange={(e) => setPrecoHora(e.target.value)}
 128 |               />
 129 |             </div>
 130 |           </div>
 131 | 
 132 |           <div className="form-group">
 133 |             <label className="form-label" htmlFor="ip-reg">
 134 |               Região de atuação
 135 |             </label>
 136 |             <input
 137 |               id="ip-reg"
 138 |               type="text"
 139 |               required
 140 |               value={regiaoAtuacao}
 141 |               onChange={(e) => setRegiaoAtuacao(e.target.value)}
 142 |             />
 143 |           </div>
 144 | 
 145 |           <div className="form-group">
 146 |             <label className="form-label" htmlFor="ip-bio">
 147 |               Apresentação profissional
 148 |             </label>
 149 |             <textarea
 150 |               id="ip-bio"
 151 |               value={bio}
 152 |               onChange={(e) => setBio(e.target.value)}
 153 |             />
 154 |           </div>
 155 | 
 156 |           <div>
 157 |             <button type="submit" className="btn" disabled={saving}>
 158 |               {saving ? 'Salvando...' : 'Salvar alterações'}
 159 |             </button>
 160 |           </div>
 161 |         </form>
 162 |       </div>
 163 |     </AppShell>
 164 |   );
 165 | }
 166 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../contexts/AuthContext` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../services/auth.service` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../services/instructor.service` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../services/api` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 8:** Linha em branco para separação visual entre blocos.
- **Linha 9:** Declara função ou componente funcional React reutilizável.
- **Linha 10:** Consome o contexto global `AuthContext` para acessar o usuário autenticado e funções de sessão.
- **Linha 11:** Linha em branco para separação visual entre blocos.
- **Linha 12:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 13:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 14:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 15:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 16:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 17:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 18:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 19:** Linha em branco para separação visual entre blocos.
- **Linha 20:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 21:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 22:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 23:** Linha em branco para separação visual entre blocos.
- **Linha 24:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSaving(true);`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 29:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 30:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authService.updateMyProfile({ nome, telefone, municipio, uf: uf.toUpperCase() })`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instructorService.updateMyProfessionalProfile({`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora: Number(precoHora),`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atuacao: regiaoAtuacao,`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bio,`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}),`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`]);`).
- **Linha 38:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess('Perfil profissional atualizado com sucesso!');`).
- **Linha 40:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao atualizar perfil.');`).
- **Linha 42:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSaving(false);`).
- **Linha 44:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 45:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 46:** Linha em branco para separação visual entre blocos.
- **Linha 47:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 48:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Configurações de perfil">`).
- **Linha 49:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack" style={{ maxWidth: 720 }}>`).
- **Linha 50:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 51:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Configurações do instrutor</h1>`).
- **Linha 52:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Edite seus dados de contato, valor por hora, região de atuação e apresentação pú`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(US08).`).
- **Linha 55:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 56:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 57:** Linha em branco para separação visual entre blocos.
- **Linha 58:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 59:** Elemento JSX estruturando a interface semântica e acessível do componente (`<SuccessBanner message={success} />`).
- **Linha 60:** Linha em branco para separação visual entre blocos.
- **Linha 61:** Elemento JSX estruturando a interface semântica e acessível do componente (`<form onSubmit={handleSubmit} className="panel stack">`).
- **Linha 62:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 63:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 64:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="ip-nome">`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Nome completo`).
- **Linha 66:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 67:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="ip-nome"`).
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={nome}`).
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setNome(e.target.value)}`).
- **Linha 73:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 74:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 75:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 76:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="ip-tel">`).
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Telefone`).
- **Linha 78:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 79:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="ip-tel"`).
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="tel"`).
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={telefone}`).
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setTelefone(e.target.value)}`).
- **Linha 85:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 86:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 87:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 88:** Linha em branco para separação visual entre blocos.
- **Linha 89:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g3">`).
- **Linha 90:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 91:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="ip-mun">`).
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Município`).
- **Linha 93:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 94:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 95:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="ip-mun"`).
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={municipio}`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setMunicipio(e.target.value)}`).
- **Linha 100:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 101:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 102:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 103:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="ip-uf">`).
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`UF`).
- **Linha 105:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 106:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 107:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="ip-uf"`).
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 110:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`maxLength={2}`).
- **Linha 111:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={uf}`).
- **Linha 112:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setUf(e.target.value.toUpperCase())}`).
- **Linha 113:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 114:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 115:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 116:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="ip-preco">`).
- **Linha 117:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Preço por hora (R$)`).
- **Linha 118:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 119:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="ip-preco"`).
- **Linha 121:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="number"`).
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 123:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`min={20}`).
- **Linha 124:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`max={1000}`).
- **Linha 125:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`step="1"`).
- **Linha 126:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={precoHora}`).
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setPrecoHora(e.target.value)}`).
- **Linha 128:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 129:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 130:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 131:** Linha em branco para separação visual entre blocos.
- **Linha 132:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 133:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="ip-reg">`).
- **Linha 134:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Região de atuação`).
- **Linha 135:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 136:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 137:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="ip-reg"`).
- **Linha 138:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 139:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 140:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={regiaoAtuacao}`).
- **Linha 141:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setRegiaoAtuacao(e.target.value)}`).
- **Linha 142:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 143:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 144:** Linha em branco para separação visual entre blocos.
- **Linha 145:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 146:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="ip-bio">`).
- **Linha 147:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Apresentação profissional`).
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 149:** Elemento JSX estruturando a interface semântica e acessível do componente (`<textarea`).
- **Linha 150:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="ip-bio"`).
- **Linha 151:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={bio}`).
- **Linha 152:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setBio(e.target.value)}`).
- **Linha 153:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 154:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 155:** Linha em branco para separação visual entre blocos.
- **Linha 156:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 157:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="submit" className="btn" disabled={saving}>`).
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{saving ? 'Salvando...' : 'Salvar alterações'}`).
- **Linha 159:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 160:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 161:** Elemento JSX estruturando a interface semântica e acessível do componente (`</form>`).
- **Linha 162:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 163:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 164:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 165:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 166:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/instrutor/InstructorSchedulePage.tsx`

- **Caminho completo:** `frontend/src/pages/instrutor/InstructorSchedulePage.tsx`
- **Total de linhas:** 319
- **Finalidade:** Implementa tela operacional do módulo do Instrutor (US08–US13, US15), conectada ao banco MySQL.
- **Dependências:** `react`, `react-router-dom`, `../../components/AppShell`, `../../services/booking.service`, `../../types`, `../../services/api`, `../../utils/format`, `../../components/StatusBadge`, `../../components/Modal`, `../../components/Feedback`
- **Relação com outros arquivos:** Protegida por `ProtectedRoute`, utiliza `AppShell` e serviços de API correspondentes.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Acessível após login como INSTRUTOR ou ADMIN conforme rotas em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 12 | `InstructorSchedulePage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 42 | `handleStatus` | Sim (`async`) | `id: number, acao: 'CONFIRMAR' \| 'RECUSAR' \| 'CANCELAR'` | `inferido pelo TypeScript` |
| 57 | `handleProposeReschedule` | Sim (`async`) | `e: React.FormEvent` | `inferido pelo TypeScript` |
| 83 | `handleRespondReschedule` | Sim (`async`) | `id: number, decisao: 'ACEITAR' \| 'RECUSAR'` | `inferido pelo TypeScript` |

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
   9 | import { Modal } from '../../components/Modal';
  10 | import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';
  11 | 
  12 | export function InstructorSchedulePage() {
  13 |   const [bookings, setBookings] = useState<Booking[]>([]);
  14 |   const [statusFilter, setStatusFilter] = useState('');
  15 |   const [loading, setLoading] = useState(true);
  16 |   const [busyId, setBusyId] = useState<number | null>(null);
  17 |   const [error, setError] = useState<string | null>(null);
  18 |   const [success, setSuccess] = useState<string | null>(null);
  19 | 
  20 |   // Modal de reagendamento
  21 |   const [rescheduleTarget, setRescheduleTarget] = useState<Booking | null>(null);
  22 |   const [novaDataHora, setNovaDataHora] = useState('');
  23 |   const [motivoReag, setMotivoReag] = useState('');
  24 | 
  25 |   const load = useCallback(async () => {
  26 |     setLoading(true);
  27 |     try {
  28 |       const res = await bookingService.list(statusFilter || undefined);
  29 |       setBookings(res.agendamentos);
  30 |       setError(null);
  31 |     } catch {
  32 |       setError('Erro ao carregar sua agenda e solicitações.');
  33 |     } finally {
  34 |       setLoading(false);
  35 |     }
  36 |   }, [statusFilter]);
  37 | 
  38 |   useEffect(() => {
  39 |     load();
  40 |   }, [load]);
  41 | 
  42 |   async function handleStatus(id: number, acao: 'CONFIRMAR' | 'RECUSAR' | 'CANCELAR') {
  43 |     setBusyId(id);
  44 |     setError(null);
  45 |     setSuccess(null);
  46 |     try {
  47 |       await bookingService.updateStatus(id, acao);
  48 |       setSuccess(`Agendamento #${id} atualizado (${acao}).`);
  49 |       await load();
  50 |     } catch (err) {
  51 |       setError(err instanceof ApiError ? err.message : 'Erro ao alterar estado.');
  52 |     } finally {
  53 |       setBusyId(null);
  54 |     }
  55 |   }
  56 | 
  57 |   async function handleProposeReschedule(e: React.FormEvent) {
  58 |     e.preventDefault();
  59 |     if (!rescheduleTarget) return;
  60 |     setBusyId(rescheduleTarget.id);
  61 |     setError(null);
  62 |     setSuccess(null);
  63 |     try {
  64 |       await bookingService.proposeReschedule(
  65 |         rescheduleTarget.id,
  66 |         novaDataHora.replace('T', ' '),
  67 |         motivoReag.trim()
  68 |       );
  69 |       setSuccess(
  70 |         `Proposta de reagendamento enviada ao candidato para a aula #${rescheduleTarget.id}.`
  71 |       );
  72 |       setRescheduleTarget(null);
  73 |       setNovaDataHora('');
  74 |       setMotivoReag('');
  75 |       await load();
  76 |     } catch (err) {
  77 |       setError(err instanceof ApiError ? err.message : 'Erro ao propor reagendamento.');
  78 |     } finally {
  79 |       setBusyId(null);
  80 |     }
  81 |   }
  82 | 
  83 |   async function handleRespondReschedule(id: number, decisao: 'ACEITAR' | 'RECUSAR') {
  84 |     setBusyId(id);
  85 |     setError(null);
  86 |     setSuccess(null);
  87 |     try {
  88 |       await bookingService.respondReschedule(id, decisao);
  89 |       setSuccess(`Resposta de reagendamento registrada para a aula #${id}.`);
  90 |       await load();
  91 |     } catch (err) {
  92 |       setError(err instanceof ApiError ? err.message : 'Erro ao responder reagendamento.');
  93 |     } finally {
  94 |       setBusyId(null);
  95 |     }
  96 |   }
  97 | 
  98 |   return (
  99 |     <AppShell sectionTitle="Solicitações e agenda">
 100 |       <div className="stack">
 101 |         <div className="row between">
 102 |           <div>
 103 |             <h1>Solicitações e agenda</h1>
 104 |             <p className="muted" style={{ marginTop: 4 }}>
 105 |               Gerencie pedidos de aula, confirmações, reagendamentos e cancelamentos (US11 / RN02).
 106 |             </p>
 107 |           </div>
 108 |           <Link to="/instrutor/disponibilidade" className="btn btn-outline">
 109 |             Configurar horários
 110 |           </Link>
 111 |         </div>
 112 | 
 113 |         <div className="row">
 114 |           <label className="form-label" htmlFor="ins-ag-filter">
 115 |             Filtrar estado:
 116 |           </label>
 117 |           <select
 118 |             id="ins-ag-filter"
 119 |             value={statusFilter}
 120 |             onChange={(e) => setStatusFilter(e.target.value)}
 121 |             style={{ width: 240 }}
 122 |           >
 123 |             <option value="">Todos os estados</option>
 124 |             <option value="SOLICITADO">Solicitado</option>
 125 |             <option value="CONFIRMADO">Confirmado</option>
 126 |             <option value="REAGENDAMENTO_PROPOSTO">Reagendamento proposto</option>
 127 |             <option value="CONCLUIDO">Concluído</option>
 128 |             <option value="RECUSADO">Recusado</option>
 129 |             <option value="CANCELADO">Cancelado</option>
 130 |           </select>
 131 |         </div>
 132 | 
 133 |         <ErrorBanner message={error} />
 134 |         <SuccessBanner message={success} />
 135 | 
 136 |         {loading ? (
 137 |           <LoadingState message="Carregando agendamentos..." />
 138 |         ) : bookings.length === 0 ? (
 139 |           <EmptyState
 140 |             title="Nenhum agendamento neste filtro"
 141 |             description="Novas solicitações de candidatos aparecerão aqui automaticamente."
 142 |           />
 143 |         ) : (
 144 |           <div className="stack">
 145 |             {bookings.map((b) => (
 146 |               <article key={b.id} className="panel stack-sm">
 147 |                 <div className="row between">
 148 |                   <div>
 149 |                     <div className="row" style={{ gap: 8 }}>
 150 |                       <strong>
 151 |                         Aula #{b.id} • {b.candidato_nome}
 152 |                       </strong>
 153 |                       <StatusBadge status={b.status} />
 154 |                     </div>
 155 |                     <small>
 156 |                       {LABELS_SERVICO[b.tipo_servico] || b.tipo_servico} •{' '}
 157 |                       {formatDateTime(b.data_hora)} ({b.duracao_minutos} min) •{' '}
 158 |                       {b.ponto_encontro}
 159 |                     </small>
 160 |                   </div>
 161 |                   <strong className="number" style={{ fontSize: 17 }}>
 162 |                     {formatCurrency(b.preco_contratado)}
 163 |                   </strong>
 164 |                 </div>
 165 | 
 166 |                 {b.status === 'REAGENDAMENTO_PROPOSTO' && b.data_hora_proposta && (
 167 |                   <div className="note stack-sm">
 168 |                     <div>
 169 |                       <strong>Reagendamento proposto por {b.proposto_por}:</strong>{' '}
 170 |                       {formatDateTime(b.data_hora_proposta)}
 171 |                       {b.motivo_alteracao ? ` — ${b.motivo_alteracao}` : ''}
 172 |                     </div>
 173 |                     {b.proposto_por === 'CANDIDATO' && (
 174 |                       <div className="row">
 175 |                         <button
 176 |                           type="button"
 177 |                           className="btn btn-sm"
 178 |                           disabled={busyId === b.id}
 179 |                           onClick={() => handleRespondReschedule(b.id, 'ACEITAR')}
 180 |                         >
 181 |                           Aceitar reagendamento
 182 |                         </button>
 183 |                         <button
 184 |                           type="button"
 185 |                           className="btn btn-outline btn-sm"
 186 |                           disabled={busyId === b.id}
 187 |                           onClick={() => handleRespondReschedule(b.id, 'RECUSAR')}
 188 |                         >
 189 |                           Recusar
 190 |                         </button>
 191 |                       </div>
 192 |                     )}
 193 |                   </div>
 194 |                 )}
 195 | 
 196 |                 <div className="line" />
 197 |                 <div className="row between">
 198 |                   <div className="row" style={{ gap: 8 }}>
 199 |                     {b.status === 'SOLICITADO' && (
 200 |                       <>
 201 |                         <button
 202 |                           type="button"
 203 |                           className="btn btn-sm"
 204 |                           disabled={busyId === b.id}
 205 |                           onClick={() => handleStatus(b.id, 'CONFIRMAR')}
 206 |                         >
 207 |                           Aceitar aula
 208 |                         </button>
 209 |                         <button
 210 |                           type="button"
 211 |                           className="btn btn-danger btn-sm"
 212 |                           disabled={busyId === b.id}
 213 |                           onClick={() => handleStatus(b.id, 'RECUSAR')}
 214 |                         >
 215 |                           Recusar
 216 |                         </button>
 217 |                       </>
 218 |                     )}
 219 | 
 220 |                     {(b.status === 'SOLICITADO' || b.status === 'CONFIRMADO') && (
 221 |                       <button
 222 |                         type="button"
 223 |                         className="btn btn-outline btn-sm"
 224 |                         onClick={() => {
 225 |                           setRescheduleTarget(b);
 226 |                           setNovaDataHora(b.data_hora.slice(0, 16).replace(' ', 'T'));
 227 |                           setMotivoReag('');
 228 |                         }}
 229 |                       >
 230 |                         Propor reagendamento
 231 |                       </button>
 232 |                     )}
 233 | 
 234 |                     {b.status === 'CONFIRMADO' && (
 235 |                       <Link to={`/instrutor/aulas?agendamento=${b.id}`} className="btn btn-sm">
 236 |                         Registrar / Concluir aula
 237 |                       </Link>
 238 |                     )}
 239 | 
 240 |                     {(b.status === 'CONFIRMADO' || b.status === 'CONCLUIDO') && (
 241 |                       <Link
 242 |                         to={`/instrutor/mensagens?agendamento=${b.id}`}
 243 |                         className="btn btn-outline btn-sm"
 244 |                       >
 245 |                         Chat
 246 |                       </Link>
 247 |                     )}
 248 |                   </div>
 249 | 
 250 |                   {['SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO'].includes(b.status) && (
 251 |                     <button
 252 |                       type="button"
 253 |                       className="btn btn-outline btn-sm"
 254 |                       disabled={busyId === b.id}
 255 |                       onClick={() => handleStatus(b.id, 'CANCELAR')}
 256 |                     >
 257 |                       Cancelar
 258 |                     </button>
 259 |                   )}
 260 |                 </div>
 261 |               </article>
 262 |             ))}
 263 |           </div>
 264 |         )}
 265 | 
 266 |         <Modal
 267 |           open={Boolean(rescheduleTarget)}
 268 |           title={`Propor reagendamento — Aula #${rescheduleTarget?.id || ''}`}
 269 |           onClose={() => setRescheduleTarget(null)}
 270 |         >
 271 |           <form onSubmit={handleProposeReschedule} className="stack">
 272 |             <p className="muted">
 273 |               O horário original ({formatDateTime(rescheduleTarget?.data_hora)}) permanece
 274 |               preservado até a resposta do candidato.
 275 |             </p>
 276 |             <div className="form-group">
 277 |               <label className="form-label" htmlFor="reag-dt">
 278 |                 Nova data e horário *
 279 |               </label>
 280 |               <input
 281 |                 id="reag-dt"
 282 |                 type="datetime-local"
 283 |                 required
 284 |                 value={novaDataHora}
 285 |                 onChange={(e) => setNovaDataHora(e.target.value)}
 286 |               />
 287 |             </div>
 288 |             <div className="form-group">
 289 |               <label className="form-label" htmlFor="reag-mot">
 290 |                 Motivo da proposta *
 291 |               </label>
 292 |               <textarea
 293 |                 id="reag-mot"
 294 |                 required
 295 |                 minLength={3}
 296 |                 placeholder="Informe o motivo do ajuste de horário..."
 297 |                 value={motivoReag}
 298 |                 onChange={(e) => setMotivoReag(e.target.value)}
 299 |               />
 300 |             </div>
 301 |             <div className="row">
 302 |               <button type="submit" className="btn" disabled={busyId !== null}>
 303 |                 Enviar proposta
 304 |               </button>
 305 |               <button
 306 |                 type="button"
 307 |                 className="btn btn-outline"
 308 |                 onClick={() => setRescheduleTarget(null)}
 309 |               >
 310 |                 Cancelar
 311 |               </button>
 312 |             </div>
 313 |           </form>
 314 |         </Modal>
 315 |       </div>
 316 |     </AppShell>
 317 |   );
 318 | }
 319 | 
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
- **Linha 9:** Importa módulos, tipos ou utilitários de `../../components/Modal` para uso neste arquivo.
- **Linha 10:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 11:** Linha em branco para separação visual entre blocos.
- **Linha 12:** Declara função ou componente funcional React reutilizável.
- **Linha 13:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 14:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 15:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 16:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 17:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 18:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 19:** Linha em branco para separação visual entre blocos.
- **Linha 20:** Comentário explicativo de código / documentação interna.
- **Linha 21:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 22:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 23:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 24:** Linha em branco para separação visual entre blocos.
- **Linha 25:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 27:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 28:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBookings(res.agendamentos);`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 31:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao carregar sua agenda e solicitações.');`).
- **Linha 33:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 35:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [statusFilter]);`).
- **Linha 37:** Linha em branco para separação visual entre blocos.
- **Linha 38:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`load();`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [load]);`).
- **Linha 41:** Linha em branco para separação visual entre blocos.
- **Linha 42:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusyId(id);`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 46:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 47:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(`Agendamento #${id} atualizado (${acao}).`);`).
- **Linha 49:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 50:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao alterar estado.');`).
- **Linha 52:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusyId(null);`).
- **Linha 54:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 55:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 56:** Linha em branco para separação visual entre blocos.
- **Linha 57:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 59:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusyId(rescheduleTarget.id);`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 63:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 64:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`rescheduleTarget.id,`).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`novaDataHora.replace('T', ' '),`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivoReag.trim()`).
- **Linha 68:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``Proposta de reagendamento enviada ao candidato para a aula #${rescheduleTarget.`).
- **Linha 71:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setRescheduleTarget(null);`).
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setNovaDataHora('');`).
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setMotivoReag('');`).
- **Linha 75:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 76:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao propor reagendamento.'`).
- **Linha 78:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusyId(null);`).
- **Linha 80:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 81:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 82:** Linha em branco para separação visual entre blocos.
- **Linha 83:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusyId(id);`).
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 86:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 87:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 88:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(`Resposta de reagendamento registrada para a aula #${id}.`);`).
- **Linha 90:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 91:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao responder reagendament`).
- **Linha 93:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 94:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setBusyId(null);`).
- **Linha 95:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 96:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 97:** Linha em branco para separação visual entre blocos.
- **Linha 98:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 99:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Solicitações e agenda">`).
- **Linha 100:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 101:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 102:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 103:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Solicitações e agenda</h1>`).
- **Linha 104:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Gerencie pedidos de aula, confirmações, reagendamentos e cancelamentos (US11 / R`).
- **Linha 106:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 107:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 108:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to="/instrutor/disponibilidade" className="btn btn-outline">`).
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Configurar horários`).
- **Linha 110:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 111:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 112:** Linha em branco para separação visual entre blocos.
- **Linha 113:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 114:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="ins-ag-filter">`).
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Filtrar estado:`).
- **Linha 116:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 117:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 118:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="ins-ag-filter"`).
- **Linha 119:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={statusFilter}`).
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setStatusFilter(e.target.value)}`).
- **Linha 121:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`style={{ width: 240 }}`).
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 123:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="">Todos os estados</option>`).
- **Linha 124:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="SOLICITADO">Solicitado</option>`).
- **Linha 125:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="CONFIRMADO">Confirmado</option>`).
- **Linha 126:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="REAGENDAMENTO_PROPOSTO">Reagendamento proposto</option>`).
- **Linha 127:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="CONCLUIDO">Concluído</option>`).
- **Linha 128:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="RECUSADO">Recusado</option>`).
- **Linha 129:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="CANCELADO">Cancelado</option>`).
- **Linha 130:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 131:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 132:** Linha em branco para separação visual entre blocos.
- **Linha 133:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 134:** Elemento JSX estruturando a interface semântica e acessível do componente (`<SuccessBanner message={success} />`).
- **Linha 135:** Linha em branco para separação visual entre blocos.
- **Linha 136:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 137:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando agendamentos..." />`).
- **Linha 138:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : bookings.length === 0 ? (`).
- **Linha 139:** Elemento JSX estruturando a interface semântica e acessível do componente (`<EmptyState`).
- **Linha 140:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title="Nenhum agendamento neste filtro"`).
- **Linha 141:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`description="Novas solicitações de candidatos aparecerão aqui automaticamente."`).
- **Linha 142:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 143:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 144:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 145:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{bookings.map((b) => (`).
- **Linha 146:** Elemento JSX estruturando a interface semântica e acessível do componente (`<article key={b.id} className="panel stack-sm">`).
- **Linha 147:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 149:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" style={{ gap: 8 }}>`).
- **Linha 150:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>`).
- **Linha 151:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Aula #{b.id} • {b.candidato_nome}`).
- **Linha 152:** Elemento JSX estruturando a interface semântica e acessível do componente (`</strong>`).
- **Linha 153:** Elemento JSX estruturando a interface semântica e acessível do componente (`<StatusBadge status={b.status} />`).
- **Linha 154:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 155:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 156:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{LABELS_SERVICO[b.tipo_servico] || b.tipo_servico} •{' '}`).
- **Linha 157:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{formatDateTime(b.data_hora)} ({b.duracao_minutos} min) •{' '}`).
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{b.ponto_encontro}`).
- **Linha 159:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 160:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 161:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong className="number" style={{ fontSize: 17 }}>`).
- **Linha 162:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{formatCurrency(b.preco_contratado)}`).
- **Linha 163:** Elemento JSX estruturando a interface semântica e acessível do componente (`</strong>`).
- **Linha 164:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 165:** Linha em branco para separação visual entre blocos.
- **Linha 166:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{b.status === 'REAGENDAMENTO_PROPOSTO' && b.data_hora_proposta && (`).
- **Linha 167:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="note stack-sm">`).
- **Linha 168:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 169:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>Reagendamento proposto por {b.proposto_por}:</strong>{' '}`).
- **Linha 170:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{formatDateTime(b.data_hora_proposta)}`).
- **Linha 171:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{b.motivo_alteracao ? ` — ${b.motivo_alteracao}` : ''}`).
- **Linha 172:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 173:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{b.proposto_por === 'CANDIDATO' && (`).
- **Linha 174:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 175:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 176:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 177:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-sm"`).
- **Linha 178:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disabled={busyId === b.id}`).
- **Linha 179:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => handleRespondReschedule(b.id, 'ACEITAR')}`).
- **Linha 180:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 181:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Aceitar reagendamento`).
- **Linha 182:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 183:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 184:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 185:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-outline btn-sm"`).
- **Linha 186:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disabled={busyId === b.id}`).
- **Linha 187:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => handleRespondReschedule(b.id, 'RECUSAR')}`).
- **Linha 188:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 189:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Recusar`).
- **Linha 190:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 191:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 192:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 193:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 194:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 195:** Linha em branco para separação visual entre blocos.
- **Linha 196:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="line" />`).
- **Linha 197:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 198:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row" style={{ gap: 8 }}>`).
- **Linha 199:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{b.status === 'SOLICITADO' && (`).
- **Linha 200:** Elemento JSX estruturando a interface semântica e acessível do componente (`<>`).
- **Linha 201:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 202:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 203:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-sm"`).
- **Linha 204:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disabled={busyId === b.id}`).
- **Linha 205:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => handleStatus(b.id, 'CONFIRMAR')}`).
- **Linha 206:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 207:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Aceitar aula`).
- **Linha 208:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 209:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 210:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 211:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-danger btn-sm"`).
- **Linha 212:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disabled={busyId === b.id}`).
- **Linha 213:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => handleStatus(b.id, 'RECUSAR')}`).
- **Linha 214:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 215:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Recusar`).
- **Linha 216:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 217:** Elemento JSX estruturando a interface semântica e acessível do componente (`</>`).
- **Linha 218:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 219:** Linha em branco para separação visual entre blocos.
- **Linha 220:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{(b.status === 'SOLICITADO' || b.status === 'CONFIRMADO') && (`).
- **Linha 221:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 222:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 223:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-outline btn-sm"`).
- **Linha 224:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => {`).
- **Linha 225:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setRescheduleTarget(b);`).
- **Linha 226:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setNovaDataHora(b.data_hora.slice(0, 16).replace(' ', 'T'));`).
- **Linha 227:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setMotivoReag('');`).
- **Linha 228:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}}`).
- **Linha 229:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 230:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Propor reagendamento`).
- **Linha 231:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 232:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 233:** Linha em branco para separação visual entre blocos.
- **Linha 234:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{b.status === 'CONFIRMADO' && (`).
- **Linha 235:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link to={`/instrutor/aulas?agendamento=${b.id}`} className="btn btn-sm">`).
- **Linha 236:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Registrar / Concluir aula`).
- **Linha 237:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 238:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 239:** Linha em branco para separação visual entre blocos.
- **Linha 240:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{(b.status === 'CONFIRMADO' || b.status === 'CONCLUIDO') && (`).
- **Linha 241:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Link`).
- **Linha 242:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`to={`/instrutor/mensagens?agendamento=${b.id}`}`).
- **Linha 243:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-outline btn-sm"`).
- **Linha 244:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 245:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Chat`).
- **Linha 246:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Link>`).
- **Linha 247:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 248:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 249:** Linha em branco para separação visual entre blocos.
- **Linha 250:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{['SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO'].includes(b.status) && (`).
- **Linha 251:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 252:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 253:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-outline btn-sm"`).
- **Linha 254:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disabled={busyId === b.id}`).
- **Linha 255:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => handleStatus(b.id, 'CANCELAR')}`).
- **Linha 256:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 257:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Cancelar`).
- **Linha 258:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 259:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 260:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 261:** Elemento JSX estruturando a interface semântica e acessível do componente (`</article>`).
- **Linha 262:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))}`).
- **Linha 263:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 264:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 265:** Linha em branco para separação visual entre blocos.
- **Linha 266:** Elemento JSX estruturando a interface semântica e acessível do componente (`<Modal`).
- **Linha 267:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`open={Boolean(rescheduleTarget)}`).
- **Linha 268:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title={`Propor reagendamento — Aula #${rescheduleTarget?.id || ''}`}`).
- **Linha 269:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClose={() => setRescheduleTarget(null)}`).
- **Linha 270:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 271:** Elemento JSX estruturando a interface semântica e acessível do componente (`<form onSubmit={handleProposeReschedule} className="stack">`).
- **Linha 272:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted">`).
- **Linha 273:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`O horário original ({formatDateTime(rescheduleTarget?.data_hora)}) permanece`).
- **Linha 274:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preservado até a resposta do candidato.`).
- **Linha 275:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 276:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 277:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="reag-dt">`).
- **Linha 278:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Nova data e horário *`).
- **Linha 279:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 280:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 281:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="reag-dt"`).
- **Linha 282:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="datetime-local"`).
- **Linha 283:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 284:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={novaDataHora}`).
- **Linha 285:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setNovaDataHora(e.target.value)}`).
- **Linha 286:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 287:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 288:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 289:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="reag-mot">`).
- **Linha 290:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Motivo da proposta *`).
- **Linha 291:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 292:** Elemento JSX estruturando a interface semântica e acessível do componente (`<textarea`).
- **Linha 293:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="reag-mot"`).
- **Linha 294:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 295:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`minLength={3}`).
- **Linha 296:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Informe o motivo do ajuste de horário..."`).
- **Linha 297:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={motivoReag}`).
- **Linha 298:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setMotivoReag(e.target.value)}`).
- **Linha 299:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 300:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 301:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row">`).
- **Linha 302:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="submit" className="btn" disabled={busyId !== null}>`).
- **Linha 303:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Enviar proposta`).
- **Linha 304:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 305:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 306:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 307:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-outline"`).
- **Linha 308:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => setRescheduleTarget(null)}`).
- **Linha 309:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 310:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Cancelar`).
- **Linha 311:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 312:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 313:** Elemento JSX estruturando a interface semântica e acessível do componente (`</form>`).
- **Linha 314:** Elemento JSX estruturando a interface semântica e acessível do componente (`</Modal>`).
- **Linha 315:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 316:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 317:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 318:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 319:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/src/pages/instrutor/InstructorVehiclesPage.tsx`

- **Caminho completo:** `frontend/src/pages/instrutor/InstructorVehiclesPage.tsx`
- **Total de linhas:** 235
- **Finalidade:** Implementa tela operacional do módulo do Instrutor (US08–US13, US15), conectada ao banco MySQL.
- **Dependências:** `react`, `../../components/AppShell`, `../../services/instructor.service`, `../../contexts/AuthContext`, `../../types`, `../../services/api`, `../../components/Feedback`
- **Relação com outros arquivos:** Protegida por `ProtectedRoute`, utiliza `AppShell` e serviços de API correspondentes.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Acessível após login como INSTRUTOR ou ADMIN conforme rotas em `frontend/src/App.tsx`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 9 | `InstructorVehiclesPage` | Não | `sem parâmetros` | `inferido pelo TypeScript` |
| 40 | `handleCreate` | Sim (`async`) | `e: React.FormEvent` | `inferido pelo TypeScript` |
| 65 | `handleDelete` | Sim (`async`) | `id: number` | `inferido pelo TypeScript` |
| 77 | `handleToggleNoVehicle` | Sim (`async`) | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```tsx
   1 | import React, { useCallback, useEffect, useState } from 'react';
   2 | import { AppShell } from '../../components/AppShell';
   3 | import { instructorService } from '../../services/instructor.service';
   4 | import { useAuth } from '../../contexts/AuthContext';
   5 | import { Vehicle } from '../../types';
   6 | import { ApiError } from '../../services/api';
   7 | import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';
   8 | 
   9 | export function InstructorVehiclesPage() {
  10 |   const { user, refreshUser } = useAuth();
  11 |   const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  12 |   const [modelo, setModelo] = useState('');
  13 |   const [ano, setAno] = useState('2023');
  14 |   const [placa, setPlaca] = useState('');
  15 |   const [cambio, setCambio] = useState<'MANUAL' | 'AUTOMATICO'>('MANUAL');
  16 |   const [documentoInfo, setDocumentoInfo] = useState('');
  17 | 
  18 |   const [loading, setLoading] = useState(true);
  19 |   const [saving, setSaving] = useState(false);
  20 |   const [error, setError] = useState<string | null>(null);
  21 |   const [success, setSuccess] = useState<string | null>(null);
  22 | 
  23 |   const load = useCallback(async () => {
  24 |     setLoading(true);
  25 |     try {
  26 |       const res = await instructorService.listVehicles();
  27 |       setVehicles(res.veiculos);
  28 |       setError(null);
  29 |     } catch {
  30 |       setError('Erro ao carregar veículos.');
  31 |     } finally {
  32 |       setLoading(false);
  33 |     }
  34 |   }, []);
  35 | 
  36 |   useEffect(() => {
  37 |     load();
  38 |   }, [load]);
  39 | 
  40 |   async function handleCreate(e: React.FormEvent) {
  41 |     e.preventDefault();
  42 |     setSaving(true);
  43 |     setError(null);
  44 |     setSuccess(null);
  45 |     try {
  46 |       await instructorService.createVehicle({
  47 |         modelo: modelo.trim(),
  48 |         ano: Number(ano),
  49 |         placa: placa.trim().toUpperCase(),
  50 |         cambio,
  51 |         documento_info: documentoInfo.trim() || undefined,
  52 |       });
  53 |       setModelo('');
  54 |       setPlaca('');
  55 |       setDocumentoInfo('');
  56 |       setSuccess('Veículo cadastrado com sucesso!');
  57 |       await load();
  58 |     } catch (err) {
  59 |       setError(err instanceof ApiError ? err.message : 'Erro ao cadastrar veículo.');
  60 |     } finally {
  61 |       setSaving(false);
  62 |     }
  63 |   }
  64 | 
  65 |   async function handleDelete(id: number) {
  66 |     setError(null);
  67 |     setSuccess(null);
  68 |     try {
  69 |       await instructorService.deleteVehicle(id);
  70 |       setSuccess('Veículo removido.');
  71 |       await load();
  72 |     } catch (err) {
  73 |       setError(err instanceof ApiError ? err.message : 'Erro ao remover veículo.');
  74 |     }
  75 |   }
  76 | 
  77 |   async function handleToggleNoVehicle() {
  78 |     setError(null);
  79 |     try {
  80 |       await instructorService.updateMyProfessionalProfile({
  81 |         atende_sem_veiculo: !Boolean(user?.atende_sem_veiculo),
  82 |       });
  83 |       await refreshUser();
  84 |       setSuccess('Preferência de atendimento sem veículo próprio atualizada.');
  85 |     } catch (err) {
  86 |       setError(err instanceof ApiError ? err.message : 'Erro ao atualizar preferência.');
  87 |     }
  88 |   }
  89 | 
  90 |   return (
  91 |     <AppShell sectionTitle="Meus veículos">
  92 |       <div className="stack">
  93 |         <div className="row between">
  94 |           <div>
  95 |             <h1>Meus veículos</h1>
  96 |             <p className="muted" style={{ marginTop: 4 }}>
  97 |               Gerencie os veículos utilizados nas aulas práticas (US09).
  98 |             </p>
  99 |           </div>
 100 |           <label className="panel-compact row" style={{ cursor: 'pointer' }}>
 101 |             <input
 102 |               type="checkbox"
 103 |               checked={Boolean(user?.atende_sem_veiculo)}
 104 |               onChange={handleToggleNoVehicle}
 105 |             />
 106 |             <span>Também atendo no veículo do aluno</span>
 107 |           </label>
 108 |         </div>
 109 | 
 110 |         <ErrorBanner message={error} />
 111 |         <SuccessBanner message={success} />
 112 | 
 113 |         <div className="grid g-asym">
 114 |           <div className="panel stack">
 115 |             <h2>Veículos cadastrados ({vehicles.length})</h2>
 116 |             {loading ? (
 117 |               <LoadingState message="Carregando veículos..." />
 118 |             ) : vehicles.length === 0 ? (
 119 |               <EmptyState
 120 |                 title="Nenhum veículo cadastrado"
 121 |                 description="Cadastre seu veículo ao lado ou habilite o atendimento no veículo do aluno."
 122 |               />
 123 |             ) : (
 124 |               vehicles.map((v) => (
 125 |                 <div key={v.id} className="panel-compact row between">
 126 |                   <div>
 127 |                     <strong>
 128 |                       {v.modelo} ({v.ano})
 129 |                     </strong>
 130 |                     <br />
 131 |                     <small>
 132 |                       Placa: {v.placa} • Câmbio: {v.cambio}
 133 |                     </small>
 134 |                     {v.documento_info && (
 135 |                       <>
 136 |                         <br />
 137 |                         <small className="green">{v.documento_info}</small>
 138 |                       </>
 139 |                     )}
 140 |                   </div>
 141 |                   <button
 142 |                     type="button"
 143 |                     className="btn btn-danger btn-sm"
 144 |                     onClick={() => handleDelete(v.id)}
 145 |                   >
 146 |                     Remover
 147 |                   </button>
 148 |                 </div>
 149 |               ))
 150 |             )}
 151 |           </div>
 152 | 
 153 |           <form onSubmit={handleCreate} className="panel stack" style={{ alignSelf: 'start' }}>
 154 |             <h2>Cadastrar veículo</h2>
 155 |             <div className="form-group">
 156 |               <label className="form-label" htmlFor="veh-mod">
 157 |                 Modelo *
 158 |               </label>
 159 |               <input
 160 |                 id="veh-mod"
 161 |                 type="text"
 162 |                 required
 163 |                 placeholder="Ex.: Fiat Argo 1.0"
 164 |                 value={modelo}
 165 |                 onChange={(e) => setModelo(e.target.value)}
 166 |               />
 167 |             </div>
 168 | 
 169 |             <div className="grid g2">
 170 |               <div className="form-group">
 171 |                 <label className="form-label" htmlFor="veh-ano">
 172 |                   Ano *
 173 |                 </label>
 174 |                 <input
 175 |                   id="veh-ano"
 176 |                   type="number"
 177 |                   required
 178 |                   min={1995}
 179 |                   max={2027}
 180 |                   value={ano}
 181 |                   onChange={(e) => setAno(e.target.value)}
 182 |                 />
 183 |               </div>
 184 |               <div className="form-group">
 185 |                 <label className="form-label" htmlFor="veh-placa">
 186 |                   Placa * (Mercosul ou antiga)
 187 |                 </label>
 188 |                 <input
 189 |                   id="veh-placa"
 190 |                   type="text"
 191 |                   required
 192 |                   placeholder="ABC1D23"
 193 |                   value={placa}
 194 |                   onChange={(e) => setPlaca(e.target.value.toUpperCase())}
 195 |                 />
 196 |               </div>
 197 |             </div>
 198 | 
 199 |             <div className="form-group">
 200 |               <label className="form-label" htmlFor="veh-cambio">
 201 |                 Câmbio *
 202 |               </label>
 203 |               <select
 204 |                 id="veh-cambio"
 205 |                 value={cambio}
 206 |                 onChange={(e) => setCambio(e.target.value as 'MANUAL' | 'AUTOMATICO')}
 207 |               >
 208 |                 <option value="MANUAL">Manual</option>
 209 |                 <option value="AUTOMATICO">Automático</option>
 210 |               </select>
 211 |             </div>
 212 | 
 213 |             <div className="form-group">
 214 |               <label className="form-label" htmlFor="veh-doc">
 215 |                 Informações documentais (opcional)
 216 |               </label>
 217 |               <input
 218 |                 id="veh-doc"
 219 |                 type="text"
 220 |                 placeholder="Ex.: CRLV 2026 regular, duplo comando"
 221 |                 value={documentoInfo}
 222 |                 onChange={(e) => setDocumentoInfo(e.target.value)}
 223 |               />
 224 |             </div>
 225 | 
 226 |             <button type="submit" className="btn" disabled={saving}>
 227 |               {saving ? 'Cadastrando...' : 'Adicionar veículo'}
 228 |             </button>
 229 |           </form>
 230 |         </div>
 231 |       </div>
 232 |     </AppShell>
 233 |   );
 234 | }
 235 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `react` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../../components/AppShell` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../../services/instructor.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../../contexts/AuthContext` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../../types` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../../services/api` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../../components/Feedback` para uso neste arquivo.
- **Linha 8:** Linha em branco para separação visual entre blocos.
- **Linha 9:** Declara função ou componente funcional React reutilizável.
- **Linha 10:** Consome o contexto global `AuthContext` para acessar o usuário autenticado e funções de sessão.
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
- **Linha 21:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 22:** Linha em branco para separação visual entre blocos.
- **Linha 23:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(true);`).
- **Linha 25:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 26:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setVehicles(res.veiculos);`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 29:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError('Erro ao carregar veículos.');`).
- **Linha 31:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setLoading(false);`).
- **Linha 33:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, []);`).
- **Linha 35:** Linha em branco para separação visual entre blocos.
- **Linha 36:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`load();`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}, [load]);`).
- **Linha 39:** Linha em branco para separação visual entre blocos.
- **Linha 40:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`e.preventDefault();`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSaving(true);`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 45:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 46:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`modelo: modelo.trim(),`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ano: Number(ano),`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placa: placa.trim().toUpperCase(),`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cambio,`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`documento_info: documentoInfo.trim() || undefined,`).
- **Linha 52:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setModelo('');`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setPlaca('');`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setDocumentoInfo('');`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess('Veículo cadastrado com sucesso!');`).
- **Linha 57:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 58:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao cadastrar veículo.');`).
- **Linha 60:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSaving(false);`).
- **Linha 62:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 63:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 64:** Linha em branco para separação visual entre blocos.
- **Linha 65:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess(null);`).
- **Linha 68:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 69:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess('Veículo removido.');`).
- **Linha 71:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 72:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao remover veículo.');`).
- **Linha 74:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 75:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 76:** Linha em branco para separação visual entre blocos.
- **Linha 77:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(null);`).
- **Linha 79:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 80:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`atende_sem_veiculo: !Boolean(user?.atende_sem_veiculo),`).
- **Linha 82:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 83:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setSuccess('Preferência de atendimento sem veículo próprio atualizada.');`).
- **Linha 85:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 86:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`setError(err instanceof ApiError ? err.message : 'Erro ao atualizar preferência.`).
- **Linha 87:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 88:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 89:** Linha em branco para separação visual entre blocos.
- **Linha 90:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 91:** Elemento JSX estruturando a interface semântica e acessível do componente (`<AppShell sectionTitle="Meus veículos">`).
- **Linha 92:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="stack">`).
- **Linha 93:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="row between">`).
- **Linha 94:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 95:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h1>Meus veículos</h1>`).
- **Linha 96:** Elemento JSX estruturando a interface semântica e acessível do componente (`<p className="muted" style={{ marginTop: 4 }}>`).
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Gerencie os veículos utilizados nas aulas práticas (US09).`).
- **Linha 98:** Elemento JSX estruturando a interface semântica e acessível do componente (`</p>`).
- **Linha 99:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 100:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="panel-compact row" style={{ cursor: 'pointer' }}>`).
- **Linha 101:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="checkbox"`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`checked={Boolean(user?.atende_sem_veiculo)}`).
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={handleToggleNoVehicle}`).
- **Linha 105:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 106:** Elemento JSX estruturando a interface semântica e acessível do componente (`<span>Também atendo no veículo do aluno</span>`).
- **Linha 107:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 108:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 109:** Linha em branco para separação visual entre blocos.
- **Linha 110:** Elemento JSX estruturando a interface semântica e acessível do componente (`<ErrorBanner message={error} />`).
- **Linha 111:** Elemento JSX estruturando a interface semântica e acessível do componente (`<SuccessBanner message={success} />`).
- **Linha 112:** Linha em branco para separação visual entre blocos.
- **Linha 113:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g-asym">`).
- **Linha 114:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="panel stack">`).
- **Linha 115:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Veículos cadastrados ({vehicles.length})</h2>`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{loading ? (`).
- **Linha 117:** Elemento JSX estruturando a interface semântica e acessível do componente (`<LoadingState message="Carregando veículos..." />`).
- **Linha 118:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : vehicles.length === 0 ? (`).
- **Linha 119:** Elemento JSX estruturando a interface semântica e acessível do componente (`<EmptyState`).
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`title="Nenhum veículo cadastrado"`).
- **Linha 121:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`description="Cadastre seu veículo ao lado ou habilite o atendimento no veículo d`).
- **Linha 122:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 123:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) : (`).
- **Linha 124:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`vehicles.map((v) => (`).
- **Linha 125:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div key={v.id} className="panel-compact row between">`).
- **Linha 126:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div>`).
- **Linha 127:** Elemento JSX estruturando a interface semântica e acessível do componente (`<strong>`).
- **Linha 128:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{v.modelo} ({v.ano})`).
- **Linha 129:** Elemento JSX estruturando a interface semântica e acessível do componente (`</strong>`).
- **Linha 130:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 131:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small>`).
- **Linha 132:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Placa: {v.placa} • Câmbio: {v.cambio}`).
- **Linha 133:** Elemento JSX estruturando a interface semântica e acessível do componente (`</small>`).
- **Linha 134:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{v.documento_info && (`).
- **Linha 135:** Elemento JSX estruturando a interface semântica e acessível do componente (`<>`).
- **Linha 136:** Elemento JSX estruturando a interface semântica e acessível do componente (`<br />`).
- **Linha 137:** Elemento JSX estruturando a interface semântica e acessível do componente (`<small className="green">{v.documento_info}</small>`).
- **Linha 138:** Elemento JSX estruturando a interface semântica e acessível do componente (`</>`).
- **Linha 139:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 140:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 141:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button`).
- **Linha 142:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="button"`).
- **Linha 143:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`className="btn btn-danger btn-sm"`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onClick={() => handleDelete(v.id)}`).
- **Linha 145:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 146:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Remover`).
- **Linha 147:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 148:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 149:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`))`).
- **Linha 150:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)}`).
- **Linha 151:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 152:** Linha em branco para separação visual entre blocos.
- **Linha 153:** Elemento JSX estruturando a interface semântica e acessível do componente (`<form onSubmit={handleCreate} className="panel stack" style={{ alignSelf: '`).
- **Linha 154:** Elemento JSX estruturando a interface semântica e acessível do componente (`<h2>Cadastrar veículo</h2>`).
- **Linha 155:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 156:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="veh-mod">`).
- **Linha 157:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Modelo *`).
- **Linha 158:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 159:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 160:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="veh-mod"`).
- **Linha 161:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 162:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 163:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Ex.: Fiat Argo 1.0"`).
- **Linha 164:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={modelo}`).
- **Linha 165:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setModelo(e.target.value)}`).
- **Linha 166:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 167:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 168:** Linha em branco para separação visual entre blocos.
- **Linha 169:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="grid g2">`).
- **Linha 170:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 171:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="veh-ano">`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Ano *`).
- **Linha 173:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 174:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 175:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="veh-ano"`).
- **Linha 176:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="number"`).
- **Linha 177:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 178:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`min={1995}`).
- **Linha 179:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`max={2027}`).
- **Linha 180:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={ano}`).
- **Linha 181:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setAno(e.target.value)}`).
- **Linha 182:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 183:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 184:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 185:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="veh-placa">`).
- **Linha 186:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Placa * (Mercosul ou antiga)`).
- **Linha 187:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 188:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 189:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="veh-placa"`).
- **Linha 190:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 191:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`required`).
- **Linha 192:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="ABC1D23"`).
- **Linha 193:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={placa}`).
- **Linha 194:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setPlaca(e.target.value.toUpperCase())}`).
- **Linha 195:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 196:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 197:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 198:** Linha em branco para separação visual entre blocos.
- **Linha 199:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 200:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="veh-cambio">`).
- **Linha 201:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Câmbio *`).
- **Linha 202:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 203:** Elemento JSX estruturando a interface semântica e acessível do componente (`<select`).
- **Linha 204:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="veh-cambio"`).
- **Linha 205:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={cambio}`).
- **Linha 206:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setCambio(e.target.value as 'MANUAL' | 'AUTOMATICO')}`).
- **Linha 207:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`>`).
- **Linha 208:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="MANUAL">Manual</option>`).
- **Linha 209:** Elemento JSX estruturando a interface semântica e acessível do componente (`<option value="AUTOMATICO">Automático</option>`).
- **Linha 210:** Elemento JSX estruturando a interface semântica e acessível do componente (`</select>`).
- **Linha 211:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 212:** Linha em branco para separação visual entre blocos.
- **Linha 213:** Elemento JSX estruturando a interface semântica e acessível do componente (`<div className="form-group">`).
- **Linha 214:** Elemento JSX estruturando a interface semântica e acessível do componente (`<label className="form-label" htmlFor="veh-doc">`).
- **Linha 215:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Informações documentais (opcional)`).
- **Linha 216:** Elemento JSX estruturando a interface semântica e acessível do componente (`</label>`).
- **Linha 217:** Elemento JSX estruturando a interface semântica e acessível do componente (`<input`).
- **Linha 218:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id="veh-doc"`).
- **Linha 219:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`type="text"`).
- **Linha 220:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placeholder="Ex.: CRLV 2026 regular, duplo comando"`).
- **Linha 221:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`value={documentoInfo}`).
- **Linha 222:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`onChange={(e) => setDocumentoInfo(e.target.value)}`).
- **Linha 223:** Elemento JSX estruturando a interface semântica e acessível do componente (`/>`).
- **Linha 224:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 225:** Linha em branco para separação visual entre blocos.
- **Linha 226:** Elemento JSX estruturando a interface semântica e acessível do componente (`<button type="submit" className="btn" disabled={saving}>`).
- **Linha 227:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{saving ? 'Cadastrando...' : 'Adicionar veículo'}`).
- **Linha 228:** Elemento JSX estruturando a interface semântica e acessível do componente (`</button>`).
- **Linha 229:** Elemento JSX estruturando a interface semântica e acessível do componente (`</form>`).
- **Linha 230:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 231:** Elemento JSX estruturando a interface semântica e acessível do componente (`</div>`).
- **Linha 232:** Elemento JSX estruturando a interface semântica e acessível do componente (`</AppShell>`).
- **Linha 233:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 234:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 235:** Linha em branco para separação visual entre blocos.

---
