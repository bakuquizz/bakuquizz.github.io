/* ümumi reytinq: Supabase, hesabsız */
(()=>{const C=window.BQ||{};if(!C.url||!C.key)return;
const mem={},LS={get:k=>{try{return localStorage.getItem(k)??mem[k]??null}catch{return mem[k]??null}},set:(k,v)=>{mem[k]=v;try{localStorage.setItem(k,v)}catch{}}};
const uuid=()=>{const b=crypto.getRandomValues(new Uint8Array(16));b[6]=b[6]&15|64;b[8]=b[8]&63|128;const h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');return h.replace(/^(.{8})(.{4})(.{4})(.{4})/,'$1-$2-$3-$4-')};
const secret=()=>{let s=LS.get('bq-key');if(!s){s=uuid();LS.set('bq-key',s)}return s};
const rpc=async(f,b)=>{const r=await fetch(C.url+'/rest/v1/rpc/'+f,{method:'POST',headers:{apikey:C.key,'Content-Type':'application/json'},body:JSON.stringify(b||{})});if(!r.ok)throw Error(f+' '+r.status);return r.json()};
const askName=()=>{let n=LS.get('bq-ad');if(!n){n=(prompt('Reytinqdə adın necə yazılsın?')||'').trim().replace(/\s+/g,' ').slice(0,20)||'Oyunçu';LS.set('bq-ad',n)}return n};
let names={},subs=[];
const push=async()=>{try{const me=LS.get('bq-id'),docs=(await rpc('top_scores')).map(v=>{const id=v.id===me?'me':v.id;names[id]=String(v.name);return{id,data:()=>({d:v.d,w:v.w,ds:v.ds,ws:v.ws})}});subs.forEach(f=>f[0]({docs}))}catch{subs.forEach(f=>f[1]())}};
const db={collection:()=>({onSnapshot(ok,no){subs.push([ok,no]);push();setInterval(()=>{if(!document.hidden&&document.body.dataset.v!=='game')push()},60000)}}),
 doc:()=>({get:async()=>({exists:false}),async set(o){LS.set('bq-id',await rpc('submit_score',{p_secret:secret(),p_name:askName(),p_log:Object.entries(o.week).map(([i,g])=>[+i,g])}));push()}})};
window.claude={use:async n=>n==='db'?db:{id:async()=>'me',profiles:async ids=>Object.fromEntries(ids.map(i=>[i,{name:names[i]}]))}}})();
