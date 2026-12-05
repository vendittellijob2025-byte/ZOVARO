import fs from "node:fs/promises";

const source = JSON.parse(await fs.readFile("data/selected-products.json","utf8"));
const products = Array.isArray(source.products) ? source.products : [];
const BATCH_SIZE = 6;
const BATCH_COUNT = 1;

if (products.length < BATCH_SIZE * BATCH_COUNT) {
  throw new Error("One SHOP category video requires six selected products; found " + products.length + ".");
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
  const tiktokCaption="Shop "+category+" picks: https://zovaro.vercel.app/ #ZOVARO #Shopping";
  const instagramCaption="Discover today's "+category+" selection on ZOVARO Worldwide. Check the current price, seller, territory and terms before purchase: https://zovaro.vercel.app/ #ZOVARO #"+hashtag+" #Shopping";
  if(tiktokCaption.length>150) throw new Error("SHOP TikTok caption exceeds 150 characters for "+category);
  captions.push({
    video:"tiktok-video-"+(index+1)+".mp4",
    category,
    caption:instagramCaption,
    tiktokCaption,
    instagramCaption,
    products:batch.map(product=>({title:product.englishTitle||product.title||"Product",advertiser:product.advertiserName||product.advertiser||"Retailer"}))
  });
  console.log("Prepared SHOP category video "+(index+1)+" ("+category+"): "+batch.length+" unique products.");
}
if(categoriesSeen.size!==BATCH_COUNT) throw new Error("Expected exactly one SHOP category.");
await fs.writeFile("zovaro-shop-videos/captions.json",JSON.stringify({createdAt:new Date().toISOString(),videos:captions},null,2)+"\n","utf8");
