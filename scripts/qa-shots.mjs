// Visual QA: screenshots of the intro at fixed moments and of the pages in both themes.
// Usage: node scripts/qa-shots.mjs <baseUrl> <outDir>
import { chromium } from "@playwright/test";
import fs from "node:fs";

const [base = "http://localhost:3410", out = "qa-out"] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const problems = [];

async function open(viewport, theme, extra = {}) {
  const context = await browser.newContext({ viewport, ...extra });
  if (theme === "dark") await context.addInitScript(() => localStorage.setItem("theme", "dark"));
  const page = await context.newPage();
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && problems.push(`${m.type()}: ${m.text()}`));
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  return { context, page };
}

for (const [name, viewport] of [["desk", { width: 1440, height: 900 }], ["mob", { width: 390, height: 844 }]]) {
  const { context, page } = await open(viewport, "light");
  await page.goto(`${base}/es`);
  const start = Date.now();
  for (const at of [900, 1900, 3100, 3900, 5200, 7600]) {
    await page.waitForTimeout(Math.max(0, at - (Date.now() - start)));
    await page.screenshot({ path: `${out}/${name}-intro-${at}.png` });
  }
  await context.close();
}

for (const theme of ["light", "dark"]) {
  for (const [name, viewport] of [["desk", { width: 1440, height: 900 }], ["lap", { width: 1280, height: 640 }], ["mob", { width: 390, height: 844 }]]) {
    const { context, page } = await open(viewport, theme, { reducedMotion: "reduce" });
    await page.goto(`${base}/es`, { waitUntil: "networkidle" });
    await page.mouse.move(viewport.width * 0.55, viewport.height * 0.3, { steps: 25 });
    await page.screenshot({ path: `${out}/${name}-${theme}-hero.png` });
    const height = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < height; y += 500) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(60);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);
    await page.screenshot({ path: `${out}/${name}-${theme}-full.png`, fullPage: true });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 0) problems.push(`overflow ${name} ${theme}: ${overflow}px`);
    await context.close();
  }
}

await browser.close();
console.log(problems.length ? [...new Set(problems)].join("\n") : "no console errors, no horizontal overflow");
