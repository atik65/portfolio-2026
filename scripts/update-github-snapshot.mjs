/** Refreshes src/data/github-contributions.json (fallback used when the live fetch fails). */
import fs from "fs";
import { fetchPublicJson } from "../src/lib/githubContributions.mjs";

const username = process.argv[2] || "atik65";
const data = await fetchPublicJson(username);
fs.writeFileSync("src/data/github-contributions.json", JSON.stringify(data));
console.log("snapshot saved:", data.totalContributions, "contributions,", data.contributions.length, "weeks");
