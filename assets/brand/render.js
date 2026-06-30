const sharp = require('sharp');
const path = require('path');

const brand = __dirname;
const out = path.join(brand, '..', 'images');

const jobs = [
  { svg: 'icon.svg',     png: 'icon.png',          size: 1024 },
  { svg: 'adaptive.svg', png: 'adaptive-icon.png', size: 1024 },
  { svg: 'favicon.svg',  png: 'favicon.png',       size: 256  },
  { svg: 'splash.svg',   png: 'splash-icon.png',   width: 1080, height: 1350 },
];

(async () => {
  for (const j of jobs) {
    const input = path.join(brand, j.svg);
    const dest = path.join(out, j.png);
    const resize = j.size
      ? { width: j.size, height: j.size }
      : { width: j.width, height: j.height };
    await sharp(input, { density: 384 })
      .resize({ ...resize, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(dest);
    console.log('rendered', j.png, JSON.stringify(resize));
  }
  console.log('done');
})().catch((e) => { console.error(e); process.exit(1); });
