import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { radovi } from '../src/data/izvedeniRadovi.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const origin = 'https://redcarpet.hr';

const landingPaths = [
  '/ciscenje-hotela/',
  '/ciscenje-domova-za-starije/',
  '/ciscenje-vrtica-i-skola/',
  '/ciscenje-poslovnih-prostora/',
  '/ciscenje-tapeciranih-stolica/',
  '/ciscenje-madraca-za-ustanove/',
  '/impregnacija-tekstila/',
  '/suradnja-s-kooperantima/',
  '/ciscenje-restorana-i-kafica/',
  '/ciscenje-konferencijskih-dvorana/',
  '/ciscenje-kina-i-kazalista/',
  '/ciscenje-brodova-i-jahti/',
];
const b2bPaths = ['/', '/dubinsko-ciscenje-tepisona/', ...landingPaths, '/izvedeni-radovi/'];

const projectPaths = radovi.map(({ slug }) => `/izvedeni-radovi/${slug}/`);
assert.ok(projectPaths.length >= 15, 'Portfolio mora sadržavati najmanje 15 javnih projekata.');
assert.equal(new Set(projectPaths).size, projectPaths.length, 'Svaki izvedeni projekt mora imati jedinstveni slug.');

const htmlPathFor = (urlPath) => urlPath === '/'
  ? path.join(dist, 'index.html')
  : path.join(dist, ...urlPath.split('/').filter(Boolean), 'index.html');

const canonicalFrom = (html) => html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];
const robotsFrom = (html) => html.match(/<meta name="robots" content="([^"]+)"/i)?.[1] ?? '';

for (const urlPath of [...b2bPaths, ...projectPaths]) {
  const html = await readFile(htmlPathFor(urlPath), 'utf8');
  assert.doesNotMatch(robotsFrom(html), /(?:^|\s|,)noindex(?:\s|,|$)/i, `${urlPath} ne smije biti noindex.`);
  assert.equal(canonicalFrom(html), `${origin}${urlPath}`, `${urlPath} mora imati vlastiti kanonski URL.`);
}

const portfolioHtml = await readFile(htmlPathFor('/izvedeni-radovi/'), 'utf8');
for (const projectPath of projectPaths) {
  assert.match(portfolioHtml, new RegExp(`href="${projectPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`), `Nedostaje interni link na ${projectPath}`);
}

const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.equal(new Set(sitemapUrls).size, sitemapUrls.length, 'Sitemap ne smije sadržavati duplikate.');

for (const url of sitemapUrls) {
  assert.ok(url.startsWith(`${origin}/`), `Sitemap URL mora biti na kanonskoj domeni: ${url}`);
  const urlPath = new URL(url).pathname;
  assert.ok(urlPath.endsWith('/'), `Kanonski sitemap URL mora završavati kosom crtom: ${url}`);
  const html = await readFile(htmlPathFor(urlPath), 'utf8');
  assert.equal(canonicalFrom(html), url, `Sitemap URL nije jednak canonical oznaci: ${url}`);
  assert.doesNotMatch(robotsFrom(html), /(?:^|\s|,)noindex(?:\s|,|$)/i, `Sitemap ne smije sadržavati noindex URL: ${url}`);
}

for (const requiredPath of [...b2bPaths, ...projectPaths]) {
  assert.ok(sitemapUrls.includes(`${origin}${requiredPath}`), `Sitemap ne sadrži ${requiredPath}`);
}

const robots = await readFile(path.join(dist, 'robots.txt'), 'utf8');
assert.match(robots, /^User-agent:\s*\*$/im);
assert.match(robots, /^Allow:\s*\/$/im);
assert.match(robots, /^Sitemap:\s*https:\/\/redcarpet\.hr\/sitemap\.xml$/im);

async function findHeaders(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      const nested = await findHeaders(fullPath);
      if (nested) return nested;
    } else if (entry.name === '_headers') {
      return fullPath;
    }
  }
}

const headersPath = await findHeaders(dist);
if (headersPath) {
  const headers = await readFile(headersPath, 'utf8');
  assert.doesNotMatch(headers, /x-robots-tag\s*:\s*[^\r\n]*noindex/i, 'Cloudflare _headers ne smije nenamjerno slati noindex.');
}

// Dedicated checks for all twelve B2B landing pages: rendered content, media and homepage discovery.
const homepageHtml = await readFile(htmlPathFor('/'), 'utf8');
for (const urlPath of landingPaths) {
  assert.ok(homepageHtml.includes('href="' + urlPath + '"'), 'Naslovnica nema poveznicu na ' + urlPath);
}
for (const urlPath of landingPaths) {
  const html = await readFile(htmlPathFor(urlPath), 'utf8');
  assert.match(html, /hero-photo--natural/, urlPath + ': originalne proporcije naslovne fotografije');
  assert.match(html, /b2b-gallery--natural/, urlPath + ': originalne proporcije galerije');
  if (urlPath === '/ciscenje-tapeciranih-stolica/') assert.match(html, /contact-photo--natural/, urlPath + ': originalne proporcije kontaktne fotografije');
}
const seoTitles = new Set();
const descriptions = new Set();
const headings = new Set();
for (const urlPath of landingPaths) {
  const html = await readFile(htmlPathFor(urlPath), 'utf8');
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  assert.ok(main, `Nedostaje glavni sadržaj na ${urlPath}`);
  const h1 = [...main.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  assert.equal(h1.length, 1, `${urlPath}: potrebno je točno jedno H1 zaglavlje`);
  const heading = h1[0][1].replace(/<[^>]+>/g, '').trim();
  assert.ok(heading && !headings.has(heading), `${urlPath}: prazan ili dupliciran H1`);
  headings.add(heading);
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/i)?.[1];
  assert.ok(title && !seoTitles.has(title), `${urlPath}: nedostaje jedinstveni title`);
  assert.ok(description && !descriptions.has(description), `${urlPath}: nedostaje jedinstven metaopis`);
  seoTitles.add(title);
  descriptions.add(description);
  assert.ok([...main.matchAll(/<details\b[^>]*class="[^"]*faq-item/g)].length >= 5, `${urlPath}: nedostaje FAQ sadržaj`);
  assert.match(main, /id="poslovni-upit"/);
  assert.match(main, /id="contact-form"/);
  assert.match(main, /href="tel:\+385913393333"/);
  const schemas = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(match => JSON.parse(match[1]));
  const service = schemas.find(item => item['@type'] === 'Service');
  assert.equal(service?.url, origin + urlPath, `${urlPath}: Service URL`);
  assert.equal(service?.provider?.['@id'], origin + '/#red-carpet');
  assert.equal(service?.description, description.replaceAll('&amp;', '&').replaceAll('&quot;', '"'));
  const breadcrumb = schemas.find(item => item['@type'] === 'BreadcrumbList');
  assert.equal(breadcrumb?.itemListElement.at(-1)?.item, origin + urlPath, `${urlPath}: BreadcrumbList URL`);
  const ogImage = html.match(/<meta property="og:image" content="([^"]+)"/i)?.[1];
  assert.ok(ogImage?.startsWith(origin + '/'));
  await readFile(path.join(dist, new URL(ogImage).pathname));
  const images = [...main.matchAll(/<img\b[^>]*>/gi)].map(match => match[0]);
  assert.ok(images.length >= 2, `${urlPath}: nedostaju fotografije`);
  for (const tag of images) {
    const src = tag.match(/\bsrc="([^"]+)"/)?.[1];
    assert.match(tag, /\balt="[^"]+"/, `${urlPath}: prazan ALT`);
    assert.match(tag, /\bwidth="[1-9][0-9]*"/);
    assert.match(tag, /\bheight="[1-9][0-9]*"/);
    if (src?.startsWith('/')) await readFile(path.join(dist, src));
    const srcset = tag.match(/\bsrcset="([^"]+)"/)?.[1];
    if (srcset) for (const variant of srcset.split(',')) {
      const file = variant.trim().split(/\s+/)[0];
      if (file.startsWith('/')) await readFile(path.join(dist, file));
    }
  }
  assert.ok(images.some(tag => /fetchpriority="high"/.test(tag)), `${urlPath}: nedostaje prioritet naslovne fotografije`);
  for (const match of main.matchAll(/\bhref="(\/[^"]*)"/g)) {
    const target = new URL(match[1], origin);
    if (target.pathname.endsWith('/')) {
      const targetHtml = await readFile(htmlPathFor(target.pathname), 'utf8');
      if (target.hash) assert.ok(targetHtml.includes('id="' + target.hash.slice(1) + '"'), `${urlPath}: nedostaje sidro ${match[1]}`);
    }
  }
}


// Dedicated sales page and its partner guides: preserve existing URL, contact anchors, original images and backlink.
const partnerPath = '/suradnja-s-kooperantima/';
const partnerHtml = await readFile(htmlPathFor(partnerPath), 'utf8');
assert.match(partnerHtml, /Vi ugovarate posao\./);
assert.match(partnerHtml, /Mi ga izvršavamo\./);
assert.match(partnerHtml, /id="suradnja"/);
assert.match(partnerHtml, /https:\/\/wa\.me\/385913393333/);
for (const image of [
  '/media/kooperanti/dubinsko-ciscenje-tepisona-naslovna.webp',
  "/media/izvedeni-radovi/dubinsko-ciscenje-tepisona-hotel-zagreb-430-m2/hotelski-hodnik-zagreb-430-m2.webp",
  "/media/izvedeni-radovi/dubinsko-ciscenje-tepisona-konferencijske-dvorane-hotel-zagreb/hotel-zagreb-konferencijske-dvorane-tepison-06.webp",
  "/media/izvedeni-radovi/ciscenje-tepiha-hotelski-restoran/ciscenje-tepiha-hotelski-restoran-01.webp",
  "/media/izvedeni-radovi/dubinsko-ciscenje-tepisona-poslovna-zgrada-istra/poslovna-zgrada-istra-tepison-05.webp",
]) {
  assert.ok(partnerHtml.includes(image), 'Kooperanti: nedostaje izvorna fotografija ' + image);
}

for (const slug of ['kooperant-ili-vlastita-oprema-za-pranje-tepisona','kako-pripremiti-upit-za-kooperanta-ciscenje-tepisona']) {
  const advicePath = '/savjeti/' + slug + '/';
  assert.ok(partnerHtml.includes('href="' + advicePath + '"'), 'Kooperanti: nedostaje vodič ' + slug);
  assert.ok(sitemapUrls.includes(origin + advicePath), 'Vodič nije u sitemapu ' + slug);
  const articleHtml = await readFile(htmlPathFor(advicePath), 'utf8');
  assert.equal(canonicalFrom(articleHtml), origin + advicePath);
  assert.ok(articleHtml.includes('href="' + partnerPath + '"'), 'Nedostaje poveznica na suradnju ' + slug);
  const schemas = [...articleHtml.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(match => JSON.parse(match[1]));
  assert.equal(schemas.find(schema => schema['@type'] === 'Article')?.datePublished, '2026-12-24');
}

console.log(`SEO provjera prošla: ${b2bPaths.length} javnih B2B URL-ova, ${projectPaths.length} projekata i ${sitemapUrls.length} sitemap URL-ova.`);
