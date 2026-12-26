// @ts-check
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { generatePriceCsv } from './src/lib/cjenik-csv.mjs';
import { defineConfig } from 'astro/config';
import { getPublishedScheduledPosts, scheduledPostUrl } from './src/lib/scheduledPosts.js';
import { generatePortfolioCardImages } from './scripts/portfolio-card-images.mjs';

export default defineConfig({
  integrations: [{
    name: 'price-list-csv',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        await generatePriceCsv({
          outDir: fileURLToPath(dir),
          publicDir: fileURLToPath(new URL('./public/', import.meta.url)),
          production: process.env.CF_PAGES_BRANCH === 'main',
        });
      },
    },
  }, {
    name: 'scheduled-article-sitemap',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const sitemap = new URL('sitemap.xml', dir);
        const xml = await readFile(sitemap, 'utf8');
        const entries = getPublishedScheduledPosts().map(post =>
          '  <url><loc>https://redcarpet.hr' + scheduledPostUrl(post) + '</loc></url>'
        ).join('\n');
        if (entries) await writeFile(sitemap, xml.replace('</urlset>', entries + '\n</urlset>'));
      },
    },
  }, {
    name: 'portfolio-card-images',
    hooks: {
      'astro:config:setup': async ({ command }) => {
        if (command === 'build' || command === 'dev' || command === 'sync') {
          await generatePortfolioCardImages();
        }
      },
    },
  }, {
    name: 'inline-carpet-landing-styles',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        // Keep the landing layout with its HTML across Cloudflare deployments.
        const page = new URL('dubinsko-ciscenje-tepisona/index.html', dir);
        const html = await readFile(page, 'utf8');
        const href = /<link rel="stylesheet" href="\/(\_astro\/dubinsko-ciscenje-tepisona\.[\w-]+\.css)"\s*\/?>/;
        const stylesheet = html.match(href);
        if (!stylesheet) return;

        const css = await readFile(new URL(stylesheet[1], dir), 'utf8');
        const result = html.replace(href, () => '<style id="carpet-landing-styles">' + css + '</style>');
        await writeFile(page, result);
      },
    },
  }],
});

