# Capítulo 2 — Back-end: Configurações, Utilitários, Tipos e Middlewares

> Parte integrante do Relatório de Código Linha a Linha do projeto acadêmico **AutoConecta V1.0 (UEPB)**.
> Retornar ao índice principal: [RELATORIO_CODIGO_LINHA_A_LINHA.md](../RELATORIO_CODIGO_LINHA_A_LINHA.md)

Total de arquivos neste capítulo: **16**

---
## Arquivo: `backend/src/config/constants.ts`

- **Caminho completo:** `backend/src/config/constants.ts`
- **Total de linhas:** 82
- **Finalidade:** Centraliza constantes tipadas de domínios, ENUMs de status e limites de upload.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Base transversal importada pelos serviços, repositórios, controllers e por `backend/src/app.ts`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | export const PERFIS = ['CANDIDATO', 'INSTRUTOR', 'ADMIN'] as const;
   2 | export type PerfilUsuario = (typeof PERFIS)[number];
   3 | 
   4 | export const OBJETIVOS_CANDIDATO = [
   5 |   'PRIMEIRA_HABILITACAO',
   6 |   'REFORCO_EXAME_PRATICO',
   7 |   'APRIMORAMENTO_RETOMADA',
   8 | ] as const;
   9 | export type ObjetivoCandidato = (typeof OBJETIVOS_CANDIDATO)[number];
  10 | 
  11 | export const CATEGORIAS_CNH = ['A', 'B', 'AB', 'C', 'D', 'E'] as const;
  12 | export type CategoriaCNH = (typeof CATEGORIAS_CNH)[number];
  13 | 
  14 | export const STATUS_VALIDACAO = [
  15 |   'PENDENTE',
  16 |   'APROVADO',
  17 |   'CORRECAO_SOLICITADA',
  18 |   'RECUSADO',
  19 | ] as const;
  20 | export type StatusValidacao = (typeof STATUS_VALIDACAO)[number];
  21 | 
  22 | export const TIPOS_DOCUMENTO = [
  23 |   'CREDENCIAL_INSTRUTOR',
  24 |   'CNH_PROFISSIONAL',
  25 |   'DOCUMENTO_VEICULO',
  26 |   'COMPROVANTE_RESIDENCIA',
  27 |   'OUTRO',
  28 | ] as const;
  29 | export type TipoDocumento = (typeof TIPOS_DOCUMENTO)[number];
  30 | 
  31 | export const TIPOS_CAMBIO = ['MANUAL', 'AUTOMATICO'] as const;
  32 | export type TipoCambio = (typeof TIPOS_CAMBIO)[number];
  33 | 
  34 | export const TIPOS_SERVICO = [
  35 |   'AULA_AVULSA',
  36 |   'REFORCO_EXAME',
  37 |   'DIRECAO_URBANA',
  38 |   'BALIZA_MANOBRAS',
  39 |   'RODOVIA',
  40 | ] as const;
  41 | export type TipoServico = (typeof TIPOS_SERVICO)[number];
  42 | 
  43 | export const STATUS_AGENDAMENTO = [
  44 |   'SOLICITADO',
  45 |   'CONFIRMADO',
  46 |   'REAGENDAMENTO_PROPOSTO',
  47 |   'RECUSADO',
  48 |   'CONCLUIDO',
  49 |   'CANCELADO',
  50 | ] as const;
  51 | export type StatusAgendamento = (typeof STATUS_AGENDAMENTO)[number];
  52 | 
  53 | export const MEIOS_PAGAMENTO = ['PIX_DEMO', 'CARTAO_DEMO', 'BOLETO_DEMO'] as const;
  54 | export type MeioPagamento = (typeof MEIOS_PAGAMENTO)[number];
  55 | 
  56 | export const STATUS_PAGAMENTO = [
  57 |   'AGUARDANDO_CONFIRMACAO',
  58 |   'CONFIRMADO',
  59 |   'RECUSADO',
  60 |   'CANCELADO',
  61 |   'ESTORNADO',
  62 | ] as const;
  63 | export type StatusPagamento = (typeof STATUS_PAGAMENTO)[number];
  64 | 
  65 | export const STATUS_DENUNCIA = [
  66 |   'ABERTA',
  67 |   'EM_ANALISE',
  68 |   'RESOLVIDA',
  69 |   'ARQUIVADA',
  70 | ] as const;
  71 | export type StatusDenuncia = (typeof STATUS_DENUNCIA)[number];
  72 | 
  73 | export const DURACOES_PERMITIDAS = [60, 90, 120] as const;
  74 | 
  75 | export const UPLOAD_LIMITS = {
  76 |   MAX_SIZE_BYTES: 5 * 1024 * 1024, // 5 MB
  77 |   ALLOWED_MIMES: ['application/pdf', 'image/png', 'image/jpeg', 'text/plain'],
  78 | } as const;
  79 | 
  80 | export const CHAT_AUTHORIZED_STATUSES: StatusAgendamento[] = ['CONFIRMADO', 'CONCLUIDO'];
  81 | export const CHAT_SEND_ALLOWED_STATUSES: StatusAgendamento[] = ['CONFIRMADO', 'CONCLUIDO'];
  82 | 
```

### Explicação linha por linha

- **Linha 1:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 2:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'PRIMEIRA_HABILITACAO',`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'REFORCO_EXAME_PRATICO',`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'APRIMORAMENTO_RETOMADA',`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`] as const;`).
- **Linha 9:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 12:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 13:** Linha em branco para separação visual entre blocos.
- **Linha 14:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'PENDENTE',`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'APROVADO',`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'CORRECAO_SOLICITADA',`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'RECUSADO',`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`] as const;`).
- **Linha 20:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 21:** Linha em branco para separação visual entre blocos.
- **Linha 22:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'CREDENCIAL_INSTRUTOR',`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'CNH_PROFISSIONAL',`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'DOCUMENTO_VEICULO',`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'COMPROVANTE_RESIDENCIA',`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'OUTRO',`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`] as const;`).
- **Linha 29:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 32:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 33:** Linha em branco para separação visual entre blocos.
- **Linha 34:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'AULA_AVULSA',`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'REFORCO_EXAME',`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'DIRECAO_URBANA',`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'BALIZA_MANOBRAS',`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'RODOVIA',`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`] as const;`).
- **Linha 41:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 42:** Linha em branco para separação visual entre blocos.
- **Linha 43:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'SOLICITADO',`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'CONFIRMADO',`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'REAGENDAMENTO_PROPOSTO',`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'RECUSADO',`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'CONCLUIDO',`).
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'CANCELADO',`).
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`] as const;`).
- **Linha 51:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 52:** Linha em branco para separação visual entre blocos.
- **Linha 53:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 54:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 55:** Linha em branco para separação visual entre blocos.
- **Linha 56:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'AGUARDANDO_CONFIRMACAO',`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'CONFIRMADO',`).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'RECUSADO',`).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'CANCELADO',`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'ESTORNADO',`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`] as const;`).
- **Linha 63:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 64:** Linha em branco para separação visual entre blocos.
- **Linha 65:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'ABERTA',`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'EM_ANALISE',`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'RESOLVIDA',`).
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'ARQUIVADA',`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`] as const;`).
- **Linha 71:** Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.
- **Linha 72:** Linha em branco para separação visual entre blocos.
- **Linha 73:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 74:** Linha em branco para separação visual entre blocos.
- **Linha 75:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`MAX_SIZE_BYTES: 5 * 1024 * 1024, // 5 MB`).
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ALLOWED_MIMES: ['application/pdf', 'image/png', 'image/jpeg', 'text/plain'],`).
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} as const;`).
- **Linha 79:** Linha em branco para separação visual entre blocos.
- **Linha 80:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 81:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 82:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/config/database.ts`

- **Caminho completo:** `backend/src/config/database.ts`
- **Total de linhas:** 61
- **Finalidade:** Gerencia o pool de conexões InnoDB (`mysql2/promise`), helpers de consulta parametrizada e wrapper transacional (`withTransaction`).
- **Dependências:** `mysql2/promise`, `./env`
- **Relação com outros arquivos:** Base transversal importada pelos serviços, repositórios, controllers e por `backend/src/app.ts`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 51 | `testDatabaseConnection` | Sim (`async`) | `sem parâmetros` | `Promise<boolean>` |

### Código numerado

```ts
   1 | import mysql, { Pool, PoolConnection, RowDataPacket, ResultSetHeader } from 'mysql2/promise';
   2 | import { env } from './env';
   3 | 
   4 | export const pool: Pool = mysql.createPool({
   5 |   host: env.DB_HOST,
   6 |   port: env.DB_PORT,
   7 |   user: env.DB_USER,
   8 |   password: env.DB_PASSWORD,
   9 |   database: env.DB_NAME,
  10 |   waitForConnections: true,
  11 |   connectionLimit: 15,
  12 |   queueLimit: 0,
  13 |   timezone: '-03:00',
  14 |   dateStrings: true,
  15 |   decimalNumbers: false,
  16 | });
  17 | 
  18 | export async function query<T extends RowDataPacket[]>(
  19 |   sql: string,
  20 |   params: unknown[] = []
  21 | ): Promise<T> {
  22 |   const [rows] = await pool.execute<T>(sql, params as never[]);
  23 |   return rows;
  24 | }
  25 | 
  26 | export async function execute(
  27 |   sql: string,
  28 |   params: unknown[] = []
  29 | ): Promise<ResultSetHeader> {
  30 |   const [result] = await pool.execute<ResultSetHeader>(sql, params as never[]);
  31 |   return result;
  32 | }
  33 | 
  34 | export async function withTransaction<T>(
  35 |   fn: (conn: PoolConnection) => Promise<T>
  36 | ): Promise<T> {
  37 |   const conn = await pool.getConnection();
  38 |   try {
  39 |     await conn.beginTransaction();
  40 |     const result = await fn(conn);
  41 |     await conn.commit();
  42 |     return result;
  43 |   } catch (err) {
  44 |     await conn.rollback();
  45 |     throw err;
  46 |   } finally {
  47 |     conn.release();
  48 |   }
  49 | }
  50 | 
  51 | export async function testDatabaseConnection(): Promise<boolean> {
  52 |   try {
  53 |     const conn = await pool.getConnection();
  54 |     await conn.ping();
  55 |     conn.release();
  56 |     return true;
  57 |   } catch {
  58 |     return false;
  59 |   }
  60 | }
  61 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `mysql2/promise` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `./env` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`host: env.DB_HOST,`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`port: env.DB_PORT,`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`user: env.DB_USER,`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`password: env.DB_PASSWORD,`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`database: env.DB_NAME,`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`waitForConnections: true,`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`connectionLimit: 15,`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`queueLimit: 0,`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`timezone: '-03:00',`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dateStrings: true,`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`decimalNumbers: false,`).
- **Linha 16:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 17:** Linha em branco para separação visual entre blocos.
- **Linha 18:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`sql: string,`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params: unknown[] = []`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<T> {`).
- **Linha 22:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 23:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 24:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 25:** Linha em branco para separação visual entre blocos.
- **Linha 26:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`sql: string,`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params: unknown[] = []`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<ResultSetHeader> {`).
- **Linha 30:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 31:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 32:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 33:** Linha em branco para separação visual entre blocos.
- **Linha 34:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fn: (conn: PoolConnection) => Promise<T>`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<T> {`).
- **Linha 37:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 38:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 39:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 40:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 41:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 42:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 43:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 44:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`throw err;`).
- **Linha 46:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn.release();`).
- **Linha 48:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 49:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 50:** Linha em branco para separação visual entre blocos.
- **Linha 51:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 52:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 53:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 54:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn.release();`).
- **Linha 56:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 57:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 58:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 59:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 60:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 61:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/config/env.ts`

- **Caminho completo:** `backend/src/config/env.ts`
- **Total de linhas:** 34
- **Finalidade:** Carrega e valida variáveis de ambiente do arquivo `.env` na raiz do projeto.
- **Dependências:** `path`, `dotenv`
- **Relação com outros arquivos:** Base transversal importada pelos serviços, repositórios, controllers e por `backend/src/app.ts`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 6 | `getRequired` | Não | `name: string, fallback?: string` | `string` |

### Código numerado

```ts
   1 | import path from 'path';
   2 | import dotenv from 'dotenv';
   3 | 
   4 | dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
   5 | 
   6 | function getRequired(name: string, fallback?: string): string {
   7 |   const value = process.env[name] ?? fallback;
   8 |   if (value === undefined || value === '') {
   9 |     throw new Error(`Variável de ambiente obrigatória ausente: ${name}`);
  10 |   }
  11 |   return value;
  12 | }
  13 | 
  14 | export const env = {
  15 |   NODE_ENV: process.env.NODE_ENV || 'development',
  16 |   PORT: Number(process.env.PORT || 3001),
  17 |   FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:5173',
  18 |   DB_HOST: process.env.DB_HOST || '127.0.0.1',
  19 |   DB_PORT: Number(process.env.DB_PORT || 3306),
  20 |   DB_NAME: process.env.DB_NAME || 'autoconecta',
  21 |   DB_USER: process.env.DB_USER || 'root',
  22 |   DB_PASSWORD: process.env.DB_PASSWORD ?? '',
  23 |   JWT_SECRET: getRequired('JWT_SECRET'),
  24 |   JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '12h',
  25 |   COOKIE_NAME: process.env.COOKIE_NAME || 'autoconecta_session',
  26 |   CSRF_COOKIE_NAME: process.env.CSRF_COOKIE_NAME || 'autoconecta_csrf',
  27 |   DEMO_MODE: (process.env.DEMO_MODE || 'true').toLowerCase() === 'true',
  28 |   PLATFORM_FEE_PERCENT: Number(process.env.PLATFORM_FEE_PERCENT || 10),
  29 |   TZ: process.env.TZ || 'America/Fortaleza',
  30 |   STORAGE_DIR: path.resolve(__dirname, '../../storage'),
  31 |   UPLOADS_DIR: path.resolve(__dirname, '../../storage/uploads'),
  32 |   DEMO_DOCS_DIR: path.resolve(__dirname, '../../storage/demo'),
  33 | } as const;
  34 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `path` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `dotenv` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`dotenv.config({ path: path.resolve(__dirname, '../../../.env') });`).
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Declara função ou componente funcional React reutilizável.
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const value = process.env[name] ?? fallback;`).
- **Linha 8:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`throw new Error(`Variável de ambiente obrigatória ausente: ${name}`);`).
- **Linha 10:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 11:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 12:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 13:** Linha em branco para separação visual entre blocos.
- **Linha 14:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`NODE_ENV: process.env.NODE_ENV || 'development',`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`PORT: Number(process.env.PORT || 3001),`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:5173',`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`DB_HOST: process.env.DB_HOST || '127.0.0.1',`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`DB_PORT: Number(process.env.DB_PORT || 3306),`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`DB_NAME: process.env.DB_NAME || 'autoconecta',`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`DB_USER: process.env.DB_USER || 'root',`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`DB_PASSWORD: process.env.DB_PASSWORD ?? '',`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`JWT_SECRET: getRequired('JWT_SECRET'),`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '12h',`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`COOKIE_NAME: process.env.COOKIE_NAME || 'autoconecta_session',`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`CSRF_COOKIE_NAME: process.env.CSRF_COOKIE_NAME || 'autoconecta_csrf',`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`DEMO_MODE: (process.env.DEMO_MODE || 'true').toLowerCase() === 'true',`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`PLATFORM_FEE_PERCENT: Number(process.env.PLATFORM_FEE_PERCENT || 10),`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`TZ: process.env.TZ || 'America/Fortaleza',`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`STORAGE_DIR: path.resolve(__dirname, '../../storage'),`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`UPLOADS_DIR: path.resolve(__dirname, '../../storage/uploads'),`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`DEMO_DOCS_DIR: path.resolve(__dirname, '../../storage/demo'),`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} as const;`).
- **Linha 34:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/database/init.ts`

- **Caminho completo:** `backend/src/database/init.ts`
- **Total de linhas:** 45
- **Finalidade:** Executa `database/schema.sql` para criar o banco `autoconecta` e suas 14 tabelas.
- **Dependências:** `fs`, `path`, `mysql2/promise`, `../config/env`
- **Relação com outros arquivos:** Base transversal importada pelos serviços, repositórios, controllers e por `backend/src/app.ts`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 6 | `initDatabase` | Sim (`async`) | `sem parâmetros` | `Promise<void>` |

### Código numerado

```ts
   1 | import fs from 'fs';
   2 | import path from 'path';
   3 | import mysql from 'mysql2/promise';
   4 | import { env } from '../config/env';
   5 | 
   6 | export async function initDatabase(): Promise<void> {
   7 |   const schemaPath = path.resolve(__dirname, '../../../database/schema.sql');
   8 |   const sql = fs.readFileSync(schemaPath, 'utf-8');
   9 | 
  10 |   const conn = await mysql.createConnection({
  11 |     host: env.DB_HOST,
  12 |     port: env.DB_PORT,
  13 |     user: env.DB_USER,
  14 |     password: env.DB_PASSWORD,
  15 |     multipleStatements: true,
  16 |   });
  17 | 
  18 |   try {
  19 |     await conn.query(sql);
  20 |     const [tables] = await conn.query<mysql.RowDataPacket[]>(
  21 |       `SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = ? ORDER BY TABLE_NAME`,
  22 |       [env.DB_NAME]
  23 |     );
  24 |     console.log(
  25 |       `[DB:INIT] Banco '${env.DB_NAME}' inicializado com sucesso. Tabelas (${tables.length}):`,
  26 |       tables.map((t) => t.TABLE_NAME).join(', ')
  27 |     );
  28 |   } finally {
  29 |     await conn.end();
  30 |   }
  31 | }
  32 | 
  33 | if (require.main === module) {
  34 |   initDatabase()
  35 |     .then(() => process.exit(0))
  36 |     .catch((err) => {
  37 |       console.error('[DB:INIT] Erro ao inicializar banco de dados:', err.message);
  38 |       console.error(
  39 |         '[DB:INIT] Verifique se o MySQL/MariaDB do XAMPP está em execução na porta',
  40 |         env.DB_PORT
  41 |       );
  42 |       process.exit(1);
  43 |     });
  44 | }
  45 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `fs` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `path` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `mysql2/promise` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../config/env` para uso neste arquivo.
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const schemaPath = path.resolve(__dirname, '../../../database/schema.sql');`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const sql = fs.readFileSync(schemaPath, 'utf-8');`).
- **Linha 9:** Linha em branco para separação visual entre blocos.
- **Linha 10:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`host: env.DB_HOST,`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`port: env.DB_PORT,`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`user: env.DB_USER,`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`password: env.DB_PASSWORD,`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`multipleStatements: true,`).
- **Linha 16:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 17:** Linha em branco para separação visual entre blocos.
- **Linha 18:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 19:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 20:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = ? ORDER B`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[env.DB_NAME]`).
- **Linha 23:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`console.log(`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``[DB:INIT] Banco '${env.DB_NAME}' inicializado com sucesso. Tabelas (${tables.le`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tables.map((t) => t.TABLE_NAME).join(', ')`).
- **Linha 27:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 28:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 29:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 30:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 31:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 32:** Linha em branco para separação visual entre blocos.
- **Linha 33:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`initDatabase()`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.then(() => process.exit(0))`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.catch((err) => {`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`console.error('[DB:INIT] Erro ao inicializar banco de dados:', err.message);`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`console.error(`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'[DB:INIT] Verifique se o MySQL/MariaDB do XAMPP está em execução na porta',`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`env.DB_PORT`).
- **Linha 41:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`process.exit(1);`).
- **Linha 43:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 44:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 45:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/database/seed.ts`

- **Caminho completo:** `backend/src/database/seed.ts`
- **Total de linhas:** 770
- **Finalidade:** Popula dados demonstrativos idempotentes com hashes bcryptjs, datas futuras dinâmicas e arquivos fictícios locais.
- **Dependências:** `fs`, `path`, `bcryptjs`, `mysql2/promise`, `../config/database`, `../config/env`
- **Relação com outros arquivos:** Base transversal importada pelos serviços, repositórios, controllers e por `backend/src/app.ts`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 8 | `formatSqlDate` | Não | `date: Date` | `string` |
| 13 | `formatSqlDateTime` | Não | `date: Date, hour: number, minute = 0` | `string` |
| 18 | `addDays` | Não | `base: Date, days: number` | `Date` |
| 24 | `nextWeekday` | Não | `base: Date, targetDow: number, minDaysAhead = 1` | `Date` |
| 32 | `ensureDemoDocument` | Não | `fileName: string, content: string` | `inferido pelo TypeScript` |
| 40 | `runSeed` | Sim (`async`) | `sem parâmetros` | `Promise<void>` |

### Código numerado

```ts
   1 | import fs from 'fs';
   2 | import path from 'path';
   3 | import bcrypt from 'bcryptjs';
   4 | import { RowDataPacket, ResultSetHeader } from 'mysql2/promise';
   5 | import { pool } from '../config/database';
   6 | import { env } from '../config/env';
   7 | 
   8 | function formatSqlDate(date: Date): string {
   9 |   const pad = (n: number) => String(n).padStart(2, '0');
  10 |   return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  11 | }
  12 | 
  13 | function formatSqlDateTime(date: Date, hour: number, minute = 0): string {
  14 |   const pad = (n: number) => String(n).padStart(2, '0');
  15 |   return `${formatSqlDate(date)} ${pad(hour)}:${pad(minute)}:00`;
  16 | }
  17 | 
  18 | function addDays(base: Date, days: number): Date {
  19 |   const d = new Date(base);
  20 |   d.setDate(d.getDate() + days);
  21 |   return d;
  22 | }
  23 | 
  24 | function nextWeekday(base: Date, targetDow: number, minDaysAhead = 1): Date {
  25 |   const d = addDays(base, minDaysAhead);
  26 |   while (d.getDay() !== targetDow) {
  27 |     d.setDate(d.getDate() + 1);
  28 |   }
  29 |   return d;
  30 | }
  31 | 
  32 | function ensureDemoDocument(fileName: string, content: string): { fullPath: string; size: number } {
  33 |   fs.mkdirSync(env.DEMO_DOCS_DIR, { recursive: true });
  34 |   const fullPath = path.join(env.DEMO_DOCS_DIR, fileName);
  35 |   fs.writeFileSync(fullPath, content, 'utf-8');
  36 |   const stats = fs.statSync(fullPath);
  37 |   return { fullPath, size: stats.size };
  38 | }
  39 | 
  40 | export async function runSeed(): Promise<void> {
  41 |   const conn = await pool.getConnection();
  42 |   try {
  43 |     await conn.beginTransaction();
  44 | 
  45 |     const senhaHash = await bcrypt.hash('AutoConecta@123', 10);
  46 |     const today = new Date();
  47 |     const validadeFutura = formatSqlDate(addDays(today, 365));
  48 |     const validadeFutura2 = formatSqlDate(addDays(today, 540));
  49 | 
  50 |     async function upsertUser(u: {
  51 |       nome: string;
  52 |       email: string;
  53 |       telefone: string;
  54 |       municipio: string;
  55 |       uf: string;
  56 |       perfil: 'CANDIDATO' | 'INSTRUTOR' | 'ADMIN';
  57 |     }): Promise<number> {
  58 |       const [existing] = await conn.execute<RowDataPacket[]>(
  59 |         'SELECT id FROM usuarios WHERE email = ?',
  60 |         [u.email]
  61 |       );
  62 |       if (existing.length > 0) {
  63 |         const id = Number(existing[0].id);
  64 |         await conn.execute(
  65 |           `UPDATE usuarios
  66 |              SET nome = ?, telefone = ?, municipio = ?, uf = ?, perfil = ?, status_conta = 'ATIVO'
  67 |            WHERE id = ?`,
  68 |           [u.nome, u.telefone, u.municipio, u.uf, u.perfil, id]
  69 |         );
  70 |         return id;
  71 |       }
  72 |       const [res] = await conn.execute<ResultSetHeader>(
  73 |         `INSERT INTO usuarios (nome, email, senha_hash, telefone, municipio, uf, perfil, status_conta)
  74 |          VALUES (?, ?, ?, ?, ?, ?, ?, 'ATIVO')`,
  75 |         [u.nome, u.email, senhaHash, u.telefone, u.municipio, u.uf, u.perfil]
  76 |       );
  77 |       return res.insertId;
  78 |     }
  79 | 
  80 |     // 1. Administrador
  81 |     const adminUserId = await upsertUser({
  82 |       nome: 'Administrador AutoConecta',
  83 |       email: 'admin@autoconecta.test',
  84 |       telefone: '(83) 99900-0001',
  85 |       municipio: 'Patos',
  86 |       uf: 'PB',
  87 |       perfil: 'ADMIN',
  88 |     });
  89 | 
  90 |     // 2. Candidatos (2)
  91 |     const cand1UserId = await upsertUser({
  92 |       nome: 'João Henrique Almeida',
  93 |       email: 'candidato@autoconecta.test',
  94 |       telefone: '(83) 99911-2233',
  95 |       municipio: 'Patos',
  96 |       uf: 'PB',
  97 |       perfil: 'CANDIDATO',
  98 |     });
  99 | 
 100 |     const cand2UserId = await upsertUser({
 101 |       nome: 'Ana Paula Ferreira',
 102 |       email: 'candidato2@autoconecta.test',
 103 |       telefone: '(83) 99922-3344',
 104 |       municipio: 'Campina Grande',
 105 |       uf: 'PB',
 106 |       perfil: 'CANDIDATO',
 107 |     });
 108 | 
 109 |     async function upsertCandidato(
 110 |       usuarioId: number,
 111 |       objetivo: string,
 112 |       categoria: string
 113 |     ): Promise<number> {
 114 |       const [existing] = await conn.execute<RowDataPacket[]>(
 115 |         'SELECT id FROM candidatos WHERE usuario_id = ?',
 116 |         [usuarioId]
 117 |       );
 118 |       if (existing.length > 0) {
 119 |         return Number(existing[0].id);
 120 |       }
 121 |       const [res] = await conn.execute<ResultSetHeader>(
 122 |         `INSERT INTO candidatos (usuario_id, objetivo, categoria) VALUES (?, ?, ?)`,
 123 |         [usuarioId, objetivo, categoria]
 124 |       );
 125 |       return res.insertId;
 126 |     }
 127 | 
 128 |     const cand1Id = await upsertCandidato(cand1UserId, 'PRIMEIRA_HABILITACAO', 'B');
 129 |     const cand2Id = await upsertCandidato(cand2UserId, 'REFORCO_EXAME_PRATICO', 'B');
 130 | 
 131 |     // 3. Instrutores (5 aprovados, 1 pendente, 1 recusado)
 132 |     const instrutoresData = [
 133 |       {
 134 |         nome: 'Carlos Silva',
 135 |         email: 'instrutor@autoconecta.test',
 136 |         telefone: '(83) 99801-1001',
 137 |         municipio: 'Patos',
 138 |         uf: 'PB',
 139 |         status_validacao: 'APROVADO',
 140 |         preco_hora: 80.0,
 141 |         regiao_atuacao: 'Centro, Belo Horizonte e Brasília — Patos/PB',
 142 |         bio: 'Instrutor prático credenciado com foco em primeira habilitação, saída em aclive, baliza e direção defensiva urbana.',
 143 |         autorizacao_numero: 'DEMO-PB-2026-001',
 144 |         autorizacao_validade: validadeFutura,
 145 |         justificativa_validacao: 'Documentação demonstrativa verificada em conformidade acadêmica.',
 146 |         atende_sem_veiculo: 0,
 147 |         latitude: -7.0244,
 148 |         longitude: -37.277,
 149 |         veiculo: {
 150 |           modelo: 'Fiat Argo Drive 1.0',
 151 |           ano: 2022,
 152 |           placa: 'QFA1A21',
 153 |           cambio: 'MANUAL',
 154 |           documento_info: 'CRLV demonstrativo regular e duplo comando verificado',
 155 |         },
 156 |       },
 157 |       {
 158 |         nome: 'Diego Andrade',
 159 |         email: 'instrutor2@autoconecta.test',
 160 |         telefone: '(83) 99802-1002',
 161 |         municipio: 'Patos',
 162 |         uf: 'PB',
 163 |         status_validacao: 'APROVADO',
 164 |         preco_hora: 95.0,
 165 |         regiao_atuacao: 'Salgadinho, Jatobá e Centro — Patos/PB',
 166 |         bio: 'Especialista em veículos automáticos, retomada da direção para habilitados e percurso de exame prático.',
 167 |         autorizacao_numero: 'DEMO-PB-2026-002',
 168 |         autorizacao_validade: validadeFutura,
 169 |         justificativa_validacao: 'Credencial demonstrativa aprovada.',
 170 |         atende_sem_veiculo: 0,
 171 |         latitude: -7.0189,
 172 |         longitude: -37.2845,
 173 |         veiculo: {
 174 |           modelo: 'Hyundai HB20 Comfort',
 175 |           ano: 2023,
 176 |           placa: 'QFB2B22',
 177 |           cambio: 'AUTOMATICO',
 178 |           documento_info: 'CRLV demonstrativo 2026 em dia',
 179 |         },
 180 |       },
 181 |       {
 182 |         nome: 'Mariana Costa',
 183 |         email: 'instrutor3@autoconecta.test',
 184 |         telefone: '(83) 99803-1003',
 185 |         municipio: 'Campina Grande',
 186 |         uf: 'PB',
 187 |         status_validacao: 'APROVADO',
 188 |         preco_hora: 85.0,
 189 |         regiao_atuacao: 'Prata, Catolé e Centro — Campina Grande/PB',
 190 |         bio: 'Aulas práticas pacientes e estruturadas para exame prático, estacionamento e trânsito intenso.',
 191 |         autorizacao_numero: 'DEMO-PB-2026-003',
 192 |         autorizacao_validade: validadeFutura2,
 193 |         justificativa_validacao: 'Documentação demonstrativa validada.',
 194 |         atende_sem_veiculo: 0,
 195 |         latitude: -7.2306,
 196 |         longitude: -35.8811,
 197 |         veiculo: {
 198 |           modelo: 'Volkswagen Polo Track',
 199 |           ano: 2023,
 200 |           placa: 'QFC3C23',
 201 |           cambio: 'MANUAL',
 202 |           documento_info: 'CRLV demonstrativo regular',
 203 |         },
 204 |       },
 205 |       {
 206 |         nome: 'Roberto Almeida',
 207 |         email: 'instrutor4@autoconecta.test',
 208 |         telefone: '(83) 99804-1004',
 209 |         municipio: 'João Pessoa',
 210 |         uf: 'PB',
 211 |         status_validacao: 'APROVADO',
 212 |         preco_hora: 100.0,
 213 |         regiao_atuacao: 'Manaíra, Tambaú e Bancários — João Pessoa/PB',
 214 |         bio: 'Treinamento em vias expressas, direção defensiva e adaptação para veículos automáticos.',
 215 |         autorizacao_numero: 'DEMO-PB-2026-004',
 216 |         autorizacao_validade: validadeFutura2,
 217 |         justificativa_validacao: 'Documentação demonstrativa validada.',
 218 |         atende_sem_veiculo: 0,
 219 |         latitude: -7.1195,
 220 |         longitude: -34.845,
 221 |         veiculo: {
 222 |           modelo: 'Toyota Yaris Hatch XL',
 223 |           ano: 2024,
 224 |           placa: 'QFD4D24',
 225 |           cambio: 'AUTOMATICO',
 226 |           documento_info: 'CRLV demonstrativo 2026',
 227 |         },
 228 |       },
 229 |       {
 230 |         nome: 'Fernanda Oliveira',
 231 |         email: 'instrutor5@autoconecta.test',
 232 |         telefone: '(83) 99805-1005',
 233 |         municipio: 'Campina Grande',
 234 |         uf: 'PB',
 235 |         status_validacao: 'APROVADO',
 236 |         preco_hora: 75.0,
 237 |         regiao_atuacao: 'Bodocongó, Universitário e Centro — Campina Grande/PB',
 238 |         bio: 'Atende com veículo próprio manual ou no veículo do aluno habilitado para aprimoramento.',
 239 |         autorizacao_numero: 'DEMO-PB-2026-005',
 240 |         autorizacao_validade: validadeFutura,
 241 |         justificativa_validacao: 'Documentação demonstrativa validada.',
 242 |         atende_sem_veiculo: 1,
 243 |         latitude: -7.2165,
 244 |         longitude: -35.9102,
 245 |         veiculo: {
 246 |           modelo: 'Chevrolet Onix LT 1.0',
 247 |           ano: 2022,
 248 |           placa: 'QFE5E25',
 249 |           cambio: 'MANUAL',
 250 |           documento_info: 'CRLV demonstrativo em dia',
 251 |         },
 252 |       },
 253 |       {
 254 |         nome: 'Rafael Mendes',
 255 |         email: 'pendente@autoconecta.test',
 256 |         telefone: '(83) 99806-1006',
 257 |         municipio: 'Patos',
 258 |         uf: 'PB',
 259 |         status_validacao: 'PENDENTE',
 260 |         preco_hora: 82.0,
 261 |         regiao_atuacao: 'Centro e Liberdade — Patos/PB',
 262 |         bio: 'Instrutor prático em processo de validação documental na plataforma AutoConecta.',
 263 |         autorizacao_numero: 'DEMO-PB-2026-006',
 264 |         autorizacao_validade: validadeFutura,
 265 |         justificativa_validacao: null,
 266 |         atende_sem_veiculo: 0,
 267 |         latitude: -7.0281,
 268 |         longitude: -37.2712,
 269 |         veiculo: {
 270 |           modelo: 'Renault Kwid Zen',
 271 |           ano: 2023,
 272 |           placa: 'QFF6F26',
 273 |           cambio: 'MANUAL',
 274 |           documento_info: 'Aguardando conferência demonstrativa',
 275 |         },
 276 |       },
 277 |       {
 278 |         nome: 'Marcos Pereira',
 279 |         email: 'recusado@autoconecta.test',
 280 |         telefone: '(83) 99807-1007',
 281 |         municipio: 'João Pessoa',
 282 |         uf: 'PB',
 283 |         status_validacao: 'RECUSADO',
 284 |         preco_hora: 70.0,
 285 |         regiao_atuacao: 'Mangabeira — João Pessoa/PB',
 286 |         bio: 'Cadastro demonstrativo com documentação incompleta para validação de regras RN01.',
 287 |         autorizacao_numero: 'DEMO-PB-2024-099',
 288 |         autorizacao_validade: formatSqlDate(addDays(today, -30)),
 289 |         justificativa_validacao: 'Autorização demonstrativa vencida. Necessário reenviar credencial atualizada.',
 290 |         atende_sem_veiculo: 0,
 291 |         latitude: -7.1712,
 292 |         longitude: -34.8415,
 293 |         veiculo: null,
 294 |       },
 295 |     ];
 296 | 
 297 |     const instructorIds: Record<string, { userId: number; instrutorId: number; veiculoId: number | null }> = {};
 298 | 
 299 |     for (const item of instrutoresData) {
 300 |       const userId = await upsertUser({
 301 |         nome: item.nome,
 302 |         email: item.email,
 303 |         telefone: item.telefone,
 304 |         municipio: item.municipio,
 305 |         uf: item.uf,
 306 |         perfil: 'INSTRUTOR',
 307 |       });
 308 | 
 309 |       const [existingInst] = await conn.execute<RowDataPacket[]>(
 310 |         'SELECT id FROM instrutores WHERE usuario_id = ?',
 311 |         [userId]
 312 |       );
 313 | 
 314 |       let instrutorId: number;
 315 |       if (existingInst.length > 0) {
 316 |         instrutorId = Number(existingInst[0].id);
 317 |         await conn.execute(
 318 |           `UPDATE instrutores
 319 |              SET status_validacao = ?, preco_hora = ?, regiao_atuacao = ?, bio = ?,
 320 |                  autorizacao_numero = ?, autorizacao_validade = ?, justificativa_validacao = ?,
 321 |                  validado_por = ?, validado_em = ?, atende_sem_veiculo = ?, latitude = ?, longitude = ?
 322 |            WHERE id = ?`,
 323 |           [
 324 |             item.status_validacao,
 325 |             item.preco_hora,
 326 |             item.regiao_atuacao,
 327 |             item.bio,
 328 |             item.autorizacao_numero,
 329 |             item.autorizacao_validade,
 330 |             item.justificativa_validacao,
 331 |             item.status_validacao === 'PENDENTE' ? null : adminUserId,
 332 |             item.status_validacao === 'PENDENTE' ? null : formatSqlDateTime(addDays(today, -2), 14, 0),
 333 |             item.atende_sem_veiculo,
 334 |             item.latitude,
 335 |             item.longitude,
 336 |             instrutorId,
 337 |           ]
 338 |         );
 339 |       } else {
 340 |         const [res] = await conn.execute<ResultSetHeader>(
 341 |           `INSERT INTO instrutores
 342 |              (usuario_id, status_validacao, preco_hora, regiao_atuacao, bio, autorizacao_numero,
 343 |               autorizacao_validade, justificativa_validacao, validado_por, validado_em,
 344 |               aceita_solicitacoes, atende_sem_veiculo, latitude, longitude)
 345 |            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)`,
 346 |           [
 347 |             userId,
 348 |             item.status_validacao,
 349 |             item.preco_hora,
 350 |             item.regiao_atuacao,
 351 |             item.bio,
 352 |             item.autorizacao_numero,
 353 |             item.autorizacao_validade,
 354 |             item.justificativa_validacao,
 355 |             item.status_validacao === 'PENDENTE' ? null : adminUserId,
 356 |             item.status_validacao === 'PENDENTE' ? null : formatSqlDateTime(addDays(today, -2), 14, 0),
 357 |             item.atende_sem_veiculo,
 358 |             item.latitude,
 359 |             item.longitude,
 360 |           ]
 361 |         );
 362 |         instrutorId = res.insertId;
 363 |       }
 364 | 
 365 |       // Veículo demonstrativo
 366 |       let veiculoId: number | null = null;
 367 |       if (item.veiculo) {
 368 |         const [existingVeh] = await conn.execute<RowDataPacket[]>(
 369 |           'SELECT id FROM veiculos WHERE placa = ?',
 370 |           [item.veiculo.placa]
 371 |         );
 372 |         if (existingVeh.length > 0) {
 373 |           veiculoId = Number(existingVeh[0].id);
 374 |         } else {
 375 |           const [vRes] = await conn.execute<ResultSetHeader>(
 376 |             `INSERT INTO veiculos (instrutor_id, modelo, ano, placa, cambio, documento_info, ativo)
 377 |              VALUES (?, ?, ?, ?, ?, ?, 1)`,
 378 |             [
 379 |               instrutorId,
 380 |               item.veiculo.modelo,
 381 |               item.veiculo.ano,
 382 |               item.veiculo.placa,
 383 |               item.veiculo.cambio,
 384 |               item.veiculo.documento_info,
 385 |             ]
 386 |           );
 387 |           veiculoId = vRes.insertId;
 388 |         }
 389 |       }
 390 | 
 391 |       // Documentos demonstrativos fictícios (idempotente)
 392 |       const [existingDocs] = await conn.execute<RowDataPacket[]>(
 393 |         'SELECT id FROM documentos_instrutor WHERE instrutor_id = ?',
 394 |         [instrutorId]
 395 |       );
 396 |       if (existingDocs.length === 0) {
 397 |         const slug = item.email.split('@')[0];
 398 |         const credFile = ensureDemoDocument(
 399 |           `${slug}_credencial_demo.txt`,
 400 |           `DOCUMENTO FICTICIO DE DEMONSTRACAO ACADEMICA (UEPB - AutoConecta)\n` +
 401 |             `Instrutor: ${item.nome}\n` +
 402 |             `Numero Demonstrativo: ${item.autorizacao_numero}\n` +
 403 |             `Validade Demonstrativa: ${item.autorizacao_validade}\n` +
 404 |             `Aviso: Documento meramente ilustrativo sem validade oficial perante orgaos de transito.\n`
 405 |         );
 406 |         const cnhFile = ensureDemoDocument(
 407 |           `${slug}_cnh_demo.txt`,
 408 |           `CNH PROFISSIONAL FICTICIA (AMBIENTE ACADEMICO AUTOCONECTA)\n` +
 409 |             `Titular: ${item.nome}\n` +
 410 |             `Categoria: B / EAR (Demonstrativo)\n` +
 411 |             `Municipio: ${item.municipio} - ${item.uf}\n`
 412 |         );
 413 | 
 414 |         const docStatus =
 415 |           item.status_validacao === 'APROVADO'
 416 |             ? 'APROVADO'
 417 |             : item.status_validacao === 'RECUSADO'
 418 |             ? 'RECUSADO'
 419 |             : 'PENDENTE';
 420 | 
 421 |         await conn.execute(
 422 |           `INSERT INTO documentos_instrutor
 423 |              (instrutor_id, tipo, status, nome_original, nome_armazenado, caminho_privado, mime_type, tamanho_bytes, observacao_admin)
 424 |            VALUES (?, 'CREDENCIAL_INSTRUTOR', ?, ?, ?, ?, 'text/plain', ?, ?)`,
 425 |           [
 426 |             instrutorId,
 427 |             docStatus,
 428 |             `credencial_${slug}_demo.txt`,
 429 |             `${slug}_credencial_demo.txt`,
 430 |             credFile.fullPath,
 431 |             credFile.size,
 432 |             item.justificativa_validacao,
 433 |           ]
 434 |         );
 435 |         await conn.execute(
 436 |           `INSERT INTO documentos_instrutor
 437 |              (instrutor_id, tipo, status, nome_original, nome_armazenado, caminho_privado, mime_type, tamanho_bytes, observacao_admin)
 438 |            VALUES (?, 'CNH_PROFISSIONAL', ?, ?, ?, ?, 'text/plain', ?, ?)`,
 439 |           [
 440 |             instrutorId,
 441 |             docStatus,
 442 |             `cnh_${slug}_demo.txt`,
 443 |             `${slug}_cnh_demo.txt`,
 444 |             cnhFile.fullPath,
 445 |             cnhFile.size,
 446 |             item.justificativa_validacao,
 447 |           ]
 448 |         );
 449 |       }
 450 | 
 451 |       // Disponibilidades (Segunda a Sábado: 1..6, manhã e tarde)
 452 |       const [existingDisp] = await conn.execute<RowDataPacket[]>(
 453 |         'SELECT id FROM disponibilidades WHERE instrutor_id = ?',
 454 |         [instrutorId]
 455 |       );
 456 |       if (existingDisp.length === 0) {
 457 |         const dias = [1, 2, 3, 4, 5, 6];
 458 |         for (const dia of dias) {
 459 |           await conn.execute(
 460 |             `INSERT INTO disponibilidades (instrutor_id, dia_semana, hora_inicio, hora_fim, regiao_atendimento, ativo)
 461 |              VALUES (?, ?, '08:00:00', '12:00:00', ?, 1)`,
 462 |             [instrutorId, dia, item.regiao_atuacao]
 463 |           );
 464 |           if (dia <= 5) {
 465 |             await conn.execute(
 466 |               `INSERT INTO disponibilidades (instrutor_id, dia_semana, hora_inicio, hora_fim, regiao_atendimento, ativo)
 467 |                VALUES (?, ?, '14:00:00', '18:00:00', ?, 1)`,
 468 |               [instrutorId, dia, item.regiao_atuacao]
 469 |             );
 470 |           }
 471 |         }
 472 |       }
 473 | 
 474 |       instructorIds[item.email] = { userId, instrutorId, veiculoId };
 475 |     }
 476 | 
 477 |     // 4. Agendamentos demonstrativos (idempotente: só cria se ainda não houver agendamentos)
 478 |     const [existingAgend] = await conn.execute<RowDataPacket[]>(
 479 |       'SELECT COUNT(*) AS total FROM agendamentos'
 480 |     );
 481 | 
 482 |     if (Number(existingAgend[0].total) === 0) {
 483 |       const carlos = instructorIds['instrutor@autoconecta.test'];
 484 |       const diego = instructorIds['instrutor2@autoconecta.test'];
 485 |       const mariana = instructorIds['instrutor3@autoconecta.test'];
 486 |       const roberto = instructorIds['instrutor4@autoconecta.test'];
 487 | 
 488 |       const pastDay1 = addDays(today, -6);
 489 |       const pastDay2 = addDays(today, -3);
 490 |       const pastDay3 = addDays(today, -1);
 491 |       const futureDay1 = nextWeekday(today, 2, 1); // Próxima terça
 492 |       const futureDay2 = nextWeekday(today, 4, 1); // Próxima quinta
 493 |       const futureDay3 = nextWeekday(today, 5, 2); // Próxima sexta
 494 |       const futureDay4 = nextWeekday(today, 1, 2); // Próxima segunda
 495 | 
 496 |       // Agendamento 1: CONCLUIDO + Pagamento CONFIRMADO + RegistroAula + Avaliação (Carlos + João)
 497 |       const [ag1] = await conn.execute<ResultSetHeader>(
 498 |         `INSERT INTO agendamentos
 499 |            (candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minutos,
 500 |             tipo_servico, ponto_encontro, preco_contratado, status)
 501 |          VALUES (?, ?, ?, ?, ?, 60, 'AULA_AVULSA', 'Praça Getúlio Vargas, Centro — Patos/PB', 80.00, 'CONCLUIDO')`,
 502 |         [cand1Id, carlos.instrutorId, carlos.veiculoId, formatSqlDateTime(pastDay1, 9, 0), formatSqlDateTime(pastDay1, 10, 0)]
 503 |       );
 504 |       await conn.execute(
 505 |         `INSERT INTO pagamentos
 506 |            (agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,
 507 |             meio_pagamento, status, provedor, transacao_externa_id, demonstrativo, confirmado_em)
 508 |          VALUES (?, 80.00, 8.00, 72.00, 10.00, 'PIX_DEMO', 'CONFIRMADO', 'MockPaymentProvider', 'MOCK-SEED-001', 1, ?)`,
 509 |         [ag1.insertId, formatSqlDateTime(pastDay1, 8, 45)]
 510 |       );
 511 |       await conn.execute(
 512 |         `INSERT INTO registros_aula
 513 |            (agendamento_id, hora_inicio_real, hora_fim_real, exercicios, pontos_melhoria, observacoes, concluido_em)
 514 |          VALUES (?, ?, ?, ?, ?, ?, ?)`,
 515 |         [
 516 |           ag1.insertId,
 517 |           formatSqlDateTime(pastDay1, 9, 2),
 518 |           formatSqlDateTime(pastDay1, 10, 2),
 519 |           'Controle da embreagem, saída em aclive, troca de 1ª para 2ª e 3ª marcha em via residencial.',
 520 |           'Praticar retomadas mais suaves em lombadas e checagem antecipada dos retrovisores.',
 521 |           'Excelente evolução na primeira aula prática.',
 522 |           formatSqlDateTime(pastDay1, 10, 5),
 523 |         ]
 524 |       );
 525 |       await conn.execute(
 526 |         `INSERT INTO avaliacoes (agendamento_id, candidato_id, instrutor_id, nota, comentario)
 527 |          VALUES (?, ?, ?, 5, 'Explicações muito claras, paciência nas manobras e ótima didática.')`,
 528 |         [ag1.insertId, cand1Id, carlos.instrutorId]
 529 |       );
 530 |       await conn.execute(
 531 |         `INSERT INTO historico_agendamentos (agendamento_id, usuario_id, status_anterior, status_novo, data_hora_nova, observacao)
 532 |          VALUES (?, ?, NULL, 'SOLICITADO', ?, 'Solicitação inicial de aula prática.'),
 533 |                 (?, ?, 'SOLICITADO', 'CONFIRMADO', ?, 'Confirmado pelo instrutor.'),
 534 |                 (?, ?, 'CONFIRMADO', 'CONCLUIDO', ?, 'Aula concluída com relatório registrado.')`,
 535 |         [
 536 |           ag1.insertId, cand1UserId, formatSqlDateTime(pastDay1, 9, 0),
 537 |           ag1.insertId, carlos.userId, formatSqlDateTime(pastDay1, 9, 0),
 538 |           ag1.insertId, carlos.userId, formatSqlDateTime(pastDay1, 9, 0),
 539 |         ]
 540 |       );
 541 | 
 542 |       // Agendamento 2: CONCLUIDO SEM AVALIAÇÃO ainda (para o candidato testar avaliação ao vivo na apresentação!)
 543 |       const [ag2] = await conn.execute<ResultSetHeader>(
 544 |         `INSERT INTO agendamentos
 545 |            (candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minutos,
 546 |             tipo_servico, ponto_encontro, preco_contratado, status)
 547 |          VALUES (?, ?, ?, ?, ?, 60, 'BALIZA_MANOBRAS', 'Av. Solon de Lucena, Centro — Patos/PB', 80.00, 'CONCLUIDO')`,
 548 |         [cand1Id, carlos.instrutorId, carlos.veiculoId, formatSqlDateTime(pastDay2, 14, 0), formatSqlDateTime(pastDay2, 15, 0)]
 549 |       );
 550 |       await conn.execute(
 551 |         `INSERT INTO pagamentos
 552 |            (agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,
 553 |             meio_pagamento, status, provedor, transacao_externa_id, demonstrativo, confirmado_em)
 554 |          VALUES (?, 80.00, 8.00, 72.00, 10.00, 'CARTAO_DEMO', 'CONFIRMADO', 'MockPaymentProvider', 'MOCK-SEED-002', 1, ?)`,
 555 |         [ag2.insertId, formatSqlDateTime(pastDay2, 13, 30)]
 556 |       );
 557 |       await conn.execute(
 558 |         `INSERT INTO registros_aula
 559 |            (agendamento_id, hora_inicio_real, hora_fim_real, exercicios, pontos_melhoria, observacoes, concluido_em)
 560 |          VALUES (?, ?, ?, ?, ?, ?, ?)`,
 561 |         [
 562 |           ag2.insertId,
 563 |           formatSqlDateTime(pastDay2, 14, 0),
 564 |           formatSqlDateTime(pastDay2, 15, 0),
 565 |           'Baliza entre cones, estacionamento paralelo e manobra de marcha à ré com alinhamento.',
 566 |           'Controlar melhor o tempo de esterçamento do volante na entrada da vaga.',
 567 |           'Candidato pronto para intensificar percurso de exame.',
 568 |           formatSqlDateTime(pastDay2, 15, 4),
 569 |         ]
 570 |       );
 571 | 
 572 |       // Agendamento 3: CONFIRMADO (futuro — pronto para chat, pagamento demo e registro/conclusão de aula!)
 573 |       const [ag3] = await conn.execute<ResultSetHeader>(
 574 |         `INSERT INTO agendamentos
 575 |            (candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minutos,
 576 |             tipo_servico, ponto_encontro, preco_contratado, status)
 577 |          VALUES (?, ?, ?, ?, ?, 60, 'DIRECAO_URBANA', 'Praça Edvaldo Motta, Centro — Patos/PB', 80.00, 'CONFIRMADO')`,
 578 |         [cand1Id, carlos.instrutorId, carlos.veiculoId, formatSqlDateTime(futureDay1, 9, 0), formatSqlDateTime(futureDay1, 10, 0)]
 579 |       );
 580 |       await conn.execute(
 581 |         `INSERT INTO pagamentos
 582 |            (agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,
 583 |             meio_pagamento, status, provedor, transacao_externa_id, demonstrativo)
 584 |          VALUES (?, 80.00, 8.00, 72.00, 10.00, 'PIX_DEMO', 'AGUARDANDO_CONFIRMACAO', 'MockPaymentProvider', 'MOCK-SEED-003', 1)`,
 585 |         [ag3.insertId]
 586 |       );
 587 |       await conn.execute(
 588 |         `INSERT INTO mensagens (agendamento_id, remetente_id, conteudo, data_envio)
 589 |          VALUES (?, ?, 'Olá João! Confirmo nosso ponto de encontro na Praça Edvaldo Motta às 09:00.', ?),
 590 |                 (?, ?, 'Combinado, professor Carlos! Estarei lá com 10 minutos de antecedência.', ?),
 591 |                 (?, ?, 'Perfeito! Vamos treinar percurso urbano e conversões à esquerda.', ?)`,
 592 |         [
 593 |           ag3.insertId, carlos.userId, formatSqlDateTime(pastDay3, 16, 10),
 594 |           ag3.insertId, cand1UserId, formatSqlDateTime(pastDay3, 16, 18),
 595 |           ag3.insertId, carlos.userId, formatSqlDateTime(pastDay3, 16, 22),
 596 |         ]
 597 |       );
 598 | 
 599 |       // Agendamento 4: SOLICITADO (aguardando decisão do instrutor Carlos!)
 600 |       await conn.execute<ResultSetHeader>(
 601 |         `INSERT INTO agendamentos
 602 |            (candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minutos,
 603 |             tipo_servico, ponto_encontro, preco_contratado, status)
 604 |          VALUES (?, ?, ?, ?, ?, 60, 'REFORCO_EXAME', 'Rodoviária Nova, Belo Horizonte — Patos/PB', 80.00, 'SOLICITADO')`,
 605 |         [cand1Id, carlos.instrutorId, carlos.veiculoId, formatSqlDateTime(futureDay2, 14, 0), formatSqlDateTime(futureDay2, 15, 0)]
 606 |       );
 607 | 
 608 |       // Agendamento 5: CONCLUIDO + Avaliação para Diego Andrade
 609 |       const [ag5] = await conn.execute<ResultSetHeader>(
 610 |         `INSERT INTO agendamentos
 611 |            (candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minutos,
 612 |             tipo_servico, ponto_encontro, preco_contratado, status)
 613 |          VALUES (?, ?, ?, ?, ?, 60, 'DIRECAO_URBANA', 'Shopping Patos — Patos/PB', 95.00, 'CONCLUIDO')`,
 614 |         [cand2Id, diego.instrutorId, diego.veiculoId, formatSqlDateTime(pastDay2, 10, 0), formatSqlDateTime(pastDay2, 11, 0)]
 615 |       );
 616 |       await conn.execute(
 617 |         `INSERT INTO pagamentos
 618 |            (agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,
 619 |             meio_pagamento, status, provedor, transacao_externa_id, demonstrativo, confirmado_em)
 620 |          VALUES (?, 95.00, 9.50, 85.50, 10.00, 'PIX_DEMO', 'CONFIRMADO', 'MockPaymentProvider', 'MOCK-SEED-004', 1, ?)`,
 621 |         [ag5.insertId, formatSqlDateTime(pastDay2, 9, 45)]
 622 |       );
 623 |       await conn.execute(
 624 |         `INSERT INTO registros_aula
 625 |            (agendamento_id, hora_inicio_real, hora_fim_real, exercicios, pontos_melhoria, concluido_em)
 626 |          VALUES (?, ?, ?, ?, ?, ?)`,
 627 |         [
 628 |           ag5.insertId,
 629 |           formatSqlDateTime(pastDay2, 10, 0),
 630 |           formatSqlDateTime(pastDay2, 11, 0),
 631 |           'Adaptação ao câmbio automático, frenagem progressiva e rotatórias.',
 632 |           'Manter distância segura em avenidas movimentadas.',
 633 |           formatSqlDateTime(pastDay2, 11, 3),
 634 |         ]
 635 |       );
 636 |       await conn.execute(
 637 |         `INSERT INTO avaliacoes (agendamento_id, candidato_id, instrutor_id, nota, comentario)
 638 |          VALUES (?, ?, ?, 5, 'Carro automático excelente e instrutor muito tranquilo.')`,
 639 |         [ag5.insertId, cand2Id, diego.instrutorId]
 640 |       );
 641 | 
 642 |       // Agendamento 6: CONCLUIDO + Avaliação para Mariana Costa (Campina Grande)
 643 |       const [ag6] = await conn.execute<ResultSetHeader>(
 644 |         `INSERT INTO agendamentos
 645 |            (candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minutos,
 646 |             tipo_servico, ponto_encontro, preco_contratado, status)
 647 |          VALUES (?, ?, ?, ?, ?, 60, 'REFORCO_EXAME', 'Parque da Criança, Catolé — Campina Grande/PB', 85.00, 'CONCLUIDO')`,
 648 |         [cand2Id, mariana.instrutorId, mariana.veiculoId, formatSqlDateTime(pastDay3, 8, 0), formatSqlDateTime(pastDay3, 9, 0)]
 649 |       );
 650 |       await conn.execute(
 651 |         `INSERT INTO pagamentos
 652 |            (agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,
 653 |             meio_pagamento, status, provedor, transacao_externa_id, demonstrativo, confirmado_em)
 654 |          VALUES (?, 85.00, 8.50, 76.50, 10.00, 'BOLETO_DEMO', 'CONFIRMADO', 'MockPaymentProvider', 'MOCK-SEED-005', 1, ?)`,
 655 |         [ag6.insertId, formatSqlDateTime(pastDay3, 7, 45)]
 656 |       );
 657 |       await conn.execute(
 658 |         `INSERT INTO registros_aula
 659 |            (agendamento_id, hora_inicio_real, hora_fim_real, exercicios, pontos_melhoria, concluido_em)
 660 |          VALUES (?, ?, ?, ?, ?, ?)`,
 661 |         [
 662 |           ag6.insertId,
 663 |           formatSqlDateTime(pastDay3, 8, 0),
 664 |           formatSqlDateTime(pastDay3, 9, 0),
 665 |           'Simulado completo de percurso do exame prático e baliza cronometrada.',
 666 |           'Sinalizar antecipadamente em mudanças de faixa.',
 667 |           formatSqlDateTime(pastDay3, 9, 2),
 668 |         ]
 669 |       );
 670 |       await conn.execute(
 671 |         `INSERT INTO avaliacoes (agendamento_id, candidato_id, instrutor_id, nota, comentario)
 672 |          VALUES (?, ?, ?, 5, 'Simulado muito fiel ao exame prático, me deu bastante confiança!')`,
 673 |         [ag6.insertId, cand2Id, mariana.instrutorId]
 674 |       );
 675 | 
 676 |       // Agendamento 7: REAGENDAMENTO_PROPOSTO (para testar resposta de reagendamento!)
 677 |       await conn.execute<ResultSetHeader>(
 678 |         `INSERT INTO agendamentos
 679 |            (candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minutos,
 680 |             tipo_servico, ponto_encontro, preco_contratado, status, status_anterior,
 681 |             data_hora_proposta, data_hora_fim_proposta, proposto_por, motivo_alteracao)
 682 |          VALUES (?, ?, ?, ?, ?, 60, 'RODOVIA', 'Entrada UEPB, Bodocongó — Campina Grande/PB', 85.00,
 683 |                  'REAGENDAMENTO_PROPOSTO', 'CONFIRMADO', ?, ?, 'INSTRUTOR',
 684 |                  'Ajuste de agenda devido a manutenção preventiva do veículo.')`,
 685 |         [
 686 |           cand2Id,
 687 |           mariana.instrutorId,
 688 |           mariana.veiculoId,
 689 |           formatSqlDateTime(futureDay3, 9, 0),
 690 |           formatSqlDateTime(futureDay3, 10, 0),
 691 |           formatSqlDateTime(futureDay4, 15, 0),
 692 |           formatSqlDateTime(futureDay4, 16, 0),
 693 |         ]
 694 |       );
 695 | 
 696 |       // Agendamento 8: CONFIRMADO com Roberto (João Pessoa) + Pagamento RECUSADO para histórico
 697 |       const [ag8] = await conn.execute<ResultSetHeader>(
 698 |         `INSERT INTO agendamentos
 699 |            (candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minutos,
 700 |             tipo_servico, ponto_encontro, preco_contratado, status)
 701 |          VALUES (?, ?, ?, ?, ?, 60, 'AULA_AVULSA', 'Orla de Tambaú — João Pessoa/PB', 100.00, 'CONFIRMADO')`,
 702 |         [cand2Id, roberto.instrutorId, roberto.veiculoId, formatSqlDateTime(futureDay3, 16, 0), formatSqlDateTime(futureDay3, 17, 0)]
 703 |       );
 704 |       await conn.execute(
 705 |         `INSERT INTO pagamentos
 706 |            (agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,
 707 |             meio_pagamento, status, provedor, transacao_externa_id, demonstrativo)
 708 |          VALUES (?, 100.00, 10.00, 90.00, 10.00, 'CARTAO_DEMO', 'RECUSADO', 'MockPaymentProvider', 'MOCK-SEED-006', 1)`,
 709 |         [ag8.insertId]
 710 |       );
 711 | 
 712 |       // Recalcular médias de avaliações dos instrutores
 713 |       await conn.execute(`
 714 |         UPDATE instrutores i
 715 |         LEFT JOIN (
 716 |           SELECT instrutor_id, ROUND(AVG(nota), 2) AS media, COUNT(*) AS total
 717 |           FROM avaliacoes
 718 |           GROUP BY instrutor_id
 719 |         ) a ON a.instrutor_id = i.id
 720 |         SET i.nota_media = COALESCE(a.media, 0.00),
 721 |             i.total_avaliacoes = COALESCE(a.total, 0)
 722 |       `);
 723 | 
 724 |       // 5. Denúncia demonstrativa
 725 |       await conn.execute(
 726 |         `INSERT INTO denuncias (agendamento_id, autor_id, denunciado_id, motivo, descricao, status)
 727 |          VALUES (?, ?, ?, 'Divergência no ponto de encontro',
 728 |                  'Houve um pequeno desencontro no local combinado inicialmente; solicito orientações para padronização de pontos de embarque.',
 729 |                  'ABERTA')`,
 730 |         [ag1.insertId, cand1UserId, carlos.userId]
 731 |       );
 732 | 
 733 |       // 6. Registros iniciais de auditoria
 734 |       const auditEntries = [
 735 |         [adminUserId, 'INSTRUTOR', String(carlos.instrutorId), 'VALIDACAO_APROVADA', 'Instrutor Carlos Silva aprovado em validação acadêmica.'],
 736 |         [adminUserId, 'INSTRUTOR', String(diego.instrutorId), 'VALIDACAO_APROVADA', 'Instrutor Diego Andrade aprovado em validação acadêmica.'],
 737 |         [adminUserId, 'INSTRUTOR', String(instructorIds['recusado@autoconecta.test'].instrutorId), 'VALIDACAO_RECUSADA', 'Cadastro recusado por autorização demonstrativa vencida.'],
 738 |         [carlos.userId, 'AGENDAMENTO', String(ag1.insertId), 'AULA_CONCLUIDA', 'Aula concluída com relatório pedagógico interno.'],
 739 |         [cand1UserId, 'PAGAMENTO', 'MOCK-SEED-001', 'PAGAMENTO_CONFIRMADO_DEMO', 'Pagamento demonstrativo confirmado pelo MockPaymentProvider.'],
 740 |         [cand1UserId, 'DENUNCIA', '1', 'DENUNCIA_REGISTRADA', 'Ocorrência registrada vinculada ao agendamento #1.'],
 741 |       ];
 742 | 
 743 |       for (const [respId, ent, entId, acao, det] of auditEntries) {
 744 |         await conn.execute(
 745 |           `INSERT INTO auditoria (responsavel_id, entidade, entidade_id, acao, detalhes, ip_origem)
 746 |            VALUES (?, ?, ?, ?, ?, '127.0.0.1')`,
 747 |           [respId, ent, entId, acao, det]
 748 |         );
 749 |       }
 750 |     }
 751 | 
 752 |     await conn.commit();
 753 |     console.log('[DB:SEED] Dados demonstrativos inseridos/verificados com sucesso.');
 754 |   } catch (err) {
 755 |     await conn.rollback();
 756 |     throw err;
 757 |   } finally {
 758 |     conn.release();
 759 |   }
 760 | }
 761 | 
 762 | if (require.main === module) {
 763 |   runSeed()
 764 |     .then(() => process.exit(0))
 765 |     .catch((err) => {
 766 |       console.error('[DB:SEED] Erro ao executar seed:', err);
 767 |       process.exit(1);
 768 |     });
 769 | }
 770 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `fs` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `path` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `bcryptjs` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `mysql2/promise` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../config/env` para uso neste arquivo.
- **Linha 7:** Linha em branco para separação visual entre blocos.
- **Linha 8:** Declara função ou componente funcional React reutilizável.
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const pad = (n: number) => String(n).padStart(2, '0');`).
- **Linha 10:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 11:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 12:** Linha em branco para separação visual entre blocos.
- **Linha 13:** Declara função ou componente funcional React reutilizável.
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const pad = (n: number) => String(n).padStart(2, '0');`).
- **Linha 15:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 16:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 17:** Linha em branco para separação visual entre blocos.
- **Linha 18:** Declara função ou componente funcional React reutilizável.
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const d = new Date(base);`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`d.setDate(d.getDate() + days);`).
- **Linha 21:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 22:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 23:** Linha em branco para separação visual entre blocos.
- **Linha 24:** Declara função ou componente funcional React reutilizável.
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const d = addDays(base, minDaysAhead);`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`while (d.getDay() !== targetDow) {`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`d.setDate(d.getDate() + 1);`).
- **Linha 28:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 29:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 30:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 31:** Linha em branco para separação visual entre blocos.
- **Linha 32:** Declara função ou componente funcional React reutilizável.
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fs.mkdirSync(env.DEMO_DOCS_DIR, { recursive: true });`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const fullPath = path.join(env.DEMO_DOCS_DIR, fileName);`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fs.writeFileSync(fullPath, content, 'utf-8');`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const stats = fs.statSync(fullPath);`).
- **Linha 37:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 38:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 39:** Linha em branco para separação visual entre blocos.
- **Linha 40:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 41:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 42:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 43:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 44:** Linha em branco para separação visual entre blocos.
- **Linha 45:** Executa hashing/verificação segura de senha com `bcryptjs` (senhas nunca são gravadas em texto puro).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const today = new Date();`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const validadeFutura = formatSqlDate(addDays(today, 365));`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const validadeFutura2 = formatSqlDate(addDays(today, 540));`).
- **Linha 49:** Linha em branco para separação visual entre blocos.
- **Linha 50:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: string;`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: string;`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: string;`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: string;`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: string;`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: 'CANDIDATO' | 'INSTRUTOR' | 'ADMIN';`).
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}): Promise<number> {`).
- **Linha 58:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'SELECT id FROM usuarios WHERE email = ?',`).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[u.email]`).
- **Linha 61:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 62:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const id = Number(existing[0].id);`).
- **Linha 64:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``UPDATE usuarios`).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SET nome = ?, telefone = ?, municipio = ?, uf = ?, perfil = ?, status_conta = 'A`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE id = ?`,`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[u.nome, u.telefone, u.municipio, u.uf, u.perfil, id]`).
- **Linha 69:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 70:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 71:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 72:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO usuarios (nome, email, senha_hash, telefone, municipio, uf, perfil,`).
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, ?, ?, 'ATIVO')`,`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[u.nome, u.email, senhaHash, u.telefone, u.municipio, u.uf, u.perfil]`).
- **Linha 76:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 77:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 78:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 79:** Linha em branco para separação visual entre blocos.
- **Linha 80:** Comentário explicativo de código / documentação interna.
- **Linha 81:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: 'Administrador AutoConecta',`).
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: 'admin@autoconecta.test',`).
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: '(83) 99900-0001',`).
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: 'Patos',`).
- **Linha 86:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: 'PB',`).
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: 'ADMIN',`).
- **Linha 88:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 89:** Linha em branco para separação visual entre blocos.
- **Linha 90:** Comentário explicativo de código / documentação interna.
- **Linha 91:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: 'João Henrique Almeida',`).
- **Linha 93:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: 'candidato@autoconecta.test',`).
- **Linha 94:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: '(83) 99911-2233',`).
- **Linha 95:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: 'Patos',`).
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: 'PB',`).
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: 'CANDIDATO',`).
- **Linha 98:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 99:** Linha em branco para separação visual entre blocos.
- **Linha 100:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: 'Ana Paula Ferreira',`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: 'candidato2@autoconecta.test',`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: '(83) 99922-3344',`).
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: 'Campina Grande',`).
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: 'PB',`).
- **Linha 106:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: 'CANDIDATO',`).
- **Linha 107:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 108:** Linha em branco para separação visual entre blocos.
- **Linha 109:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 110:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`usuarioId: number,`).
- **Linha 111:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`objetivo: string,`).
- **Linha 112:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`categoria: string`).
- **Linha 113:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<number> {`).
- **Linha 114:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'SELECT id FROM candidatos WHERE usuario_id = ?',`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[usuarioId]`).
- **Linha 117:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 118:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 119:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 120:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 121:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO candidatos (usuario_id, objetivo, categoria) VALUES (?, ?, ?)`,`).
- **Linha 123:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[usuarioId, objetivo, categoria]`).
- **Linha 124:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 125:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 126:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 127:** Linha em branco para separação visual entre blocos.
- **Linha 128:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 129:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 130:** Linha em branco para separação visual entre blocos.
- **Linha 131:** Comentário explicativo de código / documentação interna.
- **Linha 132:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const instrutoresData = [`).
- **Linha 133:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 134:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: 'Carlos Silva',`).
- **Linha 135:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: 'instrutor@autoconecta.test',`).
- **Linha 136:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: '(83) 99801-1001',`).
- **Linha 137:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: 'Patos',`).
- **Linha 138:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: 'PB',`).
- **Linha 139:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_validacao: 'APROVADO',`).
- **Linha 140:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora: 80.0,`).
- **Linha 141:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atuacao: 'Centro, Belo Horizonte e Brasília — Patos/PB',`).
- **Linha 142:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bio: 'Instrutor prático credenciado com foco em primeira habilitação, saída em a`).
- **Linha 143:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_numero: 'DEMO-PB-2026-001',`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_validade: validadeFutura,`).
- **Linha 145:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa_validacao: 'Documentação demonstrativa verificada em conformidade `).
- **Linha 146:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`atende_sem_veiculo: 0,`).
- **Linha 147:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`latitude: -7.0244,`).
- **Linha 148:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`longitude: -37.277,`).
- **Linha 149:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculo: {`).
- **Linha 150:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`modelo: 'Fiat Argo Drive 1.0',`).
- **Linha 151:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ano: 2022,`).
- **Linha 152:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placa: 'QFA1A21',`).
- **Linha 153:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cambio: 'MANUAL',`).
- **Linha 154:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`documento_info: 'CRLV demonstrativo regular e duplo comando verificado',`).
- **Linha 155:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 156:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 157:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: 'Diego Andrade',`).
- **Linha 159:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: 'instrutor2@autoconecta.test',`).
- **Linha 160:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: '(83) 99802-1002',`).
- **Linha 161:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: 'Patos',`).
- **Linha 162:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: 'PB',`).
- **Linha 163:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_validacao: 'APROVADO',`).
- **Linha 164:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora: 95.0,`).
- **Linha 165:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atuacao: 'Salgadinho, Jatobá e Centro — Patos/PB',`).
- **Linha 166:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bio: 'Especialista em veículos automáticos, retomada da direção para habilitados`).
- **Linha 167:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_numero: 'DEMO-PB-2026-002',`).
- **Linha 168:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_validade: validadeFutura,`).
- **Linha 169:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa_validacao: 'Credencial demonstrativa aprovada.',`).
- **Linha 170:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`atende_sem_veiculo: 0,`).
- **Linha 171:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`latitude: -7.0189,`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`longitude: -37.2845,`).
- **Linha 173:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculo: {`).
- **Linha 174:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`modelo: 'Hyundai HB20 Comfort',`).
- **Linha 175:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ano: 2023,`).
- **Linha 176:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placa: 'QFB2B22',`).
- **Linha 177:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cambio: 'AUTOMATICO',`).
- **Linha 178:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`documento_info: 'CRLV demonstrativo 2026 em dia',`).
- **Linha 179:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 180:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 181:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 182:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: 'Mariana Costa',`).
- **Linha 183:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: 'instrutor3@autoconecta.test',`).
- **Linha 184:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: '(83) 99803-1003',`).
- **Linha 185:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: 'Campina Grande',`).
- **Linha 186:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: 'PB',`).
- **Linha 187:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_validacao: 'APROVADO',`).
- **Linha 188:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora: 85.0,`).
- **Linha 189:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atuacao: 'Prata, Catolé e Centro — Campina Grande/PB',`).
- **Linha 190:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bio: 'Aulas práticas pacientes e estruturadas para exame prático, estacionamento`).
- **Linha 191:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_numero: 'DEMO-PB-2026-003',`).
- **Linha 192:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_validade: validadeFutura2,`).
- **Linha 193:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa_validacao: 'Documentação demonstrativa validada.',`).
- **Linha 194:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`atende_sem_veiculo: 0,`).
- **Linha 195:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`latitude: -7.2306,`).
- **Linha 196:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`longitude: -35.8811,`).
- **Linha 197:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculo: {`).
- **Linha 198:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`modelo: 'Volkswagen Polo Track',`).
- **Linha 199:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ano: 2023,`).
- **Linha 200:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placa: 'QFC3C23',`).
- **Linha 201:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cambio: 'MANUAL',`).
- **Linha 202:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`documento_info: 'CRLV demonstrativo regular',`).
- **Linha 203:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 204:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 205:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 206:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: 'Roberto Almeida',`).
- **Linha 207:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: 'instrutor4@autoconecta.test',`).
- **Linha 208:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: '(83) 99804-1004',`).
- **Linha 209:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: 'João Pessoa',`).
- **Linha 210:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: 'PB',`).
- **Linha 211:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_validacao: 'APROVADO',`).
- **Linha 212:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora: 100.0,`).
- **Linha 213:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atuacao: 'Manaíra, Tambaú e Bancários — João Pessoa/PB',`).
- **Linha 214:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bio: 'Treinamento em vias expressas, direção defensiva e adaptação para veículos`).
- **Linha 215:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_numero: 'DEMO-PB-2026-004',`).
- **Linha 216:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_validade: validadeFutura2,`).
- **Linha 217:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa_validacao: 'Documentação demonstrativa validada.',`).
- **Linha 218:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`atende_sem_veiculo: 0,`).
- **Linha 219:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`latitude: -7.1195,`).
- **Linha 220:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`longitude: -34.845,`).
- **Linha 221:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculo: {`).
- **Linha 222:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`modelo: 'Toyota Yaris Hatch XL',`).
- **Linha 223:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ano: 2024,`).
- **Linha 224:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placa: 'QFD4D24',`).
- **Linha 225:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cambio: 'AUTOMATICO',`).
- **Linha 226:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`documento_info: 'CRLV demonstrativo 2026',`).
- **Linha 227:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 228:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 229:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 230:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: 'Fernanda Oliveira',`).
- **Linha 231:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: 'instrutor5@autoconecta.test',`).
- **Linha 232:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: '(83) 99805-1005',`).
- **Linha 233:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: 'Campina Grande',`).
- **Linha 234:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: 'PB',`).
- **Linha 235:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_validacao: 'APROVADO',`).
- **Linha 236:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora: 75.0,`).
- **Linha 237:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atuacao: 'Bodocongó, Universitário e Centro — Campina Grande/PB',`).
- **Linha 238:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bio: 'Atende com veículo próprio manual ou no veículo do aluno habilitado para a`).
- **Linha 239:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_numero: 'DEMO-PB-2026-005',`).
- **Linha 240:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_validade: validadeFutura,`).
- **Linha 241:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa_validacao: 'Documentação demonstrativa validada.',`).
- **Linha 242:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`atende_sem_veiculo: 1,`).
- **Linha 243:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`latitude: -7.2165,`).
- **Linha 244:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`longitude: -35.9102,`).
- **Linha 245:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculo: {`).
- **Linha 246:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`modelo: 'Chevrolet Onix LT 1.0',`).
- **Linha 247:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ano: 2022,`).
- **Linha 248:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placa: 'QFE5E25',`).
- **Linha 249:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cambio: 'MANUAL',`).
- **Linha 250:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`documento_info: 'CRLV demonstrativo em dia',`).
- **Linha 251:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 252:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 253:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 254:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: 'Rafael Mendes',`).
- **Linha 255:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: 'pendente@autoconecta.test',`).
- **Linha 256:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: '(83) 99806-1006',`).
- **Linha 257:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: 'Patos',`).
- **Linha 258:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: 'PB',`).
- **Linha 259:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_validacao: 'PENDENTE',`).
- **Linha 260:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora: 82.0,`).
- **Linha 261:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atuacao: 'Centro e Liberdade — Patos/PB',`).
- **Linha 262:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bio: 'Instrutor prático em processo de validação documental na plataforma AutoCo`).
- **Linha 263:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_numero: 'DEMO-PB-2026-006',`).
- **Linha 264:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_validade: validadeFutura,`).
- **Linha 265:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa_validacao: null,`).
- **Linha 266:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`atende_sem_veiculo: 0,`).
- **Linha 267:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`latitude: -7.0281,`).
- **Linha 268:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`longitude: -37.2712,`).
- **Linha 269:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculo: {`).
- **Linha 270:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`modelo: 'Renault Kwid Zen',`).
- **Linha 271:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ano: 2023,`).
- **Linha 272:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`placa: 'QFF6F26',`).
- **Linha 273:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cambio: 'MANUAL',`).
- **Linha 274:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`documento_info: 'Aguardando conferência demonstrativa',`).
- **Linha 275:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 276:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 277:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{`).
- **Linha 278:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: 'Marcos Pereira',`).
- **Linha 279:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: 'recusado@autoconecta.test',`).
- **Linha 280:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: '(83) 99807-1007',`).
- **Linha 281:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: 'João Pessoa',`).
- **Linha 282:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: 'PB',`).
- **Linha 283:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_validacao: 'RECUSADO',`).
- **Linha 284:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora: 70.0,`).
- **Linha 285:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atuacao: 'Mangabeira — João Pessoa/PB',`).
- **Linha 286:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bio: 'Cadastro demonstrativo com documentação incompleta para validação de regra`).
- **Linha 287:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_numero: 'DEMO-PB-2024-099',`).
- **Linha 288:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_validade: formatSqlDate(addDays(today, -30)),`).
- **Linha 289:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa_validacao: 'Autorização demonstrativa vencida. Necessário reenviar`).
- **Linha 290:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`atende_sem_veiculo: 0,`).
- **Linha 291:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`latitude: -7.1712,`).
- **Linha 292:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`longitude: -34.8415,`).
- **Linha 293:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculo: null,`).
- **Linha 294:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 295:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 296:** Linha em branco para separação visual entre blocos.
- **Linha 297:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const instructorIds: Record<string, { userId: number; instrutorId: number; veicu`).
- **Linha 298:** Linha em branco para separação visual entre blocos.
- **Linha 299:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (const item of instrutoresData) {`).
- **Linha 300:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 301:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: item.nome,`).
- **Linha 302:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: item.email,`).
- **Linha 303:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: item.telefone,`).
- **Linha 304:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: item.municipio,`).
- **Linha 305:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: item.uf,`).
- **Linha 306:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: 'INSTRUTOR',`).
- **Linha 307:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 308:** Linha em branco para separação visual entre blocos.
- **Linha 309:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 310:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'SELECT id FROM instrutores WHERE usuario_id = ?',`).
- **Linha 311:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[userId]`).
- **Linha 312:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 313:** Linha em branco para separação visual entre blocos.
- **Linha 314:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let instrutorId: number;`).
- **Linha 315:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 316:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId = Number(existingInst[0].id);`).
- **Linha 317:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 318:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``UPDATE instrutores`).
- **Linha 319:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SET status_validacao = ?, preco_hora = ?, regiao_atuacao = ?, bio = ?,`).
- **Linha 320:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_numero = ?, autorizacao_validade = ?, justificativa_validacao = ?,`).
- **Linha 321:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`validado_por = ?, validado_em = ?, atende_sem_veiculo = ?, latitude = ?, longitu`).
- **Linha 322:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE id = ?`,`).
- **Linha 323:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 324:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.status_validacao,`).
- **Linha 325:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.preco_hora,`).
- **Linha 326:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.regiao_atuacao,`).
- **Linha 327:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.bio,`).
- **Linha 328:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.autorizacao_numero,`).
- **Linha 329:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.autorizacao_validade,`).
- **Linha 330:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.justificativa_validacao,`).
- **Linha 331:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.status_validacao === 'PENDENTE' ? null : adminUserId,`).
- **Linha 332:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.status_validacao === 'PENDENTE' ? null : formatSqlDateTime(addDays(today, -`).
- **Linha 333:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.atende_sem_veiculo,`).
- **Linha 334:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.latitude,`).
- **Linha 335:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.longitude,`).
- **Linha 336:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId,`).
- **Linha 337:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 338:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 339:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else {`).
- **Linha 340:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 341:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO instrutores`).
- **Linha 342:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(usuario_id, status_validacao, preco_hora, regiao_atuacao, bio, autorizacao_nume`).
- **Linha 343:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_validade, justificativa_validacao, validado_por, validado_em,`).
- **Linha 344:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aceita_solicitacoes, atende_sem_veiculo, latitude, longitude)`).
- **Linha 345:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)`,`).
- **Linha 346:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 347:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`userId,`).
- **Linha 348:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.status_validacao,`).
- **Linha 349:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.preco_hora,`).
- **Linha 350:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.regiao_atuacao,`).
- **Linha 351:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.bio,`).
- **Linha 352:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.autorizacao_numero,`).
- **Linha 353:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.autorizacao_validade,`).
- **Linha 354:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.justificativa_validacao,`).
- **Linha 355:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.status_validacao === 'PENDENTE' ? null : adminUserId,`).
- **Linha 356:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.status_validacao === 'PENDENTE' ? null : formatSqlDateTime(addDays(today, -`).
- **Linha 357:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.atende_sem_veiculo,`).
- **Linha 358:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.latitude,`).
- **Linha 359:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.longitude,`).
- **Linha 360:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 361:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 362:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId = res.insertId;`).
- **Linha 363:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 364:** Linha em branco para separação visual entre blocos.
- **Linha 365:** Comentário explicativo de código / documentação interna.
- **Linha 366:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let veiculoId: number | null = null;`).
- **Linha 367:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 368:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 369:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'SELECT id FROM veiculos WHERE placa = ?',`).
- **Linha 370:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[item.veiculo.placa]`).
- **Linha 371:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 372:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 373:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculoId = Number(existingVeh[0].id);`).
- **Linha 374:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else {`).
- **Linha 375:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 376:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO veiculos (instrutor_id, modelo, ano, placa, cambio, documento_info,`).
- **Linha 377:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, ?, 1)`,`).
- **Linha 378:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 379:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId,`).
- **Linha 380:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.veiculo.modelo,`).
- **Linha 381:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.veiculo.ano,`).
- **Linha 382:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.veiculo.placa,`).
- **Linha 383:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.veiculo.cambio,`).
- **Linha 384:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.veiculo.documento_info,`).
- **Linha 385:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 386:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 387:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`veiculoId = vRes.insertId;`).
- **Linha 388:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 389:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 390:** Linha em branco para separação visual entre blocos.
- **Linha 391:** Comentário explicativo de código / documentação interna.
- **Linha 392:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 393:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'SELECT id FROM documentos_instrutor WHERE instrutor_id = ?',`).
- **Linha 394:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[instrutorId]`).
- **Linha 395:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 396:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 397:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const slug = item.email.split('@')[0];`).
- **Linha 398:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const credFile = ensureDemoDocument(`).
- **Linha 399:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``${slug}_credencial_demo.txt`,`).
- **Linha 400:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``DOCUMENTO FICTICIO DE DEMONSTRACAO ACADEMICA (UEPB - AutoConecta)\n` +`).
- **Linha 401:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``Instrutor: ${item.nome}\n` +`).
- **Linha 402:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``Numero Demonstrativo: ${item.autorizacao_numero}\n` +`).
- **Linha 403:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``Validade Demonstrativa: ${item.autorizacao_validade}\n` +`).
- **Linha 404:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``Aviso: Documento meramente ilustrativo sem validade oficial perante orgaos de t`).
- **Linha 405:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 406:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const cnhFile = ensureDemoDocument(`).
- **Linha 407:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``${slug}_cnh_demo.txt`,`).
- **Linha 408:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``CNH PROFISSIONAL FICTICIA (AMBIENTE ACADEMICO AUTOCONECTA)\n` +`).
- **Linha 409:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``Titular: ${item.nome}\n` +`).
- **Linha 410:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``Categoria: B / EAR (Demonstrativo)\n` +`).
- **Linha 411:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``Municipio: ${item.municipio} - ${item.uf}\n``).
- **Linha 412:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 413:** Linha em branco para separação visual entre blocos.
- **Linha 414:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const docStatus =`).
- **Linha 415:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.status_validacao === 'APROVADO'`).
- **Linha 416:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? 'APROVADO'`).
- **Linha 417:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: item.status_validacao === 'RECUSADO'`).
- **Linha 418:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? 'RECUSADO'`).
- **Linha 419:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: 'PENDENTE';`).
- **Linha 420:** Linha em branco para separação visual entre blocos.
- **Linha 421:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 422:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO documentos_instrutor`).
- **Linha 423:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(instrutor_id, tipo, status, nome_original, nome_armazenado, caminho_privado, mi`).
- **Linha 424:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, 'CREDENCIAL_INSTRUTOR', ?, ?, ?, ?, 'text/plain', ?, ?)`,`).
- **Linha 425:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 426:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId,`).
- **Linha 427:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`docStatus,`).
- **Linha 428:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``credencial_${slug}_demo.txt`,`).
- **Linha 429:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``${slug}_credencial_demo.txt`,`).
- **Linha 430:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`credFile.fullPath,`).
- **Linha 431:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`credFile.size,`).
- **Linha 432:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.justificativa_validacao,`).
- **Linha 433:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 434:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 435:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 436:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO documentos_instrutor`).
- **Linha 437:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(instrutor_id, tipo, status, nome_original, nome_armazenado, caminho_privado, mi`).
- **Linha 438:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, 'CNH_PROFISSIONAL', ?, ?, ?, ?, 'text/plain', ?, ?)`,`).
- **Linha 439:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 440:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId,`).
- **Linha 441:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`docStatus,`).
- **Linha 442:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``cnh_${slug}_demo.txt`,`).
- **Linha 443:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``${slug}_cnh_demo.txt`,`).
- **Linha 444:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cnhFile.fullPath,`).
- **Linha 445:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cnhFile.size,`).
- **Linha 446:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`item.justificativa_validacao,`).
- **Linha 447:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 448:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 449:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 450:** Linha em branco para separação visual entre blocos.
- **Linha 451:** Comentário explicativo de código / documentação interna.
- **Linha 452:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 453:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'SELECT id FROM disponibilidades WHERE instrutor_id = ?',`).
- **Linha 454:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[instrutorId]`).
- **Linha 455:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 456:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 457:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const dias = [1, 2, 3, 4, 5, 6];`).
- **Linha 458:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (const dia of dias) {`).
- **Linha 459:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 460:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO disponibilidades (instrutor_id, dia_semana, hora_inicio, hora_fim, `).
- **Linha 461:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, '08:00:00', '12:00:00', ?, 1)`,`).
- **Linha 462:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[instrutorId, dia, item.regiao_atuacao]`).
- **Linha 463:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 464:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 465:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 466:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO disponibilidades (instrutor_id, dia_semana, hora_inicio, hora_fim, `).
- **Linha 467:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, '14:00:00', '18:00:00', ?, 1)`,`).
- **Linha 468:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[instrutorId, dia, item.regiao_atuacao]`).
- **Linha 469:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 470:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 471:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 472:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 473:** Linha em branco para separação visual entre blocos.
- **Linha 474:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instructorIds[item.email] = { userId, instrutorId, veiculoId };`).
- **Linha 475:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 476:** Linha em branco para separação visual entre blocos.
- **Linha 477:** Comentário explicativo de código / documentação interna.
- **Linha 478:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 479:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'SELECT COUNT(*) AS total FROM agendamentos'`).
- **Linha 480:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 481:** Linha em branco para separação visual entre blocos.
- **Linha 482:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 483:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const carlos = instructorIds['instrutor@autoconecta.test'];`).
- **Linha 484:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const diego = instructorIds['instrutor2@autoconecta.test'];`).
- **Linha 485:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const mariana = instructorIds['instrutor3@autoconecta.test'];`).
- **Linha 486:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const roberto = instructorIds['instrutor4@autoconecta.test'];`).
- **Linha 487:** Linha em branco para separação visual entre blocos.
- **Linha 488:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const pastDay1 = addDays(today, -6);`).
- **Linha 489:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const pastDay2 = addDays(today, -3);`).
- **Linha 490:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const pastDay3 = addDays(today, -1);`).
- **Linha 491:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const futureDay1 = nextWeekday(today, 2, 1); // Próxima terça`).
- **Linha 492:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const futureDay2 = nextWeekday(today, 4, 1); // Próxima quinta`).
- **Linha 493:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const futureDay3 = nextWeekday(today, 5, 2); // Próxima sexta`).
- **Linha 494:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const futureDay4 = nextWeekday(today, 1, 2); // Próxima segunda`).
- **Linha 495:** Linha em branco para separação visual entre blocos.
- **Linha 496:** Comentário explicativo de código / documentação interna.
- **Linha 497:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 498:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO agendamentos`).
- **Linha 499:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minut`).
- **Linha 500:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico, ponto_encontro, preco_contratado, status)`).
- **Linha 501:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, 60, 'AULA_AVULSA', 'Praça Getúlio Vargas, Centro — Patos/`).
- **Linha 502:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[cand1Id, carlos.instrutorId, carlos.veiculoId, formatSqlDateTime(pastDay1, 9, 0`).
- **Linha 503:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 504:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 505:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO pagamentos`).
- **Linha 506:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,`).
- **Linha 507:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meio_pagamento, status, provedor, transacao_externa_id, demonstrativo, confirmad`).
- **Linha 508:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, 80.00, 8.00, 72.00, 10.00, 'PIX_DEMO', 'CONFIRMADO', 'MockPaymentProv`).
- **Linha 509:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[ag1.insertId, formatSqlDateTime(pastDay1, 8, 45)]`).
- **Linha 510:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 511:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 512:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO registros_aula`).
- **Linha 513:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(agendamento_id, hora_inicio_real, hora_fim_real, exercicios, pontos_melhoria, o`).
- **Linha 514:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, ?, ?)`,`).
- **Linha 515:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 516:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ag1.insertId,`).
- **Linha 517:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`formatSqlDateTime(pastDay1, 9, 2),`).
- **Linha 518:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`formatSqlDateTime(pastDay1, 10, 2),`).
- **Linha 519:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Controle da embreagem, saída em aclive, troca de 1ª para 2ª e 3ª marcha em via `).
- **Linha 520:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Praticar retomadas mais suaves em lombadas e checagem antecipada dos retrovisor`).
- **Linha 521:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Excelente evolução na primeira aula prática.',`).
- **Linha 522:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`formatSqlDateTime(pastDay1, 10, 5),`).
- **Linha 523:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 524:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 525:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 526:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO avaliacoes (agendamento_id, candidato_id, instrutor_id, nota, comen`).
- **Linha 527:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, 5, 'Explicações muito claras, paciência nas manobras e ótima di`).
- **Linha 528:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[ag1.insertId, cand1Id, carlos.instrutorId]`).
- **Linha 529:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 530:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 531:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO historico_agendamentos (agendamento_id, usuario_id, status_anterior`).
- **Linha 532:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, NULL, 'SOLICITADO', ?, 'Solicitação inicial de aula prática.'),`).
- **Linha 533:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(?, ?, 'SOLICITADO', 'CONFIRMADO', ?, 'Confirmado pelo instrutor.'),`).
- **Linha 534:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(?, ?, 'CONFIRMADO', 'CONCLUIDO', ?, 'Aula concluída com relatório registrado.')`).
- **Linha 535:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 536:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ag1.insertId, cand1UserId, formatSqlDateTime(pastDay1, 9, 0),`).
- **Linha 537:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ag1.insertId, carlos.userId, formatSqlDateTime(pastDay1, 9, 0),`).
- **Linha 538:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ag1.insertId, carlos.userId, formatSqlDateTime(pastDay1, 9, 0),`).
- **Linha 539:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 540:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 541:** Linha em branco para separação visual entre blocos.
- **Linha 542:** Comentário explicativo de código / documentação interna.
- **Linha 543:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 544:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO agendamentos`).
- **Linha 545:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minut`).
- **Linha 546:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico, ponto_encontro, preco_contratado, status)`).
- **Linha 547:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, 60, 'BALIZA_MANOBRAS', 'Av. Solon de Lucena, Centro — Pat`).
- **Linha 548:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[cand1Id, carlos.instrutorId, carlos.veiculoId, formatSqlDateTime(pastDay2, 14, `).
- **Linha 549:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 550:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 551:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO pagamentos`).
- **Linha 552:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,`).
- **Linha 553:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meio_pagamento, status, provedor, transacao_externa_id, demonstrativo, confirmad`).
- **Linha 554:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, 80.00, 8.00, 72.00, 10.00, 'CARTAO_DEMO', 'CONFIRMADO', 'MockPaymentP`).
- **Linha 555:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[ag2.insertId, formatSqlDateTime(pastDay2, 13, 30)]`).
- **Linha 556:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 557:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 558:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO registros_aula`).
- **Linha 559:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(agendamento_id, hora_inicio_real, hora_fim_real, exercicios, pontos_melhoria, o`).
- **Linha 560:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, ?, ?)`,`).
- **Linha 561:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 562:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ag2.insertId,`).
- **Linha 563:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`formatSqlDateTime(pastDay2, 14, 0),`).
- **Linha 564:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`formatSqlDateTime(pastDay2, 15, 0),`).
- **Linha 565:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Baliza entre cones, estacionamento paralelo e manobra de marcha à ré com alinha`).
- **Linha 566:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Controlar melhor o tempo de esterçamento do volante na entrada da vaga.',`).
- **Linha 567:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Candidato pronto para intensificar percurso de exame.',`).
- **Linha 568:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`formatSqlDateTime(pastDay2, 15, 4),`).
- **Linha 569:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 570:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 571:** Linha em branco para separação visual entre blocos.
- **Linha 572:** Comentário explicativo de código / documentação interna.
- **Linha 573:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 574:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO agendamentos`).
- **Linha 575:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minut`).
- **Linha 576:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico, ponto_encontro, preco_contratado, status)`).
- **Linha 577:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, 60, 'DIRECAO_URBANA', 'Praça Edvaldo Motta, Centro — Pato`).
- **Linha 578:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[cand1Id, carlos.instrutorId, carlos.veiculoId, formatSqlDateTime(futureDay1, 9,`).
- **Linha 579:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 580:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 581:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO pagamentos`).
- **Linha 582:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,`).
- **Linha 583:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meio_pagamento, status, provedor, transacao_externa_id, demonstrativo)`).
- **Linha 584:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, 80.00, 8.00, 72.00, 10.00, 'PIX_DEMO', 'AGUARDANDO_CONFIRMACAO', 'Moc`).
- **Linha 585:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[ag3.insertId]`).
- **Linha 586:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 587:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 588:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO mensagens (agendamento_id, remetente_id, conteudo, data_envio)`).
- **Linha 589:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, 'Olá João! Confirmo nosso ponto de encontro na Praça Edvaldo Motta`).
- **Linha 590:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(?, ?, 'Combinado, professor Carlos! Estarei lá com 10 minutos de antecedência.'`).
- **Linha 591:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(?, ?, 'Perfeito! Vamos treinar percurso urbano e conversões à esquerda.', ?)`,`).
- **Linha 592:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 593:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ag3.insertId, carlos.userId, formatSqlDateTime(pastDay3, 16, 10),`).
- **Linha 594:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ag3.insertId, cand1UserId, formatSqlDateTime(pastDay3, 16, 18),`).
- **Linha 595:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ag3.insertId, carlos.userId, formatSqlDateTime(pastDay3, 16, 22),`).
- **Linha 596:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 597:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 598:** Linha em branco para separação visual entre blocos.
- **Linha 599:** Comentário explicativo de código / documentação interna.
- **Linha 600:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 601:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO agendamentos`).
- **Linha 602:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minut`).
- **Linha 603:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico, ponto_encontro, preco_contratado, status)`).
- **Linha 604:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, 60, 'REFORCO_EXAME', 'Rodoviária Nova, Belo Horizonte — P`).
- **Linha 605:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[cand1Id, carlos.instrutorId, carlos.veiculoId, formatSqlDateTime(futureDay2, 14`).
- **Linha 606:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 607:** Linha em branco para separação visual entre blocos.
- **Linha 608:** Comentário explicativo de código / documentação interna.
- **Linha 609:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 610:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO agendamentos`).
- **Linha 611:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minut`).
- **Linha 612:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico, ponto_encontro, preco_contratado, status)`).
- **Linha 613:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, 60, 'DIRECAO_URBANA', 'Shopping Patos — Patos/PB', 95.00,`).
- **Linha 614:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[cand2Id, diego.instrutorId, diego.veiculoId, formatSqlDateTime(pastDay2, 10, 0)`).
- **Linha 615:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 616:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 617:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO pagamentos`).
- **Linha 618:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,`).
- **Linha 619:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meio_pagamento, status, provedor, transacao_externa_id, demonstrativo, confirmad`).
- **Linha 620:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, 95.00, 9.50, 85.50, 10.00, 'PIX_DEMO', 'CONFIRMADO', 'MockPaymentProv`).
- **Linha 621:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[ag5.insertId, formatSqlDateTime(pastDay2, 9, 45)]`).
- **Linha 622:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 623:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 624:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO registros_aula`).
- **Linha 625:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(agendamento_id, hora_inicio_real, hora_fim_real, exercicios, pontos_melhoria, c`).
- **Linha 626:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, ?)`,`).
- **Linha 627:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 628:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ag5.insertId,`).
- **Linha 629:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`formatSqlDateTime(pastDay2, 10, 0),`).
- **Linha 630:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`formatSqlDateTime(pastDay2, 11, 0),`).
- **Linha 631:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Adaptação ao câmbio automático, frenagem progressiva e rotatórias.',`).
- **Linha 632:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Manter distância segura em avenidas movimentadas.',`).
- **Linha 633:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`formatSqlDateTime(pastDay2, 11, 3),`).
- **Linha 634:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 635:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 636:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 637:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO avaliacoes (agendamento_id, candidato_id, instrutor_id, nota, comen`).
- **Linha 638:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, 5, 'Carro automático excelente e instrutor muito tranquilo.')`,`).
- **Linha 639:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[ag5.insertId, cand2Id, diego.instrutorId]`).
- **Linha 640:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 641:** Linha em branco para separação visual entre blocos.
- **Linha 642:** Comentário explicativo de código / documentação interna.
- **Linha 643:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 644:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO agendamentos`).
- **Linha 645:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minut`).
- **Linha 646:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico, ponto_encontro, preco_contratado, status)`).
- **Linha 647:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, 60, 'REFORCO_EXAME', 'Parque da Criança, Catolé — Campina`).
- **Linha 648:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[cand2Id, mariana.instrutorId, mariana.veiculoId, formatSqlDateTime(pastDay3, 8,`).
- **Linha 649:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 650:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 651:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO pagamentos`).
- **Linha 652:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,`).
- **Linha 653:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meio_pagamento, status, provedor, transacao_externa_id, demonstrativo, confirmad`).
- **Linha 654:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, 85.00, 8.50, 76.50, 10.00, 'BOLETO_DEMO', 'CONFIRMADO', 'MockPaymentP`).
- **Linha 655:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[ag6.insertId, formatSqlDateTime(pastDay3, 7, 45)]`).
- **Linha 656:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 657:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 658:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO registros_aula`).
- **Linha 659:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(agendamento_id, hora_inicio_real, hora_fim_real, exercicios, pontos_melhoria, c`).
- **Linha 660:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, ?)`,`).
- **Linha 661:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 662:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ag6.insertId,`).
- **Linha 663:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`formatSqlDateTime(pastDay3, 8, 0),`).
- **Linha 664:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`formatSqlDateTime(pastDay3, 9, 0),`).
- **Linha 665:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Simulado completo de percurso do exame prático e baliza cronometrada.',`).
- **Linha 666:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Sinalizar antecipadamente em mudanças de faixa.',`).
- **Linha 667:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`formatSqlDateTime(pastDay3, 9, 2),`).
- **Linha 668:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 669:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 670:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 671:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO avaliacoes (agendamento_id, candidato_id, instrutor_id, nota, comen`).
- **Linha 672:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, 5, 'Simulado muito fiel ao exame prático, me deu bastante confi`).
- **Linha 673:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[ag6.insertId, cand2Id, mariana.instrutorId]`).
- **Linha 674:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 675:** Linha em branco para separação visual entre blocos.
- **Linha 676:** Comentário explicativo de código / documentação interna.
- **Linha 677:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 678:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO agendamentos`).
- **Linha 679:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minut`).
- **Linha 680:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico, ponto_encontro, preco_contratado, status, status_anterior,`).
- **Linha 681:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora_proposta, data_hora_fim_proposta, proposto_por, motivo_alteracao)`).
- **Linha 682:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, 60, 'RODOVIA', 'Entrada UEPB, Bodocongó — Campina Grande/`).
- **Linha 683:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'REAGENDAMENTO_PROPOSTO', 'CONFIRMADO', ?, ?, 'INSTRUTOR',`).
- **Linha 684:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Ajuste de agenda devido a manutenção preventiva do veículo.')`,`).
- **Linha 685:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[`).
- **Linha 686:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cand2Id,`).
- **Linha 687:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`mariana.instrutorId,`).
- **Linha 688:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`mariana.veiculoId,`).
- **Linha 689:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`formatSqlDateTime(futureDay3, 9, 0),`).
- **Linha 690:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`formatSqlDateTime(futureDay3, 10, 0),`).
- **Linha 691:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`formatSqlDateTime(futureDay4, 15, 0),`).
- **Linha 692:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`formatSqlDateTime(futureDay4, 16, 0),`).
- **Linha 693:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 694:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 695:** Linha em branco para separação visual entre blocos.
- **Linha 696:** Comentário explicativo de código / documentação interna.
- **Linha 697:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 698:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO agendamentos`).
- **Linha 699:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minut`).
- **Linha 700:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico, ponto_encontro, preco_contratado, status)`).
- **Linha 701:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, 60, 'AULA_AVULSA', 'Orla de Tambaú — João Pessoa/PB', 100`).
- **Linha 702:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[cand2Id, roberto.instrutorId, roberto.veiculoId, formatSqlDateTime(futureDay3, `).
- **Linha 703:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 704:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 705:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO pagamentos`).
- **Linha 706:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,`).
- **Linha 707:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meio_pagamento, status, provedor, transacao_externa_id, demonstrativo)`).
- **Linha 708:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, 100.00, 10.00, 90.00, 10.00, 'CARTAO_DEMO', 'RECUSADO', 'MockPaymentP`).
- **Linha 709:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[ag8.insertId]`).
- **Linha 710:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 711:** Linha em branco para separação visual entre blocos.
- **Linha 712:** Comentário explicativo de código / documentação interna.
- **Linha 713:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 714:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`UPDATE instrutores i`).
- **Linha 715:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LEFT JOIN (`).
- **Linha 716:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SELECT instrutor_id, ROUND(AVG(nota), 2) AS media, COUNT(*) AS total`).
- **Linha 717:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM avaliacoes`).
- **Linha 718:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`GROUP BY instrutor_id`).
- **Linha 719:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`) a ON a.instrutor_id = i.id`).
- **Linha 720:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`SET i.nota_media = COALESCE(a.media, 0.00),`).
- **Linha 721:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`i.total_avaliacoes = COALESCE(a.total, 0)`).
- **Linha 722:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``);`).
- **Linha 723:** Linha em branco para separação visual entre blocos.
- **Linha 724:** Comentário explicativo de código / documentação interna.
- **Linha 725:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 726:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO denuncias (agendamento_id, autor_id, denunciado_id, motivo, descric`).
- **Linha 727:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, 'Divergência no ponto de encontro',`).
- **Linha 728:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Houve um pequeno desencontro no local combinado inicialmente; solicito orientaç`).
- **Linha 729:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'ABERTA')`,`).
- **Linha 730:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[ag1.insertId, cand1UserId, carlos.userId]`).
- **Linha 731:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 732:** Linha em branco para separação visual entre blocos.
- **Linha 733:** Comentário explicativo de código / documentação interna.
- **Linha 734:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const auditEntries = [`).
- **Linha 735:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[adminUserId, 'INSTRUTOR', String(carlos.instrutorId), 'VALIDACAO_APROVADA', 'In`).
- **Linha 736:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[adminUserId, 'INSTRUTOR', String(diego.instrutorId), 'VALIDACAO_APROVADA', 'Ins`).
- **Linha 737:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[adminUserId, 'INSTRUTOR', String(instructorIds['recusado@autoconecta.test'].ins`).
- **Linha 738:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[carlos.userId, 'AGENDAMENTO', String(ag1.insertId), 'AULA_CONCLUIDA', 'Aula con`).
- **Linha 739:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[cand1UserId, 'PAGAMENTO', 'MOCK-SEED-001', 'PAGAMENTO_CONFIRMADO_DEMO', 'Pagame`).
- **Linha 740:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[cand1UserId, 'DENUNCIA', '1', 'DENUNCIA_REGISTRADA', 'Ocorrência registrada vin`).
- **Linha 741:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 742:** Linha em branco para separação visual entre blocos.
- **Linha 743:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (const [respId, ent, entId, acao, det] of auditEntries) {`).
- **Linha 744:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 745:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``INSERT INTO auditoria (responsavel_id, entidade, entidade_id, acao, detalhes, i`).
- **Linha 746:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`VALUES (?, ?, ?, ?, ?, '127.0.0.1')`,`).
- **Linha 747:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[respId, ent, entId, acao, det]`).
- **Linha 748:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 749:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 750:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 751:** Linha em branco para separação visual entre blocos.
- **Linha 752:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 753:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`console.log('[DB:SEED] Dados demonstrativos inseridos/verificados com sucesso.')`).
- **Linha 754:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 755:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 756:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`throw err;`).
- **Linha 757:** Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.
- **Linha 758:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conn.release();`).
- **Linha 759:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 760:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 761:** Linha em branco para separação visual entre blocos.
- **Linha 762:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 763:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`runSeed()`).
- **Linha 764:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.then(() => process.exit(0))`).
- **Linha 765:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.catch((err) => {`).
- **Linha 766:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`console.error('[DB:SEED] Erro ao executar seed:', err);`).
- **Linha 767:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`process.exit(1);`).
- **Linha 768:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 769:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 770:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/middlewares/auth.middleware.ts`

- **Caminho completo:** `backend/src/middlewares/auth.middleware.ts`
- **Total de linhas:** 92
- **Finalidade:** Extrai e valida o JWT do cookie HttpOnly, carrega o usuário ativo no banco e aplica RBAC (`requireRoles`).
- **Dependências:** `express`, `mysql2/promise`, `../config/env`, `../config/constants`, `../config/database`, `../utils/jwt`, `../utils/errors`
- **Relação com outros arquivos:** Base transversal importada pelos serviços, repositórios, controllers e por `backend/src/app.ts`.
- **Regras de negócio relacionadas:** US01, US17, RN05 (bcryptjs, JWT HttpOnly, CSRF Double-Submit, cadastro público restrito a candidato/instrutor).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 79 | `requireRoles` | Não | `...roles: PerfilUsuario[]` | `inferido pelo TypeScript` |
| 80 | `return` | Não | `req: Request, _res: Response, next: NextFunction` | `void =>` |

### Código numerado

```ts
   1 | import { Request, Response, NextFunction } from 'express';
   2 | import { RowDataPacket } from 'mysql2/promise';
   3 | import { env } from '../config/env';
   4 | import { PerfilUsuario } from '../config/constants';
   5 | import { query } from '../config/database';
   6 | import { verifyAuthToken } from '../utils/jwt';
   7 | import { Errors } from '../utils/errors';
   8 | 
   9 | interface AuthUserRow extends RowDataPacket {
  10 |   id: number;
  11 |   nome: string;
  12 |   email: string;
  13 |   telefone: string;
  14 |   municipio: string;
  15 |   uf: string;
  16 |   perfil: PerfilUsuario;
  17 |   status_conta: 'ATIVO' | 'INATIVO' | 'SUSPENSO';
  18 |   candidato_id: number | null;
  19 |   instrutor_id: number | null;
  20 | }
  21 | 
  22 | export async function requireAuth(
  23 |   req: Request,
  24 |   _res: Response,
  25 |   next: NextFunction
  26 | ): Promise<void> {
  27 |   try {
  28 |     const token = req.cookies?.[env.COOKIE_NAME];
  29 |     if (!token) {
  30 |       throw Errors.unauthorized('Sessão ausente ou expirada. Faça login novamente.');
  31 |     }
  32 | 
  33 |     let payload;
  34 |     try {
  35 |       payload = verifyAuthToken(token);
  36 |     } catch {
  37 |       throw Errors.unauthorized('Token de sessão inválido ou expirado.');
  38 |     }
  39 | 
  40 |     const rows = await query<AuthUserRow[]>(
  41 |       `SELECT u.id, u.nome, u.email, u.telefone, u.municipio, u.uf, u.perfil, u.status_conta,
  42 |               c.id AS candidato_id, i.id AS instrutor_id
  43 |          FROM usuarios u
  44 |          LEFT JOIN candidatos c ON c.usuario_id = u.id
  45 |          LEFT JOIN instrutores i ON i.usuario_id = u.id
  46 |         WHERE u.id = ?
  47 |         LIMIT 1`,
  48 |       [payload.sub]
  49 |     );
  50 | 
  51 |     if (rows.length === 0) {
  52 |       throw Errors.unauthorized('Usuário não encontrado.');
  53 |     }
  54 | 
  55 |     const user = rows[0];
  56 |     if (user.status_conta !== 'ATIVO') {
  57 |       throw Errors.forbidden('Conta inativa ou suspensa. Contate a administração.');
  58 |     }
  59 | 
  60 |     req.user = {
  61 |       id: user.id,
  62 |       nome: user.nome,
  63 |       email: user.email,
  64 |       telefone: user.telefone,
  65 |       municipio: user.municipio,
  66 |       uf: user.uf,
  67 |       perfil: user.perfil,
  68 |       status_conta: user.status_conta,
  69 |       candidatoId: user.candidato_id,
  70 |       instrutorId: user.instrutor_id,
  71 |     };
  72 | 
  73 |     next();
  74 |   } catch (err) {
  75 |     next(err);
  76 |   }
  77 | }
  78 | 
  79 | export function requireRoles(...roles: PerfilUsuario[]) {
  80 |   return (req: Request, _res: Response, next: NextFunction): void => {
  81 |     if (!req.user) {
  82 |       return next(Errors.unauthorized());
  83 |     }
  84 |     if (!roles.includes(req.user.perfil)) {
  85 |       return next(
  86 |         Errors.forbidden('Seu perfil não possui autorização para acessar este recurso.')
  87 |       );
  88 |     }
  89 |     next();
  90 |   };
  91 | }
  92 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `mysql2/promise` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../config/env` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../config/constants` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../utils/jwt` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 8:** Linha em branco para separação visual entre blocos.
- **Linha 9:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number;`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: string;`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: string;`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: string;`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: string;`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: string;`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: PerfilUsuario;`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_conta: 'ATIVO' | 'INATIVO' | 'SUSPENSO';`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidato_id: number | null;`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_id: number | null;`).
- **Linha 20:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 21:** Linha em branco para separação visual entre blocos.
- **Linha 22:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req: Request,`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`_res: Response,`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next: NextFunction`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 27:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const token = req.cookies?.[env.COOKIE_NAME];`).
- **Linha 29:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 30:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 31:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 32:** Linha em branco para separação visual entre blocos.
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let payload;`).
- **Linha 34:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`payload = verifyAuthToken(token);`).
- **Linha 36:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 37:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 38:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 39:** Linha em branco para separação visual entre blocos.
- **Linha 40:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``SELECT u.id, u.nome, u.email, u.telefone, u.municipio, u.uf, u.perfil, u.status`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`c.id AS candidato_id, i.id AS instrutor_id`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FROM usuarios u`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LEFT JOIN candidatos c ON c.usuario_id = u.id`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LEFT JOIN instrutores i ON i.usuario_id = u.id`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`WHERE u.id = ?`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`LIMIT 1`,`).
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`[payload.sub]`).
- **Linha 49:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 50:** Linha em branco para separação visual entre blocos.
- **Linha 51:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 52:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 53:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 54:** Linha em branco para separação visual entre blocos.
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const user = rows[0];`).
- **Linha 56:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 57:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 58:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 59:** Linha em branco para separação visual entre blocos.
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.user = {`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: user.id,`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: user.nome,`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: user.email,`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: user.telefone,`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: user.municipio,`).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: user.uf,`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: user.perfil,`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_conta: user.status_conta,`).
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidatoId: user.candidato_id,`).
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: user.instrutor_id,`).
- **Linha 71:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 72:** Linha em branco para separação visual entre blocos.
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next();`).
- **Linha 74:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 76:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 77:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 78:** Linha em branco para separação visual entre blocos.
- **Linha 79:** Declara função ou componente funcional React reutilizável.
- **Linha 80:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 81:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 82:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 83:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 84:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 85:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 86:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Errors.forbidden('Seu perfil não possui autorização para acessar este recurso.')`).
- **Linha 87:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 88:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next();`).
- **Linha 90:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 91:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 92:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/middlewares/csrf.middleware.ts`

- **Caminho completo:** `backend/src/middlewares/csrf.middleware.ts`
- **Total de linhas:** 75
- **Finalidade:** Implementa proteção CSRF (Double-Submit Cookie + verificação de Origin/Referer) nas requisições mutantes.
- **Dependências:** `crypto`, `express`, `../config/env`, `../utils/errors`
- **Relação com outros arquivos:** Base transversal importada pelos serviços, repositórios, controllers e por `backend/src/app.ts`.
- **Regras de negócio relacionadas:** US01, US17, RN05 (bcryptjs, JWT HttpOnly, CSRF Double-Submit, cadastro público restrito a candidato/instrutor).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 16 | `extractOrigin` | Não | `headerValue?: string` | `string \| null` |
| 26 | `timingSafeMatch` | Não | `a: string, b: string` | `boolean` |

### Código numerado

```ts
   1 | import crypto from 'crypto';
   2 | import { Request, Response, NextFunction } from 'express';
   3 | import { env } from '../config/env';
   4 | import { Errors } from '../utils/errors';
   5 | 
   6 | const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);
   7 | 
   8 | const ALLOWED_ORIGINS = new Set([
   9 |   env.FRONTEND_URL,
  10 |   'http://localhost:5173',
  11 |   'http://127.0.0.1:5173',
  12 |   `http://localhost:${env.PORT}`,
  13 |   `http://127.0.0.1:${env.PORT}`,
  14 | ]);
  15 | 
  16 | function extractOrigin(headerValue?: string): string | null {
  17 |   if (!headerValue) return null;
  18 |   try {
  19 |     const parsed = new URL(headerValue);
  20 |     return parsed.origin;
  21 |   } catch {
  22 |     return null;
  23 |   }
  24 | }
  25 | 
  26 | function timingSafeMatch(a: string, b: string): boolean {
  27 |   const bufA = Buffer.from(a);
  28 |   const bufB = Buffer.from(b);
  29 |   if (bufA.length !== bufB.length) return false;
  30 |   return crypto.timingSafeEqual(bufA, bufB);
  31 | }
  32 | 
  33 | /**
  34 |  * Proteção CSRF (Double-Submit Cookie + validação de Origin/Referer) para operações mutantes.
  35 |  */
  36 | export function csrfAndOriginProtection(
  37 |   req: Request,
  38 |   _res: Response,
  39 |   next: NextFunction
  40 | ): void {
  41 |   if (SAFE_METHODS.has(req.method.toUpperCase())) {
  42 |     return next();
  43 |   }
  44 | 
  45 |   const originHeader = req.get('origin');
  46 |   const refererHeader = req.get('referer');
  47 | 
  48 |   if (originHeader) {
  49 |     const parsedOrigin = extractOrigin(originHeader);
  50 |     if (!parsedOrigin || !ALLOWED_ORIGINS.has(parsedOrigin)) {
  51 |       return next(Errors.forbidden('Origem da requisição não autorizada.'));
  52 |     }
  53 |   } else if (refererHeader) {
  54 |     const parsedReferer = extractOrigin(refererHeader);
  55 |     if (!parsedReferer || !ALLOWED_ORIGINS.has(parsedReferer)) {
  56 |       return next(Errors.forbidden('Referência de origem não autorizada.'));
  57 |     }
  58 |   }
  59 | 
  60 |   // Exige token CSRF pareado quando houver sessão autenticada via cookie
  61 |   const hasSessionCookie = Boolean(req.cookies?.[env.COOKIE_NAME]);
  62 |   if (hasSessionCookie) {
  63 |     const csrfCookie = req.cookies?.[env.CSRF_COOKIE_NAME];
  64 |     const csrfHeader = req.get('x-csrf-token');
  65 | 
  66 |     if (!csrfCookie || !csrfHeader || !timingSafeMatch(String(csrfCookie), String(csrfHeader))) {
  67 |       return next(
  68 |         Errors.forbidden('Token de proteção CSRF ausente ou inválido. Atualize a página e tente novamente.')
  69 |       );
  70 |     }
  71 |   }
  72 | 
  73 |   next();
  74 | }
  75 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `crypto` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../config/env` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);`).
- **Linha 7:** Linha em branco para separação visual entre blocos.
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const ALLOWED_ORIGINS = new Set([`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`env.FRONTEND_URL,`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'http://localhost:5173',`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'http://127.0.0.1:5173',`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``http://localhost:${env.PORT}`,`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``http://127.0.0.1:${env.PORT}`,`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`]);`).
- **Linha 15:** Linha em branco para separação visual entre blocos.
- **Linha 16:** Declara função ou componente funcional React reutilizável.
- **Linha 17:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 18:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const parsed = new URL(headerValue);`).
- **Linha 20:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 21:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 22:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 23:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 24:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 25:** Linha em branco para separação visual entre blocos.
- **Linha 26:** Declara função ou componente funcional React reutilizável.
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const bufA = Buffer.from(a);`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const bufB = Buffer.from(b);`).
- **Linha 29:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 30:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 31:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 32:** Linha em branco para separação visual entre blocos.
- **Linha 33:** Comentário explicativo de código / documentação interna.
- **Linha 34:** Comentário explicativo de código / documentação interna.
- **Linha 35:** Comentário explicativo de código / documentação interna.
- **Linha 36:** Declara função ou componente funcional React reutilizável.
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req: Request,`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`_res: Response,`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next: NextFunction`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): void {`).
- **Linha 41:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 42:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 43:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 44:** Linha em branco para separação visual entre blocos.
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const originHeader = req.get('origin');`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const refererHeader = req.get('referer');`).
- **Linha 47:** Linha em branco para separação visual entre blocos.
- **Linha 48:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const parsedOrigin = extractOrigin(originHeader);`).
- **Linha 50:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 51:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 52:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else if (refererHeader) {`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const parsedReferer = extractOrigin(refererHeader);`).
- **Linha 55:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 56:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 57:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 58:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 59:** Linha em branco para separação visual entre blocos.
- **Linha 60:** Comentário explicativo de código / documentação interna.
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const hasSessionCookie = Boolean(req.cookies?.[env.COOKIE_NAME]);`).
- **Linha 62:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const csrfCookie = req.cookies?.[env.CSRF_COOKIE_NAME];`).
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const csrfHeader = req.get('x-csrf-token');`).
- **Linha 65:** Linha em branco para separação visual entre blocos.
- **Linha 66:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 67:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Errors.forbidden('Token de proteção CSRF ausente ou inválido. Atualize a página `).
- **Linha 69:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 70:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 71:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 72:** Linha em branco para separação visual entre blocos.
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next();`).
- **Linha 74:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 75:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/middlewares/error.middleware.ts`

- **Caminho completo:** `backend/src/middlewares/error.middleware.ts`
- **Total de linhas:** 65
- **Finalidade:** Padroniza respostas HTTP de erro (Zod, AppError, Multer e erros SQL) sem vazar detalhes internos do banco.
- **Dependências:** `express`, `zod`, `multer`, `../utils/errors`
- **Relação com outros arquivos:** Base transversal importada pelos serviços, repositórios, controllers e por `backend/src/app.ts`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { Request, Response, NextFunction } from 'express';
   2 | import { ZodError } from 'zod';
   3 | import multer from 'multer';
   4 | import { AppError } from '../utils/errors';
   5 | 
   6 | export function errorMiddleware(
   7 |   err: unknown,
   8 |   _req: Request,
   9 |   res: Response,
  10 |   _next: NextFunction
  11 | ): void {
  12 |   if (err instanceof AppError) {
  13 |     res.status(err.statusCode).json({
  14 |       error: err.message,
  15 |       code: err.code,
  16 |       details: err.details,
  17 |     });
  18 |     return;
  19 |   }
  20 | 
  21 |   if (err instanceof ZodError) {
  22 |     res.status(400).json({
  23 |       error: 'Dados de entrada inválidos. Verifique os campos informados.',
  24 |       code: 'VALIDATION_ERROR',
  25 |       details: err.errors.map((e) => ({
  26 |         campo: e.path.join('.'),
  27 |         mensagem: e.message,
  28 |       })),
  29 |     });
  30 |     return;
  31 |   }
  32 | 
  33 |   if (err instanceof multer.MulterError) {
  34 |     const msg =
  35 |       err.code === 'LIMIT_FILE_SIZE'
  36 |         ? 'Arquivo excede o limite máximo de 5 MB.'
  37 |         : 'Erro no envio do arquivo.';
  38 |     res.status(400).json({ error: msg, code: 'UPLOAD_ERROR' });
  39 |     return;
  40 |   }
  41 | 
  42 |   // Erros do MySQL sem expor detalhes internos de SQL ao usuário
  43 |   const mysqlErr = err as { code?: string; errno?: number; message?: string };
  44 |   if (mysqlErr?.code === 'ER_DUP_ENTRY') {
  45 |     res.status(409).json({
  46 |       error: 'Já existe um registro cadastrado com os dados informados.',
  47 |       code: 'DUPLICATE_ENTRY',
  48 |     });
  49 |     return;
  50 |   }
  51 |   if (mysqlErr?.code === 'ER_ROW_IS_REFERENCED_2' || mysqlErr?.code === 'ER_NO_REFERENCED_ROW_2') {
  52 |     res.status(409).json({
  53 |       error: 'Operação não permitida devido a vínculos existentes no sistema.',
  54 |       code: 'RELATION_CONFLICT',
  55 |     });
  56 |     return;
  57 |   }
  58 | 
  59 |   console.error('[API:ERROR]', err);
  60 |   res.status(500).json({
  61 |     error: 'Ocorreu um erro interno no servidor. Tente novamente em instantes.',
  62 |     code: 'INTERNAL_SERVER_ERROR',
  63 |   });
  64 | }
  65 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `zod` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `multer` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Declara função ou componente funcional React reutilizável.
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`err: unknown,`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`_req: Request,`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`res: Response,`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`_next: NextFunction`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): void {`).
- **Linha 12:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 13:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`error: err.message,`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`code: err.code,`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`details: err.details,`).
- **Linha 17:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`return;`).
- **Linha 19:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 20:** Linha em branco para separação visual entre blocos.
- **Linha 21:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 22:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`error: 'Dados de entrada inválidos. Verifique os campos informados.',`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`code: 'VALIDATION_ERROR',`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`details: err.errors.map((e) => ({`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`campo: e.path.join('.'),`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`mensagem: e.message,`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`})),`).
- **Linha 29:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`return;`).
- **Linha 31:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 32:** Linha em branco para separação visual entre blocos.
- **Linha 33:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const msg =`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`err.code === 'LIMIT_FILE_SIZE'`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? 'Arquivo excede o limite máximo de 5 MB.'`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: 'Erro no envio do arquivo.';`).
- **Linha 38:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`return;`).
- **Linha 40:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 41:** Linha em branco para separação visual entre blocos.
- **Linha 42:** Comentário explicativo de código / documentação interna.
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const mysqlErr = err as { code?: string; errno?: number; message?: string };`).
- **Linha 44:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 45:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`error: 'Já existe um registro cadastrado com os dados informados.',`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`code: 'DUPLICATE_ENTRY',`).
- **Linha 48:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`return;`).
- **Linha 50:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 51:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 52:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`error: 'Operação não permitida devido a vínculos existentes no sistema.',`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`code: 'RELATION_CONFLICT',`).
- **Linha 55:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`return;`).
- **Linha 57:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 58:** Linha em branco para separação visual entre blocos.
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`console.error('[API:ERROR]', err);`).
- **Linha 60:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`error: 'Ocorreu um erro interno no servidor. Tente novamente em instantes.',`).
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`code: 'INTERNAL_SERVER_ERROR',`).
- **Linha 63:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 64:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 65:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/middlewares/upload.middleware.ts`

- **Caminho completo:** `backend/src/middlewares/upload.middleware.ts`
- **Total de linhas:** 42
- **Finalidade:** Configura upload privado via Multer com nome aleatório gerado no servidor e restrição de formato/tamanho.
- **Dependências:** `fs`, `path`, `crypto`, `multer`, `../config/env`, `../config/constants`, `../utils/errors`
- **Relação com outros arquivos:** Base transversal importada pelos serviços, repositórios, controllers e por `backend/src/app.ts`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import fs from 'fs';
   2 | import path from 'path';
   3 | import crypto from 'crypto';
   4 | import multer from 'multer';
   5 | import { env } from '../config/env';
   6 | import { UPLOAD_LIMITS } from '../config/constants';
   7 | import { Errors } from '../utils/errors';
   8 | 
   9 | fs.mkdirSync(env.UPLOADS_DIR, { recursive: true });
  10 | 
  11 | const ALLOWED_EXTENSIONS = new Set(['.pdf', '.png', '.jpg', '.jpeg', '.txt']);
  12 | 
  13 | const storage = multer.diskStorage({
  14 |   destination: (_req, _file, cb) => {
  15 |     cb(null, env.UPLOADS_DIR);
  16 |   },
  17 |   filename: (_req, file, cb) => {
  18 |     const ext = path.extname(file.originalname).toLowerCase();
  19 |     const safeExt = ALLOWED_EXTENSIONS.has(ext) ? ext : '.bin';
  20 |     const generated = `${Date.now()}_${crypto.randomUUID()}${safeExt}`;
  21 |     cb(null, generated);
  22 |   },
  23 | });
  24 | 
  25 | export const uploadDocument = multer({
  26 |   storage,
  27 |   limits: {
  28 |     fileSize: UPLOAD_LIMITS.MAX_SIZE_BYTES,
  29 |   },
  30 |   fileFilter: (_req, file, cb) => {
  31 |     const ext = path.extname(file.originalname).toLowerCase();
  32 |     const mimeOk = (UPLOAD_LIMITS.ALLOWED_MIMES as readonly string[]).includes(file.mimetype);
  33 |     const extOk = ALLOWED_EXTENSIONS.has(ext);
  34 |     if (!mimeOk || !extOk) {
  35 |       return cb(
  36 |         Errors.badRequest('Formato de arquivo inválido. Envie PDF, PNG, JPG ou TXT de até 5 MB.')
  37 |       );
  38 |     }
  39 |     cb(null, true);
  40 |   },
  41 | });
  42 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `fs` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `path` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `crypto` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `multer` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../config/env` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../config/constants` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 8:** Linha em branco para separação visual entre blocos.
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fs.mkdirSync(env.UPLOADS_DIR, { recursive: true });`).
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const ALLOWED_EXTENSIONS = new Set(['.pdf', '.png', '.jpg', '.jpeg', '.txt']);`).
- **Linha 12:** Linha em branco para separação visual entre blocos.
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const storage = multer.diskStorage({`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`destination: (_req, _file, cb) => {`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cb(null, env.UPLOADS_DIR);`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`filename: (_req, file, cb) => {`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const ext = path.extname(file.originalname).toLowerCase();`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const safeExt = ALLOWED_EXTENSIONS.has(ext) ? ext : '.bin';`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const generated = `${Date.now()}_${crypto.randomUUID()}${safeExt}`;`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cb(null, generated);`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 23:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 24:** Linha em branco para separação visual entre blocos.
- **Linha 25:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`storage,`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`limits: {`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fileSize: UPLOAD_LIMITS.MAX_SIZE_BYTES,`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fileFilter: (_req, file, cb) => {`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const ext = path.extname(file.originalname).toLowerCase();`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const mimeOk = (UPLOAD_LIMITS.ALLOWED_MIMES as readonly string[]).includes(file.`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const extOk = ALLOWED_EXTENSIONS.has(ext);`).
- **Linha 34:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 35:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Errors.badRequest('Formato de arquivo inválido. Envie PDF, PNG, JPG ou TXT de at`).
- **Linha 37:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 38:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cb(null, true);`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 41:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 42:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/types/express.d.ts`

- **Caminho completo:** `backend/src/types/express.d.ts`
- **Total de linhas:** 12
- **Finalidade:** Define contratos de tipagem TypeScript compartilhados no back-end.
- **Dependências:** `./index`
- **Relação com outros arquivos:** Base transversal importada pelos serviços, repositórios, controllers e por `backend/src/app.ts`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { AuthUser } from './index';
   2 | 
   3 | declare global {
   4 |   namespace Express {
   5 |     interface Request {
   6 |       user?: AuthUser;
   7 |     }
   8 |   }
   9 | }
  10 | 
  11 | export {};
  12 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `./index` para uso neste arquivo.
- **Linha 2:** Linha em branco para separação visual entre blocos.
- **Linha 3:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`declare global {`).
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`namespace Express {`).
- **Linha 5:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`user?: AuthUser;`).
- **Linha 7:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 8:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 9:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 12:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/types/index.ts`

- **Caminho completo:** `backend/src/types/index.ts`
- **Total de linhas:** 21
- **Finalidade:** Define contratos de tipagem TypeScript compartilhados no back-end.
- **Dependências:** `../config/constants`
- **Relação com outros arquivos:** Base transversal importada pelos serviços, repositórios, controllers e por `backend/src/app.ts`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { PerfilUsuario } from '../config/constants';
   2 | 
   3 | export interface AuthUser {
   4 |   id: number;
   5 |   nome: string;
   6 |   email: string;
   7 |   telefone: string;
   8 |   municipio: string;
   9 |   uf: string;
  10 |   perfil: PerfilUsuario;
  11 |   status_conta: 'ATIVO' | 'INATIVO' | 'SUSPENSO';
  12 |   candidatoId: number | null;
  13 |   instrutorId: number | null;
  14 | }
  15 | 
  16 | export interface JwtPayload {
  17 |   sub: number;
  18 |   perfil: PerfilUsuario;
  19 |   email: string;
  20 | }
  21 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `../config/constants` para uso neste arquivo.
- **Linha 2:** Linha em branco para separação visual entre blocos.
- **Linha 3:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id: number;`).
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: string;`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: string;`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: string;`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: string;`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: string;`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: PerfilUsuario;`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_conta: 'ATIVO' | 'INATIVO' | 'SUSPENSO';`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`candidatoId: number | null;`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutorId: number | null;`).
- **Linha 14:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 15:** Linha em branco para separação visual entre blocos.
- **Linha 16:** Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`sub: number;`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: PerfilUsuario;`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: string;`).
- **Linha 20:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 21:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/utils/date.ts`

- **Caminho completo:** `backend/src/utils/date.ts`
- **Total de linhas:** 49
- **Finalidade:** Converte e formata datas/horários no fuso local (`America/Fortaleza`) e verifica vigência de autorizações.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Base transversal importada pelos serviços, repositórios, controllers e por `backend/src/app.ts`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 1 | `pad2` | Não | `n: number` | `string` |
| 5 | `parseLocalDateTime` | Não | `input: string` | `Date` |
| 20 | `formatSqlDateTime` | Não | `date: Date` | `string` |
| 27 | `formatSqlDate` | Não | `date: Date` | `string` |
| 31 | `formatTimeHHMMSS` | Não | `date: Date` | `string` |
| 35 | `addMinutes` | Não | `date: Date, minutes: number` | `Date` |
| 39 | `timeToMinutes` | Não | `timeStr: string` | `number` |
| 44 | `isDateNotExpired` | Não | `dateStr: string \| null` | `boolean` |

### Código numerado

```ts
   1 | export function pad2(n: number): string {
   2 |   return String(n).padStart(2, '0');
   3 | }
   4 | 
   5 | export function parseLocalDateTime(input: string): Date {
   6 |   // Aceita "YYYY-MM-DD HH:mm:ss", "YYYY-MM-DDTHH:mm", "YYYY-MM-DDTHH:mm:ss"
   7 |   const normalized = input.trim().replace('T', ' ');
   8 |   const match = normalized.match(/^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2})(?::(\d{2}))?$/);
   9 |   if (!match) {
  10 |     const parsed = new Date(input);
  11 |     if (Number.isNaN(parsed.getTime())) {
  12 |       throw new Error('Data/hora inválida');
  13 |     }
  14 |     return parsed;
  15 |   }
  16 |   const [, y, m, d, hh, mm, ss] = match;
  17 |   return new Date(Number(y), Number(m) - 1, Number(d), Number(hh), Number(mm), Number(ss || '0'));
  18 | }
  19 | 
  20 | export function formatSqlDateTime(date: Date): string {
  21 |   return (
  22 |     `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ` +
  23 |     `${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`
  24 |   );
  25 | }
  26 | 
  27 | export function formatSqlDate(date: Date): string {
  28 |   return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  29 | }
  30 | 
  31 | export function formatTimeHHMMSS(date: Date): string {
  32 |   return `${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
  33 | }
  34 | 
  35 | export function addMinutes(date: Date, minutes: number): Date {
  36 |   return new Date(date.getTime() + minutes * 60 * 1000);
  37 | }
  38 | 
  39 | export function timeToMinutes(timeStr: string): number {
  40 |   const parts = timeStr.split(':').map(Number);
  41 |   return parts[0] * 60 + (parts[1] || 0);
  42 | }
  43 | 
  44 | export function isDateNotExpired(dateStr: string | null): boolean {
  45 |   if (!dateStr) return false;
  46 |   const today = formatSqlDate(new Date());
  47 |   return dateStr.slice(0, 10) >= today;
  48 | }
  49 | 
```

### Explicação linha por linha

- **Linha 1:** Declara função ou componente funcional React reutilizável.
- **Linha 2:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 3:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 4:** Linha em branco para separação visual entre blocos.
- **Linha 5:** Declara função ou componente funcional React reutilizável.
- **Linha 6:** Comentário explicativo de código / documentação interna.
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const normalized = input.trim().replace('T', ' ');`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const match = normalized.match(/^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2})(?::(\`).
- **Linha 9:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const parsed = new Date(input);`).
- **Linha 11:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`throw new Error('Data/hora inválida');`).
- **Linha 13:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 14:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 15:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const [, y, m, d, hh, mm, ss] = match;`).
- **Linha 17:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 18:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 19:** Linha em branco para separação visual entre blocos.
- **Linha 20:** Declara função ou componente funcional React reutilizável.
- **Linha 21:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ` +`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}``).
- **Linha 24:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 25:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 26:** Linha em branco para separação visual entre blocos.
- **Linha 27:** Declara função ou componente funcional React reutilizável.
- **Linha 28:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 29:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Declara função ou componente funcional React reutilizável.
- **Linha 32:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 33:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 34:** Linha em branco para separação visual entre blocos.
- **Linha 35:** Declara função ou componente funcional React reutilizável.
- **Linha 36:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 37:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 38:** Linha em branco para separação visual entre blocos.
- **Linha 39:** Declara função ou componente funcional React reutilizável.
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const parts = timeStr.split(':').map(Number);`).
- **Linha 41:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 42:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 43:** Linha em branco para separação visual entre blocos.
- **Linha 44:** Declara função ou componente funcional React reutilizável.
- **Linha 45:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const today = formatSqlDate(new Date());`).
- **Linha 47:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 48:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 49:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/utils/errors.ts`

- **Caminho completo:** `backend/src/utils/errors.ts`
- **Total de linhas:** 23
- **Finalidade:** Define a classe `AppError` e fábricas semânticas de erro HTTP (400, 401, 403, 404, 409).
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Base transversal importada pelos serviços, repositórios, controllers e por `backend/src/app.ts`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | export class AppError extends Error {
   2 |   public readonly statusCode: number;
   3 |   public readonly code: string;
   4 |   public readonly details?: unknown;
   5 | 
   6 |   constructor(message: string, statusCode = 400, code = 'BAD_REQUEST', details?: unknown) {
   7 |     super(message);
   8 |     this.statusCode = statusCode;
   9 |     this.code = code;
  10 |     this.details = details;
  11 |     Object.setPrototypeOf(this, AppError.prototype);
  12 |   }
  13 | }
  14 | 
  15 | export const Errors = {
  16 |   badRequest: (msg: string, details?: unknown) => new AppError(msg, 400, 'BAD_REQUEST', details),
  17 |   unauthorized: (msg = 'Autenticação obrigatória.') => new AppError(msg, 401, 'UNAUTHORIZED'),
  18 |   forbidden: (msg = 'Você não tem permissão para realizar esta ação.') =>
  19 |     new AppError(msg, 403, 'FORBIDDEN'),
  20 |   notFound: (msg = 'Registro não encontrado.') => new AppError(msg, 404, 'NOT_FOUND'),
  21 |   conflict: (msg: string) => new AppError(msg, 409, 'CONFLICT'),
  22 | };
  23 | 
```

### Explicação linha por linha

- **Linha 1:** Declara classe TypeScript encapsulando estado e comportamento especializado.
- **Linha 2:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`public readonly statusCode: number;`).
- **Linha 3:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`public readonly code: string;`).
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`public readonly details?: unknown;`).
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`constructor(message: string, statusCode = 400, code = 'BAD_REQUEST', details?: u`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`super(message);`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`this.statusCode = statusCode;`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`this.code = code;`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`this.details = details;`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Object.setPrototypeOf(this, AppError.prototype);`).
- **Linha 12:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 13:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`badRequest: (msg: string, details?: unknown) => new AppError(msg, 400, 'BAD_REQU`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`unauthorized: (msg = 'Autenticação obrigatória.') => new AppError(msg, 401, 'UNA`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`forbidden: (msg = 'Você não tem permissão para realizar esta ação.') =>`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`new AppError(msg, 403, 'FORBIDDEN'),`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`notFound: (msg = 'Registro não encontrado.') => new AppError(msg, 404, 'NOT_FOUN`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conflict: (msg: string) => new AppError(msg, 409, 'CONFLICT'),`).
- **Linha 22:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 23:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/utils/geo.ts`

- **Caminho completo:** `backend/src/utils/geo.ts`
- **Total de linhas:** 20
- **Finalidade:** Calcula distância aproximada (km) pela fórmula de Haversine usando coordenadas demonstrativas.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Base transversal importada pelos serviços, repositórios, controllers e por `backend/src/app.ts`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | /**
   2 |  * Fórmula de Haversine para distância aproximada (km) entre coordenadas demonstrativas.
   3 |  */
   4 | export function calculateDistanceKm(
   5 |   lat1: number,
   6 |   lon1: number,
   7 |   lat2: number,
   8 |   lon2: number
   9 | ): number {
  10 |   const toRad = (deg: number) => (deg * Math.PI) / 180;
  11 |   const R = 6371;
  12 |   const dLat = toRad(lat2 - lat1);
  13 |   const dLon = toRad(lon2 - lon1);
  14 |   const a =
  15 |     Math.sin(dLat / 2) * Math.sin(dLat / 2) +
  16 |     Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  17 |   const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  18 |   return Math.round(R * c * 10) / 10;
  19 | }
  20 | 
```

### Explicação linha por linha

- **Linha 1:** Comentário explicativo de código / documentação interna.
- **Linha 2:** Comentário explicativo de código / documentação interna.
- **Linha 3:** Comentário explicativo de código / documentação interna.
- **Linha 4:** Declara função ou componente funcional React reutilizável.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`lat1: number,`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`lon1: number,`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`lat2: number,`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`lon2: number`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): number {`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const toRad = (deg: number) => (deg * Math.PI) / 180;`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const R = 6371;`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const dLat = toRad(lat2 - lat1);`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const dLon = toRad(lon2 - lon1);`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const a =`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Math.sin(dLat / 2) * Math.sin(dLat / 2) +`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dL`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));`).
- **Linha 18:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 19:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 20:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/utils/jwt.ts`

- **Caminho completo:** `backend/src/utils/jwt.ts`
- **Total de linhas:** 57
- **Finalidade:** Assina/verifica tokens JWT e gerencia os cookies `autoconecta_session` (HttpOnly) e `autoconecta_csrf`.
- **Dependências:** `crypto`, `jsonwebtoken`, `express`, `../config/env`, `../types`
- **Relação com outros arquivos:** Base transversal importada pelos serviços, repositórios, controllers e por `backend/src/app.ts`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 7 | `signAuthToken` | Não | `payload: JwtPayload` | `string` |
| 14 | `verifyAuthToken` | Não | `token: string` | `JwtPayload` |
| 26 | `generateCsrfToken` | Não | `sem parâmetros` | `string` |
| 30 | `setAuthCookies` | Não | `res: Response, token: string` | `string` |
| 53 | `clearAuthCookies` | Não | `res: Response` | `void` |

### Código numerado

```ts
   1 | import crypto from 'crypto';
   2 | import jwt, { SignOptions } from 'jsonwebtoken';
   3 | import { Response } from 'express';
   4 | import { env } from '../config/env';
   5 | import { JwtPayload } from '../types';
   6 | 
   7 | export function signAuthToken(payload: JwtPayload): string {
   8 |   const options: SignOptions = {
   9 |     expiresIn: env.JWT_EXPIRES_IN as SignOptions['expiresIn'],
  10 |   };
  11 |   return jwt.sign(payload, env.JWT_SECRET, options);
  12 | }
  13 | 
  14 | export function verifyAuthToken(token: string): JwtPayload {
  15 |   const decoded = jwt.verify(token, env.JWT_SECRET);
  16 |   if (typeof decoded === 'string' || !decoded || typeof decoded.sub !== 'number') {
  17 |     throw new Error('Token inválido');
  18 |   }
  19 |   return {
  20 |     sub: decoded.sub,
  21 |     perfil: decoded.perfil,
  22 |     email: decoded.email,
  23 |   };
  24 | }
  25 | 
  26 | export function generateCsrfToken(): string {
  27 |   return crypto.randomBytes(32).toString('hex');
  28 | }
  29 | 
  30 | export function setAuthCookies(res: Response, token: string): string {
  31 |   const isProd = env.NODE_ENV === 'production';
  32 |   const csrfToken = generateCsrfToken();
  33 | 
  34 |   res.cookie(env.COOKIE_NAME, token, {
  35 |     httpOnly: true,
  36 |     sameSite: 'lax',
  37 |     secure: isProd,
  38 |     path: '/',
  39 |     maxAge: 12 * 60 * 60 * 1000,
  40 |   });
  41 | 
  42 |   res.cookie(env.CSRF_COOKIE_NAME, csrfToken, {
  43 |     httpOnly: false,
  44 |     sameSite: 'lax',
  45 |     secure: isProd,
  46 |     path: '/',
  47 |     maxAge: 12 * 60 * 60 * 1000,
  48 |   });
  49 | 
  50 |   return csrfToken;
  51 | }
  52 | 
  53 | export function clearAuthCookies(res: Response): void {
  54 |   res.clearCookie(env.COOKIE_NAME, { path: '/' });
  55 |   res.clearCookie(env.CSRF_COOKIE_NAME, { path: '/' });
  56 | }
  57 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `crypto` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `jsonwebtoken` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../config/env` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../types` para uso neste arquivo.
- **Linha 6:** Linha em branco para separação visual entre blocos.
- **Linha 7:** Declara função ou componente funcional React reutilizável.
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const options: SignOptions = {`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`expiresIn: env.JWT_EXPIRES_IN as SignOptions['expiresIn'],`).
- **Linha 10:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 11:** Assina ou verifica token JWT com chave secreta do ambiente (`.env`) para autenticação sem estado.
- **Linha 12:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 13:** Linha em branco para separação visual entre blocos.
- **Linha 14:** Declara função ou componente funcional React reutilizável.
- **Linha 15:** Assina ou verifica token JWT com chave secreta do ambiente (`.env`) para autenticação sem estado.
- **Linha 16:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`throw new Error('Token inválido');`).
- **Linha 18:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 19:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`sub: decoded.sub,`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: decoded.perfil,`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: decoded.email,`).
- **Linha 23:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 24:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 25:** Linha em branco para separação visual entre blocos.
- **Linha 26:** Declara função ou componente funcional React reutilizável.
- **Linha 27:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 28:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 29:** Linha em branco para separação visual entre blocos.
- **Linha 30:** Declara função ou componente funcional React reutilizável.
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const isProd = env.NODE_ENV === 'production';`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const csrfToken = generateCsrfToken();`).
- **Linha 33:** Linha em branco para separação visual entre blocos.
- **Linha 34:** Grava ou remove cookies de sessão (`HttpOnly`, `SameSite=Lax`) e de proteção CSRF no navegador.
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`httpOnly: true,`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`sameSite: 'lax',`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`secure: isProd,`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path: '/',`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`maxAge: 12 * 60 * 60 * 1000,`).
- **Linha 40:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 41:** Linha em branco para separação visual entre blocos.
- **Linha 42:** Grava ou remove cookies de sessão (`HttpOnly`, `SameSite=Lax`) e de proteção CSRF no navegador.
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`httpOnly: false,`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`sameSite: 'lax',`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`secure: isProd,`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path: '/',`).
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`maxAge: 12 * 60 * 60 * 1000,`).
- **Linha 48:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 49:** Linha em branco para separação visual entre blocos.
- **Linha 50:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 51:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 52:** Linha em branco para separação visual entre blocos.
- **Linha 53:** Declara função ou componente funcional React reutilizável.
- **Linha 54:** Grava ou remove cookies de sessão (`HttpOnly`, `SameSite=Lax`) e de proteção CSRF no navegador.
- **Linha 55:** Grava ou remove cookies de sessão (`HttpOnly`, `SameSite=Lax`) e de proteção CSRF no navegador.
- **Linha 56:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 57:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/utils/money.ts`

- **Caminho completo:** `backend/src/utils/money.ts`
- **Total de linhas:** 33
- **Finalidade:** Realiza cálculos financeiros em centavos inteiros para evitar imprecisões de ponto flutuante.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Base transversal importada pelos serviços, repositórios, controllers e por `backend/src/app.ts`.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 4 | `toCents` | Não | `value: number \| string` | `number` |
| 9 | `fromCents` | Não | `cents: number` | `string` |
| 13 | `calculateLessonPrice` | Não | `precoHora: number \| string, duracaoMinutos: number` | `string` |

### Código numerado

```ts
   1 | /**
   2 |  * Utilitários financeiros em centavos inteiros para evitar imprecisão de ponto flutuante.
   3 |  */
   4 | export function toCents(value: number | string): number {
   5 |   const num = typeof value === 'string' ? Number(value) : value;
   6 |   return Math.round(num * 100);
   7 | }
   8 | 
   9 | export function fromCents(cents: number): string {
  10 |   return (cents / 100).toFixed(2);
  11 | }
  12 | 
  13 | export function calculateLessonPrice(precoHora: number | string, duracaoMinutos: number): string {
  14 |   const centsPerHour = toCents(precoHora);
  15 |   const totalCents = Math.round((centsPerHour * duracaoMinutos) / 60);
  16 |   return fromCents(totalCents);
  17 | }
  18 | 
  19 | export function calculateFeeBreakdown(
  20 |   valorTotal: number | string,
  21 |   feePercent: number
  22 | ): { valorTotal: string; taxaPlataforma: string; valorLiquido: string; percentualTaxa: string } {
  23 |   const totalCents = toCents(valorTotal);
  24 |   const feeCents = Math.round((totalCents * feePercent) / 100);
  25 |   const netCents = totalCents - feeCents;
  26 |   return {
  27 |     valorTotal: fromCents(totalCents),
  28 |     taxaPlataforma: fromCents(feeCents),
  29 |     valorLiquido: fromCents(netCents),
  30 |     percentualTaxa: feePercent.toFixed(2),
  31 |   };
  32 | }
  33 | 
```

### Explicação linha por linha

- **Linha 1:** Comentário explicativo de código / documentação interna.
- **Linha 2:** Comentário explicativo de código / documentação interna.
- **Linha 3:** Comentário explicativo de código / documentação interna.
- **Linha 4:** Declara função ou componente funcional React reutilizável.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const num = typeof value === 'string' ? Number(value) : value;`).
- **Linha 6:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 7:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 8:** Linha em branco para separação visual entre blocos.
- **Linha 9:** Declara função ou componente funcional React reutilizável.
- **Linha 10:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 11:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 12:** Linha em branco para separação visual entre blocos.
- **Linha 13:** Declara função ou componente funcional React reutilizável.
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const centsPerHour = toCents(precoHora);`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const totalCents = Math.round((centsPerHour * duracaoMinutos) / 60);`).
- **Linha 16:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 17:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 18:** Linha em branco para separação visual entre blocos.
- **Linha 19:** Declara função ou componente funcional React reutilizável.
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`valorTotal: number | string,`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`feePercent: number`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): { valorTotal: string; taxaPlataforma: string; valorLiquido: string; percentua`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const totalCents = toCents(valorTotal);`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const feeCents = Math.round((totalCents * feePercent) / 100);`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const netCents = totalCents - feeCents;`).
- **Linha 26:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`valorTotal: fromCents(totalCents),`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`taxaPlataforma: fromCents(feeCents),`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`valorLiquido: fromCents(netCents),`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`percentualTaxa: feePercent.toFixed(2),`).
- **Linha 31:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 32:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 33:** Linha em branco para separação visual entre blocos.

---
