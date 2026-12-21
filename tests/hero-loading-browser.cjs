const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const base = process.env.PREVIEW_URL || "http://127.0.0.1:6650";

(async () => {
  const browser = await chromium.launch({channel:"chrome"});
  try {
    const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    page.setDefaultTimeout(12000);
    await page.addInitScript(() => localStorage.setItem("ade-measurement-v1","declined"));
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.route("**/*", route => route.request().method() === "GET" ? route.continue() : route.abort());
    await page.goto(base);
    for (const [direction, model] of [["","V5 Max"],["Next","SV40"],["Next","Eufy"],["Next","V5 Max"],["Previous","Eufy"]]) {
      if (direction) await page.getByRole("button",{name:direction+" installation"}).click();
      await page.locator(".job strong").filter({hasText:model}).waitFor();
      await page.waitForFunction(() => {
        const pair = Array.from(document.querySelectorAll(".job img"));
        return pair.length === 2 && pair.every(img => img.complete && img.naturalWidth && img.loading === "eager") && pair[0].currentSrc !== pair[1].currentSrc;
      });
      const href = await page.locator(".job a").getAttribute("href");
      assert.equal((await page.request.get(new URL(href,base).href)).status(),200);
    }
    await page.locator("[data-primary-quote]").click();
    await page.locator(".mobile-contact-dock").waitFor({state:"hidden"});
    await page.locator("#quote input[type=file]").setInputFiles("public/img/adelaide/eastwood-entrance.jpg");
    await page.locator(".enquiry-photo-row").waitFor();
    await page.locator(".enquiry-photo-row button").click();
    await page.locator(".enquiry-photo-row").waitFor({state:"detached"});
    assert.deepEqual(errors,[]);
    console.log("Passed installation pairs, project links, mobile photo selection and removal. No submission.");
  } finally { await browser.close(); }
})();
