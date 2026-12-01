import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const source = path.join('src','media-parts','hotel-80-soba');
const destination = path.join('public','media','izvedeni-radovi','kemijsko-ciscenje-tepisona-hotel-80-soba','hotel-80-soba-video-web.mp4');
const expectedSha256 = 'e97ab1f761a1b78a1ffb99134d4d1f1d83b52fd887291f8eaecbb6fb49f592d7';
const expectedBytes = 2641470;
const parts = fs.readdirSync(source).filter(f => /^part-\d{2}\.bin$/.test(f)).sort();
if (parts.length !== 12) throw new Error('Incomplete portfolio video chunks');
const buffers = parts.map(f => fs.readFileSync(path.join(source,f)));
const video = Buffer.concat(buffers);
if (video.length !== expectedBytes || createHash('sha256').update(video).digest('hex') !== expectedSha256) {
  throw new Error('Portfolio video integrity check failed');
}
fs.mkdirSync(path.dirname(destination), {recursive:true});
fs.writeFileSync(destination,video);
console.log('Verified and assembled hotel video: ' + video.length + ' bytes');
