// שוק המכירות: לכל מועדון קונה יש תקציב לחלון, ומי שמציף את השוק מוכר בזול. ותחזית לסוף העונה. בלי נגיעה במסך.
const winK=()=>S.season*2+(S.week>=12?1:0);
function mkS(){if(!S.bs||S.bs.k!==winK())S.bs={k:winK(),b:{},n:{}};return S.bs}
/* כמה נשאר למועדון להוציא בחלון הזה. התקציב קבוע לכל חלון, ולכן אותה הצעה לא משתנה בין מסכים */
const buyLeft=id=>{const h=((id*7919+winK()*104729)>>>0)%997/997;return Math.max(0,commOf(S.T[id].r)*(S.T[id].r<67?1.7:1)*(.55+.95*h)-(mkS().b[id]||0))};
/* רוויה: רק למועדונים בינוניים ומעלה, מהמכירה השלישית בחלון המחיר יורד */
const satOf=c=>S.T[c.id].t>2||sz(c)<4?1:[1,1,.86,.72,.6,.5][Math.min(5,mkS().n[c.id]||0)];
function sold(c,v,to){const m=mkS();if(to!=null&&!club(to))m.b[to]=(m.b[to]||0)+v;if(v>sz(c)*.03)m.n[c.id]=(m.n[c.id]||0)+1}
const buyersOf=(p,v)=>S.T.filter(t=>!club(t.id)&&t.r>p.o-6&&t.r<p.o+9&&buyLeft(t.id)>=v);
/* מכירה מהירה: 85% מהשווי, אם יש מי שמסוגל לשלם. אחרת לפי מי שיש לו הכי הרבה */
function sellQ(c,p){const w=valOf(p)*.85*satOf(c),b=buyersOf(p,valOf(p)*.3).sort((x,y)=>buyLeft(y.id)-buyLeft(x.id))[0];return b?{v:Math.min(w,buyLeft(b.id)),b:b.id}:null}
/* הצעה שמגיעה מבחוץ. null אם אין מועדון עם מספיק כסף */
function bidFor(c,p,lo,hi,near){const v=valOf(p)*rf(lo,hi)*satOf(c),l=buyersOf(p,valOf(p)*.55);if(!l.length)return null;const b=near!=null&&l.some(t=>t.id===near)&&R()<.3?near:pick(l).id;return{b,v:Math.min(v,buyLeft(b))}}

/* עד שלושה שחקנים מיותרים, נמכרים בזה אחר זה, עם ירידת המחיר והתקציבים. לא משנה כלום באמת */
function spareSale(c){const keep=JSON.stringify(mkS());let n=0,v=0;for(const p of c.P.filter(p=>p.loan==null&&!p.home&&opin(c,p)==='לא צריך אותו').sort((a,b)=>valOf(b)-valOf(a)).slice(0,3)){const q=sellQ(c,p);if(q){n++;v+=q.v;sold(c,q.v,q.b)}}S.bs=JSON.parse(keep);return{n,v}}

/* ---------- תחזית לסוף העונה ---------- */
function outlook(c){const left=Math.max(0,YR-S.week),t=S.T[c.id],n=inLg(t.c,t.t).length,pos=posOf(c.id),f=forecast(c),tv=COUNTRY[t.c].tv,may=[];let home=0;for(let w=S.week+1;w<=YR;w++)home+=weekMatches(w).filter(m=>!m.ko&&m.h===c.id).length;
 const flow=(f.net-f.inc.gate)*left/YR+gateOf(c)*home,pr=left?tv[t.t-1]*.1*(n-pos)/n:0,due=[];
 for(const k of megRun(c)){const x=c.meg[k];for(let p=x.p;p<3;p++){const w=S.week+Math.max(1,Math.ceil(x.tot*p/3)-(x.tot-x.w)+1);if(w<=YR)due.push({n:megN(c,k),w,v:x.v/3})}}due.sort((a,b)=>a.w-b.w);
 let paid=0,short=null;for(const d of due){paid+=d.v;const at=c.cash+(left?flow*(d.w-S.week)/left:0)-paid;if(at<0&&!short)short={w:d.w,v:-at,n:d.n}}
 const debt=left?c.debt*.1:0,tx=taxOf(c,profOf(c)+(left?flow+pr-paid:0)),tax=left?tx.v:0,end=c.cash+flow+pr-paid-debt-tax;
 if(left){const C=S.cup[t.c];if(t.t===1)may.push(['אליפות',tv[0]*.25+tv[0]*.1*(pos-1)/n]);else may.push(['עלייה לליגה הבאה',tv[t.t-2]*.15]);
  if(C&&C.win==null&&C.p.flat().includes(c.id)){let v=0;for(let r=C.r;r<CUPP.length;r++)v+=cupP(t.c,r);may.push(['זכייה בגביע המדינה',v+cupWin(t.c)])}
  for(const k of[1,2]){const E=S.eu&&S.eu[k];if(!E||E.win!=null)continue;const z=euPrize[k];if(!E.p&&S.week<20&&E.G.some(g=>g.includes(c.id))){let g=0;for(let w=S.week+1;w<20+1;w++)g+=weekMatches(w).filter(m=>m.c==='E'+k&&!m.ko&&(m.h===c.id||m.a===c.id)).length;if(g)may.push([`${EUN[k]}, כל ניצחון בשלב הבתים (נשארו ${g})`,z.w]);may.push([`${EUN[k]}, מעבר שלב הבתים`,z.ko[0]]);may.push([`${EUN[k]}, מכאן ועד הזכייה`,g*z.w+z.ko.reduce((a,b)=>a+b,0)+euWin[k]])}
   else if(E.p&&E.p.flat().includes(c.id)){const nx=z.ko[E.r+1];if(nx)may.push([`${EUN[k]}, העפלה לשלב הבא`,nx]);may.push([`${EUN[k]}, מכאן ועד הזכייה`,z.ko.slice(E.r+1).reduce((a,b)=>a+b,0)+euWin[k]])}}}
 if(S.week<=22){const q=spareSale(c);if(q.n)may.push([q.n===1?'מכירת שחקן שהמאמן לא צריך, בחלון ההעברות':`מכירת ${q.n} שחקנים שהמאמן לא צריך, בחלון ההעברות`,q.v])}
 return{tax,tx,left,flow,pr,pos,due,paid,debt,end,short,may}}
