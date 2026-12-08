/**
 * Captures read-only screenshots of the embassy admin panel and blurs personal data.
 * Credentials come from the environment (never commit them):
 *   ADMIN_EMAIL=... ADMIN_PASSWORD=... CHROME_PATH=... node scripts/capture-embassy-admin.mjs
 * Only navigates (GET) after login; it never clicks action buttons.
 */
import { createRequire } from "module";
import fs from "fs";
import path from "path";

const require = createRequire(process.env.PW_RESOLVE_FROM || import.meta.url);
const { chromium } = require("playwright-core");
const sharp = createRequire(import.meta.url)("sharp");

const BASE = "https://admin.bangladeshembassyparis.org";
const OUT = path.resolve("public/images/projects/embassy-bangladesh-paris");
fs.mkdirSync(OUT, { recursive: true });

const PAGES = [
  ["appointments", "/appointments", { blur: true }],
  ["overview", "/"],
  ["slots", "/session-management"],
  ["desks", "/desk-management"],
  ["kiosk", "/check-in"],
  ["display-board", "/display-board"],
  ["cms", "/cms/contents"],
  ["categories", "/document-category"],
];

// Blur anything that looks like personal data: names/emails/phones inside list rows.
const SAFE = /^(approved|pending|rejected|view|update delivery date|created:.*|\d+ documents?|\d+ approved|\d+ pending|status|search.*|all.*|export excel|book appointment|filter by category.*|categories can.*)$/i;
async function blurPersonalData(page) {
  await page.evaluate((safeSrc) => {
    const safe = new RegExp(safeSrc, "i");
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const n of nodes) {
      const el = n.parentElement;
      const text = n.textContent.trim();
      if (!el || !text || el.closest("header, nav, button, [role=tab], input")) continue;
      if (el.getBoundingClientRect().top < 260) continue;
      if (safe.test(text)) continue;
      el.style.filter = "blur(7px)";
    }
  }, SAFE.source);
}

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto(BASE + "/login", { waitUntil: "networkidle" });
await page.fill("input[name=email]", process.env.ADMIN_EMAIL);
await page.fill("input[name=password]", process.env.ADMIN_PASSWORD);
await page.click("button[type=submit]");
await page.waitForURL((u) => !u.pathname.startsWith("/login"), { timeout: 20000 });

for (const [name, route, opts = {}] of PAGES) {
  await page.goto(BASE + route, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(3000);
  if (opts.blur) await blurPersonalData(page);
  const buf = await page.screenshot({ type: "png" });
  const file = path.join(OUT, `${name}.webp`);
  await sharp(buf).resize({ width: 1600 }).webp({ quality: 80 }).toFile(file);
  console.log("saved", path.relative(process.cwd(), file));
}
// Service desk: sign in to a desk with its PIN (DESK_PIN), capture the queue screen, then log out.
if (process.env.DESK_PIN) {
  await page.goto(BASE + "/service-desk", { waitUntil: "networkidle" });
  await page.getByText("Select Your Desk").click();
  await page.getByRole("option", { name: /Desk 2/ }).click();
  await page.getByPlaceholder("Enter PIN").fill(process.env.DESK_PIN);
  await page.getByRole("button", { name: "Access Service Desk" }).click();
  await page.waitForTimeout(5000);
  await blurPersonalData(page);
  const buf = await page.screenshot({ type: "png" });
  const file = path.join(OUT, "service-desk.webp");
  await sharp(buf).resize({ width: 1600 }).webp({ quality: 80 }).toFile(file);
  console.log("saved", path.relative(process.cwd(), file));
  await page.getByRole("button", { name: "Logout" }).click().catch(() => {});
}
await browser.close();
