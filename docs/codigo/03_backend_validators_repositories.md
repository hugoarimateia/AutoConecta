# Capítulo 3 — Back-end: Validadores Zod e Repositórios SQL

> Parte integrante do Relatório de Código Linha a Linha do projeto acadêmico **AutoConecta V1.0 (UEPB)**.
> Retornar ao índice principal: [RELATORIO_CODIGO_LINHA_A_LINHA.md](../RELATORIO_CODIGO_LINHA_A_LINHA.md)

Total de arquivos neste capítulo: **21**

---
## Arquivo: `backend/src/repositories/audit.repository.ts`

- **Caminho completo:** `backend/src/repositories/audit.repository.ts`
- **Total de linhas:** 68
- **Finalidade:** Encapsula consultas SQL parametrizadas (mysql2/promise) isolando o acesso relacional da lógica de negócio.
- **Dependências:** `mysql2/promise`, `../config/database`
- **Relação com outros arquivos:** Importado pelos serviços em `backend/src/services/` utilizando `backend/src/config/database.ts`.
- **Regras de negócio relacionadas:** RN01 (aprovação administrativa), RN05/US17 (acesso exclusivo ADMIN) e trilha de auditoria imutável.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { PoolConnection, RowDataPacket } from 'mysql2/promise';
   2 | import { execute, query } from '../config/database';
   3 | 
   4 | export interface CreateAuditInput {
   5 |   responsavelId: number | null;
   6 |   entidade: string;
   7 |   entidadeId: string | number;
   8 |   acao: string;
   9 |   detalhes?: string | null;
  10 |   ipOrigem?: string | null;
  11 | }
  12 | 
  13 | export async function insertAudit(
  14 |   input: CreateAuditInput,
  15 |   conn?: PoolConnection
  16 | ): Promise<void> {
  17 |   const sql = `
  18 |     INSERT INTO auditoria (responsavel_id, entidade, entidade_id, acao, detalhes, ip_origem)
  19 |     VALUES (?, ?, ?, ?, ?, ?)
  20 |   `;
  21 |   const params = [
  22 |     input.responsavelId,
  23 |     input.entidade,
  24 |     String(input.entidadeId),
  25 |     input.acao,
  26 |     input.detalhes ?? null,
  27 |     input.ipOrigem ?? null,
  28 |   ];
  29 |   if (conn) {
  30 |     await conn.execute(sql, params);
  31 |   } else {
  32 |     await execute(sql, params);
  33 |   }
  34 | }
  35 | 
  36 | export async function listAuditLogs(filters: {
  37 |   entidade?: string;
  38 |   acao?: string;
  39 |   limit?: number;
  40 | }): Promise<RowDataPacket[]> {
  41 |   const where: string[] = [];
  42 |   const params: unknown[] = [];
  43 | 
  44 |   if (filters.entidade) {
  45 |     where.push('a.entidade = ?');
  46 |     params.push(filters.entidade);
  47 |   }
  48 |   if (filters.acao) {
  49 |     where.push('a.acao LIKE ?');
  50 |     params.push(`%${filters.acao}%`);
  51 |   }
  52 | 
  53 |   const limit = Math.min(Math.max(Number(filters.limit || 100), 1), 300);
  54 |   const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';
  55 | 
  56 |   return query<RowDataPacket[]>(
  57 |     `SELECT a.id, a.responsavel_id, COALESCE(u.nome, 'Sistema / Provedor local') AS responsavel_nome,
  58 |             u.perfil AS responsavel_perfil, a.entidade, a.entidade_id, a.acao, a.detalhes,
  59 |             a.ip_origem, a.data_hora
  60 |        FROM auditoria a
  61 |        LEFT JOIN usuarios u ON u.id = a.responsavel_id
  62 |        ${whereClause}
  63 |       ORDER BY a.data_hora DESC, a.id DESC
  64 |       LIMIT ${limit}`,
  65 |     params
  66 |   );
  67 | }
  68 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `mysql2/promise` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`responsavelId: number | null;`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade: string;`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidadeId: string | number;`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: string;`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`detalhes?: string | null;`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ipOrigem?: string | null;`).
- **Linha 11:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 12:** Linha em branco para separação visual entre blocos.
- **Linha 13:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input: CreateAuditInput,`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn?: PoolConnection`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const sql = ``).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INSERT INTO auditoria (responsavel_id, entidade, entidade_id, acao, detalhes, ip`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, ?)`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``;`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const params = [`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input.responsavelId,`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input.entidade,`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`String(input.entidadeId),`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input.acao,`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input.detalhes ?? null,`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`input.ipOrigem ?? null,`).
- **Linha 28:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 29:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 30:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else {`).
- **Linha 32:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 33:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 34:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 35:** Linha em branco para separação visual entre blocos.
- **Linha 36:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`entidade?: string;`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao?: string;`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`limit?: number;`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}): Promise<RowDataPacket[]> {`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const where: string[] = [];`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const params: unknown[] = [];`).
- **Linha 43:** Linha em branco para separação visual entre blocos.
- **Linha 44:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`where.push('a.entidade = ?');`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(filters.entidade);`).
- **Linha 47:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 48:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`where.push('a.acao LIKE ?');`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(`%${filters.acao}%`);`).
- **Linha 51:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 52:** Linha em branco para separação visual entre blocos.
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const limit = Math.min(Math.max(Number(filters.limit || 100), 1), 300);`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';`).
- **Linha 55:** Linha em branco para separação visual entre blocos.
- **Linha 56:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT a.id, a.responsavel_id, COALESCE(u.nome, 'Sistema / Provedor local') AS `).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`u.perfil AS responsavel_perfil, a.entidade, a.entidade_id, a.acao, a.detalhes,`).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`a.ip_origem, a.data_hora`).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM auditoria a`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LEFT JOIN usuarios u ON u.id = a.responsavel_id`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`${whereClause}`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ORDER BY a.data_hora DESC, a.id DESC`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LIMIT ${limit}`,`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params`).
- **Linha 66:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 67:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 68:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/repositories/availability.repository.ts`

- **Caminho completo:** `backend/src/repositories/availability.repository.ts`
- **Total de linhas:** 87
- **Finalidade:** Encapsula consultas SQL parametrizadas (mysql2/promise) isolando o acesso relacional da lógica de negócio.
- **Dependências:** `mysql2/promise`, `../config/database`
- **Relação com outros arquivos:** Importado pelos serviços em `backend/src/services/` utilizando `backend/src/config/database.ts`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 17 | `findAvailabilityById` | Sim (`async`) | `id: number` | `Promise<RowDataPacket \| null>` |
| 66 | `deleteAvailability` | Sim (`async`) | `id: number` | `Promise<void>` |

### Código numerado

```ts
   1 | import { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
   2 | import { execute, query } from '../config/database';
   3 | 
   4 | export async function listAvailabilitiesByInstructor(
   5 |   instrutorId: number
   6 | ): Promise<RowDataPacket[]> {
   7 |   return query<RowDataPacket[]>(
   8 |     `SELECT id, instrutor_id, dia_semana, TIME_FORMAT(hora_inicio, '%H:%i') AS hora_inicio,
   9 |             TIME_FORMAT(hora_fim, '%H:%i') AS hora_fim, regiao_atendimento, ativo
  10 |        FROM disponibilidades
  11 |       WHERE instrutor_id = ?
  12 |       ORDER BY dia_semana ASC, hora_inicio ASC`,
  13 |     [instrutorId]
  14 |   );
  15 | }
  16 | 
  17 | export async function findAvailabilityById(id: number): Promise<RowDataPacket | null> {
  18 |   const rows = await query<RowDataPacket[]>(
  19 |     `SELECT id, instrutor_id, dia_semana, TIME_FORMAT(hora_inicio, '%H:%i') AS hora_inicio,
  20 |             TIME_FORMAT(hora_fim, '%H:%i') AS hora_fim, regiao_atendimento, ativo
  21 |        FROM disponibilidades
  22 |       WHERE id = ?
  23 |       LIMIT 1`,
  24 |     [id]
  25 |   );
  26 |   return rows[0] ?? null;
  27 | }
  28 | 
  29 | export async function createAvailability(
  30 |   instrutorId: number,
  31 |   data: { dia_semana: number; hora_inicio: string; hora_fim: string; regiao_atendimento?: string }
  32 | ): Promise<number> {
  33 |   const res: ResultSetHeader = await execute(
  34 |     `INSERT INTO disponibilidades (instrutor_id, dia_semana, hora_inicio, hora_fim, regiao_atendimento, ativo)
  35 |      VALUES (?, ?, ?, ?, ?, 1)`,
  36 |     [
  37 |       instrutorId,
  38 |       data.dia_semana,
  39 |       data.hora_inicio,
  40 |       data.hora_fim,
  41 |       data.regiao_atendimento || null,
  42 |     ]
  43 |   );
  44 |   return res.insertId;
  45 | }
  46 | 
  47 | export async function updateAvailability(
  48 |   id: number,
  49 |   fields: Record<string, unknown>
  50 | ): Promise<void> {
  51 |   const allowed = ['dia_semana', 'hora_inicio', 'hora_fim', 'regiao_atendimento', 'ativo'];
  52 |   const sets: string[] = [];
  53 |   const params: unknown[] = [];
  54 | 
  55 |   for (const key of allowed) {
  56 |     if (fields[key] !== undefined) {
  57 |       sets.push(`${key} = ?`);
  58 |       params.push(fields[key]);
  59 |     }
  60 |   }
  61 |   if (sets.length === 0) return;
  62 |   params.push(id);
  63 |   await execute(`UPDATE disponibilidades SET ${sets.join(', ')} WHERE id = ?`, params);
  64 | }
  65 | 
  66 | export async function deleteAvailability(id: number): Promise<void> {
  67 |   await execute('DELETE FROM disponibilidades WHERE id = ?', [id]);
  68 | }
  69 | 
  70 | export async function findFutureConfirmedBookingsByInstructorDay(
  71 |   instrutorId: number,
  72 |   diaSemana: number
  73 | ): Promise<RowDataPacket[]> {
  74 |   // MySQL DAYOFWEEK: 1=Domingo..7=Sábado -> (DAYOFWEEK(data_hora) - 1) mapeia para 0..6
  75 |   return query<RowDataPacket[]>(
  76 |     `SELECT id, data_hora, data_hora_fim,
  77 |             TIME_FORMAT(data_hora, '%H:%i') AS inicio_hhmm,
  78 |             TIME_FORMAT(data_hora_fim, '%H:%i') AS fim_hhmm
  79 |        FROM agendamentos
  80 |       WHERE instrutor_id = ?
  81 |         AND status IN ('CONFIRMADO', 'REAGENDAMENTO_PROPOSTO')
  82 |         AND data_hora >= NOW()
  83 |         AND (DAYOFWEEK(data_hora) - 1) = ?`,
  84 |     [instrutorId, diaSemana]
  85 |   );
  86 | }
  87 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `mysql2/promise` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<RowDataPacket[]> {`).
- **Linha 7:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT id, instrutor_id, dia_semana, TIME_FORMAT(hora_inicio, '%H:%i') AS hora_`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`TIME_FORMAT(hora_fim, '%H:%i') AS hora_fim, regiao_atendimento, ativo`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM disponibilidades`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE instrutor_id = ?`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ORDER BY dia_semana ASC, hora_inicio ASC`,`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[instrutorId]`).
- **Linha 14:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 15:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 16:** Linha em branco para separação visual entre blocos.
- **Linha 17:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 18:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT id, instrutor_id, dia_semana, TIME_FORMAT(hora_inicio, '%H:%i') AS hora_`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`TIME_FORMAT(hora_fim, '%H:%i') AS hora_fim, regiao_atendimento, ativo`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM disponibilidades`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE id = ?`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LIMIT 1`,`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[id]`).
- **Linha 25:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 26:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 27:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 28:** Linha em branco para separação visual entre blocos.
- **Linha 29:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number,`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data: { dia_semana: number; hora_inicio: string; hora_fim: string; regiao_atendi`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<number> {`).
- **Linha 33:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO disponibilidades (instrutor_id, dia_semana, hora_inicio, hora_fim, `).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, 1)`,`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId,`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.dia_semana,`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.hora_inicio,`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.hora_fim,`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.regiao_atendimento || null,`).
- **Linha 42:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 43:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 44:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 45:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 46:** Linha em branco para separação visual entre blocos.
- **Linha 47:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number,`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fields: Record<string, unknown>`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const allowed = ['dia_semana', 'hora_inicio', 'hora_fim', 'regiao_atendimento', `).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const sets: string[] = [];`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const params: unknown[] = [];`).
- **Linha 54:** Linha em branco para separação visual entre blocos.
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (const key of allowed) {`).
- **Linha 56:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`sets.push(`${key} = ?`);`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(fields[key]);`).
- **Linha 59:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 60:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 61:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(id);`).
- **Linha 63:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 64:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 65:** Linha em branco para separação visual entre blocos.
- **Linha 66:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 67:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 68:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 69:** Linha em branco para separação visual entre blocos.
- **Linha 70:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number,`).
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`diaSemana: number`).
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<RowDataPacket[]> {`).
- **Linha 74:** Comentário explicativo de código / documentação interna.
- **Linha 75:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT id, data_hora, data_hora_fim,`).
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`TIME_FORMAT(data_hora, '%H:%i') AS inicio_hhmm,`).
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`TIME_FORMAT(data_hora_fim, '%H:%i') AS fim_hhmm`).
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM agendamentos`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE instrutor_id = ?`).
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`AND status IN ('CONFIRMADO', 'REAGENDAMENTO_PROPOSTO')`).
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`AND data_hora >= NOW()`).
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`AND (DAYOFWEEK(data_hora) - 1) = ?`,`).
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[instrutorId, diaSemana]`).
- **Linha 85:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 86:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 87:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/repositories/booking.repository.ts`

- **Caminho completo:** `backend/src/repositories/booking.repository.ts`
- **Total de linhas:** 210
- **Finalidade:** Encapsula consultas SQL parametrizadas (mysql2/promise) isolando o acesso relacional da lógica de negócio.
- **Dependências:** `mysql2/promise`, `../config/database`
- **Relação com outros arquivos:** Importado pelos serviços em `backend/src/services/` utilizando `backend/src/config/database.ts`.
- **Regras de negócio relacionadas:** RN01 (instrutor aprovado/válido), RN02 (bloqueio de sobreposição com `FOR UPDATE`), RN03 (máquina de estados explícita), RN05 (propriedade).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 69 | `findBookingHistory` | Sim (`async`) | `agendamentoId: number` | `Promise<RowDataPacket[]>` |

### Código numerado

```ts
   1 | import { PoolConnection, ResultSetHeader, RowDataPacket } from 'mysql2/promise';
   2 | import { query } from '../config/database';
   3 | 
   4 | const BASE_BOOKING_SELECT = `
   5 |   SELECT a.*,
   6 |          uc.id AS candidato_usuario_id, uc.nome AS candidato_nome, uc.telefone AS candidato_telefone,
   7 |          uc.municipio AS candidato_municipio, uc.uf AS candidato_uf,
   8 |          ui.id AS instrutor_usuario_id, ui.nome AS instrutor_nome, ui.telefone AS instrutor_telefone,
   9 |          ui.municipio AS instrutor_municipio, ui.uf AS instrutor_uf,
  10 |          i.preco_hora AS instrutor_preco_hora, i.nota_media AS instrutor_nota_media,
  11 |          v.modelo AS veiculo_modelo, v.placa AS veiculo_placa, v.cambio AS veiculo_cambio,
  12 |          p.id AS pagamento_id, p.status AS pagamento_status, p.meio_pagamento,
  13 |          p.valor_total AS pagamento_valor_total, p.taxa_plataforma, p.valor_liquido,
  14 |          p.transacao_externa_id,
  15 |          r.id AS registro_aula_id, r.hora_inicio_real, r.hora_fim_real, r.exercicios, r.pontos_melhoria,
  16 |          av.id AS avaliacao_id, av.nota AS avaliacao_nota, av.comentario AS avaliacao_comentario
  17 |     FROM agendamentos a
  18 |     INNER JOIN candidatos c ON c.id = a.candidato_id
  19 |     INNER JOIN usuarios uc ON uc.id = c.usuario_id
  20 |     INNER JOIN instrutores i ON i.id = a.instrutor_id
  21 |     INNER JOIN usuarios ui ON ui.id = i.usuario_id
  22 |     LEFT JOIN veiculos v ON v.id = a.veiculo_id
  23 |     LEFT JOIN pagamentos p ON p.agendamento_id = a.id
  24 |     LEFT JOIN registros_aula r ON r.agendamento_id = a.id
  25 |     LEFT JOIN avaliacoes av ON av.agendamento_id = a.id
  26 | `;
  27 | 
  28 | export async function listBookings(filters: {
  29 |   candidatoId?: number;
  30 |   instrutorId?: number;
  31 |   status?: string;
  32 | }): Promise<RowDataPacket[]> {
  33 |   const where: string[] = [];
  34 |   const params: unknown[] = [];
  35 | 
  36 |   if (filters.candidatoId) {
  37 |     where.push('a.candidato_id = ?');
  38 |     params.push(filters.candidatoId);
  39 |   }
  40 |   if (filters.instrutorId) {
  41 |     where.push('a.instrutor_id = ?');
  42 |     params.push(filters.instrutorId);
  43 |   }
  44 |   if (filters.status) {
  45 |     where.push('a.status = ?');
  46 |     params.push(filters.status);
  47 |   }
  48 | 
  49 |   const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';
  50 |   return query<RowDataPacket[]>(
  51 |     `${BASE_BOOKING_SELECT}
  52 |      ${whereClause}
  53 |      ORDER BY a.data_hora DESC`,
  54 |     params
  55 |   );
  56 | }
  57 | 
  58 | export async function findBookingById(
  59 |   id: number,
  60 |   conn?: PoolConnection
  61 | ): Promise<RowDataPacket | null> {
  62 |   const sql = `${BASE_BOOKING_SELECT} WHERE a.id = ? LIMIT 1`;
  63 |   const [rows] = conn
  64 |     ? await conn.execute<RowDataPacket[]>(sql, [id])
  65 |     : [await query<RowDataPacket[]>(sql, [id])];
  66 |   return rows[0] ?? null;
  67 | }
  68 | 
  69 | export async function findBookingHistory(agendamentoId: number): Promise<RowDataPacket[]> {
  70 |   return query<RowDataPacket[]>(
  71 |     `SELECT h.id, h.status_anterior, h.status_novo, h.data_hora_anterior,
  72 |             h.data_hora_nova, h.observacao, h.criado_em,
  73 |             COALESCE(u.nome, 'Sistema') AS usuario_nome
  74 |        FROM historico_agendamentos h
  75 |        LEFT JOIN usuarios u ON u.id = h.usuario_id
  76 |       WHERE h.agendamento_id = ?
  77 |       ORDER BY h.criado_em ASC, h.id ASC`,
  78 |     [agendamentoId]
  79 |   );
  80 | }
  81 | 
  82 | /**
  83 |  * RN02 — Verifica conflito de sobreposição de horários confirmados (início A < fim B AND fim A > início B).
  84 |  */
  85 | export async function findConfirmedOverlaps(
  86 |   conn: PoolConnection,
  87 |   instrutorId: number,
  88 |   inicio: string,
  89 |   fim: string,
  90 |   excludeBookingId?: number
  91 | ): Promise<RowDataPacket[]> {
  92 |   const params: unknown[] = [instrutorId, fim, inicio];
  93 |   let excludeSql = '';
  94 |   if (excludeBookingId) {
  95 |     excludeSql = 'AND id <> ?';
  96 |     params.push(excludeBookingId);
  97 |   }
  98 | 
  99 |   const [rows] = await conn.execute<RowDataPacket[]>(
 100 |     `SELECT id, data_hora, data_hora_fim, status
 101 |        FROM agendamentos
 102 |       WHERE instrutor_id = ?
 103 |         AND status IN ('CONFIRMADO', 'REAGENDAMENTO_PROPOSTO')
 104 |         AND data_hora < ?
 105 |         AND data_hora_fim > ?
 106 |         ${excludeSql}`,
 107 |     params as never[]
 108 |   );
 109 |   return rows;
 110 | }
 111 | 
 112 | /**
 113 |  * Prevenção de solicitações duplicadas idênticas pelo mesmo candidato/instrutor/horário.
 114 |  */
 115 | export async function findDuplicatePendingRequest(
 116 |   conn: PoolConnection,
 117 |   candidatoId: number,
 118 |   instrutorId: number,
 119 |   inicio: string,
 120 |   fim: string
 121 | ): Promise<RowDataPacket[]> {
 122 |   const [rows] = await conn.execute<RowDataPacket[]>(
 123 |     `SELECT id, status
 124 |        FROM agendamentos
 125 |       WHERE candidato_id = ?
 126 |         AND instrutor_id = ?
 127 |         AND status IN ('SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO')
 128 |         AND data_hora < ?
 129 |         AND data_hora_fim > ?`,
 130 |     [candidatoId, instrutorId, fim, inicio]
 131 |   );
 132 |   return rows;
 133 | }
 134 | 
 135 | export async function findOccupiedSlotsForDate(
 136 |   instrutorId: number,
 137 |   dateStr: string
 138 | ): Promise<RowDataPacket[]> {
 139 |   return query<RowDataPacket[]>(
 140 |     `SELECT id, data_hora, data_hora_fim, status
 141 |        FROM agendamentos
 142 |       WHERE instrutor_id = ?
 143 |         AND DATE(data_hora) = ?
 144 |         AND status IN ('CONFIRMADO', 'REAGENDAMENTO_PROPOSTO')`,
 145 |     [instrutorId, dateStr]
 146 |   );
 147 | }
 148 | 
 149 | export async function insertBooking(
 150 |   conn: PoolConnection,
 151 |   data: {
 152 |     candidatoId: number;
 153 |     instrutorId: number;
 154 |     veiculoId: number | null;
 155 |     dataHora: string;
 156 |     dataHoraFim: string;
 157 |     duracaoMinutos: number;
 158 |     tipoServico: string;
 159 |     pontoEncontro: string;
 160 |     precoContratado: string;
 161 |   }
 162 | ): Promise<number> {
 163 |   const [res] = await conn.execute<ResultSetHeader>(
 164 |     `INSERT INTO agendamentos
 165 |        (candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minutos,
 166 |         tipo_servico, ponto_encontro, preco_contratado, status)
 167 |      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'SOLICITADO')`,
 168 |     [
 169 |       data.candidatoId,
 170 |       data.instrutorId,
 171 |       data.veiculoId,
 172 |       data.dataHora,
 173 |       data.dataHoraFim,
 174 |       data.duracaoMinutos,
 175 |       data.tipoServico,
 176 |       data.pontoEncontro,
 177 |       data.precoContratado,
 178 |     ]
 179 |   );
 180 |   return res.insertId;
 181 | }
 182 | 
 183 | export async function insertBookingHistory(
 184 |   conn: PoolConnection,
 185 |   data: {
 186 |     agendamentoId: number;
 187 |     usuarioId: number | null;
 188 |     statusAnterior: string | null;
 189 |     statusNovo: string;
 190 |     dataHoraAnterior?: string | null;
 191 |     dataHoraNova?: string | null;
 192 |     observacao?: string | null;
 193 |   }
 194 | ): Promise<void> {
 195 |   await conn.execute(
 196 |     `INSERT INTO historico_agendamentos
 197 |        (agendamento_id, usuario_id, status_anterior, status_novo, data_hora_anterior, data_hora_nova, observacao)
 198 |      VALUES (?, ?, ?, ?, ?, ?, ?)`,
 199 |     [
 200 |       data.agendamentoId,
 201 |       data.usuarioId,
 202 |       data.statusAnterior,
 203 |       data.statusNovo,
 204 |       data.dataHoraAnterior ?? null,
 205 |       data.dataHoraNova ?? null,
 206 |       data.observacao ?? null,
 207 |     ]
 208 |   );
 209 | }
 210 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `mysql2/promise` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const BASE_BOOKING_SELECT = ``).
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SELECT a.*,`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uc.id AS candidato_usuario_id, uc.nome AS candidato_nome, uc.telefone AS candida`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uc.municipio AS candidato_municipio, uc.uf AS candidato_uf,`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ui.id AS instrutor_usuario_id, ui.nome AS instrutor_nome, ui.telefone AS instrut`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ui.municipio AS instrutor_municipio, ui.uf AS instrutor_uf,`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`i.preco_hora AS instrutor_preco_hora, i.nota_media AS instrutor_nota_media,`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`v.modelo AS veiculo_modelo, v.placa AS veiculo_placa, v.cambio AS veiculo_cambio`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`p.id AS pagamento_id, p.status AS pagamento_status, p.meio_pagamento,`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`p.valor_total AS pagamento_valor_total, p.taxa_plataforma, p.valor_liquido,`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`p.transacao_externa_id,`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`r.id AS registro_aula_id, r.hora_inicio_real, r.hora_fim_real, r.exercicios, r.p`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`av.id AS avaliacao_id, av.nota AS avaliacao_nota, av.comentario AS avaliacao_com`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM agendamentos a`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN candidatos c ON c.id = a.candidato_id`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN usuarios uc ON uc.id = c.usuario_id`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN instrutores i ON i.id = a.instrutor_id`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN usuarios ui ON ui.id = i.usuario_id`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LEFT JOIN veiculos v ON v.id = a.veiculo_id`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LEFT JOIN pagamentos p ON p.agendamento_id = a.id`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LEFT JOIN registros_aula r ON r.agendamento_id = a.id`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LEFT JOIN avaliacoes av ON av.agendamento_id = a.id`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``;`).
- **Linha 27:** Linha em branco para separação visual entre blocos.
- **Linha 28:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidatoId?: number;`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId?: number;`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status?: string;`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}): Promise<RowDataPacket[]> {`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const where: string[] = [];`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const params: unknown[] = [];`).
- **Linha 35:** Linha em branco para separação visual entre blocos.
- **Linha 36:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`where.push('a.candidato_id = ?');`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(filters.candidatoId);`).
- **Linha 39:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 40:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`where.push('a.instrutor_id = ?');`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(filters.instrutorId);`).
- **Linha 43:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 44:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`where.push('a.status = ?');`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(filters.status);`).
- **Linha 47:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 48:** Linha em branco para separação visual entre blocos.
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';`).
- **Linha 50:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``${BASE_BOOKING_SELECT}`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`${whereClause}`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ORDER BY a.data_hora DESC`,`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params`).
- **Linha 55:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 56:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 57:** Linha em branco para separação visual entre blocos.
- **Linha 58:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number,`).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn?: PoolConnection`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<RowDataPacket | null> {`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const sql = `${BASE_BOOKING_SELECT} WHERE a.id = ? LIMIT 1`;`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const [rows] = conn`).
- **Linha 64:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 65:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 66:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 67:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 68:** Linha em branco para separação visual entre blocos.
- **Linha 69:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 70:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT h.id, h.status_anterior, h.status_novo, h.data_hora_anterior,`).
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`h.data_hora_nova, h.observacao, h.criado_em,`).
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`COALESCE(u.nome, 'Sistema') AS usuario_nome`).
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM historico_agendamentos h`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LEFT JOIN usuarios u ON u.id = h.usuario_id`).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE h.agendamento_id = ?`).
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ORDER BY h.criado_em ASC, h.id ASC`,`).
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[agendamentoId]`).
- **Linha 79:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 80:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 81:** Linha em branco para separação visual entre blocos.
- **Linha 82:** Comentário explicativo de código / documentação interna.
- **Linha 83:** Comentário explicativo de código / documentação interna.
- **Linha 84:** Comentário explicativo de código / documentação interna.
- **Linha 85:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 86:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn: PoolConnection,`).
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number,`).
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`inicio: string,`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fim: string,`).
- **Linha 90:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`excludeBookingId?: number`).
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<RowDataPacket[]> {`).
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const params: unknown[] = [instrutorId, fim, inicio];`).
- **Linha 93:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let excludeSql = '';`).
- **Linha 94:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 95:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`excludeSql = 'AND id <> ?';`).
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(excludeBookingId);`).
- **Linha 97:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 98:** Linha em branco para separação visual entre blocos.
- **Linha 99:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT id, data_hora, data_hora_fim, status`).
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM agendamentos`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE instrutor_id = ?`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`AND status IN ('CONFIRMADO', 'REAGENDAMENTO_PROPOSTO')`).
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`AND data_hora < ?`).
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`AND data_hora_fim > ?`).
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`${excludeSql}`,`).
- **Linha 107:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params as never[]`).
- **Linha 108:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 109:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 110:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 111:** Linha em branco para separação visual entre blocos.
- **Linha 112:** Comentário explicativo de código / documentação interna.
- **Linha 113:** Comentário explicativo de código / documentação interna.
- **Linha 114:** Comentário explicativo de código / documentação interna.
- **Linha 115:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn: PoolConnection,`).
- **Linha 117:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidatoId: number,`).
- **Linha 118:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number,`).
- **Linha 119:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`inicio: string,`).
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fim: string`).
- **Linha 121:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<RowDataPacket[]> {`).
- **Linha 122:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 123:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT id, status`).
- **Linha 124:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM agendamentos`).
- **Linha 125:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE candidato_id = ?`).
- **Linha 126:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`AND instrutor_id = ?`).
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`AND status IN ('SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO')`).
- **Linha 128:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`AND data_hora < ?`).
- **Linha 129:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`AND data_hora_fim > ?`,`).
- **Linha 130:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[candidatoId, instrutorId, fim, inicio]`).
- **Linha 131:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 132:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 133:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 134:** Linha em branco para separação visual entre blocos.
- **Linha 135:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 136:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number,`).
- **Linha 137:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dateStr: string`).
- **Linha 138:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<RowDataPacket[]> {`).
- **Linha 139:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 140:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT id, data_hora, data_hora_fim, status`).
- **Linha 141:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM agendamentos`).
- **Linha 142:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE instrutor_id = ?`).
- **Linha 143:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`AND DATE(data_hora) = ?`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`AND status IN ('CONFIRMADO', 'REAGENDAMENTO_PROPOSTO')`,`).
- **Linha 145:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[instrutorId, dateStr]`).
- **Linha 146:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 147:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 148:** Linha em branco para separação visual entre blocos.
- **Linha 149:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 150:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn: PoolConnection,`).
- **Linha 151:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data: {`).
- **Linha 152:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidatoId: number;`).
- **Linha 153:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number;`).
- **Linha 154:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculoId: number | null;`).
- **Linha 155:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dataHora: string;`).
- **Linha 156:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dataHoraFim: string;`).
- **Linha 157:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`duracaoMinutos: number;`).
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipoServico: string;`).
- **Linha 159:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pontoEncontro: string;`).
- **Linha 160:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`precoContratado: string;`).
- **Linha 161:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 162:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<number> {`).
- **Linha 163:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 164:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO agendamentos`).
- **Linha 165:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minut`).
- **Linha 166:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico, ponto_encontro, preco_contratado, status)`).
- **Linha 167:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'SOLICITADO')`,`).
- **Linha 168:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 169:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.candidatoId,`).
- **Linha 170:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.instrutorId,`).
- **Linha 171:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.veiculoId,`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.dataHora,`).
- **Linha 173:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.dataHoraFim,`).
- **Linha 174:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.duracaoMinutos,`).
- **Linha 175:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.tipoServico,`).
- **Linha 176:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.pontoEncontro,`).
- **Linha 177:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.precoContratado,`).
- **Linha 178:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 179:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 180:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 181:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 182:** Linha em branco para separação visual entre blocos.
- **Linha 183:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 184:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn: PoolConnection,`).
- **Linha 185:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data: {`).
- **Linha 186:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: number;`).
- **Linha 187:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`usuarioId: number | null;`).
- **Linha 188:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusAnterior: string | null;`).
- **Linha 189:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusNovo: string;`).
- **Linha 190:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dataHoraAnterior?: string | null;`).
- **Linha 191:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dataHoraNova?: string | null;`).
- **Linha 192:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacao?: string | null;`).
- **Linha 193:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 194:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 195:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 196:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO historico_agendamentos`).
- **Linha 197:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(agendamento_id, usuario_id, status_anterior, status_novo, data_hora_anterior, d`).
- **Linha 198:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, ?, ?)`,`).
- **Linha 199:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 200:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.agendamentoId,`).
- **Linha 201:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.usuarioId,`).
- **Linha 202:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.statusAnterior,`).
- **Linha 203:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.statusNovo,`).
- **Linha 204:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.dataHoraAnterior ?? null,`).
- **Linha 205:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.dataHoraNova ?? null,`).
- **Linha 206:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.observacao ?? null,`).
- **Linha 207:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 208:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 209:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 210:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/repositories/complaint.repository.ts`

- **Caminho completo:** `backend/src/repositories/complaint.repository.ts`
- **Total de linhas:** 85
- **Finalidade:** Encapsula consultas SQL parametrizadas (mysql2/promise) isolando o acesso relacional da lógica de negócio.
- **Dependências:** `mysql2/promise`, `../config/database`
- **Relação com outros arquivos:** Importado pelos serviços em `backend/src/services/` utilizando `backend/src/config/database.ts`.
- **Regras de negócio relacionadas:** US16 e RN05 (registro vinculado ao atendimento do usuário e análise auditada pelo administrador).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { PoolConnection, ResultSetHeader, RowDataPacket } from 'mysql2/promise';
   2 | import { query } from '../config/database';
   3 | 
   4 | const BASE_COMPLAINT_SELECT = `
   5 |   SELECT d.*,
   6 |          ua.nome AS autor_nome, ua.perfil AS autor_perfil,
   7 |          ud.nome AS denunciado_nome, ud.perfil AS denunciado_perfil,
   8 |          uadm.nome AS analisado_por_nome,
   9 |          a.data_hora AS agendamento_data_hora, a.status AS agendamento_status
  10 |     FROM denuncias d
  11 |     INNER JOIN usuarios ua ON ua.id = d.autor_id
  12 |     LEFT JOIN usuarios ud ON ud.id = d.denunciado_id
  13 |     LEFT JOIN usuarios uadm ON uadm.id = d.analisado_por
  14 |     LEFT JOIN agendamentos a ON a.id = d.agendamento_id
  15 | `;
  16 | 
  17 | export async function listComplaints(filters: {
  18 |   autorId?: number;
  19 |   status?: string;
  20 | }): Promise<RowDataPacket[]> {
  21 |   const where: string[] = [];
  22 |   const params: unknown[] = [];
  23 | 
  24 |   if (filters.autorId) {
  25 |     where.push('d.autor_id = ?');
  26 |     params.push(filters.autorId);
  27 |   }
  28 |   if (filters.status) {
  29 |     where.push('d.status = ?');
  30 |     params.push(filters.status);
  31 |   }
  32 | 
  33 |   const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';
  34 |   return query<RowDataPacket[]>(
  35 |     `${BASE_COMPLAINT_SELECT}
  36 |      ${whereClause}
  37 |      ORDER BY FIELD(d.status, 'ABERTA', 'EM_ANALISE', 'RESOLVIDA', 'ARQUIVADA'), d.criado_em DESC`,
  38 |     params
  39 |   );
  40 | }
  41 | 
  42 | export async function findComplaintById(
  43 |   id: number,
  44 |   conn?: PoolConnection
  45 | ): Promise<RowDataPacket | null> {
  46 |   const sql = `${BASE_COMPLAINT_SELECT} WHERE d.id = ? LIMIT 1`;
  47 |   const [rows] = conn
  48 |     ? await conn.execute<RowDataPacket[]>(sql, [id])
  49 |     : [await query<RowDataPacket[]>(sql, [id])];
  50 |   return rows[0] ?? null;
  51 | }
  52 | 
  53 | export async function insertComplaint(
  54 |   conn: PoolConnection,
  55 |   data: {
  56 |     agendamentoId: number | null;
  57 |     autorId: number;
  58 |     denunciadoId: number | null;
  59 |     motivo: string;
  60 |     descricao: string;
  61 |   }
  62 | ): Promise<number> {
  63 |   const [res] = await conn.execute<ResultSetHeader>(
  64 |     `INSERT INTO denuncias (agendamento_id, autor_id, denunciado_id, motivo, descricao, status)
  65 |      VALUES (?, ?, ?, ?, ?, 'ABERTA')`,
  66 |     [data.agendamentoId, data.autorId, data.denunciadoId, data.motivo, data.descricao]
  67 |   );
  68 |   return res.insertId;
  69 | }
  70 | 
  71 | export async function updateComplaintAdmin(
  72 |   conn: PoolConnection,
  73 |   id: number,
  74 |   status: string,
  75 |   justificativa: string,
  76 |   adminUserId: number
  77 | ): Promise<void> {
  78 |   await conn.execute(
  79 |     `UPDATE denuncias
  80 |         SET status = ?, justificativa_admin = ?, analisado_por = ?, analisado_em = NOW()
  81 |       WHERE id = ?`,
  82 |     [status, justificativa, adminUserId, id]
  83 |   );
  84 | }
  85 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `mysql2/promise` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const BASE_COMPLAINT_SELECT = ``).
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SELECT d.*,`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ua.nome AS autor_nome, ua.perfil AS autor_perfil,`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ud.nome AS denunciado_nome, ud.perfil AS denunciado_perfil,`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uadm.nome AS analisado_por_nome,`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`a.data_hora AS agendamento_data_hora, a.status AS agendamento_status`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM denuncias d`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN usuarios ua ON ua.id = d.autor_id`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LEFT JOIN usuarios ud ON ud.id = d.denunciado_id`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LEFT JOIN usuarios uadm ON uadm.id = d.analisado_por`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LEFT JOIN agendamentos a ON a.id = d.agendamento_id`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``;`).
- **Linha 16:** Linha em branco para separação visual entre blocos.
- **Linha 17:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorId?: number;`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status?: string;`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}): Promise<RowDataPacket[]> {`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const where: string[] = [];`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const params: unknown[] = [];`).
- **Linha 23:** Linha em branco para separação visual entre blocos.
- **Linha 24:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`where.push('d.autor_id = ?');`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(filters.autorId);`).
- **Linha 27:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 28:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`where.push('d.status = ?');`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(filters.status);`).
- **Linha 31:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 32:** Linha em branco para separação visual entre blocos.
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';`).
- **Linha 34:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``${BASE_COMPLAINT_SELECT}`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`${whereClause}`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ORDER BY FIELD(d.status, 'ABERTA', 'EM_ANALISE', 'RESOLVIDA', 'ARQUIVADA'), d.cr`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params`).
- **Linha 39:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 40:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 41:** Linha em branco para separação visual entre blocos.
- **Linha 42:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number,`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn?: PoolConnection`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<RowDataPacket | null> {`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const sql = `${BASE_COMPLAINT_SELECT} WHERE d.id = ? LIMIT 1`;`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const [rows] = conn`).
- **Linha 48:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 49:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 50:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 51:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 52:** Linha em branco para separação visual entre blocos.
- **Linha 53:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn: PoolConnection,`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data: {`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: number | null;`).
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorId: number;`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`denunciadoId: number | null;`).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo: string;`).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`descricao: string;`).
- **Linha 61:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<number> {`).
- **Linha 63:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO denuncias (agendamento_id, autor_id, denunciado_id, motivo, descric`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, 'ABERTA')`,`).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[data.agendamentoId, data.autorId, data.denunciadoId, data.motivo, data.descrica`).
- **Linha 67:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 68:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 69:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 70:** Linha em branco para separação visual entre blocos.
- **Linha 71:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn: PoolConnection,`).
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number,`).
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status: string,`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa: string,`).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`adminUserId: number`).
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 78:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``UPDATE denuncias`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SET status = ?, justificativa_admin = ?, analisado_por = ?, analisado_em = NOW()`).
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE id = ?`,`).
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[status, justificativa, adminUserId, id]`).
- **Linha 83:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 84:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 85:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/repositories/document.repository.ts`

- **Caminho completo:** `backend/src/repositories/document.repository.ts`
- **Total de linhas:** 67
- **Finalidade:** Encapsula consultas SQL parametrizadas (mysql2/promise) isolando o acesso relacional da lógica de negócio.
- **Dependências:** `mysql2/promise`, `../config/database`
- **Relação com outros arquivos:** Importado pelos serviços em `backend/src/services/` utilizando `backend/src/config/database.ts`.
- **Regras de negócio relacionadas:** US08 e RN05 (armazenamento privado local com download autenticado para dono/admin).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 4 | `listDocumentsByInstructor` | Sim (`async`) | `instrutorId: number` | `Promise<RowDataPacket[]>` |
| 15 | `findDocumentById` | Sim (`async`) | `id: number` | `Promise<RowDataPacket \| null>` |

### Código numerado

```ts
   1 | import { PoolConnection, ResultSetHeader, RowDataPacket } from 'mysql2/promise';
   2 | import { execute, query } from '../config/database';
   3 | 
   4 | export async function listDocumentsByInstructor(instrutorId: number): Promise<RowDataPacket[]> {
   5 |   return query<RowDataPacket[]>(
   6 |     `SELECT id, instrutor_id, tipo, status, nome_original, mime_type, tamanho_bytes,
   7 |             observacao_admin, criado_em, atualizado_em
   8 |        FROM documentos_instrutor
   9 |       WHERE instrutor_id = ?
  10 |       ORDER BY criado_em DESC`,
  11 |     [instrutorId]
  12 |   );
  13 | }
  14 | 
  15 | export async function findDocumentById(id: number): Promise<RowDataPacket | null> {
  16 |   const rows = await query<RowDataPacket[]>(
  17 |     `SELECT d.*, i.usuario_id AS instrutor_usuario_id
  18 |        FROM documentos_instrutor d
  19 |        INNER JOIN instrutores i ON i.id = d.instrutor_id
  20 |       WHERE d.id = ?
  21 |       LIMIT 1`,
  22 |     [id]
  23 |   );
  24 |   return rows[0] ?? null;
  25 | }
  26 | 
  27 | export async function insertDocument(data: {
  28 |   instrutorId: number;
  29 |   tipo: string;
  30 |   nomeOriginal: string;
  31 |   nomeArmazenado: string;
  32 |   caminhoPrivado: string;
  33 |   mimeType: string;
  34 |   tamanhoBytes: number;
  35 | }): Promise<number> {
  36 |   const res: ResultSetHeader = await execute(
  37 |     `INSERT INTO documentos_instrutor
  38 |        (instrutor_id, tipo, status, nome_original, nome_armazenado, caminho_privado, mime_type, tamanho_bytes)
  39 |      VALUES (?, ?, 'PENDENTE', ?, ?, ?, ?, ?)`,
  40 |     [
  41 |       data.instrutorId,
  42 |       data.tipo,
  43 |       data.nomeOriginal,
  44 |       data.nomeArmazenado,
  45 |       data.caminhoPrivado,
  46 |       data.mimeType,
  47 |       data.tamanhoBytes,
  48 |     ]
  49 |   );
  50 |   return res.insertId;
  51 | }
  52 | 
  53 | export async function updateDocumentStatus(
  54 |   conn: PoolConnection,
  55 |   docId: number,
  56 |   instrutorId: number,
  57 |   status: string,
  58 |   observacao?: string
  59 | ): Promise<void> {
  60 |   await conn.execute(
  61 |     `UPDATE documentos_instrutor
  62 |         SET status = ?, observacao_admin = ?
  63 |       WHERE id = ? AND instrutor_id = ?`,
  64 |     [status, observacao ?? null, docId, instrutorId]
  65 |   );
  66 | }
  67 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `mysql2/promise` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 5:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT id, instrutor_id, tipo, status, nome_original, mime_type, tamanho_bytes,`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacao_admin, criado_em, atualizado_em`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM documentos_instrutor`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE instrutor_id = ?`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ORDER BY criado_em DESC`,`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[instrutorId]`).
- **Linha 12:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 13:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 16:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT d.*, i.usuario_id AS instrutor_usuario_id`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM documentos_instrutor d`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN instrutores i ON i.id = d.instrutor_id`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE d.id = ?`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LIMIT 1`,`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[id]`).
- **Linha 23:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 24:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 25:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 26:** Linha em branco para separação visual entre blocos.
- **Linha 27:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number;`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo: string;`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nomeOriginal: string;`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nomeArmazenado: string;`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`caminhoPrivado: string;`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`mimeType: string;`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tamanhoBytes: number;`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}): Promise<number> {`).
- **Linha 36:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO documentos_instrutor`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(instrutor_id, tipo, status, nome_original, nome_armazenado, caminho_privado, mi`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, 'PENDENTE', ?, ?, ?, ?, ?)`,`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.instrutorId,`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.tipo,`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.nomeOriginal,`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.nomeArmazenado,`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.caminhoPrivado,`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.mimeType,`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.tamanhoBytes,`).
- **Linha 48:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 49:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 50:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 51:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 52:** Linha em branco para separação visual entre blocos.
- **Linha 53:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn: PoolConnection,`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`docId: number,`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number,`).
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status: string,`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacao?: string`).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 60:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``UPDATE documentos_instrutor`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SET status = ?, observacao_admin = ?`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE id = ? AND instrutor_id = ?`,`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[status, observacao ?? null, docId, instrutorId]`).
- **Linha 65:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 66:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 67:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/repositories/instructor.repository.ts`

- **Caminho completo:** `backend/src/repositories/instructor.repository.ts`
- **Total de linhas:** 196
- **Finalidade:** Encapsula consultas SQL parametrizadas (mysql2/promise) isolando o acesso relacional da lógica de negócio.
- **Dependências:** `mysql2/promise`, `../config/database`
- **Relação com outros arquivos:** Importado pelos serviços em `backend/src/services/` utilizando `backend/src/config/database.ts`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 85 | `findInstructorPublicById` | Sim (`async`) | `instrutorId: number` | `Promise<RowDataPacket \| null>` |
| 161 | `listInstructorsForAdmin` | Sim (`async`) | `status?: string` | `Promise<RowDataPacket[]>` |

### Código numerado

```ts
   1 | import { PoolConnection, RowDataPacket } from 'mysql2/promise';
   2 | import { execute, query } from '../config/database';
   3 | 
   4 | export interface SearchInstructorsFilter {
   5 |   q?: string;
   6 |   municipio?: string;
   7 |   uf?: string;
   8 |   precoMax?: number;
   9 |   notaMin?: number;
  10 |   cambio?: 'MANUAL' | 'AUTOMATICO';
  11 |   diaSemana?: number;
  12 |   ordenar?: 'preco_asc' | 'preco_desc' | 'nota_desc';
  13 | }
  14 | 
  15 | export async function searchApprovedInstructors(
  16 |   filters: SearchInstructorsFilter
  17 | ): Promise<RowDataPacket[]> {
  18 |   const where: string[] = [
  19 |     "u.status_conta = 'ATIVO'",
  20 |     "i.status_validacao = 'APROVADO'",
  21 |     'i.aceita_solicitacoes = 1',
  22 |     'i.autorizacao_validade IS NOT NULL',
  23 |     'i.autorizacao_validade >= CURDATE()',
  24 |   ];
  25 |   const params: unknown[] = [];
  26 | 
  27 |   if (filters.q) {
  28 |     where.push('(u.nome LIKE ? OR u.municipio LIKE ? OR i.regiao_atuacao LIKE ? OR i.bio LIKE ?)');
  29 |     const like = `%${filters.q}%`;
  30 |     params.push(like, like, like, like);
  31 |   }
  32 |   if (filters.municipio) {
  33 |     where.push('u.municipio LIKE ?');
  34 |     params.push(`%${filters.municipio}%`);
  35 |   }
  36 |   if (filters.uf) {
  37 |     where.push('u.uf = ?');
  38 |     params.push(filters.uf.toUpperCase());
  39 |   }
  40 |   if (filters.precoMax !== undefined && !Number.isNaN(filters.precoMax)) {
  41 |     where.push('i.preco_hora <= ?');
  42 |     params.push(filters.precoMax);
  43 |   }
  44 |   if (filters.notaMin !== undefined && !Number.isNaN(filters.notaMin)) {
  45 |     where.push('i.nota_media >= ?');
  46 |     params.push(filters.notaMin);
  47 |   }
  48 |   if (filters.cambio) {
  49 |     where.push(
  50 |       'EXISTS (SELECT 1 FROM veiculos v WHERE v.instrutor_id = i.id AND v.ativo = 1 AND v.cambio = ?)'
  51 |     );
  52 |     params.push(filters.cambio);
  53 |   }
  54 |   if (filters.diaSemana !== undefined && !Number.isNaN(filters.diaSemana)) {
  55 |     where.push(
  56 |       'EXISTS (SELECT 1 FROM disponibilidades d WHERE d.instrutor_id = i.id AND d.ativo = 1 AND d.dia_semana = ?)'
  57 |     );
  58 |     params.push(filters.diaSemana);
  59 |   }
  60 | 
  61 |   let orderBy = 'i.nota_media DESC, i.total_avaliacoes DESC, i.preco_hora ASC';
  62 |   if (filters.ordenar === 'preco_asc') {
  63 |     orderBy = 'i.preco_hora ASC, i.nota_media DESC';
  64 |   } else if (filters.ordenar === 'preco_desc') {
  65 |     orderBy = 'i.preco_hora DESC, i.nota_media DESC';
  66 |   }
  67 | 
  68 |   return query<RowDataPacket[]>(
  69 |     `SELECT i.id, i.usuario_id, u.nome, u.municipio, u.uf, i.status_validacao,
  70 |             i.preco_hora, i.nota_media, i.total_avaliacoes, i.regiao_atuacao, i.bio,
  71 |             i.autorizacao_validade, i.atende_sem_veiculo, i.latitude, i.longitude,
  72 |             (SELECT GROUP_CONCAT(DISTINCT v.cambio ORDER BY v.cambio SEPARATOR ',')
  73 |                FROM veiculos v WHERE v.instrutor_id = i.id AND v.ativo = 1) AS cambios,
  74 |             (SELECT GROUP_CONCAT(CONCAT(v.modelo, ' (', v.ano, ' • ', v.cambio, ')') SEPARATOR '; ')
  75 |                FROM veiculos v WHERE v.instrutor_id = i.id AND v.ativo = 1) AS veiculos_resumo,
  76 |             (SELECT COUNT(*) FROM disponibilidades d WHERE d.instrutor_id = i.id AND d.ativo = 1) AS total_horarios
  77 |        FROM instrutores i
  78 |        INNER JOIN usuarios u ON u.id = i.usuario_id
  79 |       WHERE ${where.join(' AND ')}
  80 |       ORDER BY ${orderBy}`,
  81 |     params
  82 |   );
  83 | }
  84 | 
  85 | export async function findInstructorPublicById(instrutorId: number): Promise<RowDataPacket | null> {
  86 |   const rows = await query<RowDataPacket[]>(
  87 |     `SELECT i.id, i.usuario_id, u.nome, u.municipio, u.uf, i.status_validacao,
  88 |             i.preco_hora, i.nota_media, i.total_avaliacoes, i.regiao_atuacao, i.bio,
  89 |             i.autorizacao_validade, i.aceita_solicitacoes, i.atende_sem_veiculo,
  90 |             i.latitude, i.longitude
  91 |        FROM instrutores i
  92 |        INNER JOIN usuarios u ON u.id = i.usuario_id
  93 |       WHERE i.id = ? AND u.status_conta = 'ATIVO'
  94 |       LIMIT 1`,
  95 |     [instrutorId]
  96 |   );
  97 |   return rows[0] ?? null;
  98 | }
  99 | 
 100 | export async function findInstructorInternalById(
 101 |   instrutorId: number,
 102 |   conn?: PoolConnection
 103 | ): Promise<RowDataPacket | null> {
 104 |   const sql = `
 105 |     SELECT i.*, u.nome, u.email, u.telefone, u.municipio, u.uf, u.status_conta
 106 |       FROM instrutores i
 107 |       INNER JOIN usuarios u ON u.id = i.usuario_id
 108 |      WHERE i.id = ?
 109 |      LIMIT 1
 110 |   `;
 111 |   const [rows] = conn
 112 |     ? await conn.execute<RowDataPacket[]>(sql, [instrutorId])
 113 |     : [await query<RowDataPacket[]>(sql, [instrutorId])];
 114 |   return rows[0] ?? null;
 115 | }
 116 | 
 117 | export async function lockInstructorRow(
 118 |   conn: PoolConnection,
 119 |   instrutorId: number
 120 | ): Promise<RowDataPacket | null> {
 121 |   const [rows] = await conn.execute<RowDataPacket[]>(
 122 |     `SELECT i.*, u.status_conta
 123 |        FROM instrutores i
 124 |        INNER JOIN usuarios u ON u.id = i.usuario_id
 125 |       WHERE i.id = ?
 126 |       FOR UPDATE`,
 127 |     [instrutorId]
 128 |   );
 129 |   return rows[0] ?? null;
 130 | }
 131 | 
 132 | export async function updateInstructorProfile(
 133 |   instrutorId: number,
 134 |   data: Record<string, unknown>
 135 | ): Promise<void> {
 136 |   const allowed = [
 137 |     'preco_hora',
 138 |     'regiao_atuacao',
 139 |     'bio',
 140 |     'autorizacao_numero',
 141 |     'autorizacao_validade',
 142 |     'aceita_solicitacoes',
 143 |     'atende_sem_veiculo',
 144 |     'latitude',
 145 |     'longitude',
 146 |   ];
 147 |   const sets: string[] = [];
 148 |   const params: unknown[] = [];
 149 | 
 150 |   for (const key of allowed) {
 151 |     if (data[key] !== undefined) {
 152 |       sets.push(`${key} = ?`);
 153 |       params.push(data[key]);
 154 |     }
 155 |   }
 156 |   if (sets.length === 0) return;
 157 |   params.push(instrutorId);
 158 |   await execute(`UPDATE instrutores SET ${sets.join(', ')} WHERE id = ?`, params);
 159 | }
 160 | 
 161 | export async function listInstructorsForAdmin(status?: string): Promise<RowDataPacket[]> {
 162 |   const where = status ? 'WHERE i.status_validacao = ?' : '';
 163 |   const params = status ? [status] : [];
 164 |   return query<RowDataPacket[]>(
 165 |     `SELECT i.id, i.usuario_id, u.nome, u.email, u.telefone, u.municipio, u.uf,
 166 |             i.status_validacao, i.preco_hora, i.nota_media, i.total_avaliacoes,
 167 |             i.regiao_atuacao, i.autorizacao_numero, i.autorizacao_validade,
 168 |             i.justificativa_validacao, i.validado_em, i.criado_em,
 169 |             (SELECT COUNT(*) FROM documentos_instrutor d WHERE d.instrutor_id = i.id) AS total_documentos,
 170 |             (SELECT COUNT(*) FROM veiculos v WHERE v.instrutor_id = i.id AND v.ativo = 1) AS total_veiculos
 171 |        FROM instrutores i
 172 |        INNER JOIN usuarios u ON u.id = i.usuario_id
 173 |        ${where}
 174 |       ORDER BY FIELD(i.status_validacao, 'PENDENTE', 'CORRECAO_SOLICITADA', 'APROVADO', 'RECUSADO'), i.criado_em DESC`,
 175 |     params
 176 |   );
 177 | }
 178 | 
 179 | export async function updateInstructorValidation(
 180 |   conn: PoolConnection,
 181 |   instrutorId: number,
 182 |   statusValidacao: string,
 183 |   justificativa: string,
 184 |   adminUserId: number
 185 | ): Promise<void> {
 186 |   await conn.execute(
 187 |     `UPDATE instrutores
 188 |         SET status_validacao = ?,
 189 |             justificativa_validacao = ?,
 190 |             validado_por = ?,
 191 |             validado_em = NOW()
 192 |       WHERE id = ?`,
 193 |     [statusValidacao, justificativa, adminUserId, instrutorId]
 194 |   );
 195 | }
 196 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `mysql2/promise` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`q?: string;`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio?: string;`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf?: string;`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`precoMax?: number;`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`notaMin?: number;`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cambio?: 'MANUAL' | 'AUTOMATICO';`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`diaSemana?: number;`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ordenar?: 'preco_asc' | 'preco_desc' | 'nota_desc';`).
- **Linha 13:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`filters: SearchInstructorsFilter`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<RowDataPacket[]> {`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const where: string[] = [`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`"u.status_conta = 'ATIVO'",`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`"i.status_validacao = 'APROVADO'",`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'i.aceita_solicitacoes = 1',`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'i.autorizacao_validade IS NOT NULL',`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'i.autorizacao_validade >= CURDATE()',`).
- **Linha 24:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const params: unknown[] = [];`).
- **Linha 26:** Linha em branco para separação visual entre blocos.
- **Linha 27:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`where.push('(u.nome LIKE ? OR u.municipio LIKE ? OR i.regiao_atuacao LIKE ? OR i`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const like = `%${filters.q}%`;`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(like, like, like, like);`).
- **Linha 31:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 32:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`where.push('u.municipio LIKE ?');`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(`%${filters.municipio}%`);`).
- **Linha 35:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 36:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`where.push('u.uf = ?');`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(filters.uf.toUpperCase());`).
- **Linha 39:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 40:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`where.push('i.preco_hora <= ?');`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(filters.precoMax);`).
- **Linha 43:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 44:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`where.push('i.nota_media >= ?');`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(filters.notaMin);`).
- **Linha 47:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 48:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`where.push(`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'EXISTS (SELECT 1 FROM veiculos v WHERE v.instrutor_id = i.id AND v.ativo = 1 AN`).
- **Linha 51:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(filters.cambio);`).
- **Linha 53:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 54:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`where.push(`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'EXISTS (SELECT 1 FROM disponibilidades d WHERE d.instrutor_id = i.id AND d.ativ`).
- **Linha 57:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(filters.diaSemana);`).
- **Linha 59:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 60:** Linha em branco para separação visual entre blocos.
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let orderBy = 'i.nota_media DESC, i.total_avaliacoes DESC, i.preco_hora ASC';`).
- **Linha 62:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`orderBy = 'i.preco_hora ASC, i.nota_media DESC';`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else if (filters.ordenar === 'preco_desc') {`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`orderBy = 'i.preco_hora DESC, i.nota_media DESC';`).
- **Linha 66:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 67:** Linha em branco para separação visual entre blocos.
- **Linha 68:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT i.id, i.usuario_id, u.nome, u.municipio, u.uf, i.status_validacao,`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`i.preco_hora, i.nota_media, i.total_avaliacoes, i.regiao_atuacao, i.bio,`).
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`i.autorizacao_validade, i.atende_sem_veiculo, i.latitude, i.longitude,`).
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(SELECT GROUP_CONCAT(DISTINCT v.cambio ORDER BY v.cambio SEPARATOR ',')`).
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM veiculos v WHERE v.instrutor_id = i.id AND v.ativo = 1) AS cambios,`).
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(SELECT GROUP_CONCAT(CONCAT(v.modelo, ' (', v.ano, ' • ', v.cambio, ')') SEPARAT`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM veiculos v WHERE v.instrutor_id = i.id AND v.ativo = 1) AS veiculos_resumo,`).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(SELECT COUNT(*) FROM disponibilidades d WHERE d.instrutor_id = i.id AND d.ativo`).
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM instrutores i`).
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN usuarios u ON u.id = i.usuario_id`).
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE ${where.join(' AND ')}`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ORDER BY ${orderBy}`,`).
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params`).
- **Linha 82:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 83:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 84:** Linha em branco para separação visual entre blocos.
- **Linha 85:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 86:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT i.id, i.usuario_id, u.nome, u.municipio, u.uf, i.status_validacao,`).
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`i.preco_hora, i.nota_media, i.total_avaliacoes, i.regiao_atuacao, i.bio,`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`i.autorizacao_validade, i.aceita_solicitacoes, i.atende_sem_veiculo,`).
- **Linha 90:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`i.latitude, i.longitude`).
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM instrutores i`).
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN usuarios u ON u.id = i.usuario_id`).
- **Linha 93:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE i.id = ? AND u.status_conta = 'ATIVO'`).
- **Linha 94:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LIMIT 1`,`).
- **Linha 95:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[instrutorId]`).
- **Linha 96:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 97:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 98:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 99:** Linha em branco para separação visual entre blocos.
- **Linha 100:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number,`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn?: PoolConnection`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<RowDataPacket | null> {`).
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const sql = ``).
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SELECT i.*, u.nome, u.email, u.telefone, u.municipio, u.uf, u.status_conta`).
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM instrutores i`).
- **Linha 107:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN usuarios u ON u.id = i.usuario_id`).
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE i.id = ?`).
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LIMIT 1`).
- **Linha 110:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``;`).
- **Linha 111:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const [rows] = conn`).
- **Linha 112:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 113:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 114:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 115:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 116:** Linha em branco para separação visual entre blocos.
- **Linha 117:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 118:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn: PoolConnection,`).
- **Linha 119:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number`).
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<RowDataPacket | null> {`).
- **Linha 121:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT i.*, u.status_conta`).
- **Linha 123:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM instrutores i`).
- **Linha 124:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN usuarios u ON u.id = i.usuario_id`).
- **Linha 125:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE i.id = ?`).
- **Linha 126:** Aplica bloqueio pessimista de linha (`FOR UPDATE`) no registro do instrutor para impedir agendamentos simultâneos conflitantes (RN02).
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[instrutorId]`).
- **Linha 128:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 129:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 130:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 131:** Linha em branco para separação visual entre blocos.
- **Linha 132:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 133:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number,`).
- **Linha 134:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data: Record<string, unknown>`).
- **Linha 135:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 136:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const allowed = [`).
- **Linha 137:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'preco_hora',`).
- **Linha 138:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'regiao_atuacao',`).
- **Linha 139:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'bio',`).
- **Linha 140:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'autorizacao_numero',`).
- **Linha 141:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'autorizacao_validade',`).
- **Linha 142:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'aceita_solicitacoes',`).
- **Linha 143:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'atende_sem_veiculo',`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'latitude',`).
- **Linha 145:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'longitude',`).
- **Linha 146:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 147:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const sets: string[] = [];`).
- **Linha 148:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const params: unknown[] = [];`).
- **Linha 149:** Linha em branco para separação visual entre blocos.
- **Linha 150:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (const key of allowed) {`).
- **Linha 151:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 152:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`sets.push(`${key} = ?`);`).
- **Linha 153:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(data[key]);`).
- **Linha 154:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 155:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 156:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 157:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(instrutorId);`).
- **Linha 158:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 159:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 160:** Linha em branco para separação visual entre blocos.
- **Linha 161:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 162:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const where = status ? 'WHERE i.status_validacao = ?' : '';`).
- **Linha 163:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const params = status ? [status] : [];`).
- **Linha 164:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 165:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT i.id, i.usuario_id, u.nome, u.email, u.telefone, u.municipio, u.uf,`).
- **Linha 166:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`i.status_validacao, i.preco_hora, i.nota_media, i.total_avaliacoes,`).
- **Linha 167:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`i.regiao_atuacao, i.autorizacao_numero, i.autorizacao_validade,`).
- **Linha 168:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`i.justificativa_validacao, i.validado_em, i.criado_em,`).
- **Linha 169:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(SELECT COUNT(*) FROM documentos_instrutor d WHERE d.instrutor_id = i.id) AS tot`).
- **Linha 170:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(SELECT COUNT(*) FROM veiculos v WHERE v.instrutor_id = i.id AND v.ativo = 1) AS`).
- **Linha 171:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM instrutores i`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN usuarios u ON u.id = i.usuario_id`).
- **Linha 173:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`${where}`).
- **Linha 174:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ORDER BY FIELD(i.status_validacao, 'PENDENTE', 'CORRECAO_SOLICITADA', 'APROVADO'`).
- **Linha 175:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params`).
- **Linha 176:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 177:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 178:** Linha em branco para separação visual entre blocos.
- **Linha 179:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 180:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn: PoolConnection,`).
- **Linha 181:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number,`).
- **Linha 182:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`statusValidacao: string,`).
- **Linha 183:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa: string,`).
- **Linha 184:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`adminUserId: number`).
- **Linha 185:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 186:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 187:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``UPDATE instrutores`).
- **Linha 188:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SET status_validacao = ?,`).
- **Linha 189:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa_validacao = ?,`).
- **Linha 190:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`validado_por = ?,`).
- **Linha 191:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`validado_em = NOW()`).
- **Linha 192:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE id = ?`,`).
- **Linha 193:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[statusValidacao, justificativa, adminUserId, instrutorId]`).
- **Linha 194:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 195:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 196:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/repositories/lesson.repository.ts`

- **Caminho completo:** `backend/src/repositories/lesson.repository.ts`
- **Total de linhas:** 110
- **Finalidade:** Encapsula consultas SQL parametrizadas (mysql2/promise) isolando o acesso relacional da lógica de negócio.
- **Dependências:** `mysql2/promise`, `../config/database`
- **Relação com outros arquivos:** Importado pelos serviços em `backend/src/services/` utilizando `backend/src/config/database.ts`.
- **Regras de negócio relacionadas:** RN05 (somente instrutor titular conclui aula) e RN07 (relatório interno não substitui registro oficial de trânsito).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { PoolConnection, ResultSetHeader, RowDataPacket } from 'mysql2/promise';
   2 | import { query } from '../config/database';
   3 | 
   4 | export async function findLessonLogByBookingId(
   5 |   agendamentoId: number,
   6 |   conn?: PoolConnection
   7 | ): Promise<RowDataPacket | null> {
   8 |   const sql = 'SELECT * FROM registros_aula WHERE agendamento_id = ? LIMIT 1';
   9 |   const [rows] = conn
  10 |     ? await conn.execute<RowDataPacket[]>(sql, [agendamentoId])
  11 |     : [await query<RowDataPacket[]>(sql, [agendamentoId])];
  12 |   return rows[0] ?? null;
  13 | }
  14 | 
  15 | export async function insertLessonLogStart(
  16 |   conn: PoolConnection,
  17 |   agendamentoId: number,
  18 |   horaInicioReal: string
  19 | ): Promise<number> {
  20 |   const [res] = await conn.execute<ResultSetHeader>(
  21 |     `INSERT INTO registros_aula (agendamento_id, hora_inicio_real) VALUES (?, ?)`,
  22 |     [agendamentoId, horaInicioReal]
  23 |   );
  24 |   return res.insertId;
  25 | }
  26 | 
  27 | export async function completeLessonLog(
  28 |   conn: PoolConnection,
  29 |   data: {
  30 |     agendamentoId: number;
  31 |     horaInicioReal: string;
  32 |     horaFimReal: string;
  33 |     exercicios: string;
  34 |     pontosMelhoria: string;
  35 |     observacoes: string | null;
  36 |   }
  37 | ): Promise<void> {
  38 |   const existing = await findLessonLogByBookingId(data.agendamentoId, conn);
  39 |   if (existing) {
  40 |     await conn.execute(
  41 |       `UPDATE registros_aula
  42 |           SET hora_inicio_real = ?,
  43 |               hora_fim_real = ?,
  44 |               exercicios = ?,
  45 |               pontos_melhoria = ?,
  46 |               observacoes = ?,
  47 |               concluido_em = NOW()
  48 |         WHERE agendamento_id = ?`,
  49 |       [
  50 |         data.horaInicioReal,
  51 |         data.horaFimReal,
  52 |         data.exercicios,
  53 |         data.pontosMelhoria,
  54 |         data.observacoes,
  55 |         data.agendamentoId,
  56 |       ]
  57 |     );
  58 |   } else {
  59 |     await conn.execute(
  60 |       `INSERT INTO registros_aula
  61 |          (agendamento_id, hora_inicio_real, hora_fim_real, exercicios, pontos_melhoria, observacoes, concluido_em)
  62 |        VALUES (?, ?, ?, ?, ?, ?, NOW())`,
  63 |       [
  64 |         data.agendamentoId,
  65 |         data.horaInicioReal,
  66 |         data.horaFimReal,
  67 |         data.exercicios,
  68 |         data.pontosMelhoria,
  69 |         data.observacoes,
  70 |       ]
  71 |     );
  72 |   }
  73 | }
  74 | 
  75 | export async function listLessonLogs(filters: {
  76 |   candidatoId?: number;
  77 |   instrutorId?: number;
  78 | }): Promise<RowDataPacket[]> {
  79 |   const where: string[] = [];
  80 |   const params: unknown[] = [];
  81 | 
  82 |   if (filters.candidatoId) {
  83 |     where.push('a.candidato_id = ?');
  84 |     params.push(filters.candidatoId);
  85 |   }
  86 |   if (filters.instrutorId) {
  87 |     where.push('a.instrutor_id = ?');
  88 |     params.push(filters.instrutorId);
  89 |   }
  90 | 
  91 |   const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';
  92 |   return query<RowDataPacket[]>(
  93 |     `SELECT r.*,
  94 |             a.data_hora, a.duracao_minutos, a.tipo_servico, a.ponto_encontro, a.status AS agendamento_status,
  95 |             a.candidato_id, a.instrutor_id,
  96 |             uc.nome AS candidato_nome, ui.nome AS instrutor_nome,
  97 |             av.id AS avaliacao_id, av.nota AS avaliacao_nota
  98 |        FROM registros_aula r
  99 |        INNER JOIN agendamentos a ON a.id = r.agendamento_id
 100 |        INNER JOIN candidatos c ON c.id = a.candidato_id
 101 |        INNER JOIN usuarios uc ON uc.id = c.usuario_id
 102 |        INNER JOIN instrutores i ON i.id = a.instrutor_id
 103 |        INNER JOIN usuarios ui ON ui.id = i.usuario_id
 104 |        LEFT JOIN avaliacoes av ON av.agendamento_id = a.id
 105 |        ${whereClause}
 106 |       ORDER BY r.hora_inicio_real DESC`,
 107 |     params
 108 |   );
 109 | }
 110 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `mysql2/promise` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: number,`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn?: PoolConnection`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<RowDataPacket | null> {`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const sql = 'SELECT * FROM registros_aula WHERE agendamento_id = ? LIMIT 1';`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const [rows] = conn`).
- **Linha 10:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 11:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 12:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 13:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn: PoolConnection,`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: number,`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`horaInicioReal: string`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<number> {`).
- **Linha 20:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO registros_aula (agendamento_id, hora_inicio_real) VALUES (?, ?)`,`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[agendamentoId, horaInicioReal]`).
- **Linha 23:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 24:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 25:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 26:** Linha em branco para separação visual entre blocos.
- **Linha 27:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn: PoolConnection,`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data: {`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: number;`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`horaInicioReal: string;`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`horaFimReal: string;`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`exercicios: string;`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pontosMelhoria: string;`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacoes: string | null;`).
- **Linha 36:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 38:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 39:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 40:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``UPDATE registros_aula`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SET hora_inicio_real = ?,`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_fim_real = ?,`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`exercicios = ?,`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pontos_melhoria = ?,`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacoes = ?,`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`concluido_em = NOW()`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE agendamento_id = ?`,`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.horaInicioReal,`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.horaFimReal,`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.exercicios,`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.pontosMelhoria,`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.observacoes,`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.agendamentoId,`).
- **Linha 56:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 57:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else {`).
- **Linha 59:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO registros_aula`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(agendamento_id, hora_inicio_real, hora_fim_real, exercicios, pontos_melhoria, o`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, ?, NOW())`,`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.agendamentoId,`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.horaInicioReal,`).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.horaFimReal,`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.exercicios,`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.pontosMelhoria,`).
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.observacoes,`).
- **Linha 70:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 71:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 72:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 73:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 74:** Linha em branco para separação visual entre blocos.
- **Linha 75:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidatoId?: number;`).
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId?: number;`).
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}): Promise<RowDataPacket[]> {`).
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const where: string[] = [];`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const params: unknown[] = [];`).
- **Linha 81:** Linha em branco para separação visual entre blocos.
- **Linha 82:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`where.push('a.candidato_id = ?');`).
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(filters.candidatoId);`).
- **Linha 85:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 86:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`where.push('a.instrutor_id = ?');`).
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(filters.instrutorId);`).
- **Linha 89:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 90:** Linha em branco para separação visual entre blocos.
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';`).
- **Linha 92:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 93:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT r.*,`).
- **Linha 94:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`a.data_hora, a.duracao_minutos, a.tipo_servico, a.ponto_encontro, a.status AS ag`).
- **Linha 95:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`a.candidato_id, a.instrutor_id,`).
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uc.nome AS candidato_nome, ui.nome AS instrutor_nome,`).
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`av.id AS avaliacao_id, av.nota AS avaliacao_nota`).
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM registros_aula r`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN agendamentos a ON a.id = r.agendamento_id`).
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN candidatos c ON c.id = a.candidato_id`).
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN usuarios uc ON uc.id = c.usuario_id`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN instrutores i ON i.id = a.instrutor_id`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN usuarios ui ON ui.id = i.usuario_id`).
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LEFT JOIN avaliacoes av ON av.agendamento_id = a.id`).
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`${whereClause}`).
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ORDER BY r.hora_inicio_real DESC`,`).
- **Linha 107:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params`).
- **Linha 108:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 109:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 110:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/repositories/message.repository.ts`

- **Caminho completo:** `backend/src/repositories/message.repository.ts`
- **Total de linhas:** 28
- **Finalidade:** Encapsula consultas SQL parametrizadas (mysql2/promise) isolando o acesso relacional da lógica de negócio.
- **Dependências:** `mysql2/promise`, `../config/database`
- **Relação com outros arquivos:** Importado pelos serviços em `backend/src/services/` utilizando `backend/src/config/database.ts`.
- **Regras de negócio relacionadas:** US15 e RN05 (chat restrito aos participantes de agendamentos confirmados/concluídos).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 4 | `listMessagesByBooking` | Sim (`async`) | `agendamentoId: number` | `Promise<RowDataPacket[]>` |

### Código numerado

```ts
   1 | import { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
   2 | import { execute, query } from '../config/database';
   3 | 
   4 | export async function listMessagesByBooking(agendamentoId: number): Promise<RowDataPacket[]> {
   5 |   return query<RowDataPacket[]>(
   6 |     `SELECT m.id, m.agendamento_id, m.remetente_id, u.nome AS remetente_nome,
   7 |             u.perfil AS remetente_perfil, m.conteudo, m.data_envio
   8 |        FROM mensagens m
   9 |        INNER JOIN usuarios u ON u.id = m.remetente_id
  10 |       WHERE m.agendamento_id = ?
  11 |       ORDER BY m.data_envio ASC, m.id ASC`,
  12 |     [agendamentoId]
  13 |   );
  14 | }
  15 | 
  16 | export async function insertMessage(
  17 |   agendamentoId: number,
  18 |   remetenteId: number,
  19 |   conteudo: string
  20 | ): Promise<number> {
  21 |   const res: ResultSetHeader = await execute(
  22 |     `INSERT INTO mensagens (agendamento_id, remetente_id, conteudo)
  23 |      VALUES (?, ?, ?)`,
  24 |     [agendamentoId, remetenteId, conteudo]
  25 |   );
  26 |   return res.insertId;
  27 | }
  28 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `mysql2/promise` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 5:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT m.id, m.agendamento_id, m.remetente_id, u.nome AS remetente_nome,`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`u.perfil AS remetente_perfil, m.conteudo, m.data_envio`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM mensagens m`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN usuarios u ON u.id = m.remetente_id`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE m.agendamento_id = ?`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ORDER BY m.data_envio ASC, m.id ASC`,`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[agendamentoId]`).
- **Linha 13:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 14:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 15:** Linha em branco para separação visual entre blocos.
- **Linha 16:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: number,`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`remetenteId: number,`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conteudo: string`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<number> {`).
- **Linha 21:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO mensagens (agendamento_id, remetente_id, conteudo)`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?)`,`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[agendamentoId, remetenteId, conteudo]`).
- **Linha 25:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 26:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 27:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 28:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/repositories/payment.repository.ts`

- **Caminho completo:** `backend/src/repositories/payment.repository.ts`
- **Total de linhas:** 118
- **Finalidade:** Encapsula consultas SQL parametrizadas (mysql2/promise) isolando o acesso relacional da lógica de negócio.
- **Dependências:** `mysql2/promise`, `../config/database`
- **Relação com outros arquivos:** Importado pelos serviços em `backend/src/services/` utilizando `backend/src/config/database.ts`.
- **Regras de negócio relacionadas:** RN04 (pagamento demonstrativo via MockPaymentProvider com idempotência e cálculo no servidor).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 101 | `getInstructorFinancialSummary` | Sim (`async`) | `instrutorId: number` | `Promise<RowDataPacket>` |

### Código numerado

```ts
   1 | import { PoolConnection, ResultSetHeader, RowDataPacket } from 'mysql2/promise';
   2 | import { query } from '../config/database';
   3 | 
   4 | const BASE_PAYMENT_SELECT = `
   5 |   SELECT p.*,
   6 |          a.data_hora AS agendamento_data_hora, a.status AS agendamento_status,
   7 |          a.tipo_servico, a.duracao_minutos, a.candidato_id, a.instrutor_id,
   8 |          uc.nome AS candidato_nome, ui.nome AS instrutor_nome
   9 |     FROM pagamentos p
  10 |     INNER JOIN agendamentos a ON a.id = p.agendamento_id
  11 |     INNER JOIN candidatos c ON c.id = a.candidato_id
  12 |     INNER JOIN usuarios uc ON uc.id = c.usuario_id
  13 |     INNER JOIN instrutores i ON i.id = a.instrutor_id
  14 |     INNER JOIN usuarios ui ON ui.id = i.usuario_id
  15 | `;
  16 | 
  17 | export async function listPayments(filters: {
  18 |   candidatoId?: number;
  19 |   instrutorId?: number;
  20 |   status?: string;
  21 | }): Promise<RowDataPacket[]> {
  22 |   const where: string[] = [];
  23 |   const params: unknown[] = [];
  24 | 
  25 |   if (filters.candidatoId) {
  26 |     where.push('a.candidato_id = ?');
  27 |     params.push(filters.candidatoId);
  28 |   }
  29 |   if (filters.instrutorId) {
  30 |     where.push('a.instrutor_id = ?');
  31 |     params.push(filters.instrutorId);
  32 |   }
  33 |   if (filters.status) {
  34 |     where.push('p.status = ?');
  35 |     params.push(filters.status);
  36 |   }
  37 | 
  38 |   const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';
  39 |   return query<RowDataPacket[]>(
  40 |     `${BASE_PAYMENT_SELECT}
  41 |      ${whereClause}
  42 |      ORDER BY p.criado_em DESC`,
  43 |     params
  44 |   );
  45 | }
  46 | 
  47 | export async function findPaymentById(
  48 |   id: number,
  49 |   conn?: PoolConnection
  50 | ): Promise<RowDataPacket | null> {
  51 |   const sql = `${BASE_PAYMENT_SELECT} WHERE p.id = ? LIMIT 1`;
  52 |   const [rows] = conn
  53 |     ? await conn.execute<RowDataPacket[]>(sql, [id])
  54 |     : [await query<RowDataPacket[]>(sql, [id])];
  55 |   return rows[0] ?? null;
  56 | }
  57 | 
  58 | export async function findPaymentByBookingId(
  59 |   agendamentoId: number,
  60 |   conn?: PoolConnection
  61 | ): Promise<RowDataPacket | null> {
  62 |   const sql = 'SELECT * FROM pagamentos WHERE agendamento_id = ? LIMIT 1';
  63 |   const [rows] = conn
  64 |     ? await conn.execute<RowDataPacket[]>(sql, [agendamentoId])
  65 |     : [await query<RowDataPacket[]>(sql, [agendamentoId])];
  66 |   return rows[0] ?? null;
  67 | }
  68 | 
  69 | export async function insertPayment(
  70 |   conn: PoolConnection,
  71 |   data: {
  72 |     agendamentoId: number;
  73 |     valorTotal: string;
  74 |     taxaPlataforma: string;
  75 |     valorLiquido: string;
  76 |     percentualTaxa: string;
  77 |     meioPagamento: string;
  78 |     provedor: string;
  79 |     transacaoExternaId: string;
  80 |   }
  81 | ): Promise<number> {
  82 |   const [res] = await conn.execute<ResultSetHeader>(
  83 |     `INSERT INTO pagamentos
  84 |        (agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,
  85 |         meio_pagamento, status, provedor, transacao_externa_id, demonstrativo)
  86 |      VALUES (?, ?, ?, ?, ?, ?, 'AGUARDANDO_CONFIRMACAO', ?, ?, 1)`,
  87 |     [
  88 |       data.agendamentoId,
  89 |       data.valorTotal,
  90 |       data.taxaPlataforma,
  91 |       data.valorLiquido,
  92 |       data.percentualTaxa,
  93 |       data.meioPagamento,
  94 |       data.provedor,
  95 |       data.transacaoExternaId,
  96 |     ]
  97 |   );
  98 |   return res.insertId;
  99 | }
 100 | 
 101 | export async function getInstructorFinancialSummary(instrutorId: number): Promise<RowDataPacket> {
 102 |   const rows = await query<RowDataPacket[]>(
 103 |     `SELECT
 104 |         COALESCE(SUM(CASE WHEN p.status = 'CONFIRMADO' THEN p.valor_total ELSE 0 END), 0.00) AS receita_bruta,
 105 |         COALESCE(SUM(CASE WHEN p.status = 'CONFIRMADO' THEN p.taxa_plataforma ELSE 0 END), 0.00) AS total_taxas,
 106 |         COALESCE(SUM(CASE WHEN p.status = 'CONFIRMADO' THEN p.valor_liquido ELSE 0 END), 0.00) AS valor_liquido,
 107 |         COALESCE(SUM(CASE WHEN p.status = 'AGUARDANDO_CONFIRMACAO' THEN p.valor_total ELSE 0 END), 0.00) AS total_pendente,
 108 |         COALESCE(SUM(CASE WHEN p.status = 'CONFIRMADO' THEN 1 ELSE 0 END), 0) AS qtd_confirmados,
 109 |         COALESCE(SUM(CASE WHEN p.status = 'AGUARDANDO_CONFIRMACAO' THEN 1 ELSE 0 END), 0) AS qtd_pendentes,
 110 |         COALESCE(SUM(CASE WHEN p.status = 'RECUSADO' THEN 1 ELSE 0 END), 0) AS qtd_recusados
 111 |        FROM pagamentos p
 112 |        INNER JOIN agendamentos a ON a.id = p.agendamento_id
 113 |       WHERE a.instrutor_id = ?`,
 114 |     [instrutorId]
 115 |   );
 116 |   return rows[0];
 117 | }
 118 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `mysql2/promise` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const BASE_PAYMENT_SELECT = ``).
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SELECT p.*,`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`a.data_hora AS agendamento_data_hora, a.status AS agendamento_status,`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`a.tipo_servico, a.duracao_minutos, a.candidato_id, a.instrutor_id,`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uc.nome AS candidato_nome, ui.nome AS instrutor_nome`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM pagamentos p`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN agendamentos a ON a.id = p.agendamento_id`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN candidatos c ON c.id = a.candidato_id`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN usuarios uc ON uc.id = c.usuario_id`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN instrutores i ON i.id = a.instrutor_id`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN usuarios ui ON ui.id = i.usuario_id`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``;`).
- **Linha 16:** Linha em branco para separação visual entre blocos.
- **Linha 17:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidatoId?: number;`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId?: number;`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status?: string;`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}): Promise<RowDataPacket[]> {`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const where: string[] = [];`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const params: unknown[] = [];`).
- **Linha 24:** Linha em branco para separação visual entre blocos.
- **Linha 25:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`where.push('a.candidato_id = ?');`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(filters.candidatoId);`).
- **Linha 28:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 29:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`where.push('a.instrutor_id = ?');`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(filters.instrutorId);`).
- **Linha 32:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 33:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`where.push('p.status = ?');`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(filters.status);`).
- **Linha 36:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 37:** Linha em branco para separação visual entre blocos.
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';`).
- **Linha 39:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``${BASE_PAYMENT_SELECT}`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`${whereClause}`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ORDER BY p.criado_em DESC`,`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params`).
- **Linha 44:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 45:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 46:** Linha em branco para separação visual entre blocos.
- **Linha 47:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number,`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn?: PoolConnection`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<RowDataPacket | null> {`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const sql = `${BASE_PAYMENT_SELECT} WHERE p.id = ? LIMIT 1`;`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const [rows] = conn`).
- **Linha 53:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 54:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 55:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 56:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 57:** Linha em branco para separação visual entre blocos.
- **Linha 58:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: number,`).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn?: PoolConnection`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<RowDataPacket | null> {`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const sql = 'SELECT * FROM pagamentos WHERE agendamento_id = ? LIMIT 1';`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const [rows] = conn`).
- **Linha 64:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 65:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 66:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 67:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 68:** Linha em branco para separação visual entre blocos.
- **Linha 69:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn: PoolConnection,`).
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data: {`).
- **Linha 72:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: number;`).
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`valorTotal: string;`).
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`taxaPlataforma: string;`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`valorLiquido: string;`).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`percentualTaxa: string;`).
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meioPagamento: string;`).
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`provedor: string;`).
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`transacaoExternaId: string;`).
- **Linha 80:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<number> {`).
- **Linha 82:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO pagamentos`).
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,`).
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meio_pagamento, status, provedor, transacao_externa_id, demonstrativo)`).
- **Linha 86:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, ?, 'AGUARDANDO_CONFIRMACAO', ?, ?, 1)`,`).
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.agendamentoId,`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.valorTotal,`).
- **Linha 90:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.taxaPlataforma,`).
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.valorLiquido,`).
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.percentualTaxa,`).
- **Linha 93:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.meioPagamento,`).
- **Linha 94:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.provedor,`).
- **Linha 95:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.transacaoExternaId,`).
- **Linha 96:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 97:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 98:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 99:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 100:** Linha em branco para separação visual entre blocos.
- **Linha 101:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 102:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT`).
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`COALESCE(SUM(CASE WHEN p.status = 'CONFIRMADO' THEN p.valor_total ELSE 0 END), 0`).
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`COALESCE(SUM(CASE WHEN p.status = 'CONFIRMADO' THEN p.taxa_plataforma ELSE 0 END`).
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`COALESCE(SUM(CASE WHEN p.status = 'CONFIRMADO' THEN p.valor_liquido ELSE 0 END),`).
- **Linha 107:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`COALESCE(SUM(CASE WHEN p.status = 'AGUARDANDO_CONFIRMACAO' THEN p.valor_total EL`).
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`COALESCE(SUM(CASE WHEN p.status = 'CONFIRMADO' THEN 1 ELSE 0 END), 0) AS qtd_con`).
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`COALESCE(SUM(CASE WHEN p.status = 'AGUARDANDO_CONFIRMACAO' THEN 1 ELSE 0 END), 0`).
- **Linha 110:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`COALESCE(SUM(CASE WHEN p.status = 'RECUSADO' THEN 1 ELSE 0 END), 0) AS qtd_recus`).
- **Linha 111:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM pagamentos p`).
- **Linha 112:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN agendamentos a ON a.id = p.agendamento_id`).
- **Linha 113:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE a.instrutor_id = ?`,`).
- **Linha 114:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[instrutorId]`).
- **Linha 115:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 116:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 117:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 118:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/repositories/review.repository.ts`

- **Caminho completo:** `backend/src/repositories/review.repository.ts`
- **Total de linhas:** 73
- **Finalidade:** Encapsula consultas SQL parametrizadas (mysql2/promise) isolando o acesso relacional da lógica de negócio.
- **Dependências:** `mysql2/promise`, `../config/database`
- **Relação com outros arquivos:** Importado pelos serviços em `backend/src/services/` utilizando `backend/src/config/database.ts`.
- **Regras de negócio relacionadas:** RN06 (avaliação apenas após aula concluída, 1 por agendamento, recálculo de média).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 46 | `listReviewsByInstructor` | Sim (`async`) | `instrutorId: number` | `Promise<RowDataPacket[]>` |
| 60 | `listReviewsByCandidate` | Sim (`async`) | `candidatoId: number` | `Promise<RowDataPacket[]>` |

### Código numerado

```ts
   1 | import { PoolConnection, ResultSetHeader, RowDataPacket } from 'mysql2/promise';
   2 | import { query } from '../config/database';
   3 | 
   4 | export async function findReviewByBookingId(
   5 |   agendamentoId: number,
   6 |   conn?: PoolConnection
   7 | ): Promise<RowDataPacket | null> {
   8 |   const sql = 'SELECT * FROM avaliacoes WHERE agendamento_id = ? LIMIT 1';
   9 |   const [rows] = conn
  10 |     ? await conn.execute<RowDataPacket[]>(sql, [agendamentoId])
  11 |     : [await query<RowDataPacket[]>(sql, [agendamentoId])];
  12 |   return rows[0] ?? null;
  13 | }
  14 | 
  15 | export async function insertReview(
  16 |   conn: PoolConnection,
  17 |   data: {
  18 |     agendamentoId: number;
  19 |     candidatoId: number;
  20 |     instrutorId: number;
  21 |     nota: number;
  22 |     comentario: string;
  23 |   }
  24 | ): Promise<number> {
  25 |   const [res] = await conn.execute<ResultSetHeader>(
  26 |     `INSERT INTO avaliacoes (agendamento_id, candidato_id, instrutor_id, nota, comentario)
  27 |      VALUES (?, ?, ?, ?, ?)`,
  28 |     [data.agendamentoId, data.candidatoId, data.instrutorId, data.nota, data.comentario]
  29 |   );
  30 |   return res.insertId;
  31 | }
  32 | 
  33 | export async function recalculateInstructorRating(
  34 |   conn: PoolConnection,
  35 |   instrutorId: number
  36 | ): Promise<void> {
  37 |   await conn.execute(
  38 |     `UPDATE instrutores
  39 |         SET nota_media = COALESCE((SELECT ROUND(AVG(nota), 2) FROM avaliacoes WHERE instrutor_id = ?), 0.00),
  40 |             total_avaliacoes = (SELECT COUNT(*) FROM avaliacoes WHERE instrutor_id = ?)
  41 |       WHERE id = ?`,
  42 |     [instrutorId, instrutorId, instrutorId]
  43 |   );
  44 | }
  45 | 
  46 | export async function listReviewsByInstructor(instrutorId: number): Promise<RowDataPacket[]> {
  47 |   return query<RowDataPacket[]>(
  48 |     `SELECT av.id, av.agendamento_id, av.nota, av.comentario, av.criado_em,
  49 |             u.nome AS candidato_nome, a.tipo_servico
  50 |        FROM avaliacoes av
  51 |        INNER JOIN candidatos c ON c.id = av.candidato_id
  52 |        INNER JOIN usuarios u ON u.id = c.usuario_id
  53 |        INNER JOIN agendamentos a ON a.id = av.agendamento_id
  54 |       WHERE av.instrutor_id = ?
  55 |       ORDER BY av.criado_em DESC`,
  56 |     [instrutorId]
  57 |   );
  58 | }
  59 | 
  60 | export async function listReviewsByCandidate(candidatoId: number): Promise<RowDataPacket[]> {
  61 |   return query<RowDataPacket[]>(
  62 |     `SELECT av.id, av.agendamento_id, av.nota, av.comentario, av.criado_em,
  63 |             u.nome AS instrutor_nome, a.tipo_servico, a.data_hora
  64 |        FROM avaliacoes av
  65 |        INNER JOIN instrutores i ON i.id = av.instrutor_id
  66 |        INNER JOIN usuarios u ON u.id = i.usuario_id
  67 |        INNER JOIN agendamentos a ON a.id = av.agendamento_id
  68 |       WHERE av.candidato_id = ?
  69 |       ORDER BY av.criado_em DESC`,
  70 |     [candidatoId]
  71 |   );
  72 | }
  73 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `mysql2/promise` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: number,`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn?: PoolConnection`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<RowDataPacket | null> {`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const sql = 'SELECT * FROM avaliacoes WHERE agendamento_id = ? LIMIT 1';`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const [rows] = conn`).
- **Linha 10:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 11:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 12:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 13:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn: PoolConnection,`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data: {`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId: number;`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidatoId: number;`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number;`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nota: number;`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`comentario: string;`).
- **Linha 23:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<number> {`).
- **Linha 25:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO avaliacoes (agendamento_id, candidato_id, instrutor_id, nota, comen`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?)`,`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[data.agendamentoId, data.candidatoId, data.instrutorId, data.nota, data.comenta`).
- **Linha 29:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 30:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 31:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 32:** Linha em branco para separação visual entre blocos.
- **Linha 33:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn: PoolConnection,`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 37:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``UPDATE instrutores`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SET nota_media = COALESCE((SELECT ROUND(AVG(nota), 2) FROM avaliacoes WHERE inst`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`total_avaliacoes = (SELECT COUNT(*) FROM avaliacoes WHERE instrutor_id = ?)`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE id = ?`,`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[instrutorId, instrutorId, instrutorId]`).
- **Linha 43:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 44:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 45:** Linha em branco para separação visual entre blocos.
- **Linha 46:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 47:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT av.id, av.agendamento_id, av.nota, av.comentario, av.criado_em,`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`u.nome AS candidato_nome, a.tipo_servico`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM avaliacoes av`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN candidatos c ON c.id = av.candidato_id`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN usuarios u ON u.id = c.usuario_id`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN agendamentos a ON a.id = av.agendamento_id`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE av.instrutor_id = ?`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ORDER BY av.criado_em DESC`,`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[instrutorId]`).
- **Linha 57:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 58:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 59:** Linha em branco para separação visual entre blocos.
- **Linha 60:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 61:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT av.id, av.agendamento_id, av.nota, av.comentario, av.criado_em,`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`u.nome AS instrutor_nome, a.tipo_servico, a.data_hora`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM avaliacoes av`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN instrutores i ON i.id = av.instrutor_id`).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN usuarios u ON u.id = i.usuario_id`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`INNER JOIN agendamentos a ON a.id = av.agendamento_id`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE av.candidato_id = ?`).
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ORDER BY av.criado_em DESC`,`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[candidatoId]`).
- **Linha 71:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 72:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 73:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/repositories/user.repository.ts`

- **Caminho completo:** `backend/src/repositories/user.repository.ts`
- **Total de linhas:** 176
- **Finalidade:** Encapsula consultas SQL parametrizadas (mysql2/promise) isolando o acesso relacional da lógica de negócio.
- **Dependências:** `mysql2/promise`, `../config/database`, `../config/constants`
- **Relação com outros arquivos:** Importado pelos serviços em `backend/src/services/` utilizando `backend/src/config/database.ts`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 35 | `findFullProfileByUserId` | Sim (`async`) | `userId: number` | `Promise<RowDataPacket \| null>` |
| 162 | `listAllUsersAdmin` | Sim (`async`) | `perfil?: string` | `Promise<RowDataPacket[]>` |

### Código numerado

```ts
   1 | import { PoolConnection, ResultSetHeader, RowDataPacket } from 'mysql2/promise';
   2 | import { execute, query } from '../config/database';
   3 | import { PerfilUsuario } from '../config/constants';
   4 | 
   5 | export interface UserWithPasswordRow extends RowDataPacket {
   6 |   id: number;
   7 |   nome: string;
   8 |   email: string;
   9 |   senha_hash: string;
  10 |   telefone: string;
  11 |   municipio: string;
  12 |   uf: string;
  13 |   perfil: PerfilUsuario;
  14 |   status_conta: 'ATIVO' | 'INATIVO' | 'SUSPENSO';
  15 |   candidato_id: number | null;
  16 |   instrutor_id: number | null;
  17 | }
  18 | 
  19 | export async function findUserByEmailWithPassword(
  20 |   email: string
  21 | ): Promise<UserWithPasswordRow | null> {
  22 |   const rows = await query<UserWithPasswordRow[]>(
  23 |     `SELECT u.id, u.nome, u.email, u.senha_hash, u.telefone, u.municipio, u.uf,
  24 |             u.perfil, u.status_conta, c.id AS candidato_id, i.id AS instrutor_id
  25 |        FROM usuarios u
  26 |        LEFT JOIN candidatos c ON c.usuario_id = u.id
  27 |        LEFT JOIN instrutores i ON i.usuario_id = u.id
  28 |       WHERE u.email = ?
  29 |       LIMIT 1`,
  30 |     [email]
  31 |   );
  32 |   return rows[0] ?? null;
  33 | }
  34 | 
  35 | export async function findFullProfileByUserId(userId: number): Promise<RowDataPacket | null> {
  36 |   const rows = await query<RowDataPacket[]>(
  37 |     `SELECT u.id, u.nome, u.email, u.telefone, u.municipio, u.uf, u.perfil, u.status_conta,
  38 |             u.criado_em,
  39 |             c.id AS candidato_id, c.objetivo, c.categoria,
  40 |             i.id AS instrutor_id, i.status_validacao, i.preco_hora, i.nota_media,
  41 |             i.total_avaliacoes, i.regiao_atuacao, i.bio, i.autorizacao_numero,
  42 |             i.autorizacao_validade, i.justificativa_validacao, i.aceita_solicitacoes,
  43 |             i.atende_sem_veiculo, i.latitude, i.longitude
  44 |        FROM usuarios u
  45 |        LEFT JOIN candidatos c ON c.usuario_id = u.id
  46 |        LEFT JOIN instrutores i ON i.usuario_id = u.id
  47 |       WHERE u.id = ?
  48 |       LIMIT 1`,
  49 |     [userId]
  50 |   );
  51 |   return rows[0] ?? null;
  52 | }
  53 | 
  54 | export async function createUser(
  55 |   conn: PoolConnection,
  56 |   data: {
  57 |     nome: string;
  58 |     email: string;
  59 |     senhaHash: string;
  60 |     telefone: string;
  61 |     municipio: string;
  62 |     uf: string;
  63 |     perfil: 'CANDIDATO' | 'INSTRUTOR';
  64 |   }
  65 | ): Promise<number> {
  66 |   const [res] = await conn.execute<ResultSetHeader>(
  67 |     `INSERT INTO usuarios (nome, email, senha_hash, telefone, municipio, uf, perfil, status_conta)
  68 |      VALUES (?, ?, ?, ?, ?, ?, ?, 'ATIVO')`,
  69 |     [data.nome, data.email, data.senhaHash, data.telefone, data.municipio, data.uf, data.perfil]
  70 |   );
  71 |   return res.insertId;
  72 | }
  73 | 
  74 | export async function createCandidateProfile(
  75 |   conn: PoolConnection,
  76 |   usuarioId: number,
  77 |   objetivo: string,
  78 |   categoria: string
  79 | ): Promise<number> {
  80 |   const [res] = await conn.execute<ResultSetHeader>(
  81 |     `INSERT INTO candidatos (usuario_id, objetivo, categoria) VALUES (?, ?, ?)`,
  82 |     [usuarioId, objetivo, categoria]
  83 |   );
  84 |   return res.insertId;
  85 | }
  86 | 
  87 | export async function createInstructorProfile(
  88 |   conn: PoolConnection,
  89 |   usuarioId: number,
  90 |   data: {
  91 |     precoHora: number;
  92 |     regiaoAtuacao: string;
  93 |     bio: string | null;
  94 |     autorizacaoNumero: string | null;
  95 |     autorizacaoValidade: string | null;
  96 |   }
  97 | ): Promise<number> {
  98 |   const [res] = await conn.execute<ResultSetHeader>(
  99 |     `INSERT INTO instrutores
 100 |        (usuario_id, status_validacao, preco_hora, regiao_atuacao, bio, autorizacao_numero, autorizacao_validade)
 101 |      VALUES (?, 'PENDENTE', ?, ?, ?, ?, ?)`,
 102 |     [
 103 |       usuarioId,
 104 |       data.precoHora,
 105 |       data.regiaoAtuacao,
 106 |       data.bio,
 107 |       data.autorizacaoNumero,
 108 |       data.autorizacaoValidade,
 109 |     ]
 110 |   );
 111 |   return res.insertId;
 112 | }
 113 | 
 114 | export async function updateUserBasic(
 115 |   userId: number,
 116 |   fields: { nome?: string; telefone?: string; municipio?: string; uf?: string }
 117 | ): Promise<void> {
 118 |   const sets: string[] = [];
 119 |   const params: unknown[] = [];
 120 | 
 121 |   if (fields.nome !== undefined) {
 122 |     sets.push('nome = ?');
 123 |     params.push(fields.nome);
 124 |   }
 125 |   if (fields.telefone !== undefined) {
 126 |     sets.push('telefone = ?');
 127 |     params.push(fields.telefone);
 128 |   }
 129 |   if (fields.municipio !== undefined) {
 130 |     sets.push('municipio = ?');
 131 |     params.push(fields.municipio);
 132 |   }
 133 |   if (fields.uf !== undefined) {
 134 |     sets.push('uf = ?');
 135 |     params.push(fields.uf);
 136 |   }
 137 | 
 138 |   if (sets.length === 0) return;
 139 |   params.push(userId);
 140 |   await execute(`UPDATE usuarios SET ${sets.join(', ')} WHERE id = ?`, params);
 141 | }
 142 | 
 143 | export async function updateCandidateFields(
 144 |   usuarioId: number,
 145 |   fields: { objetivo?: string; categoria?: string }
 146 | ): Promise<void> {
 147 |   const sets: string[] = [];
 148 |   const params: unknown[] = [];
 149 |   if (fields.objetivo !== undefined) {
 150 |     sets.push('objetivo = ?');
 151 |     params.push(fields.objetivo);
 152 |   }
 153 |   if (fields.categoria !== undefined) {
 154 |     sets.push('categoria = ?');
 155 |     params.push(fields.categoria);
 156 |   }
 157 |   if (sets.length === 0) return;
 158 |   params.push(usuarioId);
 159 |   await execute(`UPDATE candidatos SET ${sets.join(', ')} WHERE usuario_id = ?`, params);
 160 | }
 161 | 
 162 | export async function listAllUsersAdmin(perfil?: string): Promise<RowDataPacket[]> {
 163 |   const where = perfil ? 'WHERE u.perfil = ?' : '';
 164 |   const params = perfil ? [perfil] : [];
 165 |   return query<RowDataPacket[]>(
 166 |     `SELECT u.id, u.nome, u.email, u.telefone, u.municipio, u.uf, u.perfil, u.status_conta,
 167 |             u.criado_em, c.objetivo, c.categoria, i.status_validacao, i.preco_hora, i.nota_media
 168 |        FROM usuarios u
 169 |        LEFT JOIN candidatos c ON c.usuario_id = u.id
 170 |        LEFT JOIN instrutores i ON i.usuario_id = u.id
 171 |        ${where}
 172 |       ORDER BY u.criado_em DESC`,
 173 |     params
 174 |   );
 175 | }
 176 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `mysql2/promise` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../config/constants` para uso neste arquivo.
- **Linha 4:** Linha em branco para separação visual entre blocos.
- **Linha 5:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number;`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: string;`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: string;`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`senha_hash: string;`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: string;`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: string;`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: string;`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: PerfilUsuario;`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_conta: 'ATIVO' | 'INATIVO' | 'SUSPENSO';`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidato_id: number | null;`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_id: number | null;`).
- **Linha 17:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 18:** Linha em branco para separação visual entre blocos.
- **Linha 19:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: string`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<UserWithPasswordRow | null> {`).
- **Linha 22:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT u.id, u.nome, u.email, u.senha_hash, u.telefone, u.municipio, u.uf,`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`u.perfil, u.status_conta, c.id AS candidato_id, i.id AS instrutor_id`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM usuarios u`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LEFT JOIN candidatos c ON c.usuario_id = u.id`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LEFT JOIN instrutores i ON i.usuario_id = u.id`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE u.email = ?`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LIMIT 1`,`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[email]`).
- **Linha 31:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 32:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 33:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 34:** Linha em branco para separação visual entre blocos.
- **Linha 35:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 36:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT u.id, u.nome, u.email, u.telefone, u.municipio, u.uf, u.perfil, u.status`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`u.criado_em,`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`c.id AS candidato_id, c.objetivo, c.categoria,`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`i.id AS instrutor_id, i.status_validacao, i.preco_hora, i.nota_media,`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`i.total_avaliacoes, i.regiao_atuacao, i.bio, i.autorizacao_numero,`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`i.autorizacao_validade, i.justificativa_validacao, i.aceita_solicitacoes,`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`i.atende_sem_veiculo, i.latitude, i.longitude`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM usuarios u`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LEFT JOIN candidatos c ON c.usuario_id = u.id`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LEFT JOIN instrutores i ON i.usuario_id = u.id`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE u.id = ?`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LIMIT 1`,`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[userId]`).
- **Linha 50:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 51:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 52:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 53:** Linha em branco para separação visual entre blocos.
- **Linha 54:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn: PoolConnection,`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data: {`).
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: string;`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: string;`).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`senhaHash: string;`).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: string;`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: string;`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: string;`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: 'CANDIDATO' | 'INSTRUTOR';`).
- **Linha 64:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<number> {`).
- **Linha 66:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO usuarios (nome, email, senha_hash, telefone, municipio, uf, perfil,`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, ?, ?, 'ATIVO')`,`).
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[data.nome, data.email, data.senhaHash, data.telefone, data.municipio, data.uf, `).
- **Linha 70:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 71:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 72:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 73:** Linha em branco para separação visual entre blocos.
- **Linha 74:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn: PoolConnection,`).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`usuarioId: number,`).
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`objetivo: string,`).
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`categoria: string`).
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<number> {`).
- **Linha 80:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO candidatos (usuario_id, objetivo, categoria) VALUES (?, ?, ?)`,`).
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[usuarioId, objetivo, categoria]`).
- **Linha 83:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 84:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 85:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 86:** Linha em branco para separação visual entre blocos.
- **Linha 87:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn: PoolConnection,`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`usuarioId: number,`).
- **Linha 90:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data: {`).
- **Linha 91:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`precoHora: number;`).
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiaoAtuacao: string;`).
- **Linha 93:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bio: string | null;`).
- **Linha 94:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacaoNumero: string | null;`).
- **Linha 95:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacaoValidade: string | null;`).
- **Linha 96:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<number> {`).
- **Linha 98:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO instrutores`).
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(usuario_id, status_validacao, preco_hora, regiao_atuacao, bio, autorizacao_nume`).
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, 'PENDENTE', ?, ?, ?, ?, ?)`,`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`usuarioId,`).
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.precoHora,`).
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.regiaoAtuacao,`).
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.bio,`).
- **Linha 107:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.autorizacaoNumero,`).
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data.autorizacaoValidade,`).
- **Linha 109:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 110:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 111:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 112:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 113:** Linha em branco para separação visual entre blocos.
- **Linha 114:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`userId: number,`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fields: { nome?: string; telefone?: string; municipio?: string; uf?: string }`).
- **Linha 117:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 118:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const sets: string[] = [];`).
- **Linha 119:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const params: unknown[] = [];`).
- **Linha 120:** Linha em branco para separação visual entre blocos.
- **Linha 121:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`sets.push('nome = ?');`).
- **Linha 123:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(fields.nome);`).
- **Linha 124:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 125:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 126:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`sets.push('telefone = ?');`).
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(fields.telefone);`).
- **Linha 128:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 129:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 130:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`sets.push('municipio = ?');`).
- **Linha 131:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(fields.municipio);`).
- **Linha 132:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 133:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 134:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`sets.push('uf = ?');`).
- **Linha 135:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(fields.uf);`).
- **Linha 136:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 137:** Linha em branco para separação visual entre blocos.
- **Linha 138:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 139:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(userId);`).
- **Linha 140:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 141:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 142:** Linha em branco para separação visual entre blocos.
- **Linha 143:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`usuarioId: number,`).
- **Linha 145:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fields: { objetivo?: string; categoria?: string }`).
- **Linha 146:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 147:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const sets: string[] = [];`).
- **Linha 148:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const params: unknown[] = [];`).
- **Linha 149:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 150:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`sets.push('objetivo = ?');`).
- **Linha 151:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(fields.objetivo);`).
- **Linha 152:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 153:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 154:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`sets.push('categoria = ?');`).
- **Linha 155:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(fields.categoria);`).
- **Linha 156:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 157:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(usuarioId);`).
- **Linha 159:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 160:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 161:** Linha em branco para separação visual entre blocos.
- **Linha 162:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 163:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const where = perfil ? 'WHERE u.perfil = ?' : '';`).
- **Linha 164:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const params = perfil ? [perfil] : [];`).
- **Linha 165:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 166:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT u.id, u.nome, u.email, u.telefone, u.municipio, u.uf, u.perfil, u.status`).
- **Linha 167:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`u.criado_em, c.objetivo, c.categoria, i.status_validacao, i.preco_hora, i.nota_m`).
- **Linha 168:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM usuarios u`).
- **Linha 169:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LEFT JOIN candidatos c ON c.usuario_id = u.id`).
- **Linha 170:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LEFT JOIN instrutores i ON i.usuario_id = u.id`).
- **Linha 171:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`${where}`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ORDER BY u.criado_em DESC`,`).
- **Linha 173:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params`).
- **Linha 174:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 175:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 176:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/repositories/vehicle.repository.ts`

- **Caminho completo:** `backend/src/repositories/vehicle.repository.ts`
- **Total de linhas:** 68
- **Finalidade:** Encapsula consultas SQL parametrizadas (mysql2/promise) isolando o acesso relacional da lógica de negócio.
- **Dependências:** `mysql2/promise`, `../config/database`
- **Relação com outros arquivos:** Importado pelos serviços em `backend/src/services/` utilizando `backend/src/config/database.ts`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 4 | `listVehiclesByInstructor` | Sim (`async`) | `instrutorId: number` | `Promise<RowDataPacket[]>` |
| 14 | `findVehicleById` | Sim (`async`) | `id: number` | `Promise<RowDataPacket \| null>` |
| 54 | `countActiveBookingsForVehicle` | Sim (`async`) | `vehicleId: number` | `Promise<number>` |
| 65 | `deleteVehicle` | Sim (`async`) | `id: number` | `Promise<void>` |

### Código numerado

```ts
   1 | import { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
   2 | import { execute, query } from '../config/database';
   3 | 
   4 | export async function listVehiclesByInstructor(instrutorId: number): Promise<RowDataPacket[]> {
   5 |   return query<RowDataPacket[]>(
   6 |     `SELECT id, instrutor_id, modelo, ano, placa, cambio, documento_info, ativo, criado_em
   7 |        FROM veiculos
   8 |       WHERE instrutor_id = ?
   9 |       ORDER BY ativo DESC, id DESC`,
  10 |     [instrutorId]
  11 |   );
  12 | }
  13 | 
  14 | export async function findVehicleById(id: number): Promise<RowDataPacket | null> {
  15 |   const rows = await query<RowDataPacket[]>(
  16 |     `SELECT id, instrutor_id, modelo, ano, placa, cambio, documento_info, ativo
  17 |        FROM veiculos WHERE id = ? LIMIT 1`,
  18 |     [id]
  19 |   );
  20 |   return rows[0] ?? null;
  21 | }
  22 | 
  23 | export async function createVehicle(
  24 |   instrutorId: number,
  25 |   data: { modelo: string; ano: number; placa: string; cambio: string; documento_info?: string }
  26 | ): Promise<number> {
  27 |   const res: ResultSetHeader = await execute(
  28 |     `INSERT INTO veiculos (instrutor_id, modelo, ano, placa, cambio, documento_info, ativo)
  29 |      VALUES (?, ?, ?, ?, ?, ?, 1)`,
  30 |     [instrutorId, data.modelo, data.ano, data.placa, data.cambio, data.documento_info || null]
  31 |   );
  32 |   return res.insertId;
  33 | }
  34 | 
  35 | export async function updateVehicle(
  36 |   id: number,
  37 |   fields: Record<string, unknown>
  38 | ): Promise<void> {
  39 |   const allowed = ['modelo', 'ano', 'placa', 'cambio', 'documento_info', 'ativo'];
  40 |   const sets: string[] = [];
  41 |   const params: unknown[] = [];
  42 | 
  43 |   for (const key of allowed) {
  44 |     if (fields[key] !== undefined) {
  45 |       sets.push(`${key} = ?`);
  46 |       params.push(fields[key]);
  47 |     }
  48 |   }
  49 |   if (sets.length === 0) return;
  50 |   params.push(id);
  51 |   await execute(`UPDATE veiculos SET ${sets.join(', ')} WHERE id = ?`, params);
  52 | }
  53 | 
  54 | export async function countActiveBookingsForVehicle(vehicleId: number): Promise<number> {
  55 |   const rows = await query<RowDataPacket[]>(
  56 |     `SELECT COUNT(*) AS total
  57 |        FROM agendamentos
  58 |       WHERE veiculo_id = ?
  59 |         AND status IN ('SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO')`,
  60 |     [vehicleId]
  61 |   );
  62 |   return Number(rows[0]?.total || 0);
  63 | }
  64 | 
  65 | export async function deleteVehicle(id: number): Promise<void> {
  66 |   await execute('DELETE FROM veiculos WHERE id = ?', [id]);
  67 | }
  68 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `mysql2/promise` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 5:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT id, instrutor_id, modelo, ano, placa, cambio, documento_info, ativo, cri`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM veiculos`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE instrutor_id = ?`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ORDER BY ativo DESC, id DESC`,`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[instrutorId]`).
- **Linha 11:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 12:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 13:** Linha em branco para separação visual entre blocos.
- **Linha 14:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 15:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT id, instrutor_id, modelo, ano, placa, cambio, documento_info, ativo`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM veiculos WHERE id = ? LIMIT 1`,`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[id]`).
- **Linha 19:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 20:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 21:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 22:** Linha em branco para separação visual entre blocos.
- **Linha 23:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number,`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data: { modelo: string; ano: number; placa: string; cambio: string; documento_in`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<number> {`).
- **Linha 27:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO veiculos (instrutor_id, modelo, ano, placa, cambio, documento_info,`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, ?, 1)`,`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[instrutorId, data.modelo, data.ano, data.placa, data.cambio, data.documento_inf`).
- **Linha 31:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 32:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 33:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 34:** Linha em branco para separação visual entre blocos.
- **Linha 35:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number,`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fields: Record<string, unknown>`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const allowed = ['modelo', 'ano', 'placa', 'cambio', 'documento_info', 'ativo'];`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const sets: string[] = [];`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const params: unknown[] = [];`).
- **Linha 42:** Linha em branco para separação visual entre blocos.
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (const key of allowed) {`).
- **Linha 44:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`sets.push(`${key} = ?`);`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(fields[key]);`).
- **Linha 47:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 48:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 49:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params.push(id);`).
- **Linha 51:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 52:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 53:** Linha em branco para separação visual entre blocos.
- **Linha 54:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 55:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT COUNT(*) AS total`).
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM agendamentos`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE veiculo_id = ?`).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`AND status IN ('SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO')`,`).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[vehicleId]`).
- **Linha 61:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 62:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 63:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 64:** Linha em branco para separação visual entre blocos.
- **Linha 65:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 66:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 67:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 68:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/validators/admin.validator.ts`

- **Caminho completo:** `backend/src/validators/admin.validator.ts`
- **Total de linhas:** 30
- **Finalidade:** Define esquemas Zod para validação rigorosa de dados de entrada HTTP antes de atingir a camada de negócio.
- **Dependências:** `zod`, `../config/constants`
- **Relação com outros arquivos:** Importado pelos controllers correspondentes em `backend/src/controllers/`.
- **Regras de negócio relacionadas:** RN01 (aprovação administrativa), RN05/US17 (acesso exclusivo ADMIN) e trilha de auditoria imutável.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { z } from 'zod';
   2 | import { STATUS_DENUNCIA, STATUS_VALIDACAO } from '../config/constants';
   3 | 
   4 | export const validateInstructorSchema = z.object({
   5 |   status_validacao: z.enum(STATUS_VALIDACAO),
   6 |   justificativa: z
   7 |     .string()
   8 |     .trim()
   9 |     .min(5, 'Informe a justificativa administrativa (mínimo 5 caracteres).')
  10 |     .max(1000),
  11 |   documentos: z
  12 |     .array(
  13 |       z.object({
  14 |         id: z.coerce.number().int().positive(),
  15 |         status: z.enum(STATUS_VALIDACAO),
  16 |         observacao_admin: z.string().trim().max(500).optional(),
  17 |       })
  18 |     )
  19 |     .optional(),
  20 | });
  21 | 
  22 | export const updateComplaintAdminSchema = z.object({
  23 |   status: z.enum(STATUS_DENUNCIA),
  24 |   justificativa_admin: z
  25 |     .string()
  26 |     .trim()
  27 |     .min(5, 'Informe a justificativa da análise administrativa.')
  28 |     .max(1500),
  29 | });
  30 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `zod` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/constants` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_validacao: z.enum(STATUS_VALIDACAO),`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa: z`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.string()`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.trim()`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.min(5, 'Informe a justificativa administrativa (mínimo 5 caracteres).')`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.max(1000),`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`documentos: z`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.array(`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`z.object({`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: z.coerce.number().int().positive(),`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status: z.enum(STATUS_VALIDACAO),`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacao_admin: z.string().trim().max(500).optional(),`).
- **Linha 17:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`)`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.optional(),`).
- **Linha 20:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 21:** Linha em branco para separação visual entre blocos.
- **Linha 22:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status: z.enum(STATUS_DENUNCIA),`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa_admin: z`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.string()`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.trim()`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.min(5, 'Informe a justificativa da análise administrativa.')`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.max(1500),`).
- **Linha 29:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 30:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/validators/auth.validator.ts`

- **Caminho completo:** `backend/src/validators/auth.validator.ts`
- **Total de linhas:** 49
- **Finalidade:** Define esquemas Zod para validação rigorosa de dados de entrada HTTP antes de atingir a camada de negócio.
- **Dependências:** `zod`, `../config/constants`
- **Relação com outros arquivos:** Importado pelos controllers correspondentes em `backend/src/controllers/`.
- **Regras de negócio relacionadas:** RN01 (aprovação administrativa), RN05/US17 (acesso exclusivo ADMIN) e trilha de auditoria imutável.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { z } from 'zod';
   2 | import { CATEGORIAS_CNH, OBJETIVOS_CANDIDATO } from '../config/constants';
   3 | 
   4 | export const registerSchema = z
   5 |   .object({
   6 |     nome: z.string().trim().min(3, 'Nome deve ter pelo menos 3 caracteres.').max(120),
   7 |     email: z.string().trim().toLowerCase().email('E-mail inválido.').max(160),
   8 |     telefone: z.string().trim().min(8, 'Telefone inválido.').max(30),
   9 |     municipio: z.string().trim().min(2, 'Informe o município.').max(100),
  10 |     uf: z
  11 |       .string()
  12 |       .trim()
  13 |       .toUpperCase()
  14 |       .regex(/^[A-Z]{2}$/, 'UF deve conter 2 letras (ex.: PB).'),
  15 |     perfil: z.enum(['CANDIDATO', 'INSTRUTOR'], {
  16 |       errorMap: () => ({ message: 'O cadastro público permite apenas CANDIDATO ou INSTRUTOR.' }),
  17 |     }),
  18 |     senha: z
  19 |       .string()
  20 |       .min(8, 'A senha deve conter pelo menos 8 caracteres.')
  21 |       .max(100),
  22 |     confirmarSenha: z.string(),
  23 |     // Campos específicos de candidato
  24 |     objetivo: z.enum(OBJETIVOS_CANDIDATO).optional(),
  25 |     categoria: z.enum(CATEGORIAS_CNH).optional(),
  26 |     // Campos específicos de instrutor
  27 |     preco_hora: z.coerce.number().min(20).max(1000).optional(),
  28 |     regiao_atuacao: z.string().trim().max(160).optional(),
  29 |     autorizacao_numero: z.string().trim().max(80).optional(),
  30 |     autorizacao_validade: z
  31 |       .string()
  32 |       .regex(/^\d{4}-\d{2}-\d{2}$/, 'Data de validade deve estar no formato AAAA-MM-DD.')
  33 |       .optional()
  34 |       .or(z.literal('')),
  35 |     bio: z.string().trim().max(1000).optional(),
  36 |     aceitaTermos: z.boolean().refine((v) => v === true, {
  37 |       message: 'É necessário aceitar os termos demonstrativos de uso e privacidade.',
  38 |     }),
  39 |   })
  40 |   .refine((data) => data.senha === data.confirmarSenha, {
  41 |     path: ['confirmarSenha'],
  42 |     message: 'A confirmação de senha não confere.',
  43 |   });
  44 | 
  45 | export const loginSchema = z.object({
  46 |   email: z.string().trim().toLowerCase().email('Informe um e-mail válido.'),
  47 |   senha: z.string().min(1, 'Informe sua senha.'),
  48 | });
  49 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `zod` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/constants` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.object({`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: z.string().trim().min(3, 'Nome deve ter pelo menos 3 caracteres.').max(120`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: z.string().trim().toLowerCase().email('E-mail inválido.').max(160),`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: z.string().trim().min(8, 'Telefone inválido.').max(30),`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: z.string().trim().min(2, 'Informe o município.').max(100),`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: z`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.string()`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.trim()`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.toUpperCase()`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.regex(/^[A-Z]{2}$/, 'UF deve conter 2 letras (ex.: PB).'),`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: z.enum(['CANDIDATO', 'INSTRUTOR'], {`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`errorMap: () => ({ message: 'O cadastro público permite apenas CANDIDATO ou INST`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}),`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`senha: z`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.string()`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.min(8, 'A senha deve conter pelo menos 8 caracteres.')`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.max(100),`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`confirmarSenha: z.string(),`).
- **Linha 23:** Comentário explicativo de código / documentação interna.
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`objetivo: z.enum(OBJETIVOS_CANDIDATO).optional(),`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`categoria: z.enum(CATEGORIAS_CNH).optional(),`).
- **Linha 26:** Comentário explicativo de código / documentação interna.
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora: z.coerce.number().min(20).max(1000).optional(),`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atuacao: z.string().trim().max(160).optional(),`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_numero: z.string().trim().max(80).optional(),`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_validade: z`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.string()`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.regex(/^\d{4}-\d{2}-\d{2}$/, 'Data de validade deve estar no formato AAAA-MM-DD`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.optional()`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.or(z.literal('')),`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bio: z.string().trim().max(1000).optional(),`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aceitaTermos: z.boolean().refine((v) => v === true, {`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`message: 'É necessário aceitar os termos demonstrativos de uso e privacidade.',`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}),`).
- **Linha 39:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.refine((data) => data.senha === data.confirmarSenha, {`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path: ['confirmarSenha'],`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`message: 'A confirmação de senha não confere.',`).
- **Linha 43:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 44:** Linha em branco para separação visual entre blocos.
- **Linha 45:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: z.string().trim().toLowerCase().email('Informe um e-mail válido.'),`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`senha: z.string().min(1, 'Informe sua senha.'),`).
- **Linha 48:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 49:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/validators/booking.validator.ts`

- **Caminho completo:** `backend/src/validators/booking.validator.ts`
- **Total de linhas:** 57
- **Finalidade:** Define esquemas Zod para validação rigorosa de dados de entrada HTTP antes de atingir a camada de negócio.
- **Dependências:** `zod`, `../config/constants`
- **Relação com outros arquivos:** Importado pelos controllers correspondentes em `backend/src/controllers/`.
- **Regras de negócio relacionadas:** RN01 (instrutor aprovado/válido), RN02 (bloqueio de sobreposição com `FOR UPDATE`), RN03 (máquina de estados explícita), RN05 (propriedade).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { z } from 'zod';
   2 | import { TIPOS_SERVICO } from '../config/constants';
   3 | 
   4 | export const createBookingSchema = z.object({
   5 |   instrutor_id: z.coerce.number().int().positive('Instrutor inválido.'),
   6 |   veiculo_id: z.coerce.number().int().positive().nullable().optional(),
   7 |   data_hora: z.string().min(10, 'Informe a data e o horário da aula.'),
   8 |   duracao_minutos: z.coerce
   9 |     .number()
  10 |     .int()
  11 |     .refine((v) => v === 60 || v === 90 || v === 120, {
  12 |       message: 'Duração permitida: 60, 90 ou 120 minutos.',
  13 |     })
  14 |     .default(60),
  15 |   tipo_servico: z.enum(TIPOS_SERVICO).default('AULA_AVULSA'),
  16 |   ponto_encontro: z
  17 |     .string()
  18 |     .trim()
  19 |     .min(5, 'Informe o ponto de encontro (mínimo 5 caracteres).')
  20 |     .max(255),
  21 | });
  22 | 
  23 | export const updateBookingStatusSchema = z.object({
  24 |   acao: z.enum(['CONFIRMAR', 'RECUSAR', 'CANCELAR']),
  25 |   motivo: z.string().trim().max(500).optional(),
  26 | });
  27 | 
  28 | export const proposeRescheduleSchema = z.object({
  29 |   nova_data_hora: z.string().min(10, 'Informe a nova data e horário propostos.'),
  30 |   motivo: z.string().trim().min(3, 'Informe o motivo do reagendamento.').max(500),
  31 | });
  32 | 
  33 | export const respondRescheduleSchema = z.object({
  34 |   decisao: z.enum(['ACEITAR', 'RECUSAR']),
  35 |   motivo: z.string().trim().max(500).optional(),
  36 | });
  37 | 
  38 | export const startLessonSchema = z.object({
  39 |   hora_inicio_real: z.string().optional(),
  40 | });
  41 | 
  42 | export const completeLessonSchema = z.object({
  43 |   hora_inicio_real: z.string().min(10, 'Informe o horário inicial real da aula.').optional(),
  44 |   hora_fim_real: z.string().min(10, 'Informe o horário final real da aula.'),
  45 |   exercicios: z
  46 |     .string()
  47 |     .trim()
  48 |     .min(10, 'Descreva os exercícios realizados (mínimo 10 caracteres).')
  49 |     .max(2000),
  50 |   pontos_melhoria: z
  51 |     .string()
  52 |     .trim()
  53 |     .min(5, 'Informe os pontos de melhoria (mínimo 5 caracteres).')
  54 |     .max(2000),
  55 |   observacoes: z.string().trim().max(1000).optional(),
  56 | });
  57 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `zod` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/constants` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_id: z.coerce.number().int().positive('Instrutor inválido.'),`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculo_id: z.coerce.number().int().positive().nullable().optional(),`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora: z.string().min(10, 'Informe a data e o horário da aula.'),`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`duracao_minutos: z.coerce`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.number()`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.int()`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.refine((v) => v === 60 || v === 90 || v === 120, {`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`message: 'Duração permitida: 60, 90 ou 120 minutos.',`).
- **Linha 13:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.default(60),`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico: z.enum(TIPOS_SERVICO).default('AULA_AVULSA'),`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ponto_encontro: z`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.string()`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.trim()`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.min(5, 'Informe o ponto de encontro (mínimo 5 caracteres).')`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.max(255),`).
- **Linha 21:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 22:** Linha em branco para separação visual entre blocos.
- **Linha 23:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: z.enum(['CONFIRMAR', 'RECUSAR', 'CANCELAR']),`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo: z.string().trim().max(500).optional(),`).
- **Linha 26:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 27:** Linha em branco para separação visual entre blocos.
- **Linha 28:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nova_data_hora: z.string().min(10, 'Informe a nova data e horário propostos.'),`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo: z.string().trim().min(3, 'Informe o motivo do reagendamento.').max(500),`).
- **Linha 31:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 32:** Linha em branco para separação visual entre blocos.
- **Linha 33:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`decisao: z.enum(['ACEITAR', 'RECUSAR']),`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo: z.string().trim().max(500).optional(),`).
- **Linha 36:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 37:** Linha em branco para separação visual entre blocos.
- **Linha 38:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_inicio_real: z.string().optional(),`).
- **Linha 40:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 41:** Linha em branco para separação visual entre blocos.
- **Linha 42:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_inicio_real: z.string().min(10, 'Informe o horário inicial real da aula.').`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_fim_real: z.string().min(10, 'Informe o horário final real da aula.'),`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`exercicios: z`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.string()`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.trim()`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.min(10, 'Descreva os exercícios realizados (mínimo 10 caracteres).')`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.max(2000),`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pontos_melhoria: z`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.string()`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.trim()`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.min(5, 'Informe os pontos de melhoria (mínimo 5 caracteres).')`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.max(2000),`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`observacoes: z.string().trim().max(1000).optional(),`).
- **Linha 56:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 57:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/validators/complaint.validator.ts`

- **Caminho completo:** `backend/src/validators/complaint.validator.ts`
- **Total de linhas:** 8
- **Finalidade:** Define esquemas Zod para validação rigorosa de dados de entrada HTTP antes de atingir a camada de negócio.
- **Dependências:** `zod`
- **Relação com outros arquivos:** Importado pelos controllers correspondentes em `backend/src/controllers/`.
- **Regras de negócio relacionadas:** RN01 (aprovação administrativa), RN05/US17 (acesso exclusivo ADMIN) e trilha de auditoria imutável.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { z } from 'zod';
   2 | 
   3 | export const createComplaintSchema = z.object({
   4 |   agendamento_id: z.coerce.number().int().positive().nullable().optional(),
   5 |   motivo: z.string().trim().min(5, 'Informe o motivo (mínimo 5 caracteres).').max(200),
   6 |   descricao: z.string().trim().min(10, 'Descreva a ocorrência (mínimo 10 caracteres).').max(2000),
   7 | });
   8 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `zod` para uso neste arquivo.
- **Linha 2:** Linha em branco para separação visual entre blocos.
- **Linha 3:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamento_id: z.coerce.number().int().positive().nullable().optional(),`).
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo: z.string().trim().min(5, 'Informe o motivo (mínimo 5 caracteres).').max(`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`descricao: z.string().trim().min(10, 'Descreva a ocorrência (mínimo 10 caractere`).
- **Linha 7:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 8:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/validators/instructor.validator.ts`

- **Caminho completo:** `backend/src/validators/instructor.validator.ts`
- **Total de linhas:** 64
- **Finalidade:** Define esquemas Zod para validação rigorosa de dados de entrada HTTP antes de atingir a camada de negócio.
- **Dependências:** `zod`, `../config/constants`
- **Relação com outros arquivos:** Importado pelos controllers correspondentes em `backend/src/controllers/`.
- **Regras de negócio relacionadas:** RN01 (aprovação administrativa), RN05/US17 (acesso exclusivo ADMIN) e trilha de auditoria imutável.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { z } from 'zod';
   2 | import { TIPOS_CAMBIO } from '../config/constants';
   3 | 
   4 | export const updateInstructorProfileSchema = z.object({
   5 |   preco_hora: z.coerce.number().min(20, 'Preço mínimo de R$ 20,00.').max(1000).optional(),
   6 |   regiao_atuacao: z.string().trim().min(2).max(160).optional(),
   7 |   bio: z.string().trim().max(1000).optional(),
   8 |   autorizacao_numero: z.string().trim().min(3).max(80).optional(),
   9 |   autorizacao_validade: z
  10 |     .string()
  11 |     .regex(/^\d{4}-\d{2}-\d{2}$/, 'Informe a data no formato AAAA-MM-DD.')
  12 |     .optional(),
  13 |   aceita_solicitacoes: z.boolean().optional(),
  14 |   atende_sem_veiculo: z.boolean().optional(),
  15 |   latitude: z.coerce.number().min(-90).max(90).nullable().optional(),
  16 |   longitude: z.coerce.number().min(-180).max(180).nullable().optional(),
  17 | });
  18 | 
  19 | export const createVehicleSchema = z.object({
  20 |   modelo: z.string().trim().min(2, 'Informe o modelo do veículo.').max(120),
  21 |   ano: z.coerce
  22 |     .number()
  23 |     .int()
  24 |     .min(1995, 'Ano mínimo 1995.')
  25 |     .max(new Date().getFullYear() + 1, 'Ano inválido.'),
  26 |   placa: z
  27 |     .string()
  28 |     .trim()
  29 |     .toUpperCase()
  30 |     .regex(/^[A-Z]{3}-?[0-9][A-Z0-9][0-9]{2}$/, 'Placa inválida (ex.: ABC1D23 ou ABC-1234).'),
  31 |   cambio: z.enum(TIPOS_CAMBIO),
  32 |   documento_info: z.string().trim().max(255).optional().or(z.literal('')),
  33 | });
  34 | 
  35 | export const updateVehicleSchema = createVehicleSchema.partial().extend({
  36 |   ativo: z.boolean().optional(),
  37 | });
  38 | 
  39 | const timeRegex = /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/;
  40 | 
  41 | export const createAvailabilitySchema = z
  42 |   .object({
  43 |     dia_semana: z.coerce.number().int().min(0).max(6),
  44 |     hora_inicio: z.string().regex(timeRegex, 'Hora inicial inválida (HH:mm).'),
  45 |     hora_fim: z.string().regex(timeRegex, 'Hora final inválida (HH:mm).'),
  46 |     regiao_atendimento: z.string().trim().max(160).optional().or(z.literal('')),
  47 |   })
  48 |   .refine(
  49 |     (d) => {
  50 |       const [h1, m1] = d.hora_inicio.split(':').map(Number);
  51 |       const [h2, m2] = d.hora_fim.split(':').map(Number);
  52 |       return h2 * 60 + m2 - (h1 * 60 + m1) >= 60;
  53 |     },
  54 |     { message: 'A disponibilidade deve ter hora final maior que inicial (mínimo de 60 minutos).' }
  55 |   );
  56 | 
  57 | export const updateAvailabilitySchema = z.object({
  58 |   dia_semana: z.coerce.number().int().min(0).max(6).optional(),
  59 |   hora_inicio: z.string().regex(timeRegex, 'Hora inicial inválida (HH:mm).').optional(),
  60 |   hora_fim: z.string().regex(timeRegex, 'Hora final inválida (HH:mm).').optional(),
  61 |   regiao_atendimento: z.string().trim().max(160).optional().or(z.literal('')),
  62 |   ativo: z.boolean().optional(),
  63 | });
  64 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `zod` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/constants` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora: z.coerce.number().min(20, 'Preço mínimo de R$ 20,00.').max(1000).opt`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atuacao: z.string().trim().min(2).max(160).optional(),`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bio: z.string().trim().max(1000).optional(),`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_numero: z.string().trim().min(3).max(80).optional(),`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_validade: z`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.string()`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.regex(/^\d{4}-\d{2}-\d{2}$/, 'Informe a data no formato AAAA-MM-DD.')`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.optional(),`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aceita_solicitacoes: z.boolean().optional(),`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`atende_sem_veiculo: z.boolean().optional(),`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`latitude: z.coerce.number().min(-90).max(90).nullable().optional(),`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`longitude: z.coerce.number().min(-180).max(180).nullable().optional(),`).
- **Linha 17:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 18:** Linha em branco para separação visual entre blocos.
- **Linha 19:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`modelo: z.string().trim().min(2, 'Informe o modelo do veículo.').max(120),`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ano: z.coerce`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.number()`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.int()`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.min(1995, 'Ano mínimo 1995.')`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.max(new Date().getFullYear() + 1, 'Ano inválido.'),`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placa: z`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.string()`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.trim()`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.toUpperCase()`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.regex(/^[A-Z]{3}-?[0-9][A-Z0-9][0-9]{2}$/, 'Placa inválida (ex.: ABC1D23 ou ABC`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cambio: z.enum(TIPOS_CAMBIO),`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`documento_info: z.string().trim().max(255).optional().or(z.literal('')),`).
- **Linha 33:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 34:** Linha em branco para separação visual entre blocos.
- **Linha 35:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ativo: z.boolean().optional(),`).
- **Linha 37:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 38:** Linha em branco para separação visual entre blocos.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const timeRegex = /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/;`).
- **Linha 40:** Linha em branco para separação visual entre blocos.
- **Linha 41:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.object({`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dia_semana: z.coerce.number().int().min(0).max(6),`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_inicio: z.string().regex(timeRegex, 'Hora inicial inválida (HH:mm).'),`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_fim: z.string().regex(timeRegex, 'Hora final inválida (HH:mm).'),`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atendimento: z.string().trim().max(160).optional().or(z.literal('')),`).
- **Linha 47:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.refine(`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(d) => {`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const [h1, m1] = d.hora_inicio.split(':').map(Number);`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const [h2, m2] = d.hora_fim.split(':').map(Number);`).
- **Linha 52:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ message: 'A disponibilidade deve ter hora final maior que inicial (mínimo de 6`).
- **Linha 55:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 56:** Linha em branco para separação visual entre blocos.
- **Linha 57:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dia_semana: z.coerce.number().int().min(0).max(6).optional(),`).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_inicio: z.string().regex(timeRegex, 'Hora inicial inválida (HH:mm).').optio`).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_fim: z.string().regex(timeRegex, 'Hora final inválida (HH:mm).').optional()`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atendimento: z.string().trim().max(160).optional().or(z.literal('')),`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ativo: z.boolean().optional(),`).
- **Linha 63:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 64:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/validators/message.validator.ts`

- **Caminho completo:** `backend/src/validators/message.validator.ts`
- **Total de linhas:** 10
- **Finalidade:** Define esquemas Zod para validação rigorosa de dados de entrada HTTP antes de atingir a camada de negócio.
- **Dependências:** `zod`
- **Relação com outros arquivos:** Importado pelos controllers correspondentes em `backend/src/controllers/`.
- **Regras de negócio relacionadas:** RN01 (aprovação administrativa), RN05/US17 (acesso exclusivo ADMIN) e trilha de auditoria imutável.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { z } from 'zod';
   2 | 
   3 | export const createMessageSchema = z.object({
   4 |   conteudo: z
   5 |     .string()
   6 |     .trim()
   7 |     .min(1, 'Digite uma mensagem antes de enviar.')
   8 |     .max(1500, 'A mensagem pode ter no máximo 1500 caracteres.'),
   9 | });
  10 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `zod` para uso neste arquivo.
- **Linha 2:** Linha em branco para separação visual entre blocos.
- **Linha 3:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conteudo: z`).
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.string()`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.trim()`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.min(1, 'Digite uma mensagem antes de enviar.')`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.max(1500, 'A mensagem pode ter no máximo 1500 caracteres.'),`).
- **Linha 9:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 10:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/validators/payment.validator.ts`

- **Caminho completo:** `backend/src/validators/payment.validator.ts`
- **Total de linhas:** 14
- **Finalidade:** Define esquemas Zod para validação rigorosa de dados de entrada HTTP antes de atingir a camada de negócio.
- **Dependências:** `zod`, `../config/constants`
- **Relação com outros arquivos:** Importado pelos controllers correspondentes em `backend/src/controllers/`.
- **Regras de negócio relacionadas:** RN04 (pagamento demonstrativo via MockPaymentProvider com idempotência e cálculo no servidor).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { z } from 'zod';
   2 | import { MEIOS_PAGAMENTO } from '../config/constants';
   3 | 
   4 | export const createPaymentSchema = z.object({
   5 |   meio_pagamento: z.enum(MEIOS_PAGAMENTO, {
   6 |     errorMap: () => ({ message: 'Escolha PIX_DEMO, CARTAO_DEMO ou BOLETO_DEMO.' }),
   7 |   }),
   8 | });
   9 | 
  10 | export const simulatePaymentEventSchema = z.object({
  11 |   evento: z.enum(['CONFIRMAR', 'RECUSAR', 'CANCELAR', 'ESTORNAR']),
  12 |   evento_idempotencia: z.string().trim().min(3).max(120).optional(),
  13 | });
  14 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `zod` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/constants` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meio_pagamento: z.enum(MEIOS_PAGAMENTO, {`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`errorMap: () => ({ message: 'Escolha PIX_DEMO, CARTAO_DEMO ou BOLETO_DEMO.' }),`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}),`).
- **Linha 8:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 9:** Linha em branco para separação visual entre blocos.
- **Linha 10:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`evento: z.enum(['CONFIRMAR', 'RECUSAR', 'CANCELAR', 'ESTORNAR']),`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`evento_idempotencia: z.string().trim().min(3).max(120).optional(),`).
- **Linha 13:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 14:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/validators/review.validator.ts`

- **Caminho completo:** `backend/src/validators/review.validator.ts`
- **Total de linhas:** 7
- **Finalidade:** Define esquemas Zod para validação rigorosa de dados de entrada HTTP antes de atingir a camada de negócio.
- **Dependências:** `zod`
- **Relação com outros arquivos:** Importado pelos controllers correspondentes em `backend/src/controllers/`.
- **Regras de negócio relacionadas:** RN06 (avaliação apenas após aula concluída, 1 por agendamento, recálculo de média).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { z } from 'zod';
   2 | 
   3 | export const createReviewSchema = z.object({
   4 |   nota: z.coerce.number().int().min(1, 'Nota mínima é 1.').max(5, 'Nota máxima é 5.'),
   5 |   comentario: z.string().trim().max(1000).optional().default(''),
   6 | });
   7 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `zod` para uso neste arquivo.
- **Linha 2:** Linha em branco para separação visual entre blocos.
- **Linha 3:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nota: z.coerce.number().int().min(1, 'Nota mínima é 1.').max(5, 'Nota máxima é 5`).
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`comentario: z.string().trim().max(1000).optional().default(''),`).
- **Linha 6:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 7:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/validators/user.validator.ts`

- **Caminho completo:** `backend/src/validators/user.validator.ts`
- **Total de linhas:** 18
- **Finalidade:** Define esquemas Zod para validação rigorosa de dados de entrada HTTP antes de atingir a camada de negócio.
- **Dependências:** `zod`, `../config/constants`
- **Relação com outros arquivos:** Importado pelos controllers correspondentes em `backend/src/controllers/`.
- **Regras de negócio relacionadas:** RN01 (aprovação administrativa), RN05/US17 (acesso exclusivo ADMIN) e trilha de auditoria imutável.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { z } from 'zod';
   2 | import { CATEGORIAS_CNH, OBJETIVOS_CANDIDATO } from '../config/constants';
   3 | 
   4 | export const updateMyProfileSchema = z.object({
   5 |   nome: z.string().trim().min(3, 'Nome deve ter pelo menos 3 caracteres.').max(120).optional(),
   6 |   telefone: z.string().trim().min(8, 'Telefone inválido.').max(30).optional(),
   7 |   municipio: z.string().trim().min(2).max(100).optional(),
   8 |   uf: z
   9 |     .string()
  10 |     .trim()
  11 |     .toUpperCase()
  12 |     .regex(/^[A-Z]{2}$/, 'UF deve conter 2 letras.')
  13 |     .optional(),
  14 |   // Campos opcionais do candidato
  15 |   objetivo: z.enum(OBJETIVOS_CANDIDATO).optional(),
  16 |   categoria: z.enum(CATEGORIAS_CNH).optional(),
  17 | });
  18 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `zod` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/constants` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: z.string().trim().min(3, 'Nome deve ter pelo menos 3 caracteres.').max(120`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: z.string().trim().min(8, 'Telefone inválido.').max(30).optional(),`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: z.string().trim().min(2).max(100).optional(),`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: z`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.string()`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.trim()`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.toUpperCase()`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.regex(/^[A-Z]{2}$/, 'UF deve conter 2 letras.')`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.optional(),`).
- **Linha 14:** Comentário explicativo de código / documentação interna.
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`objetivo: z.enum(OBJETIVOS_CANDIDATO).optional(),`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`categoria: z.enum(CATEGORIAS_CNH).optional(),`).
- **Linha 17:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 18:** Linha em branco para separação visual entre blocos.

---
