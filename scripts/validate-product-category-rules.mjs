import fs from "node:fs";
import { categoryFor } from "../lib/product-category.js";

const taxonomy = JSON.parse(fs.readFileSync("data/category-tree.json", "utf8"));
const roots = new Set((taxonomy.categories || []).map(category => category.name));
const cases = [
  ["Accessible & Adaptive Living", "Foldable electric wheelchair"],
  ["Arts, Crafts & Sewing", "Wooden beads raw decoupage 42mm"],
  ["Business, Wholesale & Bulk Supply", "Commercial packaging supplies bulk case pack"],
  ["Energy, Solar & Electric Mobility", "Portable power station solar generator"],
  ["Food Delivery & Restaurant Orders", "Weekly meal kit delivery box"],
  ["Gaming", "Xbox Series X gaming console"],
  ["Industrial & Scientific", "Creality Ender-5 Max 3D printer"],
  ["Musical Instruments & Studio", "Acoustic guitar with case"],
  ["Real Estate", "Luxury villa for sale in Tuscany"],
  ["Refurbished, Pre-Owned & Outlet", "Certified refurbished iPhone 15"],
  ["Repair & Circular Economy", "Phone repair service"],
  ["Security & Safety", "Wireless security camera system"],
  ["Luxury & Prestige", "999.9 Gold Diamond Necklace"],
  ["TVs & Home Cinema", "4K OLED Smart TV"],
  ["Beauty", "Baby Pink Lipstick"],
  ["Babies", "Newborn sleep sack"],
  ["Sports", "DREAM PAIRS soccer cleats"],
  ["Automotive", "OEDRO floor mats for 2016 Honda Civic"],
  ["Automotive", "KSP Performance aluminum intake manifold"],
  ["TVs & Home Cinema", "Aurzen projector mount"],
  ["Beauty", "LUNA 4 body Peach Perfect", "Foreo"],
  ["Beauty", "UNice $99 Surprise Box", "UNice"],
  ["Beauty", "UNice Pre Cut Lace Natural Black Water Wave Curly Hair", "UNice"],
  ["Luxury & Prestige", "999.9 Gold Diamond Pendant", "Chow Sang Sang"],
  ["Food & Grocery", "OSULLOC Original Milk Tea", "OSULLOC"],
  ["Industrial & Scientific", "Ender-5 Max 3D-Drucker", "Creality"],
  ["Travel", "Europe XXL Political and Road Map", "Maps International"],
  ["Beauty", "Crochet Human Hair Miracle Knots Style for Boho Braids", "RSE- ISEE Hair, BGMgirl and WigFever"],
  ["Automotive", "YITAMOTOR Projector LED DRL Headlights for 2002 Ram 1500", "Oedro"],
  ["Beauty", "Missha Aqua Sun X Magic Cushion Cover Lasting", "Stylevana Affiliate Program"],
  ["Automotive", "Nilight 3 Inch LED Light Pods for Offroad", "Nilight Led Light"],
  ["Appliances", "Digital air fryer 6 quart"],
  ["Books & Media", "Vintage road atlas book"],
  ["Electronics", "USB-C portable computer monitor"],
  ["Garden", "Garden hose sprinkler system"],
  ["Health & Wellness", "Digital blood pressure monitor"],
  ["Home & Living", "Ceramic table lamp for living room"],
  ["Office & Technology", "A4 notebook and stationery set"],
  ["Electronics", "Dell notebook computer 16 inch"],
  ["Pets", "Premium dog food kibble"],
  ["Tools & DIY", "Cordless drill and driver set"],
  ["Toys & Games", "Wooden building blocks toy set"],
  ["Automotive", "Rexing Installation Service", "Rexing"]
];

const failures = [];
for (const [expected, title, advertiser = "ZOVARO Test"] of cases) {
  const actual = categoryFor({ name: advertiser }, { title, englishTitle: title });
  if (actual !== expected) failures.push({ title, expected, actual });
  if (actual !== "Other" && !roots.has(actual)) failures.push({ title, expectedRoot: "canonical taxonomy root", actual });
}

const catalogWorkflow = fs.readFileSync(".github/workflows/verify-shop-catalog.yml", "utf8");
const requiredCatalogWorkflowMarkers = [
  "peter-evans/create-pull-request@22a9089034f40e5a961c8808d113e2c98fb63676",
  "pull-requests: write",
  "branch: catalog/category-reclassification-review",
  "draft: true"
];
if (catalogWorkflow.includes("git push origin HEAD:main")) {
  failures.push({ workflow: "verify-shop-catalog.yml", expected: "draft PR only", actual: "direct push to main" });
}
for (const marker of requiredCatalogWorkflowMarkers) {
  if (!catalogWorkflow.includes(marker)) {
    failures.push({ workflow: "verify-shop-catalog.yml", missing: marker });
  }
}

console.log(JSON.stringify({ testCount: cases.length, failures }, null, 2));
if (failures.length) throw new Error("Product category classifier tests failed: " + failures.length);
