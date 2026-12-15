export type Cached<T>={value:T;savedAt:number};
const prefix='bvps-pe-hub.cache.v1.';
export function readCache<T>(key:string,maxAge:number,now=Date.now()):Cached<T>|null{try{const raw=localStorage.getItem(prefix+key);if(!raw)return null;const x=JSON.parse(raw);return x&&typeof x.savedAt==='number'&&x.savedAt<=now&&now-x.savedAt<=maxAge&&x.value!=null?x:null}catch{return null}}
export function writeCache<T>(key:string,value:T,now=Date.now()){try{localStorage.setItem(prefix+key,JSON.stringify({value,savedAt:now}));}catch{/* Storage may be unavailable. */}}
export function cacheStamp(at:number){return new Date(at).toLocaleString('en-SG',{timeZone:'Asia/Singapore',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hour12:false})+' SGT'}
