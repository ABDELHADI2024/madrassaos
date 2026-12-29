@echo off
cd /d "%~dp0"
where node.exe >nul 2>&1
if errorlevel 1 (
 echo Node.js absent. Ouverture directe du fichier de connexion.
 start "" "ui\login.html"
 exit /b
)
node.exe serve.cjs
if errorlevel 1 pause
