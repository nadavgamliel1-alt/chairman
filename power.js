// מחיר ההצלחה: יריבות שמתחזקות מולך, שכר שעולה אחרי אליפות, וכוכבים שחולמים על ליגה גדולה יותר. בלי נגיעה במסך.
/* c.dom: כמה אתה שולט בליגה הראשונה. עולה עם אליפות, יורד בלעדיה */
const domW=c=>1+.05*Math.min(6,c.dom||0);
const lgTv=t=>COUNTRY[t.c].tv[t.t-1];
function capRs(){if(!S.capR){S.capR={};for(const k in COUNTRY)S.capR[k]=Math.max(...S.T.filter(t=>t.c===k&&!club(t.id)).map(t=>t.b))}return S.capR}
/* סוף עונה: מי שרודפת אחריך מצמצמת פער, ואחת מהן מקבלת משקיע */
function powerYear(rec){const cap0=capRs();for(const c of S.my){const r=rec.find(x=>x.id===c.id),t=S.T[c.id];if(!r)continue;const top=r.t0===1,win=top&&r.pos===1;c.dom=clamp((c.dom||0)+(win?1:top&&r.pos===2?-.5:-1.5),0,6);c.pw=win?{w:1}:null;if(c.dom<1||t.t!==1)continue;
  const my=clubR(c),cap=Math.min(93,Math.max(cap0[t.c]+8,c.dom>=3?my-2:0)),L=inLg(t.c,1).filter(x=>!club(x.id)).sort((a,b)=>b.r-a.r).slice(0,6),inv=pick(L.slice(0,4));
  for(const x of L){const gap=Math.max(0,my-x.r),g=x===inv?clamp(gap*.6,1.5,7):Math.min(3.5,gap*(.12+.05*c.dom));if(x.r<cap)x.r=Math.min(cap,x.r+g);if(x.b<cap)x.b=Math.min(cap,x.b+g*.75)}
  if(c.pw&&my-inv.r<9)c.pw.i=inv.id}}
const raiseX=c=>.08+.03*Math.min(6,c.dom||0),xiW=c=>xi(c).reduce((s,p)=>s+(p&&p.loan==null?p.w:0),0);
function evPut(c,k,p,x={},wk=4){const e=EV[k];add(c,'ev',{k,...x,d:e.d(c,p,x),...(p?{p:p.id}:{}),t:evT(e,c,p,x)},wk)}
function powerStart(){for(const c of S.my){const w=c.pw;if(!w)continue;evPut(c,'raise');if(w.i!=null&&!club(w.i)&&S.T[w.i].c===S.T[c.id].c&&S.T[w.i].t===1)evPut(c,'inv',null,{r:w.i});c.pw=null}}
/* פעם בכל חלון, כוכב שגדול על הליגה שלך מקבל הצעה */
function powerWeek(c){const w=S.week;if(w!==2&&w!==20)return;const t=S.T[c.id],my=clubR(c),d=c.dom||0;if(R()>.2+.1*d)return;
 const l=c.P.filter(p=>p.loan==null&&p.age<=30&&p.o>=my-1&&!p.kin).sort((a,b)=>b.o-a.o).slice(0,4);for(const p of shuf(l)){const T=S.T.filter(x=>!club(x.id)&&x.c!==t.c&&x.r>p.o-7&&x.r<p.o+9&&(lgTv(x)>=lgTv(t)*2||(d>=2&&t.t===1&&x.t===1&&x.r>=my-6&&lgTv(x)>=lgTv(t)*.35))&&buyLeft(x.id)>=valOf(p)*.6);if(!T.length)continue;const o=pick(T);riv(o.id);return evPut(c,'dream',p,{r:o.id,v:Math.min(buyLeft(o.id),valOf(p)*satOf(c)*rf(1.05,1.35))},3)}}
Object.assign(EV,{
raise:{ok:()=>0,lp:1,t:'האלופים רוצים את חלקם',d:c=>`הקפטן ${top1(c).n} הגיע עם רשימה: ההרכב הראשון מבקש תוספת של ${Math.round(raiseX(c)*100)}% אחרי האליפות. "הליגה כולה רוצה אותנו," הוא מזכיר.`,o:[
['להעלות את השכר',c=>'-'+fm(xiW(c)*raiseX(c))+' בכל שנה, מורל גבוה',c=>{const f=raiseX(c),v=xiW(c)*f;xi(c).forEach(p=>{if(p&&p.loan==null)p.w*=1+f});c.bud.wage+=v;pm(c,9);return'חתמת על אחת עשרה תוספות. האווירה באימון מצוינת.'}],
['מענק חד פעמי',c=>'-'+fm(xiW(c)*raiseX(c)*1.2)+', ישאלו שוב בקיץ',c=>{led(c,'misc',-xiW(c)*raiseX(c)*1.2);pm(c,2);return'הם לקחו את המענק, ורשמו לעצמם תזכורת לקיץ.'}],
['לסרב',()=>'המורל יצנח, והכוכבים יקשיבו להצעות',c=>{pm(c,-12);[...c.P].sort((a,b)=>b.o-a.o).slice(0,3).forEach(p=>p.m=clamp(p.m-18,5,100));return'"אז שיהיה בהצלחה," אמר הקפטן. שלושה סוכנים כבר פתחו מחשבים.'}]]},
inv:{ok:()=>0,t:(c,p,d)=>`${TN(d.r)} באה לקחת לך את הכתר`,d:(c,p,d)=>`משקיע חדש הזרים כסף ל${TN(d.r)}, והסגל שלה התחזק בקיץ. ${riv(d.r).n} אומר: "נמאס לראות אותם מניפים".`,o:[
['להזמין את הבעלים לשיחה',()=>'היחסים ישתפרו',(c,p,d)=>{rr(d.r,12);return'הוא בא, שתה קפה, וספר לך את הגביעים בארון.'}],
['"שיבואו"',()=>'הקהל והשחקנים יאהבו, הוא פחות',(c,p,d)=>{rr(d.r,-10,'זלזלת בו לפני העונה');mo(c,5);pm(c,5);return'המשחק מולם כבר מסומן בכל לוח שנה בעיר.'}],
['לבקש מהמאמן להתכונן',()=>'המאמן יעריך',c=>{rl(c,7);return'הוא כבר הכין שלושה סרטונים עליהם.'}]]},
dream:{ok:()=>0,lp:1,v:(c,p,d)=>d.r!=null,t:(c,p,d)=>`${p.n} רוצה לעזוב ל${TN(d.r)}`,d:(c,p,d)=>`${TN(d.r)} (${lname(S.T[d.r])}, ${COUNTRY[S.T[d.r].c].n}) מציעה ${fm(d.v)}. הוא ברמה ${p.o}, והשווי שלו ${fm(valOf(p))}. ${lgTv(S.T[d.r])>lgTv(S.T[c.id])*1.5?'"אני רוצה ליגה גדולה יותר," הוא אומר.':'"כבר זכיתי כאן בהכול," הוא אומר.'}`,o:[
['לתת לו לממש את החלום',(c,p,d)=>'+'+fm(d.v),(c,p,d)=>{const v=d.v,n=p.n;sellP(c,p.id,v,d.r);return`${n} נפרד מהקהל בדמעות. ${fm(v)} נכנסו לקופה.`}],
['לשכנע אותו לעוד שנה',(c,p)=>'שכר גבוה ב-30%, '+(c.mood>=70?'סיכוי טוב':c.mood>=50?'חצי חצי':'סיכוי נמוך'),(c,p,d)=>{if(R()<clamp(.1+c.mood*.0075,.2,.8)){const v=p.w*.3;p.w+=v;c.bud.wage+=v;p.m=clamp(p.m+15,60,100);p.y=Math.max(p.y,2);return`${p.n} נשאר. "עוד שנה אחת, בשביל היציע הזה."`}p.m=clamp(p.m-20,5,100);return`${p.n} הקשיב, הודה, ואמר שהראש שלו כבר במקום אחר.`}],
['לא למכירה',()=>'הוא ייקח את זה קשה',(c,p)=>{p.m=clamp(p.m-38,5,100);p.nx=now2()+12;mo(c,2);return`${p.n} מחק את המועדון מהפרופיל שלו. הסוכן לא עונה.`}]]}
});
