const DB_NAME="clipsvi-projects",DB_VERSION=1;
function openDb(){return new Promise((resolve,reject)=>{const request=indexedDB.open(DB_NAME,DB_VERSION);request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains("projects"))db.createObjectStore("projects",{keyPath:"id"});if(!db.objectStoreNames.contains("drafts"))db.createObjectStore("drafts",{keyPath:"id"});};request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});}
async function requestStore(store,mode,action){const db=await openDb();return new Promise((resolve,reject)=>{const tx=db.transaction(store,mode),req=action(tx.objectStore(store));req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);tx.oncomplete=()=>db.close();tx.onerror=()=>reject(tx.error);});}
export const saveDraft=draft=>requestStore("drafts","readwrite",s=>s.put({...draft,id:"current"}));
export const loadDraft=()=>requestStore("drafts","readonly",s=>s.get("current"));
export const saveProject=project=>requestStore("projects","readwrite",s=>s.put(project));
export const listProjects=()=>requestStore("projects","readonly",s=>s.getAll());
export const deleteProject=id=>requestStore("projects","readwrite",s=>s.delete(id));
