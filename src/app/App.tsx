import {useEffect,useState} from "react";
import {Navigate,Route,Routes} from "react-router-dom";
import type {Session} from "@supabase/supabase-js";
import {supabase,supabaseConfigured} from "../lib/supabase";
import {AuthPage} from "../features/auth/AuthPage";
import {Workspace} from "../features/workspace/Workspace";
import {IntroPage} from "../features/marketing/IntroPage";

const SPLASH_SEEN_KEY = "daigaku.splash.seen";
const SPLASH_DURATION_MS = 1150;

export default function App(){
 const [session,setSession]=useState<Session|null>(null);
 const [loading,setLoading]=useState(supabaseConfigured);
 const [showSplash,setShowSplash]=useState(()=>!sessionStorage.getItem(SPLASH_SEEN_KEY));
 const [theme,setTheme]=useState<"light"|"dark">(()=>localStorage.getItem("daigaku.theme")==="dark"?"dark":"light");

 useEffect(()=>{
  if(!showSplash)return;
  // Mark the splash as seen as soon as it starts. If the app remounts during
  // startup, it won't replay the intro animation a second time.
  sessionStorage.setItem(SPLASH_SEEN_KEY,"1");
  const timer=window.setTimeout(()=>setShowSplash(false),SPLASH_DURATION_MS);
  return()=>window.clearTimeout(timer);
 },[showSplash]);

 useEffect(()=>{
  const root=document.documentElement;
  root.dataset.theme=theme;
  root.style.colorScheme=theme;
  const themeColor=document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if(themeColor)themeColor.content=theme==="dark"?"#151719":"#f5f6f7";
  localStorage.setItem("daigaku.theme",theme);
 },[theme]);

 useEffect(()=>{
  if("serviceWorker" in navigator){
   navigator.serviceWorker.getRegistrations()
    .then(registrations=>Promise.all(registrations.map(registration=>registration.unregister())))
    .catch(()=>{});
  }
  if("caches" in window){
   caches.keys()
    .then(keys=>Promise.all(keys.filter(key=>key.startsWith("daigaku-shell-")).map(key=>caches.delete(key))))
    .catch(()=>{});
  }
 },[]);

 useEffect(()=>{
  if(!supabase)return;
  let alive=true;
  supabase.auth.getSession().then(({data})=>{
   if(alive){setSession(data.session);setLoading(false);}
  });
  const {data}=supabase.auth.onAuthStateChange((_event,next)=>{
   setSession(next);setLoading(false);
  });
  return()=>{alive=false;data.subscription.unsubscribe();};
 },[]);

 if(showSplash)return <div className="splash-screen"><span className="splash-mark">D.</span><span className="splash-word">Daigaku</span></div>;
 if(loading)return <div className="boot-screen"><span className="brand-mark">D.</span><p>Preparing your workspace…</p></div>;

 return <Routes>
  <Route path="/" element={session?<Navigate to="/workspace" replace/>:<IntroPage/>}/>
  <Route path="/auth" element={session?<Navigate to="/workspace" replace/>:<AuthPage/>}/>
  <Route path="/workspace/*" element={session?<Workspace session={session} theme={theme} onThemeChange={setTheme}/>:<Navigate to="/auth" replace/>}/>
  <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes>;
}
