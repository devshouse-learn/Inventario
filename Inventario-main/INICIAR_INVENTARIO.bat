@echo off
echo ========================================
echo   Sistema de Inventario v2.0
echo   DevHouse Team - 2026
echo ========================================
echo.

echo [INFO] Iniciando sistema de inventario...
echo.

REM Opción 1: Abrir versión standalone (sin dependencias)
echo [1] Abriendo version STANDALONE (sin instalacion)...
start "" "INVENTARIO_COMPLETO.html"

echo.
echo [2] Verificando si Node.js esta instalado...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ADVERTENCIA] Node.js no esta instalado
    echo.
    echo El sistema standalone ya esta abierto en tu navegador.
    echo.
    echo Si deseas usar el backend con base de datos:
    echo 1. Instala Node.js desde https://nodejs.org
    echo 2. Ejecuta este script nuevamente
    echo.
    goto :fin
)

echo [OK] Node.js encontrado
echo.

echo [3] Deseas iniciar tambien el servidor backend? (S/N)
set /p respuesta="> "

if /i "%respuesta%"=="S" (
    echo.
    echo [4] Instalando dependencias del backend...
    cd backend
    call npm install --silent
    
    echo.
    echo [5] Iniciando servidor backend en puerto 3000...
    start "Backend - Inventario API" cmd /k "node app.js"
    
    echo.
    echo [OK] Backend iniciado en http://localhost:3000
    cd ..
)

:fin
echo.
echo ========================================
echo   SISTEMA INICIADO
echo ========================================
echo.
echo Frontend Standalone: Abierto en navegador
echo Datos: LocalStorage del navegador
echo.
if /i "%respuesta%"=="S" (
    echo Backend API: http://localhost:3000
    echo Datos Backend: backend\productos.json
    echo.
)
echo Documentacion: README.md
echo.
echo Para cerrar el backend, cierra la ventana del servidor.
echo.
pause
