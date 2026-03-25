@echo off
chcp 65001 >nul
echo ========================================
echo   Отправка на GitHub
echo ========================================
echo.

cd /d "%~dp0"

echo Введите ваш логин GitHub:
set /p GITHUB_USER=

echo.
echo Введите название репозитория (или нажмите Enter для romantic-landing):
set /p REPO_NAME=
if "%REPO_NAME%"=="" set REPO_NAME=romantic-landing

echo.
echo ========================================
echo   Данные для отправки:
echo ========================================
echo   Логин: %GITHUB_USER%
echo   Репозиторий: %REPO_NAME%
echo.

echo Добавление remote...
git remote remove origin 2>nul
git remote add origin https://github.com/%GITHUB_USER%/%REPO_NAME%.git

echo Отправка кода...
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo   УСПЕШНО!
    echo ========================================
    echo.
    echo Ваш сайт будет доступен по ссылке:
    echo https://%GITHUB_USER%.github.io/%REPO_NAME%/
    echo.
    echo Не забудьте включить GitHub Pages:
    echo Settings ^> Pages ^> Branch: main ^> /root
    echo.
) else (
    echo.
    echo ========================================
    echo   ОШИБКА ОТПРАВКИ
    echo ========================================
    echo.
    echo Возможные причины:
    echo 1. Репозиторий не создан на GitHub
    echo 2. Неверный логин или пароль
    echo 3. Требуется Personal Access Token
    echo.
    echo Создайте токен: https://github.com/settings/tokens
    echo.
)

pause
