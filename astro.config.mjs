// @ts-check
import { readFile, writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import { generatePortfolioCardImages } from './scripts/portfolio-card-images.mjs';

export default defineConfig({
  integrations: [{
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
