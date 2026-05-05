@echo off
set PATH=%~dp0node;%PATH%
start http://localhost:5173
npm run dev
pause
