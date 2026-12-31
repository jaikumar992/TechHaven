@echo off
cd /d "%~dp0"
node -e "process.exit(process.versions.node.split('.')[0]==='24'?0:1)"
if errorlevel 1 (
 echo Please install Node.js 24 LTS from https://nodejs.org/
 pause
 exit /b 1
)
if not exist "node_modules\.bin\next.cmd" (
 echo Installing packages. Internet required on first run.
 call npm ci
 if errorlevel 1 (
 pause
 exit /b 1
 )
)
echo Open the Local URL printed below. Keep this window open.
call npm run dev
pause
