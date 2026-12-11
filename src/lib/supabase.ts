import {createClient,type SupabaseClient} from "@supabase/supabase-js";
import type {Database} from "./database.types";
const url=import.meta.env.VITE_SUPABASE_URL as string|undefined;
const key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string|undefined;
export const supabaseConfigured=Boolean(url&&key);
export const supabase:SupabaseClient<Database>|null=supabaseConfigured?createClient<Database>(url!,key!,{auth:{autoRefreshToken:true,persistSession:true,detectSessionInUrl:true}}):null;
export function getSupabaseSetupMessage(){return "Supabase is not configured for this deployment yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to the deployment environment, then redeploy.";}
