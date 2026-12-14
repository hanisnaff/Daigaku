export type GradeRule={grade:string;range:string;points:number|null;description:string};
export const DEFAULT_GRADE_SCALE:GradeRule[]=[
 {grade:"O",range:"90–100%",points:10,description:"Outstanding"},
 {grade:"A+",range:"80–89%",points:9,description:"Excellent"},
 {grade:"A",range:"70–79%",points:8,description:"Very Good"},
 {grade:"B+",range:"60–69%",points:7,description:"Good"},
 {grade:"B",range:"50–59%",points:6,description:"Above Average"},
 {grade:"C",range:"40–49%",points:5,description:"Average"},
 {grade:"P",range:"30–39%",points:4,description:"Pass"},
 {grade:"P(G)",range:"—",points:null,description:"Pass with Grace"},
 {grade:"Q",range:"—",points:null,description:"Qualifier"},
 {grade:"F",range:"29% & below",points:0,description:"Fail"},
 {grade:"Ab",range:"—",points:0,description:"Absent"},
];
export function normalizeGradeScale(value:unknown):GradeRule[]{
 if(!Array.isArray(value)||!value.length)return DEFAULT_GRADE_SCALE;
 const rows=value.filter((x:any)=>x&&typeof x.grade==="string"&&x.grade.trim()).map((x:any)=>({grade:x.grade.trim(),range:String(x.range??"—"),points:x.points===null||x.points===""?null:Number(x.points),description:String(x.description??"")}));
 return rows.length?rows:DEFAULT_GRADE_SCALE;
}
