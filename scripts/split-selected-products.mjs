import fs from "node:fs/promises";

const source = JSON.parse(await fs.readFile("data/selected-products.json","utf8"));
const products = Array.isArray(source.products) ? source.products : [];
const BATCH_SIZE = 6;
const BATCH_COUNT = 3;

if (products.length < BATCH_SIZE * BATCH_COUNT) {
  throw new Error("Three SHOP category videos require 18 selected products; found " + products.length + ".");
}

await fs.mkdir(".zovaro-shop-batches",{recursive:true});
await fs.mkdir("zovaro-shop-videos",{recursive:true});
const captions=[];
const categoriesSeen=new Set();
for (let index=0; index<BATCH_COUNT; index++) {
  const batch = products.slice(index*BATCH_SIZE,(index+1)*BATCH_SIZE);
  if (batch.length !== BATCH_SIZE) throw new Error("Incomplete SHOP product batch " + (index+1));
  const categories=new Set(batch.map(product=>String(product.englishCategory||product.category||"").trim()).filter(Boolean));
  if(categories.size!==1) throw new Error("SHOP video batch "+(index+1)+" mixes product categories: "+[...categories].join(", "));
  const category=[...categories][0];
  if(categoriesSeen.has(category)) throw new Error("Daily SHOP videos must use three different categories; duplicate: "+category);
  categoriesSeen.add(category);
  await fs.writeFile(".zovaro-shop-batches/products-"+(index+1)+".json",JSON.stringify({products:batch},null,2)+"\n","utf8");
  const titles=batch.map(product=>product.englishTitle||product.title||"Product discovery").slice(0,3);
  const hashtag=category.replace(/[^a-zA-Z0-9]+/g,"").slice(0,28)||"Shopping";
  const caption="ZOVARO "+category+" finds. Shop partner offers: https://zovaro.vercel.app/ #ZOVARO #"+hashtag;
  if(caption.length>150) throw new Error("SHOP caption exceeds TikTok 150-character limit for "+category);
  captions.push({
    video:"tiktok-video-"+(index+1)+".mp4",
    category,
    caption,
    products:batch.map(product=>({title:product.englishTitle||product.title||"Product",advertiser:product.advertiserName||product.advertiser||"Retailer"}))
  });
  console.log("Prepared SHOP category video "+(index+1)+" ("+category+"): "+batch.length+" unique products.");
}
if(categoriesSeen.size!==BATCH_COUNT) throw new Error("Expected three distinct SHOP product categories.");
await fs.writeFile("zovaro-shop-videos/captions.json",JSON.stringify({createdAt:new Date().toISOString(),videos:captions},null,2)+"\n","utf8");
