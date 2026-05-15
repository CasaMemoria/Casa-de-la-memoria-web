import sharp from 'sharp';
import { readdirSync, existsSync } from 'fs';
import { join, parse } from 'path';

const dir = 'imagenes';
const files = readdirSync(dir);
const extensions = ['.jpg', '.jpeg', '.png'];

for (const file of files) {
  const ext = parse(file).ext.toLowerCase();
  if (!extensions.includes(ext)) continue;

  const inputPath = join(dir, file);
  const outputName = parse(file).name + '.webp';
  const outputPath = join(dir, outputName);

  await sharp(inputPath)
    .webp({ quality: 80 })
    .toFile(outputPath);

  console.log(`${file} → ${outputName}`);
}

console.log('Done!');
