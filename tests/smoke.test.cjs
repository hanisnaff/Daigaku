const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {spawnSync} = require("node:child_process");
const root = path.resolve(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8");
const required = [
 "index.html","package.json","vite.config.ts","src/main.tsx","src/app/App.tsx",
 "src/features/marketing/IntroPage.tsx","src/features/auth/AuthPage.tsx",
 "src/features/workspace/Workspace.tsx","src/lib/legacyImport.ts",
 "src/lib/database.types.ts","src/styles.css","supabase/migrations/202612110001_initial_workspace.sql",
 "js/app.js","sw.js","vercel.json"
];
for (const file of required) assert.ok(fs.existsSync(path.join(root,file)), "Missing required file: "+file);
for (const file of ["js/app.js","sw.js"]) {
 const result=spawnSync(process.execPath,["--check",path.join(root,file)],{encoding:"utf8"});
 assert.equal(result.status,0,"Legacy JavaScript syntax check failed for "+file+": "+result.stderr);
}
const html=read("index.html");
assert.ok(html.includes('<div id="root"></div>'),"Modern React root is missing");
assert.ok(html.includes('/src/main.tsx'),"Vite entry point is missing");
const pkg=JSON.parse(read("package.json"));
assert.ok(pkg.dependencies.react && pkg.dependencies["@supabase/supabase-js"],"Modern React and Supabase dependencies must be present");
assert.ok(pkg.scripts.build && pkg.scripts.typecheck && pkg.scripts.test,"Build, typecheck and unit-test scripts must exist");
const intro=read("src/features/marketing/IntroPage.tsx");
assert.ok(intro.includes("Make room for") && intro.includes("what matters"),"Public introduction copy is missing");
assert.ok(!intro.includes("dashboard preview") && !intro.includes("hero-card"),"Public introduction must not show a dashboard mockup");
const workspace=read("src/features/workspace/Workspace.tsx");
for(const route of ['path="academics"','path="planner"','path="study"','path="flashcards"','path="habits"','path="insights"']) assert.ok(workspace.includes(route),"Workspace route missing: "+route);
const importer=read("src/lib/legacyImport.ts");
assert.ok(importer.includes("daigaku.workspace.v1.guest") && importer.includes("daigaku.workspace.v1.user."),"Legacy workspace sources must remain importable");
assert.ok(importer.includes("daigaku.cloudImport.complete.v1.") && importer.includes("localStorage.setItem(marker"),"Legacy import must be resumable and marked only after completion");
assert.ok(!/localStorage\.removeItem\(/.test(importer),"Legacy import must not delete the original local data");
const migrations=fs.readdirSync(path.join(root,"supabase/migrations")).filter(name=>name.endsWith(".sql"));
assert.ok(migrations.length>=5,"Versioned database migrations are missing");
const sql=migrations.map(name=>read("supabase/migrations/"+name)).join("\n");
assert.ok(sql.includes("enable row level security") && sql.includes("auth.uid()"),"Workspace tables must be protected with RLS");
assert.ok(sql.includes("daigaku-private"),"Private file storage bucket is missing");
const worker=read("sw.js");
assert.ok(worker.includes("caches.delete") && worker.includes("self.clients.claim()") && worker.includes("key!==CACHE_NAME"),"Legacy service-worker caches must be retired safely while the current offline worker remains active");
const vercel=JSON.parse(read("vercel.json"));
assert.ok(vercel.headers.some(rule=>rule.source==="/sw.js" && rule.headers.some(h=>h.key==="Cache-Control"&&h.value.includes("no-store"))),"Service worker must not be served from a stale cache");
console.log("Daigaku migration smoke checks passed.");
