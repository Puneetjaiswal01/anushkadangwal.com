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
  const errors = [],
    writes = [];
  function watch(page) {
    page.setDefaultTimeout(12000);
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("request", (request) => {
      if (
        !["GET", "HEAD"].includes(request.method()) &&
        new URL(request.url()).origin === new URL(base).origin
      )
        writes.push(request.method() + " " + request.url());
    });
  }
  async function assertPublic(page) {
    await page.locator("#hero-title").waitFor({ state: "visible" });
    assert.equal(
      await page
        .locator(
          'form,input[type="password"],#gift-password,.welcome-page,.world-room,dialog,audio,iframe',
        )
        .count(),
      0,
      "the whole page is public and the former app is absent",
    );
    assert.match(await page.locator(".hero-dedication").innerText(), /Anushka/);
    assert.equal(
      await page.locator(".hero-date time").getAttribute("datetime"),
      "2026-11-29",
    );
    assert.match(
      await page.locator(".hero-date").innerText(),
      /29 NOVEMBER 2026[\s\S]*CAT EXAM/,
    );
    assert.equal(
      (await page.locator(".puneet-credit").innerText()).trim(),
      "Powered by your Puneet",
    );
  }
  try {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
    });
    await context.addInitScript((origin) => {
      if (window.top !== window || location.origin !== origin) return;
      window.__sessionReads = 0;
      Object.defineProperty(window, "sessionStorage", {
        configurable: true,
        get() {
          window.__sessionReads++;
          throw Error("The public page must not consult a welcome session");
        },
      });
      window.__shareMode = "success";
      window.__sharePayload = null;
      window.__shareCalls = 0;
      window.__copied = null;
      window.__clipboardFails = false;
      Object.defineProperty(navigator, "share", {
        configurable: true,
        value: async (payload) => {
          window.__shareCalls++;
          window.__sharePayload = payload;
          if (window.__shareMode === "cancel")
            throw new DOMException("Cancelled", "AbortError");
          if (window.__shareMode === "error") throw Error("Share unavailable");
        },
      });
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: {
          writeText: async (text) => {
            if (window.__clipboardFails)
              throw new DOMException(
                "Clipboard unavailable",
                "NotAllowedError",
              );
            window.__copied = text;
          },
        },
      });
    }, new URL(base).origin);
    const page = await context.newPage();
    watch(page);
    await page.goto(base, { waitUntil: "domcontentloaded" });
    await assertPublic(page);
    assert.match(
      await page.locator("#hero-title").innerText(),
      /All the luck\.[\s\S]*All the love\.[\s\S]*All for you\./,
    );
    assert.equal(await page.evaluate(() => window.__sessionReads), 0);
    await page.waitForFunction(() => {
      const image = document.querySelector(".hero-cosmos");
      return image.complete && image.naturalWidth > 0;
    });
    const letter = page.getByRole("article", {
      name: "A letter from Puneet",
      exact: true,
    });
    assert.equal(
      await letter.isVisible(),
      true,
      "the full letter is in the page, without opening anything",
    );
    assert.ok((await letter.locator("p").count()) >= 5);
    assert.match(await letter.innerText(), /I love you, Anushka/);
    console.log(
      "PASS public entry without password/session reads, title, Anushka, CAT29November2026, visible letter and exact Puneet credit",
    );

    const constellation = page.getByRole("group", {
      name: "Choose a blessing",
      exact: true,
    });
    const stars = constellation.getByRole("button");
    assert.equal(await stars.count(), 7);
    const readings = new Set();
    for (let index = 0; index < 7; index++) {
      await stars.nth(index).click();
      assert.equal(await stars.nth(index).getAttribute("aria-pressed"), "true");
      assert.equal(
        await page.locator('.blessing-star[aria-pressed="true"]').count(),
        1,
      );
      assert.ok(
        (await page.locator(".blessing-reading h3").innerText()).length > 5,
      );
      readings.add(await page.locator(".blessing-text").innerText());
    }
    assert.equal(readings.size, 7, "each blessing reveals its own words");
    await stars.nth(1).focus();
    await page.keyboard.press("Enter");
    assert.equal(
      await stars.nth(1).getAttribute("aria-pressed"),
      "true",
      "a blessing can be selected with the keyboard",
    );
    assert.equal(
      await stars
        .nth(1)
        .evaluate((element) => document.activeElement === element),
      true,
    );
    const firstTruth = await page.locator(".truth-reading p").innerText(),
      truths = new Set([firstTruth]);
    for (let index = 0; index < 3; index++) {
      await page
        .getByRole("button", { name: "One more thing I mean", exact: true })
        .click();
      truths.add(await page.locator(".truth-reading p").innerText());
    }
    assert.equal(truths.size, 4);
    await page
      .getByRole("button", { name: "One more thing I mean", exact: true })
      .click();
    assert.equal(
      await page.locator(".truth-reading p").innerText(),
      firstTruth,
    );
    console.log(
      "PASS seven distinct single-selected blessings, keyboard selection and four rotating truths",
    );

    const share = page.getByRole("button", {
      name: "Share this little universe",
      exact: true,
    });
    await share.click();
    await page.waitForFunction(() => window.__sharePayload !== null);
    const payload = await page.evaluate(() => window.__sharePayload);
    assert.match(payload.title, /Anushka/);
    assert.match(payload.text, /29 November.*Puneet/);
    assert.equal(payload.url, base + "/");
    assert.equal(
      await page.evaluate(() => window.__copied),
      null,
      "successful native sharing does not also copy",
    );
    await page.evaluate(() => {
      window.__shareMode = "cancel";
    });
    await share.click();
    await page.waitForFunction(
      () =>
        window.__shareCalls === 2 &&
        document.querySelector(".share-status").textContent === "",
    );
    assert.equal(
      await page.evaluate(() => window.__copied),
      null,
      "cancelled native sharing remains silent",
    );
    await page.evaluate(() => {
      window.__shareMode = "error";
    });
    await share.click();
    await page.waitForFunction(
      (expected) => window.__copied === expected,
      base + "/",
    );
    await page
      .locator(".share-status")
      .filter({ hasText: "Link copied." })
      .waitFor();
    await page.evaluate(() => {
      window.__clipboardFails = true;
      window.__copied = null;
    });
    await share.click();
    await page
      .locator(".share-status")
      .filter({ hasText: "copying its address from your browser" })
      .waitFor();
    assert.equal(await page.evaluate(() => window.__copied), null);
    await page.evaluate(() => {
      Object.defineProperty(navigator, "share", {
        configurable: true,
        value: undefined,
      });
      window.__clipboardFails = false;
    });
    await share.click();
    await page.waitForFunction(
      (expected) => window.__copied === expected,
      base + "/",
    );
    await page
      .locator(".share-status")
      .filter({ hasText: "Link copied." })
      .waitFor();
    assert.doesNotMatch(
      await page.locator(".share-status").innerText(),
      /message sent|delivered|received|confirmed/i,
    );
    assert.equal(await page.evaluate(() => window.__sessionReads), 0);
    console.log(
      "PASS native share payload/cancellation, clipboard fallbacks, and honest failure/instruction states",
    );

    await page.reload({ waitUntil: "domcontentloaded" });
    await assertPublic(page);
    await page.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(
      await page.evaluate(
        () => getComputedStyle(document.documentElement).scrollBehavior,
      ),
      "auto",
    );
    assert.equal(
      await page
        .locator(".blessing-star")
        .first()
        .evaluate((element) => getComputedStyle(element).transitionDuration),
      "0s",
    );
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(() => document.fonts.ready);
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        ),
        false,
        "public page fits at" + width,
      );
      await stars.first().click();
      assert.equal(await stars.first().getAttribute("aria-pressed"), "true");
      if (width === 390 || width === 1440) {
        await page.evaluate(() => {
          document.activeElement?.blur();
          scrollTo(0, 0);
        });
        await page.screenshot({
          path:
            width === 390
              ? "/tmp/public-wish-phone.png"
              : "/tmp/public-wish-desktop.png",
          fullPage: true,
        });
      }
    }
    await context.close();
    console.log(
      "PASS320/390/768/1440 layouts, reduced motion, public reload and reset-state screenshots",
    );

    const mobile = await browser.newContext({
      ...devices["iPhone 13"],
      serviceWorkers: "allow",
    });
    const offline = await mobile.newPage();
    watch(offline);
    await offline.goto(base, { waitUntil: "domcontentloaded" });
    await assertPublic(offline);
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
    await assertPublic(offline);
    await offline.waitForFunction(() => {
      const image = document.querySelector(".hero-cosmos");
      return image.complete && image.naturalWidth > 0;
    });
    assert.equal(
      await offline.evaluate(async () => (await fetch("/favicon.svg")).status),
      200,
    );
    await offline.getByRole("button", { name: "Peace", exact: true }).click();
    assert.equal(
      await offline
        .getByRole("button", { name: "Peace", exact: true })
        .getAttribute("aria-pressed"),
      "true",
    );
    const before = await offline.locator(".truth-reading p").innerText();
    await offline
      .getByRole("button", { name: "One more thing I mean", exact: true })
      .click();
    assert.notEqual(
      await offline.locator(".truth-reading p").innerText(),
      before,
    );
    const tab = await mobile.newPage();
    watch(tab);
    await tab.goto(base, { waitUntil: "domcontentloaded" });
    await assertPublic(tab);
    await tab.waitForFunction(() => {
      const image = document.querySelector(".hero-cosmos");
      return image.complete && image.naturalWidth > 0;
    });
    await mobile.close();
    assert.deepEqual(errors, [], "no browser JavaScript errors");
    assert.deepEqual(
      writes,
      [],
      "sharing uses the native sheet or clipboard, with no local backend submissions",
    );
    console.log(
      "PASS manifest/icons, genuine offline public reload and new tab, cached artwork/favicon and no browser errors",
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
