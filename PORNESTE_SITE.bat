@echo off
cd /d "%~dp0"
title LUME STUDIO - Start
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js nu este instalat. Instaleaza Node.js LTS de la https://nodejs.org/
  pause
  exit /b 1
)
if not exist node_modules (
  echo Instalez componentele necesare pentru prima pornire...
  call npm.cmd install
  if errorlevel 1 (
    echo Instalarea a esuat. Verifica internetul si incearca din nou.
    pause
    exit /b 1
  )
)
echo Pornesc LUME STUDIO. Pastreaza aceasta fereastra deschisa.
call npm.cmd run dev
pause
