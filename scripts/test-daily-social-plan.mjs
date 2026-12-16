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

assert.match(selector, /DAILY_PRODUCT_TARGET = 6/);
assert.match(selector, /PRODUCTS_PER_VIDEO = 6/);
assert.match(selector, /DAILY_SHOP_VIDEO_COUNT = 1/);
assert.match(selector, /joinedStatus === true/);
assert.match(selector, /Number\(product\.price\) > 0/);
assert.match(selector, /advertiserName \|\| product\.advertiser/);
assert.match(selector, /clickUrl\.startsWith\("https:\/\/"\)/);

assert.match(preflight, /const REQUIRED = 6/);
assert.match(preflight, /selectedCategories\.length !== 1/);
assert.match(preflight, /categoryApproved >= REQUIRED/);
assert.match(preflight, /Number\(product\.price\) > 0/);
assert.match(preflight, /historyByDate/);

assert.match(splitter, /const BATCH_COUNT = 1/);
assert.match(splitter, /const BATCH_SIZE = 6/);
assert.match(splitter, /tiktokCaption/);
assert.match(splitter, /instagramCaption/);

assert.match(generator, /job-luxury-only/);
assert.match(generator, /job\.status === "open"/);
assert.match(generator, /Date\.now\(\) - verifiedTime <= 7 \* 86400000/);
assert.match(generator, /job\.requirements\.length > 0/);
assert.match(generator, /ZOVARO-JOBS-DAILY/);
assert.match(generator, /ZOVARO-LUXURY-DAILY/);
assert.match(generator, /MUSIC_JOB/);
assert.match(generator, /MUSIC_LUXURY/);
assert.match(generator, /LUXURY WATCHES & JEWELRY/);
assert.match(generator, /LUXURY CARS & HYPERCARS/);
assert.doesNotMatch(generator, /guideJobs|olderPreviouslyVerifiedJobs|ZOVARO-ADVERTISERS-DAILY|Private Helicopters & Aviation|Yachts & Boats/);

assert.match(publisher, /shopVideos\.length !== 1/);
assert.match(publisher, /categoryVideos\.length !== 2/);
assert.match(publisher, /zovaro-advertisers-fixed-v2/);
assert.match(publisher, /ZOVARO-ADVERTISERS-FIXED\.mp4/);
assert.match(publisher, /isQueuePaused/);
assert.match(publisher, /pageInfo/);
assert.match(publisher, /SLOT CONFLICT — EXISTING BUFFER POST PROTECTED; NOT MODIFIED/);
assert.match(publisher, /BUFFER_VERIFIED/);
assert.doesNotMatch(publisher, /editPost\(/);
assert.doesNotMatch(publisher, /deletePost\(/);
assert.match(publisher, /US\$9\.99/);
assert.match(publisher, /US\$99/);
assert.match(publisher, /vendittellijob2025@gmail\.com/);
assert.match(publisher, /scheduled !== 8 \|\| results\.length !== 8/);

assert.match(workflow, /BUFFER_API_TOKEN:\s*\$\{\{\s*secrets\.BUFFER_API_TOKEN\s*\}\}/, "Buffer token must be interpolated from GitHub Secrets");
assert.match(workflow, /GITHUB_TOKEN:\s*\$\{\{\s*secrets\.GITHUB_TOKEN\s*\}\}/, "GitHub token must be interpolated from GitHub Secrets");
assert.match(workflow, /GITHUB_REPOSITORY:\s*\$\{\{\s*github\.repository\s*\}\}/, "Repository name must be interpolated from the GitHub context");
assert.doesNotMatch(workflow, /\\\$\{\{/, "GitHub expressions must not have a leading backslash");
assert.match(workflow, /cron: "0 11 \* \* \*"/);
assert.match(workflow, /job-luxury-only/);
assert.match(workflow, /Publish exactly eight posts to Buffer without replacing existing posts/);
assert.doesNotMatch(workflow, /push:/);
assert.doesNotMatch(workflow, /advertiser-only|for i in 1 2 3/);

console.log("PASS: exactly four creative slots (SHOP/JOBS/LUXURY/fixed ADVERTISERS), eight verified Buffer posts, no existing-post edits, queue pause checks, and no advertiser regeneration.");
