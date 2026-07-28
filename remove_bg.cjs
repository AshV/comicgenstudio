const Jimp = require('jimp');
const fs = require('fs');
const path = require('path');

const colorDistance = (c1, c2) => {
  return Math.max(Math.abs(c1.r - c2.r), Math.abs(c1.g - c2.g), Math.abs(c1.b - c2.b));
};

async function processImage(file) {
  console.log('Processing', file);
  const image = await Jimp.read(file);
  
  const w = image.bitmap.width;
  const h = image.bitmap.height;
  
  const bgColorInt = image.getPixelColor(0, 0);
  const bg = Jimp.intToRGBA(bgColorInt);
  
  const visited = new Uint8Array(w * h);
  const stack = [{x: 0, y: 0}];
  
  while (stack.length > 0) {
    const {x, y} = stack.pop();
    const idx = y * w + x;
    
    if (x < 0 || x >= w || y < 0 || y >= h) continue;
    if (visited[idx]) continue;
    visited[idx] = 1;
    
    const colorInt = image.getPixelColor(x, y);
    const color = Jimp.intToRGBA(colorInt);
    
    if (colorDistance(color, bg) < 25) {
      image.setPixelColor(0x00000000, x, y);
      
      stack.push({x: x+1, y});
      stack.push({x: x-1, y});
      stack.push({x, y: y+1});
      stack.push({x, y: y-1});
    }
  }
  
  await image.writeAsync(file);
}

const dir = 'public/avatars';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.png'));

(async () => {
  for (const f of files) {
    await processImage(path.join(dir, f));
  }
  console.log('Done');
})();
