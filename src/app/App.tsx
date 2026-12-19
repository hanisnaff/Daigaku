import {useEffect,useRef,useState} from "react";
import {useQueryClient} from "@tanstack/react-query";
import {Navigate,Route,Routes} from "react-router-dom";
import type {Session} from "@supabase/supabase-js";
import {supabase,supabaseConfigured} from "../lib/supabase";
import {AuthPage} from "../features/auth/AuthPage";
import {Workspace} from "../features/workspace/Workspace";
import {IntroPage} from "../features/marketing/IntroPage";
import {LegalPage} from "../features/marketing/LegalPage";
import {ConfirmProvider} from "../components/ConfirmProvider";

export default function App(){
 const queryClient=useQueryClient();
 const currentUserId=useRef<string|null>(localStorage.getItem("daigaku.cacheUser"));
 const [session,setSession]=useState<Session|null>(null);
 const [loading,setLoading]=useState(supabaseConfigured);
 const [theme,setTheme]=useState<"light"|"dark">(()=>localStorage.getItem("daigaku.theme")==="dark"?"dark":"light");

 useEffect(()=>{
  const root=document.documentElement;
  root.dataset.theme=theme;
  root.style.colorScheme=theme;
  const themeColor=document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if(themeColor)themeColor.content=theme==="dark"?"#151719":"#f5f6f7";
  localStorage.setItem("daigaku.theme",theme);
 },[theme]);



 useEffect(()=>{
  if(!supabase)return;
  let alive=true;
  supabase.auth.getSession().then(async ({data})=>{
   const consent=sessionStorage.getItem("daigaku.googleTermsAccepted");
   if(supabase&&data.session&&consent){try{const parsed=JSON.parse(consent);await supabase.auth.updateUser({data:{daigaku_terms_accepted_at:parsed.at,daigaku_terms_version:parsed.version}});sessionStorage.removeItem("daigaku.googleTermsAccepted");}catch{}}
   if(alive){
    const nextUserId=data.session?.user.id??null;
    if(currentUserId.current!==nextUserId)queryClient.clear();
    currentUserId.current=nextUserId;
    if(nextUserId)localStorage.setItem("daigaku.cacheUser",nextUserId);else localStorage.removeItem("daigaku.cacheUser");
    setSession(data.session);setLoading(false);
   }
  }).catch(error=>{console.error("Daigaku session restore failed",error);if(alive){setSession(null);setLoading(false);}});
  const {data}=supabase.auth.onAuthStateChange((_event,next)=>{
   const nextUserId=next?.user.id??null;
   if(currentUserId.current!==nextUserId){
    // Never let cached records from one signed-in account render for another.
    queryClient.clear();
    currentUserId.current=nextUserId;
    if(nextUserId)localStorage.setItem("daigaku.cacheUser",nextUserId);else localStorage.removeItem("daigaku.cacheUser");
   }
   setSession(next);setLoading(false);
  });
  return()=>{alive=false;data.subscription.unsubscribe();};
 },[]);

 if(loading)return <div className="boot-screen"><span className="brand-mark"><svg className="daigaku-symbol" viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" fillRule="evenodd" d="M10 7h12c12 0 19 7 19 17S34 41 22 41H10V7zm8 7v20h4c7 0 11-3.5 11-10s-4-10-11-10h-4z"/></svg></span><p>Preparing your workspace…</p></div>;

 return <ConfirmProvider><Routes>
  <Route path="/" element={session?<Navigate to="/workspace" replace/>:<IntroPage/>}/>
  <Route path="/auth" element={session?<Navigate to="/workspace" replace/>:<AuthPage/>}/>
  <Route path="/terms" element={<LegalPage type="terms"/>}/>
  <Route path="/privacy" element={<LegalPage type="privacy"/>}/>
  <Route path="/workspace/*" element={session?<Workspace key={session.user.id} session={session} theme={theme} onThemeChange={setTheme}/>:<Navigate to="/auth" replace/>}/>
  <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes></ConfirmProvider>;
}
