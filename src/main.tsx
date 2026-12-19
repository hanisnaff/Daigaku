import React from "react";
import ReactDOM from "react-dom/client";
import {QueryClient,QueryClientProvider,dehydrate,hydrate} from "@tanstack/react-query";
import {BrowserRouter} from "react-router-dom";
import App from "./app/App";
import "./styles.css";

const DB_NAME="daigaku-offline-cache";
const STORE_NAME="query-cache";
function openCacheDb():Promise<IDBDatabase>{
 return new Promise((resolve,reject)=>{
  const request=indexedDB.open(DB_NAME,1);
  request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains(STORE_NAME))request.result.createObjectStore(STORE_NAME);};
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error);
 });
}
async function readOfflineCache():Promise<unknown|null>{
 try{const db=await openCacheDb();return await new Promise((resolve,reject)=>{const tx=db.transaction(STORE_NAME,"readonly");const req=tx.objectStore(STORE_NAME).get("workspace");req.onsuccess=()=>resolve(req.result??null);req.onerror=()=>reject(req.error);});}catch{return null;}
}
async function writeOfflineCache(value:unknown):Promise<void>{
 try{const db=await openCacheDb();await new Promise<void>((resolve,reject)=>{const tx=db.transaction(STORE_NAME,"readwrite");tx.objectStore(STORE_NAME).put(value,"workspace");tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);});}catch{/* Offline cache is best-effort; cloud data remains authoritative. */}
}
async function boot(){
 if(window.location.hostname.endsWith(".")){const canonicalUrl=new URL(window.location.href);canonicalUrl.hostname=canonicalUrl.hostname.slice(0,-1);window.location.replace(canonicalUrl.toString());return;}
 const queryClient=new QueryClient({defaultOptions:{queries:{staleTime:120000,gcTime:600000,retry:0,refetchOnWindowFocus:false,refetchOnReconnect:true},mutations:{retry:0}}});
 const cached=await readOfflineCache();
 if(cached)hydrate(queryClient,cached as ReturnType<typeof dehydrate>);
 queryClient.getQueryCache().subscribe(()=>{void writeOfflineCache(dehydrate(queryClient));});
 if("serviceWorker" in navigator){navigator.serviceWorker.addEventListener("controllerchange",()=>window.location.reload(),{once:true});void navigator.serviceWorker.register("/sw.js",{updateViaCache:"none"}).then(registration=>registration.update()).catch(()=>{});}
 ReactDOM.createRoot(document.getElementById("root")!).render(<React.StrictMode><QueryClientProvider client={queryClient}><BrowserRouter><App/></BrowserRouter></QueryClientProvider></React.StrictMode>);
}
void boot();
