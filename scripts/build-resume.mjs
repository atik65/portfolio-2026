/** Renders resume/resume.html to public/resume.pdf (A4, one page) with Chromium. */
import { createRequire } from "module";
import path from "path";
import { pathToFileURL } from "url";
const require = createRequire(process.env.PW_RESOLVE_FROM || import.meta.url);
const { chromium } = require("playwright-core");
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const page = await browser.newPage();
await page.goto(pathToFileURL(path.resolve("resume/resume.html")).href);
await page.pdf({ path: "public/resume.pdf", format: "A4", printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log("wrote public/resume.pdf");
