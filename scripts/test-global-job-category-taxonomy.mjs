import assert from "node:assert/strict";
import fs from "node:fs/promises";

const [guides, sync] = await Promise.all([
  fs.readFile("data/career-guides.json", "utf8").then(JSON.parse),
  fs.readFile("scripts/sync-global-remote-jobs.mjs", "utf8")
]);
const available = new Set((guides.categories || []).map(category => category.name));
const emitted = [
  "Office & Administration",
  "Marketing & Communications",
  "Arts, Media & Creative",
  "Retail & Customer Service",
  "IT, Software & Data",
  "Education & Training",
  "Finance & Accounting",
  "Healthcare & Medical",
  "Business & Management",
  "Aviation & Aerospace",
  "Maritime & Offshore",
  "Real Estate & Property",
  "Science & Research",
  "Energy & Utilities",
  "Environment & Sustainability",
  "Sports & Recreation",
  "Travel & Tourism",
  "Public Services & Government",
  "Construction & Skilled Trades",
  "Manufacturing & Production",
  "Transport & Logistics",
  "Cleaning & Sanitation",
  "Security & Events",
  "Beauty & Personal Care",
  "Agriculture & Farming",
  "Engineering & Technology",
  "Legal & Compliance",
  "Food & Hospitality"
];
for (const category of emitted) {
  assert.ok(available.has(category), "missing career guide for emitted job category: " + category);
}
assert.match(sync, /"Public Services & Government"/);
assert.doesNotMatch(sync, /"Public Sector & Government"/);
console.log("Remote job category mapping is fully represented in career guides: " + emitted.length + " categories.");
