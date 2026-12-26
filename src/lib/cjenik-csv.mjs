import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';

export const stableCsv = '/cjenik/aktualni.csv';
export const manifest = JSON.parse(await readFile(new URL('../data/cjenik-csv.json', import.meta.url), 'utf8'));
export const currentCsv = manifest.versions.at(-1);
export function csvFilename(version, config = manifest) {
  return [config.maticniBroj, config.mjesto, 'USLUGE', version.number, version.publishedAt ?? 'NACRT'].join('_') + '.csv';
}
export function archiveCsv(version, config = manifest) {
  return '/cjenik/arhiva/csv/' + csvFilename(version, config);
}
export function validateManifest(config) {
  if (!/^\d{8}$/.test(config.maticniBroj) || config.mjesto !== 'ZA_SVA_PRODAJNA_MJESTA') throw Error('Provjeri MBO i opseg zajedničkog cjenika.');
  if (!Array.isArray(config.versions) || !config.versions.length) throw Error('Nedostaju verzije cjenika.');
  let previous = 0, lastDate = '';
  for (const [i, version] of config.versions.entries()) {
    if (!/^\d{4}$/.test(version.number) || Number(version.number) <= previous) throw Error('Broj pohrane mora biti rastući i jedinstven.');
    previous = Number(version.number);
    if (!/^cjenik\/arhiva\/[\d-]+\/cjenik\.csv$/.test(version.source)) throw Error('Izvor mora biti nepromjenjiv datirani arhivski CSV.');
    if (!/^[a-f0-9]{64}$/.test(version.sha256)) throw Error('Nedostaje SHA-256 izvora arhive.');
    if (version.publishedAt === null) {
      if (i !== config.versions.length - 1) throw Error('Samo zadnja verzija može biti nacrt.');
      continue;
    }
    const match = /^(\d{4})(\d{2})(\d{2})_(\d{2})(\d{2})$/.exec(version.publishedAt);
    if (!match) throw Error('Vrijeme objave mora biti GGGGMMDD_SSMM.');
    const [, y, m, d, hh, mm] = match;
    const iso = y + '-' + m + '-' + d;
    const date = new Date(iso + 'T00:00:00Z');
    if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0,10) !== iso || +hh > 23 || +mm > 59 || version.publishedAt <= lastDate) throw Error('Neispravan ili nerastući datum objave.');
    lastDate = version.publishedAt;
  }
}
function parseCsv(input) {
  const csv = input.replace(/^\uFEFF/, '');
  const rows = []; let row = [], cell = '', quoted = false, closed = false;
  for (let i=0; i<csv.length; i++) {
    const c=csv[i];
    if (quoted) {
      if (c === '"') { if (csv[i+1] === '"') { cell += '"'; i++; } else { quoted = false; closed = true; } }
      else cell += c;
    } else if (c === '"') {
      if (cell || closed) throw Error('Neispravan navodnik u CSV-u.');
      quoted = true;
    } else if (c === ';' || c === '\r' || c === '\n') {
      row.push(cell); cell=''; closed=false;
      if (c !== ';') { if (c==='\r' && csv[i+1]==='\n') i++; rows.push(row); row=[]; }
    } else {
      if (closed) throw Error('Neispravno zatvoreno CSV polje.');
      cell += c;
    }
  }
  if (quoted) throw Error('Nezatvoren CSV navodnik.');
  if (row.length || cell || closed) { row.push(cell); rows.push(row); }
  return rows;
}
const headers = ['Šifra usluge','Naziv usluge','Jedinica mjere','Maloprodajna cijena EUR','Bazna cijena EUR','Datum bazne cijene','Posebni oblik prodaje','Naziv posebnog oblika prodaje'];
const quote = v => /[;"\r\n]/.test(v) ? '"' + v.replaceAll('"','""') + '"' : v;
export function convertCsv(input) {
  const [header, ...rows] = parseCsv(input);
  if (!header || header.join(';') !== headers.join(';') || !rows.length) throw Error('Neočekivan format izvornog cjenika.');
  const result = [['Naziv usluge','Maloprodajna cijena EUR','Posebni oblik prodaje','Bazna cijena EUR']];
  const seen = new Set();
  for (const row of rows) {
    const [, name, unit, price, base, , special] = row;
    if (row.length !== headers.length || !name?.trim() || !unit?.trim() || !/^\d+,\d{2}$/.test(price) || !/^\d+,\d{2}$/.test(base) || !['da','ne'].includes(special)) throw Error('Nedostaje naziv, jedinica, cijena, bazna cijena ili status posebne prodaje.');
    const service = name + ' (' + unit + ')';
    if (seen.has(service) || /^[=+@-]/.test(service)) throw Error('Duplikat ili nesiguran naziv usluge: ' + service);
    seen.add(service);
    result.push([service,price,special,base]);
  }
  return result.map(row => row.map(quote).join(';')).join('\r\n') + '\r\n';
}
export async function generatePriceCsv({outDir, publicDir, config = manifest, production = false}) {
  validateManifest(config);
  const latest = config.versions.at(-1);
  if (production && !latest.publishedAt) throw Error('Objava CSV-a blokirana: nedostaje potvrđena vremenska oznaka.');
  const write = async (path, body) => {
    const target = join(outDir, path.replace(/^\//,''));
    await mkdir(dirname(target), {recursive:true});
    await writeFile(target, body, 'utf8');
  };
  let content;
  for (const version of config.versions) {
    const bytes = await readFile(join(publicDir,version.source));
    if (createHash('sha256').update(bytes).digest('hex') !== version.sha256) throw Error('Izvor arhive promijenjen: ' + version.source);
    const input = new TextDecoder('utf-8', {fatal:true}).decode(bytes);
    content = convertCsv(input);
    if (version.publishedAt) await write(archiveCsv(version, config), content);
  }
  await write(stableCsv, content);
  const headersPath = join(outDir,'_headers');
  let existing = '';
  try { existing = await readFile(headersPath,'utf8'); } catch (e) { if (e.code !== 'ENOENT') throw e; }
  const block = stableCsv + '\n  Content-Type: text/csv; charset=utf-8\n  Content-Disposition: attachment; filename="' + csvFilename(latest, config) + '"\n  Cache-Control: no-store\n/cjenik/arhiva/csv/*\n  Content-Type: text/csv; charset=utf-8\n  Cache-Control: public, max-age=86400\n';
  if (existing.includes(stableCsv + '\n')) throw Error('Duplicirana konfiguracija _headers.');
  await write('_headers', existing.trimEnd() + '\n' + block);
  return content;
}
