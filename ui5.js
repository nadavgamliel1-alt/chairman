// מסכים: שיטת המשחק והמאמן, מה השתנה בעולם, חיפוש מהיר, והסבר קצר בכניסה הראשונה לכל מסך.
{
const{$,A,M,modal,btn,cut,done,esc,more,team,toast,pills,cards,U}=self.UI;
const COLS={up:'good',dn:'bad'};
/* ---------- שיטה ---------- */
function tyH(c,p){const f=c&&c.mgr?fitP(c.mgr.sty,p):0;return f?`<span class="${f>0?'good':'bad'}">${tyN(p)} <span aria-label="${f>0?'מתאים לשיטה':'לא מתאים לשיטה'}">${f>0?'▲':'▼'}</span></span>`:tyN(p)}
const names=(l,n=4)=>l.slice(0,n).map(p=>esc(p.n)).join(', ')+(l.length>n?` ועוד ${l.length-n}`:'');
const sg1=v=>`<bdi dir="ltr">${v>.04?'+':''}${Math.abs(v)<.05?'0':v.toFixed(1)}</bdi>`;
const tryFx=(c,m)=>{const o=c.mgr;c.mgr=m;const v=mgrFx(c);c.mgr=o;return v};
const whoH=w=>`${w.up.length?`<p class="sm"><b class="good">▲ מרוויחים:</b> ${names(w.up)}</p>`:''}${w.dn.length?`<p class="sm"><b class="bad">▼ נפגעים:</b> ${names(w.dn)}</p>`:''}`;
function styS(c){const m=c.mgr;if(!m||!STY[m.sty])return'';const v=styX(c),cd=styCd(c);return`<article class="stb"><h3>השיטה: ${m.sty}</h3><p>${STY[m.sty].d}</p><div class="ln"><span>${styW(v)} לסגל</span><div class="bar"><i class="${v>=.5?'ok':v>-.5?'':'low'}" style="width:${clamp((v+3)/6*100,4,100)}%"></i></div><b>${sg1(v)}</b></div>${whoH(styWho(c,m.sty))}<div class="row">${btn('stya',cd?`לדבר על זה שוב בעוד ${cd===1?'שבוע':cd+' שבועות'}`:'לבקש לשנות שיטה','','b o s',cd?'disabled':'')}</div></article>`}
function styC(c,x){if(!STY[x.sty])return'';const w=styWho(c,x.sty),d=tryFx(c,x)-mgrFx(c);return`<p class="sm"><b>${x.sty}.</b> ${x.sty==='גמיש'?'לא פוגע באף אחד.':`<span class="good">▲ ${w.up.length} מרוויחים</span>, <span class="bad">▼ ${w.dn.length} נפגעים</span>.`} ${c.mgr?'לעומת היום':'לעומת בלי מאמן'}: <b class="${d>=0?'good':'bad'}">${sg1(d)}</b> לכוח הקבוצה.${x.from!=null?` פוטר השנה מ${esc(TN(x.from))}.`:''}</p>`}
function styQ(c,x){if(!STY[x.sty])return'';return`</p><p><b>${x.sty}.</b> ${STY[x.sty].d}</p>${whoH(styWho(c,x.sty))}<p>`}
Object.assign(A,{
stya(){const c=cur(),m=c.mgr;if(!m)return;const p=styP(m);modal(`<h2>לבקש שיטה אחרת</h2><p>${esc(m.n)} משחק ${m.sty}. הסיכוי שיסכים: בערך ${Math.round(p*20)*5}%. סירוב יפגע ביחסים ביניכם, ותוכל לנסות שוב רק בעוד 16 שבועות.</p><div class="opt">${Object.keys(STY).filter(s=>s!==m.sty).map(s=>{const w=styWho(c,s),v=styX(c,s);return`<button data-a="styg" data-x="${s}"><span>${s}</span><small>${styW(v)}, ${sg1(v)}${w.up.length+w.dn.length?`, ▲ ${w.up.length}, ▼ ${w.dn.length}`:''}</small></button>`}).join('')}</div><div class="row" style="margin-top:14px">${btn('close','להשאיר ככה','','b o')}</div>`)},
styg(x){const r=styAsk(cur(),x);A.close();done(r)}});

/* ---------- העולם משתנה ---------- */
function wvT(){const W=wvS(),D=wvDiff(),row=x=>{const t=S.T[x.id],n=Math.round(x.d);return`<tr><td>${team(x.id,22)}<div class="sm mute">${COUNTRY[t.c].n}, ${x.t0===t.t?`ליגה ${t.t}`:`מליגה ${x.t0} לליגה ${t.t}`}</div></td><td style="text-align:end"><b class="${n>0?'good':'bad'}">${n>0?'▲':'▼'} ${Math.abs(n)}</b></td></tr>`},up=D.filter(x=>x.d>=2.5),dn=D.filter(x=>x.d<=-2.5).reverse();
 return`<div class="wrap half"><section><h2>קורה עכשיו</h2>${W.mv.length?W.mv.map(x=>`<article class="wvc ${COLS[x.k]}">${team(x.id,30)}<p><b>${x.k==='up'?'▲ בעלים עשירים חדשים':'▼ בקריסה'}</b>, ${x.k==='up'?WRC[x.n]:WRF[x.n]}. ${x.y<=1?'עונה אחרונה של שינוי':`עוד ${x.y===2?'שתי':x.y} עונות של שינוי`}.</p></article>`).join(''):'<p>העולם רגוע. בכל קיץ מועדון אחד או שניים מתהפכים: אחד מוצא בעלים עשירים, אחר קורס.</p>'}
 ${W.sk.length?`<h2 style="margin-top:28px">מאמנים שהוחלפו</h2><table>${cut('wsk',5,W.sk).map(x=>`<tr><td>${team(x.id,20)}<div class="sm mute">${esc(x.o)} פוטר, ${esc(x.n)} במקומו</div></td><td class="sm mute" style="text-align:end">${yy(x.s)}, שבוע ${x.w}</td></tr>`).join('')}</table>${more('wsk',5,W.sk.length)}<p class="sm mute">מי שפוטר ממועדון ברמה שלך מופיע ברשימת המאמנים הפנויים.</p>`:''}</section>
 <section><h2>מי עלה מאז שהתחלת</h2>${up.length?`<table>${cut('wup',5,up.slice(0,15)).map(row).join('')}</table>${more('wup',5,Math.min(15,up.length))}`:'<p>עוד מוקדם. אחרי עונה או שתיים תראה כאן מי זינק.</p>'}<h2 style="margin-top:28px">מי ירד</h2>${dn.length?`<table>${cut('wdn',5,dn.slice(0,15)).map(row).join('')}</table>${more('wdn',5,Math.min(15,dn.length))}`:'<p>אף מועדון לא נפל בינתיים.</p>'}
 ${W.log.length?`<h2 style="margin-top:28px">מה כבר קרה</h2><table>${cut('wlg',5,W.log).map(x=>`<tr><td>${team(x.id,20)}</td><td class="sm">${x.k==='up'?'נקנתה בידי עשירים':'קרסה'}</td><td class="sm mute" style="text-align:end">${yy(x.s)}</td></tr>`).join('')}</table>${more('wlg',5,W.log.length)}`:''}</section></div>`}
function facesH(c,x){if(!x)return'';const l=faces(c,x.m.h===c.id?x.m.a:x.m.h);return l.length?`<div class="fcs"><b>פנים מוכרות מולך:</b> ${l.map(esc).join('. ')}.</div>`:''}
function coachL(id){const m=coachT(id);return`${esc(m.n)}, ${m.sty}`}

/* ---------- הלשכה: טבלה, תוצאות וחדשות באותו מקום ---------- */
function homeB(t,r,n){const k=U.hb||'t';return pills('hb',[['t','טבלה'],...(r?[['r','תוצאות']]:[]),['n','חדשות']],k==='r'&&!r?'t':k)+(k==='r'&&r?r:k==='n'?n:t)}

/* ---------- הסבר לכל מסך ---------- */
const SCR={
home:['הלשכה','כאן מחכות ההחלטות שלך. כל כרטיס נעלם אחרי שבועות אחדים, גם אם לא ענית. כשסיימת, מתקדמים שבוע.','החלטות דואר טבלה תוצאות חדשות'],
pol:['הנחיות קבועות','החלטות שחוזרות על עצמן נסגרות כאן פעם אחת, והמועדון פועל לפיהן בלי לשאול אותך.','מדיניות אוטומטי כללים'],
squad:['הסגל','כל השחקנים והחוזים. לחיצה על שחקן פותחת הארכה, מכירה והשאלה. ▲ ליד שחקן: מתאים לשיטה של המאמן.','שחקנים חוזה הארכה למכור הרכב שכר קפטן חדר הלבשה חברים'],
mkt:['שוק ההעברות','קונים כאן שחקנים, רק כשהחלון פתוח. אפשר לחפש כל שחקן בעולם, או לבחור מהרשימה של הסקאוטים.','לקנות רכש העברות שחקן חלון מכרז'],
mgr:['המאמן והצוות','המאמן קובע הרכב ושיטה. כשבוחרים מאמן, כדאי לבדוק מי בסגל ירוויח מהשיטה שלו ומי ייפגע.','מאמן שיטה לפטר למנות מנכ"ל צוות סקאוט'],
yth:['האקדמיה','הנערים שלך. בקיץ מחליטים מי עולה לבוגרים. תקציב אקדמיה גדול מביא נערים טובים יותר.','נוער צעירים ילדים'],
wom:['קבוצת הנשים','קבוצה משלה, עם ליגה, מאמנת, תקציב ואקדמיה. מוסיפה קהל, ספונסרים ומעמד.','נשים בנות'],
fin:['הכספים','שלוש לשוניות: מה מותר להוציא, איפה תהיה בסוף העונה, והכסף שלך מול המועדון.','כסף תקציב הלוואה חוב דיבידנד ספונסר מחיר כרטיס מס תחזית שווי למכור בורסה מניות הנפקה'],
stad:['האצטדיון','הרחבה, מתקנים, פרויקטים גדולים והעיר. בנייה לוקחת שבועות ומשולמת מהקופה.','לבנות מתקנים פרויקט עיר ערוץ מגרש'],
fans:['הקהל','מה האוהדים חושבים, מה הם דורשים, ואיך לקבל אותם בחזרה.','אוהדים אהדה הבטחות דרישות'],
hist:['הדרך','העונות שלך במועדון הזה, והישגים שעוד מחכים.','היסטוריה הישגים עונות'],
mus:['המוזיאון','הגביעים, השחקנים הגדולים והרגעים שהמועדון זוכר.','גביעים אגדות תארים'],
lg:['הליגות','הטבלאות, הגביע ואירופה, בכל מדינה.','טבלה גביע אירופה אלופות'],
riv:['הבעלים היריבים','יחסים טובים עם בעלים מוזילים שחקנים. יחסים גרועים סוגרים דלתות.','יריב בעלים דרבי התערבות'],
nat:['הנבחרות','מונדיאל, יורו, ומי מהשחקנים שלך זומן.','נבחרת מונדיאל יורו'],
wor:['דירוג העשירים','איפה אתה עומד מול הבעלים האחרים בעולם.','עשירים דירוג'],
chg:['מה השתנה','מי עלה ומי נפל מאז שהתחלת, מי נמכר לעשירים, מי קורס ואילו מאמנים הוחלפו.','עולם שינויים קריסה מאמנים'],
life:['החיים','הבית, המשפחה והזמן הפנוי. בעלים שמח מתמקח טוב יותר.','משפחה בית בת זוג ילדים רכב דירה'],
ven:['המיזמים','ההשקעות הפרטיות שלך: מה פתוח, כמה שבועות נשארו, ומי הרוויח.','השקעה מיזם רווח הפסד'],
car:['הקריירה','המעמד שלך, והסיפור מהיום הראשון.','מעמד הישגים פרישה'],
emp:['האימפריה','כל המועדונים שלך. כאן קונים עוד מועדון, או מקימים אחד מאפס.','לקנות מועדון להקים קבוצה מועדונים']};
/* מופיע פעם אחת בכל מסך */
function whatH(){const t=U.tab;S.sn=S.sn||{};if(U.snt!==t)U.snt=null;if(!S.sn[t]&&!S.sn.off&&!(S.gd&&(t==='home'||t==='emp'))){S.sn[t]=1;U.snt=t}return U.snt===t&&SCR[t]?`<div class="wht"><div><b>${SCR[t][0]}</b><p>${SCR[t][1]}</p></div><div class="row">${btn('whk','הבנתי','','b s')}${btn('who','בלי הסברים','','b o s')}</div></div>`:''}

/* ---------- חיפוש ---------- */
const FT=c=>Object.keys(SCR).filter(t=>c||['lg','nat','wor','life','ven','car','emp','chg'].includes(t));
const fb=(a,x,t,s,y='')=>`<button data-a="fgo" data-x="${a}" data-y="${x}"${y}><span>${t}</span><small>${s}</small></button>`;
function fndR(){const c=cur(),q=(U.fq||'').trim(),all=FT(c);if(q.length<2)return`${SCR[U.tab]?`<div class="wht in1"><div><b>המסך הזה: ${SCR[U.tab][0]}</b><p>${SCR[U.tab][1]}</p></div></div>`:''}<h3>לאן ללכת?</h3><div class="fgr">${all.map(t=>`<button data-a="fgo" data-x="tab" data-y="${t}">${SCR[t][0]}</button>`).join('')}</div>`;
 const o=[],sc=all.filter(t=>SCR[t][0].includes(q)||SCR[t][2].split(' ').some(w=>w.startsWith(q)||q.length>3&&q.startsWith(w)&&w.length>2)||SCR[t][2].includes(q));
 const own=S.my.flatMap(m=>m.P.filter(p=>p.n.includes(q)).map(p=>[m,p])).slice(0,8),cl=S.T.filter(t=>t.n.includes(q)).sort((a,b)=>b.r-a.r).slice(0,6),wp=S.RP.filter(p=>p.n.includes(q)).sort((a,b)=>b.o-a.o).slice(0,8),co=S.my.filter(m=>m.mgr&&m.mgr.n.includes(q));
 if(sc.length)o.push('<h3>מסכים</h3><div class="opt">'+sc.slice(0,5).map(t=>fb('tab',t,SCR[t][0],SCR[t][1])).join('')+'</div>');
 if(own.length)o.push('<h3>השחקנים שלך</h3><div class="opt">'+own.map(([m,p])=>fb('pl',m.id+'_'+p.id,`${esc(p.n)}, ${p.o}`,`${PNM[p.pos]}, ${tyN(p)}, ${esc(TN(m.id))}`)).join('')+'</div>');
 if(co.length)o.push('<h3>מאמנים</h3><div class="opt">'+co.map(m=>fb('mg',m.id,esc(m.mgr.n),`המאמן של ${esc(TN(m.id))}, ${m.mgr.sty}`)).join('')+'</div>');
 if(cl.length)o.push('<h3>מועדונים</h3><div class="opt">'+cl.map(t=>fb('team',t.id,esc(t.n),`${lname(t)}, ${COUNTRY[t.c].n}, מקום ${posOf(t.id)}`)).join('')+'</div>');
 if(wp.length)o.push('<h3>שחקנים בעולם</h3><div class="opt">'+wp.map(p=>fb('wp',p.id,`${esc(p.n)}, ${p.o}`,`${PNM[p.pos]}, גיל ${p.age}, ${esc(TN(p.tm))}, ${fm(valOf(p))}`)).join('')+'</div>');
 return o.join('')||'<p>לא נמצא כלום. אפשר לחפש שם של שחקן, מועדון או מסך, למשל "הלוואה" או "ספונסר".</p>'}
Object.assign(A,{
hb(x){U.hb=x;U.more={};const s=scrollY;self.UI.rend();scrollTo(0,s)},
whk(){U.snt=null;done()},who(){S.sn.off=1;U.snt=null;done('ההסברים כבויים. הם תמיד מחכים בחיפוש.')},
fnd(){U.fq='';modal(`<h2>חיפוש</h2><div class="fld"><label for="fq">שחקן, מועדון או מסך</label><input type="text" id="fq" autocomplete="off" placeholder="למשל: הלוואה"></div><div id="fqr">${fndR()}</div><div class="row" style="margin-top:14px">${btn('close','סגור','','b o')}</div>`)},
fgo(k,x){A.close();if(k==='tab')return A.tab(x);if(k==='team')return A.team(x);if(k==='pl'||k==='mg'){const[m,p]=x.split('_'),i=S.my.findIndex(c=>c.id===+m);if(i<0)return;S.cur=i;A.tab(k==='pl'?'squad':'mgr');if(k==='pl')A.pl(p);return}
 const p=S.RP.find(p=>p.id===+x),c=cur();if(!p)return;const v=c&&c.mgr?fitP(c.mgr.sty,p):0;modal(`<h2>${esc(p.n)}</h2><p>${PNM[p.pos]}, ${tyN(p)}, גיל ${p.age}, רמה ${p.o}. משחק ב${esc(TN(p.tm))}, שווי ${M(valOf(p))}.</p>${c&&c.mgr?`<p>המאמן שלך: ${opin(c,p)}. ${v>0?'<span class="good">▲ מתאים לשיטה שלו.</span>':v<0?'<span class="bad">▼ לא מתאים לשיטה שלו.</span>':''}</p>`:''}<div class="opt">${c?`<button data-a="fgr" data-x="${p.id}" ${winOpen()?'':'disabled'}><span>להציע עליו</span><small>${winOpen()?'פותח משא ומתן מול המועדון':'חלון ההעברות סגור'}</small></button>`:''}<button data-a="fgo" data-x="team" data-y="${p.tm}"><span>${esc(TN(p.tm))}</span><small>לדף המועדון</small></button></div><div class="row" style="margin-top:14px">${btn('close','סגור','','b o')}</div>`)},
fgr(x){A.close();A.real(x)}});
document.addEventListener('input',e=>{if(e.target.id==='fq'){U.fq=e.target.value;$('#fqr').innerHTML=fndR()}});
}
