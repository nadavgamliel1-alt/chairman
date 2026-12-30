// פרויקטים גדולים, ומה הקהל דורש כשהקופה מלאה. בלי נגיעה במסך.
const CIV=['hosp','school','hood'];
const MEG={
arena:{n:'אצטדיון חדש',d:'בית חדש במקום הישן: יותר מקומות, תאי אירוח והכנסה גבוהה ב-35% מכל משחק בית',w:57,up:.02,more:'עד שהוא נפתח משחקים במגרש זמני, עם 60% מהמקומות.',th:'show',x:['גג שנפתח ומסכי ענק: ההכנסה ממשחקי בית עולה עוד','קומת אירוח ומוזיאון: ההכנסה ממשחקי בית עולה שוב']},
campus:{n:'קמפוס אימונים עולמי',d:'נערים מוכשרים יותר באקדמיה, שלושה מקומות נוספים בכל שנתון, וצעירים שמתקדמים מהר יותר',w:38,up:.04,more:'דורש מתחם אימונים ואקדמיה ברמה 3.',th:'train',x:['מרכז מדעי הספורט: הנערים הבאים יהיו מוכשרים עוד יותר','פנימייה לכישרונות מכל העולם: הדור הבא ברמה הגבוהה ביותר']},
hosp:{n:'בית חולים לילדים',d:'על שם המועדון. העיר סולחת לך יותר: כל כעס של הקהל קטן ב-15%',w:26,up:.015,more:'לא מחזיר כסף.',th:'med',x:['מחלקת שיקום: העיר סולחת לך עוד קצת','מכון מחקר: כמעט כל טעות נסלחת מהר']},
school:{n:'בית ספר על שם המועדון',d:'דור שלם גדל עם הצעיף שלך. קהל הבית גדל לאט, בכל שנה',w:22,up:.015,more:'לא מחזיר כסף.',th:'acad',x:['תיכון לספורט: הקהל גדל מהר יותר','מכללה: הקהל גדל פי שלושה מהשלב הראשון']},
hood:{n:'שכונה לאוהדים',d:'דירות במחיר הוגן לאנשים שמילאו את היציע. היחס הבסיסי של הקהל אליך עולה',w:32,up:.015,more:'לא מחזיר כסף.',th:'mall',x:['פארק ומרכז קהילה: האהדה הבסיסית עולה','רובע שלם בצבעי המועדון: האהדה הבסיסית עולה שוב']}};
/* c.meg[k]: l שלבים שהושלמו, u כמה הושקע, ובזמן בנייה גם w,tot,v,p */
const megOf=(c,k)=>(c.meg||{})[k],megL=(c,k)=>(megOf(c,k)||{l:0}).l,megOn=(c,k)=>megL(c,k)>0,megGo=(c,k)=>!!(megOf(c,k)||{}).w,megRun=c=>Object.keys(c.meg||{}).filter(k=>megGo(c,k)),CIT=['campus',...CIV],
/* הגודל שלפיו נקבעים מחירים: השיא של המועדון, שנשחק לאט. ירידה זמנית לא נותנת הנחה */
pkOf=c=>Math.max(c.pk||0,c.rep),pz=c=>commOf(pkOf(c)),
/* c.meg[k].z: הגודל שהפרויקט נבנה בשבילו. מועדון שגדל הרבה מעבר לזה מקבל רק חלק מההשפעה, עד שמרחיבים */
megFit=(c,k)=>{const x=megOf(c,k);return!x||!x.l||x.z==null||!CIT.includes(k)?1:Math.min(1,x.z*1.35/sz(c))},megSmall=(c,k)=>megFit(c,k)<.99,
byL=(c,k,a)=>a[0]+(a[megL(c,k)]-a[0])*megFit(c,k);
const megW=(c,k)=>Math.round(MEG[k].w*(megL(c,k)?.7:1)),tempSt=c=>megGo(c,'arena')&&!megL(c,'arena');
const arenaTo=c=>megL(c,'arena')?Math.max(c.cap,Math.min(110000,Math.round(c.cap*1.1/100)*100)):Math.max(c.cap,Math.min(100000,Math.round(Math.max(c.cap*1.25,c.base*1150)/100)*100));
const MGU={campus:1.5,hosp:.7,school:.5,hood:.9},MGF=[1,1.6,2.4,2.4],megSum=l=>MGF.slice(0,l).reduce((a,b)=>a+b,0);
const megCost=(c,k)=>{const f=(S.own.bg==='land'?.75:1)*MGF[megL(c,k)],z=pz(c);if(k==='arena'){const n=arenaTo(c);return Math.max(z*1.8,n*(n<6000?450:n<15000?1100:n<35000?2400:4200)*.4/1e6)*f}return Math.max(.03,z*MGU[k])*f};
const megExC=(c,k)=>{const x=megOf(c,k);return Math.max(.02,MGU[k]*(S.own.bg==='land'?.75:1)*megSum(x.l)*(pz(c)-x.z))},megEx=c=>Object.keys(c.meg||{}).filter(k=>c.meg[k].ew);
const megUp=c=>Object.entries(c.meg||{}).reduce((s,[k,x])=>s+x.u*MEG[k].up,0),megVal=c=>Object.values(c.meg||{}).reduce((s,x)=>s+x.u+(x.w?x.v*x.p/3:0),0);
/* למה אי אפשר להתחיל עכשיו. ריק אם אפשר */
function megNo(c,k){if(megGo(c,k))return'כבר בונים את זה.';if(megL(c,k)>=3)return'כל השלבים הושלמו.';if((megOf(c,k)||{}).ew)return'קודם מסיימים את ההרחבה.';if(megSmall(c,k))return'המועדון גדל מאז. קודם צריך להרחיב את מה שקיים.';if(k==='campus'&&(c.fac.train<3||c.fac.acad<3))return'קודם צריך מתחם אימונים ואקדמיה ברמה 3.';
 if(k==='arena'&&c.build.some(b=>b.k==='cap'))return'קודם צריך לסיים את ההרחבה של האצטדיון הנוכחי.';if(CIV.includes(k)&&megRun(c).some(x=>CIV.includes(x)))return'פרויקט אחד בעיר בכל פעם.';
 return megCost(c,k)/3>c.cash?'אין בקופה מספיק לתשלום הראשון.':''}
function megStart(c,k){const e=megNo(c,k);if(e)return e;const v=megCost(c,k),w=megW(c,k);c.meg=c.meg||{};c.meg[k]={l:0,u:0,...c.meg[k],v,p:1,w,tot:w,st:0,zn:pz(c),...(k==='arena'?{to:arenaTo(c)}:{})};led(c,'build',-v/3);onBuild(c);
 if(c.dem&&c.dem.k==='meg')demEnd(c,1);news(`${TN(c.id)} יוצאת לדרך: ${megN(c,k)}.`,'good',c.id);return`העבודות התחילו. התשלום הראשון: ${fm(v/3)}.`}
const megN=(c,k)=>MEG[k].n+(megL(c,k)?`, שלב ${megL(c,k)+1}`:'');
function megGrow(c,k){const x=megOf(c,k);if(!x||x.w||x.ew||!megSmall(c,k))return'אין צורך בהרחבה.';const v=megExC(c,k);if(v>c.cash)return'אין בקופה מספיק להרחבה.';led(c,'build',-v);x.u+=v;x.ew=8;x.ez=pz(c);onBuild(c);return`ההרחבה התחילה: ${MEG[k].n}. תסתיים בעוד 8 שבועות.`}
function megFitW(c){c.pk=pkOf(c);for(const k of CIT){const x=megOf(c,k);if(!x)continue;if(x.ew&&--x.ew<=0){x.z=Math.max(x.z,x.ez);delete x.ew;delete x.ez;x.sm=0;news(`ההרחבה הושלמה: ${MEG[k].n} של ${TN(c.id)} שוב בגודל המתאים.`,'good',c.id)}else if(!x.ew&&!x.sm&&megFit(c,k)<.9){x.sm=1;news(`${MEG[k].n} כבר קטן על ${TN(c.id)}. ההשפעה ירדה ל-${Math.round(megFit(c,k)*100)}%, והרחבה תחזיר אותה.`,'',c.id)}}}
/* שמירה ישנה: מה שכבר נבנה מתאים לגודל של היום */
function megInit(c){if(c.pk==null)c.pk=c.rep;for(const k of CIT){const x=megOf(c,k);if(x&&x.l&&x.z==null)x.z=pz(c)}}
function megWeek(c){megFitW(c);for(const k of megRun(c)){const x=c.meg[k];if(x.p<3&&(x.tot-x.w)>=x.tot*x.p/3){if(c.cash<x.v/3){if(!x.st)news(`העבודות נעצרו: ${megN(c,k)}. חסר כסף לתשלום הבא, ${fm(x.v/3)}.`,'bad',c.id);x.st=1;continue}led(c,'build',-x.v/3);x.p++;news(`${megN(c,k)}: שולם תשלום ${x.p} מתוך 3, ${fm(x.v/3)}.`,'',c.id)}x.st=0;if(--x.w<=0)megDone(c,k,x)}
 c.base*=1+.0004*byL(c,'school',[0,1,2,3]);
 const d=c.dem;if(d){if(d.k==='price'&&c.price>d.v)demEnd(c,0);else if(abs()>d.by||(d.k==='price'&&S.week>=YR))demEnd(c,d.k==='price'?1:0)}
 const h=hoard(c);if(h&&!c.hrd)news(`האוהדים של ${TN(c.id)} רואים קופה מלאה ושואלים על מה בדיוק חוסכים.`,'bad',c.id);c.hrd=h?1:0;if(h)c.mood=clamp(c.mood-.3*Math.min(3,c.cash/Math.max(.1,revOf(c)))*dif().m,0,100);
 if((S.week===1||S.week===18)&&richC(c)&&!c.dem&&!megRun(c).length&&!(c.rch>abs()-30)&&R()<.8){c.rch=abs();evPut(c,'rich',null,{v:demBuy(c),q:Math.max(1,Math.round(c.price*.8))},2)}}
function megDone(c,k,x){x.w=0;{const a=megSum(x.l),b=MGF[x.l],n=x.zn||pz(c);x.z=((x.z??n)*a+n*b)/(a+b);delete x.zn}x.l++;x.u+=x.v;x.ok=S.season;S.leg+=2+x.l;if(k==='arena'){c.cap=x.to;c.base*=x.l>1?1.04:1.1}mo(c,x.l>1?6:k==='arena'?12:k==='campus'?5:14);S.mg=(S.mg||0)+1;
 news(x.l>1?`${MEG[k].n} של ${TN(c.id)}: שלב ${x.l} הושלם. ${MEG[k].x[x.l-2]}.`:{arena:`הסרט נגזר! ${c.st} החדש נפתח עם ${num(c.cap)} מקומות.`,campus:`קמפוס האימונים של ${TN(c.id)} נפתח. המאמנים הולכים בו לאיבוד.`,hosp:`בית החולים לילדים על שם ${TN(c.id)} נפתח. השחקנים באים לבקר כל שבוע.`,school:`בית הספר על שם ${TN(c.id)} נפתח. ההפסקה הראשונה הסתיימה בתיקו.`,hood:`המשפחות הראשונות קיבלו מפתחות בשכונה של ${TN(c.id)}.`}[k],'good',c.id)}

/* ---------- הקופה מלאה והקהל רואה ---------- */
const richC=c=>c.hist.length>0&&c.cash>Math.max(.15,revOf(c)*.6),hoard=c=>c.hist.length>0&&!megRun(c).length&&c.cash>Math.max(.3,revOf(c)*1.2);
const demBuy=c=>Math.max(.02,Math.min(c.cash*.6,sz(c)*.3)),megFree=c=>Object.keys(MEG).some(k=>!megNo(c,k));
const demT=d=>d.k==='buy'?`להביא שחקן ב-${fm(d.v)} לפחות עד סוף חלון ההעברות`:d.k==='price'?`להשאיר את הכרטיס על €${d.v} לכל היותר עד סוף העונה`:'להתחיל פרויקט גדול עד סוף העונה';
function demEnd(c,ok){const d=c.dem;c.dem=null;mo(c,ok?9:-14);news(ok?`עמדת במילה שלך לקהל של ${TN(c.id)}: ${demT(d)}.`:`הקהל של ${TN(c.id)} זועם. הבטחת ${demT(d)}, וזה לא קרה.`,ok?'good':'bad',c.id)}
const demSign=(c,fee)=>{if(c.dem&&c.dem.k==='buy'&&fee>=c.dem.v*.999)demEnd(c,1)};
Object.assign(EV,{rich:{ok:()=>0,lp:1,t:'הקופה מלאה, והקהל יודע',d:c=>`בדוח הכספי נחשפו ${fm(c.cash)} בקופה. ביציע נפרש שלט: "כסף לא מבקיע שערים". ארגון האוהדים מחכה לתשובה.`,o:c=>[
['להבטיח רכש גדול',(c,p,d)=>`שחקן ב-${fm(d.v)} לפחות עד סוף החלון`,(c,p,d)=>{c.dem={k:'buy',v:d.v,by:S.season*38+22};mo(c,5);return'הכותרות כבר מנחשות שמות. עכשיו צריך להביא אחד.'}],
['להוזיל את הכרטיסים',(c,p,d)=>`€${d.q} במקום €${c.price}, עד סוף העונה`,(c,p,d)=>{c.price=Math.min(c.price,d.q);c.dem={k:'price',v:d.q,by:S.season*38+38};mo(c,7);return'סבא, אבא ונכדה קנו שלושה כרטיסים במחיר של שניים.'}],
...(megFree(c)?[['להתחייב לפרויקט גדול',()=>'להתחיל אותו עד סוף העונה',c=>{c.dem={k:'meg',by:S.season*38+38};mo(c,6);return'הפרויקטים מחכים לך במסך האצטדיון.'}]]:[]),
['"חוסכים ליום סגריר"',()=>'הקהל יכעס',c=>{mo(c,-9);return'מישהו שלח למשרד מטרייה.'}]]}});
