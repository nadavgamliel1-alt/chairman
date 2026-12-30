// סיכום העונה: הרגע הגדול, הנפילה, העסקאות ומה היציע חושב. וגם החדשות של כל מועדון בנפרד. בלי נגיעה במסך.
/* ---------- חדשות ---------- */
const NEWSN=25; // c: מזהה מועדון, null אישי, -1 העברות בעולם
/* כל מועדון שומר את החדשות שלו, כדי שמועדון עמוס לא ידחוק את האחרים */
function newsTrim(){const n={};S.news=S.news.filter(x=>{const k=x.c??'me';n[k]=(n[k]||0)+1;return n[k]<=NEWSN})}
/* שמירה ישנה: משייך לפי שם המועדון שמופיע בידיעה, או השחקן והמאמן שלו. מה שלא ברור נשאר כללי */
function newsInit(){for(const n of S.news)if(n.c===undefined){const l=S.my.filter(c=>n.m.includes(TN(c.id))||n.m.includes(c.st)||(c.mgr&&n.m.includes(c.mgr.n))||c.P.some(p=>n.m.startsWith(p.n)));n.c=l.length===1?l[0].id:/ עבר ל.* תמורת /.test(n.m)?-1:null}}
const newsOf=(c,k)=>S.news.filter(n=>k==='all'||(k==='me'?n.c==null:k==='w'?n.c===-1:n.c===c.id));

/* ---------- סיכום ---------- */
const dealPut=(c,k,p,v)=>{if(v>sz(c)*.01)(c.dl=c.dl||[]).push({k,id:p.id,n:p.n,v,x:valOf(p)})};
function dealSum(c){const l=(c.dl||[]).map(d=>{if(d.k==='s')return{...d,q:d.v/Math.max(.001,d.x),t:`נמכר ב-${fm(d.v)}, כשהשווי שלו היה ${fm(d.x)}`};const p=c.P.find(p=>p.id===d.id);if(!p)return null;const y=valOf(p);return{...d,q:y*1.35/d.v+Math.min(.25,p.ap*.008),t:`הגיע ב-${fm(d.v)}, שווה היום ${fm(y)}. ${p.ap?p.ap+' הופעות':'עוד לא שיחק'}${p.g?`, ${p.g===1?'שער אחד':p.g+' שערים'}`:''}`}}).filter(Boolean).sort((a,b)=>b.q-a.q),f=l[0],z=l.at(-1);
 return{good:f&&f.q>1.03?[f.n,f.t]:null,bad:z&&z!==f&&z.q<.92?[z.n,z.t]:null}}
function moments(c,r){const hi=[],lo=[],my=clubR(c),cup=COUNTRY[S.T[c.id].c].cup,at=x=>x.h?'בבית':'בחוץ';
 for(const x of c.res){const d=x.f-x.a,o=TN(x.o),e=x.c[0]==='E',pn=x.p?' בפנדלים':'',up=S.T[x.o].r-my,P=(s,t,m)=>({s,t,m,f:x.f,a:x.a,o,w:x.w});
  if(x.won){if(e&&x.w===38)hi.push(P(130,`הערב שבו ${EUN[x.c[1]]} הייתה שלך`,`ניצחון${pn} על ${o} בגמר.`));else if(x.c==='C'&&x.w===37)hi.push(P(105,`הנפת את ${cup}`,`ניצחון${pn} על ${o} בגמר.`));
   else if(e&&x.w>=23)hi.push(P(62+x.w-23,'לילה אירופי',`העפלת לשלב הבא${pn}, על חשבון ${o}.`));else if(x.o===c.nem)hi.push(P(44+d*5,'הדרבי היה שלך',`${o} הלכו הביתה בשקט, ${at(x)}.`));
   else if(up>5)hi.push(P(36+up*2+d*3,'אף אחד לא האמין',`${o} חזקים ממך בהרבה, וניצחת ${at(x)}.`));else if(d>=2)hi.push(P(20+d*6,'הצגה שלמה',`${d} שערים הפרש מול ${o}, ${at(x)}.`))}
  if(x.lost){if((e&&x.w===38)||(x.c==='C'&&x.w===37))lo.push(P(70,'כל כך קרוב לגביע',`הפסד${pn} ל${o} בגמר.`));else if(x.o===c.nem)lo.push(P(40-d*5,'הפסד בדרבי',`${o} לא מפסיקים להזכיר לך.`));else if(x.c==='C')lo.push(P(26-d*4+(my-S.T[x.o].r>5?20:0),'הודחתם מהגביע',`${o} עלו במקומכם${pn}.`));else if(d<=-2)lo.push(P(18-d*6,'ערב לשכוח',`${o} לא ריחמו, ${at(x)}.`))}}
 const b=l=>l.sort((a,b)=>b.s-a.s)[0]||null;return{hi:b(hi),lo:b(lo)}}
const HEAD={
eur:(c,r)=>['אירופה בכיס שלך','מהלשכה שלך עד פסגת היבשת','כל היבשת למדה איך קוראים לכם'],
dbl:(c,r)=>['עונה של גביעים','הארון צר מלהכיל','לקחת כמעט הכול'],
champ:(c,r)=>['אלופים!','הכתר אצלך','אף אחד לא עצר אתכם'],
cup:(c,r)=>['גביע לקחת הביתה','העונה של הגביע','הכסף נוצץ בלובי'],
up:(c,r)=>['עולים ליגה!','קומה אחת למעלה','להתראות, ליגה קטנה'],
dn:(c,r)=>['הנפילה','עונה שכואב לזכור','נופלים, ומתחילים מחדש'],
near:(c,r)=>['נגיעה מהפסגה','מקום שני, ולילה בלי שינה'],
met:(c,r)=>['עמדת ביעד','עונה לפי התוכנית','מה שהבטחת, קיימת'],
low:(c,r)=>['נשארים בליגה, בקושי','ניצלתם. הפעם'],
miss:(c,r)=>['לא העונה הזאת','ציפינו ליותר','היעד ברח']};
const FANQ={
top:['"סבא שלי חיכה לזה כל החיים. התקשרתי אליו מהיציע."','"תגידו לבעלים שיבוא לארוחת שישי. הוא משפחה."','"קעקעתי את התאריך. אשתי עוד לא יודעת."'],
good:['"יש עוד מה לתקן, אבל אני כבר חידשתי מנוי."','"סוף סוף קבוצה שכיף לראות."','"הבעלים יודע מה הוא עושה. רוב הזמן."'],
mid:['"לא נורא, לא מדהים. קצת כמו הנקניקייה במזנון."','"אני אבוא גם בעונה הבאה. אין לי ברירה, זאת אהבה."','"תביאו חלוץ. זה כל מה שאני מבקש."'],
bad:['"שילמתי על מנוי, קיבלתי שיעור בסבלנות."','"הבן שלי שאל למה אנחנו אוהדים אותם. לא הייתה לי תשובה."','"שהבעלים ישב פעם אחת ביציע ויקשיב."'],
awful:['"הצעיף במגירה. המגירה נעולה."','"אם הוא לא ימכור את המועדון, אני אמכור את הטלוויזיה."','"אפילו החתול יוצא מהחדר כשיש משחק."']};
const moodK=m=>m>=82?'top':m>=62?'good':m>=42?'mid':m>=24?'bad':'awful';
function sumUp(c,r){const T=c.trk||[],l=c.res,tr=(r.aw&&r.aw.tr)||[],lg=l.filter(x=>x.c==='L'),h=tr.some(t=>Object.values(EUN).includes(t))?'eur':tr.length>1?'dbl':r.pos===1&&r.t0===1?'champ':r.up?'up':r.dn?'dn':tr.length?'cup':r.pos===2?'near':r.met?'met':r.pos>r.n*.72?'low':'miss',q=[...c.P].sort((a,b)=>b.o+b.g*1.3+b.ap*.25-a.o-a.g*1.3-a.ap*.25)[0];
 return{h:pick(HEAD[h]()),hk:h,win:l.filter(x=>x.won).length,dr:l.filter(x=>!x.won&&!x.lost).length,los:l.filter(x=>x.lost).length,gf:l.reduce((s,x)=>s+x.f,0),ga:l.reduce((s,x)=>s+x.a,0),att:attAvg(c),...moments(c,r),...dealSum(c),pl:q&&[q.n,q.o,q.ap,q.g,q.pos,q.no||0],m0:T[0]?T[0][3]:null,m1:Math.round(c.mood),fan:pick(FANQ[moodK(c.mood)]),c0:T[0]?T[0][2]:null,v0:c.start,ps:T.filter(a=>a[4]).map(a=>a[4])}}

/* ---------- מוניטין: הישגים מעלים את שווי המועדון, והם נשחקים לאט ---------- */
function brandYear(c,r){const tr=(r.aw&&r.aw.tr)||[],eu=tr.filter(t=>Object.values(EUN).includes(t)).length,lg=r.pos===1&&r.t0===1?1:0,cup=Math.max(0,tr.length-eu-lg);c.br=clamp((c.br||0)*.8+lg*.09+eu*.12+cup*.03+(r.up?.07:0)+(r.dn?-.12:0)+(r.wom&&r.wom.pos===1&&r.wom.t===1?.02:0)+(r.met?.02:-.03),-.2,.45)}
/* שמירה ישנה: המוניטין מחושב מההיסטוריה של המועדון */
function brandInit(c){if(c.br!=null)return;c.br=0;for(const h of c.hist||[]){const eu=S.tro.filter(t=>t.s===h.s&&t.t===TN(c.id)&&Object.values(EUN).includes(t.n)).length;c.br=clamp(c.br*.8+(h.t===1&&h.pos===1?.09:0)+eu*.12+(h.up?.07:0)-(h.dn?.12:0),-.2,.45)}}
const VPN={sq:['הסגל','השחקנים'],rev:['ההכנסות','כרטיסים, שידורים, ספונסרים'],br:['המוניטין','תארים והישגים'],as:['אצטדיון ומתקנים','מה שבנית'],cash:['קופה פחות חוב','הכסף עצמו']};
/* מה הזיז את השווי: הסיבה הגדולה ביותר לכיוון שבו הוא זז, והגדולה לכיוון ההפוך */
const VUP={sq:'השחקנים שווים יותר',rev:'ההכנסות גדלו',br:'ההישגים בנו לך שם',as:'בנית והשקעת',cash:'נכנס כסף לקופה'},VDN={sq:'הסגל שווה פחות, בגלל גיל, חוזים שמתקצרים או עזיבות',rev:'ההכנסות הצפויות ירדו',br:'השם של המועדון נשחק',as:'המתקנים איבדו ערך',cash:'הקופה הצטמקה או שהחוב גדל'};
function valWhy(a,b){const d=Object.keys(VPN).map(k=>[k,b[k]-a[k]]),t=d.reduce((s,x)=>s+x[1],0),tot=Object.values(a).reduce((x,y)=>x+y,0),up=[...d].sort((x,y)=>y[1]-x[1])[0],dn=[...d].sort((x,y)=>x[1]-y[1])[0],m=Math.max(.01,Math.abs(tot)*.015);
 if(Math.abs(t)<m)return'השווי כמעט לא השתנה.';const[f,g]=t>0?[VUP[up[0]],dn[1]<-m?VDN[dn[0]]:'']:[VDN[dn[0]],up[1]>m?VUP[up[0]]:''];return`השווי ${t>0?'עלה':'ירד'} ב-${fm(Math.abs(t))}, בעיקר כי ${f}.${g?` מצד שני, ${g}.`:''}`}
