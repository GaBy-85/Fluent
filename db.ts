const DB='fluent-academy', STORE='state'
export type AcademyState={completed:number[],streak:number,lastVisit:string,minutes:number,words:number}
const initial:AcademyState={completed:[1],streak:1,lastVisit:new Date().toDateString(),minutes:24,words:18}
export function loadState():Promise<AcademyState>{
 return new Promise(resolve=>{
  if(!('indexedDB' in window)){resolve(initial);return}
  const req=indexedDB.open(DB,1)
  req.onupgradeneeded=()=>req.result.createObjectStore(STORE)
  req.onsuccess=()=>{const tx=req.result.transaction(STORE,'readonly');const get=tx.objectStore(STORE).get('progress');get.onsuccess=()=>resolve(get.result||initial);get.onerror=()=>resolve(initial)}
  req.onerror=()=>resolve(initial)
 })
}
export function saveState(state:AcademyState){
 if(!('indexedDB' in window))return
 const req=indexedDB.open(DB,1)
 req.onsuccess=()=>{const tx=req.result.transaction(STORE,'readwrite');tx.objectStore(STORE).put(state,'progress')}
}
