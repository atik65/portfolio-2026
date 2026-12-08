/**
 * Captures the Global Doctors hospital and doctor portals (demo accounts) with personal fields blurred.
 *   GD_HOSPITAL_EMAIL=.. GD_DOCTOR_EMAIL=.. GD_PASSWORD=.. GD_OTP=.. CHROME_PATH=.. node scripts/capture-gd-portals.mjs
 * Credentials come from the environment only. Navigates (GET) after login; never clicks actions.
 */
import { createRequire } from "module";
import fs from "fs";
import path from "path";

const require = createRequire(process.env.PW_RESOLVE_FROM || import.meta.url);
const { chromium } = require("playwright-core");
const sharp = createRequire(import.meta.url)("sharp");
const OUT = path.resolve("public/images/projects/global-doctors");
fs.mkdirSync(OUT, { recursive: true });

const PORTALS = [
  {
    base: "https://hospital.bookingglobaldr.com",
    email: process.env.GD_HOSPITAL_EMAIL,
    pages: [
      ["hospital-dashboard", "/"],
      ["hospital-surgeons", "/departments"],
      ["hospital-icu", "/icu-capacity"],
      ["hospital-packages", "/surgical-packages"],
      ["hospital-inquiries", "/patient-inquiries", ["Patient"], true],
    ],
  },
  {
    base: "https://doctor.bookingglobaldr.com",
    email: process.env.GD_DOCTOR_EMAIL,
    pages: [
      ["doctor-schedule", "/schedule"],
      ["doctor-earnings", "/earnings"],
    ],
  },
];

/** Blur the column under each header, plus (optionally) the right-hand detail panel text. */
async function blurPeople(page, headers, panel) {
  await page.evaluate(([heads, withPanel]) => {
    const leaves = [...document.querySelectorAll("body *")].filter((e) => e.children.length === 0 && e.textContent.trim());
    for (const h of heads) {
      const header = leaves.find((e) => e.textContent.trim().toLowerCase() === h.toLowerCase() && e.getBoundingClientRect().top < 500);
      if (!header) continue;
      const hr = header.getBoundingClientRect();
      const next = leaves.filter((e) => Math.abs(e.getBoundingClientRect().top - hr.top) < 6 && e.getBoundingClientRect().left > hr.right + 2);
      const right = next.length ? Math.min(...next.map((e) => e.getBoundingClientRect().left)) - 6 : hr.right + 120;
      for (const e of leaves) {
        const r = e.getBoundingClientRect();
        if (r.top > hr.bottom + 4 && r.left >= hr.left - 6 && r.left < right) e.style.filter = "blur(6px)";
      }
    }
    if (withPanel) {
      const title = leaves.find((e) => e.textContent.trim() === "Inquiry details");
      if (title) {
        const tr = title.getBoundingClientRect();
        for (const e of leaves) {
          const r = e.getBoundingClientRect();
          if (r.left >= tr.left - 8 && r.top > tr.bottom + 4) e.style.filter = "blur(6px)";
        }
      }
    }
  }, [headers, panel]);
}

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
for (const portal of PORTALS) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(portal.base + "/login", { waitUntil: "networkidle" });
  await page.fill("input[name=identifier]", portal.email);
  await page.fill("input[name=password]", process.env.GD_PASSWORD);
  await page.click("button[type=submit]");
  await page.waitForSelector("input[name=code]", { timeout: 15000 });
  await page.fill("input[name=code]", process.env.GD_OTP);
  await page.click("button[type=submit]");
  await page.waitForURL((u) => !/login|verify-otp/.test(u.pathname), { timeout: 20000 });
  for (const [name, route, heads = [], panel = false] of portal.pages) {
    await page.goto(portal.base + route, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(3500);
    if (heads.length || panel) await blurPeople(page, heads, panel);
    const buf = await page.screenshot({ type: "png" });
    const file = path.join(OUT, `${name}.webp`);
    await sharp(buf).resize({ width: 1600 }).webp({ quality: 80 }).toFile(file);
    console.log("saved", path.relative(process.cwd(), file));
  }
  await ctx.close();
}
await browser.close();
