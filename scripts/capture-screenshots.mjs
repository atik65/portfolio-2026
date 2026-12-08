/**
 * Captures portfolio screenshots from public production sites.
 *
 * Usage:  node scripts/capture-screenshots.mjs [site ...]
 * Needs:  playwright-core + a Chromium build (set CHROME_PATH), and sharp (ships with Next.js).
 * Output: public/images/projects/<slug>/<name>.webp
 *
 * Only public pages are captured. Never point this at admin/portal URLs that show real user data.
 */
import { createRequire } from "module";
import fs from "fs";
import path from "path";

const require = createRequire(process.env.PW_RESOLVE_FROM || import.meta.url);
const { chromium } = require("playwright-core");
const sharp = createRequire(import.meta.url)("sharp");

const CHROME = process.env.CHROME_PATH;
const OUT = path.resolve("public/images/projects");

const SITES = {
  "facd-cab-expo-platform": {
    base: "https://www.facdcab.org",
    pages: [
      ["cover", "/"],
      ["events", "/events"],
      ["about", "/about"],
      ["verify", "/verify"],
      ["news", "/news-blogs"],
    ],
    discover: async (page, base, shoot) => {
      // Event cards are click handlers (no <a>), so click the first card to learn its slug.
      for (const x of [340, 800, 1260]) {
        await page.goto(base + "/events", { waitUntil: "networkidle" });
        await page.mouse.click(x, 860);
        await page.waitForURL(/\/events\/[^/]+$/, { timeout: 15000 }).catch(() => {});
        const m = new URL(page.url()).pathname.match(/^\/events\/([^/]+)$/);
        if (!m) continue;
        await page.goto(base + "/events/" + m[1] + "/stalls", { waitUntil: "networkidle" });
        await page.waitForTimeout(4000);
        if (await page.getByText("No Stalls Available").count()) continue;
        await shoot(page, base + "/events/" + m[1], "event-detail");
        await shoot(page, base + "/events/" + m[1] + "/stalls", "stall-map", 5000);
        return;
      }
    },
  },
  "global-doctors": {
    base: "https://bookingglobaldr.com",
    pages: [
      ["cover", "/"],
      ["doctors", "/doctor-appointments"],
      ["hospital", "/global-hospitals/demo-bangkok-hospital"],
      ["doctor-profile", "/doctor-appointments/demo-doctor-01"],
      ["lab-test", "/lab-test"],
      ["pharmacy", "/healthcare-products"],
    ],
  },
  mchauffeur: {
    base: "https://mchauffeur.com.au",
    pages: [
      ["cover", "/"],
      ["fleet", "/our-fleets/"],
      ["airport-transfer", "/services/melbourne-airport-transfers/"],
      ["tours", "/services/tours/"],
      ["booking", "/booking/"],
    ],
  },
  "eduinfinite-crm-drive": {
    base: "https://eduinfinite.net",
    pages: [
      ["cover", "/"],
      ["universities", "/universities"],
      ["programs", "/programs"],
      ["scholarship", "/scholarship"],
      ["countries", "/countries"],
    ],
  },
};

async function shootFactory(slug, browser) {
  fs.mkdirSync(path.join(OUT, slug), { recursive: true });
  return async (page, url, name, wait = 2500, mobile = false) => {
    try {
      await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    } catch {
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
    }
    await page.waitForTimeout(wait);
    // dismiss common cookie banners
    for (const t of ["Accept", "Accept all", "Got it", "I agree", "Allow all", "OK"]) {
      const b = page.getByRole("button", { name: t, exact: true }).first();
      if (await b.count()) await b.click({ timeout: 1000 }).catch(() => {});
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    const buf = await page.screenshot({ type: "png" });
    const file = path.join(OUT, slug, `${name}${mobile ? "-mobile" : ""}.webp`);
    await sharp(buf).resize({ width: mobile ? 780 : 1600 }).webp({ quality: 80 }).toFile(file);
    console.log("saved", path.relative(process.cwd(), file));
  };
}

const wanted = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: CHROME });
for (const [slug, cfg] of Object.entries(SITES)) {
  if (wanted.length && !wanted.includes(slug)) continue;
  const shoot = await shootFactory(slug, browser);
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  for (const [name, p] of cfg.pages) {
    try { await shoot(desktop, cfg.base + p, name); } catch (e) { console.log("FAIL", slug, name, e.message.slice(0, 80)); }
  }
  if (cfg.discover) { try { await cfg.discover(desktop, cfg.base, shoot); } catch (e) { console.log("discover FAIL", e.message.slice(0, 80)); } }
  await desktop.close();
  const mob = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true });
  try { await shoot(mob, cfg.base + cfg.pages[0][1], "cover", 2500, true); } catch (e) { console.log("FAIL mobile", slug); }
  await mob.close();
}
await browser.close();
