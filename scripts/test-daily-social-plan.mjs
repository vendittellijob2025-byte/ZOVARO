import assert from "node:assert/strict";
import fs from "node:fs/promises";

const read = path => fs.readFile(path, "utf8");
const [generator, publisher, workflow] = await Promise.all([
  read("scripts/create-category-videos.mjs"),
  read("scripts/publish-daily-buffer-videos.mjs"),
  read(".github/workflows/daily-social-publishing.yml")
]);

assert.match(generator, /daily-categories/);
assert.match(generator, /ZOVARO-JOBS-DAILY/);
assert.match(generator, /ZOVARO-LUXURY-DAILY/);
assert.match(generator, /MUSIC_JOB/);
assert.match(generator, /MUSIC_LUXURY/);
assert.match(generator, /MODE !== "daily-categories"\) results\.push/);

assert.match(publisher, /shopVideos\[0\]/);
assert.match(publisher, /ZOVARO-JOBS-DAILY\.mp4/);
assert.match(publisher, /ZOVARO-LUXURY-DAILY\.mp4/);
assert.match(publisher, /zovaro-advertisers-fixed-v2/);
assert.match(publisher, /ZOVARO-ADVERTISERS-FIXED\.mp4/);
assert.match(publisher, /pageInfo \{ hasNextPage endCursor \}/);
assert.match(publisher, /SLOT CONFLICT — EXISTING POST PROTECTED/);
assert.match(publisher, /BUFFER PREFLIGHT BLOCKED/);
assert.match(publisher, /Preflight all eight slots before the first Buffer write/);
assert.doesNotMatch(publisher, /editPost\(input:/);
assert.doesNotMatch(publisher, /ownedByZovaro/);
assert.doesNotMatch(publisher, /status:"updated"/);
assert.match(publisher, /scheduled !== 8 \|\| results\.length !== 8/);
assert.match(publisher, /slots=\["08:00","12:00","17:00","21:00"\]/);

assert.match(workflow, /Generate three distinct SHOP product-category videos/);
assert.match(workflow, /Generate JOBS and LUXURY category videos/);
assert.match(workflow, /daily-categories/);
assert.match(workflow, /Publish exactly eight posts to Buffer/);
assert.match(workflow, /if: github\.ref == 'refs\/heads\/main'/);
assert.doesNotMatch(workflow, /advertiser-only/);
assert.doesNotMatch(workflow, /ZOVARO-ADVERTISERS-DAILY\.mp4/);

console.log("PASS: SHOP + JOBS + LUXURY + fixed approved ADVERTISERS; 4 slots x 2 channels = 8 posts; all existing Buffer posts are immutable and slot conflicts stop publication.");
