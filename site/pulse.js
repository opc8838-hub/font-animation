// Build with build.mjs after service verification.
(()=>{
 if(window.pulseActive||navigator.globalPrivacyControl||navigator.doNotTrack==='1'||!isSecureContext)return
 const {url}={"url":"https://pulse.todayonearth.cn/v"}
 if(!url)return
 window.pulseActive=true
 let last
 function track(){
  try{
   if(localStorage.getItem('pulse.ignore')==='1'||document.visibilityState!=='visible')return
   if(location.hostname==='opc8838-hub.github.io'&&!/^\/movie(\/|$)/.test(location.pathname))return
   if(last===location.pathname)return
   last=location.pathname
   const today=new Date(Date.now()+28800000).toISOString().slice(0,10)
   let [day,id]=(localStorage.getItem('pulse.day')||'').split('|')
   if(day!==today||!id){id=crypto.randomUUID();localStorage.setItem('pulse.day',today+'|'+id)}
   fetch(url,{method:'POST',headers:{'Content-Type':'text/plain'},body:id,credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{})
  }catch{}
 }
 for(const name of ['pushState','replaceState']){
  const fn=history[name]
  history[name]=function(...args){const r=fn.apply(this,args);queueMicrotask(track);return r}
 }
 addEventListener('popstate',track)
 document.addEventListener('visibilitychange',track)
 track()
})()
