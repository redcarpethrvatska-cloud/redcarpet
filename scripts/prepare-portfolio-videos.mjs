import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { radovi } from '../src/data/izvedeniRadovi.js';

function run(command, args) {
  const task = spawnSync(command, args, { encoding: 'utf8' });
  if (task.error || task.status !== 0) {
    throw new Error(`${command} failed: ${task.error?.message ?? task.stderr}`);
  }
  return task.stdout;
}

const manifest = {};
const sources = [...new Set(radovi.flatMap(project => project.videos))];
for (const src of sources) {
  if (!src.startsWith('/media/izvedeni-radovi/') || !src.endsWith('.mp4')) {
    throw new Error(`Unexpected portfolio video path: ${src}`);
  }
  const input = join('public', src.slice(1));
  if (!existsSync(input)) throw new Error(`Video is missing: ${input}`);
  const info = JSON.parse(run('ffprobe', [
    '-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height,sample_aspect_ratio:stream_side_data=rotation',
    '-of', 'json', input,
  ])).streams[0];
  const sar = info.sample_aspect_ratio?.split(':').map(Number);
  const pixelRatio = sar?.[0] > 0 && sar?.[1] > 0 ? sar[0] / sar[1] : 1;
  let width = Math.round(info.width * pixelRatio);
  let height = info.height;
  const rotation = info.side_data_list?.find(data => Number.isFinite(data.rotation))?.rotation ?? 0;
  if (Math.abs(rotation) % 180 === 90) [width, height] = [height, width];
  if (!width || !height) throw new Error(`Invalid dimensions: ${src}`);

  const poster = src.replace(/\.mp4$/, '-poster.webp');
  const output = join('public', poster.slice(1));
  mkdirSync(dirname(output), { recursive: true });
  const scale = Math.min(1, (width < height ? 540 : 960) / width, 960 / height);
  const posterWidth = Math.max(2, 2 * Math.round(width * scale / 2));
  const posterHeight = Math.max(2, 2 * Math.round(height * scale / 2));
  // No seeking: decode the first displayed frame, respecting rotation.
  run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', input,
    '-map', '0:v:0', '-frames:v', '1', '-vf', `scale=${posterWidth}:${posterHeight},setsar=1`,
    '-c:v', 'libwebp', '-quality', '82', output]);
  manifest[src] = { width, height, poster };
  console.log(`${width} × ${height}  ${poster}`);
}
writeFileSync('src/data/portfolioVideoMetadata.json', JSON.stringify(manifest, null, 2) + '\n');
console.log(`Prepared ${sources.length} portfolio video posters and dimensions.`);
