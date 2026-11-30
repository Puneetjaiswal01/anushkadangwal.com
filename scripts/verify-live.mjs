import { readFileSync } from "node:fs";

const base = (process.env.SITE_URL || "https://anushkadangwal.com").replace(/\/$/, "");
const built = readFileSync("dist/index.html", "utf8").trim();
const retiredWorker = readFileSync("dist/sw.js", "utf8").trim();
const removed = [
  "/manifest.webmanifest", "/social-wish.png", "/favicon.svg",
  "/art/midnight-orbit.svg", "/icons/icon-192.png", "/icons/icon-512.png",
  "/icons/maskable-512.png", "/icons/apple-touch-icon.png",
  "/audio/a-little-place-to-land.mp3", "/api/auth",
  "/assets/index-BCYWOdGH.js", "/assets/index-DzP6RwTW.css",
];
let reason = "";
for (let attempt = 1; attempt <= 24; attempt++) {
  try {
    const response = await fetch(`${base}/?release=${process.env.GITHUB_SHA || Date.now()}`, {
      signal: AbortSignal.timeout(15000), headers: { "Cache-Control": "no-cache" },
    });
    if (!response.ok) throw new Error(`Homepage returned ${response.status}`);
    const html = (await response.text()).trim();
    if (html !== built || !/<body>\s*<\/body>/i.test(html))
      throw new Error("The blank page has not deployed yet.");
    const worker = await fetch(base + "/sw.js", { signal: AbortSignal.timeout(15000) });
    if (!worker.ok || (await worker.text()).trim() !== retiredWorker)
      throw new Error("The offline-app retirement worker is not deployed yet.");
    for (const path of removed) {
      const response = await fetch(base + path, { method: "HEAD", signal: AbortSignal.timeout(15000) });
      if (![404, 410].includes(response.status))
        throw new Error(`Removed content returned ${response.status}: ${path}`);
    }
    console.log(`Verified the blank page, retired offline worker, and removal of former content at ${base}`);
    process.exit(0);
  } catch (error) {
    reason = error.message;
    console.log(`Deployment check ${attempt}/24: ${reason}`);
  }
  if (attempt < 24) await new Promise(resolve => setTimeout(resolve, 15000));
}
throw new Error(`Could not verify the live removal: ${reason}`);
