@echo off
echo Cleaning up old dependencies...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del package-lock.json

echo.
echo Installing fresh dependencies...
call npm install

echo.
echo Building extension...
call npm run build

if exist dist (
  echo.
  echo Copying manifest...
  copy manifest.json dist\ >nul
  
  echo Copying icons...
  if exist icon16.png (
    copy icon16.png dist\ >nul
    copy icon48.png dist\ >nul
    copy icon128.png dist\ >nul
    echo Icons copied successfully
  ) else (
    echo Warning: Icon files not found
  )
  
  echo.
  echo ========================================
  echo BUILD SUCCESSFUL!
  echo ========================================
  echo Load the 'dist' folder in Chrome Extensions
  echo.
) else (
  echo.
  echo BUILD FAILED!
)

pause
