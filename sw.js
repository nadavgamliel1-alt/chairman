/* הבעלים: כל הקבצים נשמרים יחד לפי גרסה, כך שהמשחק עובד בלי אינטרנט ואף פעם לא מערבב גרסאות */
const V='owner-6542f81b92',F='owner-fonts',CORE=["app.js", "boss.js", "bourse.js", "coach.js", "data.js", "deadline.js", "deals.js", "engine.js", "eras.js", "events.js", "extra.js", "foe.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "index.html", "life.js", "manifest.webmanifest", "market.js", "mega.js", "memory.js", "names.js", "nations.js", "night.js", "people.js", "players.js", "policy.js", "power.js", "rich.js", "rivals.js", "room.js", "scen.js", "season.js", "stage.js", "story.js", "style.css", "tactic.js", "things.js", "three.min.js", "ui.js", "ui2.js", "ui3.js", "ui4.js", "ui5.js", "ui6.js", "women.js", "world.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
/* רק המטמונים של המשחק הזה: באותה כתובת יושבים גם משחקים אחרים */
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('owner-')&&n!==V&&n!==F).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(r.mode==='navigate')return e.respondWith(caches.open(V).then(c=>c.match('index.html')).then(h=>h||fetch(r)));
 if(u.origin===location.origin)return e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true})).then(h=>h||fetch(r)));
 if(/^fonts\./.test(u.hostname))e.respondWith(caches.open(F).then(async c=>{const h=await c.match(r);if(h)return h;const x=await fetch(r);if(x.ok||x.type==='opaque')c.put(r,x.clone());return x}))});
