const token=process.env.BUFFER_API_TOKEN;
if(!token) throw new Error("BUFFER_API_TOKEN is missing.");
async function gql(query,label){
  const response=await fetch("https://api.buffer.com",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({query}),signal:AbortSignal.timeout(60000)});
  const data=await response.json().catch(()=>({}));
  if(!response.ok||data.errors?.length)throw new Error(label+": "+JSON.stringify(data.errors||data));
  return data.data;
}
const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Bogota",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
const dateParts=Object.fromEntries(parts.map(x=>[x.type,x.value]));
const targetDate=process.env.TARGET_DATE||dateParts.year+"-"+dateParts.month+"-"+dateParts.day;
const slots=["08:00","12:00","17:00","21:00"];
const expected=slots.map(time=>new Date(targetDate+"T"+time+":00-05:00").toISOString());
const orgData=await gql("query { account { organizations { id } } }","organizations");
const orgs=orgData?.account?.organizations||[];
if(!orgs.length)throw new Error("No Buffer organization found.");
const channels=[];
for(const org of orgs){
  const data=await gql('query { channels(input:{organizationId:"'+org.id+'"}) { id name displayName service isQueuePaused } }',"channels");
  channels.push(...(data.channels||[]));
}
const tt=channels.find(x=>x.service?.toLowerCase()==="tiktok"&&x.name==="zovaro_");
const ig=channels.find(x=>x.service?.toLowerCase()==="instagram"&&x.name==="zovaroworldwide");
if(!tt||!ig)throw new Error("Expected ZOVARO TikTok and Instagram channels were not found.");
const channelIds=[tt.id,ig.id];
const query='query { posts(first:100,input:{organizationId:"'+orgs[0].id+'",filter:{channelIds:'+JSON.stringify(channelIds)+'}}) { edges { node { id text dueAt channelId assets { ... on VideoAsset { source } } } } pageInfo { hasNextPage endCursor } } }';
const mutationSchema=await gql('query { __type(name:"Mutation") { fields { name args { name type { kind name ofType { kind name ofType { kind name } } } } } } }',"Buffer mutation schema");
const inputSchema=await gql('query { edit:__type(name:"EditPostInput") { inputFields { name type { kind name ofType { kind name ofType { kind name } } } } } delete:__type(name:"DeletePostInput") { inputFields { name type { kind name ofType { kind name ofType { kind name } } } } } create:__type(name:"CreatePostInput") { inputFields { name type { kind name ofType { kind name ofType { kind name } } } } } }',"Buffer post input schema");
console.log("BUFFER POST INPUTS",JSON.stringify(inputSchema));
const assetSchema=await gql('query { asset:__type(name:"AssetInput") { inputFields { name type { kind name ofType { kind name ofType { kind name } } } } metadata:__type(name:"PostInputMetaData") { inputFields { name type { kind name ofType { kind name ofType { kind name } } } } } }',"Buffer asset input schema");
const editReturn=(mutationSchema?.__type?.fields||[]).find(field=>field.name==="editPost")?.type;
console.log("BUFFER ASSET INPUTS",JSON.stringify(assetSchema));
console.log("BUFFER EDIT RETURN",JSON.stringify(editReturn));
const postMutations=(mutationSchema?.__type?.fields||[])
  .filter(field=>/post/i.test(field.name))
  .map(field=>({name:field.name,args:field.args}));
console.log("BUFFER POST MUTATIONS",JSON.stringify(postMutations));
const data=await gql(query,"scheduled posts");
const posts=(data?.posts?.edges||[]).map(x=>x.node);
const names=new Map([[tt.id,tt.name],[ig.id,ig.name]]);
const selected=posts.filter(post=>expected.includes(post.dueAt)).map(post=>({
  id:post.id,
  channel:names.get(post.channelId)||post.channelId,
  dueAt:post.dueAt,
  text:post.text,
  videoUrls:(post.assets||[]).map(asset=>asset.source).filter(Boolean)
}));
console.log(JSON.stringify({
  targetDate,
  timezone:"America/Bogota",
  queues:[{name:tt.name,paused:tt.isQueuePaused},{name:ig.name,paused:ig.isQueuePaused}],
  expectedSlots:expected,
  found:selected.length,
  posts:selected
},null,2));
