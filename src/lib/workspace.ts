import {format} from "date-fns";
import {supabase} from "./supabase";
export async function getWorkspaceId(userId:string):Promise<string>{
 if(!supabase)throw new Error("Supabase is not configured.");
 const {data,error}=await supabase.from("workspaces").select("id").eq("user_id",userId).order("created_at",{ascending:true}).limit(1).maybeSingle();
 if(error)throw error;
 if(data?.id)return data.id;
 const {data:created,error:createError}=await supabase.from("workspaces").insert({user_id:userId,name:"My workspace"}).select("id").single();
 if(createError)throw createError;
 return created.id;
}
export function requireSupabase(){if(!supabase)throw new Error("Supabase is not configured for this deployment.");return supabase;}
export function formatDbError(error:unknown){return error instanceof Error?error.message:"Something went wrong. Please retry.";}
export function localDateString(date=new Date()){return format(date,"yyyy-MM-dd");}
