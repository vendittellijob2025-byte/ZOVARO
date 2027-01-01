import assert from "node:assert/strict";
import fs from "node:fs/promises";

const apiEntries = await fs.readdir("api", { withFileTypes: true });
const apiFiles = apiEntries.filter(entry => entry.isFile() && entry.name.endsWith(".js")).map(entry => "api/" + entry.name);
const ignoreText = await fs.readFile(".vercelignore", "utf8");
const ignored = new Set(ignoreText.split(/\r?\n/).map(line => line.trim()).filter(line => line && !line.startsWith("#")));
const deployedFunctions = apiFiles.filter(path => !ignored.has(path));
assert.ok(deployedFunctions.length <= 12,
  `Vercel Hobby allows at most 12 deployed serverless functions; found ${deployedFunctions.length}: ${deployedFunctions.join(", ")}`);

assert.ok(!apiFiles.includes("api/advertiser-lead.js"),
  "the unused advertiser lead route must not consume a serverless-function slot");
const sources = await Promise.all([
  fs.readFile("index.html", "utf8"),
  fs.readFile("app.js", "utf8"),
  fs.readFile("marketplace.js", "utf8"),
  fs.readFile("lead-sales-dashboard.html", "utf8")
]);
for (const source of sources) {
  assert.doesNotMatch(source, /\/api\/advertiser-lead|advertiser_leads/,
    "no live form or dashboard should depend on the removed unintegrated route");
}
assert.match(sources[0], /id="zvAdvertiserForm"/);
assert.match(sources[0], /mailto:/,
  "the approved advertiser inquiry flow must continue to open the official email");
console.log(`Vercel Hobby function budget OK: ${deployedFunctions.length}/12 deployed functions.`);
