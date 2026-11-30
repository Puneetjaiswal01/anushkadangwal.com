import { copyFile, mkdir, rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist");
for (const file of ["index.html", "sw.js", "robots.txt"]) {
  await copyFile(file, `dist/${file}`);
}
console.log("Built the single-quote page and offline-app retirement worker.");
