// Draws the two banners at the top of github.com/ClearMyCraft.
//
//   npm install --no-save playwright && npx playwright install chromium
//   node scripts/banners.mjs
//
// Install the Inter font first.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const ASSETS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../assets");
const logo = (name) => `data:image/png;base64,${readFileSync(path.join(ASSETS, "brand", name)).toString("base64")}`;

const THEMES = {
  dark: { back: "#07070e", glow: "#4b2bb0", line: "#2a2542", ink: "#ffffff", soft: "#cfc8e6" },
  light: { back: "#f5f4fa", glow: "#d9c9ff", line: "#d9d2ec", ink: "#120e24", soft: "#4c4468" },
};
const APPS = ["mac", "windows", "iphone", "android"];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 432 } });
for (const [name, color] of Object.entries(THEMES)) {
  await page.setContent(`<!doctype html><style>
    * { box-sizing: border-box; margin: 0; }
    html { background: transparent; }
    body { width: 1600px; height: 432px; padding: 62px 70px; position: relative; overflow: hidden; border-radius: 28px;
      border: 2px solid ${color.line}; color: ${color.ink}; font-family: Inter, sans-serif;
      background: radial-gradient(640px 520px at 1370px 210px, ${color.glow}, transparent) ${color.back}; }
    h1 { font-size: 78px; line-height: 1; letter-spacing: -0.035em; }
    p { margin-top: 22px; font-size: 33px; line-height: 1.35; color: ${color.soft}; }
    .apps { position: absolute; left: 70px; bottom: 58px; display: flex; gap: 26px; }
    .apps img { width: 84px; height: 84px; object-fit: contain; }
    .crest { position: absolute; right: 70px; top: 46px; width: 336px; }
  </style>
  <h1>Clear My Craft</h1>
  <p>Open-source tools to keep your devices clean.</p>
  <div class="apps">${APPS.map((app) => `<img src="${logo(`clearmy${app}-logo-mark.png`)}">`).join("")}</div>
  <img class="crest" src="${logo("clearmycraft-logo-1024.png")}">`);
  await page.evaluate(() => Promise.all([...document.images].map((image) => image.decode())));
  await page.screenshot({ path: path.join(ASSETS, "banners", `org-hero-${name}.png`), omitBackground: true });
}
await browser.close();
