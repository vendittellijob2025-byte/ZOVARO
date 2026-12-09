import fs from "node:fs/promises";
const token=process.env.GITHUB_TOKEN, bufferToken=process.env.BUFFER_API_TOKEN;
const [owner,name]=(process.env.GITHUB_REPOSITORY||"").split("/");
if(!token||!bufferToken||!owner||!name) throw new Error("Missing GitHub or Buffer publishing credentials.");
function bogotaDate(offsetDays=0){
  const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Bogota",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
  const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));
  const d=new Date(Date.UTC(Number(p.year),Number(p.month)-1,Number(p.day)+offsetDays));
  return d.toISOString().slice(0,10);
}
const day=bogotaDate().replaceAll("-","");
const localHour = Number(new Intl.DateTimeFormat("en-GB", {
  timeZone:"America/Bogota", hour:"2-digit", hourCycle:"h23"
}).format(new Date()));
// Daily automation runs at 06:00 Colombia: use today's slots. A manual
// rerun after 08:00 schedules the next complete day's set instead.
const targetDate = bogotaDate(localHour < 8 ? 0 : 1);
const slots=["08:00","12:00","17:00","21:00"];
const dueAtFor=(time)=>new Date(targetDate+"T"+time+":00-05:00").toISOString();
// Keep one release and its exact video URLs per local publishing day.
// Same-day reruns reuse the already-uploaded videos and cannot duplicate posts.
const tag="zovaro-social-"+targetDate.replaceAll("-","");
const shopPackage=JSON.parse(await fs.readFile("zovaro-shop-videos/captions.json","utf8"));
const shopVideos=Array.isArray(shopPackage.videos)?shopPackage.videos:[];
if(shopVideos.length!==3||new Set(shopVideos.map(item=>item.category)).size!==3) {
  throw new Error("SHOP preflight requires three distinct product creatives; only the first approved batch is published in the daily slot.");
}
const categoryPackage=JSON.parse(await fs.readFile("zovaro-social-videos/captions.json","utf8"));
const categoryVideos=Array.isArray(categoryPackage.videos)?categoryPackage.videos:[];
const jobsVideo=categoryVideos.find(item=>item.file==="ZOVARO-JOBS-DAILY.mp4");
const luxuryVideo=categoryVideos.find(item=>item.file==="ZOVARO-LUXURY-DAILY.mp4");
if(!jobsVideo||!luxuryVideo) throw new Error("JOBS and LUXURY videos must both exist before Buffer publishing.");
const shop=shopVideos[0];
const shopCategory=String(shop.category||"Products").trim();
const videos=[
  ["SHOP · "+shopCategory,"data/tiktok-video.mp4",String(shop.caption||"Discover "+shopCategory+" products on ZOVARO.")+" #ZOVARO #Shopping"],
  ["JOBS · Verified opportunities and career guides","zovaro-social-videos/ZOVARO-JOBS-DAILY.mp4",String(jobsVideo.caption||"Explore ZOVARO JOBS.")+" #ZOVARO #Jobs"],
  ["LUXURY · Luxury and prestige","zovaro-social-videos/ZOVARO-LUXURY-DAILY.mp4",String(luxuryVideo.caption||"Discover Luxury & Prestige on ZOVARO.")+" #ZOVARO #Luxury"],
  ["ADVERTISERS · Approved fixed creative",null,"Promote your business worldwide on ZOVARO: US$99/year (12 months paid once) or US$9.99/month. Details: https://zovaro.vercel.app/ #ZOVARO #Advertise"]
];
const tiktokCaptions=[
  null,
  "ZOVARO JOBS: Explore verified openings and career guides. Guides are not vacancies. Check employer links: https://zovaro.vercel.app/?view=jobs #ZOVARO",
  "Discover Luxury & Prestige on ZOVARO. Verify seller, availability and terms: https://zovaro.vercel.app/ #ZOVARO",
  "Promote your business on ZOVARO: US$99/year or US$9.99/month. https://zovaro.vercel.app/ #ZOVARO"
];
if(tiktokCaptions.some(text=>text!==null&&text.length>150)) throw new Error("A TikTok category caption exceeds the 150-character limit.");
async function gh(path,options={}){const r=await fetch("https://api.github.com"+path,{...options,headers:{Accept:"application/vnd.github+json",Authorization:"Bearer "+token,"X-GitHub-Api-Version":"2022-11-28",...(options.headers||{})},signal:AbortSignal.timeout(180000)});const d=r.status===204?null:await r.json().catch(()=>null);if(!r.ok)throw new Error("GitHub "+r.status+" "+path+": "+JSON.stringify(d));return d;}
async function gql(query,label){const r=await fetch("https://api.buffer.com",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+bufferToken},body:JSON.stringify({query}),signal:AbortSignal.timeout(60000)});const d=await r.json().catch(()=>({}));if(!r.ok||d.errors?.length)throw new Error(label+": "+JSON.stringify(d.errors||d));return d.data;}
for(let i=0;i<videos.length;i++){if(i===3)continue;const file=videos[i][1];const st=await fs.stat(file).catch(()=>null);if(!st?.size)throw new Error("Required video missing: "+file);}
const orgData=await gql("query { account { organizations { id } } }","organizations");
const orgs=orgData?.account?.organizations||[];if(!orgs.length)throw new Error("No Buffer organization found.");
const channels=[];for(const org of orgs){const d=await gql('query { channels(input:{organizationId:"'+org.id+'"}) { id name displayName service isQueuePaused } }',"channels");channels.push(...(d.channels||[]));}
const tt=channels.find(c=>c.service?.toLowerCase()==="tiktok"&&c.name==="zovaro_");
const ig=channels.find(c=>c.service?.toLowerCase()==="instagram"&&c.name==="zovaroworldwide");
if(!tt||!ig)throw new Error("Expected ZOVARO TikTok and Instagram channels not found.");
if(tt.isQueuePaused||ig.isQueuePaused)throw new Error("A ZOVARO Buffer queue is paused.");
const channelIds=[tt.id,ig.id];
const existing=[];
let cursor=null;
do {
  const after=cursor?',after:'+JSON.stringify(cursor):"";
  const page=await gql('query { posts(first:100'+after+',input:{organizationId:"'+orgs[0].id+'",filter:{channelIds:'+JSON.stringify(channelIds)+'}}) { edges { node { id text dueAt channelId assets { ... on VideoAsset { source } } } } pageInfo { hasNextPage endCursor } } }',"existing scheduled posts");
  const connection=page?.posts;
  existing.push(...(connection?.edges||[]).map(e=>e.node));
  cursor=connection?.pageInfo?.hasNextPage?connection.pageInfo.endCursor:null;
  if(connection?.pageInfo?.hasNextPage&&!cursor) throw new Error("Buffer returned hasNextPage without an endCursor; refusing to schedule against an incomplete queue.");
} while(cursor);
let release=await gh("/repos/"+owner+"/"+name+"/releases/tags/"+tag).catch(()=>null);
if(!release)release=await gh("/repos/"+owner+"/"+name+"/releases",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({tag_name:tag,name:"ZOVARO daily social videos "+targetDate,body:"Daily generated ZOVARO social media videos. Public media links for Buffer."})});
// The advertiser creative is a permanent, versioned release asset. This
// guarantees that every day's post uses the exact same approved video file.
const fixedAdvertiserRelease=await gh("/repos/"+owner+"/"+name+"/releases/tags/zovaro-advertisers-fixed-v2").catch(()=>null);
if(!fixedAdvertiserRelease) throw new Error("The permanent approved advertiser release zovaro-advertisers-fixed-v2 is missing; refusing to generate or substitute a new advertiser video.");
const fixedAssets=await gh("/repos/"+owner+"/"+name+"/releases/"+fixedAdvertiserRelease.id+"/assets");
const fixedAdvertiserAsset=(fixedAssets||[]).find(asset=>asset.name==="ZOVARO-ADVERTISERS-FIXED.mp4");
if(!fixedAdvertiserAsset?.browser_download_url) throw new Error("The approved fixed advertiser video asset is missing; refusing to publish a substitute.");
const dailyAssets=await gh("/repos/"+owner+"/"+name+"/releases/"+release.id+"/assets");
const media=[];
for(let i=0;i<videos.length;i++){
  const [label,file,,existingUrl]=videos[i];
  if(existingUrl){media.push({label,url:existingUrl});continue;}
  if(i<3){
    const dailyFilename="daily-"+String(i+1).padStart(2,"0")+"-"+file.split("/").pop();
    const previousAsset=(dailyAssets||[]).find(asset=>asset.name===dailyFilename);
    if(previousAsset){
      media.push({label,url:previousAsset.browser_download_url});
      console.log("REUSING SAME-DAY VIDEO ASSET",label,previousAsset.id);
      continue;
    }
  }
  if(i===3&&fixedAdvertiserAsset){
    media.push({label,url:fixedAdvertiserAsset.browser_download_url});
    console.log("REUSING PERMANENT ADVERTISER VIDEO",fixedAdvertiserAsset.id,fixedAdvertiserAsset.browser_download_url);
    continue;
  }
  const uploadRelease=i===3?fixedAdvertiserRelease:release;
  const filename=i===3?"ZOVARO-ADVERTISERS-FIXED.mp4":"daily-"+String(i+1).padStart(2,"0")+"-"+file.split("/").pop();
  const bytes=await fs.readFile(file);
  const r=await fetch("https://uploads.github.com/repos/"+owner+"/"+name+"/releases/"+uploadRelease.id+"/assets?name="+encodeURIComponent(filename),{
    method:"POST",
    headers:{Authorization:"Bearer "+token,Accept:"application/vnd.github+json","Content-Type":"video/mp4"},
    body:bytes,
    signal:AbortSignal.timeout(240000)
  });
  const asset=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error("Release upload failed: "+JSON.stringify(asset));
  media.push({label,url:asset.browser_download_url});
  if(i===3)console.log("CREATED PERMANENT ADVERTISER VIDEO",asset.id,asset.browser_download_url);
}
// Preflight all eight slots before the first Buffer write. If even one slot is occupied
// by a different post, abort the entire run so it cannot create a partial daily set.
const preflightConflicts=[];
for(const channel of [tt,ig]){
  for(let i=0;i<videos.length;i++){
    const [, ,caption]=videos[i];
    const text=channel.service.toLowerCase()==="tiktok"?(tiktokCaptions[i]||caption.slice(0,150)):caption;
    const dueAt=dueAtFor(slots[i]);
    const expectedMediaUrl=media[i].url;
    const already=existing.find(p=>p.channelId===channel.id&&p.text===text&&p.dueAt===dueAt&&p.assets?.some(asset=>asset.source===expectedMediaUrl));
    const occupied=existing.find(p=>p.channelId===channel.id&&p.dueAt===dueAt);
    if(occupied&&!already) preflightConflicts.push({channel:channel.name,slot:slots[i],postId:occupied.id});
  }
}
if(preflightConflicts.length){
  throw new Error("BUFFER PREFLIGHT BLOCKED — no posts were created; existing slots are protected: "+JSON.stringify(preflightConflicts));
}
const results=[];let failures=0;
for(const channel of [tt,ig]){
  for(let i=0;i<videos.length;i++){
    const [label,,caption]=videos[i];
    const text=channel.service.toLowerCase()==="tiktok"?(tiktokCaptions[i]||caption.slice(0,150)):caption;
    const dueAt=dueAtFor(slots[i]);
    const expectedMediaUrl=media[i].url;
    // Reuse only an exact match of caption, slot and video. A stale post
    // occupying the slot is reported as a conflict, never silently retained.
    const already=existing.find(p=>
      p.channelId===channel.id && p.text===text && p.dueAt===dueAt &&
      p.assets?.some(asset=>asset.source===expectedMediaUrl)
    );
    if(already){
      console.log("ALREADY SCHEDULED EXACT MATCH",channel.name,label,already.id,dueAt);
      results.push({channel:channel.name,label,status:"already_scheduled",id:already.id,dueAt});
      continue;
    }
    const occupied=existing.find(p=>p.channelId===channel.id&&p.dueAt===dueAt);
    const instagramMetadata=channel.service.toLowerCase()==="instagram"?",metadata:{instagram:{type:reel,shouldShareToFeed:true}}":"";
    if(occupied){
      failures++;
      console.error("SLOT CONFLICT — EXISTING POST PROTECTED; NO EDIT OR DELETE",channel.name,label,occupied.id,dueAt);
      results.push({channel:channel.name,label,status:"slot_conflict",id:occupied.id,dueAt});
      continue;
    }

    const query="mutation { createPost(input:{text:"+JSON.stringify(text)+",channelId:"+JSON.stringify(channel.id)+",schedulingType:automatic,mode:customScheduled,dueAt:"+JSON.stringify(dueAt)+instagramMetadata+",assets:[{video:{url:"+JSON.stringify(media[i].url)+",metadata:{thumbnailOffset:2000}}}]}) { ... on PostActionSuccess { post { id dueAt } } ... on MutationError { message } } }";
    try{
      const d=await gql(query,"schedule "+label+" "+channel.name);
      const result=d?.createPost;
      if(!result?.post?.id)throw new Error(result?.message||JSON.stringify(result));
      console.log("SCHEDULED",channel.name,label,result.post.id,result.post.dueAt);
      results.push({channel:channel.name,label,status:"scheduled",id:result.post.id,dueAt:result.post.dueAt});
    }catch(error){
      failures++;
      console.error("NOT SCHEDULED",channel.name,label,error.message);
      results.push({channel:channel.name,label,status:"not_scheduled",error:error.message});
    }
  }
}
console.log(JSON.stringify({localDate:day,targetDate,timezone:"America/Bogota",slots,release:release.html_url,results},null,2));
if(failures)process.exitCode=1;
const scheduled=results.filter(x=>x.status==="scheduled"||x.status==="already_scheduled"||x.status==="updated").length;
console.log(JSON.stringify({
  targetDate, timezone:"America/Bogota", channels:[tt.name,ig.name],
  scheduled, failed:failures,
  dailyCreativeRule:"one SHOP + one JOBS + one LUXURY + same permanent approved ADVERTISERS creative"
},null,2));
if (scheduled !== 8 || results.length !== 8) {
  console.error("INCOMPLETE DAILY SCHEDULE: expected exactly 8 confirmed Buffer posts.");
  process.exitCode = 1;
}
