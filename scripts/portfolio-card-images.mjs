import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { radovi } from '../src/data/izvedeniRadovi.js';

const publicDir = new URL('../public/', import.meta.url);
const outputDir = new URL('media/portfolio-cards/', publicDir);
const manifestDir = new URL('../src/generated/', import.meta.url);
const cardWidths = [400, 640, 800];

export async function generatePortfolioCardImages() {
  await Promise.all([
    mkdir(outputDir, { recursive: true }),
    mkdir(manifestDir, { recursive: true }),
  ]);
  const manifest = {};

  for (const { slug, images: [cover] } of radovi) {
    if (!cover) continue;

    const source = await readFile(new URL(cover.slice(1), publicDir));
    const image = sharp(source).autoOrient();
    const { autoOrient } = await image.metadata();
    const widths = [...new Set(cardWidths.map(width => Math.min(width, autoOrient.width)))];

    manifest[slug] = await Promise.all(widths.map(async width => {
      const { data, info } = await image.clone()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 76 })
        .toBuffer({ resolveWithObject: true });
      const hash = createHash('sha256').update(data).digest('hex').slice(0, 10);
      const filename = `${slug}-${info.width}-${hash}.webp`;
      await writeFile(new URL(filename, outputDir), data);

      return { src: `/media/portfolio-cards/${filename}`, width: info.width, height: info.height };
    }));
  }

  await writeFile(
    new URL('portfolio-card-images.json', manifestDir),
    JSON.stringify(manifest),
  );
}
