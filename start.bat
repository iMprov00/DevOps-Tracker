@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo Запускаю программу прогресса DevOps-Tracker...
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
