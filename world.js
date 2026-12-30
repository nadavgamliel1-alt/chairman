// עולם שמשתנה: מועדונים קמים ונופלים, מאמנים מתחלפים, ודור חדש של שחקנים. בלי נגיעה במסך.
/* S.wv: mv מה קורה עכשיו {id,k,s,y,g,n}, log מה כבר קרה, sk החלפות מאמנים, cf מאמנים פנויים, tc מאמן לכל מועדון שהחליף */
function wvS(){return S.wv=S.wv||{mv:[],log:[],sk:[],cf:[],tc:{}}}
const wvOf=id=>wvS().mv.find(x=>x.id===id);
let wB=null;
/* הרמה והליגה של כל מועדון ביום הראשון של המשחק, לפי אותו סדר */
function base0(){if(wB)return wB;wB=[];for(const c in CLUBS)CLUBS[c].forEach((s,i)=>s.split('|').forEach(x=>wB.push([+x.split(':')[1],i+1])));return wB}
const WRC=['משפחת מלונות מהמפרץ','יזמית שבבים','קרן מסינגפור','יורש של אימפריית שוקולד','זמר שמילא אצטדיונים','מלכת המשלוחים','איש ספנות יווני','קבוצת אוהדים עם מטבע דיגיטלי שדווקא עלה'];
const WRF=['הבעלים נעלם עם החוב','הבנק עיקל את האוטובוס','הספונסר הראשי קרס','שלוש שנים בלי דוח כספי','הבעלים התגרש, וחצי מהסגל נמכר','האצטדיון החדש עלה פי ארבעה'];

/* ---------- סוף עונה ---------- */
function worldYear(){const W=wvS(),cap=capRs(),busy=id=>club(id)||W.mv.some(x=>x.id===id)||W.log.slice(0,14).some(x=>x.id===id)||S.foe&&S.foe.o===id;W.nw=[];
 for(const x of W.mv){const t=S.T[x.id];if(!club(x.id)){const d=(x.g-t.b)/Math.max(1,x.y);t.b=clamp(t.b+d,30,93);t.r=clamp(t.r+d*.75,30,93)}x.y--}
 W.log=[...W.mv.filter(x=>x.y<=0||club(x.id)).map(({id,k,s})=>({id,k,s})),...W.log].slice(0,24);W.mv=W.mv.filter(x=>x.y>0&&!club(x.id));
 const put=(t,k,g,y,n)=>{const x={id:t.id,k,s:S.season+1,y,g,n};W.mv.unshift(x);W.nw.push(x)};
 for(let i=R()<.45?2:1;i--;){const l=S.T.filter(t=>t.t<=2&&!busy(t.id)&&t.b<cap[t.c]-7&&t.b>cap[t.c]-24);if(!l.length)break;const t=pickW(l,t=>t.t===1?2:1);put(t,'up',cap[t.c]-(t.t===1?rf(1,5):rf(6,11)),3,ri(0,WRC.length-1));news(`${t.n} (${COUNTRY[t.c].n}) נמכרה: ${WRC[W.nw.at(-1).n]}. הכסף כבר בדרך.`,'',-1)}
 for(let i=R()<.3?2:R()<.85?1:0;i--;){const l=S.T.filter(t=>t.t===1&&!busy(t.id)&&t.b>cap[t.c]-9);if(!l.length)break;const t=pick(l);put(t,'dn',t.b-rf(9,15),2,ri(0,WRF.length-1));news(`${t.n} (${COUNTRY[t.c].n}) קורסת: ${WRF[W.nw.at(-1).n]}.`,'bad',-1)}
 newGen()}
/* מי שפרש מוחלף בכישרון חדש, כדי שגם בעונה 15 יהיו כוכבים בעולם */
function newGen(){const n=clamp(610-S.RP.length-S.my.reduce((s,c)=>s+c.P.filter(p=>p.real).length,0),0,45),L=S.T.filter(t=>t.t===1&&!club(t.id)&&t.r>60),nw=[];if(!L.length)return;for(let i=0;i<n;i++){const t=pickW(L,t=>Math.pow(1.05,t.r-60)*(t.c==='isr'?1.6:1)),age=ri(17,20),o=t.r-ri(3,10),p=mkP(pick('GDDDMMMFFF'),o,t,{age,p:clamp(Math.round(o+ri(5,17)),40,94)});p.real=1;p.gen=1;p.tm=t.id;S.RP.push(p);nw.push(p)}
 const b=nw.sort((a,b)=>b.p-a.p)[0];if(b)news(`הדור הבא: כולם מדברים על ${b.n}, בן ${b.age}, מ${TN(b.tm)}.`,'',-1)}
/* תחילת עונה: מה שקרה קרוב אליך מגיע ללשכה */
function worldStart(){const W=wvS();for(const x of W.nw||[]){const t=S.T[x.id];if(x.k==='dn'){for(const p of realOf(x.id).sort((a,b)=>b.o-a.o).slice(0,5))if(p.o>x.g+2&&R()<.5){const l=S.T.filter(q=>q.id!==x.id&&!club(q.id)&&Math.abs(q.r-p.o)<5);if(l.length)p.tm=pick(l).id}}
  for(const c of S.my){const m=S.T[c.id],near=m.c===t.c&&m.t===t.t;if(x.k==='up'&&near)evPut(c,'wrich',null,{r:x.id,z:x.n});else if(x.k==='dn'&&!noBuyS(c)&&!(c.ban>=S.season)){const l=realOf(x.id).filter(p=>p.o>xiAvg(c)-1&&p.o<=c.rep+9&&valOf(p)*.6<c.cash&&p.age<32).sort((a,b)=>b.o-a.o)[0];if((l&&R()<.45)||near)evPut(c,'wsale',null,{r:x.id,z:x.n,n:l?l.n:''},3)}}}W.nw=[]}
const salP=d=>d.n?realBy(d.n):null,salV=p=>valOf(p)*.6;
Object.assign(EV,{
wrich:{ok:()=>0,own:1,t:(c,p,d)=>`כסף חדש ב${TN(d.r)}`,d:(c,p,d)=>`הבעלים החדשים: ${WRC[d.z]}. במסיבת העיתונאים הבטיחו אליפות בתוך שלוש שנים, ומישהו כבר תלה שעון ספירה לאחור.`,o:[
['לשלוח זר ופתק נימוסי',()=>'יחסים טובים עם השכנים',(c,p,d)=>{rr(d.r,14,'שלחת לו פרחים ביום הראשון');return'הם שלחו בחזרה עציץ מזהב. מזויף, בדקת.'}],
['לחתום הארכות לפני שיחטפו לך',c=>'-'+fm(xiW(c)*.07)+' בשנה, מורל',c=>{xi(c).forEach(p=>{if(p&&p.loan==null){p.w*=1.07;p.y=Math.max(p.y,2);p.m=clamp(p.m+7,5,100)}});return'ההרכב נעול. הם התקשרו יומיים אחר כך.'}],
['"כסף לא קונה היסטוריה"',()=>'הקהל יאהב, הם פחות',(c,p,d)=>{mo(c,6);rr(d.r,-14,'אמרת שכסף לא קונה היסטוריה');return'המשפט הודפס על צעיפים. הם הדפיסו תשובה.'}]]},
wsale:{ok:()=>0,own:1,t:(c,p,d)=>`${TN(d.r)} מוכרת הכול`,d:(c,p,d)=>{const x=salP(d);return`${WRF[d.z]}. ${x?`המפרק מוכן לשחרר את ${x.n} (${PNM[x.pos]}, ${x.o}) ב-${fm(salV(x))}, 40% מתחת לשווי. `:''}בחדר הישיבות מוכרים גם את הכיסאות.`},o:[
[(c,p,d)=>d.n?`לקנות את ${d.n}`:'לקנות את חדר הגביעים',(c,p,d)=>{const x=salP(d);return d.n?x?fm(salV(x))+', נחתם מיד':'הוא כבר נחטף':'-'+eu(c,.01)+', מזכרת למוזיאון'},(c,p,d)=>{if(!d.n){pay(c,.01);S.leg+=1;return'קנית ארון. הגביעים, מתברר, היו מושכרים.'}const x=salP(d);if(!x||x.tm!==d.r)return'מישהו הקדים אותך בעשר דקות.';const v=salV(x);if(v>c.cash)return{keep:1,m:'אין מספיק מזומן בקופה.'};if(c.P.length>=30)return{keep:1,m:'הסגל מלא.'};const m=offerReal(c,x);m.fee=v;sign(c,m,v);return`${x.n} הגיע עם מזוודה אחת ועם המפתח של המלתחה הישנה.`}],
['לקחת את הסקאוטים והנערים שלהם',c=>'-'+eu(c,.025)+', האקדמיה מתחזקת',c=>{pay(c,.025);[...c.yth].sort((a,b)=>b.p-a.p).slice(0,4).forEach(y=>y.p=Math.min(95,y.p+3));return'שלושה סקאוטים, ארון תיקים, ומחברת אחת ששווה הכול.'}],
['לתרום להצלת המועדון',c=>'-'+eu(c,.02)+' מהקופה, מעמד וכבוד',(c,p,d)=>{pay(c,.02);S.leg+=3;mo(c,3);rr(d.r,30,'עזרת להציל את המועדון שלו');const x=wvOf(d.r);if(x)x.g+=5;return'הקהל שלהם שר את השם שלך. זה היה מוזר, ויפה.'}],
['לא להתערב',()=>'',()=>'קראת על זה בעיתון, ועברת לעמוד הספורט. זה היה אותו עמוד.']]}});

/* ---------- מאמנים בעולם ---------- */
function coachT(id){const e=exAt(id);if(e)return{n:e.n,t:e.t,f:e.f,ex:1,sty:Object.keys(STY)[e.f%5]};const x=wvS().tc[id];if(x)return x;const t=S.T[id],h=hsh('coach'+id+'|'+S.own.n),N=NAMES[t.c];return{n:N[0][h%N[0].length]+' '+N[1][(h>>7)%N[1].length],t:Object.keys(CTY)[(h>>3)%6],f:h%99999+1,sty:Object.keys(STY)[(h>>5)%5]}}
/* פעם בכמה שבועות מפטרים מאמן שקבוצתו רחוקה מהמצופה */
function worldWeek(){const w=S.week;if(w<8||w>34||R()>.22)return;const my=new Set(S.my.map(c=>S.T[c.id].c)),l=[];for(const c in COUNTRY){const tb=table(c+1),r=[...tb].sort((a,b)=>tr(b)-tr(a));tb.forEach((id,i)=>{const g=i-r.indexOf(id);if(g>=5&&!club(id)&&!exAt(id))l.push([id,g*(my.has(c)?3:1)*(S.T[id].r>76?2:1)])})}if(!l.length)return;
 const id=pickW(l,x=>x[1])[0],W=wvS(),o=coachT(id),t=S.T[id],i=W.cf.findIndex(x=>Math.abs(x.r-t.r)<9&&x.from!==id),nw=i>=0&&R()<.6?W.cf.splice(i,1)[0]:{n:mkName(t.c),t:pick(Object.keys(CTY)),f:ri(1,99999),sty:pick(Object.keys(STY))};
 W.tc[id]={n:nw.n,t:nw.t,f:nw.f,sty:nw.sty};W.cf=[{n:o.n,t:o.t,f:o.f,sty:o.sty,r:Math.round(t.r),from:id},...W.cf].slice(0,6);W.sk=[{id,o:o.n,n:nw.n,s:S.season,w},...W.sk].slice(0,12);
 const ks=Object.keys(W.tc);if(ks.length>60)delete W.tc[ks[0]];news(`${t.n} פיטרה את ${o.n}, במקום ${posOf(id)}. במקומו: ${nw.n}.`,'',-1)}
/* מפוטרים מהעולם מופיעים אצלך ברשימת הפנויים */
function freeCo(c){return wvS().cf.filter(x=>Math.abs(x.r-c.rep)<8).slice(0,2).map(x=>{const m=mkMgr(x.r+1,S.T[c.id].c);return Object.assign(m,{n:x.n,t:x.t,f:x.f,sty:x.sty,from:x.from})})}
/* פנים מוכרות במשחק הבא */
function faces(c,op){const o=[];for(const e of S.exl||[])if(e.c===c.id&&e.tm===op&&!(e.r&&(!realBy(e.n)||realBy(e.n).tm!==op)))o.push(`${e.n}, שמכרת ב-${fm(e.v)}`);const x=exAt(op);if(x&&x.c===c.id)o.push(`${x.n}, המאמן שפיטרת`);return o.slice(0,3)}
/* מי הכי השתנה מאז היום הראשון */
function wvDiff(){const B=base0();return S.T.filter(t=>B[t.id]&&!t.mine).map(t=>({id:t.id,d:t.r-B[t.id][0],t0:B[t.id][1]})).sort((a,b)=>b.d-a.d)}
