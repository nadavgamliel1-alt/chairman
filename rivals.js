// בעלים יריבים (בדויים), מכרזים, השאלות ויום אחרון לחלון ההעברות.
const RTY={ // mx: כמה הוא מוכן לשלם במכרז ביחס למחיר המבוקש
miser:{n:'הקמצן',d:'סופר כל שקל. פורש ממכרזים מוקדם, אבל דורש ממך מחיר מלא.',mx:[.82,1.12],r0:-5},
gambler:{n:'המהמר',d:'מציע סכומים מטורפים ואוהב התערבויות.',mx:[1,1.65],r0:5},
peacock:{n:'השחצן',d:'חי בשביל הכותרות. יעקוץ אותך בכל ראיון.',mx:[1.05,1.45],r0:-10},
shark:{n:'הכריש',d:'מדבר עם השחקנים שלך מאחורי הגב.',mx:[1.1,1.42],r0:-10},
gent:{n:"הג'נטלמן",d:'הוגן, זוכר טובות ומחזיר אותן.',mx:[.95,1.25],r0:15}};
function riv(id){S.riv=S.riv||{};if(!S.riv[id]){const t=pick(Object.keys(RTY));S.riv[id]={n:S.wn&&S.wn[id]||mkName(S.T[id].c),t,rel:RTY[t].r0,mem:[],h:[0,0,0],f:ri(1,99999)}}return S.riv[id]}
const relK=id=>{const r=id!=null&&S.riv&&S.riv[id];return r?1-r.rel/400+(r.t==='miser'?.05:0):1};
const feeOf=m=>m.fee*relK(m.from)*dif().f;
const rr=(id,v,mem)=>{const r=riv(id);r.rel=clamp(r.rel+v,-100,100);if(mem){r.mem.unshift({s:S.season,w:S.week,m:mem});r.mem.length=Math.min(5,r.mem.length)}};
const relW=v=>v<=-60?'אויב':v<=-25?'עוין':v<15?'קריר':v<45?'מכבד':'בן ברית';
/* היריב הגדול: מאותה עיר אם יש, אחרת הקרוב ברמה */
function nemOf(c){const t=S.T[c.id],ok=x=>x&&x.c===t.c&&x.t===t.t&&!club(x.id);if(c.nem!=null&&ok(S.T[c.nem]))return c.nem;const l=S.T.filter(ok),w=t.n.split(' ').slice(1).join(' '),same=w.length>2?l.filter(x=>x.n.split(' ').slice(1).join(' ')===w):[];
 c.nem=(same.length?same:l).sort((a,b)=>Math.abs(a.r-tr(c.id))-Math.abs(b.r-tr(c.id)))[0].id;rr(c.nem,-20);return c.nem}
function rivInit(c){c.lo=c.lo||[];nemOf(c)}

/* ---------- אחרי משחק מול בעלים יריב ---------- */
function rivMatch(c,op,won,lost,f,a){if(club(op))return;const nem=c.nem===op,r=nem||(S.riv&&S.riv[op])?riv(op):null;if(!r)return;r.h[won?0:lost?2:1]++;
 if(nem){mo(c,won?4:lost?-4:0);if(won){rr(op,-4,`ניצחת אותו ${f}:${a}`);S.beat=1}else if(lost)rr(op,2,`הוא ניצח אותך ${a}:${f}`)}
 const b=c.bet;if(b&&b.o===op){c.bet=null;if(won){if(b.v)S.W+=b.v;else mo(c,8);rr(op,-5,'הפסיד לך בהתערבות');news(b.v?`${r.n} הפסיד בהתערבות ושילם לך ${fm(b.v)}.`:`${r.n} הצטלם עם החולצה של ${TN(c.id)}. הקהל חוגג.`,'good',c.id)}else if(lost){if(b.v)S.W-=Math.min(S.W,b.v);else mo(c,-8);rr(op,4,'ניצח אותך בהתערבות');news(b.v?`הפסדת בהתערבות ל${r.n}: ${fm(b.v)} מהכיס שלך.`:`הצטלמת עם החולצה של ${TN(op)}. הקהל לא סולח.`,'bad',c.id)}else news(`תיקו מול ${TN(op)}. ההתערבות עם ${r.n} בוטלה.`,'',c.id)}}

/* ---------- מה היריבים עושים כל שבוע ---------- */
function rivWeek(c){if(S.week>=YR)return;const nem=nemOf(c),nx=myMatches(S.week+1,c.id).find(m=>m.c==='L');
 if(nx&&!c.bet&&!has(c,'bet')){const o=nx.h===c.id?nx.a:nx.h;if(!club(o)&&(o===nem?R()<.8:S.riv&&S.riv[o]&&S.riv[o].t==='gambler'&&R()<.4))add(c,'bet',{o},2)}
 if(S.week===3||S.week===22){const p=c.mk.filter(p=>p.from!=null&&!p.ct&&p.o>=S.T[c.id].r-1&&p.o-c.rep<9&&p.fee*.65<c.cash).sort((a,b)=>b.o-a.o)[0];if(p)add(c,'dead',{p:p.id,v:p.fee*.65},2)}
 if(R()>.13||has(c,'riv'))return;
 const ids=[nem,...S.T.filter(t=>t.id!==c.id&&!club(t.id)&&t.c===S.T[c.id].c&&t.t===S.T[c.id].t).map(t=>t.id)],o=pickW(ids,id=>(id===nem?8:0)+.4+Math.abs((S.riv&&S.riv[id]||{rel:0}).rel)/20),r=riv(o);
 const k=r.rel>35&&R()<.6?'favour':r.rel<-20&&R()<(r.t==='shark'?.8:.4)?'tamper':r.t==='gent'||(r.rel>10&&R()<.5)?'joint':'taunt',d={o,k};
 if(k==='tamper')d.p=pickW(c.P.filter(p=>!p.loan),p=>Math.pow(Math.max(1,p.o-30),2)).id;
 if(k==='favour'){const l=realOf(o).filter(p=>p.o-c.rep<9),p=l.length&&R()<.6?offerReal(c,pick(l)):{...mkP(pick('DMF'),S.T[c.id].r+rf(0,4),S.T[c.id]),from:o};if(!mk(c,p.id)){p.fee=valOf(p)*1.2;c.mk.push(p)}d.p=p.id;d.v=valOf(p)*.75}
 if(k==='taunt')d.x=pick({miser:['"הוא מבזבז כסף כאילו מדפיסים אותו במרתף."','"אצלנו בונים מועדון. אצלו קונים כותרות."'],gambler:['"אני שם את הבית שלי שהם יקרסו עד האביב."','"אין לו אומץ להתערב איתי על כלום."'],peacock:['"הוא בעלים? חשבתי שהוא מוכר כרטיסים."','"כשהוא ייקח גביע, אני אעשה לו מסיבה. קטנה."'],shark:['"חצי מהסגל שלו כבר התקשר אליי."','"יש לו כמה שחקנים טובים. בינתיים."'],gent:['"אני מאחל להם הצלחה."']}[r.t]);
 add(c,'riv',d,3)}
function rview(i,c){const d=i.d,r=riv(d.o??c.nem),T=TN(d.o??c.nem);
 if(i.t==='dead'){const p=mk(c,d.p);return p?{t:'יום אחרון לחלון: עסקה של הרגע האחרון',d:`${TN(p.from)} חייבת למכור הלילה. המחיר ירד ב-35%.`,pl:[{...p,fee:d.v}],hot:1,o:[['לחתום לפני חצות',fm(d.v),()=>{const e=noBuy(c,p,d.v);if(e)return{keep:1,m:e};sign(c,p,d.v);return`${p.n} חתם בדקה התשעים.`}],['לוותר','החלון נסגר',()=>'החלון נסגר בלי העסקה.']]}:{t:'העסקה ירדה מהפרק',d:'השחקן כבר לא זמין.',o:[['סגור','',()=>'']]}}
 if(i.t==='bet'){const s=Math.max(.002,S.W*.01),b=Math.max(.01,S.W*.05);return{rv:d.o,t:`${r.n} מציע התערבות`,d:`בשבוע הבא אתם נפגשים. מאזן ביניכם: ${r.h[0]} ניצחונות שלך, ${r.h[2]} שלו.`,o:[['התערבות של כבוד','המפסיד מצטלם בחולצה של השני',()=>{c.bet={o:d.o};return'לחצתם ידיים.'}],['סכום קטן מהכיס',fm(s),()=>{c.bet={o:d.o,v:s};return'ההתערבות נסגרה.'}],['ללכת על הרבה',fm(b),()=>{c.bet={o:d.o,v:b};return'העיתונים כבר כותבים על זה.'}],['לא מתערבים','הוא יספר לכולם',()=>{if(r.t==='gambler'||r.t==='peacock')mo(c,-2);return'סירבת להתערבות.'}]]}}
 if(d.k==='taunt')return{rv:d.o,t:`${r.n} עוקץ אותך בתקשורת`,d:`הבעלים של ${T} אמר עליך: ${d.x}`,o:[['לעקוץ בחזרה','הקהל יאהב, הוא לא',()=>{mo(c,4);rr(d.o,-12,'עקצת אותו בחזרה בתקשורת');return'הציטוט שלך פתח את מהדורת הספורט.'}],['לענות על המגרש','השחקנים מקבלים דחיפה',()=>{pm(c,4);rr(d.o,-2);return'תלית את הכתבה בחדר ההלבשה.'}],['להזמין אותו לקפה','הקהל מתבלבל',()=>{const g=R()<(r.t==='peacock'?.4:.65);mo(c,-1);rr(d.o,g?16:-6,g?'שתיתם קפה וסגרתם עניינים':'סירב לקפה שלך');return g?'מתברר שאפשר לדבר איתו.':'הוא לא הגיע.'}]]};
 if(d.k==='joint')return{rv:d.o,t:`${r.n} מציע שיתוף פעולה`,d:`טורניר נוער משותף ל${TN(c.id)} ול${T}, חצי חצי בהוצאות.`,o:[['להצטרף','-'+eu(c,.03)+', הצעירים מתקדמים',()=>{pay(c,.03);c.P.filter(p=>p.age<=21).forEach(p=>p.p=Math.min(95,p.p+1));rr(d.o,14,'ארגנתם יחד טורניר נוער');return'טורניר מוצלח. יש לך חבר חדש בליגה.'}],['לסרב בנימוס','',()=>{rr(d.o,-3);return'סירבת.'}]]};
 if(d.k==='favour'){const p=mk(c,d.p);if(!p)return{t:'ההצעה פגה',d:'השחקן כבר לא זמין.',o:[['סגור','',()=>'']]};return{rv:d.o,t:`${r.n} מחזיר לך טובה`,d:`הוא מוכן למכור לך שחקן ב-25% מתחת לשווי, בלי מכרז.`,pl:[{...p,fee:d.v}],o:[['לקחת',fm(d.v),()=>{const e=noBuy(c,p,d.v);if(e)return{keep:1,m:e};sign(c,p,d.v);rr(d.o,-8,'מכר לך שחקן בזול');return`${p.n} שלך.`}],['לא צריך, תודה','הטובה נשמרת',()=>'הודית לו.']]}}
 if(d.k==='tamper'){const p=P(c,d.p);if(!p)return{t:'השמועה התפוגגה',d:'השחקן כבר לא בסגל.',o:[['סגור','',()=>'']]};return{rv:d.o,t:`${r.n} לוחש לשחקן שלך`,d:`לפי השמועות הוא נפגש בסתר עם הסוכן של ${p.n}, והשחקן התחיל להסתובב.`,o:[['להתלונן בהתאחדות','הימור',()=>{rr(d.o,-14,'התלוננת עליו בהתאחדות');if(R()<.55){pay(c,-.06);return'ההתאחדות קנסה אותו לטובתך.'}p.m-=10;return'אין מספיק הוכחות. התיק נסגר.'}],['להעלות לשחקן את השכר',fm(p.w*.15)+' לשנה',()=>{p.w*=1.15;p.m=clamp(p.m+20,0,100);return'הוא נישק את הסמל.'}],['להתעלם','השחקן ייפגע',()=>{p.m=clamp(p.m-22,5,100);return'השחקן נראה מוטרד באימונים.'}]]}}
 return{t:'',d:'',o:[['סגור','',()=>'']]}}

/* ---------- יוזמות שלך מול יריב ---------- */
function rivAct(c,id,k){const r=riv(id),now=S.season*100+S.week;if(r.last===now)return'כבר פעלת מולו השבוע.';r.last=now;
 if(k==='din'){led(c,'misc',-sz(c)*.002);const g=R()<({peacock:.5,shark:.45,miser:.6,gambler:.75,gent:.92}[r.t]+r.rel/300);rr(id,g?ri(7,13):-4,g?'ארוחת ערב מוצלחת':'ארוחת ערב שנגמרה בצעקות');return g?`${r.n} צחק מהבדיחות שלך.`:'הוא קם באמצע המנה העיקרית.'}
 if(k==='jab'){mo(c,2.5);rr(id,-11,'עקצת אותו בראיון');if(r.t==='gent')mo(c,-2);return'הכותרת כבר בחוץ. הקהל שלך נהנה.'}}

/* ---------- רכש: בדיקות, השאלה, מכרז ---------- */
function noBuy(c,m,fee){if(noBuyS(c))return'בתרחיש הזה לא קונים שחקנים. רק מי שגדל אצלך.';if(!m||(m.real&&!realBy(m.n)))return'השחקן כבר לא זמין.';if(m.o-c.rep>20)return'הוא לא מוכן לרדת לרמה הזאת, בשום מחיר.';if(!winOpen())return'חלון ההעברות סגור.';if(c.ban>=S.season)return'המועדון תחת איסור העברות העונה.';if(c.P.length>=30)return'הסגל מלא (30 שחקנים).';const r=m.from!=null&&S.riv&&S.riv[m.from];if(r&&r.rel<=-60)return`${r.n} לא מוכן למכור לך שום דבר. קודם תשפר איתו את היחסים.`;if(fee>c.cash)return'אין מספיק מזומן בקופת המועדון.';return''}
const loanFee=m=>valOf(m)*.1;
function loanIn(c,id){const m=mk(c,id),v=m?loanFee(m):0,e=noBuy(c,m,v);if(e)return{ok:0,m:e};if(m.o-c.rep>9)return{ok:0,m:'הוא מעדיף השאלה למועדון חזק יותר.'};const{from,fee,tries,ct,ln,nx,...p}=m;if(p.real)S.RP=S.RP.filter(x=>x.n!==p.n);c.P.push({...p,y:1,m:72,loan:from??-1});c.mk=c.mk.filter(x=>x!==m);led(c,'tout',-v);c.bud.tr-=v;dropReq(c,id,6);news(`${p.n} הושאל ל${TN(c.id)} עד הקיץ.`,'good',c.id);return{ok:1,m:`${p.n} אצלך עד הקיץ.`}}
function dropReq(c,id,v){S.inbox=S.inbox.filter(i=>{if(i.t==='req'&&i.c===c.id&&i.d.l.includes(id)){if(v)rl(c,v);return false}return true})}
function loanOut(c,p){if(!winOpen())return'חלון ההעברות סגור.';const L=S.T.filter(t=>!club(t.id)&&Math.abs(t.r-p.o)<4);const t=pick(L.length?L:S.T.filter(t=>!club(t.id)));c.P=c.P.filter(x=>x!==p);c.lo.push({...p,at:t.id});fill(c);news(`${p.n} הושאל ל${t.n} עד הקיץ.`,'',c.id);return`${p.n} יצא להשאלה ב${t.n}.`}
function loansBack(c){c.P=c.P.filter(p=>{if(p.loan==null)return true;const x={...p};if(lendBack(c,p))return false;delete x.loan;if(p.loan>=0&&!club(p.loan))toWorld(x,p.loan);else toWorld(x);return false});for(const p of c.lo){delete p.at;if(p.sb)delete p.sb;else if(p.age<=23)p.o=Math.min(p.p,p.o+ri(0,2));p.m=65;c.P.push(p)}c.lo=[]}
const contested=(c,m)=>m.ct??(m.ct=m.o>=c.rep+3||(m.real?R()<.6:R()<.22));

/* הצעה אחת: קובעים תקרה, ומשלמים רק קצת מעל המתחרה השני. מי שהפסיד מקבל הזדמנות אחת להשוות, ביוקר. */
const sweet=a=>1+(a.com?.07:0)+(a.so?.08:0)+(a.wg?.1:0);
function bidders(c,o,not,n){const nem=c.nem,L=S.T.filter(t=>t.id!==c.id&&t.id!==not&&!club(t.id)&&t.r>o-7&&t.r<o+8),out=[];if(nem!=null&&nem!==not&&S.T[nem].r>o-10&&R()<.5)out.push(nem);const foes=L.filter(t=>S.riv&&S.riv[t.id]&&S.riv[t.id].rel<-20);if(foes.length&&R()<.5)out.push(pick(foes).id);while(out.length<n&&L.length>out.length)out.push(pick(L).id);return[...new Set(out)].slice(0,3)}
function auStart(c,id){const m=mk(c,id),e=noBuy(c,m,0)||agBusy(m);if(e)return e;const f=feeOf(m);if(f*.9>c.cash)return'אין בקופה מספיק מזומן אפילו להצעה ראשונה.';
 const b=bidders(c,m.o,m.from,ri(1,3)).map(t=>{const r=riv(t),x=RTY[r.t].mx,k=f*(r.rel<-30?.95:.82),max=k*rf(...x);return{t,max,lo:k*x[0],hi:k*x[1],cur:Math.min(max,f*rf(.86,1.02)),in:1}});
 S.auc={c:c.id,m:id,n:m.n,fee:0,b,min:f*.9,v:Math.min(f,c.cash),log:[]};
 for(const x of b)if(riv(x.t).rel>40&&R()<.4)x.in=0
 return''}
const auF=a=>a.min/.9,auCost=(a,fee)=>fee*(a.com?1.1:1),auMax=(a,c)=>c.cash/(a.com?1.1:1);
/* הסיכוי האמיתי לנצח בתקרה הזאת, לפי הטווח של כל מתחרה */
const auOdds=a=>a.b.filter(x=>x.in).reduce((q,x)=>{const lo=x.lo??x.max*.85,hi=x.hi??x.max*1.15;return q*clamp((a.v*sweet(a)-lo)/Math.max(1e-9,hi-lo),0,1)},1);
function auGo(){const a=S.auc,c=club(a.c);a.v=clamp(a.v,a.min,Math.max(a.min,auMax(a,c)));if(auCost(a,a.v)>c.cash*1.0001)return'אין מספיק מזומן להצעה הזאת.';const L=a.b.filter(x=>x.in).sort((x,y)=>y.max-x.max),t=L[0],me=a.v*sweet(a);
 if(!t||me>=t.max){a.fee=t?clamp(t.max*1.02/sweet(a),a.min,a.v):a.min;return auEnd(1)}
 for(const x of L.slice(1))x.in=0;t.cur=clamp(Math.max(me,L[1]?L[1].max:0)*1.03,Math.min(a.min,t.max),t.max);a.need=Math.max(a.min,t.max*1.08/sweet(a));return''}
function auMatch(){const a=S.auc;if(auCost(a,a.need)>club(a.c).cash)return'אין מספיק מזומן להצעה הזאת.';a.fee=a.v=a.need;return auEnd(1)}
function auAsk(t){const a=S.auc,x=a.b.find(x=>x.t===t),r=riv(t);x.ask=1;if(R()<clamp(.12+r.rel/110+nego(),.03,.85)){x.in=0;rr(t,-12,`פרש לבקשתך מהמכרז על ${a.n}`);return`${r.n} הסכים לפרוש. עכשיו אתה חייב לו.`}rr(t,-3);for(const k of['max','lo','hi'])if(x[k])x[k]*=1.04;return`${r.n} צחק וסירב.`}
function auEnd(win,why){const a=S.auc,c=club(a.c),m=mk(c,a.m);S.auc=null;
 if(win){dealNew(c,m,a.fee,'new',{com:a.com,so:a.so,wg:a.wg});S.aw=(S.aw||0)+1;a.b.forEach(x=>rr(x.t,-7,`לקחת לו את ${a.n} במכרז`));checkAch();return{win:1,m:`זכית! המחיר: ${fm(a.fee)}${a.v>a.fee*1.02?`, ${fm(a.v-a.fee)} פחות מהתקרה שלך`:''}. עכשיו סוגרים חוזה.`}}
 const w=a.b.filter(x=>x.in).sort((x,y)=>y.cur-x.cur)[0];c.mk=c.mk.filter(x=>x!==m);dropReq(c,a.m,-3);if(!w)return{m:'המכרז בוטל.'};const p=realBy(a.n);if(p){p.tm=w.t;p.y=4}const t=S.T[w.t];if(m&&m.o>t.r)t.r+=(m.o-t.r)*.08;rr(w.t,3,`לקח לך את ${a.n} במכרז`);news(`${a.n} נחטף על ידי ${riv(w.t).n}, הבעלים של ${TN(w.t)}, תמורת ${fm(w.cur)}.`,'bad',c.id);return{m:`${why||''}${a.n} הלך ל${TN(w.t)} תמורת ${fm(w.cur)}.`}}
/* מכרז על שחקן שלך: המחיר נקבע לפי המציע השני */
function sellAuc(c,p,b,v){const L=[...new Set([b,...bidders(c,p.o,b,3)])].map(t=>({t,x:Math.min(t===b?Math.max(v,buyLeft(t)):buyLeft(t),t===b?v*rf(.95,1.2):valOf(p)*satOf(c)*rf(...RTY[riv(t).t].mx))})).filter(x=>x.t===b||x.x>v*.5).sort((x,y)=>y.x-x.x),pr=L[1]?Math.min(L[0].x,L[1].x*1.03):L[0].x*.85;sellP(c,p.id,pr,L[0].t);rr(L[0].t,5,`קנה ממך את ${p.n} במכרז`);return`${L.length===1?'רק מועדון אחד הגיע למכרז.':L.length+' מועדונים התחרו.'} ${riv(L[0].t).n} מ${TN(L[0].t)} ניצח: ${fm(pr)}${pr<v?', פחות מההצעה המקורית':''}.`}
Object.assign(ACH,{derby:['שקט, הוא מפסיד','ניצחון על היריב הגדול',()=>S.beat],gavel:['הפטיש ירד','ניצחון במכרז על שחקן',()=>S.aw],ally:['ידידות מופלאה','ברית עם בעלים יריב',()=>Object.values(S.riv||{}).some(r=>r.rel>=45)]});
