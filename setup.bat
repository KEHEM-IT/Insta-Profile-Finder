@echo off
echo ========================================
echo   COMPLETE SETUP AND BUILD
echo ========================================
echo.

echo Step 1: Copying icon files to root...
if exist icon16.png (
  echo Icons already exist in root
) else (
  echo Please manually copy the 3 icon files to this directory first!
  echo - icon16.png
  echo - icon48.png  
  echo - icon128.png
  echo.
  echo Then run this script again.
  pause
  exit /b 1
)

echo.
echo Step 2: Building extension...
call npm run build

echo.
echo Step 3: Verifying dist folder...
if not exist "dist\manifest.json" (
  echo Copying manifest manually...
  copy manifest.json dist\ >nul
)

if not exist "dist\icon16.png" (
  echo Copying icons manually...
  copy icon*.png dist\ >nul
)

echo.
echo ========================================
echo   BUILD COMPLETE!
echo ========================================
echo.
echo Files in dist folder:
dir dist /b
echo.
echo ========================================
echo   LOAD IN CHROME:
echo ========================================
echo 1. Open chrome://extensions/
echo 2. Enable "Developer mode"
echo 3. Click "Load unpacked"  
echo 4. Select this folder:
echo    D:\Web\Extensions\CHROME\Profile_Finder\dist
echo ========================================
echo.
pause
