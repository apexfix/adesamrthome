(async () => {
  const assert = require('node:assert/strict');
  const { chromium } = await import('file:///C:/Users/Linton/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs');
  const base = process.env.PREVIEW_URL || 'http://localhost:6650';
  const site = 'https://www.adesmarthome.com.au';
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage();
    const sitemap = await page.request.get(`${base}/sitemap.xml`);
    assert.equal(sitemap.status(), 200);
    const entries = await page.evaluate(xml => {
      const doc = new DOMParser().parseFromString(xml, 'application/xml');
      if (doc.querySelector('parsererror')) throw new Error('Invalid sitemap');
      return [...doc.getElementsByTagName('url')].map(node => ({
        url: node.getElementsByTagName('loc')[0].textContent,
        date: node.getElementsByTagName('lastmod')[0]?.textContent,
        images: [...node.getElementsByTagNameNS('http://www.google.com/schemas/sitemap-image/1.1', 'loc')].map(image => image.textContent),
      }));
    }, await sitemap.text());
    const home = entries.find(entry => entry.url === `${site}/`);
    assert.equal(home.images.length, 4);
    assert.ok(home.images.some(image => image.endsWith('/img/products/orvibo-s2/orvibo-s2-official-detail.png')));
    const homeHtml = await (await page.request.get(base)).text();
    for (const image of home.images) {
      assert.ok(homeHtml.includes(new URL(image).pathname), `Image absent from homepage: ${image}`);
      assert.equal((await page.request.head(base + new URL(image).pathname)).status(), 200);
    }
    assert.equal(new Set(entries.map(entry => entry.url)).size, entries.length);
    for (const entry of entries) {
      assert.ok(Number.isFinite(Date.parse(entry.date)), entry.url);
      assert.ok(Date.parse(entry.date) <= Date.now(), entry.url);
    }
    const dateOf = route => entries.find(entry => entry.url === site + route).date;
    assert.ok(dateOf('/contact') >= '2026-12-20');
    assert.ok(home.date >= dateOf('/contact'));
    assert.ok(home.date >= dateOf('/products'));
    assert.ok(dateOf('/gallery') >= '2026-11-24');
    assert.ok(dateOf('/products') >= '2026-12-04');
    assert.ok(dateOf('/products/lockin-veno-pro-smart-lock') >= dateOf('/products'));
    assert.ok(dateOf('/brands/orvibo') >= '2026-12-28');
    const orviboPage = await page.request.get(`${base}/brands/orvibo`);
    assert.equal(orviboPage.status(), 200);
    const orviboHtml = await orviboPage.text();
    assert.ok(orviboHtml.includes('/products/orvibo-s2-smart-lock-installation-adelaide'));
    assert.ok(orviboHtml.includes('/products/orvibo-c1-smart-lock-installation-adelaide'));
    for (const slug of ['orvibo-c1-smart-lock-installation-adelaide', 'orvibo-s2-smart-lock-installation-adelaide']) {
      const entry = entries.find(item => item.url === `${site}/products/${slug}`);
      assert.ok(entry.date >= dateOf('/products'));
      assert.equal(entry.images.length, slug.startsWith('orvibo-c1') ? 8 : 6);
      assert.ok(entry.images[0].includes(slug.startsWith('orvibo-c1') ? 'orvibo-c1-official-pair.png' : 'orvibo-s2-official-pair.png'));
      for (const image of entry.images) {
        assert.equal((await page.request.head(base + new URL(image).pathname)).status(), 200);
      }
      const product = await page.request.get(`${base}/products/${slug}`);
      assert.equal(product.status(), 200);
      const html = await product.text();
      assert.ok(html.includes('599'));
      assert.ok(html.includes('standard Adelaide installation'));
      assert.match(html, /<title>ORVIBO Smart Lock (?:C1|S2) with Adelaide Installation \| ADE Smart Home<\/title>/);
      if (slug.startsWith('orvibo-s2')) {
        assert.ok(html.includes('orvibo-s2-door-demo.mp4'));
        assert.equal((await page.request.head(`${base}/img/products/orvibo-s2/orvibo-s2-door-demo.mp4`)).status(), 200);
      }
    }
    assert.ok(!entries.flatMap(entry => entry.images).some(image => image.includes('hero1-optimized')));
    assert.ok(entries.filter(entry => entry.url.includes('/smart-lock-installation/')).every(entry => entry.images.length === 0));
    for (const query of ['', '?service=installation-only']) {
      const response = await page.request.get(`${base}/contact${query}`);
      assert.equal(response.status(), 200);
      const metadata = await page.evaluate(html => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        return { title: doc.title, canonical: doc.querySelector('link[rel="canonical"]')?.href, robots: doc.querySelector('meta[name="robots"]')?.content };
      }, await response.text());
      assert.equal(metadata.title, 'Contact & Free Smart Lock Quote Adelaide | ADE Smart Home');
      assert.equal(metadata.canonical, `${site}/contact`);
      assert.equal(metadata.robots?.includes('noindex') || false, Boolean(query));
    }
    console.log(JSON.stringify({ base, sitemapImages: 'passed', dates: 'passed', contactMetadata: 'passed', submittedEnquiries: 0 }));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
