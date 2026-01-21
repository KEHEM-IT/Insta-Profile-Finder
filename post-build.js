import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Copy manifest.json
const manifestSrc = path.join(__dirname, 'manifest.json');
const manifestDest = path.join(__dirname, 'dist', 'manifest.json');
fs.copyFileSync(manifestSrc, manifestDest);
console.log('✓ Copied manifest.json');

// Copy icon files if they exist
const icons = ['icon16.png', 'icon48.png', 'icon128.png'];
icons.forEach(icon => {
  const src = path.join(__dirname, icon);
  const dest = path.join(__dirname, 'dist', icon);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`✓ Copied ${icon}`);
  } else {
    console.log(`⚠ ${icon} not found - please copy manually`);
  }
});

console.log('\n✅ Post-build complete!');
