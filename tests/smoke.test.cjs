const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
const requiredFiles = [
  'index.html',
  'css/base.css',
  'js/app.js',
  'manifest.webmanifest',
  'sw.js',
  'assets/favicon.svg',
  'assets/icon-192.svg',
  'assets/icon-512.svg',
];
for (const file of requiredFiles) {
  assert.ok(fs.existsSync(path.join(root, file)), `Missing required app file: ${file}`);
}

for (const file of ['js/app.js', 'sw.js']) {
  const result = spawnSync(process.execPath, ['--check', path.join(root, file)], { encoding: 'utf8' });
  assert.equal(result.status, 0, `Syntax check failed for ${file}: ${result.stderr}`);
}

const manifest = JSON.parse(read('manifest.webmanifest'));
assert.equal(manifest.display, 'standalone');
assert.ok(manifest.start_url);
assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);
for (const icon of manifest.icons) {
  assert.ok(fs.existsSync(path.join(root, icon.src)), `Manifest icon does not exist: ${icon.src}`);
}

const html = read('index.html');
const css = read('css/base.css');
const app = read('js/app.js');
assert.ok(!app.includes('async async function'), 'Google OAuth handler must not contain a duplicate async declaration');
assert.ok(app.includes('async function signInWithGoogle()'), 'Google OAuth handler must be async when it awaits the provider call');
assert.ok(app.includes('profile:Object.assign({},defaultData.profile'), 'Saved workspace profiles must merge with defaults to prevent missing-field render crashes');
const worker = read('sw.js');
assert.ok(html.includes('id="publicExperience"') && html.includes('id="appShell" hidden'), 'Public intro must appear before the authenticated workspace');
assert.ok(app.includes('function bootExperience()') && app.includes('function showIntro()') && app.includes('function showPublicAuth(mode)'), 'Splash, introduction and public authentication stages must exist');
assert.ok(app.includes('function enterWorkspace()') && app.includes("experienceMode='workspace'"), 'Workspace must only be revealed after authentication');
assert.ok(app.includes('setTimeout(openTutorial,450)'), 'New authenticated users must be offered the visual feature walkthrough');
assert.ok(css.includes('.splash-screen') && css.includes('.intro-capabilities') && css.includes('.public-auth-layout'), 'Public intro must have animated splash, text-led capabilities and a separate auth layout');
assert.ok(!html.includes('dashboard preview') && !html.includes('hero-art'), 'Public introduction must not show a dashboard mockup');
assert.ok(css.includes('.sidebar{background:#1d1d1c') && css.includes('.mobile-bottom-nav{background:rgba(29,29,28,.97)'), 'Workspace navigation must stand out from the canvas');
const renderStart = app.indexOf('function render(){');
const renderEnd = app.indexOf('function bindResourceSearch', renderStart);
const renderSource = app.slice(renderStart, renderEnd);
assert.ok(renderSource.includes(";$$('[data-route]').forEach"), 'Initial route rendering must iterate all navigation links using the all-elements selector');
assert.ok(!renderSource.includes(";$('[data-route]').forEach"), 'The renderer must not call forEach on a single-element query result');
for (const id of ['pageContent', 'modalBackdrop', 'workspaceImportInput', 'toastRegion']) {
  assert.ok(html.includes(`id="${id}"`), `HTML is missing required mount/control: ${id}`);
}
for (const feature of ['overview', 'academics', 'semesters', 'planner', 'study', 'insights', 'personal', 'trackers', 'settings']) {
  assert.ok(app.includes(`${feature}:`), `App route missing: ${feature}`);
}
for (const action of ['trackerForm', 'trackerRecordForm', 'semesterForm', 'export-data', 'export-csv', 'import-confirm']) {
  assert.ok(app.includes(action), `Expected workspace capability missing: ${action}`);
}
assert.ok(worker.includes('APP_SHELL'), 'Service worker must declare an app shell cache');
assert.ok(worker.includes('skipWaiting'), 'Service worker should support safe activation');
assert.ok(worker.includes("daigaku-shell-v8"), 'Service worker cache version must change when app-shell assets change');
assert.ok(app.includes('function localISODate(date)'), 'Planner dates must use local calendar dates, not UTC conversion');
assert.ok(app.includes('let calendarMonth=new Date(today.getFullYear(),today.getMonth(),1)'), 'Planner should open on the current month');
assert.ok(app.includes('let selectedCalendarDate=localISODate(new Date())'), 'Planner should select today on startup');
assert.ok(app.includes('includePersonalInsights:false'), 'Personal insights must default to opt-out');
assert.ok(app.includes("state.preferences.includePersonalInsights?'true':'false'"), 'Personal insights switch must reflect its saved preference');
assert.ok(app.includes("state.preferences.includePersonalInsights=!state.preferences.includePersonalInsights;save();render()"), 'Personal insights preference must persist and re-render');
assert.ok(app.includes("state.preferences.includePersonalInsights?'<article class="), 'Personal habits summary must only render when explicitly enabled');

// Regression checks for navigation and semester state consistency.
assert.ok(html.includes('href="#semesters"') && app.includes("semesters:'Semesters'"), 'Semesters must be reachable from navigation');
assert.ok(!app.includes("if(location.hash==='#semesters')location.hash='#academics'"), 'The Semesters route must not be redirected to Academics');
assert.ok(app.includes("else state.profile.term=(state.semesters.find(term=>term.active)||state.semesters[0]).name"), 'Editing a semester must keep the displayed active term in sync');
assert.ok(app.includes("case 'set-active-semester'"), 'Users must be able to switch the active semester');
assert.ok(!app.includes('.nameaddActivity('), 'Saving a semester must not accidentally call activity logging on the term name');
assert.ok(app.includes("addActivity((existing?'Updated ':'Added ')+item.name)"), 'Creating or editing a semester must record activity');
assert.ok(html.includes('role="dialog" aria-modal="true"'), 'Dialogs must expose accessible dialog semantics');
assert.ok(app.includes("e.key==='Tab'&&!$('#modalBackdrop').hidden"), 'Keyboard focus must remain inside an open dialog');
assert.ok(html.includes('aria-controls="sidebar" aria-expanded="false"'), 'Mobile menu must expose its controlled navigation state');
assert.ok(html.includes('id="accountButton" data-action="accountButton"'), 'Header account shortcut must invoke the account action');
assert.ok(html.includes('class="mobile-bottom-nav"'), 'Mobile quick navigation must be present in the app shell');
assert.ok(css.includes('--accent:#242424') || css.includes('--accent: #242424'), 'Primary accent should remain neutral monochrome');
assert.ok(app.includes("menu.setAttribute('aria-expanded','false')"), 'Closing the mobile navigation must reset its expanded state');
assert.ok(app.includes("if(wasOpen&&window.matchMedia('(max-width: 900px)').matches)menu.focus()"), 'Closing mobile navigation must return focus to the menu button');
assert.ok(app.includes("$('#sidebar').addEventListener('click'") && app.includes("closeSidebar()"), 'Selecting a sidebar route must close the mobile navigation');
assert.ok(app.includes("'habits','trackers','events'"), 'Workspace import must safely restore custom trackers');
assert.ok(app.includes("if(!activeFound)state.semesters[0].active=true"), 'Imported semesters must retain a valid active term');
console.log('Daigaku smoke checks passed.');

assert.ok(html.includes('mobile-bottom-nav'), 'Mobile users must have persistent quick navigation');
assert.ok(html.includes('@supabase/supabase-js@2.117.3'), 'Auth client must be pinned to a known version');
assert.ok(app.includes('function openAuthModal(mode)'), 'Sign-in and sign-up UI must be implemented');
assert.ok(app.includes('signInWithPassword'), 'Login must use the authentication provider');
assert.ok(app.includes('auth.signUp'), 'Registration must use the authentication provider');
assert.ok(app.includes("signOut({scope:'local'})"), 'Sign-out must only end the current device session');
assert.ok(app.includes('function openTutorial()'), 'First-time guided tour must be available');
assert.ok(app.includes('tutorialComplete:false'), 'First-time tutorial completion must be persisted');
assert.ok(css.includes('Daigaku monochrome visual system'), 'Theme must use the monochrome design system');
assert.ok(html.includes('Sign in / sign up'), 'Account entry point must be visible');
assert.ok(app.includes("subjects:[],tasks:[],resources:[],habits:[],trackers:[],events:[]"), 'A new workspace must start with no seeded student records');
assert.ok(app.includes("profile:{name:'',institution:'',program:'',term:''}"), 'A new workspace must not contain a preset student profile');
assert.ok(app.includes("function openWorkspaceSetup()"), 'Users must be able to create their own workspace');
assert.ok(app.includes('id="workspaceSetupForm"'), 'Workspace setup must save user-provided profile and semester details');
assert.ok(app.includes("const guidedSteps=["), 'Feature walkthrough must be a guided visual sequence');
assert.ok(app.includes("guided-tour-focus") && css.includes(".guided-tour-card"), 'Guided walkthrough must visually spotlight app features');
assert.ok(!app.includes("tutorialMarkup") && !app.includes("tutorialSteps"), 'The old text-only tutorial must be removed');
assert.ok(!app.includes("demo-banner") && !app.includes("reset-demo") && app.includes("case 'clear-workspace'"), 'Demo content must be removed while data clearing returns to an empty workspace');
assert.ok(html.includes('id="taskNavCount">0'), 'Navigation must not display a fabricated task count');
assert.ok(worker.includes("daigaku-shell-v8"), 'Service worker cache must refresh for the new onboarding experience');
console.log('Monochrome, account, empty-workspace and guided-tour checks passed.');
