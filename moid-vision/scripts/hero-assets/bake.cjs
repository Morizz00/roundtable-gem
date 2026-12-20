/**
 * Regenerates public/hero/*.webp from generate.html in a headless browser.
 *   node scripts/hero-assets/bake.cjs
 * Needs Playwright somewhere on disk (PLAYWRIGHT_PATH=/path/to/node_modules/playwright)
 * and Chrome (CHROME_PATH, defaults to the usual Windows install).
 */
const fs = require("fs");
const path = require("path");

const pw = require(process.env.PLAYWRIGHT_PATH || "playwright");
const chrome = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";

(async () => {
  const html = fs.readFileSync(path.join(__dirname, "generate.html"), "utf8");
  const out = path.join(__dirname, "../../public/hero");
  fs.mkdirSync(out, { recursive: true });

  const browser = await pw.chromium.launch({ headless: true, executablePath: chrome });
  const page = await browser.newPage();
  await page.setContent(html);
  const files = await page.evaluate(() => window.bake.all());
  for (const [name, dataUrl] of Object.entries(files)) {
    const buf = Buffer.from(dataUrl.split(",")[1], "base64");
    fs.writeFileSync(path.join(out, name), buf);
    console.log(name.padEnd(16), (buf.length / 1024).toFixed(1), "KB");
  }
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
