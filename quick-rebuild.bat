@echo off
echo Rebuilding extension...
call npm run build
echo.
echo Extension rebuilt! Please reload it in Chrome:
echo 1. Go to chrome://extensions/
echo 2. Click the refresh icon on the extension
echo 3. Try capturing a profile again
echo.
pause
