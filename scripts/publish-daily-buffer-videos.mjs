import fs from "node:fs/promises";

const token = process.env.GITHUB_TOKEN;
const bufferToken = process.env.BUFFER_API_TOKEN;
const [owner, name] = (process.env.GITHUB_REPOSITORY || "").split("/");
if (!token || !bufferToken || !owner || !name) throw new Error("Missing GitHub or Buffer publishing credentials.");

function bogotaDate(offsetDays = 0) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Bogota", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  const p = Object.fromEntries(parts.map(x => [x.type, x.value]));
  const d = new Date(Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day) + offsetDays));
  return d.toISOString().slice(0, 10);
}
const localDate = bogotaDate();
const localHour = Number(new Intl.DateTimeFormat("en-GB", {
  timeZone: "America/Bogota", hour: "2-digit", hourCycle: "h23"
}).format(new Date()));
const targetDate = bogotaDate(localHour < 8 ? 0 : 1);
const slots = ["08:00", "12:00", "17:00", "21:00"];
const dueAtFor = time => new Date(targetDate + "T" + time + ":00-05:00").toISOString();

const shopPackage = JSON.parse(await fs.readFile("zovaro-shop-videos/captions.json", "utf8"));
const shopVideos = Array.isArray(shopPackage.videos) ? shopPackage.videos : [];
if (shopVideos.length !== 1 || new Set(shopVideos.map(item => item.category)).size !== 1) {
  throw new Error("Buffer publishing requires exactly one verified SHOP category video.");
}
const categoryPackage = JSON.parse(await fs.readFile("zovaro-social-videos/captions.json", "utf8"));
const categoryVideos = Array.isArray(categoryPackage.videos) ? categoryPackage.videos : [];
if (categoryVideos.length !== 2) throw new Error("Exactly two new category videos are required: JOBS and LUXURY.");
const jobVideo = categoryVideos.find(item => item.file === "ZOVARO-JOBS-DAILY.mp4");
const luxuryVideo = categoryVideos.find(item => item.file === "ZOVARO-LUXURY-DAILY.mp4");
if (!jobVideo || !luxuryVideo) throw new Error("JOBS or LUXURY video is missing from the generated category manifest.");

const shop = shopVideos[0];
const videos = [
  {
    label: "SHOP · " + String(shop.category || "Products"),
    file: "data/tiktok-video.mp4",
    tiktokCaption: shop.tiktokCaption,
    instagramCaption: shop.instagramCaption || shop.caption
  },
  {
    label: "JOBS · " + jobVideo.file,
    file: "zovaro-social-videos/ZOVARO-JOBS-DAILY.mp4",
    tiktokCaption: jobVideo.tiktokCaption,
    instagramCaption: jobVideo.instagramCaption || jobVideo.caption
  },
  {
    label: "LUXURY · " + luxuryVideo.file,
    file: "zovaro-social-videos/ZOVARO-LUXURY-DAILY.mp4",
    tiktokCaption: luxuryVideo.tiktokCaption,
    instagramCaption: luxuryVideo.instagramCaption || luxuryVideo.caption
  },
  {
    label: "ADVERTISERS · Fixed approved subscription creative",
    file: null,
    tiktokCaption: "Advertise on ZOVARO: US$9.99/month or US$99 for 12 months paid once. Email: vendittellijob2025@gmail.com #ZOVARO",
    instagramCaption: "Promote your business, products or services on ZOVARO Worldwide. US$9.99 per month or US$99 for 12 months paid once. Contact: vendittellijob2025@gmail.com #ZOVARO #Advertise #BusinessPromotion"
  }
];
for (const video of videos) {
  if (!video.tiktokCaption || video.tiktokCaption.length > 150) {
    throw new Error(video.label + " TikTok caption is missing or exceeds 150 characters.");
  }
  if (!video.instagramCaption) throw new Error(video.label + " Instagram caption is missing.");
}

async function gh(path, options = {}) {
  const r = await fetch("https://api.github.com" + path, {
    ...options,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: "Bearer " + token,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(options.headers || {})
    },
    signal: AbortSignal.timeout(180000)
  });
  const d = r.status === 204 ? null : await r.json().catch(() => null);
  if (!r.ok) throw new Error("GitHub " + r.status + " " + path + ": " + JSON.stringify(d));
  return d;
}
async function gql(query, label) {
  const r = await fetch("https://api.buffer.com", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + bufferToken },
    body: JSON.stringify({ query }),
    signal: AbortSignal.timeout(60000)
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || d.errors?.length) throw new Error(label + ": " + JSON.stringify(d.errors || d));
  return d.data;
}

const orgData = await gql("query { account { organizations { id } } }", "organizations");
const orgs = orgData?.account?.organizations || [];
if (!orgs.length) throw new Error("No Buffer organization found.");
const channels = [];
for (const org of orgs) {
  const d = await gql(
    'query { channels(input:{organizationId:' + JSON.stringify(org.id) + '}) { id name displayName service isQueuePaused } }',
    "channels"
  );
  for (const channel of d.channels || []) channels.push({ ...channel, organizationId: org.id });
}
const tt = channels.find(c => c.service?.toLowerCase() === "tiktok" && c.name === "zovaro_");
const ig = channels.find(c => c.service?.toLowerCase() === "instagram" && c.name === "zovaroworldwide");
if (!tt || !ig) throw new Error("Expected ZOVARO TikTok and Instagram channels not found.");
if (tt.organizationId !== ig.organizationId) throw new Error("ZOVARO TikTok and Instagram channels must belong to the same Buffer organization.");
if (tt.isQueuePaused || ig.isQueuePaused) throw new Error("A ZOVARO Buffer queue is paused; no posts were changed.");
const channelIds = [tt.id, ig.id];
const organizationId = tt.organizationId;

async function readPosts() {
  const all = [];
  let cursor = null;
  let hasNextPage = true;
  while (hasNextPage) {
    const afterArg = cursor ? ",after:" + JSON.stringify(cursor) : "";
    const query =
      "query { posts(first:100" + afterArg +
      ",input:{organizationId:" + JSON.stringify(organizationId) +
      ",filter:{channelIds:" + JSON.stringify(channelIds) +
      "}}) { edges { node { id text dueAt channelId assets { ... on VideoAsset { source } } } } pageInfo { hasNextPage endCursor } } }";
    const d = await gql(query, "read Buffer posts");
    const connection = d?.posts;
    all.push(...(connection?.edges || []).map(edge => edge.node));
    hasNextPage = Boolean(connection?.pageInfo?.hasNextPage);
    cursor = connection?.pageInfo?.endCursor || null;
    if (hasNextPage && !cursor) throw new Error("Buffer pagination reported more posts without an end cursor.");
  }
  return all;
}

const existing = await readPosts();
const releaseTag = "zovaro-social-" + targetDate.replaceAll("-", "");
let release = await gh("/repos/" + owner + "/" + name + "/releases/tags/" + releaseTag).catch(() => null);
if (!release) {
  release = await gh("/repos/" + owner + "/" + name + "/releases", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      tag_name: releaseTag,
      name: "ZOVARO daily social videos " + targetDate,
      body: "Daily SHOP, JOBS and LUXURY videos. The approved ADVERTISERS video is reused unchanged."
    })
  });
}

// The approved advertiser video is immutable. If its permanent release asset is
// missing, stop instead of creating, replacing or uploading a new advertiser video.
const fixedAdvertiserRelease = await gh("/repos/" + owner + "/" + name + "/releases/tags/zovaro-advertisers-fixed-v2").catch(() => null);
if (!fixedAdvertiserRelease) throw new Error("Permanent approved advertiser release is missing; refusing to regenerate or replace it.");
const fixedAssets = await gh("/repos/" + owner + "/" + name + "/releases/" + fixedAdvertiserRelease.id + "/assets");
const fixedAdvertiserAsset = (fixedAssets || []).find(asset => asset.name === "ZOVARO-ADVERTISERS-FIXED.mp4");
if (!fixedAdvertiserAsset?.browser_download_url || Number(fixedAdvertiserAsset.size || 0) < 100000) {
  throw new Error("Permanent approved advertiser video asset is missing or invalid; no replacement will be created.");
}

const dailyAssets = await gh("/repos/" + owner + "/" + name + "/releases/" + release.id + "/assets");
const media = [];
for (let i = 0; i < videos.length; i++) {
  const video = videos[i];
  if (i === 3) {
    media.push({ label: video.label, url: fixedAdvertiserAsset.browser_download_url });
    console.log("REUSING PERMANENT ADVERTISER VIDEO", fixedAdvertiserAsset.id, fixedAdvertiserAsset.browser_download_url);
    continue;
  }
  const stat = await fs.stat(video.file).catch(() => null);
  if (!stat?.size) throw new Error("Required approved video missing: " + video.file);
  const dailyFilename = "daily-" + String(i + 1).padStart(2, "0") + "-" + video.file.split("/").pop();
  const previousAsset = (dailyAssets || []).find(asset => asset.name === dailyFilename);
  if (previousAsset) {
    media.push({ label: video.label, url: previousAsset.browser_download_url });
    console.log("REUSING SAME-DAY VIDEO ASSET", video.label, previousAsset.id);
    continue;
  }
  const bytes = await fs.readFile(video.file);
  const r = await fetch(
    "https://uploads.github.com/repos/" + owner + "/" + name + "/releases/" + release.id + "/assets?name=" + encodeURIComponent(dailyFilename),
    {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
        Accept: "application/vnd.github+json",
        "Content-Type": "video/mp4"
      },
      body: bytes,
      signal: AbortSignal.timeout(240000)
    }
  );
  const asset = await r.json().catch(() => ({}));
  if (!r.ok || !asset.browser_download_url) throw new Error("Daily video release upload failed: " + JSON.stringify(asset));
  media.push({ label: video.label, url: asset.browser_download_url });
  console.log("UPLOADED DAILY VIDEO", video.label, asset.id, asset.browser_download_url);
}

const results = [];
let failures = 0;
for (const channel of [tt, ig]) {
  for (let i = 0; i < videos.length; i++) {
    const video = videos[i];
    const text = channel.service.toLowerCase() === "tiktok" ? video.tiktokCaption : video.instagramCaption;
    const dueAt = dueAtFor(slots[i]);
    const expectedMediaUrl = media[i].url;
    const already = existing.find(post =>
      post.channelId === channel.id &&
      post.text === text &&
      post.dueAt === dueAt &&
      post.assets?.some(asset => asset.source === expectedMediaUrl)
    );
    if (already) {
      console.log("ALREADY SCHEDULED EXACT MATCH", channel.displayName || channel.name, video.label, already.id, dueAt);
      results.push({
        channel: channel.displayName || channel.name,
        channelId: channel.id,
        label: video.label,
        status: "already_scheduled",
        id: already.id,
        dueAt,
        text,
        mediaUrl: expectedMediaUrl
      });
      continue;
    }

    const occupied = existing.find(post => post.channelId === channel.id && post.dueAt === dueAt);
    if (occupied) {
      failures++;
      console.error("SLOT CONFLICT — EXISTING BUFFER POST PROTECTED; NOT MODIFIED", channel.displayName || channel.name, video.label, occupied.id, dueAt);
      results.push({
        channel: channel.displayName || channel.name,
        channelId: channel.id,
        label: video.label,
        status: "slot_conflict_protected",
        id: occupied.id,
        dueAt
      });
      continue;
    }

    const instagramMetadata = channel.service.toLowerCase() === "instagram"
      ? ",metadata:{instagram:{type:reel,shouldShareToFeed:true}}"
      : "";
    const query =
      "mutation { createPost(input:{text:" + JSON.stringify(text) +
      ",channelId:" + JSON.stringify(channel.id) +
      ",schedulingType:automatic,mode:customScheduled,dueAt:" + JSON.stringify(dueAt) +
      instagramMetadata +
      ",assets:[{video:{url:" + JSON.stringify(expectedMediaUrl) +
      ",metadata:{thumbnailOffset:2000}}}]}) { ... on PostActionSuccess { post { id dueAt } } ... on MutationError { message } } }";
    try {
      const d = await gql(query, "schedule " + video.label + " " + (channel.displayName || channel.name));
      const result = d?.createPost;
      if (!result?.post?.id) throw new Error(result?.message || JSON.stringify(result));
      console.log("SCHEDULED", channel.displayName || channel.name, video.label, result.post.id, result.post.dueAt);
      results.push({
        channel: channel.displayName || channel.name,
        channelId: channel.id,
        label: video.label,
        status: "scheduled",
        id: result.post.id,
        dueAt: result.post.dueAt,
        text,
        mediaUrl: expectedMediaUrl
      });
    } catch (error) {
      failures++;
      console.error("NOT SCHEDULED", channel.displayName || channel.name, video.label, error.message);
      results.push({
        channel: channel.displayName || channel.name,
        channelId: channel.id,
        label: video.label,
        status: "not_scheduled",
        error: error.message
      });
    }
  }
}

const verifiedPosts = await readPosts();
for (const result of results) {
  if (!["scheduled", "already_scheduled"].includes(result.status)) continue;
  const verified = verifiedPosts.find(post =>
    post.id === result.id &&
    post.channelId === result.channelId &&
    post.dueAt === result.dueAt &&
    post.text === result.text &&
    post.assets?.some(asset => asset.source === result.mediaUrl)
  );
  if (!verified) {
    failures++;
    result.status = "verification_failed";
    result.verified = false;
    console.error("BUFFER POST VERIFICATION FAILED", result.channel, result.label, result.id, result.dueAt);
  } else {
    result.verified = true;
    console.log("BUFFER_VERIFIED", result.channel, result.label, result.id, result.dueAt);
  }
}

const scheduled = results.filter(item => item.verified === true).length;
console.log(JSON.stringify({
  localDate,
  targetDate,
  timezone: "America/Bogota",
  slots,
  channels: [
    { name: tt.displayName || tt.name, isQueuePaused: tt.isQueuePaused },
    { name: ig.displayName || ig.name, isQueuePaused: ig.isQueuePaused }
  ],
  release: release.html_url,
  fixedAdvertiserAssetId: fixedAdvertiserAsset.id,
  results,
  scheduled,
  failed: failures,
  dailyCreativeRule: "one SHOP + one JOBS + one LUXURY + the same fixed ADVERTISERS asset; never edit or replace existing Buffer posts"
}, null, 2));
if (failures || scheduled !== 8 || results.length !== 8) {
  console.error("INCOMPLETE DAILY SCHEDULE: expected exactly 8 verified Buffer posts; existing occupied slots remain untouched.");
  process.exitCode = 1;
}
