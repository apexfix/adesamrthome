const assert = require("node:assert/strict");
// Install playwright-core and Chrome before running this local integration test.
const { chromium } = require("playwright-core");

// Build with test Google and Meta IDs. Never forward test visits or enquiries.
(async () => {
  const browser = await chromium.launch({channel: "chrome"});
  try {
    const page = await browser.newPage({viewport: {width:390,height:844}, isMobile:true, hasTouch:true});
    page.setDefaultTimeout(5000);
    const base = "http://127.0.0.1:6650";
    const vendors = [];
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    let submission;
    await page.route("**/*", route => {
      const url = new URL(route.request().url());
      if (url.origin !== base) {
        vendors.push(url.hostname);
        return route.fulfill({contentType:"application/javascript",body:""});
      }
      if (url.pathname === "/api/contact") {
        submission = route.request().postDataBuffer().toString();
        return route.fulfill({json:{success:true,leadId:"mock-123"}});
      }
      return route.continue();
    });
    const button = name => page.getByRole("button",{name,exact:true});
    const stored = () => page.evaluate(() => sessionStorage.getItem("ade-lead-attribution-v1"));
    await page.goto(base+"/?gclid=test-visit");
    await button("Decline").waitFor();
    await page.waitForLoadState("networkidle");
    for (const [width,height] of [[320,568],[360,640],[390,844]]) {
      await page.setViewportSize({width,height});
      await page.waitForFunction(() => document.querySelector(".mobile-contact-dock").dataset.primaryVisible === "true");
      const quote = await page.locator("[data-primary-quote]").boundingBox();
      const panel = await page.locator(".cookie-panel").boundingBox();
      assert.ok(quote.y + quote.height <= panel.y, "Cookie settings cover quote at " + width);
    }
    assert.deepEqual(vendors, []);
    assert.equal(await stored(),null);
    await button("Decline").click();
    await page.reload({waitUntil:"networkidle"});
    assert.equal(await button("Accept").count(),0);
    assert.deepEqual(vendors, []);
    await page.locator("[data-primary-quote]").first().click();
    const form = page.locator("#quote form");
    await form.waitFor();
    console.log("Quote height", (await page.locator("#quote").boundingBox()).height);
    assert.equal(await form.locator("[name=product]").isVisible(),false);
    await form.locator("summary").first().click();
    await form.locator("[name=product]").fill("Lockin X9");
    await form.locator("summary").first().click();
    await form.locator("[name=name]").fill("Example Test");
    await form.locator("[name=suburb]").fill("Norwood 5067");
    await form.locator("[name=email]").fill("test@example.invalid");
    await form.locator("button[type=submit]").click();
    await page.waitForURL("**/contact/thank-you**");
    assert.ok(submission.includes("Lockin X9"));
    assert.ok(!submission.includes("test-visit"));
    assert.deepEqual(vendors, []);
    await page.goto(base+"/contact?product=Lockin%20X9&gclid=accepted-test");
    await page.locator("input[name=product]").waitFor();
    await button("Cookie settings").click();
    await button("Accept").click();
    await page.waitForFunction(() => window.fbq && window.gtag);
    await page.waitForLoadState("networkidle");
    assert.ok(vendors.includes("www.googletagmanager.com") && vendors.includes("connect.facebook.net"));
    assert.ok((await stored()).includes("accepted-test"));
    const accepted = page.locator("form").filter({has:page.locator("[name=product]")});
    await accepted.locator("[name=name]").fill("Example Test");
    await accepted.locator("[name=suburb]").fill("Norwood 5067");
    await accepted.locator("[name=email]").fill("test@example.invalid");
    await accepted.locator("button[type=submit]").click();
    await page.waitForURL("**/contact/thank-you**");
    assert.ok(submission.includes("accepted-test"));
    await page.waitForFunction(() => window.dataLayer.some(entry => entry[1] === "generate_lead"));
    assert.equal(await page.evaluate(() => window.fbq.queue.filter(event => event[1] === "Lead").length),1);
    await button("Cookie settings").click();
    await button("Decline").click();
    assert.equal(await stored(),null);
    vendors.length = 0;
    await page.reload({waitUntil:"networkidle"});
    assert.deepEqual(vendors, []);
    assert.deepEqual(errors, []);
    console.log("Passed opt-in, decline, quote, prefill and withdrawal");
  } finally {await browser.close();}
})().catch(error => {console.error(error);process.exitCode=1;});
