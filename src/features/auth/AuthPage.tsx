import {useState} from "react";
import {ArrowLeft,ArrowRight,Eye,EyeOff,LockKeyhole,Mail} from "lucide-react";
import {Link,useNavigate} from "react-router-dom";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {z} from "zod";
import {supabase,getSupabaseSetupMessage} from "../../lib/supabase";
const authSchema=z.object({email:z.email("Enter a valid email address."),password:z.string().min(8,"Password must be at least 8 characters.")});
type AuthValues=z.infer<typeof authSchema>;
function workspaceRedirectUrl(){const url=new URL("/workspace",window.location.origin);if(url.hostname.endsWith("."))url.hostname=url.hostname.slice(0,-1);return url.toString();}
export function AuthPage(){
 const [mode,setMode]=useState<"signin"|"signup">("signin");
 const [showPassword,setShowPassword]=useState(false);
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState("");
 const navigate=useNavigate();
 const {register,handleSubmit,formState:{errors}}=useForm<AuthValues>({resolver:zodResolver(authSchema),defaultValues:{email:"",password:""}});
 async function submit(values:AuthValues){
  setMessage("");if(!supabase){setMessage(getSupabaseSetupMessage());return;}setBusy(true);
  try{const result=mode==="signin"?await supabase.auth.signInWithPassword({email:values.email.trim(),password:values.password}):await supabase.auth.signUp({email:values.email.trim(),password:values.password,options:{emailRedirectTo:workspaceRedirectUrl()}});
   if(result.error)throw result.error;
   if(mode==="signup"&&!result.data.session)setMessage("Check your email to confirm your account, then sign in.");else navigate("/workspace");
  }catch(error){setMessage(error instanceof Error?error.message:"Something went wrong. Please try again.");}finally{setBusy(false);}
 }
 async function googleSignIn(){if(!supabase){setMessage(getSupabaseSetupMessage());return;}setBusy(true);setMessage("");try{const {error}=await supabase.auth.signInWithOAuth({provider:"google",options:{redirectTo:workspaceRedirectUrl()}});if(error)throw error;}catch(error){setMessage(error instanceof Error?error.message:"Google sign-in could not be started. Check your connection and try again.");}finally{setBusy(false);}}
 return <main className="auth-shell"><Link className="back-link" to="/"><ArrowLeft size={16}/> Back to Daigaku</Link><section className="auth-panel"><div className="auth-brand"><span className="brand-mark"><svg className="daigaku-symbol" viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" fillRule="evenodd" d="M10 7h12c12 0 19 7 19 17S34 41 22 41H10V7zm8 7v20h4c7 0 11-3.5 11-10s-4-10-11-10h-4z"/></svg></span><span>Daigaku</span></div><div className="auth-heading"><div className="section-kicker">YOUR SPACE, YOUR PACE</div><h1>{mode==="signin"?"Welcome back.":"Start with a clean slate."}</h1><p>{mode==="signin"?"Sign in to pick up where you left off.":"Create an account for your personal workspace."}</p></div><button className="button button-google" onClick={googleSignIn} disabled={busy}><span className="google-g">G</span> Continue with Google</button><div className="auth-divider"><span/>or continue with email<span/></div><form onSubmit={handleSubmit(submit)} className="auth-form" noValidate><label>Email address<div className="input-wrap"><Mail size={17}/><input type="email" autoComplete="email" {...register("email")} placeholder="you@example.com"/></div>{errors.email&&<small className="field-error">{errors.email.message}</small>}</label><label>Password<div className="input-wrap"><LockKeyhole size={17}/><input type={showPassword?"text":"password"} autoComplete={mode==="signin"?"current-password":"new-password"} {...register("password")} placeholder="At least 8 characters"/><button className="icon-button" type="button" aria-label={showPassword?"Hide password":"Show password"} onClick={()=>setShowPassword(v=>!v)}>{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></div>{errors.password&&<small className="field-error">{errors.password.message}</small>}</label><button className="button button-primary auth-submit" disabled={busy}>{busy?"Please wait…":mode==="signin"?"Sign in":"Create account"} <ArrowRight size={17}/></button></form>{message&&<p className="form-message" role="status">{message}</p>}<p className="auth-switch">{mode==="signin"?"New to Daigaku?":"Already have an account?"} <button onClick={()=>{setMode(mode==="signin"?"signup":"signin");setMessage("");}}>{mode==="signin"?"Create an account":"Sign in"}</button></p><p className="auth-privacy">Your workspace is personal. Your data stays yours.</p></section><div className="auth-side-note">A little structure<br/>makes room for more.</div></main>;
}
