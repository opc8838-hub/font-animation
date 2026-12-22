const VERSION='cellmotion-v3', STATIC=VERSION+'-static', PAGES=VERSION+'-pages';
const LIMIT=200;
const SMALL_MP4=/(?:-card|\/card|letterpulse-1920x1080|hero-(?:web|mobile)|\/cases\/case-\d)\.mp4$/i;
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('cellmotion-')&&!key.startsWith(VERSION+'-'))await caches.delete(key);
  await self.clients.claim();
})()));
async function save(cache,request,response){
  if(response.ok&&response.status===200){await cache.put(request,response.clone());const keys=await cache.keys();for(const key of keys.slice(0,Math.max(0,keys.length-LIMIT)))await cache.delete(key);}
}
async function navigate(request){
  const cache=await caches.open(PAGES);
  try{const response=await fetch(request);await save(cache,request,response);return response;}catch(error){return await cache.match(request)||Response.error();}
}
async function staticAsset(request,{revalidate=false}={}){
  const cache=await caches.open(STATIC),range=request.headers.get('range');
  const key=new Request(request.url,{credentials:request.credentials});
  let response=await cache.match(key);
  if(response&&revalidate){
    fetch(key).then(fresh=>save(cache,key,fresh)).catch(()=>{});
  }
  if(!response){response=await fetch(range?key:request);await save(cache,key,response);}
  if(range&&response.status===200){
    const bytes=await response.arrayBuffer(),match=/^bytes=(\d+)-(\d*)$/.exec(range);
    if(!match)return fetch(request);
    const start=Number(match[1]),end=Math.min(match[2]?Number(match[2]):bytes.byteLength-1,bytes.byteLength-1);
    if(start>end)return new Response(null,{status:416,headers:{'Content-Range':`bytes */${bytes.byteLength}`}});
    return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Type':response.headers.get('Content-Type')||'video/mp4','Content-Range':`bytes ${start}-${end}/${bytes.byteLength}`,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}});
  }
  return response;
}
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==location.origin||url.searchParams.has('nosw'))return;
  if(request.mode==='navigate')event.respondWith(navigate(request));
  else if(SMALL_MP4.test(url.pathname)||/\.(webp|woff2|svg)$/i.test(url.pathname))event.respondWith(staticAsset(request));
  else if(/\.(css|js|json)$/i.test(url.pathname))event.respondWith(staticAsset(request,{revalidate:!url.searchParams.has('v')}));
});
