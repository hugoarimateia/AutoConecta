# Capítulo 9 — Scripts de Automação, Testes e Configurações

> Parte integrante do Relatório de Código Linha a Linha do projeto acadêmico **AutoConecta V1.0 (UEPB)**.
> Retornar ao índice principal: [RELATORIO_CODIGO_LINHA_A_LINHA.md](../RELATORIO_CODIGO_LINHA_A_LINHA.md)

Total de arquivos neste capítulo: **10**

---
## Arquivo: `.env.example`

- **Caminho completo:** `.env.example`
- **Total de linhas:** 23
- **Finalidade:** Arquivo de automação, inicialização Windows, testes de aceitação ou configuração de build/TypeScript/Vite.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Suporta a execução unificada (`npm run dev`, `iniciar.bat`, `npm test`) e a compilação dos pacotes.
- **Regras de negócio relacionadas:** Automação segura sem expor segredos no código-fonte.
- **Exemplo prático de utilização:** Executado via linha de comando na raiz do projeto AutoConecta.

### Código numerado

```js
   1 | # Banco de dados MySQL / MariaDB (XAMPP)
   2 | DB_HOST=127.0.0.1
   3 | DB_PORT=3306
   4 | DB_NAME=autoconecta
   5 | DB_USER=root
   6 | DB_PASSWORD=
   7 | 
   8 | # Servidor Back-end
   9 | PORT=3001
  10 | NODE_ENV=development
  11 | FRONTEND_URL=http://localhost:5173
  12 | 
  13 | # Segurança (gerar chave aleatória forte no .env local)
  14 | JWT_SECRET=
  15 | JWT_EXPIRES_IN=12h
  16 | COOKIE_NAME=autoconecta_session
  17 | CSRF_COOKIE_NAME=autoconecta_csrf
  18 | 
  19 | # Regras demonstrativas / acadêmicas
  20 | DEMO_MODE=true
  21 | PLATFORM_FEE_PERCENT=10
  22 | TZ=America/Fortaleza
  23 | 
```

### Explicação linha por linha

- **Linha 1:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`# Banco de dados MySQL / MariaDB (XAMPP)`).
- **Linha 2:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`DB_HOST=127.0.0.1`).
- **Linha 3:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`DB_PORT=3306`).
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`DB_NAME=autoconecta`).
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`DB_USER=root`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`DB_PASSWORD=`).
- **Linha 7:** Linha em branco para separação visual entre blocos.
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`# Servidor Back-end`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`PORT=3001`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`NODE_ENV=development`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`FRONTEND_URL=http://localhost:5173`).
- **Linha 12:** Linha em branco para separação visual entre blocos.
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`# Segurança (gerar chave aleatória forte no .env local)`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`JWT_SECRET=`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`JWT_EXPIRES_IN=12h`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`COOKIE_NAME=autoconecta_session`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`CSRF_COOKIE_NAME=autoconecta_csrf`).
- **Linha 18:** Linha em branco para separação visual entre blocos.
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`# Regras demonstrativas / acadêmicas`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`DEMO_MODE=true`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`PLATFORM_FEE_PERCENT=10`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`TZ=America/Fortaleza`).
- **Linha 23:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/package.json`

- **Caminho completo:** `backend/package.json`
- **Total de linhas:** 37
- **Finalidade:** Arquivo de automação, inicialização Windows, testes de aceitação ou configuração de build/TypeScript/Vite.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Suporta a execução unificada (`npm run dev`, `iniciar.bat`, `npm test`) e a compilação dos pacotes.
- **Regras de negócio relacionadas:** Automação segura sem expor segredos no código-fonte.
- **Exemplo prático de utilização:** Executado via linha de comando na raiz do projeto AutoConecta.

### Código numerado

```json
   1 | {
   2 |   "name": "autoconecta-backend",
   3 |   "version": "1.0.0",
   4 |   "private": true,
   5 |   "scripts": {
   6 |     "dev": "tsx watch src/server.ts",
   7 |     "start": "node dist/server.js",
   8 |     "build": "tsc",
   9 |     "typecheck": "tsc --noEmit",
  10 |     "db:init": "tsx src/database/init.ts",
  11 |     "db:seed": "tsx src/database/seed.ts"
  12 |   },
  13 |   "dependencies": {
  14 |     "bcryptjs": "^2.4.3",
  15 |     "cookie-parser": "^1.4.7",
  16 |     "cors": "^2.8.5",
  17 |     "dotenv": "^16.4.7",
  18 |     "express": "^4.21.2",
  19 |     "helmet": "^8.0.0",
  20 |     "jsonwebtoken": "^9.0.2",
  21 |     "multer": "^1.4.5-lts.1",
  22 |     "mysql2": "^3.12.0",
  23 |     "zod": "^3.24.2"
  24 |   },
  25 |   "devDependencies": {
  26 |     "@types/bcryptjs": "^2.4.6",
  27 |     "@types/cookie-parser": "^1.4.8",
  28 |     "@types/cors": "^2.8.17",
  29 |     "@types/express": "^4.17.21",
  30 |     "@types/jsonwebtoken": "^9.0.7",
  31 |     "@types/multer": "^1.4.12",
  32 |     "@types/node": "^22.13.4",
  33 |     "tsx": "^4.19.2",
  34 |     "typescript": "^5.7.3"
  35 |   }
  36 | }
  37 | 
```

### Explicação linha por linha

- **Linha 1:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 2:** Configura a chave `name` do manifesto/tsconfig do projeto.
- **Linha 3:** Configura a chave `version` do manifesto/tsconfig do projeto.
- **Linha 4:** Configura a chave `private` do manifesto/tsconfig do projeto.
- **Linha 5:** Configura a chave `scripts` do manifesto/tsconfig do projeto.
- **Linha 6:** Configura a chave `dev` do manifesto/tsconfig do projeto.
- **Linha 7:** Configura a chave `start` do manifesto/tsconfig do projeto.
- **Linha 8:** Configura a chave `build` do manifesto/tsconfig do projeto.
- **Linha 9:** Configura a chave `typecheck` do manifesto/tsconfig do projeto.
- **Linha 10:** Configura a chave `db:init` do manifesto/tsconfig do projeto.
- **Linha 11:** Configura a chave `db:seed` do manifesto/tsconfig do projeto.
- **Linha 12:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 13:** Configura a chave `dependencies` do manifesto/tsconfig do projeto.
- **Linha 14:** Configura a chave `bcryptjs` do manifesto/tsconfig do projeto.
- **Linha 15:** Configura a chave `cookie-parser` do manifesto/tsconfig do projeto.
- **Linha 16:** Configura a chave `cors` do manifesto/tsconfig do projeto.
- **Linha 17:** Configura a chave `dotenv` do manifesto/tsconfig do projeto.
- **Linha 18:** Configura a chave `express` do manifesto/tsconfig do projeto.
- **Linha 19:** Configura a chave `helmet` do manifesto/tsconfig do projeto.
- **Linha 20:** Configura a chave `jsonwebtoken` do manifesto/tsconfig do projeto.
- **Linha 21:** Configura a chave `multer` do manifesto/tsconfig do projeto.
- **Linha 22:** Configura a chave `mysql2` do manifesto/tsconfig do projeto.
- **Linha 23:** Configura a chave `zod` do manifesto/tsconfig do projeto.
- **Linha 24:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 25:** Configura a chave `devDependencies` do manifesto/tsconfig do projeto.
- **Linha 26:** Configura a chave `@types/bcryptjs` do manifesto/tsconfig do projeto.
- **Linha 27:** Configura a chave `@types/cookie-parser` do manifesto/tsconfig do projeto.
- **Linha 28:** Configura a chave `@types/cors` do manifesto/tsconfig do projeto.
- **Linha 29:** Configura a chave `@types/express` do manifesto/tsconfig do projeto.
- **Linha 30:** Configura a chave `@types/jsonwebtoken` do manifesto/tsconfig do projeto.
- **Linha 31:** Configura a chave `@types/multer` do manifesto/tsconfig do projeto.
- **Linha 32:** Configura a chave `@types/node` do manifesto/tsconfig do projeto.
- **Linha 33:** Configura a chave `tsx` do manifesto/tsconfig do projeto.
- **Linha 34:** Configura a chave `typescript` do manifesto/tsconfig do projeto.
- **Linha 35:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 36:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 37:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `backend/tsconfig.json`

- **Caminho completo:** `backend/tsconfig.json`
- **Total de linhas:** 18
- **Finalidade:** Arquivo de automação, inicialização Windows, testes de aceitação ou configuração de build/TypeScript/Vite.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Suporta a execução unificada (`npm run dev`, `iniciar.bat`, `npm test`) e a compilação dos pacotes.
- **Regras de negócio relacionadas:** Automação segura sem expor segredos no código-fonte.
- **Exemplo prático de utilização:** Executado via linha de comando na raiz do projeto AutoConecta.

### Código numerado

```json
   1 | {
   2 |   "compilerOptions": {
   3 |     "target": "ES2022",
   4 |     "module": "CommonJS",
   5 |     "moduleResolution": "Node",
   6 |     "outDir": "./dist",
   7 |     "rootDir": "./src",
   8 |     "strict": true,
   9 |     "esModuleInterop": true,
  10 |     "skipLibCheck": true,
  11 |     "forceConsistentCasingInFileNames": true,
  12 |     "resolveJsonModule": true,
  13 |     "sourceMap": true
  14 |   },
  15 |   "include": ["src/**/*"],
  16 |   "exclude": ["node_modules", "dist"]
  17 | }
  18 | 
```

### Explicação linha por linha

- **Linha 1:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 2:** Configura a chave `compilerOptions` do manifesto/tsconfig do projeto.
- **Linha 3:** Configura a chave `target` do manifesto/tsconfig do projeto.
- **Linha 4:** Configura a chave `module` do manifesto/tsconfig do projeto.
- **Linha 5:** Configura a chave `moduleResolution` do manifesto/tsconfig do projeto.
- **Linha 6:** Configura a chave `outDir` do manifesto/tsconfig do projeto.
- **Linha 7:** Configura a chave `rootDir` do manifesto/tsconfig do projeto.
- **Linha 8:** Configura a chave `strict` do manifesto/tsconfig do projeto.
- **Linha 9:** Configura a chave `esModuleInterop` do manifesto/tsconfig do projeto.
- **Linha 10:** Configura a chave `skipLibCheck` do manifesto/tsconfig do projeto.
- **Linha 11:** Configura a chave `forceConsistentCasingInFileNames` do manifesto/tsconfig do projeto.
- **Linha 12:** Configura a chave `resolveJsonModule` do manifesto/tsconfig do projeto.
- **Linha 13:** Configura a chave `sourceMap` do manifesto/tsconfig do projeto.
- **Linha 14:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 15:** Configura a chave `include` do manifesto/tsconfig do projeto.
- **Linha 16:** Configura a chave `exclude` do manifesto/tsconfig do projeto.
- **Linha 17:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 18:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/package.json`

- **Caminho completo:** `frontend/package.json`
- **Total de linhas:** 25
- **Finalidade:** Arquivo de automação, inicialização Windows, testes de aceitação ou configuração de build/TypeScript/Vite.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Suporta a execução unificada (`npm run dev`, `iniciar.bat`, `npm test`) e a compilação dos pacotes.
- **Regras de negócio relacionadas:** Automação segura sem expor segredos no código-fonte.
- **Exemplo prático de utilização:** Executado via linha de comando na raiz do projeto AutoConecta.

### Código numerado

```json
   1 | {
   2 |   "name": "autoconecta-frontend",
   3 |   "version": "1.0.0",
   4 |   "private": true,
   5 |   "type": "module",
   6 |   "scripts": {
   7 |     "dev": "vite --port 5173 --strictPort",
   8 |     "build": "tsc -b && vite build",
   9 |     "typecheck": "tsc --noEmit",
  10 |     "preview": "vite preview --port 5173"
  11 |   },
  12 |   "dependencies": {
  13 |     "react": "^19.0.0",
  14 |     "react-dom": "^19.0.0",
  15 |     "react-router-dom": "^7.2.0"
  16 |   },
  17 |   "devDependencies": {
  18 |     "@types/react": "^19.0.8",
  19 |     "@types/react-dom": "^19.0.3",
  20 |     "@vitejs/plugin-react": "^4.3.4",
  21 |     "typescript": "^5.7.3",
  22 |     "vite": "^6.1.0"
  23 |   }
  24 | }
  25 | 
```

### Explicação linha por linha

- **Linha 1:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 2:** Configura a chave `name` do manifesto/tsconfig do projeto.
- **Linha 3:** Configura a chave `version` do manifesto/tsconfig do projeto.
- **Linha 4:** Configura a chave `private` do manifesto/tsconfig do projeto.
- **Linha 5:** Configura a chave `type` do manifesto/tsconfig do projeto.
- **Linha 6:** Configura a chave `scripts` do manifesto/tsconfig do projeto.
- **Linha 7:** Configura a chave `dev` do manifesto/tsconfig do projeto.
- **Linha 8:** Configura a chave `build` do manifesto/tsconfig do projeto.
- **Linha 9:** Configura a chave `typecheck` do manifesto/tsconfig do projeto.
- **Linha 10:** Configura a chave `preview` do manifesto/tsconfig do projeto.
- **Linha 11:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 12:** Configura a chave `dependencies` do manifesto/tsconfig do projeto.
- **Linha 13:** Configura a chave `react` do manifesto/tsconfig do projeto.
- **Linha 14:** Configura a chave `react-dom` do manifesto/tsconfig do projeto.
- **Linha 15:** Configura a chave `react-router-dom` do manifesto/tsconfig do projeto.
- **Linha 16:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 17:** Configura a chave `devDependencies` do manifesto/tsconfig do projeto.
- **Linha 18:** Configura a chave `@types/react` do manifesto/tsconfig do projeto.
- **Linha 19:** Configura a chave `@types/react-dom` do manifesto/tsconfig do projeto.
- **Linha 20:** Configura a chave `@vitejs/plugin-react` do manifesto/tsconfig do projeto.
- **Linha 21:** Configura a chave `typescript` do manifesto/tsconfig do projeto.
- **Linha 22:** Configura a chave `vite` do manifesto/tsconfig do projeto.
- **Linha 23:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 24:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 25:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/tsconfig.json`

- **Caminho completo:** `frontend/tsconfig.json`
- **Total de linhas:** 21
- **Finalidade:** Arquivo de automação, inicialização Windows, testes de aceitação ou configuração de build/TypeScript/Vite.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Suporta a execução unificada (`npm run dev`, `iniciar.bat`, `npm test`) e a compilação dos pacotes.
- **Regras de negócio relacionadas:** Automação segura sem expor segredos no código-fonte.
- **Exemplo prático de utilização:** Executado via linha de comando na raiz do projeto AutoConecta.

### Código numerado

```json
   1 | {
   2 |   "compilerOptions": {
   3 |     "target": "ES2022",
   4 |     "useDefineForClassFields": true,
   5 |     "lib": ["ES2022", "DOM", "DOM.Iterable"],
   6 |     "module": "ESNext",
   7 |     "skipLibCheck": true,
   8 |     "moduleResolution": "bundler",
   9 |     "allowImportingTsExtensions": true,
  10 |     "isolatedModules": true,
  11 |     "moduleDetection": "force",
  12 |     "noEmit": true,
  13 |     "jsx": "react-jsx",
  14 |     "strict": true,
  15 |     "noUnusedLocals": false,
  16 |     "noUnusedParameters": false,
  17 |     "noFallthroughCasesInSwitch": true
  18 |   },
  19 |   "include": ["src"]
  20 | }
  21 | 
```

### Explicação linha por linha

- **Linha 1:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 2:** Configura a chave `compilerOptions` do manifesto/tsconfig do projeto.
- **Linha 3:** Configura a chave `target` do manifesto/tsconfig do projeto.
- **Linha 4:** Configura a chave `useDefineForClassFields` do manifesto/tsconfig do projeto.
- **Linha 5:** Configura a chave `lib` do manifesto/tsconfig do projeto.
- **Linha 6:** Configura a chave `module` do manifesto/tsconfig do projeto.
- **Linha 7:** Configura a chave `skipLibCheck` do manifesto/tsconfig do projeto.
- **Linha 8:** Configura a chave `moduleResolution` do manifesto/tsconfig do projeto.
- **Linha 9:** Configura a chave `allowImportingTsExtensions` do manifesto/tsconfig do projeto.
- **Linha 10:** Configura a chave `isolatedModules` do manifesto/tsconfig do projeto.
- **Linha 11:** Configura a chave `moduleDetection` do manifesto/tsconfig do projeto.
- **Linha 12:** Configura a chave `noEmit` do manifesto/tsconfig do projeto.
- **Linha 13:** Configura a chave `jsx` do manifesto/tsconfig do projeto.
- **Linha 14:** Configura a chave `strict` do manifesto/tsconfig do projeto.
- **Linha 15:** Configura a chave `noUnusedLocals` do manifesto/tsconfig do projeto.
- **Linha 16:** Configura a chave `noUnusedParameters` do manifesto/tsconfig do projeto.
- **Linha 17:** Configura a chave `noFallthroughCasesInSwitch` do manifesto/tsconfig do projeto.
- **Linha 18:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 19:** Configura a chave `include` do manifesto/tsconfig do projeto.
- **Linha 20:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 21:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `frontend/vite.config.ts`

- **Caminho completo:** `frontend/vite.config.ts`
- **Total de linhas:** 17
- **Finalidade:** Arquivo de automação, inicialização Windows, testes de aceitação ou configuração de build/TypeScript/Vite.
- **Dependências:** `vite`, `@vitejs/plugin-react`
- **Relação com outros arquivos:** Suporta a execução unificada (`npm run dev`, `iniciar.bat`, `npm test`) e a compilação dos pacotes.
- **Regras de negócio relacionadas:** Automação segura sem expor segredos no código-fonte.
- **Exemplo prático de utilização:** Executado via linha de comando na raiz do projeto AutoConecta.

### Código numerado

```ts
   1 | import { defineConfig } from 'vite';
   2 | import react from '@vitejs/plugin-react';
   3 | 
   4 | export default defineConfig({
   5 |   plugins: [react()],
   6 |   server: {
   7 |     port: 5173,
   8 |     strictPort: true,
   9 |     proxy: {
  10 |       '/api': {
  11 |         target: 'http://127.0.0.1:3001',
  12 |         changeOrigin: true,
  13 |       },
  14 |     },
  15 |   },
  16 | });
  17 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `vite` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `@vitejs/plugin-react` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`plugins: [react()],`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`server: {`).
- **Linha 7:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`port: 5173,`).
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`strictPort: true,`).
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`proxy: {`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'/api': {`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`target: 'http://127.0.0.1:3001',`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`changeOrigin: true,`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`},`).
- **Linha 16:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 17:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `iniciar.bat`

- **Caminho completo:** `iniciar.bat`
- **Total de linhas:** 94
- **Finalidade:** Arquivo de automação, inicialização Windows, testes de aceitação ou configuração de build/TypeScript/Vite.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Suporta a execução unificada (`npm run dev`, `iniciar.bat`, `npm test`) e a compilação dos pacotes.
- **Regras de negócio relacionadas:** Automação segura sem expor segredos no código-fonte.
- **Exemplo prático de utilização:** Executado via linha de comando na raiz do projeto AutoConecta.

### Código numerado

```bat
   1 | @echo off
   2 | chcp 65001 >nul
   3 | setlocal enabledelayedexpansion
   4 | title AutoConecta - Inicializacao Local (UEPB)
   5 | 
   6 | echo ============================================================================
   7 | echo   AUTOCONECTA V1.0 - AMBIENTE LOCAL ACADEMICO (UEPB)
   8 | echo ============================================================================
   9 | echo.
  10 | 
  11 | where node >nul 2>&1
  12 | if errorlevel 1 (
  13 |   echo [ERRO] Node.js nao encontrado no PATH. Instale o Node.js LTS e tente novamente.
  14 |   pause
  15 |   exit /b 1
  16 | )
  17 | 
  18 | where npm >nul 2>&1
  19 | if errorlevel 1 (
  20 |   echo [ERRO] npm nao encontrado no PATH.
  21 |   pause
  22 |   exit /b 1
  23 | )
  24 | 
  25 | if not exist ".env" (
  26 |   echo [AVISO] Arquivo .env nao encontrado. Copiando .env.example...
  27 |   copy ".env.example" ".env" >nul
  28 |   echo [AVISO] Configure JWT_SECRET e credenciais do MySQL em .env se necessario.
  29 | )
  30 | 
  31 | if not exist "node_modules" (
  32 |   echo [1/4] Instalando dependencias da raiz...
  33 |   call npm install
  34 | )
  35 | 
  36 | if not exist "backend\node_modules" (
  37 |   echo [1/4] Instalando dependencias do back-end...
  38 |   call npm --prefix backend install
  39 | )
  40 | 
  41 | if not exist "frontend\node_modules" (
  42 |   echo [1/4] Instalando dependencias do front-end...
  43 |   call npm --prefix frontend install
  44 | )
  45 | 
  46 | echo [2/4] Verificando conexao com o banco MySQL/MariaDB (porta 3306)...
  47 | node -e "const net=require('net');const s=net.createConnection({host:'127.0.0.1',port:3306});s.setTimeout(2000);s.on('connect',()=>{s.destroy();process.exit(0)});s.on('error',()=>process.exit(1));s.on('timeout',()=>{s.destroy();process.exit(1)});"
  48 | if errorlevel 1 (
  49 |   echo.
  50 |   echo [ALERTA] MySQL/MariaDB nao esta respondendo em 127.0.0.1:3306!
  51 |   if exist "D:\Documentos\xampp\mysql\bin\mysqld.exe" (
  52 |     echo Tentando iniciar MySQL do XAMPP em D:\Documentos\xampp ...
  53 |     start "" /B "D:\Documentos\xampp\mysql\bin\mysqld.exe" --defaults-file="D:\Documentos\xampp\mysql\bin\my.ini" --standalone
  54 |     timeout /t 4 /nobreak >nul
  55 |   ) else if exist "C:\xampp\mysql\bin\mysqld.exe" (
  56 |     echo Tentando iniciar MySQL do XAMPP em C:\xampp ...
  57 |     start "" /B "C:\xampp\mysql\bin\mysqld.exe" --defaults-file="C:\xampp\mysql\bin\my.ini" --standalone
  58 |     timeout /t 4 /nobreak >nul
  59 |   ) else (
  60 |     echo Por favor, abra o painel do XAMPP Control Panel e clique em START no MySQL.
  61 |     echo Depois execute este script novamente.
  62 |     pause
  63 |     exit /b 1
  64 |   )
  65 | )
  66 | 
  67 | echo [3/4] Garantindo schema e dados demonstrativos (idempotentes)...
  68 | call npm run db:init
  69 | if errorlevel 1 (
  70 |   echo [ERRO] Nao foi possivel conectar ao MySQL. Abra o XAMPP e inicie o servico MySQL.
  71 |   pause
  72 |   exit /b 1
  73 | )
  74 | call npm run db:seed
  75 | 
  76 | echo.
  77 | echo [4/4] Iniciando servidores Back-end (3001) e Front-end (5173)...
  78 | echo.
  79 | echo   Front-end:    http://localhost:5173
  80 | echo   API Back-end: http://localhost:3001
  81 | echo   Health check: http://localhost:3001/api/health
  82 | echo   phpMyAdmin:   http://localhost/phpmyadmin (quando Apache do XAMPP estiver ativo)
  83 | echo.
  84 | echo   Contas demonstrativas (senha: AutoConecta@123):
  85 | echo     - admin@autoconecta.test
  86 | echo     - candidato@autoconecta.test
  87 | echo     - instrutor@autoconecta.test
  88 | echo     - pendente@autoconecta.test
  89 | echo.
  90 | echo Pressione CTRL+C para encerrar os servidores.
  91 | echo ============================================================================
  92 | call npm run dev
  93 | pause
  94 | 
```

### Explicação linha por linha

- **Linha 1:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 2:** Executa comando de automação Windows: `chcp 65001 >nul`.
- **Linha 3:** Executa comando de automação Windows: `setlocal enabledelayedexpansion`.
- **Linha 4:** Executa comando de automação Windows: `title AutoConecta - Inicializacao Local (UEPB)`.
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 7:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 8:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 9:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Verifica se a ferramenta obrigatória (Node.js/npm) está instalada no PATH.
- **Linha 12:** Avalia condição de ambiente (erro, existência de pasta/arquivo ou serviço MySQL).
- **Linha 13:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 14:** Executa comando de automação Windows: `pause`.
- **Linha 15:** Executa comando de automação Windows: `exit /b 1`.
- **Linha 16:** Executa comando de automação Windows: `)`.
- **Linha 17:** Linha em branco para separação visual entre blocos.
- **Linha 18:** Verifica se a ferramenta obrigatória (Node.js/npm) está instalada no PATH.
- **Linha 19:** Avalia condição de ambiente (erro, existência de pasta/arquivo ou serviço MySQL).
- **Linha 20:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 21:** Executa comando de automação Windows: `pause`.
- **Linha 22:** Executa comando de automação Windows: `exit /b 1`.
- **Linha 23:** Executa comando de automação Windows: `)`.
- **Linha 24:** Linha em branco para separação visual entre blocos.
- **Linha 25:** Avalia condição de ambiente (erro, existência de pasta/arquivo ou serviço MySQL).
- **Linha 26:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 27:** Executa comando de automação Windows: `copy ".env.example" ".env" >nul`.
- **Linha 28:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 29:** Executa comando de automação Windows: `)`.
- **Linha 30:** Linha em branco para separação visual entre blocos.
- **Linha 31:** Avalia condição de ambiente (erro, existência de pasta/arquivo ou serviço MySQL).
- **Linha 32:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 33:** Executa script npm mantendo o controle de retorno no script batch.
- **Linha 34:** Executa comando de automação Windows: `)`.
- **Linha 35:** Linha em branco para separação visual entre blocos.
- **Linha 36:** Avalia condição de ambiente (erro, existência de pasta/arquivo ou serviço MySQL).
- **Linha 37:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 38:** Executa script npm mantendo o controle de retorno no script batch.
- **Linha 39:** Executa comando de automação Windows: `)`.
- **Linha 40:** Linha em branco para separação visual entre blocos.
- **Linha 41:** Avalia condição de ambiente (erro, existência de pasta/arquivo ou serviço MySQL).
- **Linha 42:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 43:** Executa script npm mantendo o controle de retorno no script batch.
- **Linha 44:** Executa comando de automação Windows: `)`.
- **Linha 45:** Linha em branco para separação visual entre blocos.
- **Linha 46:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 47:** Testa conectividade TCP na porta 3306 do MySQL utilizando Node.js.
- **Linha 48:** Avalia condição de ambiente (erro, existência de pasta/arquivo ou serviço MySQL).
- **Linha 49:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 50:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 51:** Avalia condição de ambiente (erro, existência de pasta/arquivo ou serviço MySQL).
- **Linha 52:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 53:** Inicia o processo do MariaDB/MySQL do XAMPP em segundo plano sem travar o terminal.
- **Linha 54:** Executa comando de automação Windows: `timeout /t 4 /nobreak >nul`.
- **Linha 55:** Executa comando de automação Windows: `) else if exist "C:\xampp\mysql\bin\mysqld.exe" (`.
- **Linha 56:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 57:** Inicia o processo do MariaDB/MySQL do XAMPP em segundo plano sem travar o terminal.
- **Linha 58:** Executa comando de automação Windows: `timeout /t 4 /nobreak >nul`.
- **Linha 59:** Executa comando de automação Windows: `) else (`.
- **Linha 60:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 61:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 62:** Executa comando de automação Windows: `pause`.
- **Linha 63:** Executa comando de automação Windows: `exit /b 1`.
- **Linha 64:** Executa comando de automação Windows: `)`.
- **Linha 65:** Executa comando de automação Windows: `)`.
- **Linha 66:** Linha em branco para separação visual entre blocos.
- **Linha 67:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 68:** Executa script npm mantendo o controle de retorno no script batch.
- **Linha 69:** Avalia condição de ambiente (erro, existência de pasta/arquivo ou serviço MySQL).
- **Linha 70:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 71:** Executa comando de automação Windows: `pause`.
- **Linha 72:** Executa comando de automação Windows: `exit /b 1`.
- **Linha 73:** Executa comando de automação Windows: `)`.
- **Linha 74:** Executa script npm mantendo o controle de retorno no script batch.
- **Linha 75:** Linha em branco para separação visual entre blocos.
- **Linha 76:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 77:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 78:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 79:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 80:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 81:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 82:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 83:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 84:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 85:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 86:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 87:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 88:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 89:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 90:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 91:** Exibe mensagem informativa no console Windows para orientar o operador.
- **Linha 92:** Executa script npm mantendo o controle de retorno no script batch.
- **Linha 93:** Executa comando de automação Windows: `pause`.
- **Linha 94:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `package.json`

- **Caminho completo:** `package.json`
- **Total de linhas:** 22
- **Finalidade:** Arquivo de automação, inicialização Windows, testes de aceitação ou configuração de build/TypeScript/Vite.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Suporta a execução unificada (`npm run dev`, `iniciar.bat`, `npm test`) e a compilação dos pacotes.
- **Regras de negócio relacionadas:** Automação segura sem expor segredos no código-fonte.
- **Exemplo prático de utilização:** Executado via linha de comando na raiz do projeto AutoConecta.

### Código numerado

```json
   1 | {
   2 |   "name": "autoconecta",
   3 |   "version": "1.0.0",
   4 |   "private": true,
   5 |   "description": "Plataforma acadêmica AutoConecta (UEPB) — conexão entre candidatos à CNH e instrutores de trânsito",
   6 |   "scripts": {
   7 |     "setup": "npm install && npm --prefix backend install && npm --prefix frontend install && npm run db:init && npm run db:seed",
   8 |     "install:all": "npm install && npm --prefix backend install && npm --prefix frontend install",
   9 |     "db:init": "npm --prefix backend run db:init",
  10 |     "db:seed": "npm --prefix backend run db:seed",
  11 |     "dev": "concurrently -n API,WEB -c yellow,cyan \"npm --prefix backend run dev\" \"npm --prefix frontend run dev\"",
  12 |     "dev:backend": "npm --prefix backend run dev",
  13 |     "dev:frontend": "npm --prefix frontend run dev",
  14 |     "build": "npm --prefix backend run build && npm --prefix frontend run build",
  15 |     "typecheck": "npm --prefix backend run typecheck && npm --prefix frontend run typecheck",
  16 |     "test": "node scripts/test-api.mjs"
  17 |   },
  18 |   "devDependencies": {
  19 |     "concurrently": "^9.1.2"
  20 |   }
  21 | }
  22 | 
```

### Explicação linha por linha

- **Linha 1:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 2:** Configura a chave `name` do manifesto/tsconfig do projeto.
- **Linha 3:** Configura a chave `version` do manifesto/tsconfig do projeto.
- **Linha 4:** Configura a chave `private` do manifesto/tsconfig do projeto.
- **Linha 5:** Configura a chave `description` do manifesto/tsconfig do projeto.
- **Linha 6:** Configura a chave `scripts` do manifesto/tsconfig do projeto.
- **Linha 7:** Configura a chave `setup` do manifesto/tsconfig do projeto.
- **Linha 8:** Configura a chave `install:all` do manifesto/tsconfig do projeto.
- **Linha 9:** Configura a chave `db:init` do manifesto/tsconfig do projeto.
- **Linha 10:** Configura a chave `db:seed` do manifesto/tsconfig do projeto.
- **Linha 11:** Configura a chave `dev` do manifesto/tsconfig do projeto.
- **Linha 12:** Configura a chave `dev:backend` do manifesto/tsconfig do projeto.
- **Linha 13:** Configura a chave `dev:frontend` do manifesto/tsconfig do projeto.
- **Linha 14:** Configura a chave `build` do manifesto/tsconfig do projeto.
- **Linha 15:** Configura a chave `typecheck` do manifesto/tsconfig do projeto.
- **Linha 16:** Configura a chave `test` do manifesto/tsconfig do projeto.
- **Linha 17:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 18:** Configura a chave `devDependencies` do manifesto/tsconfig do projeto.
- **Linha 19:** Configura a chave `concurrently` do manifesto/tsconfig do projeto.
- **Linha 20:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 21:** Delimita estrutura de objeto ou lista JSON de configuração.
- **Linha 22:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `scripts/generate-line-report.mjs`

- **Caminho completo:** `scripts/generate-line-report.mjs`
- **Total de linhas:** 561
- **Finalidade:** Arquivo de automação, inicialização Windows, testes de aceitação ou configuração de build/TypeScript/Vite.
- **Dependências:** `fs`, `path`, `)) {
    const mod = t.match(/from\s+[`
- **Relação com outros arquivos:** Suporta a execução unificada (`npm run dev`, `iniciar.bat`, `npm test`) e a compilação dos pacotes.
- **Regras de negócio relacionadas:** Automação segura sem expor segredos no código-fonte.
- **Exemplo prático de utilização:** Executado via linha de comando na raiz do projeto AutoConecta.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 29 | `walk` | Não | `dir, relBase = ''` | `inferido pelo TypeScript` |
| 49 | `getFileMetadata` | Não | `rel` | `inferido pelo TypeScript` |
| 146 | `inferBackendCorePurpose` | Não | `rel` | `inferido pelo TypeScript` |
| 164 | `inferFrontendBasePurpose` | Não | `rel` | `inferido pelo TypeScript` |
| 178 | `inferRules` | Não | `rel` | `inferido pelo TypeScript` |
| 192 | `inferExample` | Não | `rel` | `inferido pelo TypeScript` |
| 202 | `extractDependencies` | Não | `content, ext` | `inferido pelo TypeScript` |
| 212 | `extractFunctions` | Não | `lines, ext` | `inferido pelo TypeScript` |
| 242 | `explainLine` | Não | `rawLine, ext, lineNum` | `inferido pelo TypeScript` |
| 385 | `buildFileDoc` | Não | `rel` | `inferido pelo TypeScript` |
| 467 | `main` | Não | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```js
   1 | import fs from 'fs';
   2 | import path from 'path';
   3 | 
   4 | const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
   5 | const DOCS_DIR = path.join(ROOT, 'docs');
   6 | const CODIGO_DIR = path.join(DOCS_DIR, 'codigo');
   7 | 
   8 | fs.mkdirSync(CODIGO_DIR, { recursive: true });
   9 | 
  10 | const EXCLUDE_DIRS = new Set([
  11 |   'node_modules',
  12 |   'dist',
  13 |   '.git',
  14 |   'referencias',
  15 |   'storage',
  16 |   'codigo',
  17 | ]);
  18 | 
  19 | const INCLUDE_EXTS = new Set(['.ts', '.tsx', '.css', '.sql', '.mjs', '.bat', '.html']);
  20 | const INCLUDE_SPECIAL = new Set([
  21 |   'package.json',
  22 |   'backend/package.json',
  23 |   'backend/tsconfig.json',
  24 |   'frontend/package.json',
  25 |   'frontend/tsconfig.json',
  26 |   '.env.example',
  27 | ]);
  28 | 
  29 | function walk(dir, relBase = '') {
  30 |   const entries = fs.readdirSync(dir, { withFileTypes: true });
  31 |   let files = [];
  32 |   for (const entry of entries) {
  33 |     const rel = relBase ? `${relBase}/${entry.name}` : entry.name;
  34 |     if (entry.isDirectory()) {
  35 |       if (EXCLUDE_DIRS.has(entry.name)) continue;
  36 |       if (rel === 'docs') continue;
  37 |       files = files.concat(walk(path.join(dir, entry.name), rel));
  38 |     } else {
  39 |       if (entry.name === 'package-lock.json' || entry.name === '.env') continue;
  40 |       const ext = path.extname(entry.name).toLowerCase();
  41 |       if (INCLUDE_EXTS.has(ext) || INCLUDE_SPECIAL.has(rel)) {
  42 |         files.push(rel);
  43 |       }
  44 |     }
  45 |   }
  46 |   return files.sort();
  47 | }
  48 | 
  49 | function getFileMetadata(rel) {
  50 |   const lower = rel.toLowerCase();
  51 |   if (lower.startsWith('database/')) {
  52 |     return {
  53 |       group: '01_banco_de_dados.md',
  54 |       purpose: lower.includes('schema')
  55 |         ? 'Define a estrutura relacional completa do banco `autoconecta` (13 entidades do modelo lógico + tabela auxiliar de histórico), chaves primárias, estrangeiras, índices e tipos DECIMAL para valores financeiros.'
  56 |         : 'Script SQL auxiliar de referência para carga inicial (seed) do ambiente demonstrativo.',
  57 |       relations: 'Consumido por `backend/src/database/init.ts` e executado no MariaDB/MySQL do XAMPP.',
  58 |       rules: 'RN01–RN07 (integridade referencial, unicidade de avaliação/pagamento por agendamento, valores em DECIMAL).',
  59 |       example: 'Executado automaticamente via `npm run db:init` ou importado no phpMyAdmin.',
  60 |     };
  61 |   }
  62 |   if (lower.startsWith('backend/src/config/') || lower.startsWith('backend/src/database/') || lower.startsWith('backend/src/types/') || lower.startsWith('backend/src/utils/') || lower.startsWith('backend/src/middlewares/')) {
  63 |     return {
  64 |       group: '02_backend_config_utils_middlewares.md',
  65 |       purpose: inferBackendCorePurpose(rel),
  66 |       relations: 'Base transversal importada pelos serviços, repositórios, controllers e por `backend/src/app.ts`.',
  67 |       rules: inferRules(rel),
  68 |       example: inferExample(rel),
  69 |     };
  70 |   }
  71 |   if (lower.startsWith('backend/src/validators/') || lower.startsWith('backend/src/repositories/')) {
  72 |     return {
  73 |       group: '03_backend_validators_repositories.md',
  74 |       purpose: lower.includes('/validators/')
  75 |         ? 'Define esquemas Zod para validação rigorosa de dados de entrada HTTP antes de atingir a camada de negócio.'
  76 |         : 'Encapsula consultas SQL parametrizadas (mysql2/promise) isolando o acesso relacional da lógica de negócio.',
  77 |       relations: lower.includes('/validators/')
  78 |         ? 'Importado pelos controllers correspondentes em `backend/src/controllers/`.'
  79 |         : 'Importado pelos serviços em `backend/src/services/` utilizando `backend/src/config/database.ts`.',
  80 |       rules: inferRules(rel),
  81 |       example: inferExample(rel),
  82 |     };
  83 |   }
  84 |   if (lower.startsWith('backend/src/services/')) {
  85 |     return {
  86 |       group: '04_backend_services.md',
  87 |       purpose: 'Implementa as regras de negócio, transações InnoDB, verificações de permissão/propriedade e auditoria do módulo.',
  88 |       relations: 'Orquestra repositórios em `backend/src/repositories/`, registra trilha em `audit.service.ts` e é chamado por `backend/src/controllers/`.',
  89 |       rules: inferRules(rel),
  90 |       example: inferExample(rel),
  91 |     };
  92 |   }
  93 |   if (lower.startsWith('backend/src/controllers/') || lower.startsWith('backend/src/routes/') || lower === 'backend/src/app.ts' || lower === 'backend/src/server.ts') {
  94 |     return {
  95 |       group: '05_backend_controllers_routes.md',
  96 |       purpose: lower.includes('/controllers/')
  97 |         ? 'Recebe requisições HTTP do Express, valida payloads via Zod, aciona a camada de serviços e devolve respostas JSON padronizadas.'
  98 |         : lower.includes('/routes/')
  99 |         ? 'Mapeia URLs REST sob `/api`, aplicando middlewares de autenticação (`requireAuth`), controle de perfil (`requireRoles`) e upload.'
 100 |         : 'Configura a aplicação Express (CORS, Helmet, cookies, CSRF, rotas e erros) e inicializa o servidor HTTP após validar o MySQL.',
 101 |       relations: 'Conecta o cliente React (`frontend/src/services/`) aos serviços de negócio do back-end.',
 102 |       rules: inferRules(rel),
 103 |       example: inferExample(rel),
 104 |     };
 105 |   }
 106 |   if (lower.startsWith('frontend/src/styles/') || lower.startsWith('frontend/src/types/') || lower.startsWith('frontend/src/services/') || lower.startsWith('frontend/src/contexts/') || lower.startsWith('frontend/src/routes/') || lower.startsWith('frontend/src/components/') || lower.startsWith('frontend/src/utils/') || lower === 'frontend/src/app.tsx' || lower === 'frontend/src/main.tsx' || lower === 'frontend/index.html' || lower === 'frontend/src/vite-env.d.ts') {
 107 |     return {
 108 |       group: '06_frontend_base_componentes.md',
 109 |       purpose: inferFrontendBasePurpose(rel),
 110 |       relations: 'Fornece identidade visual, tipagem, cliente HTTP autenticado, contexto de sessão e componentes reutilizáveis a todas as páginas.',
 111 |       rules: 'RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-CSRF-Token`, acessibilidade e responsividade.',
 112 |       example: inferExample(rel),
 113 |     };
 114 |   }
 115 |   if (lower.startsWith('frontend/src/pages/auth/') || lower.startsWith('frontend/src/pages/candidato/')) {
 116 |     return {
 117 |       group: '07_frontend_paginas_auth_candidato.md',
 118 |       purpose: lower.includes('/auth/')
 119 |         ? 'Implementa as telas públicas de autenticação, seleção de perfil no cadastro e termos acadêmicos demonstrativos.'
 120 |         : 'Implementa uma tela funcional do módulo do Candidato (US01–US07, US15, US16), integrada em tempo real à API REST.',
 121 |       relations: 'Utiliza `AppShell`, `AuthContext` e serviços em `frontend/src/services/`.',
 122 |       rules: inferRules(rel),
 123 |       example: 'Acessível via React Router conforme mapeamento em `frontend/src/App.tsx`.',
 124 |     };
 125 |   }
 126 |   if (lower.startsWith('frontend/src/pages/instrutor/') || lower.startsWith('frontend/src/pages/admin/')) {
 127 |     return {
 128 |       group: '08_frontend_paginas_instrutor_admin.md',
 129 |       purpose: lower.includes('/instrutor/')
 130 |         ? 'Implementa tela operacional do módulo do Instrutor (US08–US13, US15), conectada ao banco MySQL.'
 131 |         : 'Implementa tela administrativa (US14, US16, US17) restrita ao perfil ADMIN com decisões registradas em auditoria.',
 132 |       relations: 'Protegida por `ProtectedRoute`, utiliza `AppShell` e serviços de API correspondentes.',
 133 |       rules: inferRules(rel),
 134 |       example: 'Acessível após login como INSTRUTOR ou ADMIN conforme rotas em `frontend/src/App.tsx`.',
 135 |     };
 136 |   }
 137 |   return {
 138 |     group: '09_scripts_e_configuracoes.md',
 139 |     purpose: 'Arquivo de automação, inicialização Windows, testes de aceitação ou configuração de build/TypeScript/Vite.',
 140 |     relations: 'Suporta a execução unificada (`npm run dev`, `iniciar.bat`, `npm test`) e a compilação dos pacotes.',
 141 |     rules: 'Automação segura sem expor segredos no código-fonte.',
 142 |     example: 'Executado via linha de comando na raiz do projeto AutoConecta.',
 143 |   };
 144 | }
 145 | 
 146 | function inferBackendCorePurpose(rel) {
 147 |   if (rel.includes('env.ts')) return 'Carrega e valida variáveis de ambiente do arquivo `.env` na raiz do projeto.';
 148 |   if (rel.includes('database.ts')) return 'Gerencia o pool de conexões InnoDB (`mysql2/promise`), helpers de consulta parametrizada e wrapper transacional (`withTransaction`).';
 149 |   if (rel.includes('constants.ts')) return 'Centraliza constantes tipadas de domínios, ENUMs de status e limites de upload.';
 150 |   if (rel.includes('init.ts')) return 'Executa `database/schema.sql` para criar o banco `autoconecta` e suas 14 tabelas.';
 151 |   if (rel.includes('seed.ts')) return 'Popula dados demonstrativos idempotentes com hashes bcryptjs, datas futuras dinâmicas e arquivos fictícios locais.';
 152 |   if (rel.includes('auth.middleware')) return 'Extrai e valida o JWT do cookie HttpOnly, carrega o usuário ativo no banco e aplica RBAC (`requireRoles`).';
 153 |   if (rel.includes('csrf.middleware')) return 'Implementa proteção CSRF (Double-Submit Cookie + verificação de Origin/Referer) nas requisições mutantes.';
 154 |   if (rel.includes('error.middleware')) return 'Padroniza respostas HTTP de erro (Zod, AppError, Multer e erros SQL) sem vazar detalhes internos do banco.';
 155 |   if (rel.includes('upload.middleware')) return 'Configura upload privado via Multer com nome aleatório gerado no servidor e restrição de formato/tamanho.';
 156 |   if (rel.includes('jwt.ts')) return 'Assina/verifica tokens JWT e gerencia os cookies `autoconecta_session` (HttpOnly) e `autoconecta_csrf`.';
 157 |   if (rel.includes('money.ts')) return 'Realiza cálculos financeiros em centavos inteiros para evitar imprecisões de ponto flutuante.';
 158 |   if (rel.includes('date.ts')) return 'Converte e formata datas/horários no fuso local (`America/Fortaleza`) e verifica vigência de autorizações.';
 159 |   if (rel.includes('geo.ts')) return 'Calcula distância aproximada (km) pela fórmula de Haversine usando coordenadas demonstrativas.';
 160 |   if (rel.includes('errors.ts')) return 'Define a classe `AppError` e fábricas semânticas de erro HTTP (400, 401, 403, 404, 409).';
 161 |   return 'Define contratos de tipagem TypeScript compartilhados no back-end.';
 162 | }
 163 | 
 164 | function inferFrontendBasePurpose(rel) {
 165 |   if (rel.includes('tokens.css')) return 'Define as variáveis CSS oficiais da identidade visual AutoConecta (preto `#101113`, grafite `#1B1C20`, amarelo `#FFCA16`).';
 166 |   if (rel.includes('global.css')) return 'Define estilos globais responsivos (desktop sidebar 232px, mobile bottom bar, tabelas, formulários, `<dialog>` nativo e chat).';
 167 |   if (rel.includes('api.ts')) return 'Centraliza chamadas `fetch` com `credentials: include`, injeção automática do header `X-CSRF-Token` e tratamento de `ApiError`.';
 168 |   if (rel.includes('AuthContext')) return 'Mantém o estado global da sessão autenticada no React, sincronizado com `GET /api/auth/me`.';
 169 |   if (rel.includes('ProtectedRoute')) return 'Guarda rotas privadas no cliente verificando autenticação e perfil autorizado (complemento visual ao RBAC do servidor).';
 170 |   if (rel.includes('AppShell')) return 'Layout principal responsivo com logotipo oficial, menu lateral desktop e barra inferior mobile adaptados por perfil.';
 171 |   if (rel.includes('Modal.tsx')) return 'Componente modal acessível baseado no elemento nativo `<dialog>` com `showModal()` e fechamento por `Esc`/backdrop.';
 172 |   if (rel.includes('BookingChatView')) return 'Interface reutilizável de chat autorizado (US15) com atualização periódica a cada 5 segundos.';
 173 |   if (rel.includes('DemoMap')) return 'Componente visual de mapa local demonstrativo sem dependência de chaves externas.';
 174 |   if (rel.includes('App.tsx')) return 'Declara toda a árvore de rotas públicas e protegidas (Candidato, Instrutor e Admin) com React Router.';
 175 |   return 'Módulo auxiliar de componentes, formatação, tipos ou serviços HTTP do front-end.';
 176 | }
 177 | 
 178 | function inferRules(rel) {
 179 |   const l = rel.toLowerCase();
 180 |   if (l.includes('booking') || l.includes('agend')) return 'RN01 (instrutor aprovado/válido), RN02 (bloqueio de sobreposição com `FOR UPDATE`), RN03 (máquina de estados explícita), RN05 (propriedade).';
 181 |   if (l.includes('payment') || l.includes('pagament') || l.includes('finance')) return 'RN04 (pagamento demonstrativo via MockPaymentProvider com idempotência e cálculo no servidor).';
 182 |   if (l.includes('lesson') || l.includes('progress') || l.includes('aulas')) return 'RN05 (somente instrutor titular conclui aula) e RN07 (relatório interno não substitui registro oficial de trânsito).';
 183 |   if (l.includes('review') || l.includes('avaliac')) return 'RN06 (avaliação apenas após aula concluída, 1 por agendamento, recálculo de média).';
 184 |   if (l.includes('admin') || l.includes('validat') || l.includes('audit')) return 'RN01 (aprovação administrativa), RN05/US17 (acesso exclusivo ADMIN) e trilha de auditoria imutável.';
 185 |   if (l.includes('message') || l.includes('chat')) return 'US15 e RN05 (chat restrito aos participantes de agendamentos confirmados/concluídos).';
 186 |   if (l.includes('document') || l.includes('credenc')) return 'US08 e RN05 (armazenamento privado local com download autenticado para dono/admin).';
 187 |   if (l.includes('complaint') || l.includes('denunc')) return 'US16 e RN05 (registro vinculado ao atendimento do usuário e análise auditada pelo administrador).';
 188 |   if (l.includes('auth') || l.includes('csrf') || l.includes('login') || l.includes('register')) return 'US01, US17, RN05 (bcryptjs, JWT HttpOnly, CSRF Double-Submit, cadastro público restrito a candidato/instrutor).';
 189 |   return 'Conformidade com arquitetura em três camadas, tipagem estrita e segurança no servidor.';
 190 | }
 191 | 
 192 | function inferExample(rel) {
 193 |   if (rel.endsWith('.ts') && rel.includes('services/')) {
 194 |     return `Invocado pelos controllers Express ao processar requisições REST sob \`/api\`.`;
 195 |   }
 196 |   if (rel.endsWith('.tsx')) {
 197 |     return `Renderizado pelo React/Vite dentro da árvore de componentes da aplicação web.`;
 198 |   }
 199 |   return `Integrado ao fluxo de execução do módulo correspondente em tempo de execução.`;
 200 | }
 201 | 
 202 | function extractDependencies(content, ext) {
 203 |   const deps = new Set();
 204 |   if (ext === '.ts' || ext === '.tsx' || ext === '.mjs') {
 205 |     const re = /import\s+(?:[\s\S]*?from\s+)?['"]([^'"]+)['"]/g;
 206 |     let m;
 207 |     while ((m = re.exec(content)) !== null) deps.add(m[1]);
 208 |   }
 209 |   return Array.from(deps);
 210 | }
 211 | 
 212 | function extractFunctions(lines, ext) {
 213 |   if (!['.ts', '.tsx', '.mjs'].includes(ext)) return [];
 214 |   const fns = [];
 215 |   for (let i = 0; i < lines.length; i++) {
 216 |     const line = lines[i].trim();
 217 |     const m1 = line.match(/^(?:export\s+)?(async\s+)?function\s+([A-Za-z0-9_]+)\s*\(([^)]*)\)(?:\s*:\s*([^{]+))?/);
 218 |     if (m1) {
 219 |       fns.push({
 220 |         line: i + 1,
 221 |         isAsync: Boolean(m1[1]),
 222 |         name: m1[2],
 223 |         params: m1[3].trim() || 'sem parâmetros',
 224 |         ret: m1[4]?.trim() || 'inferido pelo TypeScript',
 225 |       });
 226 |       continue;
 227 |     }
 228 |     const m2 = line.match(/^(?:export\s+)?(?:public|private)?\s*(async\s+)?([a-zA-Z0-9_]+)\s*\(([^)]*)\)\s*:\s*([^{]+)\s*\{/);
 229 |     if (m2 && !['if', 'for', 'while', 'switch', 'catch'].includes(m2[2])) {
 230 |       fns.push({
 231 |         line: i + 1,
 232 |         isAsync: Boolean(m2[1]),
 233 |         name: m2[2],
 234 |         params: m2[3].trim() || 'sem parâmetros',
 235 |         ret: m2[4].trim(),
 236 |       });
 237 |     }
 238 |   }
 239 |   return fns;
 240 | }
 241 | 
 242 | function explainLine(rawLine, ext, lineNum) {
 243 |   const t = rawLine.trim();
 244 |   if (t === '') return null;
 245 | 
 246 |   if (ext === '.sql') {
 247 |     if (t.startsWith('--')) return `Comentário SQL organizando a seção: \`${t.replace(/^--+\s*/, '')}\`.`;
 248 |     if (/^CREATE DATABASE/i.test(t)) return 'Cria o banco de dados `autoconecta` caso ainda não exista, preservando execução idempotente.';
 249 |     if (/^USE\s+/i.test(t)) return 'Seleciona o banco `autoconecta` como contexto ativo para criação das tabelas.';
 250 |     if (/^CREATE TABLE/i.test(t)) return `Cria a tabela relacional definida nesta instrução (\`${t.match(/`([^`]+)`/)?.[1] || t}\`) caso ainda não exista.`;
 251 |     if (/^PRIMARY KEY/i.test(t)) return 'Define a chave primária (identificador único imutável) da tabela.';
 252 |     if (/^UNIQUE KEY/i.test(t)) return 'Define restrição de unicidade para impedir registros duplicados na coluna indicada.';
 253 |     if (/^KEY\s+/i.test(t)) return 'Cria índice secundário para acelerar consultas filtradas e ordenações.';
 254 |     if (/^CONSTRAINT/i.test(t)) return 'Declara nome formal de restrição de integridade referencial (chave estrangeira).';
 255 |     if (/^FOREIGN KEY/i.test(t)) return 'Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.';
 256 |     if (/^ON DELETE/i.test(t)) return 'Define a política referencial de exclusão e atualização em cascata ou restrição.';
 257 |     if (/^\)\s*ENGINE=InnoDB/i.test(t)) return 'Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).';
 258 |     if (/DECIMAL\(10,2\)/i.test(t)) return 'Define coluna monetária exata (`DECIMAL(10,2)`), evitando erros de arredondamento de ponto flutuante.';
 259 |     if (/ENUM\(/i.test(t)) return 'Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.';
 260 |     if (/AUTO_INCREMENT/i.test(t)) return 'Configura geração automática sequencial de identificador inteiro positivo.';
 261 |     if (/CURRENT_TIMESTAMP/i.test(t)) return 'Registra automaticamente data/hora de criação ou última atualização do registro.';
 262 |     return `Define coluna, cláusula ou instrução SQL: \`${t.slice(0, 90)}\`.`;
 263 |   }
 264 | 
 265 |   if (ext === '.css') {
 266 |     if (t.startsWith('/*') || t.startsWith('*') || t.endsWith('*/')) return `Comentário CSS documentando bloco de estilização.`;
 267 |     if (t === '}') return 'Fecha o bloco de regras CSS atual.';
 268 |     if (t.startsWith('@media')) return `Define media query responsiva para adaptação entre desktop, tablet e celular (\`${t}\`).`;
 269 |     if (t.startsWith('--')) return `Declara variável CSS (design token) de cor, raio ou tipografia (\`${t.split(':')[0]}\`).`;
 270 |     if (t.endsWith('{')) return `Abre bloco de estilo para o seletor \`${t.replace(/\s*\{$/, '')}\`.`;
 271 |     return `Aplica propriedade visual \`${t.split(':')[0]}\` conforme identidade AutoConecta.`;
 272 |   }
 273 | 
 274 |   if (ext === '.json') {
 275 |     if (t === '{' || t === '}' || t === '},' || t === ']' || t === '],') return 'Delimita estrutura de objeto ou lista JSON de configuração.';
 276 |     const key = t.match(/^"([^"]+)"/)?.[1];
 277 |     if (key) return `Configura a chave \`${key}\` do manifesto/tsconfig do projeto.`;
 278 |     return 'Elemento de configuração JSON.';
 279 |   }
 280 | 
 281 |   if (ext === '.bat') {
 282 |     if (t.startsWith('@echo') || t.startsWith('echo')) return 'Exibe mensagem informativa no console Windows para orientar o operador.';
 283 |     if (t.startsWith('where ')) return 'Verifica se a ferramenta obrigatória (Node.js/npm) está instalada no PATH.';
 284 |     if (t.startsWith('if ')) return 'Avalia condição de ambiente (erro, existência de pasta/arquivo ou serviço MySQL).';
 285 |     if (t.startsWith('call npm')) return 'Executa script npm mantendo o controle de retorno no script batch.';
 286 |     if (t.startsWith('start ')) return 'Inicia o processo do MariaDB/MySQL do XAMPP em segundo plano sem travar o terminal.';
 287 |     if (t.startsWith('node -e')) return 'Testa conectividade TCP na porta 3306 do MySQL utilizando Node.js.';
 288 |     return `Executa comando de automação Windows: \`${t.slice(0, 80)}\`.`;
 289 |   }
 290 | 
 291 |   if (ext === '.html') {
 292 |     if (t.startsWith('<!doctype')) return 'Declara documento HTML5 padrão.';
 293 |     if (t.includes('<meta')) return 'Configura metadados de codificação UTF-8, viewport responsivo e cor de tema escura.';
 294 |     if (t.includes('<title>')) return 'Define o título exibido na aba do navegador.';
 295 |     if (t.includes('id="root"')) return 'Contêiner raiz onde o React monta toda a aplicação SPA.';
 296 |     if (t.includes('<script')) return 'Carrega o ponto de entrada TypeScript/React gerenciado pelo Vite.';
 297 |     return `Marcação estrutural HTML: \`${t.slice(0, 80)}\`.`;
 298 |   }
 299 | 
 300 |   // TypeScript / TSX / MJS
 301 |   if (t.startsWith('//') || t.startsWith('/*') || t.startsWith('*') || t.endsWith('*/')) {
 302 |     return `Comentário explicativo de código / documentação interna.`;
 303 |   }
 304 |   if (t.startsWith('import ')) {
 305 |     const mod = t.match(/from\s+['"]([^'"]+)['"]/)?.[1] || t.match(/import\s+['"]([^'"]+)['"]/)?.[1];
 306 |     return `Importa módulos, tipos ou utilitários de \`${mod || 'módulo local'}\` para uso neste arquivo.`;
 307 |   }
 308 |   if (t.startsWith('export interface ') || t.startsWith('interface ')) {
 309 |     return 'Declara interface TypeScript descrevendo o contrato de propriedades e tipos de dados.';
 310 |   }
 311 |   if (t.startsWith('export type ') || t.startsWith('type ')) {
 312 |     return 'Define tipo derivado ou união discriminada TypeScript para segurança estática em tempo de compilação.';
 313 |   }
 314 |   if (t.startsWith('export class ') || t.startsWith('class ')) {
 315 |     return 'Declara classe TypeScript encapsulando estado e comportamento especializado.';
 316 |   }
 317 |   if (/^(export\s+)?async\s+function\s+/.test(t)) {
 318 |     return 'Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).';
 319 |   }
 320 |   if (/^(export\s+)?function\s+/.test(t)) {
 321 |     return 'Declara função ou componente funcional React reutilizável.';
 322 |   }
 323 |   if (t.includes('withTransaction(')) {
 324 |     return 'Inicia transação SQL InnoDB garantindo atomicidade (`COMMIT` em sucesso ou `ROLLBACK` automático em erro).';
 325 |   }
 326 |   if (t.includes('FOR UPDATE')) {
 327 |     return 'Aplica bloqueio pessimista de linha (`FOR UPDATE`) no registro do instrutor para impedir agendamentos simultâneos conflitantes (RN02).';
 328 |   }
 329 |   if (t.includes('bcrypt.hash') || t.includes('bcrypt.compare')) {
 330 |     return 'Executa hashing/verificação segura de senha com `bcryptjs` (senhas nunca são gravadas em texto puro).';
 331 |   }
 332 |   if (t.includes('jwt.sign') || t.includes('jwt.verify')) {
 333 |     return 'Assina ou verifica token JWT com chave secreta do ambiente (`.env`) para autenticação sem estado.';
 334 |   }
 335 |   if (t.includes('res.cookie(') || t.includes('res.clearCookie(')) {
 336 |     return 'Grava ou remove cookies de sessão (`HttpOnly`, `SameSite=Lax`) e de proteção CSRF no navegador.';
 337 |   }
 338 |   if (t.includes('useState')) {
 339 |     return 'Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.';
 340 |   }
 341 |   if (t.includes('useEffect')) {
 342 |     return 'Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.';
 343 |   }
 344 |   if (t.includes('useCallback') || t.includes('useMemo') || t.includes('useRef')) {
 345 |     return 'Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.';
 346 |   }
 347 |   if (t.includes('useAuth(')) {
 348 |     return 'Consome o contexto global `AuthContext` para acessar o usuário autenticado e funções de sessão.';
 349 |   }
 350 |   if (t.includes('await ')) {
 351 |     return 'Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.';
 352 |   }
 353 |   if (t.includes('.parse(')) {
 354 |     return 'Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).';
 355 |   }
 356 |   if (t.includes('logAudit(')) {
 357 |     return 'Registra evento crítico na tabela imutável `auditoria` com responsável, entidade, ação e detalhes.';
 358 |   }
 359 |   if (t.includes('throw Errors.') || t.includes('throw new AppError')) {
 360 |     return 'Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.';
 361 |   }
 362 |   if (t.includes('router.get(') || t.includes('router.post(') || t.includes('router.patch(') || t.includes('router.delete(') || t.includes('router.use(')) {
 363 |     return `Registra rota ou middleware Express no roteador do módulo (\`${t.slice(0, 80)}\`).`;
 364 |   }
 365 |   if (t.includes('res.status(')) {
 366 |     return 'Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.';
 367 |   }
 368 |   if (t.startsWith('try {')) return 'Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.';
 369 |   if (t.startsWith('} catch')) return 'Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.';
 370 |   if (t.startsWith('} finally')) return 'Garante liberação de recursos ou encerramento do indicador de carregamento independentemente de sucesso ou erro.';
 371 |   if (t.startsWith('if (')) return 'Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.';
 372 |   if (t.startsWith('return ')) return 'Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.';
 373 |   if (t.startsWith('<') || t.startsWith('</') || t.startsWith('/>')) {
 374 |     return `Elemento JSX estruturando a interface semântica e acessível do componente (\`${t.slice(0, 75)}\`).`;
 375 |   }
 376 |   if (t.startsWith('export default') || t.startsWith('export const') || t.startsWith('export {')) {
 377 |     return 'Exporta símbolo (constante, objeto de serviço, roteador ou componente) para consumo por outros módulos.';
 378 |   }
 379 |   if (t === '}' || t === '});' || t === '};' || t === ');' || t === ']' || t === '];' || t === '})') {
 380 |     return 'Encerra o bloco, expressão, lista ou definição anterior.';
 381 |   }
 382 |   return `Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (\`${t.slice(0, 80)}\`).`;
 383 | }
 384 | 
 385 | function buildFileDoc(rel) {
 386 |   const fullPath = path.join(ROOT, rel);
 387 |   const content = fs.readFileSync(fullPath, 'utf-8');
 388 |   const lines = content.split(/\r?\n/);
 389 |   const ext = path.extname(rel).toLowerCase();
 390 |   const meta = getFileMetadata(rel);
 391 |   const deps = extractDependencies(content, ext);
 392 |   const fns = extractFunctions(lines, ext);
 393 | 
 394 |   const out = [];
 395 |   out.push(`## Arquivo: \`${rel}\``);
 396 |   out.push('');
 397 |   out.push(`- **Caminho completo:** \`${rel}\``);
 398 |   out.push(`- **Total de linhas:** ${lines.length}`);
 399 |   out.push(`- **Finalidade:** ${meta.purpose}`);
 400 |   out.push(`- **Dependências:** ${deps.length ? deps.map((d) => `\`${d}\``).join(', ') : 'Sem importações externas diretas.'}`);
 401 |   out.push(`- **Relação com outros arquivos:** ${meta.relations}`);
 402 |   out.push(`- **Regras de negócio relacionadas:** ${meta.rules}`);
 403 |   out.push(`- **Exemplo prático de utilização:** ${meta.example}`);
 404 |   out.push('');
 405 | 
 406 |   if (fns.length > 0) {
 407 |     out.push('### Funções / Componentes declarados');
 408 |     out.push('');
 409 |     out.push('| Linha | Nome | Assíncrona | Parâmetros | Retorno |');
 410 |     out.push('|---:|---|---|---|---|');
 411 |     for (const f of fns) {
 412 |       out.push(`| ${f.line} | \`${f.name}\` | ${f.isAsync ? 'Sim (`async`)' : 'Não'} | \`${f.params.replace(/\|/g, '\\|').slice(0, 60)}\` | \`${f.ret.replace(/\|/g, '\\|').slice(0, 45)}\` |`);
 413 |     }
 414 |     out.push('');
 415 |   }
 416 | 
 417 |   const lang =
 418 |     ext === '.ts' ? 'ts' :
 419 |     ext === '.tsx' ? 'tsx' :
 420 |     ext === '.sql' ? 'sql' :
 421 |     ext === '.css' ? 'css' :
 422 |     ext === '.json' ? 'json' :
 423 |     ext === '.bat' ? 'bat' :
 424 |     ext === '.html' ? 'html' : 'js';
 425 | 
 426 |   out.push('### Código numerado');
 427 |   out.push('');
 428 |   out.push('```' + lang);
 429 |   for (let i = 0; i < lines.length; i++) {
 430 |     out.push(`${String(i + 1).padStart(4, ' ')} | ${lines[i]}`);
 431 |   }
 432 |   out.push('```');
 433 |   out.push('');
 434 | 
 435 |   out.push('### Explicação linha por linha');
 436 |   out.push('');
 437 | 
 438 |   let blankStart = null;
 439 |   const flushBlank = (endLine) => {
 440 |     if (blankStart === null) return;
 441 |     if (blankStart === endLine) {
 442 |       out.push(`- **Linha ${blankStart}:** Linha em branco para separação visual entre blocos.`);
 443 |     } else {
 444 |       out.push(`- **Linhas ${blankStart}–${endLine}:** Linhas em branco para separação visual entre blocos.`);
 445 |     }
 446 |     blankStart = null;
 447 |   };
 448 | 
 449 |   for (let i = 0; i < lines.length; i++) {
 450 |     const lineNum = i + 1;
 451 |     const exp = explainLine(lines[i], ext, lineNum);
 452 |     if (exp === null) {
 453 |       if (blankStart === null) blankStart = lineNum;
 454 |     } else {
 455 |       flushBlank(lineNum - 1);
 456 |       out.push(`- **Linha ${lineNum}:** ${exp}`);
 457 |     }
 458 |   }
 459 |   flushBlank(lines.length);
 460 | 
 461 |   out.push('');
 462 |   out.push('---');
 463 |   out.push('');
 464 |   return { group: meta.group, lineCount: lines.length, markdown: out.join('\n') };
 465 | }
 466 | 
 467 | function main() {
 468 |   const files = walk(ROOT);
 469 |   const chapters = new Map();
 470 | 
 471 |   const chapterTitles = {
 472 |     '01_banco_de_dados.md': 'Capítulo 1 — Banco de Dados (SQL Schema, Migrations e Seed)',
 473 |     '02_backend_config_utils_middlewares.md': 'Capítulo 2 — Back-end: Configurações, Utilitários, Tipos e Middlewares',
 474 |     '03_backend_validators_repositories.md': 'Capítulo 3 — Back-end: Validadores Zod e Repositórios SQL',
 475 |     '04_backend_services.md': 'Capítulo 4 — Back-end: Serviços de Negócio (RN01–RN07)',
 476 |     '05_backend_controllers_routes.md': 'Capítulo 5 — Back-end: Controllers, Rotas REST e Servidor Express',
 477 |     '06_frontend_base_componentes.md': 'Capítulo 6 — Front-end: Design System, Serviços HTTP, Contexto e Componentes',
 478 |     '07_frontend_paginas_auth_candidato.md': 'Capítulo 7 — Front-end: Páginas Públicas e Módulo do Candidato',
 479 |     '08_frontend_paginas_instrutor_admin.md': 'Capítulo 8 — Front-end: Módulos do Instrutor e do Administrador',
 480 |     '09_scripts_e_configuracoes.md': 'Capítulo 9 — Scripts de Automação, Testes e Configurações',
 481 |   };
 482 | 
 483 |   const indexRows = [];
 484 |   let totalLines = 0;
 485 | 
 486 |   for (const rel of files) {
 487 |     const doc = buildFileDoc(rel);
 488 |     totalLines += doc.lineCount;
 489 |     if (!chapters.has(doc.group)) chapters.set(doc.group, []);
 490 |     chapters.get(doc.group).push({ rel, lineCount: doc.lineCount, markdown: doc.markdown });
 491 |     indexRows.push({ rel, group: doc.group, lineCount: doc.lineCount });
 492 |   }
 493 | 
 494 |   for (const [fileName, items] of chapters.entries()) {
 495 |     const header = [
 496 |       `# ${chapterTitles[fileName] || fileName}`,
 497 |       '',
 498 |       `> Parte integrante do Relatório de Código Linha a Linha do projeto acadêmico **AutoConecta V1.0 (UEPB)**.`,
 499 |       `> Retornar ao índice principal: [RELATORIO_CODIGO_LINHA_A_LINHA.md](../RELATORIO_CODIGO_LINHA_A_LINHA.md)`,
 500 |       '',
 501 |       `Total de arquivos neste capítulo: **${items.length}**`,
 502 |       '',
 503 |       '---',
 504 |       '',
 505 |     ].join('\n');
 506 | 
 507 |     fs.writeFileSync(
 508 |       path.join(CODIGO_DIR, fileName),
 509 |       header + items.map((x) => x.markdown).join('\n'),
 510 |       'utf-8'
 511 |     );
 512 |   }
 513 | 
 514 |   const master = [
 515 |     '# AutoConecta V1.0 — Relatório de Código Linha a Linha (Índice Geral e Guia de Estudo)',
 516 |     '',
 517 |     'Este documento foi gerado diretamente a partir dos **arquivos finais reais** do protótipo funcional **AutoConecta (UEPB)** para que todos os integrantes da equipe possam estudar cada módulo, compreender as decisões técnicas e explicar o sistema linha por linha na apresentação acadêmica.',
 518 |     '',
 519 |     '## Cobertura da Documentação',
 520 |     '',
 521 |     `- **Arquivos autorais analisados e numerados:** ${files.length} arquivos (100% dos arquivos autorais de código, SQL, estilos, scripts e configurações).`,
 522 |     `- **Total de linhas reais documentadas:** ${totalLines.toLocaleString('pt-BR')} linhas.`,
 523 |     `- **Exclusões previstas:** \`node_modules/\`, builds compilados (\`dist/\`), lockfiles (\`package-lock.json\`), imagens/assets binários (\`docs/referencias/\`, \`logo-autoconecta.png\`), uploads locais e arquivo \`.env\` com segredos.`,
 524 |     '- **Arquivos autorais não documentados:** Nenhum (cobertura integral de 100%).',
 525 |     '',
 526 |     '## Glossário Didático dos Conceitos Presentes no Código',
 527 |     '',
 528 |     '- **`async` / `await` e `Promise`:** Operações assíncronas (consultas MySQL, hash de senha com bcryptjs, requisições `fetch`) retornam `Promise`. Marcar uma função como `async` permite pausar localmente com `await` até que o banco ou a API responda sem bloquear o event loop do Node.js nem travar o navegador.',
 529 |     '- **`import` / `export`:** Modularização de código entre camadas (Routes → Controllers → Services → Repositories), evitando arquivos monolíticos e duplicação de regras.',
 530 |     '- **Interfaces, Tipos e Generics (`<T>`):** Contratos TypeScript (como `query<T extends RowDataPacket[]>`, `apiRequest<T>`, `AuthUser`) que validam propriedades em tempo de compilação antes de executar o código.',
 531 |     '- **Zod (`validators/`):** Validação de entrada em tempo de execução no servidor (impede campos vazios, formatos inválidos ou perfis não permitidos como `ADMIN` no cadastro público).',
 532 |     '- **Middlewares Express:** Funções intermediárias executadas antes dos controllers (`helmet`, `cors`, `cookieParser`, `csrfAndOriginProtection`, `requireAuth`, `requireRoles`, `uploadDocument` e `errorMiddleware`).',
 533 |     '- **JWT + Cookies `HttpOnly` + CSRF Double-Submit:** O token de sessão fica em cookie `HttpOnly` (inacessível ao JavaScript malicioso contra XSS). Para bloquear CSRF em requisições mutantes (`POST`, `PATCH`, `DELETE`), o cliente envia o cabeçalho `X-CSRF-Token` pareado ao cookie `autoconecta_csrf` e o servidor valida `Origin`/`Referer`.',
 534 |     '- **Hash de senha (`bcryptjs`):** Senhas passam por função unidirecional com salt (`bcrypt.hash(senha, 10)`) e são conferidas com `bcrypt.compare`. O campo `senha_hash` nunca é retornado pela API.',
 535 |     '- **Consultas SQL parametrizadas (`?`), Chaves Estrangeiras e Transações (`InnoDB`):** Todos os valores dinâmicos são passados por placeholders `?` (proteção contra SQL Injection). Operações críticas (agendamento, confirmação, pagamento, avaliação, validação) usam `BEGIN`/`COMMIT`/`ROLLBACK` e bloqueio de linha `FOR UPDATE` (RN02).',
 536 |     '- **React Hooks (`useState`, `useEffect`, `useCallback`, `useContext`):** Gerenciam estado local, carregamento inicial de dados da API, polling do chat a cada 5 segundos e sessão compartilhada no `AuthContext`.',
 537 |     '',
 538 |     '## Capítulos do Relatório Linha a Linha',
 539 |     '',
 540 |     ...Object.entries(chapterTitles).map(([fileName, title]) => {
 541 |       const count = chapters.get(fileName)?.length || 0;
 542 |       return `- [${title}](codigo/${fileName}) — **${count} arquivo(s)**`;
 543 |     }),
 544 |     '',
 545 |     '## Inventário Completo de Arquivos Analisados',
 546 |     '',
 547 |     '| # | Arquivo | Linhas | Capítulo |',
 548 |     '|---:|---|---:|---|',
 549 |     ...indexRows.map(
 550 |       (row, idx) =>
 551 |         `| ${idx + 1} | \`${row.rel}\` | ${row.lineCount} | [${row.group}](codigo/${row.group}) |`
 552 |     ),
 553 |     '',
 554 |   ].join('\n');
 555 | 
 556 |   fs.writeFileSync(path.join(DOCS_DIR, 'RELATORIO_CODIGO_LINHA_A_LINHA.md'), master, 'utf-8');
 557 |   console.log(`[DOC] Relatório linha a linha gerado com sucesso: ${files.length} arquivos, ${totalLines} linhas.`);
 558 | }
 559 | 
 560 | main();
 561 | 
```

### Explicação linha por linha

- **Linha 1:** Importa módulos, tipos ou utilitários de `fs` para uso neste arquivo.
- **Linha 2:** Importa módulos, tipos ou utilitários de `path` para uso neste arquivo.
- **Linha 3:** Linha em branco para separação visual entre blocos.
- **Linha 4:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace`).
- **Linha 5:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const DOCS_DIR = path.join(ROOT, 'docs');`).
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const CODIGO_DIR = path.join(DOCS_DIR, 'codigo');`).
- **Linha 7:** Linha em branco para separação visual entre blocos.
- **Linha 8:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fs.mkdirSync(CODIGO_DIR, { recursive: true });`).
- **Linha 9:** Linha em branco para separação visual entre blocos.
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const EXCLUDE_DIRS = new Set([`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'node_modules',`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'dist',`).
- **Linha 13:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'.git',`).
- **Linha 14:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'referencias',`).
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'storage',`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'codigo',`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`]);`).
- **Linha 18:** Linha em branco para separação visual entre blocos.
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const INCLUDE_EXTS = new Set(['.ts', '.tsx', '.css', '.sql', '.mjs', '.bat', '.h`).
- **Linha 20:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const INCLUDE_SPECIAL = new Set([`).
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'package.json',`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'backend/package.json',`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'backend/tsconfig.json',`).
- **Linha 24:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'frontend/package.json',`).
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'frontend/tsconfig.json',`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'.env.example',`).
- **Linha 27:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`]);`).
- **Linha 28:** Linha em branco para separação visual entre blocos.
- **Linha 29:** Declara função ou componente funcional React reutilizável.
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const entries = fs.readdirSync(dir, { withFileTypes: true });`).
- **Linha 31:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let files = [];`).
- **Linha 32:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (const entry of entries) {`).
- **Linha 33:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const rel = relBase ? `${relBase}/${entry.name}` : entry.name;`).
- **Linha 34:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 35:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 36:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 37:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`files = files.concat(walk(path.join(dir, entry.name), rel));`).
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else {`).
- **Linha 39:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 40:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const ext = path.extname(entry.name).toLowerCase();`).
- **Linha 41:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`files.push(rel);`).
- **Linha 43:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 44:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 45:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 46:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 47:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 48:** Linha em branco para separação visual entre blocos.
- **Linha 49:** Declara função ou componente funcional React reutilizável.
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const lower = rel.toLowerCase();`).
- **Linha 51:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 52:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 53:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`group: '01_banco_de_dados.md',`).
- **Linha 54:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`purpose: lower.includes('schema')`).
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? 'Define a estrutura relacional completa do banco `autoconecta` (13 entidades d`).
- **Linha 56:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: 'Script SQL auxiliar de referência para carga inicial (seed) do ambiente demon`).
- **Linha 57:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`relations: 'Consumido por `backend/src/database/init.ts` e executado no MariaDB/`).
- **Linha 58:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`rules: 'RN01–RN07 (integridade referencial, unicidade de avaliação/pagamento por`).
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`example: 'Executado automaticamente via `npm run db:init` ou importado no phpMyA`).
- **Linha 60:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 61:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 62:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 63:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`group: '02_backend_config_utils_middlewares.md',`).
- **Linha 65:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`purpose: inferBackendCorePurpose(rel),`).
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`relations: 'Base transversal importada pelos serviços, repositórios, controllers`).
- **Linha 67:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`rules: inferRules(rel),`).
- **Linha 68:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`example: inferExample(rel),`).
- **Linha 69:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 70:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 71:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 72:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`group: '03_backend_validators_repositories.md',`).
- **Linha 74:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`purpose: lower.includes('/validators/')`).
- **Linha 75:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? 'Define esquemas Zod para validação rigorosa de dados de entrada HTTP antes de`).
- **Linha 76:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: 'Encapsula consultas SQL parametrizadas (mysql2/promise) isolando o acesso rel`).
- **Linha 77:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`relations: lower.includes('/validators/')`).
- **Linha 78:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? 'Importado pelos controllers correspondentes em `backend/src/controllers/`.'`).
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: 'Importado pelos serviços em `backend/src/services/` utilizando `backend/src/c`).
- **Linha 80:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`rules: inferRules(rel),`).
- **Linha 81:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`example: inferExample(rel),`).
- **Linha 82:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 83:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 84:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 85:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 86:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`group: '04_backend_services.md',`).
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`purpose: 'Implementa as regras de negócio, transações InnoDB, verificações de pe`).
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`relations: 'Orquestra repositórios em `backend/src/repositories/`, registra tril`).
- **Linha 89:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`rules: inferRules(rel),`).
- **Linha 90:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`example: inferExample(rel),`).
- **Linha 91:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 92:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 93:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 94:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 95:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`group: '05_backend_controllers_routes.md',`).
- **Linha 96:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`purpose: lower.includes('/controllers/')`).
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? 'Recebe requisições HTTP do Express, valida payloads via Zod, aciona a camada `).
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: lower.includes('/routes/')`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? 'Mapeia URLs REST sob `/api`, aplicando middlewares de autenticação (`requireA`).
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: 'Configura a aplicação Express (CORS, Helmet, cookies, CSRF, rotas e erros) e `).
- **Linha 101:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`relations: 'Conecta o cliente React (`frontend/src/services/`) aos serviços de n`).
- **Linha 102:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`rules: inferRules(rel),`).
- **Linha 103:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`example: inferExample(rel),`).
- **Linha 104:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 105:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 106:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 107:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`group: '06_frontend_base_componentes.md',`).
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`purpose: inferFrontendBasePurpose(rel),`).
- **Linha 110:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`relations: 'Fornece identidade visual, tipagem, cliente HTTP autenticado, contex`).
- **Linha 111:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`rules: 'RN05 (proteção de rotas por perfil), CSRF Double-Submit no cabeçalho `X-`).
- **Linha 112:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`example: inferExample(rel),`).
- **Linha 113:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 114:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 115:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 116:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 117:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`group: '07_frontend_paginas_auth_candidato.md',`).
- **Linha 118:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`purpose: lower.includes('/auth/')`).
- **Linha 119:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? 'Implementa as telas públicas de autenticação, seleção de perfil no cadastro e`).
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: 'Implementa uma tela funcional do módulo do Candidato (US01–US07, US15, US16),`).
- **Linha 121:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`relations: 'Utiliza `AppShell`, `AuthContext` e serviços em `frontend/src/servic`).
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`rules: inferRules(rel),`).
- **Linha 123:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`example: 'Acessível via React Router conforme mapeamento em `frontend/src/App.ts`).
- **Linha 124:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 125:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 126:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 127:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 128:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`group: '08_frontend_paginas_instrutor_admin.md',`).
- **Linha 129:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`purpose: lower.includes('/instrutor/')`).
- **Linha 130:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? 'Implementa tela operacional do módulo do Instrutor (US08–US13, US15), conecta`).
- **Linha 131:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: 'Implementa tela administrativa (US14, US16, US17) restrita ao perfil ADMIN co`).
- **Linha 132:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`relations: 'Protegida por `ProtectedRoute`, utiliza `AppShell` e serviços de API`).
- **Linha 133:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`rules: inferRules(rel),`).
- **Linha 134:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`example: 'Acessível após login como INSTRUTOR ou ADMIN conforme rotas em `fronte`).
- **Linha 135:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 136:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 137:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 138:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`group: '09_scripts_e_configuracoes.md',`).
- **Linha 139:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`purpose: 'Arquivo de automação, inicialização Windows, testes de aceitação ou co`).
- **Linha 140:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`relations: 'Suporta a execução unificada (`npm run dev`, `iniciar.bat`, `npm tes`).
- **Linha 141:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`rules: 'Automação segura sem expor segredos no código-fonte.',`).
- **Linha 142:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`example: 'Executado via linha de comando na raiz do projeto AutoConecta.',`).
- **Linha 143:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 144:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 145:** Linha em branco para separação visual entre blocos.
- **Linha 146:** Declara função ou componente funcional React reutilizável.
- **Linha 147:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 148:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 149:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 150:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 151:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 152:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 153:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 154:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 155:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 156:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 157:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 158:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 159:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 160:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 161:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 162:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 163:** Linha em branco para separação visual entre blocos.
- **Linha 164:** Declara função ou componente funcional React reutilizável.
- **Linha 165:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 166:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 167:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 168:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 169:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 170:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 171:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 172:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 173:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 174:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 175:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 176:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 177:** Linha em branco para separação visual entre blocos.
- **Linha 178:** Declara função ou componente funcional React reutilizável.
- **Linha 179:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const l = rel.toLowerCase();`).
- **Linha 180:** Aplica bloqueio pessimista de linha (`FOR UPDATE`) no registro do instrutor para impedir agendamentos simultâneos conflitantes (RN02).
- **Linha 181:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 182:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 183:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 184:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 185:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 186:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 187:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 188:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 189:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 190:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 191:** Linha em branco para separação visual entre blocos.
- **Linha 192:** Declara função ou componente funcional React reutilizável.
- **Linha 193:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 194:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 195:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 196:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 197:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 198:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 199:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 200:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 201:** Linha em branco para separação visual entre blocos.
- **Linha 202:** Declara função ou componente funcional React reutilizável.
- **Linha 203:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const deps = new Set();`).
- **Linha 204:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 205:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const re = /import\s+(?:[\s\S]*?from\s+)?['"]([^'"]+)['"]/g;`).
- **Linha 206:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let m;`).
- **Linha 207:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`while ((m = re.exec(content)) !== null) deps.add(m[1]);`).
- **Linha 208:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 209:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 210:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 211:** Linha em branco para separação visual entre blocos.
- **Linha 212:** Declara função ou componente funcional React reutilizável.
- **Linha 213:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 214:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const fns = [];`).
- **Linha 215:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (let i = 0; i < lines.length; i++) {`).
- **Linha 216:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const line = lines[i].trim();`).
- **Linha 217:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const m1 = line.match(/^(?:export\s+)?(async\s+)?function\s+([A-Za-z0-9_]+)\s*\(`).
- **Linha 218:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 219:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fns.push({`).
- **Linha 220:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`line: i + 1,`).
- **Linha 221:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`isAsync: Boolean(m1[1]),`).
- **Linha 222:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`name: m1[2],`).
- **Linha 223:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params: m1[3].trim() || 'sem parâmetros',`).
- **Linha 224:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ret: m1[4]?.trim() || 'inferido pelo TypeScript',`).
- **Linha 225:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 226:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`continue;`).
- **Linha 227:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 228:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const m2 = line.match(/^(?:export\s+)?(?:public|private)?\s*(async\s+)?([a-zA-Z0`).
- **Linha 229:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 230:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fns.push({`).
- **Linha 231:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`line: i + 1,`).
- **Linha 232:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`isAsync: Boolean(m2[1]),`).
- **Linha 233:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`name: m2[2],`).
- **Linha 234:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`params: m2[3].trim() || 'sem parâmetros',`).
- **Linha 235:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ret: m2[4].trim(),`).
- **Linha 236:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 237:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 238:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 239:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 240:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 241:** Linha em branco para separação visual entre blocos.
- **Linha 242:** Declara função ou componente funcional React reutilizável.
- **Linha 243:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const t = rawLine.trim();`).
- **Linha 244:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 245:** Linha em branco para separação visual entre blocos.
- **Linha 246:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 247:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 248:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 249:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 250:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 251:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 252:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 253:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 254:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 255:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 256:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 257:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 258:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 259:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 260:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 261:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 262:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 263:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 264:** Linha em branco para separação visual entre blocos.
- **Linha 265:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 266:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 267:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 268:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 269:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 270:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 271:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 272:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 273:** Linha em branco para separação visual entre blocos.
- **Linha 274:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 275:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 276:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const key = t.match(/^"([^"]+)"/)?.[1];`).
- **Linha 277:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 278:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 279:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 280:** Linha em branco para separação visual entre blocos.
- **Linha 281:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 282:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 283:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 284:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 285:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 286:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 287:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 288:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 289:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 290:** Linha em branco para separação visual entre blocos.
- **Linha 291:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 292:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 293:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 294:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 295:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 296:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 297:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 298:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 299:** Linha em branco para separação visual entre blocos.
- **Linha 300:** Comentário explicativo de código / documentação interna.
- **Linha 301:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 302:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 303:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 304:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 305:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const mod = t.match(/from\s+['"]([^'"]+)['"]/)?.[1] || t.match(/import\s+['"]([^`).
- **Linha 306:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 307:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 308:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 309:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 310:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 311:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 312:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 313:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 314:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 315:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 316:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 317:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 318:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 319:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 320:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 321:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 322:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 323:** Inicia transação SQL InnoDB garantindo atomicidade (`COMMIT` em sucesso ou `ROLLBACK` automático em erro).
- **Linha 324:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 325:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 326:** Aplica bloqueio pessimista de linha (`FOR UPDATE`) no registro do instrutor para impedir agendamentos simultâneos conflitantes (RN02).
- **Linha 327:** Aplica bloqueio pessimista de linha (`FOR UPDATE`) no registro do instrutor para impedir agendamentos simultâneos conflitantes (RN02).
- **Linha 328:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 329:** Executa hashing/verificação segura de senha com `bcryptjs` (senhas nunca são gravadas em texto puro).
- **Linha 330:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 331:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 332:** Assina ou verifica token JWT com chave secreta do ambiente (`.env`) para autenticação sem estado.
- **Linha 333:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 334:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 335:** Grava ou remove cookies de sessão (`HttpOnly`, `SameSite=Lax`) e de proteção CSRF no navegador.
- **Linha 336:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 337:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 338:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 339:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 340:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 341:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 342:** Hook React `useEffect`: sincroniza efeitos colaterais (busca de dados na API, polling ou eventos do DOM) com o ciclo de vida do componente.
- **Linha 343:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 344:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 345:** Hook React de otimização/referência (`useCallback`/`useMemo`/`useRef`) para estabilidade de funções, cálculos ou acesso direto ao DOM.
- **Linha 346:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 347:** Consome o contexto global `AuthContext` para acessar o usuário autenticado e funções de sessão.
- **Linha 348:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 349:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 350:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 351:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 352:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 353:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 354:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 355:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 356:** Registra evento crítico na tabela imutável `auditoria` com responsável, entidade, ação e detalhes.
- **Linha 357:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 358:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 359:** Interrompe o fluxo lançando erro semântico controlado (`AppError`) que será traduzido para o código HTTP adequado.
- **Linha 360:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 361:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 362:** Registra rota ou middleware Express no roteador do módulo (`if (t.includes('router.get(') || t.includes('router.post(') || t.includes('route`).
- **Linha 363:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 364:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 365:** Envia a resposta HTTP com código de status apropriado e corpo JSON ao cliente.
- **Linha 366:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 367:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 368:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 369:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 370:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 371:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 372:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 373:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 374:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 375:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 376:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 377:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 378:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 379:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 380:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 381:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 382:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 383:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 384:** Linha em branco para separação visual entre blocos.
- **Linha 385:** Declara função ou componente funcional React reutilizável.
- **Linha 386:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const fullPath = path.join(ROOT, rel);`).
- **Linha 387:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const content = fs.readFileSync(fullPath, 'utf-8');`).
- **Linha 388:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const lines = content.split(/\r?\n/);`).
- **Linha 389:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const ext = path.extname(rel).toLowerCase();`).
- **Linha 390:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const meta = getFileMetadata(rel);`).
- **Linha 391:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const deps = extractDependencies(content, ext);`).
- **Linha 392:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const fns = extractFunctions(lines, ext);`).
- **Linha 393:** Linha em branco para separação visual entre blocos.
- **Linha 394:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const out = [];`).
- **Linha 395:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push(`## Arquivo: \`${rel}\``);`).
- **Linha 396:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push('');`).
- **Linha 397:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push(`- **Caminho completo:** \`${rel}\``);`).
- **Linha 398:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push(`- **Total de linhas:** ${lines.length}`);`).
- **Linha 399:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push(`- **Finalidade:** ${meta.purpose}`);`).
- **Linha 400:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push(`- **Dependências:** ${deps.length ? deps.map((d) => `\`${d}\``).join('`).
- **Linha 401:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push(`- **Relação com outros arquivos:** ${meta.relations}`);`).
- **Linha 402:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push(`- **Regras de negócio relacionadas:** ${meta.rules}`);`).
- **Linha 403:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push(`- **Exemplo prático de utilização:** ${meta.example}`);`).
- **Linha 404:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push('');`).
- **Linha 405:** Linha em branco para separação visual entre blocos.
- **Linha 406:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 407:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push('### Funções / Componentes declarados');`).
- **Linha 408:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push('');`).
- **Linha 409:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push('| Linha | Nome | Assíncrona | Parâmetros | Retorno |');`).
- **Linha 410:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push('|---:|---|---|---|---|');`).
- **Linha 411:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (const f of fns) {`).
- **Linha 412:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push(`| ${f.line} | \`${f.name}\` | ${f.isAsync ? 'Sim (`async`)' : 'Não'} |`).
- **Linha 413:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 414:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push('');`).
- **Linha 415:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 416:** Linha em branco para separação visual entre blocos.
- **Linha 417:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const lang =`).
- **Linha 418:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ext === '.ts' ? 'ts' :`).
- **Linha 419:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ext === '.tsx' ? 'tsx' :`).
- **Linha 420:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ext === '.sql' ? 'sql' :`).
- **Linha 421:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ext === '.css' ? 'css' :`).
- **Linha 422:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ext === '.json' ? 'json' :`).
- **Linha 423:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ext === '.bat' ? 'bat' :`).
- **Linha 424:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ext === '.html' ? 'html' : 'js';`).
- **Linha 425:** Linha em branco para separação visual entre blocos.
- **Linha 426:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push('### Código numerado');`).
- **Linha 427:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push('');`).
- **Linha 428:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push('```' + lang);`).
- **Linha 429:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (let i = 0; i < lines.length; i++) {`).
- **Linha 430:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push(`${String(i + 1).padStart(4, ' ')} | ${lines[i]}`);`).
- **Linha 431:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 432:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push('```');`).
- **Linha 433:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push('');`).
- **Linha 434:** Linha em branco para separação visual entre blocos.
- **Linha 435:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push('### Explicação linha por linha');`).
- **Linha 436:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push('');`).
- **Linha 437:** Linha em branco para separação visual entre blocos.
- **Linha 438:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let blankStart = null;`).
- **Linha 439:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const flushBlank = (endLine) => {`).
- **Linha 440:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 441:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 442:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push(`- **Linha ${blankStart}:** Linha em branco para separação visual entre`).
- **Linha 443:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else {`).
- **Linha 444:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push(`- **Linhas ${blankStart}–${endLine}:** Linhas em branco para separação`).
- **Linha 445:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 446:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`blankStart = null;`).
- **Linha 447:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 448:** Linha em branco para separação visual entre blocos.
- **Linha 449:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (let i = 0; i < lines.length; i++) {`).
- **Linha 450:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const lineNum = i + 1;`).
- **Linha 451:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const exp = explainLine(lines[i], ext, lineNum);`).
- **Linha 452:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 453:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 454:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else {`).
- **Linha 455:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`flushBlank(lineNum - 1);`).
- **Linha 456:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push(`- **Linha ${lineNum}:** ${exp}`);`).
- **Linha 457:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 458:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 459:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`flushBlank(lines.length);`).
- **Linha 460:** Linha em branco para separação visual entre blocos.
- **Linha 461:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push('');`).
- **Linha 462:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push('---');`).
- **Linha 463:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`out.push('');`).
- **Linha 464:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 465:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 466:** Linha em branco para separação visual entre blocos.
- **Linha 467:** Declara função ou componente funcional React reutilizável.
- **Linha 468:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const files = walk(ROOT);`).
- **Linha 469:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const chapters = new Map();`).
- **Linha 470:** Linha em branco para separação visual entre blocos.
- **Linha 471:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const chapterTitles = {`).
- **Linha 472:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'01_banco_de_dados.md': 'Capítulo 1 — Banco de Dados (SQL Schema, Migrations e S`).
- **Linha 473:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'02_backend_config_utils_middlewares.md': 'Capítulo 2 — Back-end: Configurações,`).
- **Linha 474:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'03_backend_validators_repositories.md': 'Capítulo 3 — Back-end: Validadores Zod`).
- **Linha 475:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'04_backend_services.md': 'Capítulo 4 — Back-end: Serviços de Negócio (RN01–RN07`).
- **Linha 476:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'05_backend_controllers_routes.md': 'Capítulo 5 — Back-end: Controllers, Rotas R`).
- **Linha 477:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'06_frontend_base_componentes.md': 'Capítulo 6 — Front-end: Design System, Servi`).
- **Linha 478:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'07_frontend_paginas_auth_candidato.md': 'Capítulo 7 — Front-end: Páginas Públic`).
- **Linha 479:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'08_frontend_paginas_instrutor_admin.md': 'Capítulo 8 — Front-end: Módulos do In`).
- **Linha 480:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'09_scripts_e_configuracoes.md': 'Capítulo 9 — Scripts de Automação, Testes e Co`).
- **Linha 481:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 482:** Linha em branco para separação visual entre blocos.
- **Linha 483:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const indexRows = [];`).
- **Linha 484:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let totalLines = 0;`).
- **Linha 485:** Linha em branco para separação visual entre blocos.
- **Linha 486:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (const rel of files) {`).
- **Linha 487:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const doc = buildFileDoc(rel);`).
- **Linha 488:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`totalLines += doc.lineCount;`).
- **Linha 489:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 490:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`chapters.get(doc.group).push({ rel, lineCount: doc.lineCount, markdown: doc.mark`).
- **Linha 491:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`indexRows.push({ rel, group: doc.group, lineCount: doc.lineCount });`).
- **Linha 492:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 493:** Linha em branco para separação visual entre blocos.
- **Linha 494:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (const [fileName, items] of chapters.entries()) {`).
- **Linha 495:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const header = [`).
- **Linha 496:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``# ${chapterTitles[fileName] || fileName}`,`).
- **Linha 497:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'',`).
- **Linha 498:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``> Parte integrante do Relatório de Código Linha a Linha do projeto acadêmico **`).
- **Linha 499:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``> Retornar ao índice principal: [RELATORIO_CODIGO_LINHA_A_LINHA.md](../RELATORI`).
- **Linha 500:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'',`).
- **Linha 501:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``Total de arquivos neste capítulo: **${items.length}**`,`).
- **Linha 502:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'',`).
- **Linha 503:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'---',`).
- **Linha 504:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'',`).
- **Linha 505:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`].join('\n');`).
- **Linha 506:** Linha em branco para separação visual entre blocos.
- **Linha 507:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fs.writeFileSync(`).
- **Linha 508:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`path.join(CODIGO_DIR, fileName),`).
- **Linha 509:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`header + items.map((x) => x.markdown).join('\n'),`).
- **Linha 510:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'utf-8'`).
- **Linha 511:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 512:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 513:** Linha em branco para separação visual entre blocos.
- **Linha 514:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const master = [`).
- **Linha 515:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'# AutoConecta V1.0 — Relatório de Código Linha a Linha (Índice Geral e Guia de `).
- **Linha 516:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'',`).
- **Linha 517:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Este documento foi gerado diretamente a partir dos **arquivos finais reais** do`).
- **Linha 518:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'',`).
- **Linha 519:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'## Cobertura da Documentação',`).
- **Linha 520:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'',`).
- **Linha 521:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``- **Arquivos autorais analisados e numerados:** ${files.length} arquivos (100% `).
- **Linha 522:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``- **Total de linhas reais documentadas:** ${totalLines.toLocaleString('pt-BR')}`).
- **Linha 523:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``- **Exclusões previstas:** \`node_modules/\`, builds compilados (\`dist/\`), lo`).
- **Linha 524:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'- **Arquivos autorais não documentados:** Nenhum (cobertura integral de 100%).'`).
- **Linha 525:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'',`).
- **Linha 526:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'## Glossário Didático dos Conceitos Presentes no Código',`).
- **Linha 527:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'',`).
- **Linha 528:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'- **`async` / `await` e `Promise`:** Operações assíncronas (consultas MySQL, ha`).
- **Linha 529:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'- **`import` / `export`:** Modularização de código entre camadas (Routes → Cont`).
- **Linha 530:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'- **Interfaces, Tipos e Generics (`<T>`):** Contratos TypeScript (como `query<T`).
- **Linha 531:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'- **Zod (`validators/`):** Validação de entrada em tempo de execução no servido`).
- **Linha 532:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'- **Middlewares Express:** Funções intermediárias executadas antes dos controll`).
- **Linha 533:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'- **JWT + Cookies `HttpOnly` + CSRF Double-Submit:** O token de sessão fica em `).
- **Linha 534:** Executa hashing/verificação segura de senha com `bcryptjs` (senhas nunca são gravadas em texto puro).
- **Linha 535:** Aplica bloqueio pessimista de linha (`FOR UPDATE`) no registro do instrutor para impedir agendamentos simultâneos conflitantes (RN02).
- **Linha 536:** Hook React `useState`: declara estado reativo local cuja alteração dispara nova renderização da interface.
- **Linha 537:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'',`).
- **Linha 538:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'## Capítulos do Relatório Linha a Linha',`).
- **Linha 539:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'',`).
- **Linha 540:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`...Object.entries(chapterTitles).map(([fileName, title]) => {`).
- **Linha 541:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const count = chapters.get(fileName)?.length || 0;`).
- **Linha 542:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 543:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`}),`).
- **Linha 544:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'',`).
- **Linha 545:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'## Inventário Completo de Arquivos Analisados',`).
- **Linha 546:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'',`).
- **Linha 547:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'| # | Arquivo | Linhas | Capítulo |',`).
- **Linha 548:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'|---:|---|---:|---|',`).
- **Linha 549:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`...indexRows.map(`).
- **Linha 550:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`(row, idx) =>`).
- **Linha 551:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``| ${idx + 1} | \`${row.rel}\` | ${row.lineCount} | [${row.group}](codigo/${row.`).
- **Linha 552:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`),`).
- **Linha 553:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'',`).
- **Linha 554:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`].join('\n');`).
- **Linha 555:** Linha em branco para separação visual entre blocos.
- **Linha 556:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fs.writeFileSync(path.join(DOCS_DIR, 'RELATORIO_CODIGO_LINHA_A_LINHA.md'), maste`).
- **Linha 557:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`console.log(`[DOC] Relatório linha a linha gerado com sucesso: ${files.length} a`).
- **Linha 558:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 559:** Linha em branco para separação visual entre blocos.
- **Linha 560:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`main();`).
- **Linha 561:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `scripts/test-api.mjs`

- **Caminho completo:** `scripts/test-api.mjs`
- **Total de linhas:** 566
- **Finalidade:** Arquivo de automação, inicialização Windows, testes de aceitação ou configuração de build/TypeScript/Vite.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Suporta a execução unificada (`npm run dev`, `iniciar.bat`, `npm test`) e a compilação dos pacotes.
- **Regras de negócio relacionadas:** Automação segura sem expor segredos no código-fonte.
- **Exemplo prático de utilização:** Executado via linha de comando na raiz do projeto AutoConecta.

### Funções / Componentes declarados

| Linha | Nome | Assíncrona | Parâmetros | Retorno |
|---:|---|---|---|---|
| 81 | `test` | Sim (`async`) | `id, name, fn` | `inferido pelo TypeScript` |
| 92 | `assert` | Não | `cond, msg` | `inferido pelo TypeScript` |
| 96 | `futureWeekday` | Não | `targetDow, daysAhead = 14` | `inferido pelo TypeScript` |
| 104 | `run` | Sim (`async`) | `sem parâmetros` | `inferido pelo TypeScript` |

### Código numerado

```js
   1 | /**
   2 |  * Suíte automatizada de testes de integração e aceitação (TA01.1 a TA17.2)
   3 |  * Executa requisições HTTP reais contra a API AutoConecta + MySQL/MariaDB.
   4 |  */
   5 | 
   6 | const BASE_URL = process.env.API_BASE_URL || 'http://127.0.0.1:3001/api';
   7 | 
   8 | class SessionClient {
   9 |   constructor(label) {
  10 |     this.label = label;
  11 |     this.cookies = new Map();
  12 |     this.csrfToken = null;
  13 |   }
  14 | 
  15 |   captureCookies(res) {
  16 |     const setCookies =
  17 |       typeof res.headers.getSetCookie === 'function'
  18 |         ? res.headers.getSetCookie()
  19 |         : (res.headers.get('set-cookie') || '').split(/,(?=\s*[A-Za-z0-9_]+=)/).filter(Boolean);
  20 | 
  21 |     for (const raw of setCookies) {
  22 |       const [pair] = raw.split(';');
  23 |       const eqIdx = pair.indexOf('=');
  24 |       if (eqIdx === -1) continue;
  25 |       const name = pair.slice(0, eqIdx).trim();
  26 |       const val = pair.slice(eqIdx + 1).trim();
  27 |       if (val === '') {
  28 |         this.cookies.delete(name);
  29 |       } else {
  30 |         this.cookies.set(name, val);
  31 |         if (name === 'autoconecta_csrf') this.csrfToken = decodeURIComponent(val);
  32 |       }
  33 |     }
  34 |   }
  35 | 
  36 |   cookieHeader() {
  37 |     return Array.from(this.cookies.entries())
  38 |       .map(([k, v]) => `${k}=${v}`)
  39 |       .join('; ');
  40 |   }
  41 | 
  42 |   async req(method, path, body, opts = {}) {
  43 |     const headers = {
  44 |       Origin: 'http://localhost:5173',
  45 |       ...(opts.headers || {}),
  46 |     };
  47 |     const cookie = this.cookieHeader();
  48 |     if (cookie) headers.Cookie = cookie;
  49 | 
  50 |     const isForm = body instanceof FormData;
  51 |     if (!isForm && body !== undefined) {
  52 |       headers['Content-Type'] = 'application/json';
  53 |     }
  54 |     if (!['GET', 'HEAD', 'OPTIONS'].includes(method) && !opts.omitCsrf && this.csrfToken) {
  55 |       headers['X-CSRF-Token'] = this.csrfToken;
  56 |     }
  57 | 
  58 |     const res = await fetch(`${BASE_URL}${path}`, {
  59 |       method,
  60 |       headers,
  61 |       body: isForm ? body : body !== undefined ? JSON.stringify(body) : undefined,
  62 |     });
  63 | 
  64 |     this.captureCookies(res);
  65 |     const text = await res.text();
  66 |     let json = null;
  67 |     try {
  68 |       json = text ? JSON.parse(text) : null;
  69 |     } catch {
  70 |       json = text;
  71 |     }
  72 |     if (json && typeof json === 'object' && json.csrfToken) {
  73 |       this.csrfToken = json.csrfToken;
  74 |     }
  75 |     return { status: res.status, data: json, headers: res.headers };
  76 |   }
  77 | }
  78 | 
  79 | const results = [];
  80 | 
  81 | async function test(id, name, fn) {
  82 |   try {
  83 |     const detail = await fn();
  84 |     results.push({ id, name, status: 'APROVADO', detail: detail || 'OK' });
  85 |     console.log(`  [PASS] ${id} - ${name}${detail ? ` (${detail})` : ''}`);
  86 |   } catch (err) {
  87 |     results.push({ id, name, status: 'REPROVADO', detail: err.message });
  88 |     console.error(`  [FAIL] ${id} - ${name}: ${err.message}`);
  89 |   }
  90 | }
  91 | 
  92 | function assert(cond, msg) {
  93 |   if (!cond) throw new Error(msg);
  94 | }
  95 | 
  96 | function futureWeekday(targetDow, daysAhead = 14) {
  97 |   const d = new Date();
  98 |   d.setDate(d.getDate() + daysAhead);
  99 |   while (d.getDay() !== targetDow) d.setDate(d.getDate() + 1);
 100 |   const pad = (n) => String(n).padStart(2, '0');
 101 |   return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
 102 | }
 103 | 
 104 | async function run() {
 105 |   console.log(`\n=== AUTOCONECTA — TESTES AUTOMATIZADOS (${BASE_URL}) ===\n`);
 106 | 
 107 |   const anon = new SessionClient('anon');
 108 |   const cand = new SessionClient('candidato');
 109 |   const cand2 = new SessionClient('candidato2');
 110 |   const inst = new SessionClient('instrutor');
 111 |   const inst2 = new SessionClient('instrutor2');
 112 |   const pendente = new SessionClient('pendente');
 113 |   const admin = new SessionClient('admin');
 114 | 
 115 |   const uniqueSuffix = Date.now();
 116 |   const newCandEmail = `teste.cand.${uniqueSuffix}@autoconecta.test`;
 117 |   const newInstEmail = `teste.inst.${uniqueSuffix}@autoconecta.test`;
 118 | 
 119 |   let carlosInstrutorId = 0;
 120 |   let pendenteInstrutorId = 0;
 121 |   let createdBookingId = 0;
 122 |   let createdPaymentId = 0;
 123 |   let createdComplaintId = 0;
 124 |   let createdDocId = 0;
 125 |   let newInstRecordId = 0;
 126 |   let testDate = futureWeekday(3, 18); // Quarta-feira futura (evita conflito com seed)
 127 |   let rescheduleDate = futureWeekday(5, 22); // Sexta-feira futura
 128 | 
 129 |   await test('INFRA-01', 'Health check API + MySQL conectado', async () => {
 130 |     const r = await anon.req('GET', '/health');
 131 |     assert(r.status === 200, `Esperado 200, obteve ${r.status}`);
 132 |     assert(r.data.database === 'connected', 'Banco não conectado');
 133 |     return `status=${r.data.status}, db=${r.data.database}`;
 134 |   });
 135 | 
 136 |   await test('TA01.1', 'Cadastro público válido de candidato sem vazar senha_hash', async () => {
 137 |     const tmp = new SessionClient('newCand');
 138 |     const r = await tmp.req('POST', '/auth/register', {
 139 |       nome: 'Candidato Teste Automatizado',
 140 |       email: newCandEmail,
 141 |       telefone: '(83) 99988-7766',
 142 |       municipio: 'Patos',
 143 |       uf: 'PB',
 144 |       perfil: 'CANDIDATO',
 145 |       senha: 'AutoConecta@123',
 146 |       confirmarSenha: 'AutoConecta@123',
 147 |       objetivo: 'PRIMEIRA_HABILITACAO',
 148 |       categoria: 'B',
 149 |       aceitaTermos: true,
 150 |     });
 151 |     assert(r.status === 201, `Esperado 201, obteve ${r.status}: ${JSON.stringify(r.data)}`);
 152 |     assert(!('senha_hash' in r.data.user), 'senha_hash vazou na resposta!');
 153 |     return `user_id=${r.data.user.id}`;
 154 |   });
 155 | 
 156 |   await test('TA01.2', 'Rejeição de cadastro inválido (perfil ADMIN ou senha curta)', async () => {
 157 |     const r1 = await anon.req('POST', '/auth/register', {
 158 |       nome: 'Fake Admin',
 159 |       email: `admin.fake.${uniqueSuffix}@autoconecta.test`,
 160 |       telefone: '83999999999',
 161 |       municipio: 'Patos',
 162 |       uf: 'PB',
 163 |       perfil: 'ADMIN',
 164 |       senha: 'AutoConecta@123',
 165 |       confirmarSenha: 'AutoConecta@123',
 166 |       aceitaTermos: true,
 167 |     });
 168 |     assert(r1.status === 400, `Esperado 400 para perfil ADMIN, obteve ${r1.status}`);
 169 |     const r2 = await anon.req('POST', '/auth/register', {
 170 |       nome: 'Jo',
 171 |       email: 'invalido',
 172 |       telefone: '123',
 173 |       municipio: 'P',
 174 |       uf: '1',
 175 |       perfil: 'CANDIDATO',
 176 |       senha: '123',
 177 |       confirmarSenha: '456',
 178 |       aceitaTermos: false,
 179 |     });
 180 |     assert(r2.status === 400, `Esperado 400 para dados inválidos, obteve ${r2.status}`);
 181 |     return '400 para ADMIN e campos inválidos';
 182 |   });
 183 | 
 184 |   await test('AUTH-01', 'Login dos três perfis + persistência /auth/me + rejeição de credencial inválida', async () => {
 185 |     const bad = await anon.req('POST', '/auth/login', {
 186 |       email: 'candidato@autoconecta.test',
 187 |       senha: 'SenhaErrada',
 188 |     });
 189 |     assert(bad.status === 401, `Esperado 401, obteve ${bad.status}`);
 190 | 
 191 |     const rc = await cand.req('POST', '/auth/login', {
 192 |       email: 'candidato@autoconecta.test',
 193 |       senha: 'AutoConecta@123',
 194 |     });
 195 |     assert(rc.status === 200 && rc.data.user.perfil === 'CANDIDATO', 'Login candidato falhou');
 196 | 
 197 |     const rc2 = await cand2.req('POST', '/auth/login', {
 198 |       email: 'candidato2@autoconecta.test',
 199 |       senha: 'AutoConecta@123',
 200 |     });
 201 |     assert(rc2.status === 200, 'Login candidato2 falhou');
 202 | 
 203 |     const ri = await inst.req('POST', '/auth/login', {
 204 |       email: 'instrutor@autoconecta.test',
 205 |       senha: 'AutoConecta@123',
 206 |     });
 207 |     assert(ri.status === 200 && ri.data.user.perfil === 'INSTRUTOR', 'Login instrutor falhou');
 208 |     carlosInstrutorId = ri.data.user.instrutor_id;
 209 | 
 210 |     const ri2 = await inst2.req('POST', '/auth/login', {
 211 |       email: 'instrutor2@autoconecta.test',
 212 |       senha: 'AutoConecta@123',
 213 |     });
 214 |     assert(ri2.status === 200, 'Login instrutor2 falhou');
 215 | 
 216 |     const rp = await pendente.req('POST', '/auth/login', {
 217 |       email: 'pendente@autoconecta.test',
 218 |       senha: 'AutoConecta@123',
 219 |     });
 220 |     assert(rp.status === 200 && rp.data.user.status_validacao === 'PENDENTE', 'Login pendente falhou');
 221 |     pendenteInstrutorId = rp.data.user.instrutor_id;
 222 | 
 223 |     const ra = await admin.req('POST', '/auth/login', {
 224 |       email: 'admin@autoconecta.test',
 225 |       senha: 'AutoConecta@123',
 226 |     });
 227 |     assert(ra.status === 200 && ra.data.user.perfil === 'ADMIN', 'Login admin falhou');
 228 | 
 229 |     const me = await cand.req('GET', '/auth/me');
 230 |     assert(me.status === 200 && me.data.user.email === 'candidato@autoconecta.test', '/auth/me falhou');
 231 |     return 'CANDIDATO, INSTRUTOR, PENDENTE e ADMIN autenticados';
 232 |   });
 233 | 
 234 |   await test('SEC-CSRF', 'Bloqueio CSRF em operação autenticada sem cabeçalho X-CSRF-Token', async () => {
 235 |     const r = await cand.req(
 236 |       'PATCH',
 237 |       '/usuarios/me',
 238 |       { telefone: '(83) 99911-2233' },
 239 |       { omitCsrf: true }
 240 |     );
 241 |     assert(r.status === 403, `Esperado 403 sem CSRF token, obteve ${r.status}`);
 242 |     return '403 Forbidden confirmado';
 243 |   });
 244 | 
 245 |   await test('TA02.1', 'Busca de instrutores aptos com filtros (RN01 aplicado)', async () => {
 246 |     const r = await cand.req('GET', '/instrutores?municipio=Patos&cambio=MANUAL&ordenar=preco_asc');
 247 |     assert(r.status === 200, `Esperado 200, obteve ${r.status}`);
 248 |     assert(r.data.instrutores.length >= 1, 'Nenhum instrutor encontrado em Patos/MANUAL');
 249 |     const hasPending = r.data.instrutores.some((i) => i.status_validacao !== 'APROVADO');
 250 |     assert(!hasPending, 'RN01 violada: instrutor não aprovado apareceu na busca!');
 251 |     return `${r.data.instrutores.length} aprovado(s) retornado(s)`;
 252 |   });
 253 | 
 254 |   await test('TA02.2', 'Busca sem resultados retorna lista vazia corretamente', async () => {
 255 |     const r = await cand.req('GET', '/instrutores?municipio=CidadeInexistenteXYZ');
 256 |     assert(r.status === 200 && r.data.instrutores.length === 0, 'Deveria retornar lista vazia');
 257 |     return '0 resultados';
 258 |   });
 259 | 
 260 |   await test('TA03.1', 'Perfil público do instrutor exibe veículos/disponibilidade sem vazar docs privados', async () => {
 261 |     const r = await cand.req('GET', `/instrutores/${carlosInstrutorId}`);
 262 |     assert(r.status === 200, `Esperado 200, obteve ${r.status}`);
 263 |     assert(r.data.instrutor.veiculos.length >= 1, 'Sem veículos no perfil');
 264 |     assert(!('documentos' in r.data.instrutor), 'Documentos privados não devem aparecer no perfil público');
 265 |     return `${r.data.instrutor.nome}, ${r.data.instrutor.veiculos.length} veículo(s)`;
 266 |   });
 267 | 
 268 |   await test('RN01-BLOCK', 'Bloqueio de agendamento para instrutor pendente', async () => {
 269 |     const r = await cand.req('POST', '/agendamentos', {
 270 |       instrutor_id: pendenteInstrutorId,
 271 |       data_hora: `${testDate} 09:00:00`,
 272 |       duracao_minutos: 60,
 273 |       tipo_servico: 'AULA_AVULSA',
 274 |       ponto_encontro: 'Centro de Patos - PB',
 275 |     });
 276 |     assert(r.status === 409, `Esperado 409 RN01, obteve ${r.status}`);
 277 |     return '409 RN01 bloqueado';
 278 |   });
 279 | 
 280 |   await test('TA04.1', 'Solicitação de agendamento válida com cálculo de preço no servidor', async () => {
 281 |     const slotsRes = await cand.req(
 282 |       'GET',
 283 |       `/instrutores/${carlosInstrutorId}/disponibilidade?data=${testDate}&duracao=60`
 284 |     );
 285 |     assert(slotsRes.status === 200 && slotsRes.data.slots.length > 0, 'Slots vazios');
 286 | 
 287 |     const r = await cand.req('POST', '/agendamentos', {
 288 |       instrutor_id: carlosInstrutorId,
 289 |       data_hora: `${testDate} 09:00:00`,
 290 |       duracao_minutos: 60,
 291 |       tipo_servico: 'DIRECAO_URBANA',
 292 |       ponto_encontro: 'Praça Getúlio Vargas, Patos - PB',
 293 |     });
 294 |     assert(r.status === 201, `Esperado 201, obteve ${r.status}: ${JSON.stringify(r.data)}`);
 295 |     assert(r.data.agendamento.status === 'SOLICITADO', 'Status inicial deve ser SOLICITADO');
 296 |     assert(Number(r.data.agendamento.preco_contratado) === 80, 'Preço contratado deve ser 80.00');
 297 |     createdBookingId = r.data.agendamento.id;
 298 |     return `agendamento_id=${createdBookingId}, preco=80.00`;
 299 |   });
 300 | 
 301 |   await test('TA11.1', 'Confirmação de agendamento pelo instrutor', async () => {
 302 |     const r = await inst.req('PATCH', `/agendamentos/${createdBookingId}/status`, {
 303 |       acao: 'CONFIRMAR',
 304 |     });
 305 |     assert(r.status === 200 && r.data.agendamento.status === 'CONFIRMADO', 'Falha ao confirmar');
 306 |     return 'SOLICITADO -> CONFIRMADO';
 307 |   });
 308 | 
 309 |   await test('TA04.2', 'RN02: Bloqueio de agendamento conflitante no mesmo horário confirmado', async () => {
 310 |     const r = await cand2.req('POST', '/agendamentos', {
 311 |       instrutor_id: carlosInstrutorId,
 312 |       data_hora: `${testDate} 09:00:00`,
 313 |       duracao_minutos: 60,
 314 |       tipo_servico: 'AULA_AVULSA',
 315 |       ponto_encontro: 'Centro, Patos - PB',
 316 |     });
 317 |     assert(r.status === 409, `Esperado 409 conflito RN02, obteve ${r.status}`);
 318 |     return '409 conflito RN02 bloqueado';
 319 |   });
 320 | 
 321 |   await test('TA11.2', 'Reagendamento proposto + recusa preserva CONFIRMADO + nova proposta aceita', async () => {
 322 |     const prop1 = await inst.req('POST', `/agendamentos/${createdBookingId}/reagendar`, {
 323 |       nova_data_hora: `${rescheduleDate} 10:00:00`,
 324 |       motivo: 'Teste de recusa preservando horário original',
 325 |     });
 326 |     assert(
 327 |       prop1.status === 200 && prop1.data.agendamento.status === 'REAGENDAMENTO_PROPOSTO',
 328 |       'Falha ao propor reagendamento 1'
 329 |     );
 330 | 
 331 |     const rej = await cand.req('POST', `/agendamentos/${createdBookingId}/responder-reagendamento`, {
 332 |       decisao: 'RECUSAR',
 333 |     });
 334 |     assert(
 335 |       rej.status === 200 && rej.data.agendamento.status === 'CONFIRMADO',
 336 |       'Recusa de reagendamento em aula confirmada deveria manter CONFIRMADO!'
 337 |     );
 338 | 
 339 |     const prop2 = await inst.req('POST', `/agendamentos/${createdBookingId}/reagendar`, {
 340 |       nova_data_hora: `${rescheduleDate} 10:00:00`,
 341 |       motivo: 'Ajuste aceito pelo aluno',
 342 |     });
 343 |     assert(prop2.status === 200, 'Falha ao propor reagendamento 2');
 344 | 
 345 |     const acc = await cand.req('POST', `/agendamentos/${createdBookingId}/responder-reagendamento`, {
 346 |       decisao: 'ACEITAR',
 347 |     });
 348 |     assert(
 349 |       acc.status === 200 &&
 350 |         acc.data.agendamento.status === 'CONFIRMADO' &&
 351 |         String(acc.data.agendamento.data_hora).startsWith(rescheduleDate),
 352 |       'Aceite de reagendamento não atualizou data_hora'
 353 |     );
 354 |     return `reagendado para ${rescheduleDate} 10:00`;
 355 |   });
 356 | 
 357 |   await test('TA07.2', 'RN06: Bloqueio de avaliação antes da conclusão da aula', async () => {
 358 |     const r = await cand.req('POST', `/agendamentos/${createdBookingId}/avaliacao`, {
 359 |       nota: 5,
 360 |       comentario: 'Tentativa prematura',
 361 |     });
 362 |     assert(r.status === 409, `Esperado 409 RN06, obteve ${r.status}`);
 363 |     return '409 RN06 bloqueado';
 364 |   });
 365 | 
 366 |   await test('TA06.1', 'RN04: Pagamento demonstrativo recusado, retentado e confirmado com idempotência', async () => {
 367 |     const p1 = await cand.req('POST', `/agendamentos/${createdBookingId}/pagamento`, {
 368 |       meio_pagamento: 'CARTAO_DEMO',
 369 |     });
 370 |     assert(
 371 |       p1.status === 201 && p1.data.pagamento.status === 'AGUARDANDO_CONFIRMACAO',
 372 |       'Falha ao criar pagamento demo'
 373 |     );
 374 |     createdPaymentId = p1.data.pagamento.id;
 375 | 
 376 |     const simRefuse = await cand.req('POST', `/pagamentos/${createdPaymentId}/simular`, {
 377 |       evento: 'RECUSAR',
 378 |       evento_idempotencia: `refuse-${uniqueSuffix}`,
 379 |     });
 380 |     assert(simRefuse.status === 200 && simRefuse.data.payment.status === 'RECUSADO', 'Falha recusa demo');
 381 | 
 382 |     const p2 = await cand.req('POST', `/agendamentos/${createdBookingId}/pagamento`, {
 383 |       meio_pagamento: 'PIX_DEMO',
 384 |     });
 385 |     assert(p2.status === 201, 'Falha ao reiniciar pagamento demo');
 386 | 
 387 |     const idemKey = `confirm-${uniqueSuffix}`;
 388 |     const simOk = await cand.req('POST', `/pagamentos/${createdPaymentId}/simular`, {
 389 |       evento: 'CONFIRMAR',
 390 |       evento_idempotencia: idemKey,
 391 |     });
 392 |     assert(simOk.status === 200 && simOk.data.payment.status === 'CONFIRMADO', 'Falha confirmação demo');
 393 | 
 394 |     const replay = await cand.req('POST', `/pagamentos/${createdPaymentId}/simular`, {
 395 |       evento: 'CONFIRMAR',
 396 |       evento_idempotencia: idemKey,
 397 |     });
 398 |     assert(replay.status === 200 && replay.data.idempotentReplay === true, 'Idempotência falhou');
 399 |     return `payment_id=${createdPaymentId} confirmado + replay idempotente`;
 400 |   });
 401 | 
 402 |   await test('TA15.1', 'Chat autorizado entre candidato e instrutor + bloqueio a terceiros (RN05)', async () => {
 403 |     const send = await cand.req('POST', `/agendamentos/${createdBookingId}/mensagens`, {
 404 |       conteudo: 'Mensagem de teste automatizado sobre ponto de encontro.',
 405 |     });
 406 |     assert(send.status === 201, `Esperado 201, obteve ${send.status}`);
 407 | 
 408 |     const listInst = await inst.req('GET', `/agendamentos/${createdBookingId}/mensagens`);
 409 |     assert(listInst.status === 200 && listInst.data.mensagens.length >= 1, 'Instrutor não leu mensagem');
 410 | 
 411 |     const thirdParty = await cand2.req('GET', `/agendamentos/${createdBookingId}/mensagens`);
 412 |     assert(thirdParty.status === 403, `Terceiro deveria receber 403, recebeu ${thirdParty.status}`);
 413 |     return 'participantes autorizados OK, terceiro 403';
 414 |   });
 415 | 
 416 |   await test('TA12.1', 'Início e conclusão da aula pelo instrutor + bloqueio a outro instrutor', async () => {
 417 |     const otherTry = await inst2.req('POST', `/agendamentos/${createdBookingId}/concluir`, {
 418 |       hora_inicio_real: `${rescheduleDate} 10:00:00`,
 419 |       hora_fim_real: `${rescheduleDate} 11:00:00`,
 420 |       exercicios: 'Tentativa indevida de outro instrutor.',
 421 |       pontos_melhoria: 'Deve ser bloqueada.',
 422 |     });
 423 |     assert(otherTry.status === 403, `Outro instrutor deveria receber 403, obteve ${otherTry.status}`);
 424 | 
 425 |     const start = await inst.req('POST', `/agendamentos/${createdBookingId}/iniciar`, {
 426 |       hora_inicio_real: `${rescheduleDate} 10:00:00`,
 427 |     });
 428 |     assert(start.status === 200, 'Falha ao iniciar aula');
 429 | 
 430 |     const finish = await inst.req('POST', `/agendamentos/${createdBookingId}/concluir`, {
 431 |       hora_inicio_real: `${rescheduleDate} 10:00:00`,
 432 |       hora_fim_real: `${rescheduleDate} 11:00:00`,
 433 |       exercicios: 'Direção urbana, controle de embreagem e baliza em vaga paralela.',
 434 |       pontos_melhoria: 'Antecipar seta ao entrar em rotatórias.',
 435 |     });
 436 |     assert(finish.status === 200, `Falha ao concluir aula: ${JSON.stringify(finish.data)}`);
 437 |     return 'CONFIRMADO -> CONCLUIDO + outro instrutor 403';
 438 |   });
 439 | 
 440 |   await test('TA05.1', 'Candidato visualiza relatório de progresso da aula concluída', async () => {
 441 |     const r = await cand.req('GET', '/registros-aula');
 442 |     assert(r.status === 200, `Esperado 200, obteve ${r.status}`);
 443 |     const found = r.data.registros.find((reg) => reg.agendamento_id === createdBookingId);
 444 |     assert(Boolean(found), 'Relatório recém-concluído não apareceu para o candidato');
 445 |     return `relatório #${found.id} visível`;
 446 |   });
 447 | 
 448 |   await test('TA07.1', 'Avaliação válida pós-conclusão + bloqueio de duplicidade', async () => {
 449 |     const r = await cand.req('POST', `/agendamentos/${createdBookingId}/avaliacao`, {
 450 |       nota: 5,
 451 |       comentario: 'Excelente aula de teste automatizado!',
 452 |     });
 453 |     assert(r.status === 201, `Esperado 201, obteve ${r.status}`);
 454 | 
 455 |     const dup = await cand.req('POST', `/agendamentos/${createdBookingId}/avaliacao`, {
 456 |       nota: 4,
 457 |       comentario: 'Duplicada',
 458 |     });
 459 |     assert(dup.status === 409, `Esperado 409 avaliação duplicada, obteve ${dup.status}`);
 460 |     return 'nota 5/5 salva + duplicata 409';
 461 |   });
 462 | 
 463 |   await test('TA08.1', 'Upload privado de documento demonstrativo + controle de acesso no download', async () => {
 464 |     const fd = new FormData();
 465 |     fd.append('tipo', 'CREDENCIAL_INSTRUTOR');
 466 |     fd.append(
 467 |       'arquivo',
 468 |       new Blob(['Documento ficticio de teste automatizado AutoConecta UEPB'], { type: 'text/plain' }),
 469 |       'credencial_teste.txt'
 470 |     );
 471 |     const up = await inst.req('POST', '/documentos', fd);
 472 |     assert(up.status === 201, `Esperado 201, obteve ${up.status}: ${JSON.stringify(up.data)}`);
 473 |     createdDocId = up.data.documento.id;
 474 | 
 475 |     const dlOwner = await inst.req('GET', `/documentos/${createdDocId}/download`);
 476 |     assert(dlOwner.status === 200, 'Dono deveria baixar documento');
 477 | 
 478 |     const dlAdmin = await admin.req('GET', `/documentos/${createdDocId}/download`);
 479 |     assert(dlAdmin.status === 200, 'Admin deveria baixar documento');
 480 | 
 481 |     const dlCand = await cand.req('GET', `/documentos/${createdDocId}/download`);
 482 |     assert(dlCand.status === 403, `Candidato deveria receber 403 no download privado, obteve ${dlCand.status}`);
 483 |     return `doc_id=${createdDocId} privado OK`;
 484 |   });
 485 | 
 486 |   await test('TA13.1', 'Painel financeiro do instrutor retorna indicadores calculados do MySQL', async () => {
 487 |     const r = await inst.req('GET', '/pagamentos');
 488 |     assert(r.status === 200 && r.data.resumo, 'Resumo financeiro ausente');
 489 |     assert(r.data.resumo.receita_bruta >= 80, 'Receita bruta deveria incluir pagamentos confirmados');
 490 |     return `bruto=R$${r.data.resumo.receita_bruta}, liquido=R$${r.data.resumo.valor_liquido}`;
 491 |   });
 492 | 
 493 |   await test('TA14.1', 'Cadastro de novo instrutor (PENDENTE) e aprovação administrativa + auditoria', async () => {
 494 |     const tmpInst = new SessionClient('newInst');
 495 |     const reg = await tmpInst.req('POST', '/auth/register', {
 496 |       nome: 'Instrutor Validacao Teste',
 497 |       email: newInstEmail,
 498 |       telefone: '(83) 99977-6655',
 499 |       municipio: 'Patos',
 500 |       uf: 'PB',
 501 |       perfil: 'INSTRUTOR',
 502 |       senha: 'AutoConecta@123',
 503 |       confirmarSenha: 'AutoConecta@123',
 504 |       preco_hora: 90,
 505 |       regiao_atuacao: 'Centro',
 506 |       autorizacao_numero: 'DEMO-TEST-999',
 507 |       autorizacao_validade: '2027-12-31',
 508 |       aceitaTermos: true,
 509 |     });
 510 |     assert(reg.status === 201 && reg.data.user.status_validacao === 'PENDENTE', 'Instrutor deveria iniciar PENDENTE');
 511 |     newInstRecordId = reg.data.user.instrutor_id;
 512 | 
 513 |     const approve = await admin.req('PATCH', `/admin/instrutores/${newInstRecordId}/validacao`, {
 514 |       status_validacao: 'APROVADO',
 515 |       justificativa: 'Aprovado no teste automatizado de validação profissional.',
 516 |     });
 517 |     assert(
 518 |       approve.status === 200 && approve.data.instrutor.status_validacao === 'APROVADO',
 519 |       'Falha na aprovação administrativa'
 520 |     );
 521 |     return `instrutor_id=${newInstRecordId} PENDENTE -> APROVADO`;
 522 |   });
 523 | 
 524 |   await test('TA16.1', 'Registro de denúncia pelo candidato e resolução administrativa auditada', async () => {
 525 |     const create = await cand.req('POST', '/denuncias', {
 526 |       agendamento_id: createdBookingId,
 527 |       motivo: 'Ocorrência de teste automatizado',
 528 |       descricao: 'Registro gerado pela suíte automatizada para validar US16.',
 529 |     });
 530 |     assert(create.status === 201, `Esperado 201, obteve ${create.status}`);
 531 |     createdComplaintId = create.data.denuncia.id;
 532 | 
 533 |     const resolve = await admin.req('PATCH', `/admin/denuncias/${createdComplaintId}`, {
 534 |       status: 'RESOLVIDA',
 535 |       justificativa_admin: 'Ocorrência analisada e encerrada no teste automatizado.',
 536 |     });
 537 |     assert(resolve.status === 200 && resolve.data.denuncia.status === 'RESOLVIDA', 'Falha ao resolver denúncia');
 538 |     return `denuncia_id=${createdComplaintId} ABERTA -> RESOLVIDA`;
 539 |   });
 540 | 
 541 |   await test('TA17.1', 'RBAC: Bloqueio de rotas administrativas para candidato e instrutor + leitura de auditoria', async () => {
 542 |     const rCand = await cand.req('GET', '/admin/dashboard');
 543 |     assert(rCand.status === 403, `Candidato em /admin/dashboard deveria ser 403, obteve ${rCand.status}`);
 544 | 
 545 |     const rInst = await inst.req('GET', '/admin/auditoria');
 546 |     assert(rInst.status === 403, `Instrutor em /admin/auditoria deveria ser 403, obteve ${rInst.status}`);
 547 | 
 548 |     const rAdm = await admin.req('GET', '/admin/auditoria?limit=25');
 549 |     assert(rAdm.status === 200 && rAdm.data.auditoria.length >= 5, 'Auditoria vazia');
 550 |     return `candidato=403, instrutor=403, auditoria=${rAdm.data.auditoria.length} eventos`;
 551 |   });
 552 | 
 553 |   const passed = results.filter((r) => r.status === 'APROVADO').length;
 554 |   const failed = results.filter((r) => r.status === 'REPROVADO').length;
 555 |   console.log(`\n=== RESUMO: ${passed} APROVADO(S), ${failed} REPROVADO(S) ===\n`);
 556 | 
 557 |   if (failed > 0) {
 558 |     process.exit(1);
 559 |   }
 560 | }
 561 | 
 562 | run().catch((err) => {
 563 |   console.error('Erro fatal nos testes:', err);
 564 |   process.exit(1);
 565 | });
 566 | 
```

### Explicação linha por linha

- **Linha 1:** Comentário explicativo de código / documentação interna.
- **Linha 2:** Comentário explicativo de código / documentação interna.
- **Linha 3:** Comentário explicativo de código / documentação interna.
- **Linha 4:** Comentário explicativo de código / documentação interna.
- **Linha 5:** Linha em branco para separação visual entre blocos.
- **Linha 6:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const BASE_URL = process.env.API_BASE_URL || 'http://127.0.0.1:3001/api';`).
- **Linha 7:** Linha em branco para separação visual entre blocos.
- **Linha 8:** Declara classe TypeScript encapsulando estado e comportamento especializado.
- **Linha 9:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`constructor(label) {`).
- **Linha 10:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`this.label = label;`).
- **Linha 11:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`this.cookies = new Map();`).
- **Linha 12:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`this.csrfToken = null;`).
- **Linha 13:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`captureCookies(res) {`).
- **Linha 16:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const setCookies =`).
- **Linha 17:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`typeof res.headers.getSetCookie === 'function'`).
- **Linha 18:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`? res.headers.getSetCookie()`).
- **Linha 19:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`: (res.headers.get('set-cookie') || '').split(/,(?=\s*[A-Za-z0-9_]+=)/).filter(B`).
- **Linha 20:** Linha em branco para separação visual entre blocos.
- **Linha 21:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`for (const raw of setCookies) {`).
- **Linha 22:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const [pair] = raw.split(';');`).
- **Linha 23:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const eqIdx = pair.indexOf('=');`).
- **Linha 24:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 25:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const name = pair.slice(0, eqIdx).trim();`).
- **Linha 26:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const val = pair.slice(eqIdx + 1).trim();`).
- **Linha 27:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 28:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`this.cookies.delete(name);`).
- **Linha 29:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`} else {`).
- **Linha 30:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`this.cookies.set(name, val);`).
- **Linha 31:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 32:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 33:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 34:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 35:** Linha em branco para separação visual entre blocos.
- **Linha 36:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`cookieHeader() {`).
- **Linha 37:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 38:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.map(([k, v]) => `${k}=${v}`)`).
- **Linha 39:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`.join('; ');`).
- **Linha 40:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 41:** Linha em branco para separação visual entre blocos.
- **Linha 42:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`async req(method, path, body, opts = {}) {`).
- **Linha 43:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const headers = {`).
- **Linha 44:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`Origin: 'http://localhost:5173',`).
- **Linha 45:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`...(opts.headers || {}),`).
- **Linha 46:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 47:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const cookie = this.cookieHeader();`).
- **Linha 48:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 49:** Linha em branco para separação visual entre blocos.
- **Linha 50:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const isForm = body instanceof FormData;`).
- **Linha 51:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 52:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`headers['Content-Type'] = 'application/json';`).
- **Linha 53:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 54:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 55:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`headers['X-CSRF-Token'] = this.csrfToken;`).
- **Linha 56:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 57:** Linha em branco para separação visual entre blocos.
- **Linha 58:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 59:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`method,`).
- **Linha 60:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`headers,`).
- **Linha 61:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`body: isForm ? body : body !== undefined ? JSON.stringify(body) : undefined,`).
- **Linha 62:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 63:** Linha em branco para separação visual entre blocos.
- **Linha 64:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`this.captureCookies(res);`).
- **Linha 65:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 66:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let json = null;`).
- **Linha 67:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 68:** Executa validação estrutural dos dados de entrada via esquema Zod (lança `ZodError` se inválido).
- **Linha 69:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 70:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`json = text;`).
- **Linha 71:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 72:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 73:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`this.csrfToken = json.csrfToken;`).
- **Linha 74:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 75:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 76:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 77:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 78:** Linha em branco para separação visual entre blocos.
- **Linha 79:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const results = [];`).
- **Linha 80:** Linha em branco para separação visual entre blocos.
- **Linha 81:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 82:** Inicia bloco protegido `try` para capturar e tratar exceções de forma segura.
- **Linha 83:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 84:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`results.push({ id, name, status: 'APROVADO', detail: detail || 'OK' });`).
- **Linha 85:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`console.log(`  [PASS] ${id} - ${name}${detail ? ` (${detail})` : ''}`);`).
- **Linha 86:** Captura exceções ocorridas no bloco `try` e encaminha ao middleware global ou exibe erro na UI.
- **Linha 87:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`results.push({ id, name, status: 'REPROVADO', detail: err.message });`).
- **Linha 88:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`console.error(`  [FAIL] ${id} - ${name}: ${err.message}`);`).
- **Linha 89:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 90:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 91:** Linha em branco para separação visual entre blocos.
- **Linha 92:** Declara função ou componente funcional React reutilizável.
- **Linha 93:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 94:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 95:** Linha em branco para separação visual entre blocos.
- **Linha 96:** Declara função ou componente funcional React reutilizável.
- **Linha 97:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const d = new Date();`).
- **Linha 98:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`d.setDate(d.getDate() + daysAhead);`).
- **Linha 99:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`while (d.getDay() !== targetDow) d.setDate(d.getDate() + 1);`).
- **Linha 100:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const pad = (n) => String(n).padStart(2, '0');`).
- **Linha 101:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 102:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 103:** Linha em branco para separação visual entre blocos.
- **Linha 104:** Declara função assíncrona (`async`) que retorna uma `Promise`, permitindo uso de `await` para operações de I/O (banco/HTTP).
- **Linha 105:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`console.log(`\n=== AUTOCONECTA — TESTES AUTOMATIZADOS (${BASE_URL}) ===\n`);`).
- **Linha 106:** Linha em branco para separação visual entre blocos.
- **Linha 107:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const anon = new SessionClient('anon');`).
- **Linha 108:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const cand = new SessionClient('candidato');`).
- **Linha 109:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const cand2 = new SessionClient('candidato2');`).
- **Linha 110:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const inst = new SessionClient('instrutor');`).
- **Linha 111:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const inst2 = new SessionClient('instrutor2');`).
- **Linha 112:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const pendente = new SessionClient('pendente');`).
- **Linha 113:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const admin = new SessionClient('admin');`).
- **Linha 114:** Linha em branco para separação visual entre blocos.
- **Linha 115:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const uniqueSuffix = Date.now();`).
- **Linha 116:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const newCandEmail = `teste.cand.${uniqueSuffix}@autoconecta.test`;`).
- **Linha 117:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const newInstEmail = `teste.inst.${uniqueSuffix}@autoconecta.test`;`).
- **Linha 118:** Linha em branco para separação visual entre blocos.
- **Linha 119:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let carlosInstrutorId = 0;`).
- **Linha 120:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let pendenteInstrutorId = 0;`).
- **Linha 121:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let createdBookingId = 0;`).
- **Linha 122:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let createdPaymentId = 0;`).
- **Linha 123:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let createdComplaintId = 0;`).
- **Linha 124:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let createdDocId = 0;`).
- **Linha 125:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let newInstRecordId = 0;`).
- **Linha 126:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let testDate = futureWeekday(3, 18); // Quarta-feira futura (evita conflito com `).
- **Linha 127:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`let rescheduleDate = futureWeekday(5, 22); // Sexta-feira futura`).
- **Linha 128:** Linha em branco para separação visual entre blocos.
- **Linha 129:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 130:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 131:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r.status === 200, `Esperado 200, obteve ${r.status}`);`).
- **Linha 132:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r.data.database === 'connected', 'Banco não conectado');`).
- **Linha 133:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 134:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 135:** Linha em branco para separação visual entre blocos.
- **Linha 136:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 137:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const tmp = new SessionClient('newCand');`).
- **Linha 138:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 139:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: 'Candidato Teste Automatizado',`).
- **Linha 140:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: newCandEmail,`).
- **Linha 141:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: '(83) 99988-7766',`).
- **Linha 142:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: 'Patos',`).
- **Linha 143:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: 'PB',`).
- **Linha 144:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: 'CANDIDATO',`).
- **Linha 145:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`senha: 'AutoConecta@123',`).
- **Linha 146:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`confirmarSenha: 'AutoConecta@123',`).
- **Linha 147:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`objetivo: 'PRIMEIRA_HABILITACAO',`).
- **Linha 148:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`categoria: 'B',`).
- **Linha 149:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aceitaTermos: true,`).
- **Linha 150:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 151:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r.status === 201, `Esperado 201, obteve ${r.status}: ${JSON.stringify(r.d`).
- **Linha 152:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(!('senha_hash' in r.data.user), 'senha_hash vazou na resposta!');`).
- **Linha 153:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 154:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 155:** Linha em branco para separação visual entre blocos.
- **Linha 156:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 157:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 158:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: 'Fake Admin',`).
- **Linha 159:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: `admin.fake.${uniqueSuffix}@autoconecta.test`,`).
- **Linha 160:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: '83999999999',`).
- **Linha 161:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: 'Patos',`).
- **Linha 162:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: 'PB',`).
- **Linha 163:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: 'ADMIN',`).
- **Linha 164:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`senha: 'AutoConecta@123',`).
- **Linha 165:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`confirmarSenha: 'AutoConecta@123',`).
- **Linha 166:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aceitaTermos: true,`).
- **Linha 167:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 168:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r1.status === 400, `Esperado 400 para perfil ADMIN, obteve ${r1.status}`)`).
- **Linha 169:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 170:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: 'Jo',`).
- **Linha 171:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: 'invalido',`).
- **Linha 172:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: '123',`).
- **Linha 173:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: 'P',`).
- **Linha 174:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: '1',`).
- **Linha 175:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: 'CANDIDATO',`).
- **Linha 176:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`senha: '123',`).
- **Linha 177:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`confirmarSenha: '456',`).
- **Linha 178:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aceitaTermos: false,`).
- **Linha 179:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 180:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r2.status === 400, `Esperado 400 para dados inválidos, obteve ${r2.status`).
- **Linha 181:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 182:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 183:** Linha em branco para separação visual entre blocos.
- **Linha 184:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 185:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 186:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: 'candidato@autoconecta.test',`).
- **Linha 187:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`senha: 'SenhaErrada',`).
- **Linha 188:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 189:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(bad.status === 401, `Esperado 401, obteve ${bad.status}`);`).
- **Linha 190:** Linha em branco para separação visual entre blocos.
- **Linha 191:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 192:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: 'candidato@autoconecta.test',`).
- **Linha 193:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`senha: 'AutoConecta@123',`).
- **Linha 194:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 195:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(rc.status === 200 && rc.data.user.perfil === 'CANDIDATO', 'Login candidat`).
- **Linha 196:** Linha em branco para separação visual entre blocos.
- **Linha 197:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 198:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: 'candidato2@autoconecta.test',`).
- **Linha 199:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`senha: 'AutoConecta@123',`).
- **Linha 200:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 201:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(rc2.status === 200, 'Login candidato2 falhou');`).
- **Linha 202:** Linha em branco para separação visual entre blocos.
- **Linha 203:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 204:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: 'instrutor@autoconecta.test',`).
- **Linha 205:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`senha: 'AutoConecta@123',`).
- **Linha 206:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 207:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(ri.status === 200 && ri.data.user.perfil === 'INSTRUTOR', 'Login instruto`).
- **Linha 208:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`carlosInstrutorId = ri.data.user.instrutor_id;`).
- **Linha 209:** Linha em branco para separação visual entre blocos.
- **Linha 210:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 211:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: 'instrutor2@autoconecta.test',`).
- **Linha 212:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`senha: 'AutoConecta@123',`).
- **Linha 213:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 214:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(ri2.status === 200, 'Login instrutor2 falhou');`).
- **Linha 215:** Linha em branco para separação visual entre blocos.
- **Linha 216:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 217:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: 'pendente@autoconecta.test',`).
- **Linha 218:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`senha: 'AutoConecta@123',`).
- **Linha 219:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 220:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(rp.status === 200 && rp.data.user.status_validacao === 'PENDENTE', 'Login`).
- **Linha 221:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pendenteInstrutorId = rp.data.user.instrutor_id;`).
- **Linha 222:** Linha em branco para separação visual entre blocos.
- **Linha 223:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 224:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: 'admin@autoconecta.test',`).
- **Linha 225:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`senha: 'AutoConecta@123',`).
- **Linha 226:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 227:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(ra.status === 200 && ra.data.user.perfil === 'ADMIN', 'Login admin falhou`).
- **Linha 228:** Linha em branco para separação visual entre blocos.
- **Linha 229:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 230:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(me.status === 200 && me.data.user.email === 'candidato@autoconecta.test',`).
- **Linha 231:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 232:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 233:** Linha em branco para separação visual entre blocos.
- **Linha 234:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 235:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 236:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'PATCH',`).
- **Linha 237:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'/usuarios/me',`).
- **Linha 238:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ telefone: '(83) 99911-2233' },`).
- **Linha 239:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`{ omitCsrf: true }`).
- **Linha 240:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 241:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r.status === 403, `Esperado 403 sem CSRF token, obteve ${r.status}`);`).
- **Linha 242:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 243:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 244:** Linha em branco para separação visual entre blocos.
- **Linha 245:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 246:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 247:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r.status === 200, `Esperado 200, obteve ${r.status}`);`).
- **Linha 248:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r.data.instrutores.length >= 1, 'Nenhum instrutor encontrado em Patos/MAN`).
- **Linha 249:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const hasPending = r.data.instrutores.some((i) => i.status_validacao !== 'APROVA`).
- **Linha 250:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(!hasPending, 'RN01 violada: instrutor não aprovado apareceu na busca!');`).
- **Linha 251:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 252:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 253:** Linha em branco para separação visual entre blocos.
- **Linha 254:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 255:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 256:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r.status === 200 && r.data.instrutores.length === 0, 'Deveria retornar li`).
- **Linha 257:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 258:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 259:** Linha em branco para separação visual entre blocos.
- **Linha 260:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 261:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 262:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r.status === 200, `Esperado 200, obteve ${r.status}`);`).
- **Linha 263:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r.data.instrutor.veiculos.length >= 1, 'Sem veículos no perfil');`).
- **Linha 264:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(!('documentos' in r.data.instrutor), 'Documentos privados não devem apare`).
- **Linha 265:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 266:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 267:** Linha em branco para separação visual entre blocos.
- **Linha 268:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 269:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 270:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_id: pendenteInstrutorId,`).
- **Linha 271:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora: `${testDate} 09:00:00`,`).
- **Linha 272:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`duracao_minutos: 60,`).
- **Linha 273:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico: 'AULA_AVULSA',`).
- **Linha 274:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ponto_encontro: 'Centro de Patos - PB',`).
- **Linha 275:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 276:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r.status === 409, `Esperado 409 RN01, obteve ${r.status}`);`).
- **Linha 277:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 278:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 279:** Linha em branco para separação visual entre blocos.
- **Linha 280:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 281:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 282:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'GET',`).
- **Linha 283:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (``/instrutores/${carlosInstrutorId}/disponibilidade?data=${testDate}&duracao=60``).
- **Linha 284:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 285:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(slotsRes.status === 200 && slotsRes.data.slots.length > 0, 'Slots vazios'`).
- **Linha 286:** Linha em branco para separação visual entre blocos.
- **Linha 287:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 288:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_id: carlosInstrutorId,`).
- **Linha 289:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora: `${testDate} 09:00:00`,`).
- **Linha 290:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`duracao_minutos: 60,`).
- **Linha 291:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico: 'DIRECAO_URBANA',`).
- **Linha 292:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ponto_encontro: 'Praça Getúlio Vargas, Patos - PB',`).
- **Linha 293:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 294:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r.status === 201, `Esperado 201, obteve ${r.status}: ${JSON.stringify(r.d`).
- **Linha 295:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r.data.agendamento.status === 'SOLICITADO', 'Status inicial deve ser SOLI`).
- **Linha 296:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(Number(r.data.agendamento.preco_contratado) === 80, 'Preço contratado dev`).
- **Linha 297:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`createdBookingId = r.data.agendamento.id;`).
- **Linha 298:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 299:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 300:** Linha em branco para separação visual entre blocos.
- **Linha 301:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 302:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 303:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acao: 'CONFIRMAR',`).
- **Linha 304:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 305:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r.status === 200 && r.data.agendamento.status === 'CONFIRMADO', 'Falha ao`).
- **Linha 306:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 307:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 308:** Linha em branco para separação visual entre blocos.
- **Linha 309:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 310:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 311:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`instrutor_id: carlosInstrutorId,`).
- **Linha 312:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`data_hora: `${testDate} 09:00:00`,`).
- **Linha 313:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`duracao_minutos: 60,`).
- **Linha 314:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`tipo_servico: 'AULA_AVULSA',`).
- **Linha 315:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`ponto_encontro: 'Centro, Patos - PB',`).
- **Linha 316:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 317:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r.status === 409, `Esperado 409 conflito RN02, obteve ${r.status}`);`).
- **Linha 318:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 319:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 320:** Linha em branco para separação visual entre blocos.
- **Linha 321:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 322:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 323:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nova_data_hora: `${rescheduleDate} 10:00:00`,`).
- **Linha 324:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo: 'Teste de recusa preservando horário original',`).
- **Linha 325:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 326:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(`).
- **Linha 327:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`prop1.status === 200 && prop1.data.agendamento.status === 'REAGENDAMENTO_PROPOST`).
- **Linha 328:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Falha ao propor reagendamento 1'`).
- **Linha 329:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 330:** Linha em branco para separação visual entre blocos.
- **Linha 331:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 332:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`decisao: 'RECUSAR',`).
- **Linha 333:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 334:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(`).
- **Linha 335:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`rej.status === 200 && rej.data.agendamento.status === 'CONFIRMADO',`).
- **Linha 336:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Recusa de reagendamento em aula confirmada deveria manter CONFIRMADO!'`).
- **Linha 337:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 338:** Linha em branco para separação visual entre blocos.
- **Linha 339:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 340:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nova_data_hora: `${rescheduleDate} 10:00:00`,`).
- **Linha 341:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo: 'Ajuste aceito pelo aluno',`).
- **Linha 342:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 343:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(prop2.status === 200, 'Falha ao propor reagendamento 2');`).
- **Linha 344:** Linha em branco para separação visual entre blocos.
- **Linha 345:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 346:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`decisao: 'ACEITAR',`).
- **Linha 347:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 348:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(`).
- **Linha 349:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acc.status === 200 &&`).
- **Linha 350:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`acc.data.agendamento.status === 'CONFIRMADO' &&`).
- **Linha 351:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`String(acc.data.agendamento.data_hora).startsWith(rescheduleDate),`).
- **Linha 352:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Aceite de reagendamento não atualizou data_hora'`).
- **Linha 353:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 354:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 355:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 356:** Linha em branco para separação visual entre blocos.
- **Linha 357:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 358:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 359:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nota: 5,`).
- **Linha 360:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`comentario: 'Tentativa prematura',`).
- **Linha 361:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 362:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r.status === 409, `Esperado 409 RN06, obteve ${r.status}`);`).
- **Linha 363:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 364:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 365:** Linha em branco para separação visual entre blocos.
- **Linha 366:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 367:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 368:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meio_pagamento: 'CARTAO_DEMO',`).
- **Linha 369:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 370:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(`).
- **Linha 371:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`p1.status === 201 && p1.data.pagamento.status === 'AGUARDANDO_CONFIRMACAO',`).
- **Linha 372:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Falha ao criar pagamento demo'`).
- **Linha 373:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 374:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`createdPaymentId = p1.data.pagamento.id;`).
- **Linha 375:** Linha em branco para separação visual entre blocos.
- **Linha 376:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 377:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`evento: 'RECUSAR',`).
- **Linha 378:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`evento_idempotencia: `refuse-${uniqueSuffix}`,`).
- **Linha 379:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 380:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(simRefuse.status === 200 && simRefuse.data.payment.status === 'RECUSADO',`).
- **Linha 381:** Linha em branco para separação visual entre blocos.
- **Linha 382:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 383:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`meio_pagamento: 'PIX_DEMO',`).
- **Linha 384:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 385:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(p2.status === 201, 'Falha ao reiniciar pagamento demo');`).
- **Linha 386:** Linha em branco para separação visual entre blocos.
- **Linha 387:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const idemKey = `confirm-${uniqueSuffix}`;`).
- **Linha 388:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 389:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`evento: 'CONFIRMAR',`).
- **Linha 390:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`evento_idempotencia: idemKey,`).
- **Linha 391:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 392:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(simOk.status === 200 && simOk.data.payment.status === 'CONFIRMADO', 'Falh`).
- **Linha 393:** Linha em branco para separação visual entre blocos.
- **Linha 394:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 395:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`evento: 'CONFIRMAR',`).
- **Linha 396:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`evento_idempotencia: idemKey,`).
- **Linha 397:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 398:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(replay.status === 200 && replay.data.idempotentReplay === true, 'Idempotê`).
- **Linha 399:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 400:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 401:** Linha em branco para separação visual entre blocos.
- **Linha 402:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 403:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 404:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`conteudo: 'Mensagem de teste automatizado sobre ponto de encontro.',`).
- **Linha 405:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 406:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(send.status === 201, `Esperado 201, obteve ${send.status}`);`).
- **Linha 407:** Linha em branco para separação visual entre blocos.
- **Linha 408:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 409:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(listInst.status === 200 && listInst.data.mensagens.length >= 1, 'Instruto`).
- **Linha 410:** Linha em branco para separação visual entre blocos.
- **Linha 411:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 412:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(thirdParty.status === 403, `Terceiro deveria receber 403, recebeu ${third`).
- **Linha 413:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 414:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 415:** Linha em branco para separação visual entre blocos.
- **Linha 416:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 417:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 418:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_inicio_real: `${rescheduleDate} 10:00:00`,`).
- **Linha 419:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_fim_real: `${rescheduleDate} 11:00:00`,`).
- **Linha 420:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`exercicios: 'Tentativa indevida de outro instrutor.',`).
- **Linha 421:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pontos_melhoria: 'Deve ser bloqueada.',`).
- **Linha 422:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 423:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(otherTry.status === 403, `Outro instrutor deveria receber 403, obteve ${o`).
- **Linha 424:** Linha em branco para separação visual entre blocos.
- **Linha 425:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 426:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_inicio_real: `${rescheduleDate} 10:00:00`,`).
- **Linha 427:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 428:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(start.status === 200, 'Falha ao iniciar aula');`).
- **Linha 429:** Linha em branco para separação visual entre blocos.
- **Linha 430:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 431:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_inicio_real: `${rescheduleDate} 10:00:00`,`).
- **Linha 432:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`hora_fim_real: `${rescheduleDate} 11:00:00`,`).
- **Linha 433:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`exercicios: 'Direção urbana, controle de embreagem e baliza em vaga paralela.',`).
- **Linha 434:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`pontos_melhoria: 'Antecipar seta ao entrar em rotatórias.',`).
- **Linha 435:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 436:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(finish.status === 200, `Falha ao concluir aula: ${JSON.stringify(finish.d`).
- **Linha 437:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 438:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 439:** Linha em branco para separação visual entre blocos.
- **Linha 440:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 441:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 442:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r.status === 200, `Esperado 200, obteve ${r.status}`);`).
- **Linha 443:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const found = r.data.registros.find((reg) => reg.agendamento_id === createdBooki`).
- **Linha 444:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(Boolean(found), 'Relatório recém-concluído não apareceu para o candidato'`).
- **Linha 445:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 446:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 447:** Linha em branco para separação visual entre blocos.
- **Linha 448:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 449:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 450:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nota: 5,`).
- **Linha 451:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`comentario: 'Excelente aula de teste automatizado!',`).
- **Linha 452:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 453:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r.status === 201, `Esperado 201, obteve ${r.status}`);`).
- **Linha 454:** Linha em branco para separação visual entre blocos.
- **Linha 455:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 456:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nota: 4,`).
- **Linha 457:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`comentario: 'Duplicada',`).
- **Linha 458:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 459:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(dup.status === 409, `Esperado 409 avaliação duplicada, obteve ${dup.statu`).
- **Linha 460:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 461:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 462:** Linha em branco para separação visual entre blocos.
- **Linha 463:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 464:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const fd = new FormData();`).
- **Linha 465:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fd.append('tipo', 'CREDENCIAL_INSTRUTOR');`).
- **Linha 466:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`fd.append(`).
- **Linha 467:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'arquivo',`).
- **Linha 468:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`new Blob(['Documento ficticio de teste automatizado AutoConecta UEPB'], { type: `).
- **Linha 469:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'credencial_teste.txt'`).
- **Linha 470:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 471:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 472:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(up.status === 201, `Esperado 201, obteve ${up.status}: ${JSON.stringify(u`).
- **Linha 473:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`createdDocId = up.data.documento.id;`).
- **Linha 474:** Linha em branco para separação visual entre blocos.
- **Linha 475:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 476:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(dlOwner.status === 200, 'Dono deveria baixar documento');`).
- **Linha 477:** Linha em branco para separação visual entre blocos.
- **Linha 478:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 479:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(dlAdmin.status === 200, 'Admin deveria baixar documento');`).
- **Linha 480:** Linha em branco para separação visual entre blocos.
- **Linha 481:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 482:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(dlCand.status === 403, `Candidato deveria receber 403 no download privado`).
- **Linha 483:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 484:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 485:** Linha em branco para separação visual entre blocos.
- **Linha 486:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 487:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 488:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r.status === 200 && r.data.resumo, 'Resumo financeiro ausente');`).
- **Linha 489:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(r.data.resumo.receita_bruta >= 80, 'Receita bruta deveria incluir pagamen`).
- **Linha 490:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 491:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 492:** Linha em branco para separação visual entre blocos.
- **Linha 493:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 494:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const tmpInst = new SessionClient('newInst');`).
- **Linha 495:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 496:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`nome: 'Instrutor Validacao Teste',`).
- **Linha 497:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`email: newInstEmail,`).
- **Linha 498:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`telefone: '(83) 99977-6655',`).
- **Linha 499:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`municipio: 'Patos',`).
- **Linha 500:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`uf: 'PB',`).
- **Linha 501:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`perfil: 'INSTRUTOR',`).
- **Linha 502:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`senha: 'AutoConecta@123',`).
- **Linha 503:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`confirmarSenha: 'AutoConecta@123',`).
- **Linha 504:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`preco_hora: 90,`).
- **Linha 505:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`regiao_atuacao: 'Centro',`).
- **Linha 506:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_numero: 'DEMO-TEST-999',`).
- **Linha 507:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`autorizacao_validade: '2027-12-31',`).
- **Linha 508:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`aceitaTermos: true,`).
- **Linha 509:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 510:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(reg.status === 201 && reg.data.user.status_validacao === 'PENDENTE', 'Ins`).
- **Linha 511:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`newInstRecordId = reg.data.user.instrutor_id;`).
- **Linha 512:** Linha em branco para separação visual entre blocos.
- **Linha 513:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 514:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status_validacao: 'APROVADO',`).
- **Linha 515:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa: 'Aprovado no teste automatizado de validação profissional.',`).
- **Linha 516:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 517:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(`).
- **Linha 518:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`approve.status === 200 && approve.data.instrutor.status_validacao === 'APROVADO'`).
- **Linha 519:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`'Falha na aprovação administrativa'`).
- **Linha 520:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 521:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 522:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 523:** Linha em branco para separação visual entre blocos.
- **Linha 524:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 525:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 526:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`agendamento_id: createdBookingId,`).
- **Linha 527:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`motivo: 'Ocorrência de teste automatizado',`).
- **Linha 528:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`descricao: 'Registro gerado pela suíte automatizada para validar US16.',`).
- **Linha 529:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 530:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(create.status === 201, `Esperado 201, obteve ${create.status}`);`).
- **Linha 531:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`createdComplaintId = create.data.denuncia.id;`).
- **Linha 532:** Linha em branco para separação visual entre blocos.
- **Linha 533:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 534:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`status: 'RESOLVIDA',`).
- **Linha 535:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`justificativa_admin: 'Ocorrência analisada e encerrada no teste automatizado.',`).
- **Linha 536:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 537:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(resolve.status === 200 && resolve.data.denuncia.status === 'RESOLVIDA', '`).
- **Linha 538:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 539:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 540:** Linha em branco para separação visual entre blocos.
- **Linha 541:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 542:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 543:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(rCand.status === 403, `Candidato em /admin/dashboard deveria ser 403, obt`).
- **Linha 544:** Linha em branco para separação visual entre blocos.
- **Linha 545:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 546:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(rInst.status === 403, `Instrutor em /admin/auditoria deveria ser 403, obt`).
- **Linha 547:** Linha em branco para separação visual entre blocos.
- **Linha 548:** Aguarda a resolução da `Promise` retornada pela chamada assíncrona antes de prosseguir com o fluxo.
- **Linha 549:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`assert(rAdm.status === 200 && rAdm.data.auditoria.length >= 5, 'Auditoria vazia'`).
- **Linha 550:** Retorna o resultado computado ou a árvore JSX que compõe a interface do componente.
- **Linha 551:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 552:** Linha em branco para separação visual entre blocos.
- **Linha 553:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const passed = results.filter((r) => r.status === 'APROVADO').length;`).
- **Linha 554:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`const failed = results.filter((r) => r.status === 'REPROVADO').length;`).
- **Linha 555:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`console.log(`\n=== RESUMO: ${passed} APROVADO(S), ${failed} REPROVADO(S) ===\n`)`).
- **Linha 556:** Linha em branco para separação visual entre blocos.
- **Linha 557:** Avalia condição lógica ou regra de negócio para ramificação do fluxo de execução.
- **Linha 558:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`process.exit(1);`).
- **Linha 559:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 560:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 561:** Linha em branco para separação visual entre blocos.
- **Linha 562:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`run().catch((err) => {`).
- **Linha 563:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`console.error('Erro fatal nos testes:', err);`).
- **Linha 564:** Executa atribuição, parâmetro, consulta ou expressão auxiliar da rotina (`process.exit(1);`).
- **Linha 565:** Encerra o bloco, expressão, lista ou definição anterior.
- **Linha 566:** Linha em branco para separação visual entre blocos.

---
