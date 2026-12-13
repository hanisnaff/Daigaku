import {useQuery} from "@tanstack/react-query";
import {ChartNoAxesCombined,GraduationCap,Clock3,ListChecks} from "lucide-react";
import {Bar,BarChart,CartesianGrid,ResponsiveContainer,Tooltip,XAxis,YAxis} from "recharts";
import type {Session} from "@supabase/supabase-js";
import {getWorkspaceId,requireSupabase,formatDbError} from "../../lib/workspace";
type Subject={name:string;credits:number;marks_obtained:number|null;marks_total:number|null;attendance_attended:number;attendance_total:number};
type Task={status:string};
type StudySession={duration_minutes:number;started_at:string};
export function InsightsPage({session}:{session:Session}){
 const userId=session.user.id;
 const workspace=useQuery({queryKey:["workspace-id",userId],queryFn:()=>getWorkspaceId(userId)});
 const query=useQuery({queryKey:["insights",userId],enabled:!!workspace.data,queryFn:async()=>{
  const db=requireSupabase();
  const [subjects,tasks,sessions]=await Promise.all([
   db.from("subjects").select("name,credits,marks_obtained,marks_total,attendance_attended,attendance_total").eq("user_id",userId).eq("workspace_id",workspace.data!),
   db.from("planner_tasks").select("status").eq("user_id",userId).eq("workspace_id",workspace.data!),
   db.from("study_sessions").select("duration_minutes,started_at").eq("user_id",userId).eq("workspace_id",workspace.data!).gte("started_at",new Date(Date.now()-7*86400000).toISOString()),
  ]);
  for(const result of [subjects,tasks,sessions])if(result.error)throw result.error;
  return {subjects:(subjects.data??[]) as Subject[],tasks:(tasks.data??[]) as Task[],sessions:(sessions.data??[]) as StudySession[]};
 }});
 if(workspace.isLoading||query.isLoading)return <p className="muted">Calculating your insights…</p>;
 if(workspace.error||query.error)return <p className="form-message">{formatDbError(workspace.error||query.error)}</p>;
 const d=query.data!;
 const attended=d.subjects.reduce((n,s)=>n+Number(s.attendance_attended??0),0);
 const total=d.subjects.reduce((n,s)=>n+Number(s.attendance_total??0),0);
 const marked=d.subjects.filter(s=>s.marks_obtained!==null&&s.marks_total);
 const earned=marked.reduce((n,s)=>n+Number(s.marks_obtained),0);
 const possible=marked.reduce((n,s)=>n+Number(s.marks_total),0);
 const complete=d.tasks.filter(t=>t.status==="done").length;
 const minutes=d.sessions.reduce((n,s)=>n+Number(s.duration_minutes),0);
 const markedSubjects=d.subjects.filter(s=>s.marks_obtained!==null&&s.marks_total&&Number(s.credits)>0);const gpaCredits=markedSubjects.reduce((n,s)=>n+Number(s.credits),0);const gpa=gpaCredits?markedSubjects.reduce((n,s)=>n+(Number(s.marks_obtained)/Number(s.marks_total))*10*Number(s.credits),0)/gpaCredits:null;
 const stats=[
  {icon:GraduationCap,label:"Subjects",value:String(d.subjects.length),detail:"Across your semesters"},
  {icon:ChartNoAxesCombined,label:"Attendance",value:total?Math.round(attended/total*100)+"%":"—",detail:total?attended+" of "+total+" classes attended":"No attendance recorded"},
  {icon:ListChecks,label:"Tasks completed",value:d.tasks.length?Math.round(complete/d.tasks.length*100)+"%":"—",detail:complete+" of "+d.tasks.length+" tasks"},
  {icon:Clock3,label:"Study time · 7 days",value:Math.floor(minutes/60)+"h "+minutes%60+"m",detail:"Across "+d.sessions.length+" logged sessions"},
  {icon:GraduationCap,label:"Estimated GPA",value:gpa===null?"—":gpa.toFixed(2),detail:gpa===null?"Add marks and credits":"Weighted estimate on a 10-point scale"},
 ];
 const attendanceData=d.subjects.map(s=>({subject:s.name,percent:s.attendance_total?Math.round(s.attendance_attended/s.attendance_total*100):0}));
 const studyData=Array.from({length:7},(_,i)=>{const date=new Date();date.setHours(0,0,0,0);date.setDate(date.getDate()-(6-i));const label=date.toLocaleDateString(undefined,{weekday:"short"});const totalMinutes=d.sessions.filter(s=>new Date(s.started_at).toDateString()===date.toDateString()).reduce((n,s)=>n+s.duration_minutes,0);return {day:label,minutes:totalMinutes};});
 return <section className="feature-page">
  <div className="page-heading"><div><div className="section-kicker">YOUR PROGRESS, MADE VISIBLE</div><h1>Insights</h1><p>Numbers based on the records you have entered. No invented sample data.</p></div></div>
  <div className="insight-grid">{stats.map(({icon:Icon,label,value,detail})=><article className="insight-card" key={label}><span className="insight-icon"><Icon size={18}/></span><small>{label}</small><strong>{value}</strong><p>{detail}</p></article>)}</div>
  <div className="feature-columns">
   <article className="data-panel chart-panel"><div className="panel-heading"><ChartNoAxesCombined/><h2>Attendance by subject</h2></div>{attendanceData.length?<ResponsiveContainer width="100%" height={230}><BarChart data={attendanceData} margin={{top:5,right:8,bottom:5,left:0}}><CartesianGrid stroke="var(--line)" vertical={false}/><XAxis dataKey="subject" tick={{fill:"var(--muted)",fontSize:10}} axisLine={{stroke:"var(--line)"}} tickLine={false}/><YAxis domain={[0,100]} unit="%" tick={{fill:"var(--muted)",fontSize:10}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{background:"var(--surface)",border:"1px solid var(--line)",borderRadius:8,color:"var(--text)",fontSize:11}}/><Bar dataKey="percent" name="Attendance" fill="var(--strong)" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer>:<p className="muted">Add subjects and attendance to see this chart.</p>}</article>
   <article className="data-panel chart-panel"><div className="panel-heading"><Clock3/><h2>Study time · last 7 days</h2></div><ResponsiveContainer width="100%" height={230}><BarChart data={studyData} margin={{top:5,right:8,bottom:5,left:0}}><CartesianGrid stroke="var(--line)" vertical={false}/><XAxis dataKey="day" tick={{fill:"var(--muted)",fontSize:10}} axisLine={{stroke:"var(--line)"}} tickLine={false}/><YAxis tick={{fill:"var(--muted)",fontSize:10}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{background:"var(--surface)",border:"1px solid var(--line)",borderRadius:8,color:"var(--text)",fontSize:11}}/><Bar dataKey="minutes" name="Minutes" fill="var(--strong)" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer></article>
  </div>
  <article className="data-panel marks-panel"><div className="panel-heading"><ChartNoAxesCombined/><h2>Recorded marks</h2></div><div className="marks-summary"><strong>{possible?Math.round(earned/possible*100)+"%":"—"}</strong><span>{possible?earned+" of "+possible+" marks recorded":"Add marks to your subjects to see an aggregate."}</span></div><div className="progress-track"><span style={{width:(possible?Math.min(100,earned/possible*100):0)+"%"}}/></div><p className="muted">Estimated GPA uses a straight percentage-to-10-point conversion weighted by credits. Your university may use grade bands or another formula, so verify its grading rules before relying on this estimate.</p></article>
 </section>;
}
