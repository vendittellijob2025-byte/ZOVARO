const token=process.env.BUFFER_API_TOKEN;
if(!token) throw new Error("BUFFER_API_TOKEN is missing.");
const owner="vendittellijob2025-byte";
const repoName="ZOVARO";
async function gql(query,label){
  const response=await fetch("https://api.buffer.com",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({query}),signal:AbortSignal.timeout(60000)});
  const data=await response.json().catch(()=>({}));
  if(!response.ok||data.errors?.length)throw new Error(label+": "+JSON.stringify(data.errors||data));
  return data.data;
}
const dateParts=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"America/Bogota",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const targetDate=process.env.TARGET_DATE||dateParts.year+"-"+dateParts.month+"-"+dateParts.day;
const desired=[
  {time:"08:00",label:"SHOP · Beauty",text:"Discover Beauty products and partner offers on ZOVARO: explore verified brands and deals worldwide. https://zovaro.vercel.app/ #ZOVARO #Shopping #Beauty",url:"https://github.com/vendittellijob2025-byte/ZOVARO/releases/download/zovaro-social-20261201/daily-01-tiktok-video.mp4"},
  {time:"12:00",label:"SHOP · Appliances",text:"Discover Appliances and home-tech finds on ZOVARO: compare products and partner offers worldwide. https://zovaro.vercel.app/ #ZOVARO #Shopping #Appliances",url:"https://github.com/vendittellijob2025-byte/ZOVARO/releases/download/zovaro-social-20261201/daily-02-tiktok-video-2.mp4"},
  {time:"17:00",label:"SHOP · Fashion",text:"Discover Fashion finds on ZOVARO: explore clothing, accessories and partner offers worldwide. https://zovaro.vercel.app/ #ZOVARO #Shopping #Fashion",url:"https://github.com/vendittellijob2025-byte/ZOVARO/releases/download/zovaro-social-20261201/daily-03-tiktok-video-3.mp4"},
  {time:"21:00",label:"ADVERTISERS · Promote your business",text:"Promote your business worldwide on ZOVARO: US$99/year or US$9.99/month. Details: https://zovaro.vercel.app/ #ZOVARO #Advertise",url:"https://github.com/vendittellijob2025-byte/ZOVARO/releases/download/zovaro-advertisers-fixed-v2/ZOVARO-ADVERTISERS-FIXED.mp4"}
].map(item=>({...item,dueAt:new Date(targetDate+"T"+item.time+":00-05:00").toISOString()}));
const orgData=await gql("query { account { organizations { id } } }","organizations");
const org=orgData?.account?.organizations?.[0];
if(!org)throw new Error("No Buffer organization found.");
const channelData=await gql('query { channels(input:{organizationId:"'+org.id+'"}) { id name service isQueuePaused } }',"channels");
const channels=channelData?.channels||[];
const tt=channels.find(x=>x.service?.toLowerCase()==="tiktok"&&x.name==="zovaro_");
const ig=channels.find(x=>x.service?.toLowerCase()==="instagram"&&x.name==="zovaroworldwide");
if(!tt||!ig)throw new Error("Expected ZOVARO TikTok and Instagram channels not found.");
if(tt.isQueuePaused||ig.isQueuePaused)throw new Error("A ZOVARO Buffer queue is paused.");
const channelIds=[tt.id,ig.id];
const postsQuery='query { posts(first:100,input:{organizationId:"'+org.id+'",filter:{channelIds:'+JSON.stringify(channelIds)+'}}) { edges { node { id text dueAt channelId assets { ... on VideoAsset { source } } } } } }';
const postsData=await gql(postsQuery,"existing scheduled posts");
const posts=postsData?.posts?.edges?.map(x=>x.node)||[];
const targets=desired.flatMap(item=>[tt,ig].map(channel=>({item,channel,dueAt:item.dueAt})));
const updates=[];
for(const target of targets){
  const matches=posts.filter(post=>post.channelId===target.channel.id&&post.dueAt===target.dueAt);
  if(matches.length!==1)throw new Error("Expected exactly one existing post for "+target.channel.name+" at "+target.dueAt+"; found "+matches.length+". No posts were changed.");
  const post=matches[0];
  const owned=String(post.text||"").includes("ZOVARO")&&(post.assets||[]).some(asset=>String(asset.source||"").startsWith("https://github.com/"+owner+"/"+repoName+"/releases/"));
  if(!owned)throw new Error("Refusing to edit a non-ZOVARO post in slot "+target.channel.name+" "+target.dueAt+". No posts were changed.");
  const text=target.channel.service.toLowerCase()==="tiktok"?target.item.text.slice(0,150):target.item.text;
  const metadata=target.channel.service.toLowerCase()==="instagram"?",metadata:{instagram:{type:reel,shouldShareToFeed:true}}":"";
  const mutation="mutation { editPost(input:{id:"+JSON.stringify(post.id)+",text:"+JSON.stringify(text)+",dueAt:"+JSON.stringify(target.dueAt)+",schedulingType:automatic,mode:customScheduled,assets:[{video:{url:"+JSON.stringify(target.item.url)+",metadata:{thumbnailOffset:2000}}}]"+metadata+"}) { ... on PostActionSuccess { post { id dueAt } } ... on MutationError { message } } }";
  const result=await gql(mutation,"update "+target.channel.name+" "+target.item.label);
  const action=result?.editPost;
  if(!action?.post?.id)throw new Error("Buffer edit failed for "+target.channel.name+" "+target.item.label+": "+(action?.message||JSON.stringify(action)));
  console.log("UPDATED EXISTING BUFFER POST",target.channel.name,target.item.label,action.post.id,action.post.dueAt);
  updates.push({id:action.post.id,channel:target.channel.name,label:target.item.label,dueAt:action.post.dueAt,url:target.item.url});
}
const verifyData=await gql(postsQuery,"verify updated posts");
const verifyPosts=verifyData?.posts?.edges?.map(x=>x.node)||[];
for(const target of targets){
  const expectedText=target.channel.service.toLowerCase()==="tiktok"?target.item.text.slice(0,150):target.item.text;
  const post=verifyPosts.find(p=>p.channelId===target.channel.id&&p.dueAt===target.dueAt);
  if(!post||post.text!==expectedText||!(post.assets||[]).some(asset=>asset.source===target.item.url)){
    throw new Error("Post verification failed for "+target.channel.name+" "+target.item.label+" at "+target.dueAt);
  }
}
console.log(JSON.stringify({success:true,targetDate,timezone:"America/Bogota",updated:updates.length,posts:updates},null,2));
if(updates.length!==8)throw new Error("Expected to update exactly eight posts.");
