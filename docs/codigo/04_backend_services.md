# Capítulo 4 — Back-end: Serviços de Negócio (RN01–RN07)

> Parte integrante do Relatório de Código Linha a Linha do projeto acadêmico **AutoConecta V1.0 (UEPB)**.
> Retornar ao índice principal: [RELATORIO_CODIGO_LINHA_A_LINHA.md](../RELATORIO_CODIGO_LINHA_A_LINHA.md)

Total de arquivos neste capítulo: **15**

---
## Arquivo: `backend/src/services/admin.service.ts`

- **Caminho completo:** `backend/src/services/admin.service.ts`
- **Total de linhas:** 190
- **Finalidade:** Implementa as regras de negócio, transações InnoDB, verificações de permissão/propriedade e auditoria do módulo.
- **Dependências:** `mysql2/promise`, `../config/database`, `../repositories/instructor.repository`, `../repositories/document.repository`, `../repositories/complaint.repository`, `../repositories/user.repository`, `../repositories/booking.repository`, `../repositories/payment.repository`, `./audit.service`, `../types`, `../utils/errors`
- **Relação com outros arquivos:** Orquestra repositórios em `backend/src/repositories/`, registra trilha em `audit.service.ts` e é chamado por `backend/src/controllers/`.
- **Regras de negócio relacionadas:** RN01 (aprovação administrativa), RN05/US17 (acesso exclusivo ADMIN) e trilha de auditoria imutável.
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 13 | `getAdminDashboard` | Sim (`async`) | `sem parâmetros` | `inferido pelo TypeScript` |
| 49 | `listInstructorsForValidation` | Sim (`async`) | `status?: string` | `inferido pelo TypeScript` |
| 129 | `listComplaintsAdmin` | Sim (`async`) | `status?: string` | `inferido pelo TypeScript` |
| 171 | `listUsersAdmin` | Sim (`async`) | `perfil?: string` | `inferido pelo TypeScript` |
| 175 | `listBookingsAdmin` | Sim (`async`) | `status?: string` | `inferido pelo TypeScript` |
| 179 | `listPaymentsAdmin` | Sim (`async`) | `status?: string` | `inferido pelo TypeScript` |

### Código numerado

```ts
   1 | import { RowDataPacket } from 'mysql2/promise';
   2 | import { query, withTransaction } from '../config/database';
   3 | import * as instructorRepo from '../repositories/instructor.repository';
   4 | import * as documentRepo from '../repositories/document.repository';
   5 | import * as complaintRepo from '../repositories/complaint.repository';
   6 | import * as userRepo from '../repositories/user.repository';
   7 | import * as bookingRepo from '../repositories/booking.repository';
   8 | import * as paymentRepo from '../repositories/payment.repository';
   9 | import * as auditService from './audit.service';
  10 | import { AuthUser } from '../types';
  11 | import { Errors } from '../utils/errors';
  12 | 
  13 | export async function getAdminDashboard() {
  14 |   const [counts] = await query<RowDataPacket[]>(`
  15 |     SELECT
  16 |       (SELECT COUNT(*) FROM instrutores WHERE status_validacao = 'APROVADO' AND autorizacao_validade >= CURDATE()) AS instrutores_ativos,
  17 |       (SELECT COUNT(*) FROM instrutores WHERE status_validacao IN ('PENDENTE', 'CORRECAO_SOLICITADA')) AS instrutores_pendentes,
  18 |       (SELECT COUNT(*) FROM usuarios WHERE perfil = 'CANDIDATO') AS total_candidatos,
  19 |       (SELECT COUNT(*) FROM agendamentos WHERE status = 'CONFIRMADO') AS aulas_confirmadas,
  20 |       (SELECT COUNT(*) FROM agendamentos WHERE status = 'CONCLUIDO') AS aulas_concluidas,
  21 |       (SELECT COUNT(*) FROM denuncias WHERE status IN ('ABERTA', 'EM_ANALISE')) AS denuncias_abertas,
  22 |       (SELECT COALESCE(SUM(valor_total), 0.00) FROM pagamentos WHERE status = 'CONFIRMADO') AS volume_demo_confirmado
  23 |   `);
  24 | 
  25 |   const [pendentes, denuncias, auditoriaRecente] = await Promise.all([
  26 |     instructorRepo.listInstructorsForAdmin(),
  27 |     complaintRepo.listComplaints({}),
  28 |     auditService.getAuditLogs({ limit: 10 }),
  29 |   ]);
  30 | 
  31 |   return {
  32 |     indicadores: {
  33 |       instrutores_ativos: Number(counts.instrutores_ativos),
  34 |       instrutores_pendentes: Number(counts.instrutores_pendentes),
  35 |       total_candidatos: Number(counts.total_candidatos),
  36 |       aulas_confirmadas: Number(counts.aulas_confirmadas),
  37 |       aulas_concluidas: Number(counts.aulas_concluidas),
  38 |       denuncias_abertas: Number(counts.denuncias_abertas),
  39 |       volume_demo_confirmado: Number(counts.volume_demo_confirmado),
  40 |     },
  41 |     fila_validacao: pendentes
  42 |       .filter((i) => i.status_validacao === 'PENDENTE' || i.status_validacao === 'CORRECAO_SOLICITADA')
  43 |       .slice(0, 6),
  44 |     denuncias_recentes: denuncias.slice(0, 5),
  45 |     auditoria_recente: auditoriaRecente,
  46 |   };
  47 | }
  48 | 
  49 | export async function listInstructorsForValidation(status?: string) {
  50 |   const instructors = await instructorRepo.listInstructorsForAdmin(status);
  51 |   const withDocs = await Promise.all(
  52 |     instructors.map(async (inst) => {
  53 |       const documentos = await documentRepo.listDocumentsByInstructor(Number(inst.id));
  54 |       return {
  55 |         ...inst,
  56 |         preco_hora: Number(inst.preco_hora),
  57 |         nota_media: Number(inst.nota_media),
  58 |         documentos,
  59 |       };
  60 |     })
  61 |   );
  62 |   return withDocs;
  63 | }
  64 | 
  65 | export async function decideInstructorValidation(
  66 |   authUser: AuthUser,
  67 |   instrutorId: number,
  68 |   input: {
  69 |     status_validacao: string;
  70 |     justificativa: string;
  71 |     documentos?: Array<{ id: number; status: string; observacao_admin?: string }>;
  72 |   },
  73 |   ipOrigem?: string
  74 | ) {
  75 |   if (authUser.perfil !== 'ADMIN') {
  76 |     throw Errors.forbidden('Apenas administradores podem alterar o estado de validação.');
  77 |   }
  78 | 
  79 |   await withTransaction(async (conn) => {
  80 |     const inst = await instructorRepo.findInstructorInternalById(instrutorId, conn);
  81 |     if (!inst) throw Errors.notFound('Instrutor não encontrado.');
  82 | 
  83 |     await instructorRepo.updateInstructorValidation(
  84 |       conn,
  85 |       instrutorId,
  86 |       input.status_validacao,
  87 |       input.justificativa,
  88 |       authUser.id
  89 |     );
  90 | 
  91 |     if (input.documentos && input.documentos.length > 0) {
  92 |       for (const doc of input.documentos) {
  93 |         await documentRepo.updateDocumentStatus(
  94 |           conn,
  95 |           doc.id,
  96 |           instrutorId,
  97 |           doc.status,
  98 |           doc.observacao_admin
  99 |         );
 100 |       }
 101 |     } else if (input.status_validacao === 'APROVADO' || input.status_validacao === 'RECUSADO') {
 102 |       // Atualiza documentos pendentes conforme decisão geral
 103 |       await conn.execute(
 104 |         `UPDATE documentos_instrutor
 105 |             SET status = ?, observacao_admin = ?
 106 |           WHERE instrutor_id = ? AND status = 'PENDENTE'`,
 107 |         [input.status_validacao, input.justificativa, instrutorId]
 108 |       );
 109 |     }
 110 | 
 111 |     await auditService.logAudit(
 112 |       {
 113 |         responsavelId: authUser.id,
 114 |         entidade: 'INSTRUTOR',
 115 |         entidadeId: instrutorId,
 116 |         acao: `VALIDACAO_${input.status_validacao}`,
 117 |         detalhes: `Decisão administrativa acadêmica para instrutor #${instrutorId} (${inst.nome}): ${input.justificativa}`,
 118 |         ipOrigem,
 119 |       },
 120 |       conn
 121 |     );
 122 |   });
 123 | 
 124 |   const updated = await instructorRepo.findInstructorInternalById(instrutorId);
 125 |   const documentos = await documentRepo.listDocumentsByInstructor(instrutorId);
 126 |   return { ...updated, documentos };
 127 | }
 128 | 
 129 | export async function listComplaintsAdmin(status?: string) {
 130 |   return complaintRepo.listComplaints({ status });
 131 | }
 132 | 
 133 | export async function decideComplaintAdmin(
 134 |   authUser: AuthUser,
 135 |   complaintId: number,
 136 |   input: { status: string; justificativa_admin: string },
 137 |   ipOrigem?: string
 138 | ) {
 139 |   if (authUser.perfil !== 'ADMIN') {
 140 |     throw Errors.forbidden('Apenas administradores podem analisar denúncias.');
 141 |   }
 142 | 
 143 |   await withTransaction(async (conn) => {
 144 |     const existing = await complaintRepo.findComplaintById(complaintId, conn);
 145 |     if (!existing) throw Errors.notFound('Denúncia não encontrada.');
 146 | 
 147 |     await complaintRepo.updateComplaintAdmin(
 148 |       conn,
 149 |       complaintId,
 150 |       input.status,
 151 |       input.justificativa_admin,
 152 |       authUser.id
 153 |     );
 154 | 
 155 |     await auditService.logAudit(
 156 |       {
 157 |         responsavelId: authUser.id,
 158 |         entidade: 'DENUNCIA',
 159 |         entidadeId: complaintId,
 160 |         acao: `DENUNCIA_${input.status}`,
 161 |         detalhes: `Análise administrativa: ${input.justificativa_admin}`,
 162 |         ipOrigem,
 163 |       },
 164 |       conn
 165 |     );
 166 |   });
 167 | 
 168 |   return complaintRepo.findComplaintById(complaintId);
 169 | }
 170 | 
 171 | export async function listUsersAdmin(perfil?: string) {
 172 |   return userRepo.listAllUsersAdmin(perfil);
 173 | }
 174 | 
 175 | export async function listBookingsAdmin(status?: string) {
 176 |   return bookingRepo.listBookings({ status });
 177 | }
 178 | 
 179 | export async function listPaymentsAdmin(status?: string) {
 180 |   return paymentRepo.listPayments({ status });
 181 | }
 182 | 
 183 | export async function listAuditAdmin(filters: {
 184 |   entidade?: string;
 185 |   acao?: string;
 186 |   limit?: number;
 187 | }) {
 188 |   return auditService.getAuditLogs(filters);
 189 | }
 190 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `mysql2/promise` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../repositories/instructor.repository` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../repositories/document.repository` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../repositories/complaint.repository` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../repositories/user.repository` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../repositories/booking.repository` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `../repositories/payment.repository` para uso neste arquivo.
- **Linha 9:** Importa módulos, tipos ou utilitários de `./audit.service` para uso neste arquivo.
- **Linha 10:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 11:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 12:** Linha em branco para separação visual entre blocos.
- **Linha 13:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 14:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SELECT`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(SELECT COUNT(*) FROM instrutores WHERE status_validacao = 'APROVADO' AND autori`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(SELECT COUNT(*) FROM instrutores WHERE status_validacao IN ('PENDENTE', 'CORREC`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(SELECT COUNT(*) FROM usuarios WHERE perfil = 'CANDIDATO') AS total_candidatos,`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(SELECT COUNT(*) FROM agendamentos WHERE status = 'CONFIRMADO') AS aulas_confirm`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(SELECT COUNT(*) FROM agendamentos WHERE status = 'CONCLUIDO') AS aulas_concluid`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(SELECT COUNT(*) FROM denuncias WHERE status IN ('ABERTA', 'EM_ANALISE')) AS den`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(SELECT COALESCE(SUM(valor_total), 0.00) FROM pagamentos WHERE status = 'CONFIRM`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``);`).
- **Linha 24:** Linha em branco para separação visual entre blocos.
- **Linha 25:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instructorRepo.listInstructorsForAdmin(),`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`complaintRepo.listComplaints({}),`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`auditService.getAuditLogs({ limit: 10 }),`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`]);`).
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`indicadores: {`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutores_ativos: Number(counts.instrutores_ativos),`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutores_pendentes: Number(counts.instrutores_pendentes),`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`total_candidatos: Number(counts.total_candidatos),`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aulas_confirmadas: Number(counts.aulas_confirmadas),`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aulas_concluidas: Number(counts.aulas_concluidas),`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`denuncias_abertas: Number(counts.denuncias_abertas),`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`volume_demo_confirmado: Number(counts.volume_demo_confirmado),`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fila_validacao: pendentes`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.filter((i) => i.status_validacao === 'PENDENTE' || i.status_validacao === 'CORR`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.slice(0, 6),`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`denuncias_recentes: denuncias.slice(0, 5),`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`auditoria_recente: auditoriaRecente,`).
- **Linha 46:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 47:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 48:** Linha em branco para separação visual entre blocos.
- **Linha 49:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 50:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 51:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instructors.map(async (inst) => {`).
- **Linha 53:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 54:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`...inst,`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora: Number(inst.preco_hora),`).
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nota_media: Number(inst.nota_media),`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`documentos,`).
- **Linha 59:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 60:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 61:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 62:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 63:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 64:** Linha em branco para separação visual entre blocos.
- **Linha 65:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number,`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input: {`).
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_validacao: string;`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa: string;`).
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`documentos?: Array<{ id: number; status: string; observacao_admin?: string }>;`).
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem?: string`).
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 75:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 76:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 77:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 78:** Linha em branco para separação visual entre blocos.
- **Linha 79:** Inicia transação SQL InnoDB garantindo atomicidade (`COMMIT` em sucesso ou `ROLLBACK` automático em erro).
- **Linha 80:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 81:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 82:** Linha em branco para separação visual entre blocos.
- **Linha 83:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn,`).
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId,`).
- **Linha 86:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input.status_validacao,`).
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input.justificativa,`).
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser.id`).
- **Linha 89:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 90:** Linha em branco para separação visual entre blocos.
- **Linha 91:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (const doc of input.documentos) {`).
- **Linha 93:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 94:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn,`).
- **Linha 95:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`doc.id,`).
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId,`).
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`doc.status,`).
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`doc.observacao_admin`).
- **Linha 99:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 100:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else if (input.status_validacao === 'APROVADO' || input.status_validacao === '`).
- **Linha 102:** Comentário explicativo de código / documentação interna.
- **Linha 103:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``UPDATE documentos_instrutor`).
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SET status = ?, observacao_admin = ?`).
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE instrutor_id = ? AND status = 'PENDENTE'`,`).
- **Linha 107:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[input.status_validacao, input.justificativa, instrutorId]`).
- **Linha 108:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 109:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 110:** Linha em branco para separação visual entre blocos.
- **Linha 111:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 112:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 113:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: authUser.id,`).
- **Linha 114:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: 'INSTRUTOR',`).
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: instrutorId,`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: `VALIDACAO_${input.status_validacao}`,`).
- **Linha 117:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: `Decisão administrativa acadêmica para instrutor #${instrutorId} (${in`).
- **Linha 118:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem,`).
- **Linha 119:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn`).
- **Linha 121:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 122:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 123:** Linha em branco para separação visual entre blocos.
- **Linha 124:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 125:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 126:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 127:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 128:** Linha em branco para separação visual entre blocos.
- **Linha 129:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 130:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 131:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 132:** Linha em branco para separação visual entre blocos.
- **Linha 133:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 134:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 135:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`complaintId: number,`).
- **Linha 136:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input: { status: string; justificativa_admin: string },`).
- **Linha 137:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem?: string`).
- **Linha 138:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 139:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 140:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 141:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 142:** Linha em branco para separação visual entre blocos.
- **Linha 143:** Inicia transação SQL InnoDB garantindo atomicidade (`COMMIT` em sucesso ou `ROLLBACK` automático em erro).
- **Linha 144:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 145:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 146:** Linha em branco para separação visual entre blocos.
- **Linha 147:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 148:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn,`).
- **Linha 149:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`complaintId,`).
- **Linha 150:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input.status,`).
- **Linha 151:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input.justificativa_admin,`).
- **Linha 152:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser.id`).
- **Linha 153:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 154:** Linha em branco para separação visual entre blocos.
- **Linha 155:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 156:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 157:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: authUser.id,`).
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: 'DENUNCIA',`).
- **Linha 159:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: complaintId,`).
- **Linha 160:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: `DENUNCIA_${input.status}`,`).
- **Linha 161:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: `Análise administrativa: ${input.justificativa_admin}`,`).
- **Linha 162:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem,`).
- **Linha 163:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 164:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn`).
- **Linha 165:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 166:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 167:** Linha em branco para separação visual entre blocos.
- **Linha 168:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 169:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 170:** Linha em branco para separação visual entre blocos.
- **Linha 171:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 172:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 173:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 174:** Linha em branco para separação visual entre blocos.
- **Linha 175:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 176:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 177:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 178:** Linha em branco para separação visual entre blocos.
- **Linha 179:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 180:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 181:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 182:** Linha em branco para separação visual entre blocos.
- **Linha 183:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 184:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade?: string;`).
- **Linha 185:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao?: string;`).
- **Linha 186:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`limit?: number;`).
- **Linha 187:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}) {`).
- **Linha 188:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 189:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 190:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/services/audit.service.ts`

- **Caminho completo:** `backend/src/services/audit.service.ts`
- **Total de linhas:** 18
- **Finalidade:** Implementa as regras de negócio, transações InnoDB, verificações de permissão/propriedade e auditoria do módulo.
- **Dependências:** `mysql2/promise`, `../repositories/audit.repository`
- **Relação com outros arquivos:** Orquestra repositórios em `backend/src/repositories/`, registra trilha em `audit.service.ts` e é chamado por `backend/src/controllers/`.
- **Regras de negócio relacionadas:** RN01 (aprovação administrativa), RN05/US17 (acesso exclusivo ADMIN) e trilha de auditoria imutável.
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Código numerado

```ts
   1 | import { PoolConnection } from 'mysql2/promise';
   2 | import * as auditRepo from '../repositories/audit.repository';
   3 | 
   4 | export async function logAudit(
   5 |   input: auditRepo.CreateAuditInput,
   6 |   conn?: PoolConnection
   7 | ): Promise<void> {
   8 |   await auditRepo.insertAudit(input, conn);
   9 | }
  10 | 
  11 | export async function getAuditLogs(filters: {
  12 |   entidade?: string;
  13 |   acao?: string;
  14 |   limit?: number;
  15 | }) {
  16 |   return auditRepo.listAuditLogs(filters);
  17 | }
  18 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `mysql2/promise` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../repositories/audit.repository` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input: auditRepo.CreateAuditInput,`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn?: PoolConnection`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 8:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 9:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade?: string;`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao?: string;`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`limit?: number;`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}) {`).
- **Linha 16:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 17:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 18:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/services/auth.service.ts`

- **Caminho completo:** `backend/src/services/auth.service.ts`
- **Total de linhas:** 127
- **Finalidade:** Implementa as regras de negócio, transações InnoDB, verificações de permissão/propriedade e auditoria do módulo.
- **Dependências:** `bcryptjs`, `../config/database`, `../repositories/user.repository`, `./audit.service`, `../utils/errors`, `../utils/jwt`
- **Relação com outros arquivos:** Orquestra repositórios em `backend/src/repositories/`, registra trilha em `audit.service.ts` e é chamado por `backend/src/controllers/`.
- **Regras de negócio relacionadas:** US01, US17, RN05 (bcryptjs, JWT HttpOnly, CSRF Double-Submit, cadastro público restrito a candidato/instrutor).
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 25 | `registerUser` | Sim (`async`) | `input: RegisterInput, ipOrigem?: string` | `inferido pelo TypeScript` |
| 91 | `loginUser` | Sim (`async`) | `email: string, senha: string` | `inferido pelo TypeScript` |
| 120 | `getAuthenticatedProfile` | Sim (`async`) | `userId: number` | `inferido pelo TypeScript` |

### Código numerado

```ts
   1 | import bcrypt from 'bcryptjs';
   2 | import { withTransaction } from '../config/database';
   3 | import * as userRepo from '../repositories/user.repository';
   4 | import { logAudit } from './audit.service';
   5 | import { Errors } from '../utils/errors';
   6 | import { signAuthToken } from '../utils/jwt';
   7 | 
   8 | export interface RegisterInput {
   9 |   nome: string;
  10 |   email: string;
  11 |   telefone: string;
  12 |   municipio: string;
  13 |   uf: string;
  14 |   perfil: 'CANDIDATO' | 'INSTRUTOR';
  15 |   senha: string;
  16 |   objetivo?: string;
  17 |   categoria?: string;
  18 |   preco_hora?: number;
  19 |   regiao_atuacao?: string;
  20 |   autorizacao_numero?: string;
  21 |   autorizacao_validade?: string;
  22 |   bio?: string;
  23 | }
  24 | 
  25 | export async function registerUser(input: RegisterInput, ipOrigem?: string) {
  26 |   const existing = await userRepo.findUserByEmailWithPassword(input.email);
  27 |   if (existing) {
  28 |     throw Errors.conflict('Este e-mail já está cadastrado na plataforma.');
  29 |   }
  30 | 
  31 |   const senhaHash = await bcrypt.hash(input.senha, 10);
  32 | 
  33 |   const createdUserId = await withTransaction(async (conn) => {
  34 |     const userId = await userRepo.createUser(conn, {
  35 |       nome: input.nome,
  36 |       email: input.email,
  37 |       senhaHash,
  38 |       telefone: input.telefone,
  39 |       municipio: input.municipio,
  40 |       uf: input.uf,
  41 |       perfil: input.perfil,
  42 |     });
  43 | 
  44 |     if (input.perfil === 'CANDIDATO') {
  45 |       await userRepo.createCandidateProfile(
  46 |         conn,
  47 |         userId,
  48 |         input.objetivo || 'PRIMEIRA_HABILITACAO',
  49 |         input.categoria || 'B'
  50 |       );
  51 |     } else {
  52 |       // Todo instrutor recém-cadastrado inicia com status PENDENTE (RN01)
  53 |       await userRepo.createInstructorProfile(conn, userId, {
  54 |         precoHora: input.preco_hora ?? 80,
  55 |         regiaoAtuacao: input.regiao_atuacao || `${input.municipio} - ${input.uf}`,
  56 |         bio: input.bio || null,
  57 |         autorizacaoNumero: input.autorizacao_numero || null,
  58 |         autorizacaoValidade: input.autorizacao_validade || null,
  59 |       });
  60 |     }
  61 | 
  62 |     await logAudit(
  63 |       {
  64 |         responsavelId: userId,
  65 |         entidade: 'USUARIO',
  66 |         entidadeId: userId,
  67 |         acao: input.perfil === 'INSTRUTOR' ? 'CADASTRO_INSTRUTOR_PENDENTE' : 'CADASTRO_CANDIDATO',
  68 |         detalhes: `Novo cadastro de ${input.perfil} em ${input.municipio}/${input.uf}.`,
  69 |         ipOrigem,
  70 |       },
  71 |       conn
  72 |     );
  73 | 
  74 |     return userId;
  75 |   });
  76 | 
  77 |   const profile = await userRepo.findFullProfileByUserId(createdUserId);
  78 |   if (!profile) {
  79 |     throw Errors.notFound('Erro ao carregar perfil recém-criado.');
  80 |   }
  81 | 
  82 |   const token = signAuthToken({
  83 |     sub: Number(profile.id),
  84 |     perfil: profile.perfil,
  85 |     email: profile.email,
  86 |   });
  87 | 
  88 |   return { user: profile, token };
  89 | }
  90 | 
  91 | export async function loginUser(email: string, senha: string) {
  92 |   const userRow = await userRepo.findUserByEmailWithPassword(email);
  93 |   if (!userRow) {
  94 |     throw Errors.unauthorized('E-mail ou senha inválidos.');
  95 |   }
  96 | 
  97 |   const passwordValid = await bcrypt.compare(senha, userRow.senha_hash);
  98 |   if (!passwordValid) {
  99 |     throw Errors.unauthorized('E-mail ou senha inválidos.');
 100 |   }
 101 | 
 102 |   if (userRow.status_conta !== 'ATIVO') {
 103 |     throw Errors.forbidden('Sua conta encontra-se inativa ou suspensa.');
 104 |   }
 105 | 
 106 |   const profile = await userRepo.findFullProfileByUserId(userRow.id);
 107 |   if (!profile) {
 108 |     throw Errors.notFound('Usuário não encontrado.');
 109 |   }
 110 | 
 111 |   const token = signAuthToken({
 112 |     sub: userRow.id,
 113 |     perfil: userRow.perfil,
 114 |     email: userRow.email,
 115 |   });
 116 | 
 117 |   return { user: profile, token };
 118 | }
 119 | 
 120 | export async function getAuthenticatedProfile(userId: number) {
 121 |   const profile = await userRepo.findFullProfileByUserId(userId);
 122 |   if (!profile) {
 123 |     throw Errors.notFound('Usuário não encontrado.');
 124 |   }
 125 |   return profile;
 126 | }
 127 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `bcryptjs` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../repositories/user.repository` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `./audit.service` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../utils/jwt` para uso neste arquivo.
- **Linha 7:** Linha em branco para separação visual entre blocos.
- **Linha 8:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: string;`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: string;`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: string;`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: string;`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: string;`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: 'CANDIDATO' | 'INSTRUTOR';`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`senha: string;`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`objetivo?: string;`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`categoria?: string;`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora?: number;`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atuacao?: string;`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_numero?: string;`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_validade?: string;`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bio?: string;`).
- **Linha 23:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 24:** Linha em branco para separação visual entre blocos.
- **Linha 25:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 26:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 27:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 28:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 29:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Executa hashing/verificação segura de senha com `bcryptjs` (senhas nunca são gravadas em texto puro).
- **Linha 32:** Linha em branco para separação visual entre blocos.
- **Linha 33:** Inicia transação SQL InnoDB garantindo atomicidade (`COMMIT` em sucesso ou `ROLLBACK` automático em erro).
- **Linha 34:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: input.nome,`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: input.email,`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`senhaHash,`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: input.telefone,`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: input.municipio,`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: input.uf,`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: input.perfil,`).
- **Linha 42:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 43:** Linha em branco para separação visual entre blocos.
- **Linha 44:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 45:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn,`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`userId,`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input.objetivo || 'PRIMEIRA_HABILITACAO',`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input.categoria || 'B'`).
- **Linha 50:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else {`).
- **Linha 52:** Comentário explicativo de código / documentação interna.
- **Linha 53:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`precoHora: input.preco_hora ?? 80,`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiaoAtuacao: input.regiao_atuacao || `${input.municipio} - ${input.uf}`,`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bio: input.bio || null,`).
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacaoNumero: input.autorizacao_numero || null,`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacaoValidade: input.autorizacao_validade || null,`).
- **Linha 59:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 60:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 61:** Linha em branco para separação visual entre blocos.
- **Linha 62:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: userId,`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: 'USUARIO',`).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: userId,`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: input.perfil === 'INSTRUTOR' ? 'CADASTRO_INSTRUTOR_PENDENTE' : 'CADASTRO_C`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: `Novo cadastro de ${input.perfil} em ${input.municipio}/${input.uf}.`,`).
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem,`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn`).
- **Linha 72:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 73:** Linha em branco para separação visual entre blocos.
- **Linha 74:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 75:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 76:** Linha em branco para separação visual entre blocos.
- **Linha 77:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 78:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 79:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 80:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 81:** Linha em branco para separação visual entre blocos.
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const token = signAuthToken({`).
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`sub: Number(profile.id),`).
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: profile.perfil,`).
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: profile.email,`).
- **Linha 86:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 87:** Linha em branco para separação visual entre blocos.
- **Linha 88:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 89:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 90:** Linha em branco para separação visual entre blocos.
- **Linha 91:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 92:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 93:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 94:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 95:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 96:** Linha em branco para separação visual entre blocos.
- **Linha 97:** Executa hashing/verificação segura de senha com `bcryptjs` (senhas nunca são gravadas em texto puro).
- **Linha 98:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 99:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 100:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 101:** Linha em branco para separação visual entre blocos.
- **Linha 102:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 103:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 104:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 105:** Linha em branco para separação visual entre blocos.
- **Linha 106:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 107:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 108:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 109:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 110:** Linha em branco para separação visual entre blocos.
- **Linha 111:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const token = signAuthToken({`).
- **Linha 112:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`sub: userRow.id,`).
- **Linha 113:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: userRow.perfil,`).
- **Linha 114:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: userRow.email,`).
- **Linha 115:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 116:** Linha em branco para separação visual entre blocos.
- **Linha 117:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 118:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 119:** Linha em branco para separação visual entre blocos.
- **Linha 120:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 121:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 122:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 123:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 124:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 125:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 126:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 127:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/services/availability.service.ts`

- **Caminho completo:** `backend/src/services/availability.service.ts`
- **Total de linhas:** 165
- **Finalidade:** Implementa as regras de negócio, transações InnoDB, verificações de permissão/propriedade e auditoria do módulo.
- **Dependências:** `../repositories/availability.repository`, `../types`, `../utils/errors`, `../utils/date`
- **Relação com outros arquivos:** Orquestra repositórios em `backend/src/repositories/`, registra trilha em `audit.service.ts` e é chamado por `backend/src/controllers/`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 31 | `listMyAvailabilities` | Sim (`async`) | `authUser: AuthUser` | `inferido pelo TypeScript` |
| 135 | `deleteMyAvailability` | Sim (`async`) | `authUser: AuthUser, availabilityId: number` | `inferido pelo TypeScript` |

### Código numerado

```ts
   1 | import * as availabilityRepo from '../repositories/availability.repository';
   2 | import { AuthUser } from '../types';
   3 | import { Errors } from '../utils/errors';
   4 | import { timeToMinutes } from '../utils/date';
   5 | 
   6 | function ensureNoOverlapWithOwnWindows(
   7 |   existingList: Array<{ id: number; dia_semana: number; hora_inicio: string; hora_fim: string; ativo: number }>,
   8 |   diaSemana: number,
   9 |   horaInicio: string,
  10 |   horaFim: string,
  11 |   excludeId?: number
  12 | ): void {
  13 |   const newStart = timeToMinutes(horaInicio);
  14 |   const newEnd = timeToMinutes(horaFim);
  15 |   if (newEnd - newStart < 60) {
  16 |     throw Errors.badRequest('A janela de disponibilidade deve ter no mínimo 60 minutos.');
  17 |   }
  18 | 
  19 |   for (const item of existingList) {
  20 |     if (!item.ativo || item.id === excludeId || Number(item.dia_semana) !== diaSemana) continue;
  21 |     const s = timeToMinutes(String(item.hora_inicio));
  22 |     const e = timeToMinutes(String(item.hora_fim));
  23 |     if (newStart < e && newEnd > s) {
  24 |       throw Errors.conflict(
  25 |         `Já existe disponibilidade cadastrada nesse dia entre ${item.hora_inicio} e ${item.hora_fim}.`
  26 |       );
  27 |     }
  28 |   }
  29 | }
  30 | 
  31 | export async function listMyAvailabilities(authUser: AuthUser) {
  32 |   if (!authUser.instrutorId) {
  33 |     throw Errors.forbidden('Apenas instrutores podem gerenciar disponibilidades.');
  34 |   }
  35 |   return availabilityRepo.listAvailabilitiesByInstructor(authUser.instrutorId);
  36 | }
  37 | 
  38 | export async function createMyAvailability(
  39 |   authUser: AuthUser,
  40 |   data: { dia_semana: number; hora_inicio: string; hora_fim: string; regiao_atendimento?: string }
  41 | ) {
  42 |   if (!authUser.instrutorId) {
  43 |     throw Errors.forbidden('Apenas instrutores podem criar disponibilidades.');
  44 |   }
  45 | 
  46 |   const current = await availabilityRepo.listAvailabilitiesByInstructor(authUser.instrutorId);
  47 |   ensureNoOverlapWithOwnWindows(
  48 |     current as Array<{ id: number; dia_semana: number; hora_inicio: string; hora_fim: string; ativo: number }>,
  49 |     data.dia_semana,
  50 |     data.hora_inicio,
  51 |     data.hora_fim
  52 |   );
  53 | 
  54 |   const id = await availabilityRepo.createAvailability(authUser.instrutorId, data);
  55 |   return availabilityRepo.findAvailabilityById(id);
  56 | }
  57 | 
  58 | export async function updateMyAvailability(
  59 |   authUser: AuthUser,
  60 |   availabilityId: number,
  61 |   data: {
  62 |     dia_semana?: number;
  63 |     hora_inicio?: string;
  64 |     hora_fim?: string;
  65 |     regiao_atendimento?: string;
  66 |     ativo?: boolean;
  67 |   }
  68 | ) {
  69 |   if (!authUser.instrutorId) {
  70 |     throw Errors.forbidden('Apenas instrutores podem editar disponibilidades.');
  71 |   }
  72 | 
  73 |   const existing = await availabilityRepo.findAvailabilityById(availabilityId);
  74 |   if (!existing) throw Errors.notFound('Disponibilidade não encontrada.');
  75 |   if (Number(existing.instrutor_id) !== authUser.instrutorId) {
  76 |     throw Errors.forbidden('Você não tem permissão para editar esta disponibilidade.');
  77 |   }
  78 | 
  79 |   const nextDia = data.dia_semana ?? Number(existing.dia_semana);
  80 |   const nextInicio = data.hora_inicio ?? String(existing.hora_inicio);
  81 |   const nextFim = data.hora_fim ?? String(existing.hora_fim);
  82 |   const nextAtivo = data.ativo !== undefined ? data.ativo : Boolean(existing.ativo);
  83 | 
  84 |   const nextStartMin = timeToMinutes(nextInicio);
  85 |   const nextEndMin = timeToMinutes(nextFim);
  86 |   if (nextEndMin - nextStartMin < 60) {
  87 |     throw Errors.badRequest('Intervalo inválido: a hora final deve ser pelo menos 60 min após a inicial.');
  88 |   }
  89 | 
  90 |   // Verifica se a alteração invalida agendamentos futuros confirmados (US10)
  91 |   const confirmed = await availabilityRepo.findFutureConfirmedBookingsByInstructorDay(
  92 |     authUser.instrutorId,
  93 |     Number(existing.dia_semana)
  94 |   );
  95 |   const oldStartMin = timeToMinutes(String(existing.hora_inicio));
  96 |   const oldEndMin = timeToMinutes(String(existing.hora_fim));
  97 | 
  98 |   for (const b of confirmed) {
  99 |     const bStart = timeToMinutes(String(b.inicio_hhmm));
 100 |     const bEnd = timeToMinutes(String(b.fim_hhmm));
 101 |     const belongedToWindow = bStart >= oldStartMin && bEnd <= oldEndMin;
 102 |     if (!belongedToWindow) continue;
 103 | 
 104 |     const stillCovered =
 105 |       nextAtivo && nextDia === Number(existing.dia_semana) && bStart >= nextStartMin && bEnd <= nextEndMin;
 106 |     if (!stillCovered) {
 107 |       throw Errors.conflict(
 108 |         `Não é possível alterar esta janela: existe aula confirmada (#${b.id}) em ${b.data_hora}.`
 109 |       );
 110 |     }
 111 |   }
 112 | 
 113 |   if (nextAtivo) {
 114 |     const all = await availabilityRepo.listAvailabilitiesByInstructor(authUser.instrutorId);
 115 |     ensureNoOverlapWithOwnWindows(
 116 |       all as Array<{ id: number; dia_semana: number; hora_inicio: string; hora_fim: string; ativo: number }>,
 117 |       nextDia,
 118 |       nextInicio,
 119 |       nextFim,
 120 |       availabilityId
 121 |     );
 122 |   }
 123 | 
 124 |   await availabilityRepo.updateAvailability(availabilityId, {
 125 |     dia_semana: data.dia_semana,
 126 |     hora_inicio: data.hora_inicio,
 127 |     hora_fim: data.hora_fim,
 128 |     regiao_atendimento: data.regiao_atendimento,
 129 |     ativo: data.ativo !== undefined ? (data.ativo ? 1 : 0) : undefined,
 130 |   });
 131 | 
 132 |   return availabilityRepo.findAvailabilityById(availabilityId);
 133 | }
 134 | 
 135 | export async function deleteMyAvailability(authUser: AuthUser, availabilityId: number) {
 136 |   if (!authUser.instrutorId) {
 137 |     throw Errors.forbidden('Apenas instrutores podem remover disponibilidades.');
 138 |   }
 139 | 
 140 |   const existing = await availabilityRepo.findAvailabilityById(availabilityId);
 141 |   if (!existing) throw Errors.notFound('Disponibilidade não encontrada.');
 142 |   if (Number(existing.instrutor_id) !== authUser.instrutorId) {
 143 |     throw Errors.forbidden('Você não tem permissão para remover esta disponibilidade.');
 144 |   }
 145 | 
 146 |   const confirmed = await availabilityRepo.findFutureConfirmedBookingsByInstructorDay(
 147 |     authUser.instrutorId,
 148 |     Number(existing.dia_semana)
 149 |   );
 150 |   const oldStartMin = timeToMinutes(String(existing.hora_inicio));
 151 |   const oldEndMin = timeToMinutes(String(existing.hora_fim));
 152 | 
 153 |   for (const b of confirmed) {
 154 |     const bStart = timeToMinutes(String(b.inicio_hhmm));
 155 |     const bEnd = timeToMinutes(String(b.fim_hhmm));
 156 |     if (bStart >= oldStartMin && bEnd <= oldEndMin) {
 157 |       throw Errors.conflict(
 158 |         `Não é possível excluir esta disponibilidade: existe aula confirmada (#${b.id}) em ${b.data_hora}.`
 159 |       );
 160 |     }
 161 |   }
 162 | 
 163 |   await availabilityRepo.deleteAvailability(availabilityId);
 164 | }
 165 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `../repositories/availability.repository` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../utils/date` para uso neste arquivo.
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Declara função ou componente funcional React reutilizável.
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`existingList: Array<{ id: number; dia_semana: number; hora_inicio: string; hora_`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`diaSemana: number,`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`horaInicio: string,`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`horaFim: string,`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`excludeId?: number`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): void {`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const newStart = timeToMinutes(horaInicio);`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const newEnd = timeToMinutes(horaFim);`).
- **Linha 15:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 16:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 17:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 18:** Linha em branco para separação visual entre blocos.
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (const item of existingList) {`).
- **Linha 20:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const s = timeToMinutes(String(item.hora_inicio));`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const e = timeToMinutes(String(item.hora_fim));`).
- **Linha 23:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 24:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``Já existe disponibilidade cadastrada nesse dia entre ${item.hora_inicio} e ${it`).
- **Linha 26:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 27:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 28:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 29:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 32:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 33:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 34:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 35:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 36:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 37:** Linha em branco para separação visual entre blocos.
- **Linha 38:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data: { dia_semana: number; hora_inicio: string; hora_fim: string; regiao_atendi`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 42:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 43:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 44:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 45:** Linha em branco para separação visual entre blocos.
- **Linha 46:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ensureNoOverlapWithOwnWindows(`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`current as Array<{ id: number; dia_semana: number; hora_inicio: string; hora_fim`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.dia_semana,`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.hora_inicio,`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.hora_fim`).
- **Linha 52:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 53:** Linha em branco para separação visual entre blocos.
- **Linha 54:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 55:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 56:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 57:** Linha em branco para separação visual entre blocos.
- **Linha 58:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`availabilityId: number,`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data: {`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dia_semana?: number;`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_inicio?: string;`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_fim?: string;`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atendimento?: string;`).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ativo?: boolean;`).
- **Linha 67:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 69:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 70:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 71:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 72:** Linha em branco para separação visual entre blocos.
- **Linha 73:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 74:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 75:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 76:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 77:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 78:** Linha em branco para separação visual entre blocos.
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const nextDia = data.dia_semana ?? Number(existing.dia_semana);`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const nextInicio = data.hora_inicio ?? String(existing.hora_inicio);`).
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const nextFim = data.hora_fim ?? String(existing.hora_fim);`).
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const nextAtivo = data.ativo !== undefined ? data.ativo : Boolean(existing.ativo`).
- **Linha 83:** Linha em branco para separação visual entre blocos.
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const nextStartMin = timeToMinutes(nextInicio);`).
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const nextEndMin = timeToMinutes(nextFim);`).
- **Linha 86:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 87:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 88:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 89:** Linha em branco para separação visual entre blocos.
- **Linha 90:** Comentário explicativo de código / documentação interna.
- **Linha 91:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser.instrutorId,`).
- **Linha 93:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Number(existing.dia_semana)`).
- **Linha 94:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 95:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const oldStartMin = timeToMinutes(String(existing.hora_inicio));`).
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const oldEndMin = timeToMinutes(String(existing.hora_fim));`).
- **Linha 97:** Linha em branco para separação visual entre blocos.
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (const b of confirmed) {`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const bStart = timeToMinutes(String(b.inicio_hhmm));`).
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const bEnd = timeToMinutes(String(b.fim_hhmm));`).
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const belongedToWindow = bStart >= oldStartMin && bEnd <= oldEndMin;`).
- **Linha 102:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 103:** Linha em branco para separação visual entre blocos.
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const stillCovered =`).
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nextAtivo && nextDia === Number(existing.dia_semana) && bStart >= nextStartMin &`).
- **Linha 106:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 107:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``Não é possível alterar esta janela: existe aula confirmada (#${b.id}) em ${b.da`).
- **Linha 109:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 110:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 111:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 112:** Linha em branco para separação visual entre blocos.
- **Linha 113:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 114:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ensureNoOverlapWithOwnWindows(`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`all as Array<{ id: number; dia_semana: number; hora_inicio: string; hora_fim: st`).
- **Linha 117:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nextDia,`).
- **Linha 118:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nextInicio,`).
- **Linha 119:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nextFim,`).
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`availabilityId`).
- **Linha 121:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 122:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 123:** Linha em branco para separação visual entre blocos.
- **Linha 124:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 125:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dia_semana: data.dia_semana,`).
- **Linha 126:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_inicio: data.hora_inicio,`).
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_fim: data.hora_fim,`).
- **Linha 128:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atendimento: data.regiao_atendimento,`).
- **Linha 129:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ativo: data.ativo !== undefined ? (data.ativo ? 1 : 0) : undefined,`).
- **Linha 130:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 131:** Linha em branco para separação visual entre blocos.
- **Linha 132:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 133:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 134:** Linha em branco para separação visual entre blocos.
- **Linha 135:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 136:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 137:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 138:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 139:** Linha em branco para separação visual entre blocos.
- **Linha 140:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 141:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 142:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 143:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 144:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 145:** Linha em branco para separação visual entre blocos.
- **Linha 146:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 147:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser.instrutorId,`).
- **Linha 148:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Number(existing.dia_semana)`).
- **Linha 149:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 150:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const oldStartMin = timeToMinutes(String(existing.hora_inicio));`).
- **Linha 151:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const oldEndMin = timeToMinutes(String(existing.hora_fim));`).
- **Linha 152:** Linha em branco para separação visual entre blocos.
- **Linha 153:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (const b of confirmed) {`).
- **Linha 154:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const bStart = timeToMinutes(String(b.inicio_hhmm));`).
- **Linha 155:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const bEnd = timeToMinutes(String(b.fim_hhmm));`).
- **Linha 156:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 157:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``Não é possível excluir esta disponibilidade: existe aula confirmada (#${b.id}) `).
- **Linha 159:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 160:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 161:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 162:** Linha em branco para separação visual entre blocos.
- **Linha 163:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 164:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 165:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/services/booking.service.ts`

- **Caminho completo:** `backend/src/services/booking.service.ts`
- **Total de linhas:** 584
- **Finalidade:** Implementa as regras de negócio, transações InnoDB, verificações de permissão/propriedade e auditoria do módulo.
- **Dependências:** `mysql2/promise`, `../config/database`, `../repositories/booking.repository`, `../repositories/instructor.repository`, `../repositories/availability.repository`, `../repositories/vehicle.repository`, `./audit.service`, `../types`, `../utils/errors`, `../utils/date`, `../utils/money`
- **Relação com outros arquivos:** Orquestra repositórios em `backend/src/repositories/`, registra trilha em `audit.service.ts` e é chamado por `backend/src/controllers/`.
- **Regras de negócio relacionadas:** RN01 (instrutor aprovado/válido), RN02 (bloqueio de sobreposição com `FOR UPDATE`), RN03 (máquina de estados explícita), RN05 (propriedade).
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 47 | `assertInstructorEligibleRN01` | Não | `instructor: RowDataPacket \| null` | `void` |
| 69 | `assertBookingAccessRN05` | Não | `authUser: AuthUser, booking: RowDataPacket` | `void` |
| 88 | `listMyBookings` | Sim (`async`) | `authUser: AuthUser, status?: string` | `inferido pelo TypeScript` |
| 101 | `getBookingDetails` | Sim (`async`) | `authUser: AuthUser, bookingId: number` | `inferido pelo TypeScript` |

### Código numerado

```ts
   1 | import { PoolConnection, RowDataPacket } from 'mysql2/promise';
   2 | import { withTransaction } from '../config/database';
   3 | import * as bookingRepo from '../repositories/booking.repository';
   4 | import * as instructorRepo from '../repositories/instructor.repository';
   5 | import * as availabilityRepo from '../repositories/availability.repository';
   6 | import * as vehicleRepo from '../repositories/vehicle.repository';
   7 | import { logAudit } from './audit.service';
   8 | import { AuthUser } from '../types';
   9 | import { Errors } from '../utils/errors';
  10 | import {
  11 |   addMinutes,
  12 |   formatSqlDateTime,
  13 |   formatTimeHHMMSS,
  14 |   isDateNotExpired,
  15 |   parseLocalDateTime,
  16 |   timeToMinutes,
  17 | } from '../utils/date';
  18 | import { calculateLessonPrice } from '../utils/money';
  19 | 
  20 | async function validateWithinAvailability(
  21 |   instrutorId: number,
  22 |   startDate: Date,
  23 |   endDate: Date
  24 | ): Promise<void> {
  25 |   const diaSemana = startDate.getDay();
  26 |   const windows = await availabilityRepo.listAvailabilitiesByInstructor(instrutorId);
  27 |   const activeDayWindows = windows.filter(
  28 |     (w) => Boolean(w.ativo) && Number(w.dia_semana) === diaSemana
  29 |   );
  30 | 
  31 |   const reqStartMin = timeToMinutes(formatTimeHHMMSS(startDate));
  32 |   const reqEndMin = timeToMinutes(formatTimeHHMMSS(endDate));
  33 | 
  34 |   const covered = activeDayWindows.some((w) => {
  35 |     const wStart = timeToMinutes(String(w.hora_inicio));
  36 |     const wEnd = timeToMinutes(String(w.hora_fim));
  37 |     return reqStartMin >= wStart && reqEndMin <= wEnd;
  38 |   });
  39 | 
  40 |   if (!covered) {
  41 |     throw Errors.badRequest(
  42 |       'O horário escolhido está fora da disponibilidade configurada pelo instrutor.'
  43 |     );
  44 |   }
  45 | }
  46 | 
  47 | function assertInstructorEligibleRN01(instructor: RowDataPacket | null): void {
  48 |   if (!instructor) {
  49 |     throw Errors.notFound('Instrutor não encontrado.');
  50 |   }
  51 |   if (instructor.status_conta !== 'ATIVO') {
  52 |     throw Errors.conflict('Este instrutor não está ativo no momento.');
  53 |   }
  54 |   if (instructor.status_validacao !== 'APROVADO') {
  55 |     throw Errors.conflict(
  56 |       'RN01: Somente instrutores aprovados podem receber solicitações de agendamento.'
  57 |     );
  58 |   }
  59 |   if (!isDateNotExpired(instructor.autorizacao_validade)) {
  60 |     throw Errors.conflict(
  61 |       'RN01: A autorização profissional deste instrutor está vencida ou pendente de atualização.'
  62 |     );
  63 |   }
  64 |   if (!instructor.aceita_solicitacoes) {
  65 |     throw Errors.conflict('Este instrutor está temporariamente indisponível para novas solicitações.');
  66 |   }
  67 | }
  68 | 
  69 | export function assertBookingAccessRN05(authUser: AuthUser, booking: RowDataPacket): void {
  70 |   if (authUser.perfil === 'ADMIN') return;
  71 |   if (
  72 |     authUser.perfil === 'CANDIDATO' &&
  73 |     authUser.candidatoId &&
  74 |     Number(booking.candidato_id) === authUser.candidatoId
  75 |   ) {
  76 |     return;
  77 |   }
  78 |   if (
  79 |     authUser.perfil === 'INSTRUTOR' &&
  80 |     authUser.instrutorId &&
  81 |     Number(booking.instrutor_id) === authUser.instrutorId
  82 |   ) {
  83 |     return;
  84 |   }
  85 |   throw Errors.forbidden('RN05: Você não possui permissão para acessar este agendamento.');
  86 | }
  87 | 
  88 | export async function listMyBookings(authUser: AuthUser, status?: string) {
  89 |   if (authUser.perfil === 'ADMIN') {
  90 |     return bookingRepo.listBookings({ status });
  91 |   }
  92 |   if (authUser.perfil === 'CANDIDATO' && authUser.candidatoId) {
  93 |     return bookingRepo.listBookings({ candidatoId: authUser.candidatoId, status });
  94 |   }
  95 |   if (authUser.perfil === 'INSTRUTOR' && authUser.instrutorId) {
  96 |     return bookingRepo.listBookings({ instrutorId: authUser.instrutorId, status });
  97 |   }
  98 |   return [];
  99 | }
 100 | 
 101 | export async function getBookingDetails(authUser: AuthUser, bookingId: number) {
 102 |   const booking = await bookingRepo.findBookingById(bookingId);
 103 |   if (!booking) throw Errors.notFound('Agendamento não encontrado.');
 104 |   assertBookingAccessRN05(authUser, booking);
 105 |   const historico = await bookingRepo.findBookingHistory(bookingId);
 106 |   return { ...booking, historico };
 107 | }
 108 | 
 109 | export async function createBooking(
 110 |   authUser: AuthUser,
 111 |   input: {
 112 |     instrutor_id: number;
 113 |     veiculo_id?: number | null;
 114 |     data_hora: string;
 115 |     duracao_minutos: number;
 116 |     tipo_servico: string;
 117 |     ponto_encontro: string;
 118 |   },
 119 |   ipOrigem?: string
 120 | ) {
 121 |   if (authUser.perfil !== 'CANDIDATO' || !authUser.candidatoId) {
 122 |     throw Errors.forbidden('Apenas candidatos podem solicitar agendamentos de aulas.');
 123 |   }
 124 | 
 125 |   let startDate: Date;
 126 |   try {
 127 |     startDate = parseLocalDateTime(input.data_hora);
 128 |   } catch {
 129 |     throw Errors.badRequest('Data e horário inválidos.');
 130 |   }
 131 | 
 132 |   if (startDate.getTime() <= Date.now()) {
 133 |     throw Errors.badRequest('Selecione uma data e horário futuros para o agendamento.');
 134 |   }
 135 | 
 136 |   const endDate = addMinutes(startDate, input.duracao_minutos);
 137 |   const inicioSql = formatSqlDateTime(startDate);
 138 |   const fimSql = formatSqlDateTime(endDate);
 139 | 
 140 |   // Valida disponibilidade semanal do instrutor
 141 |   await validateWithinAvailability(input.instrutor_id, startDate, endDate);
 142 | 
 143 |   // Valida veículo se selecionado
 144 |   let veiculoId: number | null = input.veiculo_id ?? null;
 145 |   if (veiculoId) {
 146 |     const vehicle = await vehicleRepo.findVehicleById(veiculoId);
 147 |     if (!vehicle || Number(vehicle.instrutor_id) !== input.instrutor_id || !vehicle.ativo) {
 148 |       throw Errors.badRequest('Veículo informado não pertence ao instrutor ou está inativo.');
 149 |     }
 150 |   } else {
 151 |     const vehicles = await vehicleRepo.listVehiclesByInstructor(input.instrutor_id);
 152 |     const activeVeh = vehicles.find((v) => Boolean(v.ativo));
 153 |     veiculoId = activeVeh ? Number(activeVeh.id) : null;
 154 |   }
 155 | 
 156 |   const bookingId = await withTransaction(async (conn: PoolConnection) => {
 157 |     // Bloqueio consistente de linha do instrutor para concorrência (RN02)
 158 |     const instructor = await instructorRepo.lockInstructorRow(conn, input.instrutor_id);
 159 |     assertInstructorEligibleRN01(instructor);
 160 | 
 161 |     // Prevenção de solicitações duplicadas
 162 |     const duplicates = await bookingRepo.findDuplicatePendingRequest(
 163 |       conn,
 164 |       authUser.candidatoId!,
 165 |       input.instrutor_id,
 166 |       inicioSql,
 167 |       fimSql
 168 |     );
 169 |     if (duplicates.length > 0) {
 170 |       throw Errors.conflict(
 171 |         'Você já possui uma solicitação ou aula ativa neste intervalo com este instrutor.'
 172 |       );
 173 |     }
 174 | 
 175 |     // RN02 — Impede sobreposição com aulas confirmadas
 176 |     const conflicts = await bookingRepo.findConfirmedOverlaps(
 177 |       conn,
 178 |       input.instrutor_id,
 179 |       inicioSql,
 180 |       fimSql
 181 |     );
 182 |     if (conflicts.length > 0) {
 183 |       throw Errors.conflict(
 184 |         'RN02: Este horário já está reservado por outra aula confirmada do instrutor.'
 185 |       );
 186 |     }
 187 | 
 188 |     // Preço calculado exclusivamente no servidor
 189 |     const precoContratado = calculateLessonPrice(instructor!.preco_hora, input.duracao_minutos);
 190 | 
 191 |     const newId = await bookingRepo.insertBooking(conn, {
 192 |       candidatoId: authUser.candidatoId!,
 193 |       instrutorId: input.instrutor_id,
 194 |       veiculoId,
 195 |       dataHora: inicioSql,
 196 |       dataHoraFim: fimSql,
 197 |       duracaoMinutos: input.duracao_minutos,
 198 |       tipoServico: input.tipo_servico,
 199 |       pontoEncontro: input.ponto_encontro,
 200 |       precoContratado,
 201 |     });
 202 | 
 203 |     await bookingRepo.insertBookingHistory(conn, {
 204 |       agendamentoId: newId,
 205 |       usuarioId: authUser.id,
 206 |       statusAnterior: null,
 207 |       statusNovo: 'SOLICITADO',
 208 |       dataHoraNova: inicioSql,
 209 |       observacao: `Solicitação criada (${input.tipo_servico}, ${input.duracao_minutos} min).`,
 210 |     });
 211 | 
 212 |     await logAudit(
 213 |       {
 214 |         responsavelId: authUser.id,
 215 |         entidade: 'AGENDAMENTO',
 216 |         entidadeId: newId,
 217 |         acao: 'AGENDAMENTO_SOLICITADO',
 218 |         detalhes: `Candidato solicitou aula com instrutor #${input.instrutor_id} para ${inicioSql}.`,
 219 |         ipOrigem,
 220 |       },
 221 |       conn
 222 |     );
 223 | 
 224 |     return newId;
 225 |   });
 226 | 
 227 |   return getBookingDetails(authUser, bookingId);
 228 | }
 229 | 
 230 | export async function transitionBookingStatus(
 231 |   authUser: AuthUser,
 232 |   bookingId: number,
 233 |   acao: 'CONFIRMAR' | 'RECUSAR' | 'CANCELAR',
 234 |   motivo?: string,
 235 |   ipOrigem?: string
 236 | ) {
 237 |   await withTransaction(async (conn) => {
 238 |     const booking = await bookingRepo.findBookingById(bookingId, conn);
 239 |     if (!booking) throw Errors.notFound('Agendamento não encontrado.');
 240 |     assertBookingAccessRN05(authUser, booking);
 241 | 
 242 |     // Bloqueia linha do instrutor para consistência
 243 |     const instructor = await instructorRepo.lockInstructorRow(conn, Number(booking.instrutor_id));
 244 |     const currentStatus = String(booking.status);
 245 | 
 246 |     if (acao === 'CONFIRMAR') {
 247 |       if (authUser.perfil !== 'INSTRUTOR') {
 248 |         throw Errors.forbidden('Apenas o instrutor responsável pode confirmar solicitações.');
 249 |       }
 250 |       if (currentStatus !== 'SOLICITADO') {
 251 |         throw Errors.conflict(`Não é possível confirmar um agendamento em estado ${currentStatus}.`);
 252 |       }
 253 |       assertInstructorEligibleRN01(instructor);
 254 | 
 255 |       // Revalida conflito RN02 no momento da confirmação
 256 |       const conflicts = await bookingRepo.findConfirmedOverlaps(
 257 |         conn,
 258 |         Number(booking.instrutor_id),
 259 |         String(booking.data_hora),
 260 |         String(booking.data_hora_fim),
 261 |         bookingId
 262 |       );
 263 |       if (conflicts.length > 0) {
 264 |         throw Errors.conflict(
 265 |           'RN02: Conflito de agenda detectado. Já existe outra aula confirmada neste intervalo.'
 266 |         );
 267 |       }
 268 | 
 269 |       await conn.execute(
 270 |         `UPDATE agendamentos SET status = 'CONFIRMADO', motivo_alteracao = ? WHERE id = ?`,
 271 |         [motivo || null, bookingId]
 272 |       );
 273 |       await bookingRepo.insertBookingHistory(conn, {
 274 |         agendamentoId: bookingId,
 275 |         usuarioId: authUser.id,
 276 |         statusAnterior: currentStatus,
 277 |         statusNovo: 'CONFIRMADO',
 278 |         dataHoraNova: String(booking.data_hora),
 279 |         observacao: motivo || 'Solicitação confirmada pelo instrutor.',
 280 |       });
 281 |       await logAudit(
 282 |         {
 283 |           responsavelId: authUser.id,
 284 |           entidade: 'AGENDAMENTO',
 285 |           entidadeId: bookingId,
 286 |           acao: 'AGENDAMENTO_CONFIRMADO',
 287 |           detalhes: `Instrutor confirmou agendamento #${bookingId} para ${booking.data_hora}.`,
 288 |           ipOrigem,
 289 |         },
 290 |         conn
 291 |       );
 292 |       return;
 293 |     }
 294 | 
 295 |     if (acao === 'RECUSAR') {
 296 |       if (authUser.perfil !== 'INSTRUTOR') {
 297 |         throw Errors.forbidden('Apenas o instrutor pode recusar uma solicitação.');
 298 |       }
 299 |       if (currentStatus !== 'SOLICITADO') {
 300 |         throw Errors.conflict(`Não é possível recusar um agendamento em estado ${currentStatus}.`);
 301 |       }
 302 |       await conn.execute(
 303 |         `UPDATE agendamentos SET status = 'RECUSADO', motivo_alteracao = ? WHERE id = ?`,
 304 |         [motivo || 'Recusado pelo instrutor.', bookingId]
 305 |       );
 306 |       await bookingRepo.insertBookingHistory(conn, {
 307 |         agendamentoId: bookingId,
 308 |         usuarioId: authUser.id,
 309 |         statusAnterior: currentStatus,
 310 |         statusNovo: 'RECUSADO',
 311 |         observacao: motivo || 'Solicitação recusada pelo instrutor.',
 312 |       });
 313 |       await logAudit(
 314 |         {
 315 |           responsavelId: authUser.id,
 316 |           entidade: 'AGENDAMENTO',
 317 |           entidadeId: bookingId,
 318 |           acao: 'AGENDAMENTO_RECUSADO',
 319 |           detalhes: motivo || 'Solicitação recusada pelo instrutor.',
 320 |           ipOrigem,
 321 |         },
 322 |         conn
 323 |       );
 324 |       return;
 325 |     }
 326 | 
 327 |     if (acao === 'CANCELAR') {
 328 |       if (!['SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO'].includes(currentStatus)) {
 329 |         throw Errors.conflict(`Não é possível cancelar um agendamento em estado ${currentStatus}.`);
 330 |       }
 331 |       await conn.execute(
 332 |         `UPDATE agendamentos
 333 |             SET status = 'CANCELADO',
 334 |                 data_hora_proposta = NULL,
 335 |                 data_hora_fim_proposta = NULL,
 336 |                 proposto_por = NULL,
 337 |                 motivo_alteracao = ?
 338 |           WHERE id = ?`,
 339 |         [motivo || 'Cancelado pelo participante.', bookingId]
 340 |       );
 341 |       await bookingRepo.insertBookingHistory(conn, {
 342 |         agendamentoId: bookingId,
 343 |         usuarioId: authUser.id,
 344 |         statusAnterior: currentStatus,
 345 |         statusNovo: 'CANCELADO',
 346 |         observacao: motivo || `Cancelado por ${authUser.perfil}.`,
 347 |       });
 348 |       await logAudit(
 349 |         {
 350 |           responsavelId: authUser.id,
 351 |           entidade: 'AGENDAMENTO',
 352 |           entidadeId: bookingId,
 353 |           acao: 'AGENDAMENTO_CANCELADO',
 354 |           detalhes: `Cancelado por ${authUser.perfil}: ${motivo || 'Sem justificativa informada.'}`,
 355 |           ipOrigem,
 356 |         },
 357 |         conn
 358 |       );
 359 |     }
 360 |   });
 361 | 
 362 |   return getBookingDetails(authUser, bookingId);
 363 | }
 364 | 
 365 | export async function proposeReschedule(
 366 |   authUser: AuthUser,
 367 |   bookingId: number,
 368 |   novaDataHora: string,
 369 |   motivo: string,
 370 |   ipOrigem?: string
 371 | ) {
 372 |   if (authUser.perfil === 'ADMIN') {
 373 |     throw Errors.forbidden('Apenas candidato ou instrutor podem propor reagendamento.');
 374 |   }
 375 | 
 376 |   let newStart: Date;
 377 |   try {
 378 |     newStart = parseLocalDateTime(novaDataHora);
 379 |   } catch {
 380 |     throw Errors.badRequest('Nova data/hora inválida.');
 381 |   }
 382 |   if (newStart.getTime() <= Date.now()) {
 383 |     throw Errors.badRequest('A nova data proposta deve ser futura.');
 384 |   }
 385 | 
 386 |   await withTransaction(async (conn) => {
 387 |     const booking = await bookingRepo.findBookingById(bookingId, conn);
 388 |     if (!booking) throw Errors.notFound('Agendamento não encontrado.');
 389 |     assertBookingAccessRN05(authUser, booking);
 390 | 
 391 |     const currentStatus = String(booking.status);
 392 |     if (!['SOLICITADO', 'CONFIRMADO'].includes(currentStatus)) {
 393 |       throw Errors.conflict(
 394 |         `Não é possível propor reagendamento para aula em estado ${currentStatus}.`
 395 |       );
 396 |     }
 397 | 
 398 |     const duracao = Number(booking.duracao_minutos);
 399 |     const newEnd = addMinutes(newStart, duracao);
 400 |     const propInicioSql = formatSqlDateTime(newStart);
 401 |     const propFimSql = formatSqlDateTime(newEnd);
 402 | 
 403 |     await instructorRepo.lockInstructorRow(conn, Number(booking.instrutor_id));
 404 |     await validateWithinAvailability(Number(booking.instrutor_id), newStart, newEnd);
 405 | 
 406 |     const conflicts = await bookingRepo.findConfirmedOverlaps(
 407 |       conn,
 408 |       Number(booking.instrutor_id),
 409 |       propInicioSql,
 410 |       propFimSql,
 411 |       bookingId
 412 |     );
 413 |     if (conflicts.length > 0) {
 414 |       throw Errors.conflict(
 415 |         'RN02: O novo horário proposto conflita com outra aula confirmada do instrutor.'
 416 |       );
 417 |     }
 418 | 
 419 |     // Preserva data_hora original e status_anterior enquanto a proposta aguarda resposta
 420 |     await conn.execute(
 421 |       `UPDATE agendamentos
 422 |           SET status_anterior = ?,
 423 |               status = 'REAGENDAMENTO_PROPOSTO',
 424 |               data_hora_proposta = ?,
 425 |               data_hora_fim_proposta = ?,
 426 |               proposto_por = ?,
 427 |               motivo_alteracao = ?
 428 |         WHERE id = ?`,
 429 |       [currentStatus, propInicioSql, propFimSql, authUser.perfil, motivo, bookingId]
 430 |     );
 431 | 
 432 |     await bookingRepo.insertBookingHistory(conn, {
 433 |       agendamentoId: bookingId,
 434 |       usuarioId: authUser.id,
 435 |       statusAnterior: currentStatus,
 436 |       statusNovo: 'REAGENDAMENTO_PROPOSTO',
 437 |       dataHoraAnterior: String(booking.data_hora),
 438 |       dataHoraNova: propInicioSql,
 439 |       observacao: `Proposta de reagendamento por ${authUser.perfil}: ${motivo}`,
 440 |     });
 441 | 
 442 |     await logAudit(
 443 |       {
 444 |         responsavelId: authUser.id,
 445 |         entidade: 'AGENDAMENTO',
 446 |         entidadeId: bookingId,
 447 |         acao: 'REAGENDAMENTO_PROPOSTO',
 448 |         detalhes: `Nova data proposta: ${propInicioSql}. Motivo: ${motivo}`,
 449 |         ipOrigem,
 450 |       },
 451 |       conn
 452 |     );
 453 |   });
 454 | 
 455 |   return getBookingDetails(authUser, bookingId);
 456 | }
 457 | 
 458 | export async function respondReschedule(
 459 |   authUser: AuthUser,
 460 |   bookingId: number,
 461 |   decisao: 'ACEITAR' | 'RECUSAR',
 462 |   motivo?: string,
 463 |   ipOrigem?: string
 464 | ) {
 465 |   await withTransaction(async (conn) => {
 466 |     const booking = await bookingRepo.findBookingById(bookingId, conn);
 467 |     if (!booking) throw Errors.notFound('Agendamento não encontrado.');
 468 |     assertBookingAccessRN05(authUser, booking);
 469 | 
 470 |     if (booking.status !== 'REAGENDAMENTO_PROPOSTO') {
 471 |       throw Errors.conflict('Este agendamento não possui proposta de reagendamento pendente.');
 472 |     }
 473 |     if (booking.proposto_por === authUser.perfil) {
 474 |       throw Errors.forbidden('Aguarde a resposta da outra parte para a proposta enviada.');
 475 |     }
 476 | 
 477 |     const instructor = await instructorRepo.lockInstructorRow(conn, Number(booking.instrutor_id));
 478 | 
 479 |     if (decisao === 'ACEITAR') {
 480 |       assertInstructorEligibleRN01(instructor);
 481 |       const propInicio = String(booking.data_hora_proposta);
 482 |       const propFim = String(booking.data_hora_fim_proposta);
 483 | 
 484 |       const conflicts = await bookingRepo.findConfirmedOverlaps(
 485 |         conn,
 486 |         Number(booking.instrutor_id),
 487 |         propInicio,
 488 |         propFim,
 489 |         bookingId
 490 |       );
 491 |       if (conflicts.length > 0) {
 492 |         throw Errors.conflict(
 493 |           'RN02: O horário proposto não está mais disponível devido a conflito na agenda.'
 494 |         );
 495 |       }
 496 | 
 497 |       await conn.execute(
 498 |         `UPDATE agendamentos
 499 |             SET data_hora = ?,
 500 |                 data_hora_fim = ?,
 501 |                 status = 'CONFIRMADO',
 502 |                 status_anterior = NULL,
 503 |                 data_hora_proposta = NULL,
 504 |                 data_hora_fim_proposta = NULL,
 505 |                 proposto_por = NULL,
 506 |                 motivo_alteracao = ?
 507 |           WHERE id = ?`,
 508 |         [propInicio, propFim, motivo || 'Reagendamento aceito.', bookingId]
 509 |       );
 510 | 
 511 |       await bookingRepo.insertBookingHistory(conn, {
 512 |         agendamentoId: bookingId,
 513 |         usuarioId: authUser.id,
 514 |         statusAnterior: 'REAGENDAMENTO_PROPOSTO',
 515 |         statusNovo: 'CONFIRMADO',
 516 |         dataHoraAnterior: String(booking.data_hora),
 517 |         dataHoraNova: propInicio,
 518 |         observacao: motivo || 'Reagendamento aceito e confirmado.',
 519 |       });
 520 | 
 521 |       await logAudit(
 522 |         {
 523 |           responsavelId: authUser.id,
 524 |           entidade: 'AGENDAMENTO',
 525 |           entidadeId: bookingId,
 526 |           acao: 'REAGENDAMENTO_ACEITO',
 527 |           detalhes: `Novo horário confirmado: ${propInicio}.`,
 528 |           ipOrigem,
 529 |         },
 530 |         conn
 531 |       );
 532 |     } else {
 533 |       // Se já existia agendamento CONFIRMADO antes da proposta, preserva CONFIRMADO no horário original!
 534 |       const restoredStatus = booking.status_anterior === 'CONFIRMADO' ? 'CONFIRMADO' : 'RECUSADO';
 535 | 
 536 |       await conn.execute(
 537 |         `UPDATE agendamentos
 538 |             SET status = ?,
 539 |                 status_anterior = NULL,
 540 |                 data_hora_proposta = NULL,
 541 |                 data_hora_fim_proposta = NULL,
 542 |                 proposto_por = NULL,
 543 |                 motivo_alteracao = ?
 544 |           WHERE id = ?`,
 545 |         [
 546 |           restoredStatus,
 547 |           motivo ||
 548 |             (restoredStatus === 'CONFIRMADO'
 549 |               ? 'Proposta recusada; horário original mantido confirmado.'
 550 |               : 'Proposta de reagendamento recusada.'),
 551 |           bookingId,
 552 |         ]
 553 |       );
 554 | 
 555 |       await bookingRepo.insertBookingHistory(conn, {
 556 |         agendamentoId: bookingId,
 557 |         usuarioId: authUser.id,
 558 |         statusAnterior: 'REAGENDAMENTO_PROPOSTO',
 559 |         statusNovo: restoredStatus,
 560 |         dataHoraNova: String(booking.data_hora),
 561 |         observacao:
 562 |           motivo ||
 563 |           (restoredStatus === 'CONFIRMADO'
 564 |             ? 'Proposta recusada; mantido agendamento confirmado original.'
 565 |             : 'Proposta recusada.'),
 566 |       });
 567 | 
 568 |       await logAudit(
 569 |         {
 570 |           responsavelId: authUser.id,
 571 |           entidade: 'AGENDAMENTO',
 572 |           entidadeId: bookingId,
 573 |           acao: 'REAGENDAMENTO_RECUSADO',
 574 |           detalhes: `Estado resultante: ${restoredStatus}.`,
 575 |           ipOrigem,
 576 |         },
 577 |         conn
 578 |       );
 579 |     }
 580 |   });
 581 | 
 582 |   return getBookingDetails(authUser, bookingId);
 583 | }
 584 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `mysql2/promise` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../repositories/booking.repository` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../repositories/instructor.repository` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../repositories/availability.repository` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../repositories/vehicle.repository` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `./audit.service` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 9:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 10:** Importa módulos, tipos ou utilitários de `módulo local` para uso neste arquivo.
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`addMinutes,`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`formatSqlDateTime,`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`formatTimeHHMMSS,`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`isDateNotExpired,`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`parseLocalDateTime,`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`timeToMinutes,`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} from '../utils/date';`).
- **Linha 18:** Importa módulos, tipos ou utilitários de `../utils/money` para uso neste arquivo.
- **Linha 19:** Linha em branco para separação visual entre blocos.
- **Linha 20:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number,`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`startDate: Date,`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`endDate: Date`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const diaSemana = startDate.getDay();`).
- **Linha 26:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const activeDayWindows = windows.filter(`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(w) => Boolean(w.ativo) && Number(w.dia_semana) === diaSemana`).
- **Linha 29:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const reqStartMin = timeToMinutes(formatTimeHHMMSS(startDate));`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const reqEndMin = timeToMinutes(formatTimeHHMMSS(endDate));`).
- **Linha 33:** Linha em branco para separação visual entre blocos.
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const covered = activeDayWindows.some((w) => {`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const wStart = timeToMinutes(String(w.hora_inicio));`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const wEnd = timeToMinutes(String(w.hora_fim));`).
- **Linha 37:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 38:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 39:** Linha em branco para separação visual entre blocos.
- **Linha 40:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 41:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'O horário escolhido está fora da disponibilidade configurada pelo instrutor.'`).
- **Linha 43:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 44:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 45:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 46:** Linha em branco para separação visual entre blocos.
- **Linha 47:** Declara função ou componente funcional React reutilizável.
- **Linha 48:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 49:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 50:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 51:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 52:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 53:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 54:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 55:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'RN01: Somente instrutores aprovados podem receber solicitações de agendamento.'`).
- **Linha 57:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 58:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 59:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 60:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'RN01: A autorização profissional deste instrutor está vencida ou pendente de at`).
- **Linha 62:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 63:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 64:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 65:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 66:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 67:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 68:** Linha em branco para separação visual entre blocos.
- **Linha 69:** Declara função ou componente funcional React reutilizável.
- **Linha 70:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 71:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser.perfil === 'CANDIDATO' &&`).
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser.candidatoId &&`).
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Number(booking.candidato_id) === authUser.candidatoId`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`return;`).
- **Linha 77:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 78:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser.perfil === 'INSTRUTOR' &&`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser.instrutorId &&`).
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Number(booking.instrutor_id) === authUser.instrutorId`).
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`return;`).
- **Linha 84:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 85:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 86:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 87:** Linha em branco para separação visual entre blocos.
- **Linha 88:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 89:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 90:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 91:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 92:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 93:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 94:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 95:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 96:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 97:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 98:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 99:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 100:** Linha em branco para separação visual entre blocos.
- **Linha 101:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 102:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 103:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assertBookingAccessRN05(authUser, booking);`).
- **Linha 105:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 106:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 107:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 108:** Linha em branco para separação visual entre blocos.
- **Linha 109:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 110:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 111:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input: {`).
- **Linha 112:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_id: number;`).
- **Linha 113:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculo_id?: number | null;`).
- **Linha 114:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora: string;`).
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`duracao_minutos: number;`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico: string;`).
- **Linha 117:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ponto_encontro: string;`).
- **Linha 118:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 119:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem?: string`).
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 121:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 122:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 123:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 124:** Linha em branco para separação visual entre blocos.
- **Linha 125:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let startDate: Date;`).
- **Linha 126:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`startDate = parseLocalDateTime(input.data_hora);`).
- **Linha 128:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 129:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 130:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 131:** Linha em branco para separação visual entre blocos.
- **Linha 132:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 133:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 134:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 135:** Linha em branco para separação visual entre blocos.
- **Linha 136:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const endDate = addMinutes(startDate, input.duracao_minutos);`).
- **Linha 137:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const inicioSql = formatSqlDateTime(startDate);`).
- **Linha 138:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const fimSql = formatSqlDateTime(endDate);`).
- **Linha 139:** Linha em branco para separação visual entre blocos.
- **Linha 140:** Comentário explicativo de código / documentação interna.
- **Linha 141:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 142:** Linha em branco para separação visual entre blocos.
- **Linha 143:** Comentário explicativo de código / documentação interna.
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let veiculoId: number | null = input.veiculo_id ?? null;`).
- **Linha 145:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 146:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 147:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 148:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 149:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 150:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else {`).
- **Linha 151:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 152:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const activeVeh = vehicles.find((v) => Boolean(v.ativo));`).
- **Linha 153:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculoId = activeVeh ? Number(activeVeh.id) : null;`).
- **Linha 154:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 155:** Linha em branco para separação visual entre blocos.
- **Linha 156:** Inicia transação SQL InnoDB garantindo atomicidade (`COMMIT` em sucesso ou `ROLLBACK` automático em erro).
- **Linha 157:** Comentário explicativo de código / documentação interna.
- **Linha 158:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 159:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assertInstructorEligibleRN01(instructor);`).
- **Linha 160:** Linha em branco para separação visual entre blocos.
- **Linha 161:** Comentário explicativo de código / documentação interna.
- **Linha 162:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 163:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn,`).
- **Linha 164:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser.candidatoId!,`).
- **Linha 165:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input.instrutor_id,`).
- **Linha 166:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`inicioSql,`).
- **Linha 167:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fimSql`).
- **Linha 168:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 169:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 170:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 171:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Você já possui uma solicitação ou aula ativa neste intervalo com este instrutor`).
- **Linha 172:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 173:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 174:** Linha em branco para separação visual entre blocos.
- **Linha 175:** Comentário explicativo de código / documentação interna.
- **Linha 176:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 177:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn,`).
- **Linha 178:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input.instrutor_id,`).
- **Linha 179:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`inicioSql,`).
- **Linha 180:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fimSql`).
- **Linha 181:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 182:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 183:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 184:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'RN02: Este horário já está reservado por outra aula confirmada do instrutor.'`).
- **Linha 185:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 186:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 187:** Linha em branco para separação visual entre blocos.
- **Linha 188:** Comentário explicativo de código / documentação interna.
- **Linha 189:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const precoContratado = calculateLessonPrice(instructor!.preco_hora, input.durac`).
- **Linha 190:** Linha em branco para separação visual entre blocos.
- **Linha 191:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 192:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidatoId: authUser.candidatoId!,`).
- **Linha 193:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: input.instrutor_id,`).
- **Linha 194:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculoId,`).
- **Linha 195:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dataHora: inicioSql,`).
- **Linha 196:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dataHoraFim: fimSql,`).
- **Linha 197:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`duracaoMinutos: input.duracao_minutos,`).
- **Linha 198:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipoServico: input.tipo_servico,`).
- **Linha 199:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pontoEncontro: input.ponto_encontro,`).
- **Linha 200:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`precoContratado,`).
- **Linha 201:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 202:** Linha em branco para separação visual entre blocos.
- **Linha 203:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 204:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: newId,`).
- **Linha 205:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`usuarioId: authUser.id,`).
- **Linha 206:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusAnterior: null,`).
- **Linha 207:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusNovo: 'SOLICITADO',`).
- **Linha 208:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dataHoraNova: inicioSql,`).
- **Linha 209:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacao: `Solicitação criada (${input.tipo_servico}, ${input.duracao_minutos}`).
- **Linha 210:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 211:** Linha em branco para separação visual entre blocos.
- **Linha 212:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 213:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 214:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: authUser.id,`).
- **Linha 215:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: 'AGENDAMENTO',`).
- **Linha 216:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: newId,`).
- **Linha 217:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: 'AGENDAMENTO_SOLICITADO',`).
- **Linha 218:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: `Candidato solicitou aula com instrutor #${input.instrutor_id} para ${`).
- **Linha 219:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem,`).
- **Linha 220:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 221:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn`).
- **Linha 222:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 223:** Linha em branco para separação visual entre blocos.
- **Linha 224:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 225:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 226:** Linha em branco para separação visual entre blocos.
- **Linha 227:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 228:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 229:** Linha em branco para separação visual entre blocos.
- **Linha 230:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 231:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 232:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingId: number,`).
- **Linha 233:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: 'CONFIRMAR' | 'RECUSAR' | 'CANCELAR',`).
- **Linha 234:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo?: string,`).
- **Linha 235:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem?: string`).
- **Linha 236:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 237:** Inicia transação SQL InnoDB garantindo atomicidade (`COMMIT` em sucesso ou `ROLLBACK` automático em erro).
- **Linha 238:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 239:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 240:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assertBookingAccessRN05(authUser, booking);`).
- **Linha 241:** Linha em branco para separação visual entre blocos.
- **Linha 242:** Comentário explicativo de código / documentação interna.
- **Linha 243:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 244:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const currentStatus = String(booking.status);`).
- **Linha 245:** Linha em branco para separação visual entre blocos.
- **Linha 246:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 247:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 248:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 249:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 250:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 251:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 252:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 253:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assertInstructorEligibleRN01(instructor);`).
- **Linha 254:** Linha em branco para separação visual entre blocos.
- **Linha 255:** Comentário explicativo de código / documentação interna.
- **Linha 256:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 257:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn,`).
- **Linha 258:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Number(booking.instrutor_id),`).
- **Linha 259:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`String(booking.data_hora),`).
- **Linha 260:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`String(booking.data_hora_fim),`).
- **Linha 261:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingId`).
- **Linha 262:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 263:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 264:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 265:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'RN02: Conflito de agenda detectado. Já existe outra aula confirmada neste inter`).
- **Linha 266:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 267:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 268:** Linha em branco para separação visual entre blocos.
- **Linha 269:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 270:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``UPDATE agendamentos SET status = 'CONFIRMADO', motivo_alteracao = ? WHERE id = `).
- **Linha 271:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[motivo || null, bookingId]`).
- **Linha 272:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 273:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 274:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: bookingId,`).
- **Linha 275:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`usuarioId: authUser.id,`).
- **Linha 276:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusAnterior: currentStatus,`).
- **Linha 277:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusNovo: 'CONFIRMADO',`).
- **Linha 278:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dataHoraNova: String(booking.data_hora),`).
- **Linha 279:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacao: motivo || 'Solicitação confirmada pelo instrutor.',`).
- **Linha 280:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 281:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 282:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 283:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: authUser.id,`).
- **Linha 284:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: 'AGENDAMENTO',`).
- **Linha 285:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: bookingId,`).
- **Linha 286:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: 'AGENDAMENTO_CONFIRMADO',`).
- **Linha 287:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: `Instrutor confirmou agendamento #${bookingId} para ${booking.data_hor`).
- **Linha 288:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem,`).
- **Linha 289:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 290:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn`).
- **Linha 291:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 292:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`return;`).
- **Linha 293:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 294:** Linha em branco para separação visual entre blocos.
- **Linha 295:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 296:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 297:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 298:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 299:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 300:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 301:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 302:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 303:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``UPDATE agendamentos SET status = 'RECUSADO', motivo_alteracao = ? WHERE id = ?``).
- **Linha 304:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[motivo || 'Recusado pelo instrutor.', bookingId]`).
- **Linha 305:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 306:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 307:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: bookingId,`).
- **Linha 308:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`usuarioId: authUser.id,`).
- **Linha 309:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusAnterior: currentStatus,`).
- **Linha 310:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusNovo: 'RECUSADO',`).
- **Linha 311:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacao: motivo || 'Solicitação recusada pelo instrutor.',`).
- **Linha 312:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 313:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 314:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 315:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: authUser.id,`).
- **Linha 316:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: 'AGENDAMENTO',`).
- **Linha 317:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: bookingId,`).
- **Linha 318:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: 'AGENDAMENTO_RECUSADO',`).
- **Linha 319:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: motivo || 'Solicitação recusada pelo instrutor.',`).
- **Linha 320:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem,`).
- **Linha 321:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 322:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn`).
- **Linha 323:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 324:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`return;`).
- **Linha 325:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 326:** Linha em branco para separação visual entre blocos.
- **Linha 327:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 328:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 329:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 330:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 331:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 332:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``UPDATE agendamentos`).
- **Linha 333:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SET status = 'CANCELADO',`).
- **Linha 334:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora_proposta = NULL,`).
- **Linha 335:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora_fim_proposta = NULL,`).
- **Linha 336:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`proposto_por = NULL,`).
- **Linha 337:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo_alteracao = ?`).
- **Linha 338:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE id = ?`,`).
- **Linha 339:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[motivo || 'Cancelado pelo participante.', bookingId]`).
- **Linha 340:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 341:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 342:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: bookingId,`).
- **Linha 343:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`usuarioId: authUser.id,`).
- **Linha 344:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusAnterior: currentStatus,`).
- **Linha 345:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusNovo: 'CANCELADO',`).
- **Linha 346:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacao: motivo || `Cancelado por ${authUser.perfil}.`,`).
- **Linha 347:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 348:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 349:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 350:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: authUser.id,`).
- **Linha 351:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: 'AGENDAMENTO',`).
- **Linha 352:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: bookingId,`).
- **Linha 353:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: 'AGENDAMENTO_CANCELADO',`).
- **Linha 354:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: `Cancelado por ${authUser.perfil}: ${motivo || 'Sem justificativa info`).
- **Linha 355:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem,`).
- **Linha 356:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 357:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn`).
- **Linha 358:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 359:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 360:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 361:** Linha em branco para separação visual entre blocos.
- **Linha 362:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 363:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 364:** Linha em branco para separação visual entre blocos.
- **Linha 365:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 366:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 367:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingId: number,`).
- **Linha 368:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`novaDataHora: string,`).
- **Linha 369:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo: string,`).
- **Linha 370:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem?: string`).
- **Linha 371:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 372:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 373:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 374:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 375:** Linha em branco para separação visual entre blocos.
- **Linha 376:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let newStart: Date;`).
- **Linha 377:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 378:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`newStart = parseLocalDateTime(novaDataHora);`).
- **Linha 379:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 380:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 381:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 382:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 383:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 384:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 385:** Linha em branco para separação visual entre blocos.
- **Linha 386:** Inicia transação SQL InnoDB garantindo atomicidade (`COMMIT` em sucesso ou `ROLLBACK` automático em erro).
- **Linha 387:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 388:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 389:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assertBookingAccessRN05(authUser, booking);`).
- **Linha 390:** Linha em branco para separação visual entre blocos.
- **Linha 391:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const currentStatus = String(booking.status);`).
- **Linha 392:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 393:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 394:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``Não é possível propor reagendamento para aula em estado ${currentStatus}.``).
- **Linha 395:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 396:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 397:** Linha em branco para separação visual entre blocos.
- **Linha 398:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const duracao = Number(booking.duracao_minutos);`).
- **Linha 399:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const newEnd = addMinutes(newStart, duracao);`).
- **Linha 400:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const propInicioSql = formatSqlDateTime(newStart);`).
- **Linha 401:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const propFimSql = formatSqlDateTime(newEnd);`).
- **Linha 402:** Linha em branco para separação visual entre blocos.
- **Linha 403:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 404:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 405:** Linha em branco para separação visual entre blocos.
- **Linha 406:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 407:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn,`).
- **Linha 408:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Number(booking.instrutor_id),`).
- **Linha 409:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`propInicioSql,`).
- **Linha 410:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`propFimSql,`).
- **Linha 411:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingId`).
- **Linha 412:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 413:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 414:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 415:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'RN02: O novo horário proposto conflita com outra aula confirmada do instrutor.'`).
- **Linha 416:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 417:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 418:** Linha em branco para separação visual entre blocos.
- **Linha 419:** Comentário explicativo de código / documentação interna.
- **Linha 420:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 421:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``UPDATE agendamentos`).
- **Linha 422:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SET status_anterior = ?,`).
- **Linha 423:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status = 'REAGENDAMENTO_PROPOSTO',`).
- **Linha 424:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora_proposta = ?,`).
- **Linha 425:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora_fim_proposta = ?,`).
- **Linha 426:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`proposto_por = ?,`).
- **Linha 427:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo_alteracao = ?`).
- **Linha 428:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE id = ?`,`).
- **Linha 429:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[currentStatus, propInicioSql, propFimSql, authUser.perfil, motivo, bookingId]`).
- **Linha 430:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 431:** Linha em branco para separação visual entre blocos.
- **Linha 432:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 433:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: bookingId,`).
- **Linha 434:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`usuarioId: authUser.id,`).
- **Linha 435:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusAnterior: currentStatus,`).
- **Linha 436:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusNovo: 'REAGENDAMENTO_PROPOSTO',`).
- **Linha 437:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dataHoraAnterior: String(booking.data_hora),`).
- **Linha 438:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dataHoraNova: propInicioSql,`).
- **Linha 439:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacao: `Proposta de reagendamento por ${authUser.perfil}: ${motivo}`,`).
- **Linha 440:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 441:** Linha em branco para separação visual entre blocos.
- **Linha 442:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 443:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 444:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: authUser.id,`).
- **Linha 445:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: 'AGENDAMENTO',`).
- **Linha 446:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: bookingId,`).
- **Linha 447:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: 'REAGENDAMENTO_PROPOSTO',`).
- **Linha 448:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: `Nova data proposta: ${propInicioSql}. Motivo: ${motivo}`,`).
- **Linha 449:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem,`).
- **Linha 450:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 451:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn`).
- **Linha 452:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 453:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 454:** Linha em branco para separação visual entre blocos.
- **Linha 455:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 456:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 457:** Linha em branco para separação visual entre blocos.
- **Linha 458:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 459:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 460:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingId: number,`).
- **Linha 461:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`decisao: 'ACEITAR' | 'RECUSAR',`).
- **Linha 462:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo?: string,`).
- **Linha 463:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem?: string`).
- **Linha 464:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 465:** Inicia transação SQL InnoDB garantindo atomicidade (`COMMIT` em sucesso ou `ROLLBACK` automático em erro).
- **Linha 466:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 467:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 468:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assertBookingAccessRN05(authUser, booking);`).
- **Linha 469:** Linha em branco para separação visual entre blocos.
- **Linha 470:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 471:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 472:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 473:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 474:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 475:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 476:** Linha em branco para separação visual entre blocos.
- **Linha 477:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 478:** Linha em branco para separação visual entre blocos.
- **Linha 479:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 480:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assertInstructorEligibleRN01(instructor);`).
- **Linha 481:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const propInicio = String(booking.data_hora_proposta);`).
- **Linha 482:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const propFim = String(booking.data_hora_fim_proposta);`).
- **Linha 483:** Linha em branco para separação visual entre blocos.
- **Linha 484:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 485:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn,`).
- **Linha 486:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Number(booking.instrutor_id),`).
- **Linha 487:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`propInicio,`).
- **Linha 488:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`propFim,`).
- **Linha 489:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingId`).
- **Linha 490:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 491:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 492:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 493:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'RN02: O horário proposto não está mais disponível devido a conflito na agenda.'`).
- **Linha 494:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 495:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 496:** Linha em branco para separação visual entre blocos.
- **Linha 497:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 498:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``UPDATE agendamentos`).
- **Linha 499:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SET data_hora = ?,`).
- **Linha 500:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora_fim = ?,`).
- **Linha 501:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status = 'CONFIRMADO',`).
- **Linha 502:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_anterior = NULL,`).
- **Linha 503:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora_proposta = NULL,`).
- **Linha 504:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora_fim_proposta = NULL,`).
- **Linha 505:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`proposto_por = NULL,`).
- **Linha 506:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo_alteracao = ?`).
- **Linha 507:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE id = ?`,`).
- **Linha 508:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[propInicio, propFim, motivo || 'Reagendamento aceito.', bookingId]`).
- **Linha 509:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 510:** Linha em branco para separação visual entre blocos.
- **Linha 511:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 512:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: bookingId,`).
- **Linha 513:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`usuarioId: authUser.id,`).
- **Linha 514:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusAnterior: 'REAGENDAMENTO_PROPOSTO',`).
- **Linha 515:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusNovo: 'CONFIRMADO',`).
- **Linha 516:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dataHoraAnterior: String(booking.data_hora),`).
- **Linha 517:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dataHoraNova: propInicio,`).
- **Linha 518:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacao: motivo || 'Reagendamento aceito e confirmado.',`).
- **Linha 519:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 520:** Linha em branco para separação visual entre blocos.
- **Linha 521:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 522:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 523:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: authUser.id,`).
- **Linha 524:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: 'AGENDAMENTO',`).
- **Linha 525:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: bookingId,`).
- **Linha 526:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: 'REAGENDAMENTO_ACEITO',`).
- **Linha 527:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: `Novo horário confirmado: ${propInicio}.`,`).
- **Linha 528:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem,`).
- **Linha 529:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 530:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn`).
- **Linha 531:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 532:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else {`).
- **Linha 533:** Comentário explicativo de código / documentação interna.
- **Linha 534:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const restoredStatus = booking.status_anterior === 'CONFIRMADO' ? 'CONFIRMADO' :`).
- **Linha 535:** Linha em branco para separação visual entre blocos.
- **Linha 536:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 537:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``UPDATE agendamentos`).
- **Linha 538:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SET status = ?,`).
- **Linha 539:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_anterior = NULL,`).
- **Linha 540:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora_proposta = NULL,`).
- **Linha 541:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora_fim_proposta = NULL,`).
- **Linha 542:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`proposto_por = NULL,`).
- **Linha 543:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo_alteracao = ?`).
- **Linha 544:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE id = ?`,`).
- **Linha 545:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 546:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`restoredStatus,`).
- **Linha 547:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo ||`).
- **Linha 548:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(restoredStatus === 'CONFIRMADO'`).
- **Linha 549:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? 'Proposta recusada; horário original mantido confirmado.'`).
- **Linha 550:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: 'Proposta de reagendamento recusada.'),`).
- **Linha 551:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingId,`).
- **Linha 552:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 553:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 554:** Linha em branco para separação visual entre blocos.
- **Linha 555:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 556:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: bookingId,`).
- **Linha 557:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`usuarioId: authUser.id,`).
- **Linha 558:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusAnterior: 'REAGENDAMENTO_PROPOSTO',`).
- **Linha 559:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusNovo: restoredStatus,`).
- **Linha 560:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dataHoraNova: String(booking.data_hora),`).
- **Linha 561:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacao:`).
- **Linha 562:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo ||`).
- **Linha 563:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(restoredStatus === 'CONFIRMADO'`).
- **Linha 564:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? 'Proposta recusada; mantido agendamento confirmado original.'`).
- **Linha 565:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: 'Proposta recusada.'),`).
- **Linha 566:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 567:** Linha em branco para separação visual entre blocos.
- **Linha 568:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 569:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 570:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: authUser.id,`).
- **Linha 571:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: 'AGENDAMENTO',`).
- **Linha 572:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: bookingId,`).
- **Linha 573:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: 'REAGENDAMENTO_RECUSADO',`).
- **Linha 574:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: `Estado resultante: ${restoredStatus}.`,`).
- **Linha 575:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem,`).
- **Linha 576:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 577:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn`).
- **Linha 578:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 579:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 580:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 581:** Linha em branco para separação visual entre blocos.
- **Linha 582:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 583:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 584:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/services/complaint.service.ts`

- **Caminho completo:** `backend/src/services/complaint.service.ts`
- **Total de linhas:** 61
- **Finalidade:** Implementa as regras de negócio, transações InnoDB, verificações de permissão/propriedade e auditoria do módulo.
- **Dependências:** `../config/database`, `../repositories/booking.repository`, `../repositories/complaint.repository`, `./booking.service`, `./audit.service`, `../types`, `../utils/errors`
- **Relação com outros arquivos:** Orquestra repositórios em `backend/src/repositories/`, registra trilha em `audit.service.ts` e é chamado por `backend/src/controllers/`.
- **Regras de negócio relacionadas:** US16 e RN05 (registro vinculado ao atendimento do usuário e análise auditada pelo administrador).
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 55 | `listMyComplaints` | Sim (`async`) | `authUser: AuthUser` | `inferido pelo TypeScript` |

### Código numerado

```ts
   1 | import { withTransaction } from '../config/database';
   2 | import * as bookingRepo from '../repositories/booking.repository';
   3 | import * as complaintRepo from '../repositories/complaint.repository';
   4 | import { assertBookingAccessRN05 } from './booking.service';
   5 | import { logAudit } from './audit.service';
   6 | import { AuthUser } from '../types';
   7 | import { Errors } from '../utils/errors';
   8 | 
   9 | export async function createComplaint(
  10 |   authUser: AuthUser,
  11 |   input: { agendamento_id?: number | null; motivo: string; descricao: string },
  12 |   ipOrigem?: string
  13 | ) {
  14 |   const complaintId = await withTransaction(async (conn) => {
  15 |     let denunciadoId: number | null = null;
  16 |     const agendamentoId = input.agendamento_id ?? null;
  17 | 
  18 |     if (agendamentoId) {
  19 |       const booking = await bookingRepo.findBookingById(agendamentoId, conn);
  20 |       if (!booking) throw Errors.notFound('Agendamento informado não encontrado.');
  21 |       assertBookingAccessRN05(authUser, booking);
  22 | 
  23 |       denunciadoId =
  24 |         authUser.perfil === 'CANDIDATO'
  25 |           ? Number(booking.instrutor_usuario_id)
  26 |           : Number(booking.candidato_usuario_id);
  27 |     }
  28 | 
  29 |     const id = await complaintRepo.insertComplaint(conn, {
  30 |       agendamentoId,
  31 |       autorId: authUser.id,
  32 |       denunciadoId,
  33 |       motivo: input.motivo,
  34 |       descricao: input.descricao,
  35 |     });
  36 | 
  37 |     await logAudit(
  38 |       {
  39 |         responsavelId: authUser.id,
  40 |         entidade: 'DENUNCIA',
  41 |         entidadeId: id,
  42 |         acao: 'DENUNCIA_REGISTRADA',
  43 |         detalhes: `Ocorrência registrada (${input.motivo})${agendamentoId ? ` vinculada à aula #${agendamentoId}` : ''}.`,
  44 |         ipOrigem,
  45 |       },
  46 |       conn
  47 |     );
  48 | 
  49 |     return id;
  50 |   });
  51 | 
  52 |   return complaintRepo.findComplaintById(complaintId);
  53 | }
  54 | 
  55 | export async function listMyComplaints(authUser: AuthUser) {
  56 |   if (authUser.perfil === 'ADMIN') {
  57 |     return complaintRepo.listComplaints({});
  58 |   }
  59 |   return complaintRepo.listComplaints({ autorId: authUser.id });
  60 | }
  61 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../repositories/booking.repository` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../repositories/complaint.repository` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `./booking.service` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `./audit.service` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 8:** Linha em branco para separação visual entre blocos.
- **Linha 9:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input: { agendamento_id?: number | null; motivo: string; descricao: string },`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem?: string`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 14:** Inicia transação SQL InnoDB garantindo atomicidade (`COMMIT` em sucesso ou `ROLLBACK` automático em erro).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let denunciadoId: number | null = null;`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const agendamentoId = input.agendamento_id ?? null;`).
- **Linha 17:** Linha em branco para separação visual entre blocos.
- **Linha 18:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 19:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 20:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assertBookingAccessRN05(authUser, booking);`).
- **Linha 22:** Linha em branco para separação visual entre blocos.
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`denunciadoId =`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser.perfil === 'CANDIDATO'`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? Number(booking.instrutor_usuario_id)`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: Number(booking.candidato_usuario_id);`).
- **Linha 27:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 28:** Linha em branco para separação visual entre blocos.
- **Linha 29:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId,`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorId: authUser.id,`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`denunciadoId,`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo: input.motivo,`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`descricao: input.descricao,`).
- **Linha 35:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 36:** Linha em branco para separação visual entre blocos.
- **Linha 37:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: authUser.id,`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: 'DENUNCIA',`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: id,`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: 'DENUNCIA_REGISTRADA',`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: `Ocorrência registrada (${input.motivo})${agendamentoId ? ` vinculada `).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem,`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn`).
- **Linha 47:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 48:** Linha em branco para separação visual entre blocos.
- **Linha 49:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 50:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 51:** Linha em branco para separação visual entre blocos.
- **Linha 52:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 53:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 54:** Linha em branco para separação visual entre blocos.
- **Linha 55:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 56:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 57:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 58:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 59:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 60:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 61:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/services/document.service.ts`

- **Caminho completo:** `backend/src/services/document.service.ts`
- **Total de linhas:** 83
- **Finalidade:** Implementa as regras de negócio, transações InnoDB, verificações de permissão/propriedade e auditoria do módulo.
- **Dependências:** `fs`, `../repositories/document.repository`, `./audit.service`, `../types`, `../utils/errors`
- **Relação com outros arquivos:** Orquestra repositórios em `backend/src/repositories/`, registra trilha em `audit.service.ts` e é chamado por `backend/src/controllers/`.
- **Regras de negócio relacionadas:** US08 e RN05 (armazenamento privado local com download autenticado para dono/admin).
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 7 | `listDocuments` | Sim (`async`) | `authUser: AuthUser, targetInstrutorId?: number` | `inferido pelo TypeScript` |
| 58 | `getDownloadableDocument` | Sim (`async`) | `authUser: AuthUser, documentId: number` | `inferido pelo TypeScript` |

### Código numerado

```ts
   1 | import fs from 'fs';
   2 | import * as documentRepo from '../repositories/document.repository';
   3 | import { logAudit } from './audit.service';
   4 | import { AuthUser } from '../types';
   5 | import { Errors } from '../utils/errors';
   6 | 
   7 | export async function listDocuments(authUser: AuthUser, targetInstrutorId?: number) {
   8 |   if (authUser.perfil === 'ADMIN') {
   9 |     if (!targetInstrutorId) {
  10 |       throw Errors.badRequest('Informe o parâmetro instrutor_id para consultar documentos.');
  11 |     }
  12 |     return documentRepo.listDocumentsByInstructor(targetInstrutorId);
  13 |   }
  14 | 
  15 |   if (authUser.perfil === 'INSTRUTOR' && authUser.instrutorId) {
  16 |     return documentRepo.listDocumentsByInstructor(authUser.instrutorId);
  17 |   }
  18 | 
  19 |   throw Errors.forbidden('Acesso restrito a instrutores e administradores.');
  20 | }
  21 | 
  22 | export async function uploadInstructorDocument(
  23 |   authUser: AuthUser,
  24 |   tipo: string,
  25 |   file: Express.Multer.File | undefined,
  26 |   ipOrigem?: string
  27 | ) {
  28 |   if (authUser.perfil !== 'INSTRUTOR' || !authUser.instrutorId) {
  29 |     throw Errors.forbidden('Apenas instrutores podem enviar documentos profissionais.');
  30 |   }
  31 |   if (!file) {
  32 |     throw Errors.badRequest('Selecione um arquivo válido para envio.');
  33 |   }
  34 | 
  35 |   const docId = await documentRepo.insertDocument({
  36 |     instrutorId: authUser.instrutorId,
  37 |     tipo,
  38 |     nomeOriginal: file.originalname,
  39 |     nomeArmazenado: file.filename,
  40 |     caminhoPrivado: file.path,
  41 |     mimeType: file.mimetype,
  42 |     tamanhoBytes: file.size,
  43 |   });
  44 | 
  45 |   await logAudit({
  46 |     responsavelId: authUser.id,
  47 |     entidade: 'DOCUMENTO_INSTRUTOR',
  48 |     entidadeId: docId,
  49 |     acao: 'DOCUMENTO_ENVIADO',
  50 |     detalhes: `Instrutor #${authUser.instrutorId} enviou documento demonstrativo (${tipo}).`,
  51 |     ipOrigem,
  52 |   });
  53 | 
  54 |   const docs = await documentRepo.listDocumentsByInstructor(authUser.instrutorId);
  55 |   return docs.find((d) => Number(d.id) === docId) ?? docs[0];
  56 | }
  57 | 
  58 | export async function getDownloadableDocument(authUser: AuthUser, documentId: number) {
  59 |   const doc = await documentRepo.findDocumentById(documentId);
  60 |   if (!doc) throw Errors.notFound('Documento não encontrado.');
  61 | 
  62 |   const isOwner =
  63 |     authUser.perfil === 'INSTRUTOR' &&
  64 |     authUser.instrutorId &&
  65 |     Number(doc.instrutor_id) === authUser.instrutorId;
  66 |   const isAdmin = authUser.perfil === 'ADMIN';
  67 | 
  68 |   if (!isOwner && !isAdmin) {
  69 |     throw Errors.forbidden('RN05: Você não tem permissão para visualizar este documento privado.');
  70 |   }
  71 | 
  72 |   const filePath = String(doc.caminho_privado);
  73 |   if (!fs.existsSync(filePath)) {
  74 |     throw Errors.notFound('Arquivo físico não encontrado no armazenamento privado.');
  75 |   }
  76 | 
  77 |   return {
  78 |     filePath,
  79 |     nomeOriginal: String(doc.nome_original),
  80 |     mimeType: String(doc.mime_type),
  81 |   };
  82 | }
  83 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `fs` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../repositories/document.repository` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `./audit.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 6:** Linha em branco para separação visual entre blocos.
- **Linha 7:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 8:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 9:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 10:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 11:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 12:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 13:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 16:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 17:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 18:** Linha em branco para separação visual entre blocos.
- **Linha 19:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 20:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 21:** Linha em branco para separação visual entre blocos.
- **Linha 22:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo: string,`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`file: Express.Multer.File | undefined,`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem?: string`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 28:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 29:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 30:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 31:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 32:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 33:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 34:** Linha em branco para separação visual entre blocos.
- **Linha 35:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: authUser.instrutorId,`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo,`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nomeOriginal: file.originalname,`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nomeArmazenado: file.filename,`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`caminhoPrivado: file.path,`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`mimeType: file.mimetype,`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tamanhoBytes: file.size,`).
- **Linha 43:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 44:** Linha em branco para separação visual entre blocos.
- **Linha 45:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: authUser.id,`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: 'DOCUMENTO_INSTRUTOR',`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: docId,`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: 'DOCUMENTO_ENVIADO',`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: `Instrutor #${authUser.instrutorId} enviou documento demonstrativo (${`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem,`).
- **Linha 52:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 53:** Linha em branco para separação visual entre blocos.
- **Linha 54:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 55:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 56:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 57:** Linha em branco para separação visual entre blocos.
- **Linha 58:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 59:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 60:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 61:** Linha em branco para separação visual entre blocos.
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const isOwner =`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser.perfil === 'INSTRUTOR' &&`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser.instrutorId &&`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Number(doc.instrutor_id) === authUser.instrutorId;`).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const isAdmin = authUser.perfil === 'ADMIN';`).
- **Linha 67:** Linha em branco para separação visual entre blocos.
- **Linha 68:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 69:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 70:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 71:** Linha em branco para separação visual entre blocos.
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const filePath = String(doc.caminho_privado);`).
- **Linha 73:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 74:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 75:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 76:** Linha em branco para separação visual entre blocos.
- **Linha 77:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`filePath,`).
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nomeOriginal: String(doc.nome_original),`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`mimeType: String(doc.mime_type),`).
- **Linha 81:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 82:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 83:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/services/instructor.service.ts`

- **Caminho completo:** `backend/src/services/instructor.service.ts`
- **Total de linhas:** 189
- **Finalidade:** Implementa as regras de negócio, transações InnoDB, verificações de permissão/propriedade e auditoria do módulo.
- **Dependências:** `../repositories/instructor.repository`, `../repositories/vehicle.repository`, `../repositories/availability.repository`, `../repositories/review.repository`, `../repositories/booking.repository`, `../types`, `../utils/errors`, `../utils/geo`, `../utils/date`, `./audit.service`
- **Relação com outros arquivos:** Orquestra repositórios em `backend/src/repositories/`, registra trilha em `audit.service.ts` e é chamado por `backend/src/controllers/`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 56 | `getInstructorPublicProfile` | Sim (`async`) | `instrutorId: number` | `inferido pelo TypeScript` |

### Código numerado

```ts
   1 | import * as instructorRepo from '../repositories/instructor.repository';
   2 | import * as vehicleRepo from '../repositories/vehicle.repository';
   3 | import * as availabilityRepo from '../repositories/availability.repository';
   4 | import * as reviewRepo from '../repositories/review.repository';
   5 | import * as bookingRepo from '../repositories/booking.repository';
   6 | import { AuthUser } from '../types';
   7 | import { Errors } from '../utils/errors';
   8 | import { calculateDistanceKm } from '../utils/geo';
   9 | import { isDateNotExpired, pad2, timeToMinutes } from '../utils/date';
  10 | import { logAudit } from './audit.service';
  11 | 
  12 | export async function searchInstructors(params: {
  13 |   q?: string;
  14 |   municipio?: string;
  15 |   uf?: string;
  16 |   precoMax?: number;
  17 |   notaMin?: number;
  18 |   cambio?: 'MANUAL' | 'AUTOMATICO';
  19 |   diaSemana?: number;
  20 |   ordenar?: 'preco_asc' | 'preco_desc' | 'nota_desc';
  21 |   lat?: number;
  22 |   lng?: number;
  23 | }) {
  24 |   const rows = await instructorRepo.searchApprovedInstructors(params);
  25 | 
  26 |   return rows.map((row) => {
  27 |     let distancia_km: number | null = null;
  28 |     if (
  29 |       params.lat !== undefined &&
  30 |       params.lng !== undefined &&
  31 |       !Number.isNaN(params.lat) &&
  32 |       !Number.isNaN(params.lng) &&
  33 |       row.latitude !== null &&
  34 |       row.longitude !== null
  35 |     ) {
  36 |       distancia_km = calculateDistanceKm(
  37 |         params.lat,
  38 |         params.lng,
  39 |         Number(row.latitude),
  40 |         Number(row.longitude)
  41 |       );
  42 |     }
  43 | 
  44 |     return {
  45 |       ...row,
  46 |       preco_hora: Number(row.preco_hora),
  47 |       nota_media: Number(row.nota_media),
  48 |       total_avaliacoes: Number(row.total_avaliacoes),
  49 |       verificado: row.status_validacao === 'APROVADO' && isDateNotExpired(row.autorizacao_validade),
  50 |       cambios: row.cambios ? String(row.cambios).split(',') : [],
  51 |       distancia_km,
  52 |     };
  53 |   });
  54 | }
  55 | 
  56 | export async function getInstructorPublicProfile(instrutorId: number) {
  57 |   const instructor = await instructorRepo.findInstructorPublicById(instrutorId);
  58 |   if (!instructor) {
  59 |     throw Errors.notFound('Instrutor não encontrado.');
  60 |   }
  61 | 
  62 |   const [veiculos, disponibilidades, avaliacoes] = await Promise.all([
  63 |     vehicleRepo.listVehiclesByInstructor(instrutorId),
  64 |     availabilityRepo.listAvailabilitiesByInstructor(instrutorId),
  65 |     reviewRepo.listReviewsByInstructor(instrutorId),
  66 |   ]);
  67 | 
  68 |   const apto =
  69 |     instructor.status_validacao === 'APROVADO' &&
  70 |     Boolean(instructor.aceita_solicitacoes) &&
  71 |     isDateNotExpired(instructor.autorizacao_validade);
  72 | 
  73 |   return {
  74 |     ...instructor,
  75 |     preco_hora: Number(instructor.preco_hora),
  76 |     nota_media: Number(instructor.nota_media),
  77 |     total_avaliacoes: Number(instructor.total_avaliacoes),
  78 |     apto_receber_solicitacoes: apto,
  79 |     veiculos: veiculos.filter((v) => Boolean(v.ativo)),
  80 |     disponibilidades: disponibilidades.filter((d) => Boolean(d.ativo)),
  81 |     avaliacoes,
  82 |   };
  83 | }
  84 | 
  85 | /**
  86 |  * Calcula os horários disponíveis de um instrutor para uma data específica (YYYY-MM-DD),
  87 |  * descontando horários já ocupados por agendamentos confirmados ou em reagendamento.
  88 |  */
  89 | export async function getInstructorSlotsForDate(
  90 |   instrutorId: number,
  91 |   dateStr: string,
  92 |   duracaoMinutos = 60
  93 | ) {
  94 |   if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
  95 |     throw Errors.badRequest('Informe a data no formato AAAA-MM-DD.');
  96 |   }
  97 | 
  98 |   const instructor = await instructorRepo.findInstructorPublicById(instrutorId);
  99 |   if (!instructor) {
 100 |     throw Errors.notFound('Instrutor não encontrado.');
 101 |   }
 102 | 
 103 |   const [y, m, d] = dateStr.split('-').map(Number);
 104 |   const dateObj = new Date(y, m - 1, d);
 105 |   const diaSemana = dateObj.getDay();
 106 | 
 107 |   const [disponibilidades, occupied] = await Promise.all([
 108 |     availabilityRepo.listAvailabilitiesByInstructor(instrutorId),
 109 |     bookingRepo.findOccupiedSlotsForDate(instrutorId, dateStr),
 110 |   ]);
 111 | 
 112 |   const dayWindows = disponibilidades.filter(
 113 |     (item) => Boolean(item.ativo) && Number(item.dia_semana) === diaSemana
 114 |   );
 115 | 
 116 |   const now = new Date();
 117 |   const occupiedIntervals = occupied.map((b) => {
 118 |     const startPart = String(b.data_hora).slice(11, 16);
 119 |     const endPart = String(b.data_hora_fim).slice(11, 16);
 120 |     return {
 121 |       startMin: timeToMinutes(startPart),
 122 |       endMin: timeToMinutes(endPart),
 123 |     };
 124 |   });
 125 | 
 126 |   const slots: Array<{ hora_inicio: string; hora_fim: string; disponivel: boolean }> = [];
 127 | 
 128 |   for (const w of dayWindows) {
 129 |     const startMin = timeToMinutes(String(w.hora_inicio));
 130 |     const endMin = timeToMinutes(String(w.hora_fim));
 131 | 
 132 |     for (let cursor = startMin; cursor + duracaoMinutos <= endMin; cursor += 60) {
 133 |       const slotEnd = cursor + duracaoMinutos;
 134 |       const startH = Math.floor(cursor / 60);
 135 |       const startM = cursor % 60;
 136 |       const endH = Math.floor(slotEnd / 60);
 137 |       const endM = slotEnd % 60;
 138 | 
 139 |       const slotDate = new Date(y, m - 1, d, startH, startM, 0);
 140 |       const isPast = slotDate.getTime() <= now.getTime();
 141 |       const overlaps = occupiedIntervals.some((o) => cursor < o.endMin && slotEnd > o.startMin);
 142 | 
 143 |       slots.push({
 144 |         hora_inicio: `${pad2(startH)}:${pad2(startM)}`,
 145 |         hora_fim: `${pad2(endH)}:${pad2(endM)}`,
 146 |         disponivel: !isPast && !overlaps,
 147 |       });
 148 |     }
 149 |   }
 150 | 
 151 |   return {
 152 |     instrutor_id: instrutorId,
 153 |     data: dateStr,
 154 |     dia_semana: diaSemana,
 155 |     duracao_minutos: duracaoMinutos,
 156 |     slots,
 157 |   };
 158 | }
 159 | 
 160 | export async function updateMyInstructorProfile(
 161 |   authUser: AuthUser,
 162 |   data: Record<string, unknown>,
 163 |   ipOrigem?: string
 164 | ) {
 165 |   if (!authUser.instrutorId) {
 166 |     throw Errors.forbidden('Apenas instrutores podem atualizar o perfil profissional.');
 167 |   }
 168 | 
 169 |   const payload: Record<string, unknown> = { ...data };
 170 |   if (typeof payload.aceita_solicitacoes === 'boolean') {
 171 |     payload.aceita_solicitacoes = payload.aceita_solicitacoes ? 1 : 0;
 172 |   }
 173 |   if (typeof payload.atende_sem_veiculo === 'boolean') {
 174 |     payload.atende_sem_veiculo = payload.atende_sem_veiculo ? 1 : 0;
 175 |   }
 176 | 
 177 |   await instructorRepo.updateInstructorProfile(authUser.instrutorId, payload);
 178 |   await logAudit({
 179 |     responsavelId: authUser.id,
 180 |     entidade: 'INSTRUTOR',
 181 |     entidadeId: authUser.instrutorId,
 182 |     acao: 'PERFIL_PROFISSIONAL_ATUALIZADO',
 183 |     detalhes: 'Instrutor atualizou informações profissionais.',
 184 |     ipOrigem,
 185 |   });
 186 | 
 187 |   return instructorRepo.findInstructorInternalById(authUser.instrutorId);
 188 | }
 189 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `../repositories/instructor.repository` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../repositories/vehicle.repository` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../repositories/availability.repository` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../repositories/review.repository` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../repositories/booking.repository` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `../utils/geo` para uso neste arquivo.
- **Linha 9:** Importa módulos, tipos ou utilitários de `../utils/date` para uso neste arquivo.
- **Linha 10:** Importa módulos, tipos ou utilitários de `./audit.service` para uso neste arquivo.
- **Linha 11:** Linha em branco para separação visual entre blocos.
- **Linha 12:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`q?: string;`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio?: string;`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf?: string;`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`precoMax?: number;`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`notaMin?: number;`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cambio?: 'MANUAL' | 'AUTOMATICO';`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`diaSemana?: number;`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ordenar?: 'preco_asc' | 'preco_desc' | 'nota_desc';`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`lat?: number;`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`lng?: number;`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}) {`).
- **Linha 24:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 25:** Linha em branco para separação visual entre blocos.
- **Linha 26:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let distancia_km: number | null = null;`).
- **Linha 28:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.lat !== undefined &&`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.lng !== undefined &&`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`!Number.isNaN(params.lat) &&`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`!Number.isNaN(params.lng) &&`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`row.latitude !== null &&`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`row.longitude !== null`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`distancia_km = calculateDistanceKm(`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.lat,`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.lng,`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Number(row.latitude),`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Number(row.longitude)`).
- **Linha 41:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 42:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 43:** Linha em branco para separação visual entre blocos.
- **Linha 44:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`...row,`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora: Number(row.preco_hora),`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nota_media: Number(row.nota_media),`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`total_avaliacoes: Number(row.total_avaliacoes),`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`verificado: row.status_validacao === 'APROVADO' && isDateNotExpired(row.autoriza`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cambios: row.cambios ? String(row.cambios).split(',') : [],`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`distancia_km,`).
- **Linha 52:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 53:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 54:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 55:** Linha em branco para separação visual entre blocos.
- **Linha 56:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 57:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 58:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 59:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 60:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 61:** Linha em branco para separação visual entre blocos.
- **Linha 62:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`vehicleRepo.listVehiclesByInstructor(instrutorId),`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`availabilityRepo.listAvailabilitiesByInstructor(instrutorId),`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`reviewRepo.listReviewsByInstructor(instrutorId),`).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`]);`).
- **Linha 67:** Linha em branco para separação visual entre blocos.
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const apto =`).
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instructor.status_validacao === 'APROVADO' &&`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Boolean(instructor.aceita_solicitacoes) &&`).
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`isDateNotExpired(instructor.autorizacao_validade);`).
- **Linha 72:** Linha em branco para separação visual entre blocos.
- **Linha 73:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`...instructor,`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora: Number(instructor.preco_hora),`).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nota_media: Number(instructor.nota_media),`).
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`total_avaliacoes: Number(instructor.total_avaliacoes),`).
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`apto_receber_solicitacoes: apto,`).
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculos: veiculos.filter((v) => Boolean(v.ativo)),`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disponibilidades: disponibilidades.filter((d) => Boolean(d.ativo)),`).
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`avaliacoes,`).
- **Linha 82:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 83:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 84:** Linha em branco para separação visual entre blocos.
- **Linha 85:** Comentário explicativo de código / documentação interna.
- **Linha 86:** Comentário explicativo de código / documentação interna.
- **Linha 87:** Comentário explicativo de código / documentação interna.
- **Linha 88:** Comentário explicativo de código / documentação interna.
- **Linha 89:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 90:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number,`).
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dateStr: string,`).
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`duracaoMinutos = 60`).
- **Linha 93:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 94:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 95:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 96:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 97:** Linha em branco para separação visual entre blocos.
- **Linha 98:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 99:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 100:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 101:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 102:** Linha em branco para separação visual entre blocos.
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const [y, m, d] = dateStr.split('-').map(Number);`).
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const dateObj = new Date(y, m - 1, d);`).
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const diaSemana = dateObj.getDay();`).
- **Linha 106:** Linha em branco para separação visual entre blocos.
- **Linha 107:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`availabilityRepo.listAvailabilitiesByInstructor(instrutorId),`).
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingRepo.findOccupiedSlotsForDate(instrutorId, dateStr),`).
- **Linha 110:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`]);`).
- **Linha 111:** Linha em branco para separação visual entre blocos.
- **Linha 112:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const dayWindows = disponibilidades.filter(`).
- **Linha 113:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(item) => Boolean(item.ativo) && Number(item.dia_semana) === diaSemana`).
- **Linha 114:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 115:** Linha em branco para separação visual entre blocos.
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const now = new Date();`).
- **Linha 117:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const occupiedIntervals = occupied.map((b) => {`).
- **Linha 118:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const startPart = String(b.data_hora).slice(11, 16);`).
- **Linha 119:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const endPart = String(b.data_hora_fim).slice(11, 16);`).
- **Linha 120:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 121:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`startMin: timeToMinutes(startPart),`).
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`endMin: timeToMinutes(endPart),`).
- **Linha 123:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 124:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 125:** Linha em branco para separação visual entre blocos.
- **Linha 126:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const slots: Array<{ hora_inicio: string; hora_fim: string; disponivel: boolean `).
- **Linha 127:** Linha em branco para separação visual entre blocos.
- **Linha 128:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (const w of dayWindows) {`).
- **Linha 129:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const startMin = timeToMinutes(String(w.hora_inicio));`).
- **Linha 130:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const endMin = timeToMinutes(String(w.hora_fim));`).
- **Linha 131:** Linha em branco para separação visual entre blocos.
- **Linha 132:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (let cursor = startMin; cursor + duracaoMinutos <= endMin; cursor += 60) {`).
- **Linha 133:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const slotEnd = cursor + duracaoMinutos;`).
- **Linha 134:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const startH = Math.floor(cursor / 60);`).
- **Linha 135:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const startM = cursor % 60;`).
- **Linha 136:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const endH = Math.floor(slotEnd / 60);`).
- **Linha 137:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const endM = slotEnd % 60;`).
- **Linha 138:** Linha em branco para separação visual entre blocos.
- **Linha 139:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const slotDate = new Date(y, m - 1, d, startH, startM, 0);`).
- **Linha 140:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const isPast = slotDate.getTime() <= now.getTime();`).
- **Linha 141:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const overlaps = occupiedIntervals.some((o) => cursor < o.endMin && slotEnd > o.`).
- **Linha 142:** Linha em branco para separação visual entre blocos.
- **Linha 143:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`slots.push({`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_inicio: `${pad2(startH)}:${pad2(startM)}`,`).
- **Linha 145:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_fim: `${pad2(endH)}:${pad2(endM)}`,`).
- **Linha 146:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`disponivel: !isPast && !overlaps,`).
- **Linha 147:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 148:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 149:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 150:** Linha em branco para separação visual entre blocos.
- **Linha 151:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 152:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_id: instrutorId,`).
- **Linha 153:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data: dateStr,`).
- **Linha 154:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dia_semana: diaSemana,`).
- **Linha 155:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`duracao_minutos: duracaoMinutos,`).
- **Linha 156:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`slots,`).
- **Linha 157:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 158:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 159:** Linha em branco para separação visual entre blocos.
- **Linha 160:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 161:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 162:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data: Record<string, unknown>,`).
- **Linha 163:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem?: string`).
- **Linha 164:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 165:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 166:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 167:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 168:** Linha em branco para separação visual entre blocos.
- **Linha 169:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const payload: Record<string, unknown> = { ...data };`).
- **Linha 170:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 171:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`payload.aceita_solicitacoes = payload.aceita_solicitacoes ? 1 : 0;`).
- **Linha 172:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 173:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 174:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`payload.atende_sem_veiculo = payload.atende_sem_veiculo ? 1 : 0;`).
- **Linha 175:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 176:** Linha em branco para separação visual entre blocos.
- **Linha 177:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 178:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 179:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: authUser.id,`).
- **Linha 180:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: 'INSTRUTOR',`).
- **Linha 181:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: authUser.instrutorId,`).
- **Linha 182:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: 'PERFIL_PROFISSIONAL_ATUALIZADO',`).
- **Linha 183:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: 'Instrutor atualizou informações profissionais.',`).
- **Linha 184:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem,`).
- **Linha 185:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 186:** Linha em branco para separação visual entre blocos.
- **Linha 187:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 188:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 189:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/services/lesson.service.ts`

- **Caminho completo:** `backend/src/services/lesson.service.ts`
- **Total de linhas:** 167
- **Finalidade:** Implementa as regras de negócio, transações InnoDB, verificações de permissão/propriedade e auditoria do módulo.
- **Dependências:** `../config/database`, `../repositories/booking.repository`, `../repositories/lesson.repository`, `./audit.service`, `../types`, `../utils/errors`, `../utils/date`
- **Relação com outros arquivos:** Orquestra repositórios em `backend/src/repositories/`, registra trilha em `audit.service.ts` e é chamado por `backend/src/controllers/`.
- **Regras de negócio relacionadas:** RN05 (somente instrutor titular conclui aula) e RN07 (relatório interno não substitui registro oficial de trânsito).
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 155 | `listMyLessonLogs` | Sim (`async`) | `authUser: AuthUser` | `inferido pelo TypeScript` |

### Código numerado

```ts
   1 | import { withTransaction } from '../config/database';
   2 | import * as bookingRepo from '../repositories/booking.repository';
   3 | import * as lessonRepo from '../repositories/lesson.repository';
   4 | import { logAudit } from './audit.service';
   5 | import { AuthUser } from '../types';
   6 | import { Errors } from '../utils/errors';
   7 | import { formatSqlDateTime, parseLocalDateTime } from '../utils/date';
   8 | 
   9 | export async function startLesson(
  10 |   authUser: AuthUser,
  11 |   agendamentoId: number,
  12 |   horaInicioRealInput?: string,
  13 |   ipOrigem?: string
  14 | ) {
  15 |   if (authUser.perfil !== 'INSTRUTOR' || !authUser.instrutorId) {
  16 |     throw Errors.forbidden('Apenas o instrutor responsável pode iniciar o registro da aula.');
  17 |   }
  18 | 
  19 |   let inicioDate = new Date();
  20 |   if (horaInicioRealInput) {
  21 |     try {
  22 |       inicioDate = parseLocalDateTime(horaInicioRealInput);
  23 |     } catch {
  24 |       throw Errors.badRequest('Horário inicial real inválido.');
  25 |     }
  26 |   }
  27 |   const inicioSql = formatSqlDateTime(inicioDate);
  28 | 
  29 |   return withTransaction(async (conn) => {
  30 |     const booking = await bookingRepo.findBookingById(agendamentoId, conn);
  31 |     if (!booking) throw Errors.notFound('Agendamento não encontrado.');
  32 |     if (Number(booking.instrutor_id) !== authUser.instrutorId) {
  33 |       throw Errors.forbidden('RN05: Você não pode iniciar uma aula de outro instrutor.');
  34 |     }
  35 |     if (booking.status !== 'CONFIRMADO') {
  36 |       throw Errors.conflict('Somente aulas em estado CONFIRMADO podem ser iniciadas.');
  37 |     }
  38 | 
  39 |     const existing = await lessonRepo.findLessonLogByBookingId(agendamentoId, conn);
  40 |     if (existing) {
  41 |       return existing;
  42 |     }
  43 | 
  44 |     await lessonRepo.insertLessonLogStart(conn, agendamentoId, inicioSql);
  45 |     await logAudit(
  46 |       {
  47 |         responsavelId: authUser.id,
  48 |         entidade: 'REGISTRO_AULA',
  49 |         entidadeId: agendamentoId,
  50 |         acao: 'AULA_INICIADA',
  51 |         detalhes: `Instrutor registrou início da aula #${agendamentoId} em ${inicioSql}.`,
  52 |         ipOrigem,
  53 |       },
  54 |       conn
  55 |     );
  56 | 
  57 |     return lessonRepo.findLessonLogByBookingId(agendamentoId, conn);
  58 |   });
  59 | }
  60 | 
  61 | export async function completeLesson(
  62 |   authUser: AuthUser,
  63 |   agendamentoId: number,
  64 |   input: {
  65 |     hora_inicio_real?: string;
  66 |     hora_fim_real: string;
  67 |     exercicios: string;
  68 |     pontos_melhoria: string;
  69 |     observacoes?: string;
  70 |   },
  71 |   ipOrigem?: string
  72 | ) {
  73 |   if (authUser.perfil !== 'INSTRUTOR' || !authUser.instrutorId) {
  74 |     throw Errors.forbidden('Apenas o instrutor responsável pode concluir e registrar a aula.');
  75 |   }
  76 | 
  77 |   let fimDate: Date;
  78 |   try {
  79 |     fimDate = parseLocalDateTime(input.hora_fim_real);
  80 |   } catch {
  81 |     throw Errors.badRequest('Horário final real inválido.');
  82 |   }
  83 | 
  84 |   return withTransaction(async (conn) => {
  85 |     const booking = await bookingRepo.findBookingById(agendamentoId, conn);
  86 |     if (!booking) throw Errors.notFound('Agendamento não encontrado.');
  87 |     if (Number(booking.instrutor_id) !== authUser.instrutorId) {
  88 |       throw Errors.forbidden('RN05: Você não pode concluir uma aula pertencente a outro instrutor.');
  89 |     }
  90 |     if (booking.status !== 'CONFIRMADO') {
  91 |       throw Errors.conflict(
  92 |         `Somente aulas em estado CONFIRMADO podem ser concluídas (estado atual: ${booking.status}).`
  93 |       );
  94 |     }
  95 | 
  96 |     const existingLog = await lessonRepo.findLessonLogByBookingId(agendamentoId, conn);
  97 |     let inicioSql: string;
  98 |     if (input.hora_inicio_real) {
  99 |       try {
 100 |         inicioSql = formatSqlDateTime(parseLocalDateTime(input.hora_inicio_real));
 101 |       } catch {
 102 |         throw Errors.badRequest('Horário inicial real inválido.');
 103 |       }
 104 |     } else if (existingLog?.hora_inicio_real) {
 105 |       inicioSql = String(existingLog.hora_inicio_real);
 106 |     } else {
 107 |       inicioSql = String(booking.data_hora);
 108 |     }
 109 | 
 110 |     const inicioDate = parseLocalDateTime(inicioSql);
 111 |     if (fimDate.getTime() <= inicioDate.getTime()) {
 112 |       throw Errors.badRequest('O horário final real deve ser posterior ao horário inicial real.');
 113 |     }
 114 | 
 115 |     const fimSql = formatSqlDateTime(fimDate);
 116 | 
 117 |     await lessonRepo.completeLessonLog(conn, {
 118 |       agendamentoId,
 119 |       horaInicioReal: inicioSql,
 120 |       horaFimReal: fimSql,
 121 |       exercicios: input.exercicios,
 122 |       pontosMelhoria: input.pontos_melhoria,
 123 |       observacoes: input.observacoes || null,
 124 |     });
 125 | 
 126 |     await conn.execute(`UPDATE agendamentos SET status = 'CONCLUIDO' WHERE id = ?`, [
 127 |       agendamentoId,
 128 |     ]);
 129 | 
 130 |     await bookingRepo.insertBookingHistory(conn, {
 131 |       agendamentoId,
 132 |       usuarioId: authUser.id,
 133 |       statusAnterior: 'CONFIRMADO',
 134 |       statusNovo: 'CONCLUIDO',
 135 |       dataHoraNova: inicioSql,
 136 |       observacao: 'Aula concluída com relatório pedagógico interno (RN07).',
 137 |     });
 138 | 
 139 |     await logAudit(
 140 |       {
 141 |         responsavelId: authUser.id,
 142 |         entidade: 'AGENDAMENTO',
 143 |         entidadeId: agendamentoId,
 144 |         acao: 'AULA_CONCLUIDA',
 145 |         detalhes: `Aula #${agendamentoId} concluída (${inicioSql} até ${fimSql}). Relatório disponibilizado ao candidato.`,
 146 |         ipOrigem,
 147 |       },
 148 |       conn
 149 |     );
 150 | 
 151 |     return lessonRepo.findLessonLogByBookingId(agendamentoId, conn);
 152 |   });
 153 | }
 154 | 
 155 | export async function listMyLessonLogs(authUser: AuthUser) {
 156 |   if (authUser.perfil === 'ADMIN') {
 157 |     return lessonRepo.listLessonLogs({});
 158 |   }
 159 |   if (authUser.perfil === 'CANDIDATO' && authUser.candidatoId) {
 160 |     return lessonRepo.listLessonLogs({ candidatoId: authUser.candidatoId });
 161 |   }
 162 |   if (authUser.perfil === 'INSTRUTOR' && authUser.instrutorId) {
 163 |     return lessonRepo.listLessonLogs({ instrutorId: authUser.instrutorId });
 164 |   }
 165 |   return [];
 166 | }
 167 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../repositories/booking.repository` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../repositories/lesson.repository` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `./audit.service` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../utils/date` para uso neste arquivo.
- **Linha 8:** Linha em branco para separação visual entre blocos.
- **Linha 9:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: number,`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`horaInicioRealInput?: string,`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem?: string`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 15:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 16:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 17:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 18:** Linha em branco para separação visual entre blocos.
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let inicioDate = new Date();`).
- **Linha 20:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 21:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`inicioDate = parseLocalDateTime(horaInicioRealInput);`).
- **Linha 23:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 24:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 25:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 26:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const inicioSql = formatSqlDateTime(inicioDate);`).
- **Linha 28:** Linha em branco para separação visual entre blocos.
- **Linha 29:** Inicia transação SQL InnoDB garantindo atomicidade (`COMMIT` em sucesso ou `ROLLBACK` automático em erro).
- **Linha 30:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 31:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 32:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 33:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 34:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 35:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 36:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 37:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 38:** Linha em branco para separação visual entre blocos.
- **Linha 39:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 40:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 41:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 42:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 43:** Linha em branco para separação visual entre blocos.
- **Linha 44:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 45:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: authUser.id,`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: 'REGISTRO_AULA',`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: agendamentoId,`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: 'AULA_INICIADA',`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: `Instrutor registrou início da aula #${agendamentoId} em ${inicioSql}.`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem,`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn`).
- **Linha 55:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 56:** Linha em branco para separação visual entre blocos.
- **Linha 57:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 58:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 59:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 60:** Linha em branco para separação visual entre blocos.
- **Linha 61:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: number,`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input: {`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_inicio_real?: string;`).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_fim_real: string;`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`exercicios: string;`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pontos_melhoria: string;`).
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacoes?: string;`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem?: string`).
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 73:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 74:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 75:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 76:** Linha em branco para separação visual entre blocos.
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let fimDate: Date;`).
- **Linha 78:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fimDate = parseLocalDateTime(input.hora_fim_real);`).
- **Linha 80:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 81:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 82:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 83:** Linha em branco para separação visual entre blocos.
- **Linha 84:** Inicia transação SQL InnoDB garantindo atomicidade (`COMMIT` em sucesso ou `ROLLBACK` automático em erro).
- **Linha 85:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 86:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 87:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 88:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 89:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 90:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 91:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``Somente aulas em estado CONFIRMADO podem ser concluídas (estado atual: ${bookin`).
- **Linha 93:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 94:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 95:** Linha em branco para separação visual entre blocos.
- **Linha 96:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let inicioSql: string;`).
- **Linha 98:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 99:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`inicioSql = formatSqlDateTime(parseLocalDateTime(input.hora_inicio_real));`).
- **Linha 101:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 102:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 103:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else if (existingLog?.hora_inicio_real) {`).
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`inicioSql = String(existingLog.hora_inicio_real);`).
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else {`).
- **Linha 107:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`inicioSql = String(booking.data_hora);`).
- **Linha 108:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 109:** Linha em branco para separação visual entre blocos.
- **Linha 110:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const inicioDate = parseLocalDateTime(inicioSql);`).
- **Linha 111:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 112:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 113:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 114:** Linha em branco para separação visual entre blocos.
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const fimSql = formatSqlDateTime(fimDate);`).
- **Linha 116:** Linha em branco para separação visual entre blocos.
- **Linha 117:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 118:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId,`).
- **Linha 119:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`horaInicioReal: inicioSql,`).
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`horaFimReal: fimSql,`).
- **Linha 121:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`exercicios: input.exercicios,`).
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pontosMelhoria: input.pontos_melhoria,`).
- **Linha 123:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacoes: input.observacoes || null,`).
- **Linha 124:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 125:** Linha em branco para separação visual entre blocos.
- **Linha 126:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId,`).
- **Linha 128:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`]);`).
- **Linha 129:** Linha em branco para separação visual entre blocos.
- **Linha 130:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 131:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId,`).
- **Linha 132:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`usuarioId: authUser.id,`).
- **Linha 133:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusAnterior: 'CONFIRMADO',`).
- **Linha 134:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusNovo: 'CONCLUIDO',`).
- **Linha 135:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dataHoraNova: inicioSql,`).
- **Linha 136:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacao: 'Aula concluída com relatório pedagógico interno (RN07).',`).
- **Linha 137:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 138:** Linha em branco para separação visual entre blocos.
- **Linha 139:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 140:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 141:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: authUser.id,`).
- **Linha 142:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: 'AGENDAMENTO',`).
- **Linha 143:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: agendamentoId,`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: 'AULA_CONCLUIDA',`).
- **Linha 145:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: `Aula #${agendamentoId} concluída (${inicioSql} até ${fimSql}). Relató`).
- **Linha 146:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem,`).
- **Linha 147:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 148:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn`).
- **Linha 149:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 150:** Linha em branco para separação visual entre blocos.
- **Linha 151:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 152:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 153:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 154:** Linha em branco para separação visual entre blocos.
- **Linha 155:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 156:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 157:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 158:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 159:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 160:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 161:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 162:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 163:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 164:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 165:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 166:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 167:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/services/message.service.ts`

- **Caminho completo:** `backend/src/services/message.service.ts`
- **Total de linhas:** 69
- **Finalidade:** Implementa as regras de negócio, transações InnoDB, verificações de permissão/propriedade e auditoria do módulo.
- **Dependências:** `../config/constants`, `../repositories/booking.repository`, `../repositories/message.repository`, `../types`, `../utils/errors`
- **Relação com outros arquivos:** Orquestra repositórios em `backend/src/repositories/`, registra trilha em `audit.service.ts` e é chamado por `backend/src/controllers/`.
- **Regras de negócio relacionadas:** US15 e RN05 (chat restrito aos participantes de agendamentos confirmados/concluídos).
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 44 | `listBookingMessages` | Sim (`async`) | `authUser: AuthUser, agendamentoId: number` | `inferido pelo TypeScript` |

### Código numerado

```ts
   1 | import { CHAT_AUTHORIZED_STATUSES, CHAT_SEND_ALLOWED_STATUSES, StatusAgendamento } from '../config/constants';
   2 | import * as bookingRepo from '../repositories/booking.repository';
   3 | import * as messageRepo from '../repositories/message.repository';
   4 | import { AuthUser } from '../types';
   5 | import { Errors } from '../utils/errors';
   6 | 
   7 | async function validateMessageParticipant(
   8 |   authUser: AuthUser,
   9 |   agendamentoId: number,
  10 |   requireSendPermission: boolean
  11 | ) {
  12 |   const booking = await bookingRepo.findBookingById(agendamentoId);
  13 |   if (!booking) throw Errors.notFound('Agendamento não encontrado.');
  14 | 
  15 |   const isCandidate =
  16 |     authUser.perfil === 'CANDIDATO' &&
  17 |     authUser.candidatoId &&
  18 |     Number(booking.candidato_id) === authUser.candidatoId;
  19 |   const isInstructor =
  20 |     authUser.perfil === 'INSTRUTOR' &&
  21 |     authUser.instrutorId &&
  22 |     Number(booking.instrutor_id) === authUser.instrutorId;
  23 | 
  24 |   if (!isCandidate && !isInstructor) {
  25 |     throw Errors.forbidden(
  26 |       'RN05: Acesso negado. Apenas o candidato e o instrutor vinculados a esta aula podem acessar esta conversa.'
  27 |     );
  28 |   }
  29 | 
  30 |   const status = booking.status as StatusAgendamento;
  31 |   const allowedList = requireSendPermission
  32 |     ? CHAT_SEND_ALLOWED_STATUSES
  33 |     : CHAT_AUTHORIZED_STATUSES;
  34 | 
  35 |   if (!allowedList.includes(status)) {
  36 |     throw Errors.conflict(
  37 |       'O chat é habilitado apenas para agendamentos confirmados ou concluídos.'
  38 |     );
  39 |   }
  40 | 
  41 |   return booking;
  42 | }
  43 | 
  44 | export async function listBookingMessages(authUser: AuthUser, agendamentoId: number) {
  45 |   const booking = await validateMessageParticipant(authUser, agendamentoId, false);
  46 |   const mensagens = await messageRepo.listMessagesByBooking(agendamentoId);
  47 |   return {
  48 |     agendamento: {
  49 |       id: booking.id,
  50 |       status: booking.status,
  51 |       data_hora: booking.data_hora,
  52 |       candidato_nome: booking.candidato_nome,
  53 |       instrutor_nome: booking.instrutor_nome,
  54 |     },
  55 |     mensagens,
  56 |   };
  57 | }
  58 | 
  59 | export async function sendBookingMessage(
  60 |   authUser: AuthUser,
  61 |   agendamentoId: number,
  62 |   conteudo: string
  63 | ) {
  64 |   await validateMessageParticipant(authUser, agendamentoId, true);
  65 |   await messageRepo.insertMessage(agendamentoId, authUser.id, conteudo);
  66 |   const mensagens = await messageRepo.listMessagesByBooking(agendamentoId);
  67 |   return mensagens[mensagens.length - 1];
  68 | }
  69 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `../config/constants` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../repositories/booking.repository` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../repositories/message.repository` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 6:** Linha em branco para separação visual entre blocos.
- **Linha 7:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: number,`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`requireSendPermission: boolean`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 12:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 13:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const isCandidate =`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser.perfil === 'CANDIDATO' &&`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser.candidatoId &&`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Number(booking.candidato_id) === authUser.candidatoId;`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const isInstructor =`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser.perfil === 'INSTRUTOR' &&`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser.instrutorId &&`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Number(booking.instrutor_id) === authUser.instrutorId;`).
- **Linha 23:** Linha em branco para separação visual entre blocos.
- **Linha 24:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 25:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'RN05: Acesso negado. Apenas o candidato e o instrutor vinculados a esta aula po`).
- **Linha 27:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 28:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 29:** Linha em branco para separação visual entre blocos.
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const status = booking.status as StatusAgendamento;`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const allowedList = requireSendPermission`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? CHAT_SEND_ALLOWED_STATUSES`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: CHAT_AUTHORIZED_STATUSES;`).
- **Linha 34:** Linha em branco para separação visual entre blocos.
- **Linha 35:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 36:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'O chat é habilitado apenas para agendamentos confirmados ou concluídos.'`).
- **Linha 38:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 39:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 40:** Linha em branco para separação visual entre blocos.
- **Linha 41:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 42:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 43:** Linha em branco para separação visual entre blocos.
- **Linha 44:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 45:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 46:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 47:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamento: {`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: booking.id,`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status: booking.status,`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora: booking.data_hora,`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidato_nome: booking.candidato_nome,`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_nome: booking.instrutor_nome,`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`mensagens,`).
- **Linha 56:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 57:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 58:** Linha em branco para separação visual entre blocos.
- **Linha 59:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: number,`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conteudo: string`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 64:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 65:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 66:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 67:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 68:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 69:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/services/payment.provider.ts`

- **Caminho completo:** `backend/src/services/payment.provider.ts`
- **Total de linhas:** 125
- **Finalidade:** Implementa as regras de negócio, transações InnoDB, verificações de permissão/propriedade e auditoria do módulo.
- **Dependências:** `crypto`, `../config/env`, `../config/constants`, `../utils/errors`
- **Relação com outros arquivos:** Orquestra repositórios em `backend/src/repositories/`, registra trilha em `audit.service.ts` e é chamado por `backend/src/controllers/`.
- **Regras de negócio relacionadas:** RN04 (pagamento demonstrativo via MockPaymentProvider com idempotência e cálculo no servidor).
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 42 | `ensureDemoEnabled` | Não | `sem parâmetros` | `void` |
| 50 | `initiatePayment` | Não | `req: PaymentInitRequest` | `PaymentInitResponse` |
| 117 | `getPaymentProvider` | Não | `sem parâmetros` | `PaymentProvider` |

### Código numerado

```ts
   1 | import crypto from 'crypto';
   2 | import { env } from '../config/env';
   3 | import { MeioPagamento, StatusPagamento } from '../config/constants';
   4 | import { Errors } from '../utils/errors';
   5 | 
   6 | export type PaymentEventAction = 'CONFIRMAR' | 'RECUSAR' | 'CANCELAR' | 'ESTORNAR';
   7 | 
   8 | export interface PaymentInitRequest {
   9 |   agendamentoId: number;
  10 |   valorTotal: string;
  11 |   meioPagamento: MeioPagamento;
  12 | }
  13 | 
  14 | export interface PaymentInitResponse {
  15 |   provedor: string;
  16 |   transacaoExternaId: string;
  17 |   statusInicial: StatusPagamento;
  18 |   demonstrativo: boolean;
  19 | }
  20 | 
  21 | export interface PaymentEventResult {
  22 |   proximoStatus: StatusPagamento;
  23 |   confirmadoEm: Date | null;
  24 |   detalheEvento: string;
  25 | }
  26 | 
  27 | /**
  28 |  * Interface de abstração de provedor de pagamentos para evolução futura (gateway real).
  29 |  */
  30 | export interface PaymentProvider {
  31 |   readonly name: string;
  32 |   initiatePayment(req: PaymentInitRequest): PaymentInitResponse;
  33 |   processEvent(currentStatus: StatusPagamento, action: PaymentEventAction): PaymentEventResult;
  34 | }
  35 | 
  36 | /**
  37 |  * Provedor local exclusivamente demonstrativo (ativo somente quando DEMO_MODE=true).
  38 |  */
  39 | export class MockPaymentProvider implements PaymentProvider {
  40 |   public readonly name = 'MockPaymentProvider';
  41 | 
  42 |   private ensureDemoEnabled(): void {
  43 |     if (!env.DEMO_MODE) {
  44 |       throw Errors.forbidden(
  45 |         'Provedor demonstrativo desabilitado fora do ambiente acadêmico (DEMO_MODE=false).'
  46 |       );
  47 |     }
  48 |   }
  49 | 
  50 |   public initiatePayment(req: PaymentInitRequest): PaymentInitResponse {
  51 |     this.ensureDemoEnabled();
  52 |     const randomPart = crypto.randomBytes(4).toString('hex').toUpperCase();
  53 |     return {
  54 |       provedor: this.name,
  55 |       transacaoExternaId: `MOCK-${req.agendamentoId}-${Date.now()}-${randomPart}`,
  56 |       statusInicial: 'AGUARDANDO_CONFIRMACAO',
  57 |       demonstrativo: true,
  58 |     };
  59 |   }
  60 | 
  61 |   public processEvent(
  62 |     currentStatus: StatusPagamento,
  63 |     action: PaymentEventAction
  64 |   ): PaymentEventResult {
  65 |     this.ensureDemoEnabled();
  66 | 
  67 |     if (action === 'CONFIRMAR') {
  68 |       if (currentStatus !== 'AGUARDANDO_CONFIRMACAO') {
  69 |         throw Errors.conflict(
  70 |           `RN04: Não é possível confirmar pagamento em estado ${currentStatus}.`
  71 |         );
  72 |       }
  73 |       return {
  74 |         proximoStatus: 'CONFIRMADO',
  75 |         confirmadoEm: new Date(),
  76 |         detalheEvento: 'Evento simulado CONFIRMAR processado pelo MockPaymentProvider.',
  77 |       };
  78 |     }
  79 | 
  80 |     if (action === 'RECUSAR') {
  81 |       if (currentStatus !== 'AGUARDANDO_CONFIRMACAO') {
  82 |         throw Errors.conflict(`Não é possível recusar pagamento em estado ${currentStatus}.`);
  83 |       }
  84 |       return {
  85 |         proximoStatus: 'RECUSADO',
  86 |         confirmadoEm: null,
  87 |         detalheEvento: 'Evento simulado RECUSAR processado pelo MockPaymentProvider.',
  88 |       };
  89 |     }
  90 | 
  91 |     if (action === 'CANCELAR') {
  92 |       if (currentStatus !== 'AGUARDANDO_CONFIRMACAO') {
  93 |         throw Errors.conflict(`Não é possível cancelar pagamento em estado ${currentStatus}.`);
  94 |       }
  95 |       return {
  96 |         proximoStatus: 'CANCELADO',
  97 |         confirmadoEm: null,
  98 |         detalheEvento: 'Evento simulado CANCELAR processado pelo MockPaymentProvider.',
  99 |       };
 100 |     }
 101 | 
 102 |     if (action === 'ESTORNAR') {
 103 |       if (currentStatus !== 'CONFIRMADO') {
 104 |         throw Errors.conflict('Apenas pagamentos confirmados podem ser estornados.');
 105 |       }
 106 |       return {
 107 |         proximoStatus: 'ESTORNADO',
 108 |         confirmadoEm: null,
 109 |         detalheEvento: 'Evento simulado ESTORNAR processado pelo MockPaymentProvider.',
 110 |       };
 111 |     }
 112 | 
 113 |     throw Errors.badRequest('Evento de pagamento não suportado.');
 114 |   }
 115 | }
 116 | 
 117 | export function getPaymentProvider(): PaymentProvider {
 118 |   if (env.DEMO_MODE) {
 119 |     return new MockPaymentProvider();
 120 |   }
 121 |   throw Errors.forbidden(
 122 |     'Nenhum provedor de pagamento real está configurado neste ambiente.'
 123 |   );
 124 | }
 125 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `crypto` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/env` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../config/constants` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 7:** Linha em branco para separação visual entre blocos.
- **Linha 8:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: number;`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`valorTotal: string;`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meioPagamento: MeioPagamento;`).
- **Linha 12:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 13:** Linha em branco para separação visual entre blocos.
- **Linha 14:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`provedor: string;`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`transacaoExternaId: string;`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusInicial: StatusPagamento;`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`demonstrativo: boolean;`).
- **Linha 19:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 20:** Linha em branco para separação visual entre blocos.
- **Linha 21:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`proximoStatus: StatusPagamento;`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`confirmadoEm: Date | null;`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalheEvento: string;`).
- **Linha 25:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 26:** Linha em branco para separação visual entre blocos.
- **Linha 27:** Comentário explicativo de código / documentação interna.
- **Linha 28:** Comentário explicativo de código / documentação interna.
- **Linha 29:** Comentário explicativo de código / documentação interna.
- **Linha 30:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`readonly name: string;`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`initiatePayment(req: PaymentInitRequest): PaymentInitResponse;`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`processEvent(currentStatus: StatusPagamento, action: PaymentEventAction): Paymen`).
- **Linha 34:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 35:** Linha em branco para separação visual entre blocos.
- **Linha 36:** Comentário explicativo de código / documentação interna.
- **Linha 37:** Comentário explicativo de código / documentação interna.
- **Linha 38:** Comentário explicativo de código / documentação interna.
- **Linha 39:** Declara classe TypeScript encapsulando estado e comportamento especializado.
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`public readonly name = 'MockPaymentProvider';`).
- **Linha 41:** Linha em branco para separação visual entre blocos.
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`private ensureDemoEnabled(): void {`).
- **Linha 43:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 44:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Provedor demonstrativo desabilitado fora do ambiente acadêmico (DEMO_MODE=false`).
- **Linha 46:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 47:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 48:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 49:** Linha em branco para separação visual entre blocos.
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`public initiatePayment(req: PaymentInitRequest): PaymentInitResponse {`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`this.ensureDemoEnabled();`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const randomPart = crypto.randomBytes(4).toString('hex').toUpperCase();`).
- **Linha 53:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`provedor: this.name,`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`transacaoExternaId: `MOCK-${req.agendamentoId}-${Date.now()}-${randomPart}`,`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusInicial: 'AGUARDANDO_CONFIRMACAO',`).
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`demonstrativo: true,`).
- **Linha 58:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 59:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 60:** Linha em branco para separação visual entre blocos.
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`public processEvent(`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`currentStatus: StatusPagamento,`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`action: PaymentEventAction`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): PaymentEventResult {`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`this.ensureDemoEnabled();`).
- **Linha 66:** Linha em branco para separação visual entre blocos.
- **Linha 67:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 68:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 69:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``RN04: Não é possível confirmar pagamento em estado ${currentStatus}.``).
- **Linha 71:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 72:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 73:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`proximoStatus: 'CONFIRMADO',`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`confirmadoEm: new Date(),`).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalheEvento: 'Evento simulado CONFIRMAR processado pelo MockPaymentProvider.',`).
- **Linha 77:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 78:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 79:** Linha em branco para separação visual entre blocos.
- **Linha 80:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 81:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 82:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 83:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 84:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`proximoStatus: 'RECUSADO',`).
- **Linha 86:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`confirmadoEm: null,`).
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalheEvento: 'Evento simulado RECUSAR processado pelo MockPaymentProvider.',`).
- **Linha 88:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 89:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 90:** Linha em branco para separação visual entre blocos.
- **Linha 91:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 92:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 93:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 94:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 95:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`proximoStatus: 'CANCELADO',`).
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`confirmadoEm: null,`).
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalheEvento: 'Evento simulado CANCELAR processado pelo MockPaymentProvider.',`).
- **Linha 99:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 100:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 101:** Linha em branco para separação visual entre blocos.
- **Linha 102:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 103:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 104:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 105:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 106:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 107:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`proximoStatus: 'ESTORNADO',`).
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`confirmadoEm: null,`).
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalheEvento: 'Evento simulado ESTORNAR processado pelo MockPaymentProvider.',`).
- **Linha 110:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 111:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 112:** Linha em branco para separação visual entre blocos.
- **Linha 113:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 114:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 115:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 116:** Linha em branco para separação visual entre blocos.
- **Linha 117:** Declara função ou componente funcional React reutilizável.
- **Linha 118:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 119:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 120:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 121:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Nenhum provedor de pagamento real está configurado neste ambiente.'`).
- **Linha 123:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 124:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 125:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/services/payment.service.ts`

- **Caminho completo:** `backend/src/services/payment.service.ts`
- **Total de linhas:** 205
- **Finalidade:** Implementa as regras de negócio, transações InnoDB, verificações de permissão/propriedade e auditoria do módulo.
- **Dependências:** `../config/database`, `../config/env`, `../config/constants`, `../repositories/booking.repository`, `../repositories/payment.repository`, `./booking.service`, `./payment.provider`, `./audit.service`, `../types`, `../utils/errors`, `../utils/money`, `../utils/date`
- **Relação com outros arquivos:** Orquestra repositórios em `backend/src/repositories/`, registra trilha em `audit.service.ts` e é chamado por `backend/src/controllers/`.
- **Regras de negócio relacionadas:** RN04 (pagamento demonstrativo via MockPaymentProvider com idempotência e cálculo no servidor).
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 174 | `listMyPayments` | Sim (`async`) | `authUser: AuthUser, status?: string` | `inferido pelo TypeScript` |

### Código numerado

```ts
   1 | import { withTransaction } from '../config/database';
   2 | import { env } from '../config/env';
   3 | import { MeioPagamento, StatusPagamento } from '../config/constants';
   4 | import * as bookingRepo from '../repositories/booking.repository';
   5 | import * as paymentRepo from '../repositories/payment.repository';
   6 | import { assertBookingAccessRN05 } from './booking.service';
   7 | import { getPaymentProvider, PaymentEventAction } from './payment.provider';
   8 | import { logAudit } from './audit.service';
   9 | import { AuthUser } from '../types';
  10 | import { Errors } from '../utils/errors';
  11 | import { calculateFeeBreakdown } from '../utils/money';
  12 | import { formatSqlDateTime } from '../utils/date';
  13 | 
  14 | export async function createPaymentForBooking(
  15 |   authUser: AuthUser,
  16 |   agendamentoId: number,
  17 |   meioPagamento: MeioPagamento,
  18 |   ipOrigem?: string
  19 | ) {
  20 |   if (authUser.perfil !== 'CANDIDATO' && authUser.perfil !== 'ADMIN') {
  21 |     throw Errors.forbidden('Apenas o candidato titular pode iniciar o pagamento da aula.');
  22 |   }
  23 | 
  24 |   const provider = getPaymentProvider();
  25 | 
  26 |   const paymentId = await withTransaction(async (conn) => {
  27 |     const booking = await bookingRepo.findBookingById(agendamentoId, conn);
  28 |     if (!booking) throw Errors.notFound('Agendamento não encontrado.');
  29 |     assertBookingAccessRN05(authUser, booking);
  30 | 
  31 |     if (['RECUSADO', 'CANCELADO'].includes(String(booking.status))) {
  32 |       throw Errors.conflict('Não é possível iniciar pagamento para aula cancelada ou recusada.');
  33 |     }
  34 | 
  35 |     const existing = await paymentRepo.findPaymentByBookingId(agendamentoId, conn);
  36 |     if (existing) {
  37 |       if (['CONFIRMADO', 'AGUARDANDO_CONFIRMACAO'].includes(String(existing.status))) {
  38 |         throw Errors.conflict('Este agendamento já possui um pagamento registrado.');
  39 |       }
  40 |       // Se anterior foi RECUSADO ou CANCELADO, permite nova tentativa demonstrativa atualizando a transação
  41 |       const init = provider.initiatePayment({
  42 |         agendamentoId,
  43 |         valorTotal: String(booking.preco_contratado),
  44 |         meioPagamento,
  45 |       });
  46 |       const breakdown = calculateFeeBreakdown(booking.preco_contratado, env.PLATFORM_FEE_PERCENT);
  47 | 
  48 |       await conn.execute(
  49 |         `UPDATE pagamentos
  50 |             SET valor_total = ?, taxa_plataforma = ?, valor_liquido = ?, percentual_taxa = ?,
  51 |                 meio_pagamento = ?, status = 'AGUARDANDO_CONFIRMACAO', provedor = ?,
  52 |                 transacao_externa_id = ?, evento_idempotencia = NULL, confirmado_em = NULL
  53 |           WHERE id = ?`,
  54 |         [
  55 |           breakdown.valorTotal,
  56 |           breakdown.taxaPlataforma,
  57 |           breakdown.valorLiquido,
  58 |           breakdown.percentualTaxa,
  59 |           meioPagamento,
  60 |           init.provedor,
  61 |           init.transacaoExternaId,
  62 |           existing.id,
  63 |         ]
  64 |       );
  65 | 
  66 |       await logAudit(
  67 |         {
  68 |           responsavelId: authUser.id,
  69 |           entidade: 'PAGAMENTO',
  70 |           entidadeId: existing.id,
  71 |           acao: 'PAGAMENTO_DEMO_REINICIADO',
  72 |           detalhes: `Nova tentativa demonstrativa (${meioPagamento}) — transação ${init.transacaoExternaId}.`,
  73 |           ipOrigem,
  74 |         },
  75 |         conn
  76 |       );
  77 |       return Number(existing.id);
  78 |     }
  79 | 
  80 |     // Cálculo inteiramente no servidor com base no preco_contratado
  81 |     const breakdown = calculateFeeBreakdown(booking.preco_contratado, env.PLATFORM_FEE_PERCENT);
  82 |     const init = provider.initiatePayment({
  83 |       agendamentoId,
  84 |       valorTotal: breakdown.valorTotal,
  85 |       meioPagamento,
  86 |     });
  87 | 
  88 |     const newId = await paymentRepo.insertPayment(conn, {
  89 |       agendamentoId,
  90 |       valorTotal: breakdown.valorTotal,
  91 |       taxaPlataforma: breakdown.taxaPlataforma,
  92 |       valorLiquido: breakdown.valorLiquido,
  93 |       percentualTaxa: breakdown.percentualTaxa,
  94 |       meioPagamento,
  95 |       provedor: init.provedor,
  96 |       transacaoExternaId: init.transacaoExternaId,
  97 |     });
  98 | 
  99 |     await logAudit(
 100 |       {
 101 |         responsavelId: authUser.id,
 102 |         entidade: 'PAGAMENTO',
 103 |         entidadeId: newId,
 104 |         acao: 'PAGAMENTO_DEMO_CRIADO',
 105 |         detalhes: `Pagamento demonstrativo #${newId} (${meioPagamento}) de R$ ${breakdown.valorTotal} aguardando evento do provedor.`,
 106 |         ipOrigem,
 107 |       },
 108 |       conn
 109 |     );
 110 | 
 111 |     return newId;
 112 |   });
 113 | 
 114 |   return paymentRepo.findPaymentById(paymentId);
 115 | }
 116 | 
 117 | export async function simulatePaymentEvent(
 118 |   authUser: AuthUser,
 119 |   paymentId: number,
 120 |   evento: PaymentEventAction,
 121 |   eventoIdempotencia?: string,
 122 |   ipOrigem?: string
 123 | ) {
 124 |   const provider = getPaymentProvider();
 125 | 
 126 |   const updated = await withTransaction(async (conn) => {
 127 |     const payment = await paymentRepo.findPaymentById(paymentId, conn);
 128 |     if (!payment) throw Errors.notFound('Pagamento não encontrado.');
 129 | 
 130 |     const booking = await bookingRepo.findBookingById(Number(payment.agendamento_id), conn);
 131 |     if (!booking) throw Errors.notFound('Agendamento vinculado não encontrado.');
 132 |     assertBookingAccessRN05(authUser, booking);
 133 | 
 134 |     // Tratamento idempotente
 135 |     if (eventoIdempotencia && payment.evento_idempotencia === eventoIdempotencia) {
 136 |       return { idempotentReplay: true, payment };
 137 |     }
 138 | 
 139 |     const result = provider.processEvent(payment.status as StatusPagamento, evento);
 140 | 
 141 |     await conn.execute(
 142 |       `UPDATE pagamentos
 143 |           SET status = ?,
 144 |               confirmado_em = ?,
 145 |               evento_idempotencia = ?
 146 |         WHERE id = ?`,
 147 |       [
 148 |         result.proximoStatus,
 149 |         result.confirmadoEm ? formatSqlDateTime(result.confirmadoEm) : payment.confirmado_em,
 150 |         eventoIdempotencia ?? `${evento}-${Date.now()}`,
 151 |         paymentId,
 152 |       ]
 153 |     );
 154 | 
 155 |     await logAudit(
 156 |       {
 157 |         responsavelId: authUser.id,
 158 |         entidade: 'PAGAMENTO',
 159 |         entidadeId: paymentId,
 160 |         acao: `PAGAMENTO_DEMO_${result.proximoStatus}`,
 161 |         detalhes: `${result.detalheEvento} (Transação ${payment.transacao_externa_id}).`,
 162 |         ipOrigem,
 163 |       },
 164 |       conn
 165 |     );
 166 | 
 167 |     const fresh = await paymentRepo.findPaymentById(paymentId, conn);
 168 |     return { idempotentReplay: false, payment: fresh };
 169 |   });
 170 | 
 171 |   return updated;
 172 | }
 173 | 
 174 | export async function listMyPayments(authUser: AuthUser, status?: string) {
 175 |   if (authUser.perfil === 'ADMIN') {
 176 |     const items = await paymentRepo.listPayments({ status });
 177 |     return { items, resumo: null, demo_mode: env.DEMO_MODE, percentual_taxa: env.PLATFORM_FEE_PERCENT };
 178 |   }
 179 |   if (authUser.perfil === 'CANDIDATO' && authUser.candidatoId) {
 180 |     const items = await paymentRepo.listPayments({ candidatoId: authUser.candidatoId, status });
 181 |     return { items, resumo: null, demo_mode: env.DEMO_MODE, percentual_taxa: env.PLATFORM_FEE_PERCENT };
 182 |   }
 183 |   if (authUser.perfil === 'INSTRUTOR' && authUser.instrutorId) {
 184 |     const [items, resumo] = await Promise.all([
 185 |       paymentRepo.listPayments({ instrutorId: authUser.instrutorId, status }),
 186 |       paymentRepo.getInstructorFinancialSummary(authUser.instrutorId),
 187 |     ]);
 188 |     return {
 189 |       items,
 190 |       resumo: {
 191 |         receita_bruta: Number(resumo.receita_bruta),
 192 |         total_taxas: Number(resumo.total_taxas),
 193 |         valor_liquido: Number(resumo.valor_liquido),
 194 |         total_pendente: Number(resumo.total_pendente),
 195 |         qtd_confirmados: Number(resumo.qtd_confirmados),
 196 |         qtd_pendentes: Number(resumo.qtd_pendentes),
 197 |         qtd_recusados: Number(resumo.qtd_recusados),
 198 |       },
 199 |       demo_mode: env.DEMO_MODE,
 200 |       percentual_taxa: env.PLATFORM_FEE_PERCENT,
 201 |     };
 202 |   }
 203 |   return { items: [], resumo: null, demo_mode: env.DEMO_MODE, percentual_taxa: env.PLATFORM_FEE_PERCENT };
 204 | }
 205 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/env` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../config/constants` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../repositories/booking.repository` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../repositories/payment.repository` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `./booking.service` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `./payment.provider` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `./audit.service` para uso neste arquivo.
- **Linha 9:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 10:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 11:** Importa módulos, tipos ou utilitários de `../utils/money` para uso neste arquivo.
- **Linha 12:** Importa módulos, tipos ou utilitários de `../utils/date` para uso neste arquivo.
- **Linha 13:** Linha em branco para separação visual entre blocos.
- **Linha 14:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: number,`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meioPagamento: MeioPagamento,`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem?: string`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 20:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 21:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 22:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 23:** Linha em branco para separação visual entre blocos.
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const provider = getPaymentProvider();`).
- **Linha 25:** Linha em branco para separação visual entre blocos.
- **Linha 26:** Inicia transação SQL InnoDB garantindo atomicidade (`COMMIT` em sucesso ou `ROLLBACK` automático em erro).
- **Linha 27:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 28:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assertBookingAccessRN05(authUser, booking);`).
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 32:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 33:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 34:** Linha em branco para separação visual entre blocos.
- **Linha 35:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 36:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 37:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 38:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 39:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 40:** Comentário explicativo de código / documentação interna.
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const init = provider.initiatePayment({`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId,`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`valorTotal: String(booking.preco_contratado),`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meioPagamento,`).
- **Linha 45:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const breakdown = calculateFeeBreakdown(booking.preco_contratado, env.PLATFORM_F`).
- **Linha 47:** Linha em branco para separação visual entre blocos.
- **Linha 48:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``UPDATE pagamentos`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SET valor_total = ?, taxa_plataforma = ?, valor_liquido = ?, percentual_taxa = ?`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meio_pagamento = ?, status = 'AGUARDANDO_CONFIRMACAO', provedor = ?,`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`transacao_externa_id = ?, evento_idempotencia = NULL, confirmado_em = NULL`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE id = ?`,`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`breakdown.valorTotal,`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`breakdown.taxaPlataforma,`).
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`breakdown.valorLiquido,`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`breakdown.percentualTaxa,`).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meioPagamento,`).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`init.provedor,`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`init.transacaoExternaId,`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`existing.id,`).
- **Linha 63:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 64:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 65:** Linha em branco para separação visual entre blocos.
- **Linha 66:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: authUser.id,`).
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: 'PAGAMENTO',`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: existing.id,`).
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: 'PAGAMENTO_DEMO_REINICIADO',`).
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: `Nova tentativa demonstrativa (${meioPagamento}) — transação ${init.tr`).
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem,`).
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn`).
- **Linha 76:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 77:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 78:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 79:** Linha em branco para separação visual entre blocos.
- **Linha 80:** Comentário explicativo de código / documentação interna.
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const breakdown = calculateFeeBreakdown(booking.preco_contratado, env.PLATFORM_F`).
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const init = provider.initiatePayment({`).
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId,`).
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`valorTotal: breakdown.valorTotal,`).
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meioPagamento,`).
- **Linha 86:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 87:** Linha em branco para separação visual entre blocos.
- **Linha 88:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId,`).
- **Linha 90:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`valorTotal: breakdown.valorTotal,`).
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`taxaPlataforma: breakdown.taxaPlataforma,`).
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`valorLiquido: breakdown.valorLiquido,`).
- **Linha 93:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`percentualTaxa: breakdown.percentualTaxa,`).
- **Linha 94:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meioPagamento,`).
- **Linha 95:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`provedor: init.provedor,`).
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`transacaoExternaId: init.transacaoExternaId,`).
- **Linha 97:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 98:** Linha em branco para separação visual entre blocos.
- **Linha 99:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: authUser.id,`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: 'PAGAMENTO',`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: newId,`).
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: 'PAGAMENTO_DEMO_CRIADO',`).
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: `Pagamento demonstrativo #${newId} (${meioPagamento}) de R$ ${breakdow`).
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem,`).
- **Linha 107:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn`).
- **Linha 109:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 110:** Linha em branco para separação visual entre blocos.
- **Linha 111:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 112:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 113:** Linha em branco para separação visual entre blocos.
- **Linha 114:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 115:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 116:** Linha em branco para separação visual entre blocos.
- **Linha 117:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 118:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 119:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`paymentId: number,`).
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`evento: PaymentEventAction,`).
- **Linha 121:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`eventoIdempotencia?: string,`).
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem?: string`).
- **Linha 123:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 124:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const provider = getPaymentProvider();`).
- **Linha 125:** Linha em branco para separação visual entre blocos.
- **Linha 126:** Inicia transação SQL InnoDB garantindo atomicidade (`COMMIT` em sucesso ou `ROLLBACK` automático em erro).
- **Linha 127:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 128:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 129:** Linha em branco para separação visual entre blocos.
- **Linha 130:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 131:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 132:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assertBookingAccessRN05(authUser, booking);`).
- **Linha 133:** Linha em branco para separação visual entre blocos.
- **Linha 134:** Comentário explicativo de código / documentação interna.
- **Linha 135:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 136:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 137:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 138:** Linha em branco para separação visual entre blocos.
- **Linha 139:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const result = provider.processEvent(payment.status as StatusPagamento, evento);`).
- **Linha 140:** Linha em branco para separação visual entre blocos.
- **Linha 141:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 142:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``UPDATE pagamentos`).
- **Linha 143:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SET status = ?,`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`confirmado_em = ?,`).
- **Linha 145:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`evento_idempotencia = ?`).
- **Linha 146:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE id = ?`,`).
- **Linha 147:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 148:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`result.proximoStatus,`).
- **Linha 149:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`result.confirmadoEm ? formatSqlDateTime(result.confirmadoEm) : payment.confirmad`).
- **Linha 150:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`eventoIdempotencia ?? `${evento}-${Date.now()}`,`).
- **Linha 151:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`paymentId,`).
- **Linha 152:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 153:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 154:** Linha em branco para separação visual entre blocos.
- **Linha 155:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 156:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 157:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: authUser.id,`).
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: 'PAGAMENTO',`).
- **Linha 159:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: paymentId,`).
- **Linha 160:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: `PAGAMENTO_DEMO_${result.proximoStatus}`,`).
- **Linha 161:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: `${result.detalheEvento} (Transação ${payment.transacao_externa_id}).``).
- **Linha 162:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem,`).
- **Linha 163:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 164:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn`).
- **Linha 165:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 166:** Linha em branco para separação visual entre blocos.
- **Linha 167:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 168:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 169:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 170:** Linha em branco para separação visual entre blocos.
- **Linha 171:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 172:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 173:** Linha em branco para separação visual entre blocos.
- **Linha 174:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 175:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 176:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 177:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 178:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 179:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 180:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 181:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 182:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 183:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 184:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 185:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`paymentRepo.listPayments({ instrutorId: authUser.instrutorId, status }),`).
- **Linha 186:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`paymentRepo.getInstructorFinancialSummary(authUser.instrutorId),`).
- **Linha 187:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`]);`).
- **Linha 188:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 189:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`items,`).
- **Linha 190:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`resumo: {`).
- **Linha 191:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`receita_bruta: Number(resumo.receita_bruta),`).
- **Linha 192:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`total_taxas: Number(resumo.total_taxas),`).
- **Linha 193:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`valor_liquido: Number(resumo.valor_liquido),`).
- **Linha 194:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`total_pendente: Number(resumo.total_pendente),`).
- **Linha 195:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`qtd_confirmados: Number(resumo.qtd_confirmados),`).
- **Linha 196:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`qtd_pendentes: Number(resumo.qtd_pendentes),`).
- **Linha 197:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`qtd_recusados: Number(resumo.qtd_recusados),`).
- **Linha 198:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 199:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`demo_mode: env.DEMO_MODE,`).
- **Linha 200:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`percentual_taxa: env.PLATFORM_FEE_PERCENT,`).
- **Linha 201:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 202:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 203:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 204:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 205:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/services/review.service.ts`

- **Caminho completo:** `backend/src/services/review.service.ts`
- **Total de linhas:** 69
- **Finalidade:** Implementa as regras de negócio, transações InnoDB, verificações de permissão/propriedade e auditoria do módulo.
- **Dependências:** `../config/database`, `../repositories/booking.repository`, `../repositories/review.repository`, `./audit.service`, `../types`, `../utils/errors`
- **Relação com outros arquivos:** Orquestra repositórios em `backend/src/repositories/`, registra trilha em `audit.service.ts` e é chamado por `backend/src/controllers/`.
- **Regras de negócio relacionadas:** RN06 (avaliação apenas após aula concluída, 1 por agendamento, recálculo de média).
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 61 | `listInstructorReviews` | Sim (`async`) | `instrutorId: number` | `inferido pelo TypeScript` |
| 65 | `listMyCandidateReviews` | Sim (`async`) | `authUser: AuthUser` | `inferido pelo TypeScript` |

### Código numerado

```ts
   1 | import { withTransaction } from '../config/database';
   2 | import * as bookingRepo from '../repositories/booking.repository';
   3 | import * as reviewRepo from '../repositories/review.repository';
   4 | import { logAudit } from './audit.service';
   5 | import { AuthUser } from '../types';
   6 | import { Errors } from '../utils/errors';
   7 | 
   8 | export async function createReviewForBooking(
   9 |   authUser: AuthUser,
  10 |   agendamentoId: number,
  11 |   input: { nota: number; comentario: string },
  12 |   ipOrigem?: string
  13 | ) {
  14 |   if (authUser.perfil !== 'CANDIDATO' || !authUser.candidatoId) {
  15 |     throw Errors.forbidden('Apenas candidatos podem enviar avaliações de instrutores.');
  16 |   }
  17 | 
  18 |   return withTransaction(async (conn) => {
  19 |     const booking = await bookingRepo.findBookingById(agendamentoId, conn);
  20 |     if (!booking) throw Errors.notFound('Agendamento não encontrado.');
  21 |     if (Number(booking.candidato_id) !== authUser.candidatoId) {
  22 |       throw Errors.forbidden('RN05: Você só pode avaliar suas próprias aulas.');
  23 |     }
  24 |     if (booking.status !== 'CONCLUIDO') {
  25 |       throw Errors.conflict(
  26 |         'RN06: Só é permitido avaliar uma aula após a conclusão registrada pelo instrutor.'
  27 |       );
  28 |     }
  29 | 
  30 |     const existing = await reviewRepo.findReviewByBookingId(agendamentoId, conn);
  31 |     if (existing) {
  32 |       throw Errors.conflict('Este agendamento já recebeu uma avaliação.');
  33 |     }
  34 | 
  35 |     const reviewId = await reviewRepo.insertReview(conn, {
  36 |       agendamentoId,
  37 |       candidatoId: authUser.candidatoId!,
  38 |       instrutorId: Number(booking.instrutor_id),
  39 |       nota: input.nota,
  40 |       comentario: input.comentario,
  41 |     });
  42 | 
  43 |     await reviewRepo.recalculateInstructorRating(conn, Number(booking.instrutor_id));
  44 | 
  45 |     await logAudit(
  46 |       {
  47 |         responsavelId: authUser.id,
  48 |         entidade: 'AVALIACAO',
  49 |         entidadeId: reviewId,
  50 |         acao: 'AVALIACAO_REGISTRADA',
  51 |         detalhes: `Nota ${input.nota}/5 atribuída ao instrutor #${booking.instrutor_id} na aula #${agendamentoId}.`,
  52 |         ipOrigem,
  53 |       },
  54 |       conn
  55 |     );
  56 | 
  57 |     return reviewRepo.findReviewByBookingId(agendamentoId, conn);
  58 |   });
  59 | }
  60 | 
  61 | export async function listInstructorReviews(instrutorId: number) {
  62 |   return reviewRepo.listReviewsByInstructor(instrutorId);
  63 | }
  64 | 
  65 | export async function listMyCandidateReviews(authUser: AuthUser) {
  66 |   if (!authUser.candidatoId) return [];
  67 |   return reviewRepo.listReviewsByCandidate(authUser.candidatoId);
  68 | }
  69 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../repositories/booking.repository` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../repositories/review.repository` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `./audit.service` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 7:** Linha em branco para separação visual entre blocos.
- **Linha 8:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: number,`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input: { nota: number; comentario: string },`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem?: string`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 14:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 15:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 16:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 17:** Linha em branco para separação visual entre blocos.
- **Linha 18:** Inicia transação SQL InnoDB garantindo atomicidade (`COMMIT` em sucesso ou `ROLLBACK` automático em erro).
- **Linha 19:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 20:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 21:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 22:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 23:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 24:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 25:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'RN06: Só é permitido avaliar uma aula após a conclusão registrada pelo instruto`).
- **Linha 27:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 28:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 29:** Linha em branco para separação visual entre blocos.
- **Linha 30:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 31:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 32:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 33:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 34:** Linha em branco para separação visual entre blocos.
- **Linha 35:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId,`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidatoId: authUser.candidatoId!,`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: Number(booking.instrutor_id),`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nota: input.nota,`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`comentario: input.comentario,`).
- **Linha 41:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 42:** Linha em branco para separação visual entre blocos.
- **Linha 43:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 44:** Linha em branco para separação visual entre blocos.
- **Linha 45:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: authUser.id,`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: 'AVALIACAO',`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: reviewId,`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: 'AVALIACAO_REGISTRADA',`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes: `Nota ${input.nota}/5 atribuída ao instrutor #${booking.instrutor_id} `).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem,`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn`).
- **Linha 55:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 56:** Linha em branco para separação visual entre blocos.
- **Linha 57:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 58:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 59:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 60:** Linha em branco para separação visual entre blocos.
- **Linha 61:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 62:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 63:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 64:** Linha em branco para separação visual entre blocos.
- **Linha 65:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 66:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 67:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 68:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 69:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/services/user.service.ts`

- **Caminho completo:** `backend/src/services/user.service.ts`
- **Total de linhas:** 38
- **Finalidade:** Implementa as regras de negócio, transações InnoDB, verificações de permissão/propriedade e auditoria do módulo.
- **Dependências:** `../types`, `../repositories/user.repository`, `../utils/errors`
- **Relação com outros arquivos:** Orquestra repositórios em `backend/src/repositories/`, registra trilha em `audit.service.ts` e é chamado por `backend/src/controllers/`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 5 | `getMyProfile` | Sim (`async`) | `userId: number` | `inferido pelo TypeScript` |

### Código numerado

```ts
   1 | import { AuthUser } from '../types';
   2 | import * as userRepo from '../repositories/user.repository';
   3 | import { Errors } from '../utils/errors';
   4 | 
   5 | export async function getMyProfile(userId: number) {
   6 |   const profile = await userRepo.findFullProfileByUserId(userId);
   7 |   if (!profile) throw Errors.notFound('Perfil não encontrado.');
   8 |   return profile;
   9 | }
  10 | 
  11 | export async function updateMyProfile(
  12 |   authUser: AuthUser,
  13 |   data: {
  14 |     nome?: string;
  15 |     telefone?: string;
  16 |     municipio?: string;
  17 |     uf?: string;
  18 |     objetivo?: string;
  19 |     categoria?: string;
  20 |   }
  21 | ) {
  22 |   await userRepo.updateUserBasic(authUser.id, {
  23 |     nome: data.nome,
  24 |     telefone: data.telefone,
  25 |     municipio: data.municipio,
  26 |     uf: data.uf,
  27 |   });
  28 | 
  29 |   if (authUser.perfil === 'CANDIDATO' && (data.objetivo || data.categoria)) {
  30 |     await userRepo.updateCandidateFields(authUser.id, {
  31 |       objetivo: data.objetivo,
  32 |       categoria: data.categoria,
  33 |     });
  34 |   }
  35 | 
  36 |   return getMyProfile(authUser.id);
  37 | }
  38 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../repositories/user.repository` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 4:** Linha em branco para separação visual entre blocos.
- **Linha 5:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 6:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 7:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 8:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 9:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data: {`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome?: string;`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone?: string;`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio?: string;`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf?: string;`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`objetivo?: string;`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`categoria?: string;`).
- **Linha 20:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 22:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: data.nome,`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: data.telefone,`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: data.municipio,`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: data.uf,`).
- **Linha 27:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 28:** Linha em branco para separação visual entre blocos.
- **Linha 29:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 30:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`objetivo: data.objetivo,`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`categoria: data.categoria,`).
- **Linha 33:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 34:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 35:** Linha em branco para separação visual entre blocos.
- **Linha 36:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 37:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 38:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/services/vehicle.service.ts`

- **Caminho completo:** `backend/src/services/vehicle.service.ts`
- **Total de linhas:** 72
- **Finalidade:** Implementa as regras de negócio, transações InnoDB, verificações de permissão/propriedade e auditoria do módulo.
- **Dependências:** `../repositories/vehicle.repository`, `../types`, `../utils/errors`
- **Relação com outros arquivos:** Orquestra repositórios em `backend/src/repositories/`, registra trilha em `audit.service.ts` e é chamado por `backend/src/controllers/`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Invocado pelos controllers Express ao processar requisições REST sob `/api`.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 5 | `listMyVehicles` | Sim (`async`) | `authUser: AuthUser` | `inferido pelo TypeScript` |
| 53 | `deleteMyVehicle` | Sim (`async`) | `authUser: AuthUser, vehicleId: number` | `inferido pelo TypeScript` |

### Código numerado

```ts
   1 | import * as vehicleRepo from '../repositories/vehicle.repository';
   2 | import { AuthUser } from '../types';
   3 | import { Errors } from '../utils/errors';
   4 | 
   5 | export async function listMyVehicles(authUser: AuthUser) {
   6 |   if (!authUser.instrutorId) {
   7 |     throw Errors.forbidden('Apenas instrutores podem gerenciar veículos.');
   8 |   }
   9 |   return vehicleRepo.listVehiclesByInstructor(authUser.instrutorId);
  10 | }
  11 | 
  12 | export async function createMyVehicle(
  13 |   authUser: AuthUser,
  14 |   data: { modelo: string; ano: number; placa: string; cambio: string; documento_info?: string }
  15 | ) {
  16 |   if (!authUser.instrutorId) {
  17 |     throw Errors.forbidden('Apenas instrutores podem cadastrar veículos.');
  18 |   }
  19 |   const normalizedPlate = data.placa.replace('-', '').toUpperCase();
  20 |   const id = await vehicleRepo.createVehicle(authUser.instrutorId, {
  21 |     ...data,
  22 |     placa: normalizedPlate,
  23 |   });
  24 |   return vehicleRepo.findVehicleById(id);
  25 | }
  26 | 
  27 | export async function updateMyVehicle(
  28 |   authUser: AuthUser,
  29 |   vehicleId: number,
  30 |   data: Record<string, unknown>
  31 | ) {
  32 |   if (!authUser.instrutorId) {
  33 |     throw Errors.forbidden('Apenas instrutores podem editar veículos.');
  34 |   }
  35 |   const existing = await vehicleRepo.findVehicleById(vehicleId);
  36 |   if (!existing) throw Errors.notFound('Veículo não encontrado.');
  37 |   if (Number(existing.instrutor_id) !== authUser.instrutorId) {
  38 |     throw Errors.forbidden('Você não tem permissão para alterar este veículo.');
  39 |   }
  40 | 
  41 |   const fields: Record<string, unknown> = { ...data };
  42 |   if (typeof fields.placa === 'string') {
  43 |     fields.placa = fields.placa.replace('-', '').toUpperCase();
  44 |   }
  45 |   if (typeof fields.ativo === 'boolean') {
  46 |     fields.ativo = fields.ativo ? 1 : 0;
  47 |   }
  48 | 
  49 |   await vehicleRepo.updateVehicle(vehicleId, fields);
  50 |   return vehicleRepo.findVehicleById(vehicleId);
  51 | }
  52 | 
  53 | export async function deleteMyVehicle(authUser: AuthUser, vehicleId: number) {
  54 |   if (!authUser.instrutorId) {
  55 |     throw Errors.forbidden('Apenas instrutores podem remover veículos.');
  56 |   }
  57 |   const existing = await vehicleRepo.findVehicleById(vehicleId);
  58 |   if (!existing) throw Errors.notFound('Veículo não encontrado.');
  59 |   if (Number(existing.instrutor_id) !== authUser.instrutorId) {
  60 |     throw Errors.forbidden('Você não tem permissão para remover este veículo.');
  61 |   }
  62 | 
  63 |   const activeBookings = await vehicleRepo.countActiveBookingsForVehicle(vehicleId);
  64 |   if (activeBookings > 0) {
  65 |     throw Errors.conflict(
  66 |       'Não é possível remover este veículo pois existem agendamentos ativos vinculados a ele.'
  67 |     );
  68 |   }
  69 | 
  70 |   await vehicleRepo.deleteVehicle(vehicleId);
  71 | }
  72 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `../repositories/vehicle.repository` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 4:** Linha em branco para separação visual entre blocos.
- **Linha 5:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 6:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 7:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 8:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 9:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 10:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 11:** Linha em branco para separação visual entre blocos.
- **Linha 12:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data: { modelo: string; ano: number; placa: string; cambio: string; documento_in`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 16:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 17:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 18:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const normalizedPlate = data.placa.replace('-', '').toUpperCase();`).
- **Linha 20:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`...data,`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placa: normalizedPlate,`).
- **Linha 23:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 24:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 25:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 26:** Linha em branco para separação visual entre blocos.
- **Linha 27:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`authUser: AuthUser,`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`vehicleId: number,`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data: Record<string, unknown>`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) {`).
- **Linha 32:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 33:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 34:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 35:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 36:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 37:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 38:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 39:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 40:** Linha em branco para separação visual entre blocos.
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const fields: Record<string, unknown> = { ...data };`).
- **Linha 42:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fields.placa = fields.placa.replace('-', '').toUpperCase();`).
- **Linha 44:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 45:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fields.ativo = fields.ativo ? 1 : 0;`).
- **Linha 47:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 48:** Linha em branco para separação visual entre blocos.
- **Linha 49:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 50:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 51:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 52:** Linha em branco para separação visual entre blocos.
- **Linha 53:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 54:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 55:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 56:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 57:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 58:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 59:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 60:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 61:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 62:** Linha em branco para separação visual entre blocos.
- **Linha 63:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 64:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 65:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Não é possível remover este veículo pois existem agendamentos ativos vinculados`).
- **Linha 67:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 68:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 69:** Linha em branco para separação visual entre blocos.
- **Linha 70:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 71:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 72:** Linha em branco para separação visual entre blocos.

---
