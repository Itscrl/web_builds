@echo off
cd /d "%~dp0"
echo Building AXA Ascendra Prime GoHighLevel Release...
node ".\tools\build.mjs" --release
pause
