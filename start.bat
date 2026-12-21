@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo Запускаю программу прогресса DevOps-Tracker...
echo Сначала копирую свежие данные из репозитория.
echo.

where git >nul 2>nul
if errorlevel 1 (
  echo Git не найден. Не могу скопировать данные командой git.
  echo Страница всё равно откроется и попробует взять данные с GitHub.
  echo.
  goto :start_server
)

if not exist ".git\" (
  echo Эта папка ещё не подключена к репозиторию. Подключаю.
  git init
  git remote remove origin >nul 2>nul
  git remote add origin https://github.com/iMprov00/DevOps-Tracker.git
)

git remote get-url origin >nul 2>nul
if errorlevel 1 (
  git remote add origin https://github.com/iMprov00/DevOps-Tracker.git
)

git fetch origin main
if errorlevel 1 (
  echo Не удалось скачать данные из репозитория. Повторяю попытку.
  git fetch origin main
)

if errorlevel 1 (
  echo Не удалось скопировать свежие данные.
  echo Программа откроется на тех файлах, которые уже есть в папке.
  echo.
  goto :start_server
)

git reset --hard origin/main
if errorlevel 1 (
  echo Не удалось заменить файлы папки свежей копией.
  echo Программа откроется на тех файлах, которые уже есть.
  echo.
) else (
  git branch -M main >nul 2>nul
  git branch --set-upstream-to=origin/main main >nul 2>nul
  echo Данные скопированы из репозитория.
  echo.
)

:start_server
netstat -ano | findstr /R /C:":8765 .*LISTENING" >nul
if %errorlevel%==0 (
  echo Порт 8765 уже занят. Скорее всего, старое окно сервера ещё открыто.
  echo Закрой его и запусти start.bat снова, иначе можно увидеть устаревшую страницу.
  pause
  goto :eof
)

echo Адрес: http://127.0.0.1:8765/
echo Чтобы остановить, закрой это окно или нажми Ctrl+C.
echo.

where python >nul 2>nul
if %errorlevel%==0 (
  start "" cmd /c "timeout /t 1 /nobreak >nul & start http://127.0.0.1:8765/"
  python -m http.server 8765
  goto :eof
)

where py >nul 2>nul
if %errorlevel%==0 (
  start "" cmd /c "timeout /t 1 /nobreak >nul & start http://127.0.0.1:8765/"
  py -m http.server 8765
  goto :eof
)

echo Не найден Python. Установи Python и запусти этот файл снова.
pause
