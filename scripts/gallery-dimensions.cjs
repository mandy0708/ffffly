// Record intrinsic sizes before building, so lazy images reserve their full space.
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');

async function main() {
  const root = path.join(__dirname, '..');
  const base = path.join(root, 'public/images/work/gallery');
  const dimensions = {};
  for (const directory of (await fs.readdir(base)).sort()) {
    const folder = path.join(base, directory);
    if (!(await fs.stat(folder)).isDirectory()) continue;
    for (const file of (await fs.readdir(folder)).sort()) {
      if (!/\.(png|jpe?g|gif|webp|avif)$/i.test(file)) continue;
      const metadata = await sharp(path.join(folder, file)).metadata();
      dimensions[`/images/work/gallery/${directory}/${encodeURIComponent(file)}`] = {
        width: metadata.width,
        height: metadata.pageHeight || metadata.height,
      };
    }
  }
  await fs.writeFile(path.join(root, 'lib/gallery-image-dimensions.json'), JSON.stringify(dimensions, null, 2) + '\n');
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
