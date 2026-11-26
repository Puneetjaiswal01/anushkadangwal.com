const { chromium, devices } = require("playwright");
const assert = require("node:assert/strict");
const base = (process.env.SITE_URL || "http://127.0.0.1:4173").replace(
  /\/$/,
  "",
);

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
    args: ["--no-sandbox"],
  });
  const errors = [];
  function watch(page) {
    page.setDefaultTimeout(12000);
    page.on("pageerror", (error) => errors.push(error.message));
  }
  async function unlock(page) {
    await page.waitForFunction(
      () =>
        document.querySelector("#gift-password") ||
        document.querySelector(".exam-page"),
    );
    if (await page.locator("#gift-password").isVisible()) {
      await page.locator("#gift-password").fill("0205");
      await page
        .getByRole("button", { name: "Open my little world", exact: true })
        .click();
    }
    await page.locator(".exam-page").waitFor({ state: "visible" });
  }
  try {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
    });
    const page = await context.newPage();
    watch(page);
    await page.goto(base, { waitUntil: "domcontentloaded" });
    await page.locator("#gift-password").fill("1111");
    await page
      .getByRole("button", { name: "Open my little world", exact: true })
      .click();
    await page.getByRole("alert").waitFor({ state: "visible" });
    assert.equal(
      await page.locator("#gift-password").getAttribute("aria-invalid"),
      "true",
    );
    assert.equal(await page.locator(".exam-page:visible").count(), 0);
    await unlock(page);
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.locator(".exam-page").waitFor({ state: "visible" });
    assert.equal(
      await page.locator("#gift-password").count(),
      0,
      "the same tab remembers its entry",
    );
    assert.match(
      await page.locator(".exam-page h1").innerText(),
      /All the best,[\s\S]*my Anushka\./,
    );
    assert.equal(
      await page.locator("time").getAttribute("datetime"),
      "2026-11-29",
    );
    assert.match(await page.locator("time").innerText(), /29 NOVEMBER 2026/);
    assert.equal(
      await page
        .locator(
          "nav,audio,iframe,textarea,.world-room,.date-card,.promise-tile,.your-space",
        )
        .count(),
      0,
      "the former full application is absent",
    );
    console.log(
      "PASS wrong/correct0205, same-tab reload, CAT29November2026 and removal of former app features",
    );

    const opener = page.getByRole("button", {
      name: "A little note before you go",
      exact: true,
    });
    await opener.click();
    await page.locator(".exam-letter-dialog[open]").waitFor();
    assert.ok(
      (await page.locator(".exam-letter>p").count()) >= 5,
      "the note is fully rendered",
    );
    assert.match(
      await page.locator(".exam-letter").innerText(),
      /Your parents love their daughter/,
    );
    await page.keyboard.press("Escape");
    await page.waitForFunction(
      () => !document.querySelector(".exam-letter-dialog").open,
    );
    assert.equal(
      await opener.evaluate((element) => document.activeElement === element),
      true,
    );
    await opener.click();
    await page
      .getByRole("button", { name: "Close letter", exact: true })
      .click();
    assert.equal(
      await opener.evaluate((element) => document.activeElement === element),
      true,
    );
    const reminders = new Set([
      await page.locator(".exam-reminder-text").innerText(),
    ]);
    for (let index = 0; index < 6; index++) {
      await page
        .getByRole("button", { name: "One more little reminder", exact: true })
        .click();
      reminders.add(await page.locator(".exam-reminder-text").innerText());
    }
    assert.equal(
      reminders.size,
      7,
      "all seven reminders appear without a repeat in the first cycle",
    );
    console.log(
      "PASS note reveal, Escape/button dismissal with focus restoration, and seven original reminders",
    );

    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(() => document.fonts.ready);
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        ),
        false,
        "good-luck page fits at" + width,
      );
      await opener.click();
      assert.equal(
        await page
          .locator(".exam-letter-dialog")
          .evaluate((dialog) => dialog.scrollWidth > dialog.clientWidth),
        false,
        "note fits at" + width,
      );
      await page.keyboard.press("Escape");
      if (width === 390 || width === 1440) {
        await page.evaluate(() => scrollTo(0, 0));
        await page.screenshot({
          path: `/tmp/exam-wish-final${width}.png`,
          fullPage: true,
        });
      }
    }
    await page
      .getByRole("button", { name: "Close my little world", exact: true })
      .click();
    await page.locator("#gift-password").waitFor({ state: "visible" });
    assert.equal(await page.locator(".exam-page:visible").count(), 0);
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.locator("#gift-password").waitFor({ state: "visible" });
    await unlock(page);
    await context.close();
    console.log(
      "PASS320/390/1440 page and dialog layouts, explicit relock, and final screenshots",
    );

    const mobile = await browser.newContext({
      ...devices["iPhone 13"],
      serviceWorkers: "allow",
    });
    const offline = await mobile.newPage();
    watch(offline);
    await offline.goto(base, { waitUntil: "domcontentloaded" });
    await unlock(offline);
    const manifestURL = await offline
      .locator('link[rel="manifest"]')
      .getAttribute("href");
    const manifest = await (
      await mobile.request.get(new URL(manifestURL, base).href)
    ).json();
    assert.equal(manifest.display, "standalone");
    assert.ok(manifest.name && manifest.start_url);
    for (const size of ["192x192", "512x512"])
      assert.ok(
        manifest.icons.some((icon) => icon.sizes.split(" ").includes(size)),
      );
    for (const icon of manifest.icons) {
      const response = await mobile.request.get(new URL(icon.src, base).href);
      assert.equal(response.status(), 200);
      assert.match(response.headers()["content-type"] || "", /^image\//);
    }
    await offline.evaluate(async () =>
      Promise.race([
        navigator.serviceWorker.ready,
        new Promise((_, reject) =>
          setTimeout(
            () => reject(Error("offline shell did not become ready")),
            15000,
          ),
        ),
      ]),
    );
    if (!(await offline.evaluate(() => !!navigator.serviceWorker.controller)))
      await offline.reload({ waitUntil: "domcontentloaded" });
    await offline.waitForFunction(() => !!navigator.serviceWorker.controller);
    await mobile.setOffline(true);
    await offline.reload({ waitUntil: "domcontentloaded" });
    await unlock(offline);
    assert.equal(
      await offline.locator("time").getAttribute("datetime"),
      "2026-11-29",
    );
    await offline
      .getByRole("button", { name: "A little note before you go", exact: true })
      .click();
    await offline.locator(".exam-letter-dialog[open]").waitFor();
    await offline.keyboard.press("Escape");
    const oldReminder = await offline
      .locator(".exam-reminder-text")
      .innerText();
    await offline
      .getByRole("button", { name: "One more little reminder", exact: true })
      .click();
    assert.notEqual(
      await offline.locator(".exam-reminder-text").innerText(),
      oldReminder,
    );
    const newTab = await mobile.newPage();
    watch(newTab);
    await newTab.goto(base, { waitUntil: "domcontentloaded" });
    await newTab.locator("#gift-password").waitFor({ state: "visible" });
    await unlock(newTab);
    assert.match(
      await newTab.locator(".exam-page h1").innerText(),
      /my Anushka/,
    );
    assert.equal(
      await newTab.locator("nav,audio,iframe,textarea,.date-card").count(),
      0,
    );
    await mobile.close();
    assert.deepEqual(errors, [], "no browser JavaScript errors");
    console.log(
      "PASS manifest/icons, genuine offline reload, note/reminders, fresh-tab welcome entry and no browser errors",
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
