#!/bin/bash

echo "========================================"
echo "Instagram Profile Finder - Build Script"
echo "========================================"
echo ""

echo "[1/4] Building extension..."
npm run build
if [ $? -ne 0 ]; then
  echo "Build failed!"
  exit 1
fi

echo ""
echo "[2/4] Copying manifest..."
cp manifest.json dist/
if [ $? -ne 0 ]; then
  echo "Failed to copy manifest.json"
  exit 1
fi

echo "[3/4] Copying icons..."
if [ -f icon16.png ]; then
  cp icon16.png icon48.png icon128.png dist/
  echo "Icons copied successfully"
else
  echo "Warning: Icon files not found. Please copy icon16.png, icon48.png, icon128.png to the dist folder."
fi

echo ""
echo "[4/4] Build complete!"
echo ""
echo "========================================"
echo "NEXT STEPS:"
echo "========================================"
echo "1. Open Chrome and go to chrome://extensions/"
echo "2. Enable 'Developer mode'"
echo "3. Click 'Load unpacked'"
echo "4. Select the 'dist' folder"
echo "========================================"
echo ""
