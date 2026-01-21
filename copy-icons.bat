@echo off
echo Copying icons to dist folder...
copy icon16.png dist\icon16.png >nul
copy icon48.png dist\icon48.png >nul
copy icon128.png dist\icon128.png >nul
echo.
echo Done! Icon files copied.
echo.
echo Verifying dist folder contents:
dir dist\*.png
echo.
pause
