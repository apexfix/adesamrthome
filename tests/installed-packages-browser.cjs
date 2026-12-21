const {chromium} = require("playwright-core");
const assert = require("node:assert/strict");
const base = process.env.PREVIEW_URL || "http://127.0.0.1:6650";
const landing = "/smart-lock-supply-installation-adelaide";
(async () => {
  const browser = await chromium.launch({channel:"chrome"});
  try {
    const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    page.setDefaultTimeout(10000);
    let payload;
    await page.route("**/*", route => {
      const req = route.request();
      const url = new URL(req.url());
      if (url.origin !== base) return route.fulfill({contentType:"application/javascript",body:""});
      if (url.pathname === "/api/contact") {
        payload = req.postDataBuffer().toString();
        return route.fulfill({json:{success:true,leadId:"mock-quote"}});
      }
      return req.method() === "GET" ? route.continue() : route.abort();
    });
    await page.goto(base + landing + "?utm_source=google&utm_medium=organic&utm_campaign=business-profile");
    await page.getByRole("button",{name:"Accept",exact:true}).click();
    await page.waitForFunction(() => window.gtag && sessionStorage.getItem("ade-lead-attribution-v1"));
    assert.match(await page.title(),/\$599/);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),390);
    const offers = await page.evaluate(() => Array.from(document.querySelectorAll('script[type="application/ld+json"]'),node=>JSON.parse(node.textContent)).find(o=>o["@type"]==="Service" && Array.isArray(o.offers)).offers);
    const cards = page.locator("#packages tbody tr");
    assert.equal(await page.locator("#packages tbody tr:visible").count(),9);
    assert.equal(await cards.count(),offers.length);
    assert.equal(offers.length,9);
    for (let i=0; i<offers.length; i++) {
      const card = cards.nth(i);
      const path = await card.locator("a.model-link").getAttribute("href");
      const offer = offers.find(entry => new URL(entry.url).pathname === path);
      assert.ok(offer);
      assert.ok((await card.innerText()).includes("$"+offer.price));
      assert.equal(new URL(await card.locator("th a").getAttribute("href"),base).pathname,new URL(offer.url).pathname);
      assert.equal(new URL(await card.locator("a[href^='/contact']").getAttribute("href"),base).searchParams.get("product"),await card.locator("th span").innerText());
    }
    await page.getByRole("link",{name:"Check fit for ORVIBO S2",exact:true}).click();
    const form = page.locator("#quote form");
    await form.locator("[name=product]").waitFor();
    assert.equal(await form.locator("[name=product]").inputValue(),"ORVIBO S2");
    await form.locator("[name=name]").fill("Test");
    await form.locator("[name=suburb]").fill("Norwood 5067");
    await form.locator("[name=email]").fill("test@example.invalid");
    await form.locator("button[type=submit]").click();
    await page.waitForURL("**/contact/thank-you**");
    assert.ok(payload.includes("business-profile") && payload.includes("ORVIBO S2"));
    await page.waitForFunction(()=>window.dataLayer.some(e=>e[1]==="generate_lead" && e[2].product==="orvibo-s2-smart-lock-installation-adelaide"));
    console.log("PASS 9 offers, prefilled quote, campaign and model attribution (mock submission)");
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
