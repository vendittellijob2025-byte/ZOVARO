import fs from "node:fs/promises";

const CATALOG_PATH = "data/catalog.json";
const SELECTED_PATH = "data/selected-product.json";
const SELECTED_PRODUCTS_PATH = "data/selected-products.json";
const DAILY_PRODUCT_TARGET = 6;
const PRODUCTS_PER_VIDEO = 6;
const DAILY_SHOP_VIDEO_COUNT = 1;

const catalogText =
  await fs.readFile(
    CATALOG_PATH,
    "utf8"
  );

const catalog =
  JSON.parse(catalogText);

const products =
  Array.isArray(catalog.products)
    ? catalog.products
    : [];


/* =========================================================
   VALID PRODUCTS
   ========================================================= */

const dateParts = Object.fromEntries(new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Bogota", year: "numeric", month: "2-digit", day: "2-digit"
}).formatToParts(new Date()).map(part => [part.type, part.value]));
const today = dateParts.year + "-" + dateParts.month + "-" + dateParts.day;
const HISTORY_PATH = "data/social-product-history.json";
let historyRecords = [];
try {
  const parsed = JSON.parse(await fs.readFile(HISTORY_PATH, "utf8"));
  if (Array.isArray(parsed)) historyRecords = parsed;
} catch {}
const cutoff = Date.parse(today + "T00:00:00-05:00") - 30 * 86400000;
const lastUsed = new Map();
for (const record of historyRecords) {
  const dateMs = Date.parse(String(record.date || "") + "T00:00:00-05:00");
  if (!Number.isFinite(dateMs) || dateMs < cutoff) continue;
  for (const id of record.productIds || []) {
    const key = String(id);
    if (!lastUsed.has(key) || dateMs > lastUsed.get(key)) lastUsed.set(key, dateMs);
  }
}
const allValidProducts =
  products.filter(product => {

    return (
      product &&
      product.id &&
      product.imageLink &&
      typeof product.clickUrl === "string" &&
      product.clickUrl.startsWith("https://") &&
      product.joinedStatus === true &&
      typeof product.englishTitle === "string" &&
      product.englishTitle.trim() &&
      typeof product.englishCategory === "string" &&
      product.englishCategory.trim() &&
      Number.isFinite(Number(product.price)) &&
      Number(product.price) > 0 &&
      String(product.currency || "").trim() &&
      String(product.advertiserName || product.advertiser || product.advertiserId || "").trim()
    );

  });

const freshProducts = allValidProducts.filter(product => !lastUsed.has(String(product.id)));
const previouslyUsedProducts = allValidProducts
  .filter(product => lastUsed.has(String(product.id)))
  .sort((a,b) => (lastUsed.get(String(a.id)) || 0) - (lastUsed.get(String(b.id)) || 0));
// Avoid re-promoting any product from the previous 30 days whenever the
// eligible catalog contains enough fresh items for the daily video.
const validProducts = freshProducts.length >= DAILY_PRODUCT_TARGET
  ? freshProducts
  : [...freshProducts, ...previouslyUsedProducts];

if (!validProducts.length) {
  throw new Error(
    "No valid CJ products available for promotion."
  );
}


/* =========================================================
   DISCOUNT DETECTION
   ========================================================= */

const hasDiscount = product => {

  const discountPercentage =
    Number(
      product.discountPercentage
    );

  if (
    Number.isFinite(
      discountPercentage
    ) &&
    discountPercentage > 0
  ) {
    return true;
  }


  const price =
    Number(product.price);

  const salePrice =
    Number(product.salePrice);


  return (
    Number.isFinite(price) &&
    Number.isFinite(salePrice) &&
    price > 0 &&
    salePrice > 0 &&
    salePrice < price
  );

};


/* =========================================================
   DAILY DETERMINISTIC SEED
   ========================================================= */

let hash = 0;

for (
  const character of today
) {

  hash =
    (
      hash * 31 +
      character.charCodeAt(0)
    ) >>> 0;

}


/* =========================================================
   SHUFFLE
   ========================================================= */

function shuffle(items) {

  const result =
    [...items];

  let seed =
    hash;

  for (
    let i = result.length - 1;
    i > 0;
    i--
  ) {

    seed =
      (
        seed * 1664525 +
        1013904223
      ) >>> 0;

    const j =
      seed % (i + 1);

    [
      result[i],
      result[j]
    ] = [
      result[j],
      result[i]
    ];

  }

  return result;

}


/* =========================================================
   PRODUCT POOLS
   ========================================================= */

const discountedProducts =
  shuffle(
    validProducts.filter(
      hasDiscount
    )
  );


const regularProducts =
  shuffle(
    validProducts.filter(
      product =>
        !hasDiscount(product)
    )
  );


/* =========================================================
   ONE DAILY SHOP CATEGORY VIDEO
   Six products from one category. Prefer unique advertisers
   and rotate away from products used in the previous 30 days.
   ========================================================= */

const categoryPools = new Map();
for (const product of validProducts) {
  const category = String(product.englishCategory || product.category || "").trim();
  if (!category || /^(other|featured|uncategorized)$/i.test(category)) continue;
  if (!categoryPools.has(category)) categoryPools.set(category, []);
  categoryPools.get(category).push(product);
}

const eligibleCategories = [...categoryPools.entries()]
  .filter(([, items]) => items.length >= PRODUCTS_PER_VIDEO)
  .sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));

if (eligibleCategories.length < DAILY_SHOP_VIDEO_COUNT) {
  throw new Error(
    "One SHOP video requires at least one category with six eligible products; found " +
    eligibleCategories.length + " eligible categories."
  );
}

const selectedCategories = shuffle(eligibleCategories.map(([category]) => category))
  .slice(0, DAILY_SHOP_VIDEO_COUNT);
const selectedProducts = [];
const usedProductIds = new Set();

for (const category of selectedCategories) {
  const pool = categoryPools.get(category);
  const discounted = shuffle(pool.filter(hasDiscount));
  const regular = shuffle(pool.filter(product => !hasDiscount(product)));
  const ordered = [...discounted, ...regular];
  const batch = [];
  const advertisersInBatch = new Set();

  // First pass: maximize advertiser diversity inside this category video.
  for (const product of ordered) {
    if (batch.length >= PRODUCTS_PER_VIDEO) break;
    const id = String(product.id);
    const advertiser = String(product.advertiserId || product.advertiserName || "unknown");
    if (usedProductIds.has(id) || advertisersInBatch.has(advertiser)) continue;
    batch.push(product);
    usedProductIds.add(id);
    advertisersInBatch.add(advertiser);
  }

  // If a category has fewer than six distinct advertisers, fill with
  // additional unique products from that same category.
  for (const product of ordered) {
    if (batch.length >= PRODUCTS_PER_VIDEO) break;
    const id = String(product.id);
    if (usedProductIds.has(id)) continue;
    batch.push(product);
    usedProductIds.add(id);
  }

  if (batch.length !== PRODUCTS_PER_VIDEO) {
    throw new Error("Category " + category + " could not supply six unique products.");
  }
  selectedProducts.push(...batch);
}

if (selectedProducts.length !== DAILY_PRODUCT_TARGET) {
  throw new Error("Expected exactly " + DAILY_PRODUCT_TARGET + " products in one SHOP category.");
}
/* =========================================================
   ENGLISH CONTENT
   ========================================================= */

const selectedData =
  selectedProducts.map(
    product => {

      const englishTitle =
        product.englishTitle ||
        product.title ||
        product.brand ||
        product.advertiserName ||
        "ZOVARO Offer";


      const englishDescription =
        product.englishDescription ||
        `${product.brand ? product.brand + " — " : ""}${englishTitle}`;


      const englishCategory =
        product.englishCategory ||
        product.category ||
        "Featured";


      return {

        selectedAt:
          new Date().toISOString(),

        date:
          today,

        source:
          product.source,

        network:
          product.network,

        productId:
          product.id,

        id:
          product.id,

        joinedStatus:
          product.joinedStatus,

        englishTitle,
        englishDescription,
        englishCategory,

        title:
          englishTitle,

        description:
          englishDescription,

        brand:
          product.brand,

        advertiserId:
          product.advertiserId,

        advertiserName:
          product.advertiserName,

        category:
          product.englishCategory,

        imageLink:
          product.imageLink,

        additionalImageLinks:
          product.additionalImageLinks,

        price:
          product.price,

        salePrice:
          product.salePrice,

        currency:
          product.currency,

        discountPercentage:
          product.discountPercentage,

        destination:
          product.destination,

        clickUrl:
          product.clickUrl

      };

    }
  );


/* =========================================================
   SAVE MULTI-PRODUCT PACKAGE
   ========================================================= */

await fs.writeFile(

  SELECTED_PRODUCTS_PATH,

  JSON.stringify(

    {
      date:
        today,

      productCount:
        selectedData.length,

      products:
        selectedData
    },

    null,
    2

  ),

  "utf8"

);


/* =========================================================
   COMPATIBILITY FILE
   ========================================================= */

await fs.writeFile(

  SELECTED_PATH,

  JSON.stringify(

    selectedData[0],

    null,
    2

  ),

  "utf8"

);


// Record the daily selection; the workflow commits this file only after
// Buffer confirms the full eight-post schedule.
const nextHistory = [
  ...historyRecords,
  { date: today, productIds: selectedData.map(item => String(item.productId)) }
].filter(record => {
  const dateMs = Date.parse(String(record.date || "") + "T00:00:00-05:00");
  return Number.isFinite(dateMs) && dateMs >= cutoff;
});
await fs.writeFile(HISTORY_PATH, JSON.stringify(nextHistory, null, 2) + "\n", "utf8");


/* =========================================================
   LOG
   ========================================================= */

const advertiserCount =
  new Set(
    selectedData.map(
      product =>
        product.advertiserId ||
        product.advertiserName ||
        "unknown"
    )
  ).size;


console.log(
  "ZOVARO automatic selection completed."
);

console.log(
  `Selected ${selectedData.length} products for one SHOP category video.`
);

console.log(
  `Different advertisers used: ${advertiserCount}`
);
console.log(
  `SHOP video categories: ${selectedCategories.join(" | ")}`
);


selectedData.forEach(
  (product, index) => {

    console.log(
      `${index + 1}. ${product.title}`
    );

    console.log(
      `   Advertiser: ${
        product.advertiserName ||
        "N/A"
      }`
    );

    console.log(
      `   Discount: ${
        product.discountPercentage ||
        0
      }%`
    );

  }
);


console.log(
  `Saved to: ${SELECTED_PRODUCTS_PATH}`
);

console.log(
  `Compatibility file: ${SELECTED_PATH}`
);
