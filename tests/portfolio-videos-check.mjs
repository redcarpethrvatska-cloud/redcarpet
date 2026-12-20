import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { radovi } from '../src/data/izvedeniRadovi.js';
import metadata from '../src/data/portfolioVideoMetadata.json' with { type: 'json' };

let checked = 0;
for (const project of radovi) {
  const html = await readFile(join('dist', 'izvedeni-radovi', project.slug, 'index.html'), 'utf8');
  const tags = [...html.matchAll(/<video\b([^>]*)>[\s\S]*?<source\b[^>]*src="([^"]+)"/g)];
  assert.equal(tags.length, project.videos.length, `Video count in ${project.slug}`);
  for (const [i, [, attrs, src]] of tags.entries()) {
    assert.equal(src, project.videos[i]);
    const item = metadata[src];
    assert.ok(item?.width > 0 && item?.height > 0);
    assert.ok(attrs.includes(`poster="${item.poster}"`));
    assert.ok(attrs.includes(`width="${item.width}"`) && attrs.includes(`height="${item.height}"`));
    assert.ok(attrs.includes('preload="none"'));
    assert.doesNotMatch(attrs, /\bautoplay\b/);
    const posterPath = join('dist', item.poster.slice(1));
    const { width, height } = await sharp(posterPath).metadata();
    assert.ok(Math.abs(width / height - item.width / item.height) < 0.01, `Poster aspect ratio: ${src}`);
    assert.ok((await stat(join('dist', src.slice(1)))).size > 0);
    checked++;
  }
}
console.log(`Portfolio video check passed: ${checked} videos, first-frame WebP posters, dimensions and no autoplay.`);
