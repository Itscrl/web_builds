@echo off
cd /d "%~dp0"
echo Starting AXA Ascendra Prime local preview on http://127.0.0.1:4190/ ...
start "" "http://127.0.0.1:4190/"
node ".\tools\serve.mjs"
pause
