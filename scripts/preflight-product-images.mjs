import fs from "node:fs/promises";
import path from "node:path";

const SELECTED_PATH = "data/selected-products.json";
const CACHE_DIR = ".zovaro-image-cache";
const REQUIRED = 6;
const MAX_BYTES = 15 * 1024 * 1024;
const headers = {
  "User-Agent": "Mozilla/5.0 (compatible; ZOVARO-AffiliatePublisher/1.0)",
  "Accept": "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8"
};

const data = JSON.parse(await fs.readFile(SELECTED_PATH, "utf8"));
const selectedCandidates = Array.isArray(data.products) ? data.products : [];
const catalog = JSON.parse(await fs.readFile("data/catalog.json", "utf8"));
const catalogCandidates = Array.isArray(catalog.products) ? catalog.products : [];
const selectedCategories = [...new Set(selectedCandidates
  .map(product => String(product?.englishCategory || product?.category || "").trim())
  .filter(Boolean))];
if (selectedCategories.length !== 1) {
  throw new Error("Image preflight requires exactly one selected SHOP category; found " + selectedCategories.length + ".");
}
const selectedIds = new Set(selectedCandidates.map(product => String(product?.id || product?.productId || "")));
const eligibleProduct = product =>
  product && (product.id || product.productId) && product.joinedStatus === true &&
  typeof product.clickUrl === "string" && product.clickUrl.startsWith("https://") &&
  typeof product.imageLink === "string" &&
  Number.isFinite(Number(product.price)) && Number(product.price) > 0 &&
  String(product.currency || "").trim() &&
  String(product.advertiserName || product.advertiser || product.advertiserId || "").trim();
await fs.mkdir(CACHE_DIR, { recursive: true });
function safeId(value) {
  return String(value || "product").replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 100);
}

function looksLikeImage(buffer, contentType) {
  const type = String(contentType || "").toLowerCase();
  const b = buffer;
  const signatures =
    (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) ||
    (b[0] === 0x89 && b.subarray(1, 4).toString() === "PNG") ||
    (b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP") ||
    (b.subarray(0, 3).toString() === "GIF");
  return signatures || type.startsWith("image/");
}

async function probeAndCache(product) {
  if (!product.imageLink || !/^https?:\/\//i.test(product.imageLink)) {
    return { ok: false, reason: "missing_or_invalid_image_url" };
  }
  let lastReason = "unknown";
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(product.imageLink, {
        headers,
        redirect: "follow",
        signal: AbortSignal.timeout(20000)
      });
      if (!response.ok) {
        lastReason = "HTTP_" + response.status;
        if ([401, 403, 404, 410].includes(response.status)) break;
      } else {
        const contentType = response.headers.get("content-type") || "";
        const declaredLength = Number(response.headers.get("content-length") || 0);
        if (declaredLength > MAX_BYTES) return { ok: false, reason: "image_too_large" };
        const buffer = Buffer.from(await response.arrayBuffer());
        if (!buffer.length || buffer.length > MAX_BYTES) return { ok: false, reason: "invalid_image_size" };
        if (!looksLikeImage(buffer, contentType)) return { ok: false, reason: "response_not_an_image" };
        const ext = contentType.includes("png") ? "png" : contentType.includes("webp") ? "webp" : contentType.includes("gif") ? "gif" : "jpg";
        const cachePath = path.join(CACHE_DIR, safeId(product.id) + "." + ext);
        await fs.writeFile(cachePath, buffer);
        return { ok: true, cachePath, bytes: buffer.length, contentType };
      }
    } catch (error) {
      lastReason = String(error?.name === "TimeoutError" ? "timeout" : error?.message || error).slice(0, 180);
    }
    if (attempt < 3) await new Promise(resolve => setTimeout(resolve, 1200 * attempt));
  }
  return { ok: false, reason: lastReason };
}

const approved = [];
const rejected = [];
for (const category of selectedCategories) {
  const categoryKey = String(category).trim();
  const selectedForCategory = selectedCandidates.filter(product =>
    String(product.englishCategory || product.category || "").trim() === categoryKey
  );
  const fallbackForCategory = catalogCandidates.filter(product =>
    String(product.englishCategory || product.category || "").trim() === categoryKey &&
    !selectedIds.has(String(product.id || "")) &&
    eligibleProduct(product)
  );
  const categoryCandidates = [...selectedForCategory, ...fallbackForCategory];
  const seenCategoryIds = new Set();
  let categoryApproved = 0;

  for (const product of categoryCandidates) {
    const id = String(product.id || product.productId || "");
    if (!eligibleProduct(product) || !id || seenCategoryIds.has(id)) continue;
    seenCategoryIds.add(id);
    const result = await probeAndCache(product);
    if (result.ok) {
      approved.push({ ...product, preflightImagePath: result.cachePath });
      categoryApproved++;
      console.log("IMAGE_PREFLIGHT_OK", categoryKey, id, result.bytes, result.contentType);
    } else {
      rejected.push({ id, category: categoryKey, title: product.englishTitle || product.title, reason: result.reason });
      console.warn("IMAGE_PREFLIGHT_REJECTED", categoryKey, id, result.reason);
    }
    if (categoryApproved >= REQUIRED) break;
  }

  if (categoryApproved < REQUIRED) {
    console.error(JSON.stringify({
      category: categoryKey,
      required: REQUIRED,
      accessible: categoryApproved,
      rejected: rejected.filter(item => item.category === categoryKey)
    }, null, 2));
    throw new Error("Image preflight blocked SHOP category " + categoryKey + ": only " +
      categoryApproved + " of " + (REQUIRED) + " product images are accessible.");
  }
}

if (approved.length !== REQUIRED) {
  throw new Error("Image preflight expected " + REQUIRED + " approved products in one category; got " + approved.length + ".");
}

data.products = approved;
data.productCount = approved.length;
data.imagePreflight = {
  checkedAt: new Date().toISOString(),
  required: REQUIRED,
  accessible: approved.length,
  rejectedCount: rejected.length,
  rejected: rejected.slice(0, 100)
};
const HISTORY_PATH = "data/social-product-history.json";
let historyRecords = [];
try {
  const parsedHistory = JSON.parse(await fs.readFile(HISTORY_PATH, "utf8"));
  if (Array.isArray(parsedHistory)) historyRecords = parsedHistory;
} catch {}
const rotationDate = String(data.date || selectedCandidates[0]?.date || new Date().toISOString().slice(0, 10));
const actualProductIds = approved.map(product => String(product.id || product.productId)).filter(Boolean);
const historyByDate = new Map();
for (const record of historyRecords) {
  const date = String(record.date || "").trim();
  if (!date) continue;
  const previousIds = historyByDate.get(date)?.productIds || [];
  historyByDate.set(date, { date, productIds: [...new Set([...previousIds, ...(record.productIds || []).map(String)])] });
}
historyByDate.set(rotationDate, { date: rotationDate, productIds: actualProductIds });
historyRecords = [...historyByDate.values()];
await fs.writeFile(HISTORY_PATH, JSON.stringify(historyRecords, null, 2) + "\n", "utf8");

await fs.writeFile(SELECTED_PATH, JSON.stringify(data, null, 2) + "\n", "utf8");
console.log("IMAGE_PREFLIGHT_PASSED", approved.length, "official affiliate images cached locally. Video generation may start.");
