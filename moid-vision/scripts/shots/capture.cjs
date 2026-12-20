/**
 * Captures the live project sites into public/shots/*.webp (used as planet
 * surfaces). Re-run whenever a site's landing page changes:
 *   PLAYWRIGHT_PATH=/path/to/node_modules/playwright node scripts/shots/capture.cjs
 */
const fs = require("fs");
const path = require("path");
const pw = require(process.env.PLAYWRIGHT_PATH || "playwright");
const chrome = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";

const SITES = {
  roundtableci: "https://roundtableci.com/",
  contextiq: "https://contextiq-three.vercel.app/",
  forklore: "https://forklore.world/",
  athena: "https://athena-ci.vercel.app/",
  "grade-alpha": "https://grade-alpha-teal.vercel.app/",
  prephelp: "https://prephelp.in/",
  "deccan-elite": "https://der-seven.vercel.app/",
  "gulf-bites": "https://gulfbites.co.in/",
};

(async () => {
  const out = path.join(__dirname, "../../public/shots");
  fs.mkdirSync(out, { recursive: true });
  const browser = await pw.chromium.launch({ headless: true, executablePath: chrome });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const only = process.argv.slice(2);
  for (const [name, url] of Object.entries(SITES)) {
    if (only.length && !only.includes(name)) continue;
    try {
      await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    } catch {
      /* some sites keep a socket open; take what has rendered */
    }
    await page.waitForTimeout(4000);
    const png = await page.screenshot({ type: "png" });
    // re-encode as a compact WebP in the browser (no image tooling needed)
    const conv = await browser.newPage();
    const webp = await conv.evaluate(async (b64) => {
      const img = new Image();
      img.src = "data:image/png;base64," + b64;
      await img.decode();
      const c = document.createElement("canvas");
      c.width = 1280;
      c.height = 800;
      c.getContext("2d").drawImage(img, 0, 0, 1280, 800);
      return c.toDataURL("image/webp", 0.8);
    }, png.toString("base64"));
    await conv.close();
    const buf = Buffer.from(webp.split(",")[1], "base64");
    fs.writeFileSync(path.join(out, `${name}.webp`), buf);
    console.log(name.padEnd(14), (buf.length / 1024).toFixed(1), "KB");
  }
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
