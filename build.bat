@echo off
echo ========================================
echo Instagram Profile Finder - Build Script
echo ========================================
echo.

echo [1/4] Building extension (without type checking)...
call npm run build
if errorlevel 1 (
  echo Build failed!
  pause
  exit /b 1
)

echo.
echo [2/4] Copying manifest...
copy manifest.json dist\ >nul
if errorlevel 1 (
  echo Failed to copy manifest.json
  pause
  exit /b 1
)

echo [3/4] Copying icons...
if exist icon16.png (
  copy icon16.png dist\ >nul
  copy icon48.png dist\ >nul
  copy icon128.png dist\ >nul
  echo Icons copied successfully
) else (
  echo Warning: Icon files not found. Please copy icon16.png, icon48.png, icon128.png to the dist folder.
)

echo.
echo [4/4] Build complete!
echo.
echo ========================================
echo NEXT STEPS:
echo ========================================
echo 1. Open Chrome and go to chrome://extensions/
echo 2. Enable "Developer mode"
echo 3. Click "Load unpacked"
echo 4. Select the "dist" folder
echo ========================================
echo.
pause
