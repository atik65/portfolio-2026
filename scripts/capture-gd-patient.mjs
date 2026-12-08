/**
 * Captures the Global Doctors patient portal (demo account) with personal fields blurred.
 *   GD_EMAIL=... GD_PASSWORD=... GD_OTP=... CHROME_PATH=... node scripts/capture-gd-patient.mjs
 * Credentials come from the environment only. Navigates (GET) after login; never clicks actions.
 */
import { createRequire } from "module";
import fs from "fs";
import path from "path";

const require = createRequire(process.env.PW_RESOLVE_FROM || import.meta.url);
const { chromium } = require("playwright-core");
const sharp = createRequire(import.meta.url)("sharp");

const BASE = "https://www.bookingglobaldr.com";
const OUT = path.resolve("public/images/projects/global-doctors");
fs.mkdirSync(OUT, { recursive: true });

const PAGES = [
  ["patient-dashboard", "/patient", true],
  ["patient-appointments", "/patient/appointments"],
  ["patient-specialists", "/patient/find-doctor/specialists"],
  ["patient-diagnostics", "/patient/diagnostic-tests"],
  ["patient-hospitals", "/patient/hospitals"],
  ["patient-orders", "/patient/orders"],
  ["patient-payments", "/patient/payments"],
];

/** Blur phone numbers, emails, dates of birth and the patient ID shown on the profile card. */
async function blurPersonal(page) {
  await page.evaluate(() => {
    const re = /(@|^Patient ID:|^\+?\d[\d\s-]{7,}$|^\d{1,2} [A-Z][a-z]{2} \d{4}$|^[A-Z]{2,4}\d{3,}$)/;
    for (const e of document.querySelectorAll("body *")) {
      if (e.children.length) continue;
      const t = e.textContent.trim();
      if (t && re.test(t) && !e.closest("nav, aside")) e.style.filter = "blur(6px)";
    }
  });
}

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto(BASE + "/login", { waitUntil: "networkidle" });
await page.fill("input[name=identifier]", process.env.GD_EMAIL);
await page.fill("input[name=password]", process.env.GD_PASSWORD);
await page.click("button[type=submit]");
await page.waitForSelector("input[name=code]", { timeout: 15000 });
await page.fill("input[name=code]", process.env.GD_OTP);
await page.click("button[type=submit]");
await page.waitForURL(/\/patient/, { timeout: 20000 });

for (const [name, route, blur] of PAGES) {
  await page.goto(BASE + route, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(3500);
  if (blur) await blurPersonal(page);
  const buf = await page.screenshot({ type: "png" });
  const file = path.join(OUT, `${name}.webp`);
  await sharp(buf).resize({ width: 1600 }).webp({ quality: 80 }).toFile(file);
  console.log("saved", path.relative(process.cwd(), file));
}
await browser.close();
