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
const slots=["08:00","10:00","12:00","17:00","19:00","21:00"];
const dueAtFor=(time)=>new Date(targetDate+"T"+time+":00-05:00").toISOString();
// Keep one release and its exact video URLs per local publishing day.
// Same-day reruns reuse the already-uploaded videos and cannot duplicate posts.
const tag="zovaro-social-"+targetDate.replaceAll("-","");
const shopPackage=JSON.parse(await fs.readFile("zovaro-shop-videos/captions.json","utf8"));
const shopVideos=Array.isArray(shopPackage.videos)?shopPackage.videos:[];
if(shopVideos.length!==3||new Set(shopVideos.map(item=>item.category)).size!==3) {
  throw new Error("Buffer publishing requires exactly three different SHOP product categories.");
}
const videos=shopVideos.map((item,index)=>{
  const file=index===0?"data/tiktok-video.mp4":"zovaro-shop-videos/tiktok-video-"+(index+1)+".mp4";
  const category=String(item.category||"Products").trim();
  return ["SHOP · "+category,file,String(item.caption||"Discover "+category+" products on ZOVARO.")+" #ZOVARO #Shopping"];
});
videos.push([
  "ADVERTISERS · Promote your business",
  "zovaro-social-videos/ZOVARO-ADVERTISERS-DAILY.mp4",
  "Promote your business worldwide on ZOVARO: US$99/year (12 months paid once) or US$9.99/month. Details: https://zovaro.vercel.app/ #ZOVARO #Advertise"
]);
const categoryPackage=JSON.parse(await fs.readFile("zovaro-social-videos/captions.json","utf8"));
for(const expected of ["ZOVARO-JOBS-DAILY.mp4","ZOVARO-LUXURY-DAILY.mp4"]){
  const item=(categoryPackage.videos||[]).find(video=>video.file===expected);
  const file="zovaro-social-videos/"+expected;
  if(!item||!item.caption)throw new Error("Missing generated social caption for "+expected);
  videos.push([expected.includes("JOBS")?"JOBS · Daily opportunities":"LUXURY · Daily discoveries",file,String(item.caption)+" "+(item.hashtags||[]).join(" ")]);
}
async function gh(path,options={}){const r=await fetch("https://api.github.com"+path,{...options,headers:{Accept:"application/vnd.github+json",Authorization:"Bearer "+token,"X-GitHub-Api-Version":"2022-11-28",...(options.headers||{})},signal:AbortSignal.timeout(180000)});const d=r.status===204?null:await r.json().catch(()=>null);if(!r.ok)throw new Error("GitHub "+r.status+" "+path+": "+JSON.stringify(d));return d;}
async function gql(query,label){const r=await fetch("https://api.buffer.com",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+bufferToken},body:JSON.stringify({query}),signal:AbortSignal.timeout(60000)});const d=await r.json().catch(()=>({}));if(!r.ok||d.errors?.length)throw new Error(label+": "+JSON.stringify(d.errors||d));return d.data;}
for(const [,file,,url] of videos){if(url)continue;const st=await fs.stat(file).catch(()=>null);if(!st?.size)throw new Error("Required video missing: "+file);}
const orgData=await gql("query { account { organizations { id } } }","organizations");
const orgs=orgData?.account?.organizations||[];if(!orgs.length)throw new Error("No Buffer organization found.");
const channels=[];for(const org of orgs){const d=await gql('query { channels(input:{organizationId:"'+org.id+'"}) { id name displayName service isQueuePaused } }',"channels");channels.push(...(d.channels||[]));}
const tt=channels.find(c=>c.service?.toLowerCase()==="tiktok"&&c.name==="zovaro_");
const ig=channels.find(c=>c.service?.toLowerCase()==="instagram"&&c.name==="zovaroworldwide");
if(!tt||!ig)throw new Error("Expected ZOVARO TikTok and Instagram channels not found.");
if(tt.isQueuePaused||ig.isQueuePaused)throw new Error("A ZOVARO Buffer queue is paused.");
const channelIds=[tt.id,ig.id];
const existingData=await gql('query { posts(first:100,input:{organizationId:"'+orgs[0].id+'",filter:{channelIds:'+JSON.stringify(channelIds)+'}}) { edges { node { id text dueAt channelId assets { ... on VideoAsset { source } } } } pageInfo { hasNextPage endCursor } } }',"existing scheduled posts");
const existing=existingData?.posts?.edges?.map(e=>e.node)||[];
let release=await gh("/repos/"+owner+"/"+name+"/releases/tags/"+tag).catch(()=>null);
if(!release)release=await gh("/repos/"+owner+"/"+name+"/releases",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({tag_name:tag,name:"ZOVARO daily social videos "+targetDate,body:"Daily generated ZOVARO social media videos. Public media links for Buffer."})});
// The advertiser creative is a permanent, versioned release asset. This
// guarantees that every day's post uses the exact same approved video file.
let fixedAdvertiserRelease=await gh("/repos/"+owner+"/"+name+"/releases/tags/zovaro-advertisers-fixed-v2").catch(()=>null);
if(!fixedAdvertiserRelease){
  fixedAdvertiserRelease=await gh("/repos/"+owner+"/"+name+"/releases",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
    tag_name:"zovaro-advertisers-fixed-v2",
    name:"ZOVARO fixed advertiser subscription video v2",
    body:"Permanent approved advertiser creative: US$99/year (12 months paid once) and US$9.99/month. Reused unchanged for every daily publication."
  })});
}
const fixedAssets=await gh("/repos/"+owner+"/"+name+"/releases/"+fixedAdvertiserRelease.id+"/assets");
let fixedAdvertiserAsset=(fixedAssets||[]).find(asset=>asset.name==="ZOVARO-ADVERTISERS-FIXED.mp4");
const dailyAssets=await gh("/repos/"+owner+"/"+name+"/releases/"+release.id+"/assets");
const media=[];
for(let i=0;i<videos.length;i++){
  const [label,file,,existingUrl]=videos[i];
  if(existingUrl){media.push({label,url:existingUrl});continue;}
  if(i!==3){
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
const results=[];let failures=0;
for(const channel of [tt,ig]){
  for(let i=0;i<videos.length;i++){
    const [label,,caption]=videos[i];
    const text=channel.service.toLowerCase()==="tiktok"?caption.slice(0,150):caption;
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
      const ownedByZovaro=String(occupied.text||"").includes("ZOVARO")&&
        (occupied.assets||[]).some(asset=>String(asset.source||"").startsWith("https://github.com/"+owner+"/"+name+"/releases/"));
      if(!ownedByZovaro){
        failures++;
        console.error("SLOT CONFLICT — NON-ZOVARO POST PROTECTED",channel.name,label,occupied.id,dueAt);
        results.push({channel:channel.name,label,status:"slot_conflict",id:occupied.id,dueAt});
        continue;
      }
      const editQuery="mutation { editPost(input:{id:"+JSON.stringify(occupied.id)+",text:"+JSON.stringify(text)+",dueAt:"+JSON.stringify(dueAt)+",schedulingType:automatic,mode:customScheduled,assets:[{video:{url:"+JSON.stringify(media[i].url)+",metadata:{thumbnailOffset:2000}}}]"+instagramMetadata+"}) { ... on PostActionSuccess { post { id dueAt } } ... on MutationError { message } } }";
      try{
        const d=await gql(editQuery,"update existing ZOVARO post "+label+" "+channel.name);
        const result=d?.editPost;
        if(!result?.post?.id)throw new Error(result?.message||JSON.stringify(result));
        console.log("UPDATED OWNED ZOVARO POST",channel.name,label,result.post.id,result.post.dueAt);
        results.push({channel:channel.name,label,status:"updated",id:result.post.id,dueAt:result.post.dueAt});
      }catch(error){
        failures++;
        console.error("NOT UPDATED",channel.name,label,error.message);
        results.push({channel:channel.name,label,status:"not_updated",id:occupied.id,error:error.message});
      }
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
  dailyCreativeRule:"three distinct SHOP categories + fixed ADVERTISERS + daily JOBS + daily LUXURY"
},null,2));
if (scheduled !== 12 || results.length !== 12) {
  console.error("INCOMPLETE DAILY SCHEDULE: expected exactly 12 confirmed Buffer posts.");
  process.exitCode = 1;
}
