import assert from "node:assert/strict";
import fs from "node:fs/promises";

const read = path => fs.readFile(path, "utf8");
const [selector, preflight, splitter, generator, publisher, workflow] = await Promise.all([
  read("scripts/select-product.mjs"),
  read("scripts/preflight-product-images.mjs"),
  read("scripts/split-selected-products.mjs"),
  read("scripts/create-category-videos.mjs"),
  read("scripts/publish-daily-buffer-videos.mjs"),
  read(".github/workflows/daily-social-publishing.yml")
]);

assert.match(selector, /DAILY_PRODUCT_TARGET = 18/);
assert.match(selector, /joinedStatus:\s*product\.joinedStatus/);
assert.match(selector, /id:\s*product\.id/);
assert.match(preflight, /const REQUIRED = 18/);
assert.match(preflight, /const selectedCategories =/);
assert.match(preflight, /categoryApproved < REQUIRED \/ 3/);
assert.match(preflight, /productIds: actualProductIds/);
assert.match(selector, /PRODUCTS_PER_VIDEO = 6/);
assert.match(selector, /DAILY_SHOP_VIDEO_COUNT = 3/);
assert.match(selector, /eligibleCategories\.length < DAILY_SHOP_VIDEO_COUNT/);
assert.match(selector, /selectedCategories/);
assert.match(splitter, /categoriesSeen\.size!==BATCH_COUNT/);
assert.match(splitter, /category,/);
assert.match(generator, /MODE = process\.argv\[3\] \|\| "all"/);
assert.match(generator, /MODE !== "advertiser-only"/);
assert.match(generator, /US\$99 \/ YEAR/);
assert.match(generator, /US\$9\.99 \/ MONTH/);
assert.match(publisher, /shopVideos\.length!==3/);
assert.match(publisher, /new Set\(shopVideos\.map\(item=>item\.category\)\)\.size!==3/);
assert.match(publisher, /zovaro-advertisers-fixed-v2/);
assert.match(publisher, /tag_name:"zovaro-advertisers-fixed-v2"/);
assert.match(publisher, /editPost\(input:/);
assert.match(publisher, /ownedByZovaro/);
assert.match(publisher, /status:"updated"/);
assert.match(publisher, /ZOVARO-ADVERTISERS-FIXED-V2\.mp4/);
assert.match(publisher, /US\$99\/year.*US\$9\.99\/month/);
assert.match(publisher, /scheduled !== 8 \|\| results\.length !== 8/);
assert.match(workflow, /Generate three distinct SHOP product-category videos/);
assert.match(workflow, /for i in 1 2 3/);
assert.match(workflow, /advertiser-only/);
assert.match(workflow, /Publish exactly eight posts to Buffer/);
assert.doesNotMatch(workflow, /ZOVARO-JOBS-DAILY|ZOVARO-LUXURY-DAILY/);

console.log("PASS: 3 distinct SHOP category creatives + one fixed advertiser creative; 4 slots x 2 Buffer channels = 8 posts; annual/monthly prices and fixed v2 release are correct.");
