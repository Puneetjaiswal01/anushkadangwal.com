import { readFileSync } from "node:fs";
const base = "https://anushkadangwal.com";
const built = readFileSync("dist/index.html", "utf8");
const assets = [...built.matchAll(/(?:src|href)="(\/assets\/[^\"]+)"/g)].map(
  (match) => match[1],
);
if (!assets.length) throw new Error("No compiled assets found in the build.");
let reason = "";
for (let attempt = 1; attempt <= 24; attempt++) {
  try {
    const response = await fetch(
      `${base}/?release=${process.env.GITHUB_SHA || Date.now()}`,
      {
        signal: AbortSignal.timeout(15000),
        headers: { "Cache-Control": "no-cache" },
      },
    );
    if (!response.ok) throw new Error(`Homepage returned ${response.status}`);
    const live = await response.text();
    if (
      /noindex/i.test(response.headers.get("x-robots-tag") || "") ||
      /name="robots"[^>]*noindex/i.test(live)
    )
      throw new Error("The new public page still has an indexing restriction.");
    if (!live.includes("All the luck. All the love. For Anushka."))
      throw new Error("The public good-luck page metadata is missing.");
    if (!assets.every((asset) => live.includes(asset)))
      throw new Error("The deployed page is still from a different build.");
    for (const asset of assets) {
      const response = await fetch(base + asset, {
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok)
        throw new Error(`Asset returned ${response.status}: ${asset}`);
      if ((response.headers.get("content-type") || "").includes("text/html"))
        throw new Error(`Expected an asset, received HTML: ${asset}`);
    }
    const manifestResponse = await fetch(base + "/manifest.webmanifest", {
      signal: AbortSignal.timeout(15000),
    });
    if (!manifestResponse.ok) throw new Error("The app manifest is missing.");
    const manifest = await manifestResponse.json();
    if (manifest.display !== "standalone")
      throw new Error("The app manifest is not standalone.");
    for (const icon of manifest.icons) {
      const response = await fetch(base + icon.src, {
        signal: AbortSignal.timeout(15000),
      });
      if (
        !response.ok ||
        !(response.headers.get("content-type") || "").startsWith("image/")
      )
        throw new Error("Install icon missing: " + icon.src);
    }
    for (const art of ["/art/midnight-orbit.svg", "/favicon.svg"]) {
      const response = await fetch(base + art, {
        signal: AbortSignal.timeout(15000),
      });
      if (
        !response.ok ||
        !(response.headers.get("content-type") || "").startsWith(
          "image/svg+xml",
        )
      )
        throw new Error("Celestial artwork missing: " + art);
    }
    const preview = await fetch(base + "/social-wish.png", {
      signal: AbortSignal.timeout(15000),
    });
    if (
      !preview.ok ||
      !(preview.headers.get("content-type") || "").startsWith("image/png")
    )
      throw new Error("The public sharing preview is missing.");
    const worker = await fetch(base + "/sw.js", {
      signal: AbortSignal.timeout(15000),
    });
    if (!worker.ok || !(await worker.text()).includes("anushka-shell-"))
      throw new Error("Offline app worker missing.");
    const oldMusic = await fetch(base + "/audio/a-little-place-to-land.mp3", {
      method: "HEAD",
      signal: AbortSignal.timeout(15000),
    });
    if (![404, 410].includes(oldMusic.status))
      throw new Error("The removed music file is still available.");
    const oldAuth = await fetch(base + "/api/auth", {
      method: "HEAD",
      signal: AbortSignal.timeout(15000),
    });
    if (![404, 410].includes(oldAuth.status))
      throw new Error("The unused email-login endpoint should remain removed.");
    console.log(
      `Verified the public good-luck page, exact compiled assets, celestial artwork, install icons and offline worker at ${base}`,
    );
    process.exit(0);
  } catch (error) {
    reason = error.message;
    console.log(`Deployment check ${attempt}/24: ${reason}`);
  }
  if (attempt < 24) await new Promise((resolve) => setTimeout(resolve, 15000));
}
throw new Error(`Could not verify the live deployment: ${reason}`);
