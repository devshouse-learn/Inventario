@echo off
echo ========================================
echo   Sistema de Inventario - Iniciador
echo ========================================
echo.

echo [1] Verificando Node.js...
node --version
if %errorlevel% neq 0 (
    echo ERROR: Node.js no esta instalado
    echo Por favor instala Node.js desde https://nodejs.org
    pause
    exit /b 1
)

echo.
echo [2] Instalando dependencias del backend...
cd backend
call npm install express cors
if %errorlevel% neq 0 (
    echo ERROR: No se pudieron instalar las dependencias
    pause
    exit /b 1
)

echo.
echo [3] Iniciando servidor backend...
start "Backend - Inventario" cmd /k "node app.js"

echo.
echo [4] Esperando 3 segundos para que el backend inicie...
timeout /t 3 /nobreak > nul

echo.
echo [5] Abriendo frontend en el navegador...
cd ..\frontend
start index.html

echo.
echo ========================================
echo   Sistema Iniciado Correctamente
echo ========================================
echo.
echo Backend: http://localhost:3000
echo Frontend: Se abrio en tu navegador
echo Datos: backend\productos.json
echo.
echo Presiona cualquier tecla para salir...
pause > nul
