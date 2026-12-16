@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion
title AutoConecta - Inicializacao Local (UEPB)

echo ============================================================================
echo   AUTOCONECTA V1.0 - AMBIENTE LOCAL ACADEMICO (UEPB)
echo ============================================================================
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo [ERRO] Node.js nao encontrado no PATH. Instale o Node.js LTS e tente novamente.
  pause
  exit /b 1
)

where npm >nul 2>&1
if errorlevel 1 (
  echo [ERRO] npm nao encontrado no PATH.
  pause
  exit /b 1
)

if not exist ".env" (
  echo [AVISO] Arquivo .env nao encontrado. Copiando .env.example...
  copy ".env.example" ".env" >nul
  echo [AVISO] Configure JWT_SECRET e credenciais do MySQL em .env se necessario.
)

if not exist "node_modules" (
  echo [1/4] Instalando dependencias da raiz...
  call npm install
)

if not exist "backend\node_modules" (
  echo [1/4] Instalando dependencias do back-end...
  call npm --prefix backend install
)

if not exist "frontend\node_modules" (
  echo [1/4] Instalando dependencias do front-end...
  call npm --prefix frontend install
)

echo [2/4] Verificando conexao com o banco MySQL/MariaDB (porta 3306)...
node -e "const net=require('net');const s=net.createConnection({host:'127.0.0.1',port:3306});s.setTimeout(2000);s.on('connect',()=>{s.destroy();process.exit(0)});s.on('error',()=>process.exit(1));s.on('timeout',()=>{s.destroy();process.exit(1)});"
if errorlevel 1 (
  echo.
  echo [ALERTA] MySQL/MariaDB nao esta respondendo em 127.0.0.1:3306!
  if exist "D:\Documentos\xampp\mysql\bin\mysqld.exe" (
    echo Tentando iniciar MySQL do XAMPP em D:\Documentos\xampp ...
    start "" /B "D:\Documentos\xampp\mysql\bin\mysqld.exe" --defaults-file="D:\Documentos\xampp\mysql\bin\my.ini" --standalone
    timeout /t 4 /nobreak >nul
  ) else if exist "C:\xampp\mysql\bin\mysqld.exe" (
    echo Tentando iniciar MySQL do XAMPP em C:\xampp ...
    start "" /B "C:\xampp\mysql\bin\mysqld.exe" --defaults-file="C:\xampp\mysql\bin\my.ini" --standalone
    timeout /t 4 /nobreak >nul
  ) else (
    echo Por favor, abra o painel do XAMPP Control Panel e clique em START no MySQL.
    echo Depois execute este script novamente.
    pause
    exit /b 1
  )
)

echo [3/4] Garantindo schema e dados demonstrativos (idempotentes)...
call npm run db:init
if errorlevel 1 (
  echo [ERRO] Nao foi possivel conectar ao MySQL. Abra o XAMPP e inicie o servico MySQL.
  pause
  exit /b 1
)
call npm run db:seed

echo.
echo [4/4] Iniciando servidores Back-end (3001) e Front-end (5173)...
echo.
echo   Front-end:    http://localhost:5173
echo   API Back-end: http://localhost:3001
echo   Health check: http://localhost:3001/api/health
echo   phpMyAdmin:   http://localhost/phpmyadmin (quando Apache do XAMPP estiver ativo)
echo.
echo   Contas de desenvolvimento local (senha configurada em DEMO_SEED_PASSWORD no .env):
echo     - admin@autoconecta.test
echo     - candidato@autoconecta.test
echo     - instrutor@autoconecta.test
echo     - pendente@autoconecta.test
echo.
echo Pressione CTRL+C para encerrar os servidores.
echo ============================================================================
call npm run dev
pause
