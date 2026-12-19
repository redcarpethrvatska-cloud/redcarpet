import { readFile, writeFile } from 'node:fs/promises';
const posts = JSON.parse(await readFile(new URL('../src/data/scheduledPosts.json', import.meta.url), 'utf8'));
const stateFile = new URL('../src/data/scheduled-publication.json', import.meta.url);
const state = JSON.parse(await readFile(stateFile, 'utf8'));
const due = posts.filter(p => Date.parse(p.publishedAt) <= Date.now()).sort((a,b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))[0];
if (due && (!state.releasedThrough || Date.parse(due.publishedAt) > Date.parse(state.releasedThrough))) {
  await writeFile(stateFile, JSON.stringify({releasedThrough:due.publishedAt}, null, 2) + '\n');
  console.log('Released through', due.publishedAt);
} else console.log('No new articles due.');
