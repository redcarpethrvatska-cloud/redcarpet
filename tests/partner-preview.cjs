const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs/promises');

(async () => {
  const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
  const browser = await chromium.launch({ headless:true });
  const origin = 'http://127.0.0.1:4321';
  await fs.mkdir('screenshots', { recursive:true });
  try {
    for (const [label, width, height] of [['desktop',1440,900],['mobitel',390,844]]) {
      const page = await browser.newPage({ viewport:{width,height}, reducedMotion:'reduce', deviceScaleFactor:1 });
      await page.addInitScript(() => { try { localStorage.setItem('redcarpet_measurement_consent_v3','no'); } catch {} });
      const result = await page.goto(origin + '/suradnja-s-kooperantima/', {waitUntil:'load'});
      assert.equal(result.status(), 200);
      await page.locator('main.partner-page h1').waitFor();
      await page.waitForFunction(() => Number(getComputedStyle(document.body).opacity) > .999);
      // Load every below-the-fold photo before taking a full-page screenshot; this is only QA.
      const images = await page.locator('main.partner-page img').evaluateAll(async imgs => {
        imgs.forEach(img => { img.loading = 'eager'; });
        await Promise.all(imgs.map(img => img.decode()));
        return imgs.map(img => {
          const rect = img.getBoundingClientRect();
          return { src:img.getAttribute('src'), width:img.naturalWidth, height:img.naturalHeight, renderedWidth:rect.width, renderedHeight:rect.height, left:rect.left, right:rect.right, objectFit:getComputedStyle(img).objectFit, filter:getComputedStyle(img).filter };
        });
      });
      assert.equal(images.length,9,label + ': broj fotografija');
      for (const img of images) {
        assert.ok(img.width > 0 && img.height > 0 && img.renderedWidth > 0 && img.renderedHeight > 0, label + ': nedostaje fotografija ' + img.src);
        assert.equal(img.objectFit,'contain',label + ': fotografija ne smije biti rezana ' + img.src);
        assert.equal(img.filter,'none',label + ': fotografija ne smije biti zamućena ' + img.src);
        assert.ok(Math.abs((img.renderedWidth / img.renderedHeight) / (img.width / img.height) - 1) < .02,label + ': proporcije narušene ' + img.src);
        assert.ok(img.left >= -2 && img.right <= width + 2,label + ': fotografija izvan ekrana ' + img.src);
      }
      const horizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
      assert.equal(horizontalOverflow,false,label + ': horizontalni overflow');
      await page.screenshot({path:path.join('screenshots','suradnja-s-kooperantima-' + label + '.png'),fullPage:true,animations:'disabled'});
      await page.locator('main a[href="#poslovni-upit"]').click();
      assert.equal(await page.locator('#poslovni-upit').evaluate(el => el.open),true,label + ': obrazac se ne otvara');
      assert.ok(await page.locator('#contact-form').isVisible(),label + ': obrazac nije vidljiv');
      assert.ok(await page.locator('main a[href="tel:+385913393333"]').count() >= 2,label + ': nedostaje telefon');
      console.log(label + ': svih ' + images.length + ' fotografija učitano u prirodnim proporcijama, nema horizontalnog prelijevanja, obrazac se otvara.');
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
