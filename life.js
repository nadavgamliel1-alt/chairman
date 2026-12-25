// הבטחות לקהל, החיים של הבעלים, העיר סביב האצטדיון, נערי האקדמיה ויומן המועדון.
const lk=(o,k,d)=>o[k]??(o[k]=d);
function lifeInit(){lk(S,'life',{joy:60,biz:{},lux:{},mate:null,kids:[]});mateFix(S.life.mate);S.life.kids.forEach(k=>{k.f=k.f||ri(1,99999);k.g=k.g||pick(['f','m'])});S.my.forEach(clubLife)}
function clubLife(c){lk(c,'prom',[]);lk(c,'city',{});lk(c,'exy',[]);lk(c,'rec',{sc:{},st:0,best:0});if(!c.yth){c.yth=[];while(c.yth.length<7)c.yth.push(mkBoy(c,ri(14,16)))}}

/* ---------- הבטחות לקהל ---------- */
const PROM={
star:{n:'להביא כוכב',d:c=>`שחקן ברמה ${Math.ceil(xiAvg(c)+3)} ומעלה, עד סוף העונה`,up:4,win:9,lose:15,set:c=>({v:Math.ceil(xiAvg(c)+3)})},
price:{n:'לא להעלות מחירי כרטיסים',d:c=>`מחיר הכרטיס יישאר €${c.price} או פחות כל העונה`,up:3,win:6,lose:16,set:c=>({v:c.price})},
keep:{n:'לא למכור את הכוכב',d:c=>`${top1(c).n} נשאר עד סוף העונה`,ok:c=>top1(c).loan==null&&top1(c).y>1,up:4,win:7,lose:18,set:c=>({v:top1(c).id,n:top1(c).n})},
derby:{n:'לנצח את היריב הגדול',d:c=>`לפחות ניצחון אחד על ${TN(nemOf(c))} העונה`,up:3,win:8,lose:9,set:c=>({v:nemOf(c)})},
build:{n:'להשקיע באצטדיון',d:()=>'להתחיל הרחבה או מתקן חדש העונה',up:3,win:7,lose:12,set:()=>({})},
rise:{n:'לעלות מדרגה תוך שנתיים',d:c=>S.T[c.id].t>1?'עלייה לליגה הבאה עד סוף העונה הבאה':'העפלה לאירופה עד סוף העונה הבאה',up:7,win:16,lose:24,yrs:1,set:()=>({})}};
function promise(c,k){if(S.week>3)return'הבטחות נותנים לפני שבוע 4.';if(c.prom.filter(p=>!p.r).length>=2)return'שתי הבטחות פתוחות זה המקסימום.';if(c.prom.some(p=>p.k===k&&!p.r))return'כבר הבטחת את זה.';const p=PROM[k];c.prom.push({k,by:S.season+(p.yrs||0),t:p.n+': '+p.d(c),...p.set(c)});mo(c,p.up);news(`הבטחת לקהל של ${TN(c.id)}: ${p.n}.`);return'הקהל רשם את זה. עכשיו צריך לעמוד בזה.'}
function promEnd(c,p,ok){if(p.r)return;p.r=ok?1:-1;p.s=S.season;const x=PROM[p.k];mo(c,ok?x.win:-x.lose);if(ok)S.kept=(S.kept||0)+1;news(ok?`עמדת בהבטחה: ${x.n}. הקהל זוכר לך את זה.`:`הפרת הבטחה: ${x.n}. שלטים נגדך כבר ביציע.`,ok?'good':'bad')}
const promOpen=(c,k)=>c.prom.find(p=>p.k===k&&!p.r);

/* ---------- יומן המועדון ---------- */
function onSign(c,p,fee){coachSign(c,p);const s=promOpen(c,'star');if(s&&p.o>=s.v)promEnd(c,s,1);const r=c.rec;if(!r.buy||fee>r.buy.v)r.buy={n:p.n,v:fee,s:S.season}}
function onSell(c,p,v){coachSell(c,p,v);const k=promOpen(c,'keep');if(k&&k.v===p.id)promEnd(c,k,0);const r=c.rec;if(v&&(!r.sale||v>r.sale.v))r.sale={n:p.n,v,s:S.season};const paid=p.paid??(p.home?0:null);if(paid==null)return;const d=v-paid;if(d>0&&(!r.good||d>r.good.d))r.good={n:p.n,d,a:paid,b:v,s:S.season};if(d<0&&(!r.bad||d<r.bad.d))r.bad={n:p.n,d,a:paid,b:v,s:S.season}}
function lifeMatch(c,op,won,lost,f,a,att,ev){const r=c.rec,x={o:TN(op),f,a,s:S.season},g=f-a;if(g>0&&(!r.bw||g>r.bw.f-r.bw.a))r.bw=x;if(g<0&&(!r.bl||g<r.bl.f-r.bl.a))r.bl=x;if(att&&(!r.att||att>r.att.v))r.att={v:Math.round(att),o:x.o,s:S.season};r.st=won?r.st+1:0;if(r.st>r.best){r.best=r.st;r.bs=S.season}
 for(const e of ev||[])if(e.t===c.id&&e.p){const s=r.sc[e.p]||(r.sc[e.p]={n:e.n,g:0});s.g++;if(s.g===50||s.g===100)news(`${s.n} הגיע ל-${s.g} שערים ב${TN(c.id)}.`,'good')}
 const d=promOpen(c,'derby');if(d&&won&&op===d.v)promEnd(c,d,1)}

/* ---------- העיר סביב האצטדיון. עלות והכנסה לפי גודל המועדון ---------- */
const CITY={park:{n:'חניון',d:'כל אוהד שני מגיע ברכב',c:.7,v:.1,w:6},zone:{n:'רחבת אוהדים ומסעדות',d:'הקהל מגיע מוקדם ומוציא יותר. משפר את האהדה',c:1.2,v:.16,w:8},show:{n:'אולם מופעים',d:'הופעות בקיץ מכניסות יפה, אבל הדשא סובל',c:2,v:.34,w:12},hotel:{n:'מלון',d:'חדרים עם נוף למגרש',c:4.5,v:.58,w:20},mall:{n:'קניון',d:'הפרויקט הגדול של העיר',c:9,v:1.15,w:28}};
const cityCost=(c,k)=>{const l=(c.city[k]||{l:0}).l;return Math.max(.03,sz(c)*CITY[k].c)*(1+l*.5)*(S.own.bg==='land'?.75:1)};
const cityInc=c=>Object.values(c.city||{}).reduce((s,x)=>s+x.v,0);
function buildCity(c,k){if(c.build.some(b=>b.k==='ct:'+k))return'כבר בונים את זה.';if((c.city[k]||{l:0}).l>=3)return'הגעת לרמה המרבית.';const v=cityCost(c,k);if(v>c.cash)return'אין מספיק מזומן בקופה.';led(c,'build',-v);const w=CITY[k].w;c.build.push({k:'ct:'+k,w,tot:w,v:Math.max(.03,sz(c)*CITY[k].c)*CITY[k].v/CITY[k].c*(1+((c.city[k]||{l:0}).l)*.45)});onBuild(c);return'העבודות התחילו.'}
function cityDone(c,b){const k=b.k.slice(3),x=c.city[k]||(c.city[k]={l:0,v:0});x.l++;x.v+=b.v;if(k==='zone')mo(c,5);news(`${CITY[k].n} נפתח ליד אצטדיון ${c.st}. יכניס ${fm(x.v)} בשנה.`,'good')}
function onBuild(c){const p=promOpen(c,'build');if(p)promEnd(c,p,1)}

/* ---------- אקדמיה עם פנים ---------- */
const BTR=['עקשן','ביישן','מנהיג','ליצן','פרפקציוניסט','אמן כדור','רץ בלי סוף','קר רוח'];
function mkBoy(c,age,x={}){const r=S.T[c.id].r,q=r-11+c.fac.acad*1.1+Math.min(4,c.bud.acad/Math.max(.02,sz(c))*8)+gs()*2,nat=R()<.85?S.T[c.id].c:pick(Object.keys(COUNTRY));return{id:S.nid++,n:mkName(nat),nat,pos:pick('GDDDMMMFFF'),age,o:Math.round(clamp(q-(17-age)*3,15,80)),p:Math.round(clamp(q+rf(5,17)+c.fac.acad*1.7,30,95)),a:rf(.1,.9),tr:pick(BTR),f:ri(1,9999),...x}}
const boyEst=(c,y)=>{const w=Math.max(2,10-c.staff.sct*1.3-(y.age-14)*1.6);return[Math.round(y.p-y.a*w),Math.round(y.p+(1-y.a)*w)]};
const boyVal=y=>valOf({o:(y.o+y.p*1.4)/2.4,p:y.p,age:17,y:3})*.4;
const boyCost=c=>Math.max(.002,sz(c)*.012);
function boyUp(c,y){c.yth=c.yth.filter(x=>x!==y);const p=mkP(y.pos,y.o,S.T[c.id],{age:y.age,y:4,p:Math.max(y.o,y.p)});Object.assign(p,{n:y.n,nat:y.nat,home:1,paid:0});if(y.kin)p.kin=1;p.w*=.6;c.P.push(p);return p}
function boyAct(c,id,k){const y=c.yth.find(x=>x.id===id);if(!y)return'';if(k==='coach'){if(y.co===S.season)return'כבר קיבל אימון אישי העונה.';if(c.cash<boyCost(c))return'אין מספיק בקופה.';pay(c,boyCost(c)/sz(c));y.co=S.season;const g=ri(0,3);y.p=Math.min(95,y.p+g);y.o+=1;return g>1?`${y.n} עשה קפיצה גדולה.`:g?`${y.n} משתפר.`:`${y.n} עובד קשה. עוד לא רואים תוצאות.`}
 if(k==='lock'){if(c.cash<boyCost(c)*.6)return'אין מספיק בקופה.';pay(c,boyCost(c)*.6/sz(c));y.lock=1;return`${y.n} חתם על חוזה נוער. אף אחד לא ייקח אותו בחינם.`}
 if(k==='up'){if(y.age<16)return'מוקדם מדי. מגיל 16.';if(c.P.length>=30)return'הסגל מלא.';boyUp(c,y);return`${y.n} עלה לבוגרים בגיל ${y.age}.`}
 if(k==='sell'){const v=boyVal(y)*rf(.8,1.05);boySell(c,y,v);return`${y.n} נמכר תמורת ${fm(v)}.`}}
function boySell(c,y,v){c.yth=c.yth.filter(x=>x!==y);led(c,'tin',v);c.exy.push({n:y.n,p:y.p,age:y.age,v})}
/* כל קיץ: בני 17 עולים, הילדים גדלים, מחזור חדש נכנס */
function youthYear(c){const out=[],t=S.T[c.id];for(const y of[...c.yth]){y.age++;y.o=Math.min(y.p,Math.round(y.o+rf(2,4)+c.fac.acad*.2));if(y.age>=17){const p=boyUp(c,y);out.push(`${p.n} (${PNM[p.pos]}, פוטנציאל ${p.p>t.r+6?'גבוה מאוד':p.p>t.r?'טוב':'סביר'})`)}}
 const n=7+Math.ceil(c.fac.acad/2);while(c.yth.length<n)c.yth.push(mkBoy(c,ri(14,15)));
 c.exy=c.exy.filter(y=>{y.age++;if(y.age<20)return true;const v=valOf({o:y.p-2,p:y.p,age:20,y:3});if(v>y.v*2.5)news(`זוכר את ${y.n}, הנער שמכרת ב-${fm(y.v)}? היום הוא שווה ${fm(v)}.`,'bad');return false});
 for(const k of S.life.kids)if(k.age===14&&!k.ac&&c===cur()){k.ac=1;c.yth.push(mkBoy(c,14,{n:k.n+' '+S.own.n.split(' ').slice(-1)[0],p:Math.round(clamp(t.r+rf(-5,10),30,95)),kin:1}));news(`${k.n}, מהילדים שלך, הצטרף לאקדמיה של ${TN(c.id)}. העיתונים כבר שואלים שאלות.`)}
 return out}

/* ---------- החיים של הבעלים ---------- */
const BIZ={cafe:{n:'רשת בתי קפה',c:.25,i:.09,s:.1},gym:{n:'מועדוני כושר',c:1,i:.1,s:.13},wine:{n:'יקב',c:4,i:.07,s:.08},soft:{n:'סטארטאפ',c:10,i:.02,s:.55},malls:{n:'נכסים מניבים',c:40,i:.075,s:.06},line:{n:'חברת ספנות',c:180,i:.11,s:.2}};
const LUX={car:{n:'מכונית ספורט',c:.15,j:4},art:{n:'אוסף אמנות',c:.6,j:4},villa:{n:'וילה על הים',c:2.5,j:9},yacht:{n:'יאכטה',c:14,j:10},jet:{n:'מטוס פרטי',c:38,j:9},isle:{n:'אי פרטי',c:150,j:14}};
const luxJ=()=>Object.keys(S.life.lux).reduce((s,k)=>s+LUX[k].j,0),luxUp=()=>Object.keys(S.life.lux).reduce((s,k)=>s+LUX[k].c*.05,0);
const bizInc=()=>Object.entries(S.life.biz).reduce((s,[k,v])=>s+v*BIZ[k].i,0),bizVal=()=>Object.values(S.life.biz).reduce((s,v)=>s+v,0);
const nego=()=>S.life?(S.life.joy-50)/500+Object.keys(S.life.lux).length*.008+rank()*.012+(S.life.mate&&S.life.mate.tr==='wise'?.04:0):0;
function buyBiz(k){if(S.W<BIZ[k].c)return'אין מספיק הון אישי.';S.W-=BIZ[k].c;S.life.biz[k]=BIZ[k].c;return BIZ[k].n+' שלך.'}
function sellBiz(k){const v=S.life.biz[k];S.W+=v*.97;delete S.life.biz[k];return`נמכר תמורת ${fm(v*.97)}.`}
function buyLux(k){if(S.W<LUX[k].c)return'אין מספיק הון אישי.';S.W-=LUX[k].c;S.life.lux[k]=1;S.life.joy=clamp(S.life.joy+LUX[k].j,0,100);const c=cur();if(c&&c.mood<45&&LUX[k].c>1){mo(c,-5);return'קנית. הקהל, שגם ככה כועס, ראה את התמונות.'}return'תתחדש!'}
function sellLux(k){delete S.life.lux[k];S.W+=LUX[k].c*.7;return`נמכר תמורת ${fm(LUX[k].c*.7)}.`}
const liv=()=>Math.max(.0005,Math.min(S.W*.002,1)),joy=v=>S.life.joy=clamp(S.life.joy+v,0,100),love=v=>{if(S.life.mate)S.life.mate.l=clamp(S.life.mate.l+v,0,100)};
/* ---------- זוגיות ומשפחה ---------- */
const NF=['נועה','מאיה','תמר','שירה','אלה','יעל','דנה','הילה','רותם','ענבר','ליאת','קרן','סיון','אביגיל','נטע','שני','מורן','ליהי','דפנה','גלית','אורית','יערה','הדס','איילת','מיכל','לירון','טליה','עדי','רוני','ספיר','אפרת','נגה','שלומית','רונית','אסנת','מיטל','לינוי','אנה'],NM=['עומר','יונתן','איתי','רועי','אדם','אסף','ניר','אלון','גל','תום','אורי','נדב','יואב','אמיר','ערן','דורון','גלעד','רז','שחר','ליאור','עידו','אייל','רן','מיכאל','ברק','אביב','מתן','יותם','ארז','דניאל','אבנר','עמרי','טל','אלכס'],JOBS=['אדריכלות','רפואה','עיתונות','מוזיקה','משפטים','מסעדנות','הוראה','תיאטרון','הייטק','וטרינריה'];
const TRT={fan:{n:['אוהדת שרופה','אוהד שרוף'],d:'משחקים לא פוגעים בקרבה ביניכם'},fun:{n:['נשמת המסיבה','נשמת המסיבה'],d:'שמחת החיים שלך גבוהה יותר'},wise:{n:['ראש של עסקים','ראש של עסקים'],d:'המשא ומתן שלך משתפר'},famous:{n:['פרצוף מוכר','פרצוף מוכר'],d:'הקהל מתאהב, אבל הקרבה נשחקת מהר יותר'}};
const mkMate=g=>{const w=g==='f';return{n:pick(w?NF:NM),g,w:pick(JOBS),age:ri(27,46),f:ri(1,99999),tr:pick(Object.keys(TRT))}};
function mateFix(m){if(!m)return m;if(!m.g)m.g=NM.includes(m.n)?'m':'f';m.f=m.f||ri(1,99999);m.tr=m.tr||pick(Object.keys(TRT));m.age=m.age||ri(28,42);return m}
function people(){const p=S.life.pref,l=[];while(l.length<3){const x=mkMate(p||(l.length%2?'m':'f'));if(!l.some(y=>y.n===x.n))l.push(x)}return l}
function dates(){const L=S.life,k=S.season*100+S.week+(L.pref||'');if(!L.cand||L.cand.k!==k)L.cand={k,l:people()};return L.cand.l}
function pair(x){S.life.mate={...x,st:'זוגיות',l:45,s:S.season};S.life.cand=null;joy(8);checkAch();return`הערב עם ${x.n} נגמר בשתיים בלילה. אתם ביחד.`}
function goDate(i){const L=S.life,now=S.season*100+S.week;if(L.mate)return'כבר יש לך מישהו בבית.';if(L.last===now)return'כבר הקדשת זמן לעצמך השבוע.';const x=dates()[i];L.last=now;return pair(x)}
const LFC={time:()=>0,trip:()=>liv()*4,ring:()=>liv()*8,wed:()=>liv()*30,kid:()=>0};
function lifeAct(k,nm){const L=S.life,m=L.mate,now=S.season*100+S.week,v=LFC[k]();if(L.last===now)return'כבר הקדשת זמן לעצמך השבוע.';if(v>S.W)return'אין מספיק כסף.';
 if(k==='ring'&&(!m||m.st!=='זוגיות'||m.l<60))return'עוד מוקדם. צריך קרבה של 60 לפחות.';if(k==='wed'&&(!m||m.st!=='אירוסין'))return'קודם צריך אירוסין.';if(k==='kid'&&(!m||m.st!=='נישואין'||L.kids.length>=4||L.kids.some(k=>!k.age)))return'לא עכשיו.';
 L.last=now;S.W-=v;if(k==='time'){joy(6);love(9);return m?`ערב שקט עם ${m.n}. הטלפון נשאר במגירה.`:'יום חופש אמיתי. לא קראת אפילו כותרת אחת.'}if(k==='trip'){joy(16);love(14);return'חופשה מושלמת. חזרת עם ראש נקי.'}
 if(k==='ring'){if(R()<m.l/100+.1){m.st='אירוסין';joy(12);return`התשובה של ${m.n}: כן! אתם מאורסים.`}love(-12);return'התשובה: עוד לא. אולי בהמשך.'}if(k==='wed'){m.st='נישואין';joy(18);love(15);const c=cur();if(c)mo(c,3);return'חתונת השנה. כל הסגל רקד.'}
 L.kids.push({n:nm||pick(KN.filter(n=>!L.kids.some(x=>x.n===n))),age:0,f:ri(1,99999),g:pick(['f','m'])});love(8);joy(15);return`מזל טוב! ${L.kids.at(-1).n} כבר בבית.`}
const KN=['אורי','נועם','ליה','עמית','יעל','דניאל','רוני','איתמר','מיכל','גיא','שקד','ארי','אלה','איתן','מיה','לביא','תמר','דרור','אביגיל','רפאל','נגה','אלון','יובל','הלל','כרמל','עומר','גאיה','איתי','רז','אמה','יונתן','ליאם','עלמה','אדם','נטע','יואב','רות','טל'];
function ownerWeek(){const L=S.life;if(!L)return;S.W+=(bizInc()-luxUp())/YR;joy((42+luxJ()*.6+(L.mate?L.mate.tr==='fun'?15:8:0)+L.kids.length*3-L.joy)*.03);if(L.mate){L.mate.l-={fan:.4,famous:1}[L.mate.tr]||.7;if(L.mate.tr==='famous'&&cur())mo(cur(),.08);if(L.mate.l<=0){const mar=L.mate.st==='נישואין',v=mar?S.W*.15:0;S.W-=v;joy(-25);news(`נפרדתם, אתה ו${L.mate.n}.${mar?` ההסכם עלה לך ${fm(v)}.`:''}`,'bad');L.mate=null}}
 while(S.W<0){const k=Object.keys(L.lux)[0],b=Object.keys(L.biz)[0];if(k)sellLux(k);else if(b)sellBiz(b);else S.W=0}}
function ownerYear(){const L=S.life;if(!L)return;for(const k in L.biz){const b=BIZ[k],g=k==='soft'?(R()<.25?rf(.8,3):rf(-.6,.25)):gs()*b.s;L.biz[k]=Math.max(b.c*.05,L.biz[k]*(1+g));if(Math.abs(g)>.18)news(`${b.n} שלך ${g>0?'עלה':'ירד'} ב-${Math.round(Math.abs(g)*100)}% השנה.`,g>0?'good':'bad')}L.kids.forEach(k=>k.age++);if(L.mate&&L.mate.age)L.mate.age++}

/* ---------- לולאות ---------- */
function lifeWeek(c){const w=S.week;if(w>=YR)return;const p=promOpen(c,'price');if(p&&c.price>p.v)promEnd(c,p,0);
 if(R()<.05&&!has(c,'yth')&&c.yth.length){const y=[...c.yth].sort((a,b)=>b.p-a.p)[ri(0,Math.min(2,c.yth.length-1))],o=pick(S.T.filter(t=>!club(t.id)&&t.r>S.T[c.id].r-2&&t.r<S.T[c.id].r+14).concat(S.T[nemOf(c)]));riv(o.id);add(c,'yth',{y:y.id,o:o.id,v:boyVal(y)*(y.lock?rf(1,1.8):rf(.35,.8))},3)}
 if(c===cur()&&R()<.11&&!has(c,'life')){const L=S.life,k=pick([...(L.mate?['clash','idea']:['meet','meet','meet','meet']),...(L.kids.some(k=>k.age>=5)?['class']:[]),...(L.kids.some(k=>k.age>=1&&!k.fm)?['first','first']:[]),...(L.kids.some(k=>k.age<4)?['night']:[]),...(Object.keys(L.lux).length?['papa']:[]),...(L.joy<28?['burn','burn','burn']:[]),'deal','give']);add(c,'life',{k,...(k==='meet'?{l:people()}:k==='deal'?{v:Math.max(.005,S.W*.06)}:{})},3)}}
function yearClub(c,r){r.prom=[];for(const p of c.prom)if(!p.r){if(p.k==='price'||p.k==='keep')promEnd(c,p,1);else if(p.k==='rise'&&(r.up||(S.T[c.id].t===1&&r.eu&&!r.dn)))promEnd(c,p,1);else if(p.by<=S.season)promEnd(c,p,0)}
 r.prom=c.prom.filter(p=>p.s===S.season).map(p=>[p.t,p.r>0]);c.prom=c.prom.filter(p=>!p.r||p.s>S.season-4);
 for(const p of c.P){const s=c.rec.ap=c.rec.ap||{};if(p.ap){const x=s[p.id]||(s[p.id]={n:p.n,g:0});x.g+=p.ap}}for(const k of['sc','ap'])c.rec[k]=Object.fromEntries(Object.entries(c.rec[k]||{}).sort((a,b)=>b[1].g-a[1].g).slice(0,25))}
function lview(i,c){const d=i.d,L=S.life;
 if(i.t==='yth'){const y=c.yth.find(x=>x.id===d.y);if(!y)return{t:'ההצעה פגה',d:'הנער כבר לא באקדמיה.',o:[['סגור','',()=>'']]};const e=boyEst(c,y);return{rv:d.o,t:`רוצים לקחת את ${y.n} בן ה-${y.age}`,d:`${TN(d.o)} ${y.lock?'מציעה':'מציעה פיצוי של'} ${fm(d.v)}. הסקאוטים מעריכים פוטנציאל של ${e[0]} עד ${e[1]}, והקבוצה שלך ברמה ${Math.round(clubR(c))}.${y.lock?'':' אין לו חוזה נוער, אז הוא יכול לעזוב.'}`,o:[['למכור',fm(d.v),()=>{boySell(c,y,d.v);return`${y.n} עזב. נקווה שלא תתחרט.`}],['לשכנע אותו להישאר','חוזה נוער, '+fm(boyCost(c)*.6),()=>{pay(c,boyCost(c)*.6/sz(c));y.lock=1;return`${y.n} נשאר בבית.`}],...(y.lock?[]:[['לסמוך על הנאמנות שלו','סיכוי שיעזוב בחינם',()=>{if(R()<.4){c.yth=c.yth.filter(x=>x!==y);c.exy.push({n:y.n,p:y.p,age:y.age,v:0});return`${y.n} עזב בחינם.`}return'"אני אוהד מגיל חמש," הוא אמר ונשאר.'}]])]}}
 switch(d.k){
 case'meet':return{t:'ערב התרמה, שולחן 7',d:'הכירו לך כמה אנשים. עם מי להמשיך לדבר?',pp:d.l.every(x=>x.f)?d.l:null,o:[...d.l.map(x=>Array.isArray(x)?mateFix({n:x[0],w:x[1]}):x).map(x=>[x.n,`${x.w}, ${TRT[x.tr].n[x.g==='f'?0:1]}`,()=>L.mate?'כבר יש לך מישהו בבית.':pair(x)]),['לחזור לעבודה','הקבוצה קודמת לכול',()=>'יצאת מוקדם. הדוחות חיכו.']]};
 case'clash':if(!L.mate)break;return{t:'יום הולדת בשעת המשחק',d:`יום ההולדת של ${L.mate.n} נופל בדיוק כשהקבוצה עולה לדשא.`,o:[['לחגוג יחד','הקהל ישים לב לכיסא הריק',()=>{love(15);joy(5);mo(c,-2.5);return'הטלפון רטט כל הערב. לא ענית.'}],['ללכת למשחק','הקרבה תיפגע',()=>{love(-15);mo(c,1.5);return'הכיסא שלך היה מלא. הבית פחות.'}],['גם וגם, במסוק',fm(liv()*3),()=>{S.W-=Math.min(S.W,liv()*3);love(6);joy(3);return'הגעת לשניהם באיחור של עשר דקות.'}]]};
 case'idea':if(!L.mate)break;return{t:`ל${L.mate.n} יש רעיון`,d:'להקים ביציע אזור למשפחות, עם פינת ילדים ומחיר מוזל.',o:[['להקים יחד',fm(sz(c)*.02),()=>{pay(c,.02);love(14);joy(4);mo(c,5);c.base*=1.01;return`${L.mate.n} גזרה את הסרט, והקהל הריע.`.replace('גזרה',L.mate.g==='m'?'גזר':'גזרה')}],['"בוא נפריד בין הבית לעבודה"','הקרבה תיפגע',()=>{love(-9);return'ארוחת הערב הייתה שקטה.'}]]};
 case'first':{const k=L.kids.find(k=>k.age>=1&&!k.fm);if(!k)break;return{t:`המשחק הראשון של ${k.n}`,d:'אוזניות נגד רעש, צעיף גדול מדי, והרבה התרגשות.',o:[['לעלות יחד לדשא לפני השריקה','הקהל יתמוגג',()=>{k.fm=1;joy(12);love(6);mo(c,4);return`${k.n} בעט בכדור. שלושים אלף איש חגגו.`.replace('בעט',k.g==='f'?'בעטה':'בעט')}],['לשבת בשקט ביציע','רגע משפחתי',()=>{k.fm=1;joy(9);love(9);return'נרדמתם יחד בדקה 60.'}]]}}
 case'night':{const k=L.kids.find(k=>k.age<4);if(!k)break;return{t:'לילה בלי שינה',d:`${k.n} עם חום, ומחר בבוקר יש ישיבת הנהלה.`,o:[['להישאר בבית','המאמן יסתדר לבד',()=>{love(12);joy(3);return'עד הבוקר החום ירד.'}],['לישיבה עם שקיות מתחת לעיניים','הקרבה תיפגע',()=>{love(-8);joy(-4);rl(c,2);return'חתמת על משהו. לא ברור על מה.'}]]}}
 case'class':{const k=L.kids.find(k=>k.age>=5);if(!k)break;return{t:`הכיתה של ${k.n} באצטדיון`,d:'ביקשו ממך סיור לכל הכיתה, כולל חדר ההלבשה.',o:[['לארגן יום שלם',fm(sz(c)*.002),()=>{pay(c,.002);joy(9);love(4);mo(c,2);return'שלושים ילדים בעטו פנדלים לקפטן.'}],['אולי בשנה הבאה','',()=>{joy(-5);return'האכזבה בבית הייתה גדולה.'}]]}}
 case'papa':return{t:'צלמים תפסו אותך נהנה',d:c.mood<45?'בזמן שהקהל זועם, פורסמו תמונות שלך בחופשה.':'תמונות שלך נהנה מהחיים עלו לכל האתרים.',o:[['להזמין אוהדים להצטרף בפעם הבאה',fm(liv()*2),()=>{S.W-=Math.min(S.W,liv()*2);mo(c,5);return'עשרה אוהדים זכו ביום איתך.'}],['"מותר לי ליהנות"','',()=>{joy(4);mo(c,c.mood<45?-6:-1);return'הציטוט הפך לשיר ביציע. לא שיר יפה.'}]]};
 case'burn':return{t:'הרופא ביקש שתאט',d:'אתה ישן ארבע שעות בלילה וכל שיחה נגמרת בצעקות.',o:[['לקחת שבוע חופש',fm(liv()*2),()=>{S.W-=Math.min(S.W,liv()*2);joy(25);love(8);return'ישנת. באמת ישנת.'}],['להמשיך כרגיל','המשא ומתן שלך ייפגע',()=>{joy(-8);rl(c,-4);return'נרדמת באמצע ישיבת הנהלה.'}]]};
 case'deal':return{t:'חבר ותיק מציע השקעה',d:`הוא מחפש ${fm(d.v)} למיזם חדש. "הזדמנות של פעם בחיים", לדבריו.`,o:[['להשקיע',fm(d.v),()=>{const v=Math.min(S.W,d.v);S.W-=v;if(R()<.45){S.W+=v*2.4;return`המיזם הצליח. חזרו אליך ${fm(v*2.4)}.`}return'המיזם קרס. החבר לא עונה.'}],['לסרב','',()=>'הוא נעלב, ויתגבר.']]};
 case'give':return{t:'בית החולים לילדים פנה אליך',d:'הם מבקשים תרומה לאגף חדש.',o:[['לתרום ביד רחבה',fm(liv()*12),()=>{S.W-=Math.min(S.W,liv()*12);joy(8);mo(c,6);return'האגף ייקרא על שם המועדון.'}],['תרומה קטנה',fm(liv()*3),()=>{S.W-=Math.min(S.W,liv()*3);joy(3);mo(c,2);return'הם הודו לך בחום.'}],['לא הפעם','',()=>'שלחת מכתב מנומס.']]}}
 return{t:'זה כבר הסתדר',d:'',o:[['סגור','',()=>'']]}}
Object.assign(ACH,{word:['מילה זו מילה','עמידה בהבטחה לקהל',()=>S.kept],city:['ראש העיר השני','חמישה פרויקטים סביב האצטדיון',()=>S.my.some(c=>Object.keys(c.city||{}).length>=5)],fam:['לא רק כדורגל','הקמת משפחה',()=>S.life&&S.life.kids.length],lux:['החיים הטובים','יאכטה ומטוס פרטי',()=>S.life&&S.life.lux.yacht&&S.life.lux.jet],flair:['עין של נץ','רווח של פי שלושה על שחקן',()=>S.my.some(c=>c.rec&&c.rec.good&&c.rec.good.a>0&&c.rec.good.b>=c.rec.good.a*3)]});

/* ---------- שמירה דחוסה: מסמך בענן מוגבל ל-256KB ---------- */
const PK=['id','n','pos','age','o','p','w','y','m','tm'];
function squash(s){return JSON.stringify({...s,z:1,RP:(s.RP||[]).map(p=>PK.map(k=>p[k])),T:s.T.map(({id,n,c,t,r,b,k,s,...x})=>[n,c,t,r,b,k.a,k.b,k.p,s,...(Object.keys(x).length?[x]:[])])},(k,v)=>typeof v==='number'&&v%1?+v.toPrecision(6):v)}
function expand(j){const s=JSON.parse(j);if(!s.z)return s;delete s.z;s.RP=s.RP.map(a=>({nat:'',g:0,ap:0,inj:0,real:1,...Object.fromEntries(PK.map((k,i)=>[k,a[i]]))}));s.T=s.T.map(([n,c,t,r,b,a,b2,p,q,x],id)=>({id,n,c,t,r,b,k:{a,b:b2,p:p??undefined},s:q,...x}));return s}
