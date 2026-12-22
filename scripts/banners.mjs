// Draws the banners at the top of github.com/ClearMyCraft and of each app's README, so they stay alike.
//
//   npm install --no-save playwright && npx playwright install chromium
//   node scripts/banners.mjs
//
// Install the Inter font first, and clone the app repositories next to this one. Commit their new banners there.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const HERE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const picture = (...file) => `data:image/png;base64,${readFileSync(path.join(...file)).toString("base64")}`;
const logo = (name) => picture(HERE, "assets/brand", name);

const THEMES = {
  dark: { back: "#07070e", glow: "#4b2bb0", line: "#2a2542", ink: "#ffffff", soft: "#cfc8e6" },
  light: { back: "#f5f4fa", glow: "#d9c9ff", line: "#d9d2ec", ink: "#120e24", soft: "#4c4468" },
};

const APPS = [
  { repo: "ClearMyMac", system: "macOS 14 or later", text: "See what fills your Mac, and clear it safely.", shot: "smart-care", shape: "window" },
  { repo: "ClearMyWindows", system: "Windows 10 and 11", text: "Clean Windows without scareware, and undo what you change.", shot: "smart-care", shape: "window" },
  { repo: "ClearMyiPhone", system: "iOS 17 or later", text: "Clear out photos and videos without uploading any.", shot: "declutter", shape: "phone" },
  { repo: "ClearMyAndroid", system: "Android 8.0 or later", text: "A phone cleaner that has no internet permission.", shot: "smart-care", shape: "phone" },
];
const mark = (repo) => logo(`${repo.toLowerCase()}-logo-mark.png`);

const page = (color, body) => `<!doctype html><style>
  * { box-sizing: border-box; margin: 0; }
  html { background: transparent; }
  body { width: 1600px; height: 432px; padding: 58px 70px; position: relative; overflow: hidden; border-radius: 28px;
    border: 2px solid ${color.line}; color: ${color.ink}; font-family: Inter, sans-serif;
    background: radial-gradient(700px 560px at 1300px 210px, ${color.glow}, transparent) ${color.back}; }
  h1 { font-size: 76px; line-height: 1; letter-spacing: -0.035em; display: flex; align-items: center; gap: 24px; }
  h1 img { width: 92px; height: 92px; object-fit: contain; }
  p { margin-top: 22px; max-width: 760px; font-size: 33px; line-height: 1.35; color: ${color.soft}; text-wrap: balance; }
  .bottom { position: absolute; left: 70px; bottom: 54px; display: flex; gap: 26px; font-size: 25px; color: ${color.soft}; }
  .bottom img { width: 84px; height: 84px; object-fit: contain; }
  .crest { position: absolute; right: 70px; top: 46px; width: 336px; }
  .window { position: absolute; left: 960px; top: 58px; width: 700px; border-radius: 14px; box-shadow: 0 24px 60px #0007; }
  .phone { position: absolute; left: 1120px; top: 48px; width: 300px; border-radius: 40px; border: 6px solid #2a2542; box-shadow: 0 24px 60px #0007; }
</style>${body}`;

const banners = [
  {
    folder: path.join(HERE, "assets/banners"),
    name: "org",
    body: `<h1>Clear My Craft</h1><p>Open-source tools to keep your devices clean.</p>
      <div class="bottom">${APPS.map(({ repo }) => `<img src="${mark(repo)}">`).join("")}</div>
      <img class="crest" src="${logo("clearmycraft-logo-1024.png")}">`,
  },
];
for (const { repo, system, text, shot, shape } of APPS) {
  const clone = readdirSync(path.dirname(HERE)).find((name) => name.toLowerCase() === repo.toLowerCase());
  const folder = clone && path.join(path.dirname(HERE), clone, "docs");
  if (!folder || !existsSync(folder)) {
    console.log(`Skipped ${repo}: no clone next to this repository`);
    continue;
  }
  banners.push({
    folder: path.join(folder, "brand/banners"),
    name: repo.toLowerCase(),
    body: `<h1><img src="${mark(repo)}">${repo}</h1><p>${text}</p>
      <div class="bottom">${system} · Free · Open source · Collects nothing about you</div>
      <img class="${shape}" src="${picture(folder, "screenshots", `${shot}.png`)}">`,
  });
}

const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1600, height: 432 } });
for (const { folder, name, body } of banners) {
  for (const [theme, color] of Object.entries(THEMES)) {
    await tab.setContent(page(color, body));
    await tab.evaluate(() => Promise.all([...document.images].map((image) => image.decode())));
    await tab.screenshot({ path: path.join(folder, `${name}-hero-${theme}.png`), omitBackground: true });
  }
}
await browser.close();
