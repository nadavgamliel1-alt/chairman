// חדר ההלבשה: קפטן, חברויות, ריבים וקנאה. כמעט הכול נגזר מהשחקנים עצמם, ונשמר רק הקפטן. בלי נגיעה במסך.
const RCH={lead:{n:'מנהיג',d:'כולם מקשיבים לו'},fun:{n:'ליצן',d:'מצחיק גם אחרי הפסד'},pro:{n:'מקצוען',d:'ראשון באימון, אחרון במקלחת'},shy:{n:'שקט',d:'מדבר עם הרגליים'},hot:{n:'חם מזג',d:'מתפוצץ, ומתנצל אחר כך'}};
const chOf=p=>['pro','lead','shy','fun',p.real?'pro':'hot','pro','shy','fun','lead','pro'][hsh(p.n+'#')%10];
/* חברות או ריב בין שניים: תמיד אותה תשובה. שחקן אמיתי לא מופיע בריבים */
function bond(a,b){const k=a.n<b.n?a.n+b.n:b.n+a.n,h=hsh(k+'*');if(h%7===0||a.home&&b.home&&h%3===0||a.nat&&a.nat===b.nat&&h%5===0)return 1;return!a.real&&!b.real&&!a.kin&&!b.kin&&h%19===1?-1:0}
const rmP=c=>c.P.filter(p=>p.loan==null).sort((a,b)=>b.o-a.o).slice(0,20);
const ldOf=(c,p)=>clamp(Math.round(30+(p.age-20)*2.2+({lead:26,pro:12,fun:4,hot:-6,shy:-10}[chOf(p)])+(p.home?8:0)+(p.o-S.T[c.id].r)*1.2),5,99);
function capOf(c){let p=c.cpt!=null&&c.P.find(p=>p.id===c.cpt&&p.loan==null);if(!p){p=[...rmP(c)].sort((a,b)=>ldOf(c,b)-ldOf(c,a))[0];if(p)c.cpt=p.id}return p}
const frOf=(c,p)=>rmP(c).filter(x=>x!==p&&bond(p,x)>0);
function feuds(c){const l=rmP(c),o=[];for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++)if(bond(l[i],l[j])<0&&!(c.pc||[]).includes(l[i].id+'_'+l[j].id)&&!(c.pc||[]).includes(l[j].id+'_'+l[i].id))o.push([l[i],l[j]]);return o}
/* מרוויח הרבה יותר מכולם בלי להיות הכי טוב */
function envy(c){const l=rmP(c);if(l.length<11)return null;const w=l.map(p=>p.w).sort((a,b)=>b-a)[5],best=l[0].o;return l.filter(p=>p.w>w*2&&p.o<best-1).sort((a,b)=>b.w-a.w)[0]||null}
/* מצב החדר, עם הסיבות */
function rmH(c){const l=rmP(c),cp=capOf(c),f=feuds(c),e=envy(c),av=l.reduce((s,p)=>s+p.m,0)/Math.max(1,l.length),fr=l.reduce((s,p)=>s+(frOf(c,p).length?1:0),0),why=[],add=(v,t)=>{if(Math.abs(v)>=1)why.push([Math.round(v),t])};
 add((av-60)*.5,av>=60?'מצב הרוח טוב':'מצב הרוח נמוך');if(cp)add((ldOf(c,cp)-55)*.35,ldOf(c,cp)>=55?`${cp.n} מנהיג את החדר`:`${cp.n} עוד לא קפטן שמקשיבים לו`);add(Math.min(8,(fr-12)*.9),fr>=12?'הרבה חברויות':'מעט חברויות');add(-Math.min(20,f.length*6),f.length===1?'שניים שלא מדברים':`${f.length} זוגות שלא מדברים`);if(e)add(-7,`קנאה בשכר של ${e.n}`);
 const n=c.P.filter(p=>p.paid!=null&&!p.home&&p.ap<3).length;if(n>4)add(-(n-4)*1.5,'הרבה פנים חדשות');return{h:clamp(Math.round(47+why.reduce((s,x)=>s+x[0],0)),3,99),why:why.sort((a,b)=>b[0]-a[0])}}
const rmN=h=>h>=78?'משפחה':h>=60?'חדר טוב':h>=45?'שקט מדי':h>=28?'מתוח':'מפורק';
function rmWeek(c){if(c.P.length<14)return;const H=rmH(c).h;pm(c,(H-58)*.022);if(S.week<4||S.week>35||has(c,'ev')||(c.rw||0)>abs()-7||R()>.09)return;
 const L=[],f=feuds(c),e=envy(c),cp=capOf(c),fq=c.P.filter(p=>!p.real&&p.loan==null),nw=fq.filter(p=>p.paid!=null&&!p.home&&p.ap<8),fun=fq.filter(p=>chOf(p)==='fun');
 if(f.length)L.push(['rmfight',{a:f[0][0].n,b:f[0][1].n}]);if(e&&!e.real)L.push(['rmwage',{a:e.n}]);if(cp&&H<48)L.push(['rmcap',{a:cp.n}]);if(nw.length)L.push(['rmnew',{a:nw[0].n}]);if(fun.length)L.push(['rmjoke',{a:pick(fun).n}]);if(cp&&cp.age>=32&&!cp.real)L.push(['rmheir',{a:cp.n}]);if(H>75)L.push(['rmgood',{}]);
 const g=L.filter(x=>!(c.rl||[]).includes(x[0])),x=g.length?pick(g):null;if(!x)return;c.rw=abs();c.rl=[x[0],...(c.rl||[])].slice(0,3);evPut(c,x[0],null,x[1],4)}
/* מוכרים מישהו שהחדר אוהב */
function rmSell(c,p){if(p.loan!=null||c.P.length<14||!rmP(c).includes(p))return;const f=frOf(c,p),cp=c.cpt===p.id;f.forEach(x=>x.m=clamp(x.m-9,5,100));if(cp)pm(c,-6);if(['lead','fun'].includes(chOf(p)))pm(c,-2);if(cp||f.length>2)news(`${cp?`הקפטן ${p.n} עזב`:`${p.n} עזב`}, וחדר ההלבשה מרגיש את זה${f.length?`. במיוחד ${f.slice(0,2).map(x=>x.n).join(' ו')}`:''}.`,'bad',c.id);if(cp)c.cpt=null}
function capSet(c,id){const p=P(c,id),o=capOf(c);if(!p||p===o)return'';if((c.cps||-99)>abs()-12)return'החלפת קפטן לאחרונה. תן לזה זמן.';c.cps=abs();c.cpt=p.id;p.m=clamp(p.m+14,5,100);if(o){o.m=clamp(o.m-(o.real?10:18),5,100);frOf(c,o).forEach(x=>x.m=clamp(x.m-4,5,100))}rl(c,-4);news(`${p.n} הוא הקפטן החדש של ${TN(c.id)}.`,'',c.id);return`הסרט עבר אל ${p.n}.${o?` ${o.n} קיפל את הישן ולא אמר מילה.`:''}`}
const RTK={calm:['שיחה רגועה','מתאימה כשהמצב מתוח'],push:['נאום שמרעיד קירות','מתאים לחדר חזק. בחדר מתוח זה מתפוצץ'],eat:['ארוחה על חשבונך','תמיד עוזר, וכל פעם פחות']};
const rtCd=c=>Math.max(0,8-(abs()-(c.rt??-99)));
function rmTalk(c,k){if(rtCd(c))return'';const h=rmH(c).h;c.rt=abs();if(k==='calm'){pm(c,h<48?8:2);return h<48?'שעה בלי טלפונים. מישהו הודה שהוא טעה.':'הם הקשיבו בנימוס. לא היה הרבה על מה לדבר.'}if(k==='push'){const ok=R()<h/85;pm(c,ok?9:-8);rl(c,-3);return ok?'הקפטן דפק על הארון, וכולם אחריו.':'שקט. אחר כך דלת. אחר כך עוד דלת.'}const v=sz(c)*.006;S.W-=Math.min(S.W,v);c.rte=(c.rte||0)+1;pm(c,Math.max(2,9-c.rte*1.5));return'שלוש שעות, שתי עוגות, ונאום אחד של הליצן. שווה כל שקל.'}
const rmQ=(c,n)=>c.P.find(p=>p.n===n)||{m:0,w:0,n},rmPc=(c,d)=>{const a=rmQ(c,d.a),b=rmQ(c,d.b);if(a.id!=null&&b.id!=null)c.pc=[a.id+'_'+b.id,...(c.pc||[])].slice(0,12)},pmv=(p,v)=>{p.m=clamp(p.m+v,5,100)};
Object.assign(EV,{
rmfight:{ok:()=>0,own:1,t:(c,p,d)=>`${d.a} ו${d.b} לא מדברים`,d:(c,p,d)=>'זה התחיל בכיסא באוטובוס. היום באימון אחד מהם העביר כדור לכל המגרש חוץ מלשני.',o:[
['לסגור את שניהם בחדר',()=>'או שיתפייסו או שיתפוצץ',(c,p,d)=>{if(R()<.62){rmPc(c,d);pmv(rmQ(c,d.a),10);pmv(rmQ(c,d.b),10);return'אחרי ארבעים דקות יצאו עם בדיחה משותפת. עליך.'}pmv(rmQ(c,d.a),-14);pmv(rmQ(c,d.b),-14);return'שומעים דברים נופלים. תשלח מישהו.'}],
['שהקפטן יטפל בזה',c=>{const x=capOf(c);return x?`${x.n}, מנהיגות ${ldOf(c,x)}`:''},(c,p,d)=>{const x=capOf(c);if(x&&R()<ldOf(c,x)/100){rmPc(c,d);pm(c,2);return`${x.n} הושיב אותם לשולחן אחד. זה נגמר.`}pm(c,-3);return'הוא ניסה. עכשיו יש שלושה שלא מדברים.'}],
['לקנוס את שניהם',c=>'+'+fm(sz(c)*.001)+', משמעת',(c,p,d)=>{pay(c,-.001);rmPc(c,d);pmv(rmQ(c,d.a),-9);pmv(rmQ(c,d.b),-9);rl(c,3);return'הם מאוחדים עכשיו. נגדך.'}]]},
rmwage:{ok:()=>0,own:1,t:(c,p,d)=>`כולם יודעים כמה ${d.a} מרוויח`,d:(c,p,d)=>'מישהו השאיר תלוש שכר על המכונת קפה. עד הצהריים כל החדר עשה חשבון.',o:[
['להוסיף 6% לכל ההרכב',c=>'-'+fm(xiW(c)*.06)+' בשנה',c=>{xi(c).forEach(p=>{if(p&&p.loan==null)p.w*=1.06});pm(c,6);return'הקנאה נרגעה. הקופה פחות.'}],
['"תשחקו כמוהו, תרוויחו כמוהו"',()=>'חלק יתאמנו יותר, חלק ייעלבו',c=>{c.P.forEach(p=>pmv(p,R()<.5?6:-7));return'חצי חדר מחא כפיים. ספרת איזה חצי.'}],
['לבקש ממנו להזמין את כולם',()=>'תלוי בו',(c,p,d)=>{const x=rmQ(c,d.a),ok=['fun','lead','pro'].includes(chOf(x));pm(c,ok?5:-2);return ok?'הוא שכר מסעדה שלמה. עכשיו הוא הכי אהוב בחדר.':'הוא הזמין פיצה. אחת.'}]]},
rmcap:{ok:()=>0,own:1,t:()=>'הקפטן מבקש פגישה',d:(c,p,d)=>`${d.a} סוגר את הדלת. "החדר לא במקום טוב. אני יכול להחזיק אותו עוד קצת, אבל אני צריך משהו ממך."`,o:[
['יום חופש לכולם',()=>'מורל, המאמן פחות',c=>{pm(c,8);rl(c,-5);return'הם נסעו לים. אחד חזר בלי נעליים.'}],
['לשאול מי הבעיה',()=>'יסגור ריב אחד',c=>{const f=feuds(c)[0];if(f){rmPc(c,{a:f[0].n,b:f[1].n});pm(c,3);return`הוא אמר שני שמות: ${f[0].n} ו${f[1].n}. עד הערב זה היה מאחוריכם.`}pm(c,3);return'"אף אחד ספציפי. פשוט תבוא לאימון פעם."'}],
['"תנצחו, וזה יסתדר"',()=>'אולי',c=>{pm(c,R()<.4?5:-6);return'הוא הנהן. קשה לדעת מה זה אומר.'}]]},
rmnew:{ok:()=>0,own:1,t:(c,p,d)=>`${d.a} אוכל לבד`,d:()=>'שבועות אחרי שהגיע, הוא עדיין יושב בקצה השולחן עם אפליקציית תרגום.',o:[
['להצמיד לו את הקפטן',c=>{const x=capOf(c);return x?x.n:''},(c,p,d)=>{const x=capOf(c),ok=x&&R()<ldOf(c,x)/90;pmv(rmQ(c,d.a),ok?18:5);return ok?'תוך יומיים הוא ידע את כל הקללות. סימן טוב.':'הם אכלו יחד. בשתיקה.'}],
['מורה פרטי ודירה ליד המגרש',c=>'-'+eu(c,.004),(c,p,d)=>{pay(c,.004);pmv(rmQ(c,d.a),15);return'הוא כבר מתווכח עם נהגי מוניות.'}],
['לתת לזה זמן',()=>'',(c,p,d)=>{pmv(rmQ(c,d.a),R()<.5?4:-10);return'הזמן עובר. לאט, בקצה השולחן.'}]]},
rmjoke:{ok:()=>0,own:1,t:(c,p,d)=>`${d.a} שוב עשה את זה`,d:()=>'הנעליים של המאמן נמצאו בתקרה. דבוקות. בתמונה הקבוצתית כולם נראים תמימים מדי.',o:[
['לצחוק איתם',()=>'מורל, המאמן פחות',c=>{pm(c,5);rl(c,-6);return'ביקשת עותק ממוסגר.'}],
['שישלם על נעליים חדשות',()=>'הוגן',c=>{pm(c,2);rl(c,3);return'הוא קנה זוג ורוד. המאמן נועל אותן.'}],
['קנס',()=>'סדר, פחות צחוק',(c,p,d)=>{pmv(rmQ(c,d.a),-14);pm(c,-2);rl(c,6);return'השבוע היה שקט. אולי שקט מדי.'}]]},
rmheir:{ok:()=>0,own:1,t:(c,p,d)=>`${d.a} רוצה לדבר על הסרט`,d:()=>'"אני לא אשחק לנצח. בוא נחליט ביחד מי אחריי, לפני שהם יחליטו לבד."',o:[
['לבחור יחד יורש',c=>{const x=rmHeir(c);return x?`${x.n}, מנהיגות ${ldOf(c,x)}`:''},(c,p,d)=>{const x=rmHeir(c);if(!x)return'לא מצאתם אף אחד. הוא נשאר.';c.cpt=x.id;c.cps=abs();pmv(x,14);pm(c,4);return`הוא קשר את הסרט ל${x.n} מול כולם. מישהו שם בכה.`}],
['"אתה הקפטן עד היום האחרון"',()=>'הוא יעריך',(c,p,d)=>{pmv(rmQ(c,d.a),18);return'הוא חייך, והאריך את האימון ברבע שעה.'}]]},
rmgood:{ok:()=>0,own:1,t:()=>'החדר מבקש משהו',d:()=>'האווירה הכי טובה שהייתה פה שנים. הם רוצים שולחן ביליארד, ומבטיחים לא לשחק לפני משחקים.',o:[
['לקנות שניים',c=>'-'+eu(c,.003)+', מורל',c=>{pay(c,.003);pm(c,5);return'עכשיו יש ליגה פנימית, עם טבלה.'}],
['אחרי שתנצחו שלושה ברצף',()=>'יתנו עוד קצת',c=>{pm(c,3);return'הטבלה כבר תלויה על הקיר. הביליארד עוד לא.'}]]}});
const rmHeir=c=>{const o=capOf(c);return rmP(c).filter(p=>p!==o&&p.age<31).sort((a,b)=>ldOf(c,b)-ldOf(c,a))[0]};
