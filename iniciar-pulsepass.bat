
@echo off
setlocal
title PulsePass - Automatic Startup
cd /d "%~dp0"

echo =====================================
echo         INICIANDO PULSEPASS
echo =====================================

if not exist "config-local.bat" (
    echo Copia config-local.example.bat como config-local.bat
    echo Configura tus credenciales antes de continuar.
    pause
    exit /b 1
)

call config-local.bat

echo [1/5] Comprobando Docker...
docker info >nul 2>&1
if errorlevel 1 (
    echo Abre Docker Desktop e intenta nuevamente.
    pause
    exit /b 1
)

echo [2/5] Preparando PostgreSQL...

docker container inspect pulsepass-db >nul 2>&1

if errorlevel 1 (
    docker compose up -d
) else (
    docker start pulsepass-db
)

if errorlevel 1 goto error

set /a attempts=0

:wait_db
docker exec pulsepass-db pg_isready -U postgres -d pulsepass >nul 2>&1
if not errorlevel 1 goto db_ready

set /a attempts+=1
if %attempts% GEQ 30 goto error
timeout /t 2 /nobreak >nul
goto wait_db

:db_ready

echo [3/5] Comprobando dependencias del frontend...

if not exist "frontend\node_modules" (
    pushd frontend
    call npm install
    if errorlevel 1 (
        popd
        goto error
    )
    popd
)

echo [4/5] Iniciando Backend...
start "PulsePass Backend" /D "%~dp0backend" cmd /k mvnw.cmd spring-boot:run

echo [5/5] Iniciando Frontend...
start "PulsePass Frontend" /D "%~dp0frontend" cmd /k npm run dev

timeout /t 20 /nobreak >nul

start "" "http://localhost:5173"

echo Revisa que ambos servidores hayan iniciado.
pause
exit /b 0

:error
echo Error durante el inicio de PulsePass.
pause
exit /b 1
