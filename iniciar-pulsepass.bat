
@echo off
title PulsePass - Automatic Startup
cd /d "%~dp0"

echo =====================================
echo         INICIANDO PULSEPASS
echo =====================================

echo [1/4] Comprobando Docker...
docker info >nul 2>&1
if errorlevel 1 (
    echo Abre Docker Desktop e intenta nuevamente.
    pause
    exit /b 1
)

echo [2/4] Iniciando PostgreSQL...
docker start pulsepass-db
if errorlevel 1 (
    echo Error al iniciar PostgreSQL.
    pause
    exit /b 1
)

docker exec pulsepass-db pg_isready -U postgres -d pulsepass
if errorlevel 1 (
    echo PostgreSQL aun no esta listo. Intenta nuevamente.
    pause
    exit /b 1
)

if not exist "config-local.bat" (
    echo No se encontro config-local.bat
    pause
    exit /b 1
)

call config-local.bat

echo [3/4] Iniciando Backend...
start "PulsePass Backend" /D "%~dp0backend" cmd /k mvnw.cmd spring-boot:run

echo [4/4] Iniciando Frontend...
start "PulsePass Frontend" /D "%~dp0frontend" cmd /k npm run dev

echo Esperando el inicio de los servidores...
timeout /t 20 /nobreak >nul

start "" "http://localhost:5173"

echo =====================================
echo Revisa las terminales de PulsePass.
echo =====================================
pause
