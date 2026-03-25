@echo off
chcp 65001 >nul
setlocal EnableDelayedExpansion

echo ========================================
echo   Запуск проекта для Насти
echo ========================================
echo.

cd /d "%~dp0"

echo ТЕКУЩАЯ ДИРЕКТОРИЯ: %CD%
echo.

REM Проверка Python
where python >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Python не найден!
    echo Установите Python с https://python.org
    pause
    exit /b 1
)

REM Очистка портов
echo Очистка портов 3000-3002...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3000.*LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
    echo   Убит процесс %%a
)
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3001.*LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
    echo   Убит процесс %%a
)
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3002.*LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
    echo   Убит процесс %%a
)
timeout /t 1 /nobreak >nul
echo [OK]
echo.

REM Запуск сервера
echo Запуск HTTP сервера на порту 3001...
echo.

REM Создаём временный файл для проверки
echo 0 > "%TEMP%\server_ready.txt"

REM Запускаем сервер
start "HTTP Server" /B python -m http.server 3001 --bind 127.0.0.1

REM Ждём запуска
timeout /t 3 /nobreak >nul

REM Проверяем что сервер работает
netstat -ano | findstr ":3001.*LISTENING" >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Сервер не запустился!
    pause
    exit /b 1
)

REM Проверяем HTTP
curl -s -o nul http://localhost:3001/
if %errorlevel% neq 0 (
    echo [ERROR] Сервер не отвечает!
    pause
    exit /b 1
)

echo [OK] Сервер запущен
echo.
echo ========================================
echo   ОТКРЫТИЕ БРАУЗЕРА
echo ========================================
echo.

timeout /t 1 /nobreak >nul
start "" "http://localhost:3001"

echo.
echo ========================================
echo   ГОТОВО!
echo ========================================
echo.
echo   Сайт открыт в браузере
echo   URL: http://localhost:3001
echo.
echo   Сервер работает в фоне
echo   Для остановки закройте процесс Python
echo ========================================
echo.

pause
