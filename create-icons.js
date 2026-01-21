const fs = require('fs');
const { createCanvas } = require('canvas');

function createIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, '#833AB4');
  gradient.addColorStop(0.5, '#E1306C');
  gradient.addColorStop(1, '#FD1D1D');
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  
  ctx.strokeStyle = 'white';
  ctx.lineWidth = size / 10;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 3, 0, Math.PI * 2);
  ctx.stroke();
  
  ctx.fillStyle = 'white';
  ctx.beginPath();
  ctx.arc(size * 0.75, size * 0.25, size / 16, 0, Math.PI * 2);
  ctx.fill();
  
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(`icon${size}.png`, buffer);
}

createIcon(16);
createIcon(48);
createIcon(128);

console.log('Icons created successfully!');
