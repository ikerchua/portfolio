// Regenerates the downloadable CVs and the social share image from the running site, so they can
// never drift from the content. Build with NEXT_PUBLIC_SITE_URL set, start it, then run:
//   npm run assets -- http://localhost:3000
import { chromium } from "@playwright/test";
import fs from "node:fs";

const base = process.argv[2] ?? "http://localhost:3000";
fs.mkdirSync("public/cv", { recursive: true });
const browser = await chromium.launch();

const page = await browser.newPage({ reducedMotion: "reduce" });
for (const locale of ["es", "ca", "en"]) {
  await page.goto(`${base}/${locale}/cv`, { waitUntil: "networkidle" });
  const file = `public/cv/iker-francia-bravo-${locale}.pdf`;
  await page.pdf({ path: file, format: "A4", printBackground: true, preferCSSPageSize: true });
  const pages = (fs.readFileSync(file, "latin1").match(/\/Type\s*\/Page(?!s)/g) ?? []).length;
  console.log(`${file}: ${pages} page(s)`);
}

await page.setViewportSize({ width: 1200, height: 630 });
await page.goto(`${base}/es`, { waitUntil: "networkidle" });
await page.addStyleTag({
  content: `.site-header,.intro-button,.scroll-cue,.actions,.lead,figcaption{display:none!important}
.hero{min-height:630px;height:630px;padding:2rem 0}.hero-grid{width:1080px;grid-template-columns:1.55fr 1fr;grid-template-areas:"name portrait" "text portrait"}
.hero-name{--cap:92px;align-self:end}.portrait{width:390px;align-self:center}`,
});
await page.waitForTimeout(300);
await page.screenshot({ path: "public/og.png" });
console.log("public/og.png");
await browser.close();
