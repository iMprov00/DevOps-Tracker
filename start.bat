@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo Запускаю программу прогресса DevOps-Tracker...
echo Сначала забираю свежие изменения из репозитория.
echo.

where git >nul 2>nul
if %errorlevel%==0 (
  git pull --ff-only
  if errorlevel 1 (
    echo Не удалось обновить файлы из репозитория.
    echo Программа всё равно откроется, но данные могут быть старыми.
    echo.
  ) else (
    echo Файлы обновлены.
    echo.
  )
) else (
  echo Git не найден. Не могу забрать изменения из репозитория.
  echo.
)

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
