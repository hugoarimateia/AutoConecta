# Capítulo 5 — Back-end: Controllers, Rotas REST e Servidor Express

> Parte integrante do Relatório de Código Linha a Linha do projeto acadêmico **AutoConecta V1.0 (UEPB)**.
> Retornar ao índice principal: [RELATORIO_CODIGO_LINHA_A_LINHA.md](../RELATORIO_CODIGO_LINHA_A_LINHA.md)

Total de arquivos neste capítulo: **26**

---
## Arquivo: `backend/src/app.ts`

- **Caminho completo:** `backend/src/app.ts`
- **Total de linhas:** 43
- **Finalidade:** Configura a aplicação Express (CORS, Helmet, cookies, CSRF, rotas e erros) e inicializa o servidor HTTP após validar o MySQL.
- **Dependências:** `express`, `cors`, `helmet`, `cookie-parser`, `./config/env`, `./routes`, `./middlewares/csrf.middleware`, `./middlewares/error.middleware`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 10 | `createApp` | Não | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```ts
   1 | import express from 'express';
   2 | import cors from 'cors';
   3 | import helmet from 'helmet';
   4 | import cookieParser from 'cookie-parser';
   5 | import { env } from './config/env';
   6 | import apiRoutes from './routes';
   7 | import { csrfAndOriginProtection } from './middlewares/csrf.middleware';
   8 | import { errorMiddleware } from './middlewares/error.middleware';
   9 | 
  10 | export function createApp() {
  11 |   const app = express();
  12 | 
  13 |   app.set('trust proxy', 1);
  14 | 
  15 |   app.use(
  16 |     helmet({
  17 |       crossOriginResourcePolicy: { policy: 'same-site' },
  18 |     })
  19 |   );
  20 | 
  21 |   app.use(
  22 |     cors({
  23 |       origin: [env.FRONTEND_URL, 'http://localhost:5173', 'http://127.0.0.1:5173'],
  24 |       credentials: true,
  25 |     })
  26 |   );
  27 | 
  28 |   app.use(express.json({ limit: '1mb' }));
  29 |   app.use(express.urlencoded({ extended: true }));
  30 |   app.use(cookieParser());
  31 |   app.use(csrfAndOriginProtection);
  32 | 
  33 |   app.use('/api', apiRoutes);
  34 | 
  35 |   app.use((_req, res) => {
  36 |     res.status(404).json({ error: 'Rota não encontrada.', code: 'NOT_FOUND' });
  37 |   });
  38 | 
  39 |   app.use(errorMiddleware);
  40 | 
  41 |   return app;
  42 | }
  43 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `cors` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `helmet` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `cookie-parser` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `./config/env` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `./routes` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `./middlewares/csrf.middleware` para uso neste arquivo.
- **Linha 8:** Importa módulos, tipos ou utilitários de `./middlewares/error.middleware` para uso neste arquivo.
- **Linha 9:** Linha em branco para separação visual entre blocos.
- **Linha 10:** Declara função ou componente funcional React reutilizável.
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const app = express();`).
- **Linha 12:** Linha em branco para separação visual entre blocos.
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`app.set('trust proxy', 1);`).
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`app.use(`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`helmet({`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`crossOriginResourcePolicy: { policy: 'same-site' },`).
- **Linha 18:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 19:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 20:** Linha em branco para separação visual entre blocos.
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`app.use(`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cors({`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`origin: [env.FRONTEND_URL, 'http://localhost:5173', 'http://127.0.0.1:5173'],`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`credentials: true,`).
- **Linha 25:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 26:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 27:** Linha em branco para separação visual entre blocos.
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`app.use(express.json({ limit: '1mb' }));`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`app.use(express.urlencoded({ extended: true }));`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`app.use(cookieParser());`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`app.use(csrfAndOriginProtection);`).
- **Linha 32:** Linha em branco para separação visual entre blocos.
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`app.use('/api', apiRoutes);`).
- **Linha 34:** Linha em branco para separação visual entre blocos.
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`app.use((_req, res) => {`).
- **Linha 36:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 37:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 38:** Linha em branco para separação visual entre blocos.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`app.use(errorMiddleware);`).
- **Linha 40:** Linha em branco para separação visual entre blocos.
- **Linha 41:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 42:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 43:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/controllers/admin.controller.ts`

- **Caminho completo:** `backend/src/controllers/admin.controller.ts`
- **Total de linhas:** 125
- **Finalidade:** Recebe requisições HTTP do Express, valida payloads via Zod, aciona a camada de serviços e devolve respostas JSON padronizadas.
- **Dependências:** `express`, `../validators/admin.validator`, `../services/admin.service`, `../utils/errors`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** RN01 (aprovação administrativa), RN05/US17 (acesso exclusivo ADMIN) e trilha de auditoria imutável.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 9 | `dashboard` | Sim (`async`) | `_req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 49 | `listUsers` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 60 | `listBookings` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 71 | `listPayments` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 113 | `listAudit` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |

### Código numerado

```ts
   1 | import { Request, Response, NextFunction } from 'express';
   2 | import {
   3 |   updateComplaintAdminSchema,
   4 |   validateInstructorSchema,
   5 | } from '../validators/admin.validator';
   6 | import * as adminService from '../services/admin.service';
   7 | import { Errors } from '../utils/errors';
   8 | 
   9 | export async function dashboard(_req: Request, res: Response, next: NextFunction): Promise<void> {
  10 |   try {
  11 |     const data = await adminService.getAdminDashboard();
  12 |     res.status(200).json(data);
  13 |   } catch (err) {
  14 |     next(err);
  15 |   }
  16 | }
  17 | 
  18 | export async function listInstructors(
  19 |   req: Request,
  20 |   res: Response,
  21 |   next: NextFunction
  22 | ): Promise<void> {
  23 |   try {
  24 |     const status =
  25 |       typeof req.query.status === 'string' && req.query.status ? req.query.status : undefined;
  26 |     const instrutores = await adminService.listInstructorsForValidation(status);
  27 |     res.status(200).json({ instrutores });
  28 |   } catch (err) {
  29 |     next(err);
  30 |   }
  31 | }
  32 | 
  33 | export async function validateInstructor(
  34 |   req: Request,
  35 |   res: Response,
  36 |   next: NextFunction
  37 | ): Promise<void> {
  38 |   try {
  39 |     const id = Number(req.params.id);
  40 |     if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de instrutor inválido.');
  41 |     const parsed = validateInstructorSchema.parse(req.body);
  42 |     const instrutor = await adminService.decideInstructorValidation(req.user!, id, parsed, req.ip);
  43 |     res.status(200).json({ instrutor });
  44 |   } catch (err) {
  45 |     next(err);
  46 |   }
  47 | }
  48 | 
  49 | export async function listUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
  50 |   try {
  51 |     const perfil =
  52 |       typeof req.query.perfil === 'string' && req.query.perfil ? req.query.perfil : undefined;
  53 |     const usuarios = await adminService.listUsersAdmin(perfil);
  54 |     res.status(200).json({ usuarios });
  55 |   } catch (err) {
  56 |     next(err);
  57 |   }
  58 | }
  59 | 
  60 | export async function listBookings(req: Request, res: Response, next: NextFunction): Promise<void> {
  61 |   try {
  62 |     const status =
  63 |       typeof req.query.status === 'string' && req.query.status ? req.query.status : undefined;
  64 |     const agendamentos = await adminService.listBookingsAdmin(status);
  65 |     res.status(200).json({ agendamentos });
  66 |   } catch (err) {
  67 |     next(err);
  68 |   }
  69 | }
  70 | 
  71 | export async function listPayments(req: Request, res: Response, next: NextFunction): Promise<void> {
  72 |   try {
  73 |     const status =
  74 |       typeof req.query.status === 'string' && req.query.status ? req.query.status : undefined;
  75 |     const pagamentos = await adminService.listPaymentsAdmin(status);
  76 |     res.status(200).json({ pagamentos });
  77 |   } catch (err) {
  78 |     next(err);
  79 |   }
  80 | }
  81 | 
  82 | export async function listComplaints(
  83 |   req: Request,
  84 |   res: Response,
  85 |   next: NextFunction
  86 | ): Promise<void> {
  87 |   try {
  88 |     const status =
  89 |       typeof req.query.status === 'string' && req.query.status ? req.query.status : undefined;
  90 |     const denuncias = await adminService.listComplaintsAdmin(status);
  91 |     res.status(200).json({ denuncias });
  92 |   } catch (err) {
  93 |     next(err);
  94 |   }
  95 | }
  96 | 
  97 | export async function decideComplaint(
  98 |   req: Request,
  99 |   res: Response,
 100 |   next: NextFunction
 101 | ): Promise<void> {
 102 |   try {
 103 |     const id = Number(req.params.id);
 104 |     if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de denúncia inválido.');
 105 |     const parsed = updateComplaintAdminSchema.parse(req.body);
 106 |     const denuncia = await adminService.decideComplaintAdmin(req.user!, id, parsed, req.ip);
 107 |     res.status(200).json({ denuncia });
 108 |   } catch (err) {
 109 |     next(err);
 110 |   }
 111 | }
 112 | 
 113 | export async function listAudit(req: Request, res: Response, next: NextFunction): Promise<void> {
 114 |   try {
 115 |     const entidade =
 116 |       typeof req.query.entidade === 'string' && req.query.entidade ? req.query.entidade : undefined;
 117 |     const acao = typeof req.query.acao === 'string' && req.query.acao ? req.query.acao : undefined;
 118 |     const limit = req.query.limit ? Number(req.query.limit) : 100;
 119 |     const auditoria = await adminService.listAuditAdmin({ entidade, acao, limit });
 120 |     res.status(200).json({ auditoria });
 121 |   } catch (err) {
 122 |     next(err);
 123 |   }
 124 | }
 125 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `módulo local` para uso neste arquivo.
- **Linha 3:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`updateComplaintAdminSchema,`).
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`validateInstructorSchema,`).
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} from '../validators/admin.validator';`).
- **Linha 6:** Importa módulos, tipos ou utilitários de `../services/admin.service` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 8:** Linha em branco para separação visual entre blocos.
- **Linha 9:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 10:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 11:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 12:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 13:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 15:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 16:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 17:** Linha em branco para separação visual entre blocos.
- **Linha 18:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req: Request,`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`res: Response,`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next: NextFunction`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 23:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const status =`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`typeof req.query.status === 'string' && req.query.status ? req.query.status : un`).
- **Linha 26:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 27:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 28:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 30:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 31:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 32:** Linha em branco para separação visual entre blocos.
- **Linha 33:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req: Request,`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`res: Response,`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next: NextFunction`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 38:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const id = Number(req.params.id);`).
- **Linha 40:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 41:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 42:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 43:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 44:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 46:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 47:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 48:** Linha em branco para separação visual entre blocos.
- **Linha 49:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 50:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const perfil =`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`typeof req.query.perfil === 'string' && req.query.perfil ? req.query.perfil : un`).
- **Linha 53:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 54:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 55:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 57:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 58:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 59:** Linha em branco para separação visual entre blocos.
- **Linha 60:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 61:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 62:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const status =`).
- **Linha 63:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`typeof req.query.status === 'string' && req.query.status ? req.query.status : un`).
- **Linha 64:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 65:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 66:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 68:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 69:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 70:** Linha em branco para separação visual entre blocos.
- **Linha 71:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 72:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const status =`).
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`typeof req.query.status === 'string' && req.query.status ? req.query.status : un`).
- **Linha 75:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 76:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 77:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 79:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 80:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 81:** Linha em branco para separação visual entre blocos.
- **Linha 82:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 83:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req: Request,`).
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`res: Response,`).
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next: NextFunction`).
- **Linha 86:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 87:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const status =`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`typeof req.query.status === 'string' && req.query.status ? req.query.status : un`).
- **Linha 90:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 91:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 92:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 93:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 94:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 95:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 96:** Linha em branco para separação visual entre blocos.
- **Linha 97:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req: Request,`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`res: Response,`).
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next: NextFunction`).
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 102:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const id = Number(req.params.id);`).
- **Linha 104:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 105:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 106:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 107:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 108:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 110:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 111:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 112:** Linha em branco para separação visual entre blocos.
- **Linha 113:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 114:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const entidade =`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`typeof req.query.entidade === 'string' && req.query.entidade ? req.query.entidad`).
- **Linha 117:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const acao = typeof req.query.acao === 'string' && req.query.acao ? req.query.ac`).
- **Linha 118:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const limit = req.query.limit ? Number(req.query.limit) : 100;`).
- **Linha 119:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 120:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 121:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 123:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 124:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 125:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/controllers/auth.controller.ts`

- **Caminho completo:** `backend/src/controllers/auth.controller.ts`
- **Total de linhas:** 47
- **Finalidade:** Recebe requisições HTTP do Express, valida payloads via Zod, aciona a camada de serviços e devolve respostas JSON padronizadas.
- **Dependências:** `express`, `../validators/auth.validator`, `../services/auth.service`, `../utils/jwt`, `../config/env`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** US01, US17, RN05 (bcryptjs, JWT HttpOnly, CSRF Double-Submit, cadastro público restrito a candidato/instrutor).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 7 | `register` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 18 | `login` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 29 | `logout` | Sim (`async`) | `_req: Request, res: Response` | `Promise<void>` |
| 34 | `me` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |

### Código numerado

```ts
   1 | import { Request, Response, NextFunction } from 'express';
   2 | import { loginSchema, registerSchema } from '../validators/auth.validator';
   3 | import * as authService from '../services/auth.service';
   4 | import { clearAuthCookies, setAuthCookies } from '../utils/jwt';
   5 | import { env } from '../config/env';
   6 | 
   7 | export async function register(req: Request, res: Response, next: NextFunction): Promise<void> {
   8 |   try {
   9 |     const parsed = registerSchema.parse(req.body);
  10 |     const { user, token } = await authService.registerUser(parsed, req.ip);
  11 |     const csrfToken = setAuthCookies(res, token);
  12 |     res.status(201).json({ user, csrfToken });
  13 |   } catch (err) {
  14 |     next(err);
  15 |   }
  16 | }
  17 | 
  18 | export async function login(req: Request, res: Response, next: NextFunction): Promise<void> {
  19 |   try {
  20 |     const parsed = loginSchema.parse(req.body);
  21 |     const { user, token } = await authService.loginUser(parsed.email, parsed.senha);
  22 |     const csrfToken = setAuthCookies(res, token);
  23 |     res.status(200).json({ user, csrfToken });
  24 |   } catch (err) {
  25 |     next(err);
  26 |   }
  27 | }
  28 | 
  29 | export async function logout(_req: Request, res: Response): Promise<void> {
  30 |   clearAuthCookies(res);
  31 |   res.status(200).json({ message: 'Sessão encerrada com sucesso.' });
  32 | }
  33 | 
  34 | export async function me(req: Request, res: Response, next: NextFunction): Promise<void> {
  35 |   try {
  36 |     const profile = await authService.getAuthenticatedProfile(req.user!.id);
  37 |     let csrfToken = req.cookies?.[env.CSRF_COOKIE_NAME];
  38 |     if (!csrfToken) {
  39 |       const token = req.cookies?.[env.COOKIE_NAME];
  40 |       if (token) csrfToken = setAuthCookies(res, token);
  41 |     }
  42 |     res.status(200).json({ user: profile, csrfToken });
  43 |   } catch (err) {
  44 |     next(err);
  45 |   }
  46 | }
  47 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../validators/auth.validator` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../services/auth.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../utils/jwt` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../config/env` para uso neste arquivo.
- **Linha 6:** Linha em branco para separação visual entre blocos.
- **Linha 7:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 8:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 9:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 10:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const csrfToken = setAuthCookies(res, token);`).
- **Linha 12:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 13:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 15:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 16:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 17:** Linha em branco para separação visual entre blocos.
- **Linha 18:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 19:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 20:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 21:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const csrfToken = setAuthCookies(res, token);`).
- **Linha 23:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 24:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 26:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 27:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 28:** Linha em branco para separação visual entre blocos.
- **Linha 29:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`clearAuthCookies(res);`).
- **Linha 31:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 32:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 33:** Linha em branco para separação visual entre blocos.
- **Linha 34:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 35:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 36:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let csrfToken = req.cookies?.[env.CSRF_COOKIE_NAME];`).
- **Linha 38:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const token = req.cookies?.[env.COOKIE_NAME];`).
- **Linha 40:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 41:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 42:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 43:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 45:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 46:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 47:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/controllers/availability.controller.ts`

- **Caminho completo:** `backend/src/controllers/availability.controller.ts`
- **Total de linhas:** 50
- **Finalidade:** Recebe requisições HTTP do Express, valida payloads via Zod, aciona a camada de serviços e devolve respostas JSON padronizadas.
- **Dependências:** `express`, `../validators/instructor.validator`, `../services/availability.service`, `../utils/errors`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 9 | `list` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 18 | `create` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 28 | `update` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 40 | `remove` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |

### Código numerado

```ts
   1 | import { Request, Response, NextFunction } from 'express';
   2 | import {
   3 |   createAvailabilitySchema,
   4 |   updateAvailabilitySchema,
   5 | } from '../validators/instructor.validator';
   6 | import * as availabilityService from '../services/availability.service';
   7 | import { Errors } from '../utils/errors';
   8 | 
   9 | export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  10 |   try {
  11 |     const disponibilidades = await availabilityService.listMyAvailabilities(req.user!);
  12 |     res.status(200).json({ disponibilidades });
  13 |   } catch (err) {
  14 |     next(err);
  15 |   }
  16 | }
  17 | 
  18 | export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  19 |   try {
  20 |     const parsed = createAvailabilitySchema.parse(req.body);
  21 |     const disponibilidade = await availabilityService.createMyAvailability(req.user!, parsed);
  22 |     res.status(201).json({ disponibilidade });
  23 |   } catch (err) {
  24 |     next(err);
  25 |   }
  26 | }
  27 | 
  28 | export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  29 |   try {
  30 |     const id = Number(req.params.id);
  31 |     if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de disponibilidade inválido.');
  32 |     const parsed = updateAvailabilitySchema.parse(req.body);
  33 |     const disponibilidade = await availabilityService.updateMyAvailability(req.user!, id, parsed);
  34 |     res.status(200).json({ disponibilidade });
  35 |   } catch (err) {
  36 |     next(err);
  37 |   }
  38 | }
  39 | 
  40 | export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  41 |   try {
  42 |     const id = Number(req.params.id);
  43 |     if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de disponibilidade inválido.');
  44 |     await availabilityService.deleteMyAvailability(req.user!, id);
  45 |     res.status(200).json({ message: 'Disponibilidade removida com sucesso.' });
  46 |   } catch (err) {
  47 |     next(err);
  48 |   }
  49 | }
  50 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `módulo local` para uso neste arquivo.
- **Linha 3:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`createAvailabilitySchema,`).
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`updateAvailabilitySchema,`).
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} from '../validators/instructor.validator';`).
- **Linha 6:** Importa módulos, tipos ou utilitários de `../services/availability.service` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 8:** Linha em branco para separação visual entre blocos.
- **Linha 9:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 10:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 11:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 12:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 13:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 15:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 16:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 17:** Linha em branco para separação visual entre blocos.
- **Linha 18:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 19:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 20:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 21:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 22:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 23:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 25:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 26:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 27:** Linha em branco para separação visual entre blocos.
- **Linha 28:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 29:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const id = Number(req.params.id);`).
- **Linha 31:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 32:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 33:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 34:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 35:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 37:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 38:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 39:** Linha em branco para separação visual entre blocos.
- **Linha 40:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 41:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const id = Number(req.params.id);`).
- **Linha 43:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 44:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 45:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 46:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 48:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 49:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 50:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/controllers/booking.controller.ts`

- **Caminho completo:** `backend/src/controllers/booking.controller.ts`
- **Total de linhas:** 107
- **Finalidade:** Recebe requisições HTTP do Express, valida payloads via Zod, aciona a camada de serviços e devolve respostas JSON padronizadas.
- **Dependências:** `express`, `../validators/booking.validator`, `../services/booking.service`, `../utils/errors`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** RN01 (instrutor aprovado/válido), RN02 (bloqueio de sobreposição com `FOR UPDATE`), RN03 (máquina de estados explícita), RN05 (propriedade).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 11 | `list` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 21 | `create` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 31 | `getById` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |

### Código numerado

```ts
   1 | import { Request, Response, NextFunction } from 'express';
   2 | import {
   3 |   createBookingSchema,
   4 |   proposeRescheduleSchema,
   5 |   respondRescheduleSchema,
   6 |   updateBookingStatusSchema,
   7 | } from '../validators/booking.validator';
   8 | import * as bookingService from '../services/booking.service';
   9 | import { Errors } from '../utils/errors';
  10 | 
  11 | export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  12 |   try {
  13 |     const status = typeof req.query.status === 'string' && req.query.status ? req.query.status : undefined;
  14 |     const agendamentos = await bookingService.listMyBookings(req.user!, status);
  15 |     res.status(200).json({ agendamentos });
  16 |   } catch (err) {
  17 |     next(err);
  18 |   }
  19 | }
  20 | 
  21 | export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  22 |   try {
  23 |     const parsed = createBookingSchema.parse(req.body);
  24 |     const agendamento = await bookingService.createBooking(req.user!, parsed, req.ip);
  25 |     res.status(201).json({ agendamento });
  26 |   } catch (err) {
  27 |     next(err);
  28 |   }
  29 | }
  30 | 
  31 | export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  32 |   try {
  33 |     const id = Number(req.params.id);
  34 |     if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de agendamento inválido.');
  35 |     const agendamento = await bookingService.getBookingDetails(req.user!, id);
  36 |     res.status(200).json({ agendamento });
  37 |   } catch (err) {
  38 |     next(err);
  39 |   }
  40 | }
  41 | 
  42 | export async function updateStatus(
  43 |   req: Request,
  44 |   res: Response,
  45 |   next: NextFunction
  46 | ): Promise<void> {
  47 |   try {
  48 |     const id = Number(req.params.id);
  49 |     if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de agendamento inválido.');
  50 |     const parsed = updateBookingStatusSchema.parse(req.body);
  51 |     const agendamento = await bookingService.transitionBookingStatus(
  52 |       req.user!,
  53 |       id,
  54 |       parsed.acao,
  55 |       parsed.motivo,
  56 |       req.ip
  57 |     );
  58 |     res.status(200).json({ agendamento });
  59 |   } catch (err) {
  60 |     next(err);
  61 |   }
  62 | }
  63 | 
  64 | export async function proposeReschedule(
  65 |   req: Request,
  66 |   res: Response,
  67 |   next: NextFunction
  68 | ): Promise<void> {
  69 |   try {
  70 |     const id = Number(req.params.id);
  71 |     if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de agendamento inválido.');
  72 |     const parsed = proposeRescheduleSchema.parse(req.body);
  73 |     const agendamento = await bookingService.proposeReschedule(
  74 |       req.user!,
  75 |       id,
  76 |       parsed.nova_data_hora,
  77 |       parsed.motivo,
  78 |       req.ip
  79 |     );
  80 |     res.status(200).json({ agendamento });
  81 |   } catch (err) {
  82 |     next(err);
  83 |   }
  84 | }
  85 | 
  86 | export async function respondReschedule(
  87 |   req: Request,
  88 |   res: Response,
  89 |   next: NextFunction
  90 | ): Promise<void> {
  91 |   try {
  92 |     const id = Number(req.params.id);
  93 |     if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de agendamento inválido.');
  94 |     const parsed = respondRescheduleSchema.parse(req.body);
  95 |     const agendamento = await bookingService.respondReschedule(
  96 |       req.user!,
  97 |       id,
  98 |       parsed.decisao,
  99 |       parsed.motivo,
 100 |       req.ip
 101 |     );
 102 |     res.status(200).json({ agendamento });
 103 |   } catch (err) {
 104 |     next(err);
 105 |   }
 106 | }
 107 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `módulo local` para uso neste arquivo.
- **Linha 3:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`createBookingSchema,`).
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`proposeRescheduleSchema,`).
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`respondRescheduleSchema,`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`updateBookingStatusSchema,`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} from '../validators/booking.validator';`).
- **Linha 8:** Importa módulos, tipos ou utilitários de `../services/booking.service` para uso neste arquivo.
- **Linha 9:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 12:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const status = typeof req.query.status === 'string' && req.query.status ? req.qu`).
- **Linha 14:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 15:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 16:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 18:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 19:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 20:** Linha em branco para separação visual entre blocos.
- **Linha 21:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 22:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 23:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 24:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 25:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 26:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 28:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 29:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 32:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const id = Number(req.params.id);`).
- **Linha 34:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 35:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 36:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 37:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 39:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 40:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 41:** Linha em branco para separação visual entre blocos.
- **Linha 42:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req: Request,`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`res: Response,`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next: NextFunction`).
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 47:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 48:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const id = Number(req.params.id);`).
- **Linha 49:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 50:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 51:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.user!,`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id,`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`parsed.acao,`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`parsed.motivo,`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.ip`).
- **Linha 57:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 58:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 59:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 61:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 62:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 63:** Linha em branco para separação visual entre blocos.
- **Linha 64:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req: Request,`).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`res: Response,`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next: NextFunction`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 69:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const id = Number(req.params.id);`).
- **Linha 71:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 72:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 73:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.user!,`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id,`).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`parsed.nova_data_hora,`).
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`parsed.motivo,`).
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.ip`).
- **Linha 79:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 80:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 81:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 82:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 83:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 84:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 85:** Linha em branco para separação visual entre blocos.
- **Linha 86:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req: Request,`).
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`res: Response,`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next: NextFunction`).
- **Linha 90:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 91:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 92:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const id = Number(req.params.id);`).
- **Linha 93:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 94:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 95:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.user!,`).
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id,`).
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`parsed.decisao,`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`parsed.motivo,`).
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.ip`).
- **Linha 101:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 102:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 103:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 104:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 105:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 106:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 107:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/controllers/complaint.controller.ts`

- **Caminho completo:** `backend/src/controllers/complaint.controller.ts`
- **Total de linhas:** 23
- **Finalidade:** Recebe requisições HTTP do Express, valida payloads via Zod, aciona a camada de serviços e devolve respostas JSON padronizadas.
- **Dependências:** `express`, `../validators/complaint.validator`, `../services/complaint.service`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** US16 e RN05 (registro vinculado ao atendimento do usuário e análise auditada pelo administrador).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 5 | `create` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 15 | `list` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |

### Código numerado

```ts
   1 | import { Request, Response, NextFunction } from 'express';
   2 | import { createComplaintSchema } from '../validators/complaint.validator';
   3 | import * as complaintService from '../services/complaint.service';
   4 | 
   5 | export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
   6 |   try {
   7 |     const parsed = createComplaintSchema.parse(req.body);
   8 |     const denuncia = await complaintService.createComplaint(req.user!, parsed, req.ip);
   9 |     res.status(201).json({ denuncia });
  10 |   } catch (err) {
  11 |     next(err);
  12 |   }
  13 | }
  14 | 
  15 | export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  16 |   try {
  17 |     const denuncias = await complaintService.listMyComplaints(req.user!);
  18 |     res.status(200).json({ denuncias });
  19 |   } catch (err) {
  20 |     next(err);
  21 |   }
  22 | }
  23 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../validators/complaint.validator` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../services/complaint.service` para uso neste arquivo.
- **Linha 4:** Linha em branco para separação visual entre blocos.
- **Linha 5:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 6:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 7:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 8:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 9:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 10:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 12:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 13:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 16:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 17:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 18:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 19:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 21:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 22:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 23:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/controllers/document.controller.ts`

- **Caminho completo:** `backend/src/controllers/document.controller.ts`
- **Total de linhas:** 49
- **Finalidade:** Recebe requisições HTTP do Express, valida payloads via Zod, aciona a camada de serviços e devolve respostas JSON padronizadas.
- **Dependências:** `express`, `../config/constants`, `../services/document.service`, `../utils/errors`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** US08 e RN05 (armazenamento privado local com download autenticado para dono/admin).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 6 | `list` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 16 | `upload` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 34 | `download` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |

### Código numerado

```ts
   1 | import { Request, Response, NextFunction } from 'express';
   2 | import { TIPOS_DOCUMENTO } from '../config/constants';
   3 | import * as documentService from '../services/document.service';
   4 | import { Errors } from '../utils/errors';
   5 | 
   6 | export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
   7 |   try {
   8 |     const instrutorId = req.query.instrutor_id ? Number(req.query.instrutor_id) : undefined;
   9 |     const documentos = await documentService.listDocuments(req.user!, instrutorId);
  10 |     res.status(200).json({ documentos });
  11 |   } catch (err) {
  12 |     next(err);
  13 |   }
  14 | }
  15 | 
  16 | export async function upload(req: Request, res: Response, next: NextFunction): Promise<void> {
  17 |   try {
  18 |     const tipo = String(req.body?.tipo || 'CREDENCIAL_INSTRUTOR');
  19 |     if (!(TIPOS_DOCUMENTO as readonly string[]).includes(tipo)) {
  20 |       throw Errors.badRequest('Tipo de documento inválido.');
  21 |     }
  22 |     const documento = await documentService.uploadInstructorDocument(
  23 |       req.user!,
  24 |       tipo,
  25 |       req.file,
  26 |       req.ip
  27 |     );
  28 |     res.status(201).json({ documento });
  29 |   } catch (err) {
  30 |     next(err);
  31 |   }
  32 | }
  33 | 
  34 | export async function download(req: Request, res: Response, next: NextFunction): Promise<void> {
  35 |   try {
  36 |     const id = Number(req.params.id);
  37 |     if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de documento inválido.');
  38 |     const doc = await documentService.getDownloadableDocument(req.user!, id);
  39 |     res.setHeader('Content-Type', doc.mimeType);
  40 |     res.setHeader(
  41 |       'Content-Disposition',
  42 |       `inline; filename="${doc.nomeOriginal.replace(/"/g, '')}"`
  43 |     );
  44 |     res.sendFile(doc.filePath);
  45 |   } catch (err) {
  46 |     next(err);
  47 |   }
  48 | }
  49 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/constants` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../services/document.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 7:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const instrutorId = req.query.instrutor_id ? Number(req.query.instrutor_id) : un`).
- **Linha 9:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 10:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 11:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 13:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 14:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 15:** Linha em branco para separação visual entre blocos.
- **Linha 16:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 17:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const tipo = String(req.body?.tipo || 'CREDENCIAL_INSTRUTOR');`).
- **Linha 19:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 20:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 21:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 22:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.user!,`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo,`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.file,`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.ip`).
- **Linha 27:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 28:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 29:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 31:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 32:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 33:** Linha em branco para separação visual entre blocos.
- **Linha 34:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 35:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const id = Number(req.params.id);`).
- **Linha 37:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 38:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`res.setHeader('Content-Type', doc.mimeType);`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`res.setHeader(`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Content-Disposition',`).
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``inline; filename="${doc.nomeOriginal.replace(/"/g, '')}"``).
- **Linha 43:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`res.sendFile(doc.filePath);`).
- **Linha 45:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 47:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 48:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 49:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/controllers/instructor.controller.ts`

- **Caminho completo:** `backend/src/controllers/instructor.controller.ts`
- **Total de linhas:** 91
- **Finalidade:** Recebe requisições HTTP do Express, valida payloads via Zod, aciona a camada de serviços e devolve respostas JSON padronizadas.
- **Dependências:** `express`, `../validators/instructor.validator`, `../services/instructor.service`, `../utils/errors`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 6 | `search` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 82 | `updateMe` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |

### Código numerado

```ts
   1 | import { Request, Response, NextFunction } from 'express';
   2 | import { updateInstructorProfileSchema } from '../validators/instructor.validator';
   3 | import * as instructorService from '../services/instructor.service';
   4 | import { Errors } from '../utils/errors';
   5 | 
   6 | export async function search(req: Request, res: Response, next: NextFunction): Promise<void> {
   7 |   try {
   8 |     const q = typeof req.query.q === 'string' ? req.query.q.trim() : undefined;
   9 |     const municipio =
  10 |       typeof req.query.municipio === 'string' ? req.query.municipio.trim() : undefined;
  11 |     const uf = typeof req.query.uf === 'string' ? req.query.uf.trim() : undefined;
  12 |     const precoMax = req.query.precoMax ? Number(req.query.precoMax) : undefined;
  13 |     const notaMin = req.query.notaMin ? Number(req.query.notaMin) : undefined;
  14 |     const cambio =
  15 |       req.query.cambio === 'MANUAL' || req.query.cambio === 'AUTOMATICO'
  16 |         ? req.query.cambio
  17 |         : undefined;
  18 |     const diaSemana =
  19 |       req.query.diaSemana !== undefined && req.query.diaSemana !== ''
  20 |         ? Number(req.query.diaSemana)
  21 |         : undefined;
  22 |     const ordenar =
  23 |       req.query.ordenar === 'preco_asc' ||
  24 |       req.query.ordenar === 'preco_desc' ||
  25 |       req.query.ordenar === 'nota_desc'
  26 |         ? req.query.ordenar
  27 |         : 'nota_desc';
  28 |     const lat = req.query.lat ? Number(req.query.lat) : undefined;
  29 |     const lng = req.query.lng ? Number(req.query.lng) : undefined;
  30 | 
  31 |     const instrutores = await instructorService.searchInstructors({
  32 |       q,
  33 |       municipio,
  34 |       uf,
  35 |       precoMax,
  36 |       notaMin,
  37 |       cambio,
  38 |       diaSemana,
  39 |       ordenar,
  40 |       lat,
  41 |       lng,
  42 |     });
  43 | 
  44 |     res.status(200).json({ instrutores });
  45 |   } catch (err) {
  46 |     next(err);
  47 |   }
  48 | }
  49 | 
  50 | export async function getPublicById(
  51 |   req: Request,
  52 |   res: Response,
  53 |   next: NextFunction
  54 | ): Promise<void> {
  55 |   try {
  56 |     const id = Number(req.params.id);
  57 |     if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de instrutor inválido.');
  58 |     const instrutor = await instructorService.getInstructorPublicProfile(id);
  59 |     res.status(200).json({ instrutor });
  60 |   } catch (err) {
  61 |     next(err);
  62 |   }
  63 | }
  64 | 
  65 | export async function getAvailabilitySlots(
  66 |   req: Request,
  67 |   res: Response,
  68 |   next: NextFunction
  69 | ): Promise<void> {
  70 |   try {
  71 |     const id = Number(req.params.id);
  72 |     if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de instrutor inválido.');
  73 |     const data = typeof req.query.data === 'string' ? req.query.data : '';
  74 |     const duracao = req.query.duracao ? Number(req.query.duracao) : 60;
  75 |     const result = await instructorService.getInstructorSlotsForDate(id, data, duracao);
  76 |     res.status(200).json(result);
  77 |   } catch (err) {
  78 |     next(err);
  79 |   }
  80 | }
  81 | 
  82 | export async function updateMe(req: Request, res: Response, next: NextFunction): Promise<void> {
  83 |   try {
  84 |     const parsed = updateInstructorProfileSchema.parse(req.body);
  85 |     const instrutor = await instructorService.updateMyInstructorProfile(req.user!, parsed, req.ip);
  86 |     res.status(200).json({ instrutor });
  87 |   } catch (err) {
  88 |     next(err);
  89 |   }
  90 | }
  91 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../validators/instructor.validator` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../services/instructor.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 7:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const q = typeof req.query.q === 'string' ? req.query.q.trim() : undefined;`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const municipio =`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`typeof req.query.municipio === 'string' ? req.query.municipio.trim() : undefined`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const uf = typeof req.query.uf === 'string' ? req.query.uf.trim() : undefined;`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const precoMax = req.query.precoMax ? Number(req.query.precoMax) : undefined;`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const notaMin = req.query.notaMin ? Number(req.query.notaMin) : undefined;`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const cambio =`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.query.cambio === 'MANUAL' || req.query.cambio === 'AUTOMATICO'`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? req.query.cambio`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: undefined;`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const diaSemana =`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.query.diaSemana !== undefined && req.query.diaSemana !== ''`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? Number(req.query.diaSemana)`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: undefined;`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const ordenar =`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.query.ordenar === 'preco_asc' ||`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.query.ordenar === 'preco_desc' ||`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.query.ordenar === 'nota_desc'`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? req.query.ordenar`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: 'nota_desc';`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const lat = req.query.lat ? Number(req.query.lat) : undefined;`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const lng = req.query.lng ? Number(req.query.lng) : undefined;`).
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`q,`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio,`).
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf,`).
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`precoMax,`).
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`notaMin,`).
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cambio,`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`diaSemana,`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ordenar,`).
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`lat,`).
- **Linha 41:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`lng,`).
- **Linha 42:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 43:** Linha em branco para separação visual entre blocos.
- **Linha 44:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 45:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 46:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 47:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 48:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 49:** Linha em branco para separação visual entre blocos.
- **Linha 50:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req: Request,`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`res: Response,`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next: NextFunction`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 55:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const id = Number(req.params.id);`).
- **Linha 57:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 58:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 59:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 60:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 62:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 63:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 64:** Linha em branco para separação visual entre blocos.
- **Linha 65:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req: Request,`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`res: Response,`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next: NextFunction`).
- **Linha 69:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 70:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 71:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const id = Number(req.params.id);`).
- **Linha 72:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const data = typeof req.query.data === 'string' ? req.query.data : '';`).
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const duracao = req.query.duracao ? Number(req.query.duracao) : 60;`).
- **Linha 75:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 76:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 77:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 79:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 80:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 81:** Linha em branco para separação visual entre blocos.
- **Linha 82:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 83:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 84:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 85:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 86:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 87:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 89:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 90:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 91:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/controllers/lesson.controller.ts`

- **Caminho completo:** `backend/src/controllers/lesson.controller.ts`
- **Total de linhas:** 43
- **Finalidade:** Recebe requisições HTTP do Express, valida payloads via Zod, aciona a camada de serviços e devolve respostas JSON padronizadas.
- **Dependências:** `express`, `../validators/booking.validator`, `../services/lesson.service`, `../utils/errors`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** RN05 (somente instrutor titular conclui aula) e RN07 (relatório interno não substitui registro oficial de trânsito).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 6 | `start` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 23 | `complete` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 35 | `list` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |

### Código numerado

```ts
   1 | import { Request, Response, NextFunction } from 'express';
   2 | import { completeLessonSchema, startLessonSchema } from '../validators/booking.validator';
   3 | import * as lessonService from '../services/lesson.service';
   4 | import { Errors } from '../utils/errors';
   5 | 
   6 | export async function start(req: Request, res: Response, next: NextFunction): Promise<void> {
   7 |   try {
   8 |     const id = Number(req.params.id);
   9 |     if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de agendamento inválido.');
  10 |     const parsed = startLessonSchema.parse(req.body || {});
  11 |     const registro = await lessonService.startLesson(
  12 |       req.user!,
  13 |       id,
  14 |       parsed.hora_inicio_real,
  15 |       req.ip
  16 |     );
  17 |     res.status(200).json({ registro });
  18 |   } catch (err) {
  19 |     next(err);
  20 |   }
  21 | }
  22 | 
  23 | export async function complete(req: Request, res: Response, next: NextFunction): Promise<void> {
  24 |   try {
  25 |     const id = Number(req.params.id);
  26 |     if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de agendamento inválido.');
  27 |     const parsed = completeLessonSchema.parse(req.body);
  28 |     const registro = await lessonService.completeLesson(req.user!, id, parsed, req.ip);
  29 |     res.status(200).json({ registro });
  30 |   } catch (err) {
  31 |     next(err);
  32 |   }
  33 | }
  34 | 
  35 | export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  36 |   try {
  37 |     const registros = await lessonService.listMyLessonLogs(req.user!);
  38 |     res.status(200).json({ registros });
  39 |   } catch (err) {
  40 |     next(err);
  41 |   }
  42 | }
  43 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../validators/booking.validator` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../services/lesson.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 7:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const id = Number(req.params.id);`).
- **Linha 9:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 10:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 11:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.user!,`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`id,`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`parsed.hora_inicio_real,`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.ip`).
- **Linha 16:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 17:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 18:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 20:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 21:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 22:** Linha em branco para separação visual entre blocos.
- **Linha 23:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 24:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const id = Number(req.params.id);`).
- **Linha 26:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 27:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 28:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 29:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 30:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 32:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 33:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 34:** Linha em branco para separação visual entre blocos.
- **Linha 35:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 36:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 37:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 38:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 39:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 41:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 42:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 43:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/controllers/message.controller.ts`

- **Caminho completo:** `backend/src/controllers/message.controller.ts`
- **Total de linhas:** 36
- **Finalidade:** Recebe requisições HTTP do Express, valida payloads via Zod, aciona a camada de serviços e devolve respostas JSON padronizadas.
- **Dependências:** `express`, `../validators/message.validator`, `../services/message.service`, `../utils/errors`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** US15 e RN05 (chat restrito aos participantes de agendamentos confirmados/concluídos).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 6 | `list` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 19 | `create` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |

### Código numerado

```ts
   1 | import { Request, Response, NextFunction } from 'express';
   2 | import { createMessageSchema } from '../validators/message.validator';
   3 | import * as messageService from '../services/message.service';
   4 | import { Errors } from '../utils/errors';
   5 | 
   6 | export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
   7 |   try {
   8 |     const agendamentoId = Number(req.params.id);
   9 |     if (!Number.isInteger(agendamentoId) || agendamentoId <= 0) {
  10 |       throw Errors.badRequest('ID de agendamento inválido.');
  11 |     }
  12 |     const data = await messageService.listBookingMessages(req.user!, agendamentoId);
  13 |     res.status(200).json(data);
  14 |   } catch (err) {
  15 |     next(err);
  16 |   }
  17 | }
  18 | 
  19 | export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  20 |   try {
  21 |     const agendamentoId = Number(req.params.id);
  22 |     if (!Number.isInteger(agendamentoId) || agendamentoId <= 0) {
  23 |       throw Errors.badRequest('ID de agendamento inválido.');
  24 |     }
  25 |     const parsed = createMessageSchema.parse(req.body);
  26 |     const mensagem = await messageService.sendBookingMessage(
  27 |       req.user!,
  28 |       agendamentoId,
  29 |       parsed.conteudo
  30 |     );
  31 |     res.status(201).json({ mensagem });
  32 |   } catch (err) {
  33 |     next(err);
  34 |   }
  35 | }
  36 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../validators/message.validator` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../services/message.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 7:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const agendamentoId = Number(req.params.id);`).
- **Linha 9:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 10:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 11:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 12:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 13:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 14:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 16:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 17:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 18:** Linha em branco para separação visual entre blocos.
- **Linha 19:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 20:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const agendamentoId = Number(req.params.id);`).
- **Linha 22:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 23:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 24:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 25:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 26:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.user!,`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId,`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`parsed.conteudo`).
- **Linha 30:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 31:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 32:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 34:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 35:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 36:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/controllers/payment.controller.ts`

- **Caminho completo:** `backend/src/controllers/payment.controller.ts`
- **Total de linhas:** 61
- **Finalidade:** Recebe requisições HTTP do Express, valida payloads via Zod, aciona a camada de serviços e devolve respostas JSON padronizadas.
- **Dependências:** `express`, `../validators/payment.validator`, `../services/payment.service`, `../utils/errors`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** RN04 (pagamento demonstrativo via MockPaymentProvider com idempotência e cálculo no servidor).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 32 | `list` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 42 | `simulate` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |

### Código numerado

```ts
   1 | import { Request, Response, NextFunction } from 'express';
   2 | import {
   3 |   createPaymentSchema,
   4 |   simulatePaymentEventSchema,
   5 | } from '../validators/payment.validator';
   6 | import * as paymentService from '../services/payment.service';
   7 | import { Errors } from '../utils/errors';
   8 | 
   9 | export async function createForBooking(
  10 |   req: Request,
  11 |   res: Response,
  12 |   next: NextFunction
  13 | ): Promise<void> {
  14 |   try {
  15 |     const agendamentoId = Number(req.params.id);
  16 |     if (!Number.isInteger(agendamentoId) || agendamentoId <= 0) {
  17 |       throw Errors.badRequest('ID de agendamento inválido.');
  18 |     }
  19 |     const parsed = createPaymentSchema.parse(req.body);
  20 |     const pagamento = await paymentService.createPaymentForBooking(
  21 |       req.user!,
  22 |       agendamentoId,
  23 |       parsed.meio_pagamento,
  24 |       req.ip
  25 |     );
  26 |     res.status(201).json({ pagamento });
  27 |   } catch (err) {
  28 |     next(err);
  29 |   }
  30 | }
  31 | 
  32 | export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  33 |   try {
  34 |     const status = typeof req.query.status === 'string' && req.query.status ? req.query.status : undefined;
  35 |     const data = await paymentService.listMyPayments(req.user!, status);
  36 |     res.status(200).json(data);
  37 |   } catch (err) {
  38 |     next(err);
  39 |   }
  40 | }
  41 | 
  42 | export async function simulate(req: Request, res: Response, next: NextFunction): Promise<void> {
  43 |   try {
  44 |     const paymentId = Number(req.params.id);
  45 |     if (!Number.isInteger(paymentId) || paymentId <= 0) {
  46 |       throw Errors.badRequest('ID de pagamento inválido.');
  47 |     }
  48 |     const parsed = simulatePaymentEventSchema.parse(req.body);
  49 |     const result = await paymentService.simulatePaymentEvent(
  50 |       req.user!,
  51 |       paymentId,
  52 |       parsed.evento,
  53 |       parsed.evento_idempotencia,
  54 |       req.ip
  55 |     );
  56 |     res.status(200).json(result);
  57 |   } catch (err) {
  58 |     next(err);
  59 |   }
  60 | }
  61 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `módulo local` para uso neste arquivo.
- **Linha 3:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`createPaymentSchema,`).
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`simulatePaymentEventSchema,`).
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} from '../validators/payment.validator';`).
- **Linha 6:** Importa módulos, tipos ou utilitários de `../services/payment.service` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 8:** Linha em branco para separação visual entre blocos.
- **Linha 9:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req: Request,`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`res: Response,`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next: NextFunction`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 14:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const agendamentoId = Number(req.params.id);`).
- **Linha 16:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 17:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 18:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 19:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 20:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.user!,`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId,`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`parsed.meio_pagamento,`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.ip`).
- **Linha 25:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 26:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 27:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 29:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 30:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 31:** Linha em branco para separação visual entre blocos.
- **Linha 32:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 33:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 34:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const status = typeof req.query.status === 'string' && req.query.status ? req.qu`).
- **Linha 35:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 36:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 37:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 39:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 40:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 41:** Linha em branco para separação visual entre blocos.
- **Linha 42:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 43:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const paymentId = Number(req.params.id);`).
- **Linha 45:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 46:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 47:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 48:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 49:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.user!,`).
- **Linha 51:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`paymentId,`).
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`parsed.evento,`).
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`parsed.evento_idempotencia,`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.ip`).
- **Linha 55:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 56:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 57:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 59:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 60:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 61:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/controllers/review.controller.ts`

- **Caminho completo:** `backend/src/controllers/review.controller.ts`
- **Total de linhas:** 52
- **Finalidade:** Recebe requisições HTTP do Express, valida payloads via Zod, aciona a camada de serviços e devolve respostas JSON padronizadas.
- **Dependências:** `express`, `../validators/review.validator`, `../services/review.service`, `../utils/errors`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** RN06 (avaliação apenas após aula concluída, 1 por agendamento, recálculo de média).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 44 | `listMine` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |

### Código numerado

```ts
   1 | import { Request, Response, NextFunction } from 'express';
   2 | import { createReviewSchema } from '../validators/review.validator';
   3 | import * as reviewService from '../services/review.service';
   4 | import { Errors } from '../utils/errors';
   5 | 
   6 | export async function createForBooking(
   7 |   req: Request,
   8 |   res: Response,
   9 |   next: NextFunction
  10 | ): Promise<void> {
  11 |   try {
  12 |     const agendamentoId = Number(req.params.id);
  13 |     if (!Number.isInteger(agendamentoId) || agendamentoId <= 0) {
  14 |       throw Errors.badRequest('ID de agendamento inválido.');
  15 |     }
  16 |     const parsed = createReviewSchema.parse(req.body);
  17 |     const avaliacao = await reviewService.createReviewForBooking(
  18 |       req.user!,
  19 |       agendamentoId,
  20 |       parsed,
  21 |       req.ip
  22 |     );
  23 |     res.status(201).json({ avaliacao });
  24 |   } catch (err) {
  25 |     next(err);
  26 |   }
  27 | }
  28 | 
  29 | export async function listByInstructor(
  30 |   req: Request,
  31 |   res: Response,
  32 |   next: NextFunction
  33 | ): Promise<void> {
  34 |   try {
  35 |     const id = Number(req.params.id);
  36 |     if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de instrutor inválido.');
  37 |     const avaliacoes = await reviewService.listInstructorReviews(id);
  38 |     res.status(200).json({ avaliacoes });
  39 |   } catch (err) {
  40 |     next(err);
  41 |   }
  42 | }
  43 | 
  44 | export async function listMine(req: Request, res: Response, next: NextFunction): Promise<void> {
  45 |   try {
  46 |     const avaliacoes = await reviewService.listMyCandidateReviews(req.user!);
  47 |     res.status(200).json({ avaliacoes });
  48 |   } catch (err) {
  49 |     next(err);
  50 |   }
  51 | }
  52 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../validators/review.validator` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../services/review.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req: Request,`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`res: Response,`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next: NextFunction`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 11:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const agendamentoId = Number(req.params.id);`).
- **Linha 13:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 14:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 15:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 16:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 17:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.user!,`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamentoId,`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`parsed,`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req.ip`).
- **Linha 22:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 23:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 24:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 26:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 27:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 28:** Linha em branco para separação visual entre blocos.
- **Linha 29:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`req: Request,`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`res: Response,`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next: NextFunction`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`): Promise<void> {`).
- **Linha 34:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 35:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const id = Number(req.params.id);`).
- **Linha 36:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 37:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 38:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 39:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 41:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 42:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 43:** Linha em branco para separação visual entre blocos.
- **Linha 44:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 45:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 46:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 47:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 48:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 49:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 50:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 51:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 52:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/controllers/user.controller.ts`

- **Caminho completo:** `backend/src/controllers/user.controller.ts`
- **Total de linhas:** 23
- **Finalidade:** Recebe requisições HTTP do Express, valida payloads via Zod, aciona a camada de serviços e devolve respostas JSON padronizadas.
- **Dependências:** `express`, `../validators/user.validator`, `../services/user.service`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 5 | `getMe` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 14 | `updateMe` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |

### Código numerado

```ts
   1 | import { Request, Response, NextFunction } from 'express';
   2 | import { updateMyProfileSchema } from '../validators/user.validator';
   3 | import * as userService from '../services/user.service';
   4 | 
   5 | export async function getMe(req: Request, res: Response, next: NextFunction): Promise<void> {
   6 |   try {
   7 |     const profile = await userService.getMyProfile(req.user!.id);
   8 |     res.status(200).json({ user: profile });
   9 |   } catch (err) {
  10 |     next(err);
  11 |   }
  12 | }
  13 | 
  14 | export async function updateMe(req: Request, res: Response, next: NextFunction): Promise<void> {
  15 |   try {
  16 |     const parsed = updateMyProfileSchema.parse(req.body);
  17 |     const user = await userService.updateMyProfile(req.user!, parsed);
  18 |     res.status(200).json({ user });
  19 |   } catch (err) {
  20 |     next(err);
  21 |   }
  22 | }
  23 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../validators/user.validator` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../services/user.service` para uso neste arquivo.
- **Linha 4:** Linha em branco para separação visual entre blocos.
- **Linha 5:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 6:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 7:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 8:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 9:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 11:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 12:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 13:** Linha em branco para separação visual entre blocos.
- **Linha 14:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 15:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 16:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 17:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 18:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 19:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 21:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 22:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 23:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/controllers/vehicle.controller.ts`

- **Caminho completo:** `backend/src/controllers/vehicle.controller.ts`
- **Total de linhas:** 47
- **Finalidade:** Recebe requisições HTTP do Express, valida payloads via Zod, aciona a camada de serviços e devolve respostas JSON padronizadas.
- **Dependências:** `express`, `../validators/instructor.validator`, `../services/vehicle.service`, `../utils/errors`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 6 | `list` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 15 | `create` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 25 | `update` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |
| 37 | `remove` | Sim (`async`) | `req: Request, res: Response, next: NextFunction` | `Promise<void>` |

### Código numerado

```ts
   1 | import { Request, Response, NextFunction } from 'express';
   2 | import { createVehicleSchema, updateVehicleSchema } from '../validators/instructor.validator';
   3 | import * as vehicleService from '../services/vehicle.service';
   4 | import { Errors } from '../utils/errors';
   5 | 
   6 | export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
   7 |   try {
   8 |     const veiculos = await vehicleService.listMyVehicles(req.user!);
   9 |     res.status(200).json({ veiculos });
  10 |   } catch (err) {
  11 |     next(err);
  12 |   }
  13 | }
  14 | 
  15 | export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  16 |   try {
  17 |     const parsed = createVehicleSchema.parse(req.body);
  18 |     const veiculo = await vehicleService.createMyVehicle(req.user!, parsed);
  19 |     res.status(201).json({ veiculo });
  20 |   } catch (err) {
  21 |     next(err);
  22 |   }
  23 | }
  24 | 
  25 | export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  26 |   try {
  27 |     const id = Number(req.params.id);
  28 |     if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de veículo inválido.');
  29 |     const parsed = updateVehicleSchema.parse(req.body);
  30 |     const veiculo = await vehicleService.updateMyVehicle(req.user!, id, parsed);
  31 |     res.status(200).json({ veiculo });
  32 |   } catch (err) {
  33 |     next(err);
  34 |   }
  35 | }
  36 | 
  37 | export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  38 |   try {
  39 |     const id = Number(req.params.id);
  40 |     if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de veículo inválido.');
  41 |     await vehicleService.deleteMyVehicle(req.user!, id);
  42 |     res.status(200).json({ message: 'Veículo removido com sucesso.' });
  43 |   } catch (err) {
  44 |     next(err);
  45 |   }
  46 | }
  47 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../validators/instructor.validator` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../services/vehicle.service` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../utils/errors` para uso neste arquivo.
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 7:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 8:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 9:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 10:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 12:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 13:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 16:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 17:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 18:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 19:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 20:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 22:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 23:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 24:** Linha em branco para separação visual entre blocos.
- **Linha 25:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 26:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const id = Number(req.params.id);`).
- **Linha 28:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 29:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 30:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 31:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 32:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 34:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 35:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 36:** Linha em branco para separação visual entre blocos.
- **Linha 37:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 38:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const id = Number(req.params.id);`).
- **Linha 40:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 41:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 42:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 43:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`next(err);`).
- **Linha 45:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 46:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 47:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/routes/admin.routes.ts`

- **Caminho completo:** `backend/src/routes/admin.routes.ts`
- **Total de linhas:** 20
- **Finalidade:** Mapeia URLs REST sob `/api`, aplicando middlewares de autenticação (`requireAuth`), controle de perfil (`requireRoles`) e upload.
- **Dependências:** `express`, `../controllers/admin.controller`, `../middlewares/auth.middleware`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** RN01 (aprovação administrativa), RN05/US17 (acesso exclusivo ADMIN) e trilha de auditoria imutável.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { Router } from 'express';
   2 | import * as adminCtrl from '../controllers/admin.controller';
   3 | import { requireAuth, requireRoles } from '../middlewares/auth.middleware';
   4 | 
   5 | const router = Router();
   6 | 
   7 | router.use(requireAuth, requireRoles('ADMIN'));
   8 | 
   9 | router.get('/dashboard', adminCtrl.dashboard);
  10 | router.get('/instrutores', adminCtrl.listInstructors);
  11 | router.patch('/instrutores/:id/validacao', adminCtrl.validateInstructor);
  12 | router.get('/usuarios', adminCtrl.listUsers);
  13 | router.get('/agendamentos', adminCtrl.listBookings);
  14 | router.get('/pagamentos', adminCtrl.listPayments);
  15 | router.get('/denuncias', adminCtrl.listComplaints);
  16 | router.patch('/denuncias/:id', adminCtrl.decideComplaint);
  17 | router.get('/auditoria', adminCtrl.listAudit);
  18 | 
  19 | export default router;
  20 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../controllers/admin.controller` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../middlewares/auth.middleware` para uso neste arquivo.
- **Linha 4:** Linha em branco para separação visual entre blocos.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const router = Router();`).
- **Linha 6:** Linha em branco para separação visual entre blocos.
- **Linha 7:** Registra rota ou middleware Express no roteador do módulo (`router.use(requireAuth, requireRoles('ADMIN'));`).
- **Linha 8:** Linha em branco para separação visual entre blocos.
- **Linha 9:** Registra rota ou middleware Express no roteador do módulo (`router.get('/dashboard', adminCtrl.dashboard);`).
- **Linha 10:** Registra rota ou middleware Express no roteador do módulo (`router.get('/instrutores', adminCtrl.listInstructors);`).
- **Linha 11:** Registra rota ou middleware Express no roteador do módulo (`router.patch('/instrutores/:id/validacao', adminCtrl.validateInstructor);`).
- **Linha 12:** Registra rota ou middleware Express no roteador do módulo (`router.get('/usuarios', adminCtrl.listUsers);`).
- **Linha 13:** Registra rota ou middleware Express no roteador do módulo (`router.get('/agendamentos', adminCtrl.listBookings);`).
- **Linha 14:** Registra rota ou middleware Express no roteador do módulo (`router.get('/pagamentos', adminCtrl.listPayments);`).
- **Linha 15:** Registra rota ou middleware Express no roteador do módulo (`router.get('/denuncias', adminCtrl.listComplaints);`).
- **Linha 16:** Registra rota ou middleware Express no roteador do módulo (`router.patch('/denuncias/:id', adminCtrl.decideComplaint);`).
- **Linha 17:** Registra rota ou middleware Express no roteador do módulo (`router.get('/auditoria', adminCtrl.listAudit);`).
- **Linha 18:** Linha em branco para separação visual entre blocos.
- **Linha 19:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 20:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/routes/auth.routes.ts`

- **Caminho completo:** `backend/src/routes/auth.routes.ts`
- **Total de linhas:** 13
- **Finalidade:** Mapeia URLs REST sob `/api`, aplicando middlewares de autenticação (`requireAuth`), controle de perfil (`requireRoles`) e upload.
- **Dependências:** `express`, `../controllers/auth.controller`, `../middlewares/auth.middleware`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** US01, US17, RN05 (bcryptjs, JWT HttpOnly, CSRF Double-Submit, cadastro público restrito a candidato/instrutor).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { Router } from 'express';
   2 | import * as authCtrl from '../controllers/auth.controller';
   3 | import { requireAuth } from '../middlewares/auth.middleware';
   4 | 
   5 | const router = Router();
   6 | 
   7 | router.post('/register', authCtrl.register);
   8 | router.post('/login', authCtrl.login);
   9 | router.post('/logout', authCtrl.logout);
  10 | router.get('/me', requireAuth, authCtrl.me);
  11 | 
  12 | export default router;
  13 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../controllers/auth.controller` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../middlewares/auth.middleware` para uso neste arquivo.
- **Linha 4:** Linha em branco para separação visual entre blocos.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const router = Router();`).
- **Linha 6:** Linha em branco para separação visual entre blocos.
- **Linha 7:** Registra rota ou middleware Express no roteador do módulo (`router.post('/register', authCtrl.register);`).
- **Linha 8:** Registra rota ou middleware Express no roteador do módulo (`router.post('/login', authCtrl.login);`).
- **Linha 9:** Registra rota ou middleware Express no roteador do módulo (`router.post('/logout', authCtrl.logout);`).
- **Linha 10:** Registra rota ou middleware Express no roteador do módulo (`router.get('/me', requireAuth, authCtrl.me);`).
- **Linha 11:** Linha em branco para separação visual entre blocos.
- **Linha 12:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 13:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/routes/availability.routes.ts`

- **Caminho completo:** `backend/src/routes/availability.routes.ts`
- **Total de linhas:** 14
- **Finalidade:** Mapeia URLs REST sob `/api`, aplicando middlewares de autenticação (`requireAuth`), controle de perfil (`requireRoles`) e upload.
- **Dependências:** `express`, `../controllers/availability.controller`, `../middlewares/auth.middleware`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { Router } from 'express';
   2 | import * as availabilityCtrl from '../controllers/availability.controller';
   3 | import { requireAuth, requireRoles } from '../middlewares/auth.middleware';
   4 | 
   5 | const router = Router();
   6 | 
   7 | router.use(requireAuth, requireRoles('INSTRUTOR'));
   8 | router.get('/', availabilityCtrl.list);
   9 | router.post('/', availabilityCtrl.create);
  10 | router.patch('/:id', availabilityCtrl.update);
  11 | router.delete('/:id', availabilityCtrl.remove);
  12 | 
  13 | export default router;
  14 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../controllers/availability.controller` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../middlewares/auth.middleware` para uso neste arquivo.
- **Linha 4:** Linha em branco para separação visual entre blocos.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const router = Router();`).
- **Linha 6:** Linha em branco para separação visual entre blocos.
- **Linha 7:** Registra rota ou middleware Express no roteador do módulo (`router.use(requireAuth, requireRoles('INSTRUTOR'));`).
- **Linha 8:** Registra rota ou middleware Express no roteador do módulo (`router.get('/', availabilityCtrl.list);`).
- **Linha 9:** Registra rota ou middleware Express no roteador do módulo (`router.post('/', availabilityCtrl.create);`).
- **Linha 10:** Registra rota ou middleware Express no roteador do módulo (`router.patch('/:id', availabilityCtrl.update);`).
- **Linha 11:** Registra rota ou middleware Express no roteador do módulo (`router.delete('/:id', availabilityCtrl.remove);`).
- **Linha 12:** Linha em branco para separação visual entre blocos.
- **Linha 13:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 14:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/routes/booking.routes.ts`

- **Caminho completo:** `backend/src/routes/booking.routes.ts`
- **Total de linhas:** 39
- **Finalidade:** Mapeia URLs REST sob `/api`, aplicando middlewares de autenticação (`requireAuth`), controle de perfil (`requireRoles`) e upload.
- **Dependências:** `express`, `../controllers/booking.controller`, `../controllers/lesson.controller`, `../controllers/payment.controller`, `../controllers/review.controller`, `../controllers/message.controller`, `../middlewares/auth.middleware`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** RN01 (instrutor aprovado/válido), RN02 (bloqueio de sobreposição com `FOR UPDATE`), RN03 (máquina de estados explícita), RN05 (propriedade).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { Router } from 'express';
   2 | import * as bookingCtrl from '../controllers/booking.controller';
   3 | import * as lessonCtrl from '../controllers/lesson.controller';
   4 | import * as paymentCtrl from '../controllers/payment.controller';
   5 | import * as reviewCtrl from '../controllers/review.controller';
   6 | import * as messageCtrl from '../controllers/message.controller';
   7 | import { requireAuth, requireRoles } from '../middlewares/auth.middleware';
   8 | 
   9 | const router = Router();
  10 | 
  11 | router.use(requireAuth);
  12 | 
  13 | router.get('/', bookingCtrl.list);
  14 | router.post('/', requireRoles('CANDIDATO'), bookingCtrl.create);
  15 | router.get('/:id', bookingCtrl.getById);
  16 | router.patch('/:id/status', bookingCtrl.updateStatus);
  17 | router.post('/:id/reagendar', requireRoles('CANDIDATO', 'INSTRUTOR'), bookingCtrl.proposeReschedule);
  18 | router.post(
  19 |   '/:id/responder-reagendamento',
  20 |   requireRoles('CANDIDATO', 'INSTRUTOR'),
  21 |   bookingCtrl.respondReschedule
  22 | );
  23 | 
  24 | // Registro de aula (US12)
  25 | router.post('/:id/iniciar', requireRoles('INSTRUTOR'), lessonCtrl.start);
  26 | router.post('/:id/concluir', requireRoles('INSTRUTOR'), lessonCtrl.complete);
  27 | 
  28 | // Pagamento demonstrativo vinculado ao agendamento (US06)
  29 | router.post('/:id/pagamento', requireRoles('CANDIDATO', 'ADMIN'), paymentCtrl.createForBooking);
  30 | 
  31 | // Avaliação vinculada ao agendamento concluído (US07 / RN06)
  32 | router.post('/:id/avaliacao', requireRoles('CANDIDATO'), reviewCtrl.createForBooking);
  33 | 
  34 | // Mensagens vinculadas ao agendamento autorizado (US15)
  35 | router.get('/:id/mensagens', requireRoles('CANDIDATO', 'INSTRUTOR'), messageCtrl.list);
  36 | router.post('/:id/mensagens', requireRoles('CANDIDATO', 'INSTRUTOR'), messageCtrl.create);
  37 | 
  38 | export default router;
  39 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../controllers/booking.controller` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../controllers/lesson.controller` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../controllers/payment.controller` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../controllers/review.controller` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../controllers/message.controller` para uso neste arquivo.
- **Linha 7:** Importa módulos, tipos ou utilitários de `../middlewares/auth.middleware` para uso neste arquivo.
- **Linha 8:** Linha em branco para separação visual entre blocos.
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const router = Router();`).
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Registra rota ou middleware Express no roteador do módulo (`router.use(requireAuth);`).
- **Linha 12:** Linha em branco para separação visual entre blocos.
- **Linha 13:** Registra rota ou middleware Express no roteador do módulo (`router.get('/', bookingCtrl.list);`).
- **Linha 14:** Registra rota ou middleware Express no roteador do módulo (`router.post('/', requireRoles('CANDIDATO'), bookingCtrl.create);`).
- **Linha 15:** Registra rota ou middleware Express no roteador do módulo (`router.get('/:id', bookingCtrl.getById);`).
- **Linha 16:** Registra rota ou middleware Express no roteador do módulo (`router.patch('/:id/status', bookingCtrl.updateStatus);`).
- **Linha 17:** Registra rota ou middleware Express no roteador do módulo (`router.post('/:id/reagendar', requireRoles('CANDIDATO', 'INSTRUTOR'), bookingCtr`).
- **Linha 18:** Registra rota ou middleware Express no roteador do módulo (`router.post(`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'/:id/responder-reagendamento',`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`requireRoles('CANDIDATO', 'INSTRUTOR'),`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bookingCtrl.respondReschedule`).
- **Linha 22:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 23:** Linha em branco para separação visual entre blocos.
- **Linha 24:** Comentário explicativo de código / documentação interna.
- **Linha 25:** Registra rota ou middleware Express no roteador do módulo (`router.post('/:id/iniciar', requireRoles('INSTRUTOR'), lessonCtrl.start);`).
- **Linha 26:** Registra rota ou middleware Express no roteador do módulo (`router.post('/:id/concluir', requireRoles('INSTRUTOR'), lessonCtrl.complete);`).
- **Linha 27:** Linha em branco para separação visual entre blocos.
- **Linha 28:** Comentário explicativo de código / documentação interna.
- **Linha 29:** Registra rota ou middleware Express no roteador do módulo (`router.post('/:id/pagamento', requireRoles('CANDIDATO', 'ADMIN'), paymentCtrl.cr`).
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Comentário explicativo de código / documentação interna.
- **Linha 32:** Registra rota ou middleware Express no roteador do módulo (`router.post('/:id/avaliacao', requireRoles('CANDIDATO'), reviewCtrl.createForBoo`).
- **Linha 33:** Linha em branco para separação visual entre blocos.
- **Linha 34:** Comentário explicativo de código / documentação interna.
- **Linha 35:** Registra rota ou middleware Express no roteador do módulo (`router.get('/:id/mensagens', requireRoles('CANDIDATO', 'INSTRUTOR'), messageCtrl`).
- **Linha 36:** Registra rota ou middleware Express no roteador do módulo (`router.post('/:id/mensagens', requireRoles('CANDIDATO', 'INSTRUTOR'), messageCtr`).
- **Linha 37:** Linha em branco para separação visual entre blocos.
- **Linha 38:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 39:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/routes/complaint.routes.ts`

- **Caminho completo:** `backend/src/routes/complaint.routes.ts`
- **Total de linhas:** 12
- **Finalidade:** Mapeia URLs REST sob `/api`, aplicando middlewares de autenticação (`requireAuth`), controle de perfil (`requireRoles`) e upload.
- **Dependências:** `express`, `../controllers/complaint.controller`, `../middlewares/auth.middleware`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** US16 e RN05 (registro vinculado ao atendimento do usuário e análise auditada pelo administrador).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { Router } from 'express';
   2 | import * as complaintCtrl from '../controllers/complaint.controller';
   3 | import { requireAuth } from '../middlewares/auth.middleware';
   4 | 
   5 | const router = Router();
   6 | 
   7 | router.use(requireAuth);
   8 | router.get('/', complaintCtrl.list);
   9 | router.post('/', complaintCtrl.create);
  10 | 
  11 | export default router;
  12 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../controllers/complaint.controller` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../middlewares/auth.middleware` para uso neste arquivo.
- **Linha 4:** Linha em branco para separação visual entre blocos.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const router = Router();`).
- **Linha 6:** Linha em branco para separação visual entre blocos.
- **Linha 7:** Registra rota ou middleware Express no roteador do módulo (`router.use(requireAuth);`).
- **Linha 8:** Registra rota ou middleware Express no roteador do módulo (`router.get('/', complaintCtrl.list);`).
- **Linha 9:** Registra rota ou middleware Express no roteador do módulo (`router.post('/', complaintCtrl.create);`).
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 12:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/routes/document.routes.ts`

- **Caminho completo:** `backend/src/routes/document.routes.ts`
- **Total de linhas:** 14
- **Finalidade:** Mapeia URLs REST sob `/api`, aplicando middlewares de autenticação (`requireAuth`), controle de perfil (`requireRoles`) e upload.
- **Dependências:** `express`, `../controllers/document.controller`, `../middlewares/auth.middleware`, `../middlewares/upload.middleware`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** US08 e RN05 (armazenamento privado local com download autenticado para dono/admin).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { Router } from 'express';
   2 | import * as documentCtrl from '../controllers/document.controller';
   3 | import { requireAuth, requireRoles } from '../middlewares/auth.middleware';
   4 | import { uploadDocument } from '../middlewares/upload.middleware';
   5 | 
   6 | const router = Router();
   7 | 
   8 | router.use(requireAuth, requireRoles('INSTRUTOR', 'ADMIN'));
   9 | router.get('/', documentCtrl.list);
  10 | router.post('/', requireRoles('INSTRUTOR'), uploadDocument.single('arquivo'), documentCtrl.upload);
  11 | router.get('/:id/download', documentCtrl.download);
  12 | 
  13 | export default router;
  14 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../controllers/document.controller` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../middlewares/auth.middleware` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../middlewares/upload.middleware` para uso neste arquivo.
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const router = Router();`).
- **Linha 7:** Linha em branco para separação visual entre blocos.
- **Linha 8:** Registra rota ou middleware Express no roteador do módulo (`router.use(requireAuth, requireRoles('INSTRUTOR', 'ADMIN'));`).
- **Linha 9:** Registra rota ou middleware Express no roteador do módulo (`router.get('/', documentCtrl.list);`).
- **Linha 10:** Registra rota ou middleware Express no roteador do módulo (`router.post('/', requireRoles('INSTRUTOR'), uploadDocument.single('arquivo'), do`).
- **Linha 11:** Registra rota ou middleware Express no roteador do módulo (`router.get('/:id/download', documentCtrl.download);`).
- **Linha 12:** Linha em branco para separação visual entre blocos.
- **Linha 13:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 14:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/routes/index.ts`

- **Caminho completo:** `backend/src/routes/index.ts`
- **Total de linhas:** 48
- **Finalidade:** Mapeia URLs REST sob `/api`, aplicando middlewares de autenticação (`requireAuth`), controle de perfil (`requireRoles`) e upload.
- **Dependências:** `express`, `../config/database`, `../config/env`, `../middlewares/auth.middleware`, `../controllers/lesson.controller`, `../controllers/review.controller`, `./auth.routes`, `./user.routes`, `./instructor.routes`, `./vehicle.routes`, `./availability.routes`, `./booking.routes`, `./payment.routes`, `./document.routes`, `./complaint.routes`, `./admin.routes`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { Router } from 'express';
   2 | import { testDatabaseConnection } from '../config/database';
   3 | import { env } from '../config/env';
   4 | import { requireAuth, requireRoles } from '../middlewares/auth.middleware';
   5 | import * as lessonCtrl from '../controllers/lesson.controller';
   6 | import * as reviewCtrl from '../controllers/review.controller';
   7 | 
   8 | import authRoutes from './auth.routes';
   9 | import userRoutes from './user.routes';
  10 | import instructorRoutes from './instructor.routes';
  11 | import vehicleRoutes from './vehicle.routes';
  12 | import availabilityRoutes from './availability.routes';
  13 | import bookingRoutes from './booking.routes';
  14 | import paymentRoutes from './payment.routes';
  15 | import documentRoutes from './document.routes';
  16 | import complaintRoutes from './complaint.routes';
  17 | import adminRoutes from './admin.routes';
  18 | 
  19 | const router = Router();
  20 | 
  21 | router.get('/health', async (_req, res) => {
  22 |   const dbOk = await testDatabaseConnection();
  23 |   res.status(dbOk ? 200 : 503).json({
  24 |     status: dbOk ? 'ok' : 'degraded',
  25 |     service: 'autoconecta-api',
  26 |     database: dbOk ? 'connected' : 'disconnected',
  27 |     demoMode: env.DEMO_MODE,
  28 |     timezone: env.TZ,
  29 |     timestamp: new Date().toISOString(),
  30 |   });
  31 | });
  32 | 
  33 | router.use('/auth', authRoutes);
  34 | router.use('/usuarios', userRoutes);
  35 | router.use('/instrutores', instructorRoutes);
  36 | router.use('/veiculos', vehicleRoutes);
  37 | router.use('/disponibilidades', availabilityRoutes);
  38 | router.use('/agendamentos', bookingRoutes);
  39 | router.use('/pagamentos', paymentRoutes);
  40 | router.use('/documentos', documentRoutes);
  41 | router.use('/denuncias', complaintRoutes);
  42 | router.use('/admin', adminRoutes);
  43 | 
  44 | router.get('/registros-aula', requireAuth, lessonCtrl.list);
  45 | router.get('/avaliacoes/minhas', requireAuth, requireRoles('CANDIDATO'), reviewCtrl.listMine);
  46 | 
  47 | export default router;
  48 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../config/database` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../config/env` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../middlewares/auth.middleware` para uso neste arquivo.
- **Linha 5:** Importa módulos, tipos ou utilitários de `../controllers/lesson.controller` para uso neste arquivo.
- **Linha 6:** Importa módulos, tipos ou utilitários de `../controllers/review.controller` para uso neste arquivo.
- **Linha 7:** Linha em branco para separação visual entre blocos.
- **Linha 8:** Importa módulos, tipos ou utilitários de `./auth.routes` para uso neste arquivo.
- **Linha 9:** Importa módulos, tipos ou utilitários de `./user.routes` para uso neste arquivo.
- **Linha 10:** Importa módulos, tipos ou utilitários de `./instructor.routes` para uso neste arquivo.
- **Linha 11:** Importa módulos, tipos ou utilitários de `./vehicle.routes` para uso neste arquivo.
- **Linha 12:** Importa módulos, tipos ou utilitários de `./availability.routes` para uso neste arquivo.
- **Linha 13:** Importa módulos, tipos ou utilitários de `./booking.routes` para uso neste arquivo.
- **Linha 14:** Importa módulos, tipos ou utilitários de `./payment.routes` para uso neste arquivo.
- **Linha 15:** Importa módulos, tipos ou utilitários de `./document.routes` para uso neste arquivo.
- **Linha 16:** Importa módulos, tipos ou utilitários de `./complaint.routes` para uso neste arquivo.
- **Linha 17:** Importa módulos, tipos ou utilitários de `./admin.routes` para uso neste arquivo.
- **Linha 18:** Linha em branco para separação visual entre blocos.
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const router = Router();`).
- **Linha 20:** Linha em branco para separação visual entre blocos.
- **Linha 21:** Registra rota ou middleware Express no roteador do módulo (`router.get('/health', async (_req, res) => {`).
- **Linha 22:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 23:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status: dbOk ? 'ok' : 'degraded',`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`service: 'autoconecta-api',`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`database: dbOk ? 'connected' : 'disconnected',`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`demoMode: env.DEMO_MODE,`).
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`timezone: env.TZ,`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`timestamp: new Date().toISOString(),`).
- **Linha 30:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 31:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 32:** Linha em branco para separação visual entre blocos.
- **Linha 33:** Registra rota ou middleware Express no roteador do módulo (`router.use('/auth', authRoutes);`).
- **Linha 34:** Registra rota ou middleware Express no roteador do módulo (`router.use('/usuarios', userRoutes);`).
- **Linha 35:** Registra rota ou middleware Express no roteador do módulo (`router.use('/instrutores', instructorRoutes);`).
- **Linha 36:** Registra rota ou middleware Express no roteador do módulo (`router.use('/veiculos', vehicleRoutes);`).
- **Linha 37:** Registra rota ou middleware Express no roteador do módulo (`router.use('/disponibilidades', availabilityRoutes);`).
- **Linha 38:** Registra rota ou middleware Express no roteador do módulo (`router.use('/agendamentos', bookingRoutes);`).
- **Linha 39:** Registra rota ou middleware Express no roteador do módulo (`router.use('/pagamentos', paymentRoutes);`).
- **Linha 40:** Registra rota ou middleware Express no roteador do módulo (`router.use('/documentos', documentRoutes);`).
- **Linha 41:** Registra rota ou middleware Express no roteador do módulo (`router.use('/denuncias', complaintRoutes);`).
- **Linha 42:** Registra rota ou middleware Express no roteador do módulo (`router.use('/admin', adminRoutes);`).
- **Linha 43:** Linha em branco para separação visual entre blocos.
- **Linha 44:** Registra rota ou middleware Express no roteador do módulo (`router.get('/registros-aula', requireAuth, lessonCtrl.list);`).
- **Linha 45:** Registra rota ou middleware Express no roteador do módulo (`router.get('/avaliacoes/minhas', requireAuth, requireRoles('CANDIDATO'), reviewC`).
- **Linha 46:** Linha em branco para separação visual entre blocos.
- **Linha 47:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 48:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/routes/instructor.routes.ts`

- **Caminho completo:** `backend/src/routes/instructor.routes.ts`
- **Total de linhas:** 15
- **Finalidade:** Mapeia URLs REST sob `/api`, aplicando middlewares de autenticação (`requireAuth`), controle de perfil (`requireRoles`) e upload.
- **Dependências:** `express`, `../controllers/instructor.controller`, `../controllers/review.controller`, `../middlewares/auth.middleware`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { Router } from 'express';
   2 | import * as instructorCtrl from '../controllers/instructor.controller';
   3 | import * as reviewCtrl from '../controllers/review.controller';
   4 | import { requireAuth, requireRoles } from '../middlewares/auth.middleware';
   5 | 
   6 | const router = Router();
   7 | 
   8 | router.get('/', instructorCtrl.search);
   9 | router.patch('/me', requireAuth, requireRoles('INSTRUTOR'), instructorCtrl.updateMe);
  10 | router.get('/:id', instructorCtrl.getPublicById);
  11 | router.get('/:id/disponibilidade', instructorCtrl.getAvailabilitySlots);
  12 | router.get('/:id/avaliacoes', reviewCtrl.listByInstructor);
  13 | 
  14 | export default router;
  15 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../controllers/instructor.controller` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../controllers/review.controller` para uso neste arquivo.
- **Linha 4:** Importa módulos, tipos ou utilitários de `../middlewares/auth.middleware` para uso neste arquivo.
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const router = Router();`).
- **Linha 7:** Linha em branco para separação visual entre blocos.
- **Linha 8:** Registra rota ou middleware Express no roteador do módulo (`router.get('/', instructorCtrl.search);`).
- **Linha 9:** Registra rota ou middleware Express no roteador do módulo (`router.patch('/me', requireAuth, requireRoles('INSTRUTOR'), instructorCtrl.updat`).
- **Linha 10:** Registra rota ou middleware Express no roteador do módulo (`router.get('/:id', instructorCtrl.getPublicById);`).
- **Linha 11:** Registra rota ou middleware Express no roteador do módulo (`router.get('/:id/disponibilidade', instructorCtrl.getAvailabilitySlots);`).
- **Linha 12:** Registra rota ou middleware Express no roteador do módulo (`router.get('/:id/avaliacoes', reviewCtrl.listByInstructor);`).
- **Linha 13:** Linha em branco para separação visual entre blocos.
- **Linha 14:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 15:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/routes/payment.routes.ts`

- **Caminho completo:** `backend/src/routes/payment.routes.ts`
- **Total de linhas:** 12
- **Finalidade:** Mapeia URLs REST sob `/api`, aplicando middlewares de autenticação (`requireAuth`), controle de perfil (`requireRoles`) e upload.
- **Dependências:** `express`, `../controllers/payment.controller`, `../middlewares/auth.middleware`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** RN04 (pagamento demonstrativo via MockPaymentProvider com idempotência e cálculo no servidor).
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { Router } from 'express';
   2 | import * as paymentCtrl from '../controllers/payment.controller';
   3 | import { requireAuth } from '../middlewares/auth.middleware';
   4 | 
   5 | const router = Router();
   6 | 
   7 | router.use(requireAuth);
   8 | router.get('/', paymentCtrl.list);
   9 | router.post('/:id/simular', paymentCtrl.simulate);
  10 | 
  11 | export default router;
  12 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../controllers/payment.controller` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../middlewares/auth.middleware` para uso neste arquivo.
- **Linha 4:** Linha em branco para separação visual entre blocos.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const router = Router();`).
- **Linha 6:** Linha em branco para separação visual entre blocos.
- **Linha 7:** Registra rota ou middleware Express no roteador do módulo (`router.use(requireAuth);`).
- **Linha 8:** Registra rota ou middleware Express no roteador do módulo (`router.get('/', paymentCtrl.list);`).
- **Linha 9:** Registra rota ou middleware Express no roteador do módulo (`router.post('/:id/simular', paymentCtrl.simulate);`).
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 12:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/routes/user.routes.ts`

- **Caminho completo:** `backend/src/routes/user.routes.ts`
- **Total de linhas:** 11
- **Finalidade:** Mapeia URLs REST sob `/api`, aplicando middlewares de autenticação (`requireAuth`), controle de perfil (`requireRoles`) e upload.
- **Dependências:** `express`, `../controllers/user.controller`, `../middlewares/auth.middleware`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { Router } from 'express';
   2 | import * as userCtrl from '../controllers/user.controller';
   3 | import { requireAuth } from '../middlewares/auth.middleware';
   4 | 
   5 | const router = Router();
   6 | 
   7 | router.get('/me', requireAuth, userCtrl.getMe);
   8 | router.patch('/me', requireAuth, userCtrl.updateMe);
   9 | 
  10 | export default router;
  11 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../controllers/user.controller` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../middlewares/auth.middleware` para uso neste arquivo.
- **Linha 4:** Linha em branco para separação visual entre blocos.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const router = Router();`).
- **Linha 6:** Linha em branco para separação visual entre blocos.
- **Linha 7:** Registra rota ou middleware Express no roteador do módulo (`router.get('/me', requireAuth, userCtrl.getMe);`).
- **Linha 8:** Registra rota ou middleware Express no roteador do módulo (`router.patch('/me', requireAuth, userCtrl.updateMe);`).
- **Linha 9:** Linha em branco para separação visual entre blocos.
- **Linha 10:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 11:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/routes/vehicle.routes.ts`

- **Caminho completo:** `backend/src/routes/vehicle.routes.ts`
- **Total de linhas:** 14
- **Finalidade:** Mapeia URLs REST sob `/api`, aplicando middlewares de autenticação (`requireAuth`), controle de perfil (`requireRoles`) e upload.
- **Dependências:** `express`, `../controllers/vehicle.controller`, `../middlewares/auth.middleware`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Código numerado

```ts
   1 | import { Router } from 'express';
   2 | import * as vehicleCtrl from '../controllers/vehicle.controller';
   3 | import { requireAuth, requireRoles } from '../middlewares/auth.middleware';
   4 | 
   5 | const router = Router();
   6 | 
   7 | router.use(requireAuth, requireRoles('INSTRUTOR'));
   8 | router.get('/', vehicleCtrl.list);
   9 | router.post('/', vehicleCtrl.create);
  10 | router.patch('/:id', vehicleCtrl.update);
  11 | router.delete('/:id', vehicleCtrl.remove);
  12 | 
  13 | export default router;
  14 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `express` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `../controllers/vehicle.controller` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `../middlewares/auth.middleware` para uso neste arquivo.
- **Linha 4:** Linha em branco para separação visual entre blocos.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const router = Router();`).
- **Linha 6:** Linha em branco para separação visual entre blocos.
- **Linha 7:** Registra rota ou middleware Express no roteador do módulo (`router.use(requireAuth, requireRoles('INSTRUTOR'));`).
- **Linha 8:** Registra rota ou middleware Express no roteador do módulo (`router.get('/', vehicleCtrl.list);`).
- **Linha 9:** Registra rota ou middleware Express no roteador do módulo (`router.post('/', vehicleCtrl.create);`).
- **Linha 10:** Registra rota ou middleware Express no roteador do módulo (`router.patch('/:id', vehicleCtrl.update);`).
- **Linha 11:** Registra rota ou middleware Express no roteador do módulo (`router.delete('/:id', vehicleCtrl.remove);`).
- **Linha 12:** Linha em branco para separação visual entre blocos.
- **Linha 13:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 14:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/src/server.ts`

- **Caminho completo:** `backend/src/server.ts`
- **Total de linhas:** 29
- **Finalidade:** Configura a aplicação Express (CORS, Helmet, cookies, CSRF, rotas e erros) e inicializa o servidor HTTP após validar o MySQL.
- **Dependências:** `./config/env`, `./config/database`, `./app`
- **Relação com outros arquivos:** Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.
- **Regras de negócio relacionadas:** Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.
- **Exemplo prático de utilização:** Integrado ao fluxo de execução do módulo correspondente em tempo de execução.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 7 | `bootstrap` | Sim (`async`) | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```ts
   1 | import { env } from './config/env';
   2 | import { testDatabaseConnection } from './config/database';
   3 | import { createApp } from './app';
   4 | 
   5 | process.env.TZ = env.TZ;
   6 | 
   7 | async function bootstrap() {
   8 |   const dbConnected = await testDatabaseConnection();
   9 |   if (!dbConnected) {
  10 |     console.error(
  11 |       `[API] Falha ao conectar ao banco MySQL/MariaDB em ${env.DB_HOST}:${env.DB_PORT}/${env.DB_NAME}.`
  12 |     );
  13 |     console.error('[API] Inicie o MySQL no XAMPP antes de iniciar o servidor AutoConecta.');
  14 |     process.exit(1);
  15 |   }
  16 | 
  17 |   const app = createApp();
  18 |   app.listen(env.PORT, () => {
  19 |     console.log(`[API] AutoConecta rodando em http://localhost:${env.PORT}`);
  20 |     console.log(`[API] Health check: http://localhost:${env.PORT}/api/health`);
  21 |     console.log(`[API] Modo demonstrativo: ${env.DEMO_MODE ? 'ATIVO' : 'INATIVO'}`);
  22 |   });
  23 | }
  24 | 
  25 | bootstrap().catch((err) => {
  26 |   console.error('[API] Erro fatal na inicialização:', err);
  27 |   process.exit(1);
  28 | });
  29 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `./config/env` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `./config/database` para uso neste arquivo.
- **Linha 3:** Importa módulos, tipos ou utilitários de `./app` para uso neste arquivo.
- **Linha 4:** Linha em branco para separação visual entre blocos.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`process.env.TZ = env.TZ;`).
- **Linha 6:** Linha em branco para separação visual entre blocos.
- **Linha 7:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 8:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 9:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`console.error(`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``[API] Falha ao conectar ao banco MySQL/MariaDB em ${env.DB_HOST}:${env.DB_PORT}`).
- **Linha 12:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`console.error('[API] Inicie o MySQL no XAMPP antes de iniciar o servidor AutoCon`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`process.exit(1);`).
- **Linha 15:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 16:** Linha em branco para separação visual entre blocos.
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const app = createApp();`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`app.listen(env.PORT, () => {`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`console.log(`[API] AutoConecta rodando em http://localhost:${env.PORT}`);`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`console.log(`[API] Health check: http://localhost:${env.PORT}/api/health`);`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`console.log(`[API] Modo demonstrativo: ${env.DEMO_MODE ? 'ATIVO' : 'INATIVO'}`);`).
- **Linha 22:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 23:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 24:** Linha em branco para separação visual entre blocos.
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`bootstrap().catch((err) => {`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`console.error('[API] Erro fatal na inicialização:', err);`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`process.exit(1);`).
- **Linha 28:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 29:** Linha em branco para separação visual entre blocos.

---
