/**
 * Captures read-only screenshots of the FACD-CAB admin panel (production) and blurs people columns.
 *   ADMIN_EMAIL=... ADMIN_PASSWORD=... CHROME_PATH=... node scripts/capture-facd-admin.mjs
 * Credentials come from the environment only. It navigates (GET) after login and never clicks actions.
 */
import { createRequire } from "module";
import fs from "fs";
import path from "path";

const require = createRequire(process.env.PW_RESOLVE_FROM || import.meta.url);
const { chromium } = require("playwright-core");
const sharp = createRequire(import.meta.url)("sharp");

const BASE = "https://admin.facdcab.org";
const OUT = path.resolve("public/images/projects/facd-cab-expo-platform");
fs.mkdirSync(OUT, { recursive: true });

// [file name, route, column headers to blur]
const PAGES = [
  ["admin-dashboard", "/", []],
  ["admin-events", "/events", [], ["*"]],
  ["admin-reports", "/reports-analytics", []],
  ["admin-members", "/membership", ["Member Details"]],
  ["admin-sponsors", "/sponsor-subscriptions", ["User"]],
];

/** Blur every text element that sits in the same horizontal band as a given column header. */
/** Blur whole table rows that contain any of the given texts. */
async function blurRows(page, texts) {
  if (!texts.length) return;
  await page.evaluate((list) => {
    if (list.includes("*")) {
      // "*" = every data row (rows that are not header rows)
      const rows = [...document.querySelectorAll("tbody tr, [role=row]")].filter(
        (r) => !r.querySelector("th, [role=columnheader]"),
      );
      rows.forEach((r) => (r.style.filter = "blur(7px)"));
      return;
    }
    for (const t of list) {
      const el = [...document.querySelectorAll("body *")].find(
        (e) => e.children.length === 0 && e.textContent.trim() === t,
      );
      const row = el && el.closest("tr, [role=row]");
      if (row) row.style.filter = "blur(7px)";
    }
  }, texts);
}

async function blurColumns(page, headers) {
  if (!headers.length) return;
  await page.evaluate((heads) => {
    const leaves = [...document.querySelectorAll("body *")].filter(
      (e) => e.children.length === 0 && e.textContent.trim() || e.tagName === "IMG",
    );
    for (const h of heads) {
      const header = leaves.find((e) => e.textContent.trim().toLowerCase() === h.toLowerCase() && e.getBoundingClientRect().top < 400);
      if (!header) continue;
      const hr = header.getBoundingClientRect();
      // Column spans from this header to the next header in the same row.
      const sameRow = leaves.filter((e) => {
        const r = e.getBoundingClientRect();
        return Math.abs(r.top - hr.top) < 6 && r.left > hr.right + 2;
      });
      const left = hr.left - 6;
      const right = sameRow.length ? Math.min(...sameRow.map((e) => e.getBoundingClientRect().left)) - 6 : hr.right + 120;
      for (const e of leaves) {
        const r = e.getBoundingClientRect();
        if (r.top <= hr.bottom + 4 || r.width === 0) continue;
        const cx = r.left + r.width / 2;
        if (r.left >= left && r.left < right) e.style.filter = "blur(7px)";
      }
    }
  }, headers);
}

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto(BASE + "/", { waitUntil: "networkidle" });
await page.fill("input[name=email]", process.env.ADMIN_EMAIL);
await page.fill("input[name=password]", process.env.ADMIN_PASSWORD);
await page.click("button[type=submit]");
await page.waitForTimeout(6000);

for (const [name, route, blur, rows = []] of PAGES) {
  await page.goto(BASE + route, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(3500);
  await blurColumns(page, blur);
  await blurRows(page, rows);
  const buf = await page.screenshot({ type: "png" });
  const file = path.join(OUT, `${name}.webp`);
  await sharp(buf).resize({ width: 1600 }).webp({ quality: 80 }).toFile(file);
  console.log("saved", path.relative(process.cwd(), file));
}
await browser.close();
