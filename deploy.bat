@echo off
chcp 65001 >nul
echo ========================================
echo   Развёртывание на GitHub Pages
echo ========================================
echo.

cd /d "%~dp0"

REM Проверка git
where git >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Git не найден!
    echo Установите git с https://git-scm.com
    pause
    exit /b 1
)

echo [1/5] Инициализация git...
if not exist ".git" (
    git init
    echo Git репозиторий создан
) else (
    echo Git репозиторий уже существует
)

echo.
echo [2/5] Добавление файлов...
git add -A

echo.
echo [3/5] Commit...
git commit -m "Deploy to GitHub Pages"

echo.
echo [4/5] Переименование ветки в main...
git branch -M main 2>nul

echo.
echo [5/5] Готово к отправке!
echo.
echo ========================================
echo   СЛЕДУЮЩИЕ ШАГИ:
echo ========================================
echo.
echo 1. Создайте репозиторий на GitHub:
echo    https://github.com/new
echo.
echo 2. Назовите его: romantic-landing
echo.
echo 3. Выполните команды:
echo.
echo    git remote add origin https://github.com/ВАШ_НИК/romantic-landing.git
echo    git push -u origin main
echo.
echo 4. Включите GitHub Pages:
echo    Settings ^> Pages ^> Branch: main ^> /root
echo.
echo ========================================

pause
