// ערב סגירת החלון: שעתיים, הרבה טלפונים, ואי אפשר לענות לכולם. בלי נגיעה במסך.
/* S.dnt: {c מועדון, m דקות שנשארו, q שיחות מצלצלות {i,k,x, ...}, nx כמה עוד יגיעו, log מה קרה} */
const DNM=120,DNC={
bid:{t:(c,q)=>`${TN(q.b)}: על ${P(c,q.p).n}`,go:(c,q)=>!!P(c,q.p),d:(c,q)=>`מנהל הרכש שם נשמע לא רגוע. ${fm(q.v)} על השולחן, ${Math.round(q.v/valOf(P(c,q.p))*100)}% מהשווי. אצלך הוא ${opin(c,P(c,q.p))}.`,o:[
 ['למכור',15,(c,q)=>fm(q.v)+' לקופה',(c,q)=>dnSell(c,q,q.v)],
 ['לדרוש 20% יותר',20,()=>'חצי סיכוי. אולי ינתקו',(c,q)=>R()<.5?dnSell(c,q,q.v*1.2):'"יש לנו עוד שם ברשימה." הקו נותק.'],
 ['הוא לא למכירה',5,()=>'השחקן ישמע על זה',(c,q)=>{const p=P(c,q.p);p.m=clamp(p.m+(p.m>55?5:-5),5,100);return`${p.n} נשאר.`}]]},
star:{t:(c,q)=>`${TN(q.f)} רוצה למכור הלילה`,go:(c,q)=>dnW(q),d:(c,q)=>{const p=realBy(q.n);return`${p.n}, ${PNM[p.pos]}, גיל ${p.age}, רמה ${p.o}, ${tyN(p)}. הם צריכים לפנות מקום בסגל עד חצות ומבקשים ${fm(q.v)}, ${Math.round((1-q.v/valOf(p))*100)}% מתחת לשווי. ${c.mgr?`${c.mgr.n}: "${opin(c,p)}."`:''}`},o:[
 ['לסגור מיד',25,(c,q)=>fm(q.v)+', בדיקות רפואיות בלילה',(c,q)=>dnBuy(c,q,q.v)],
 ['להציע 15% פחות',30,(c,q)=>fm(q.v*.85)+', סיכוי בינוני',(c,q)=>R()<.45?dnBuy(c,q,q.v*.85):'הם מכרו אותו למישהו אחר בזמן שחיכית לתשובה.'],
 ['לוותר',5,()=>'',()=>'מישהו אחר יעשה איתו עסקה.']]},
air:{t:(c,q)=>`${q.n} בדרך לשדה התעופה`,go:(c,q)=>dnW(q),d:(c,q)=>{const p=realBy(q.n);return`${PNM[p.pos]}, רמה ${p.o}, גיל ${p.age}. ${TN(q.b)} כבר שלחה לו מטוס. הנהג שלו הוא אוהד שלך, והוא נוסע לאט בכוונה.`},o:[
 ['להציע יותר מהם',25,(c,q)=>fm(q.v*1.15)+', הוא מסתובב',(c,q)=>dnBuy(c,q,q.v*1.15)],
 ['לדבר איתו אישית',20,(c,q)=>fm(q.v)+', 4 סיכויים מ-10',(c,q)=>R()<.4+(c.mood-50)/300?dnBuy(c,q,q.v):`${q.n} שמע אותך עד הסוף, הודה בנימוס, ועלה למטוס.`],
 ['לתת לו לטוס',5,()=>'',(c,q)=>{const p=realBy(q.n);if(p)p.tm=q.b;return'מהחלון ראית מטוס. כנראה לא שלו.'}]]},
loan:{t:(c,q)=>`${TN(q.f)}: צעיר להשאלה`,go:(c,q)=>dnW(q),d:(c,q)=>{const p=realBy(q.n);return`${p.n}, ${PNM[p.pos]}, גיל ${p.age}, רמה ${p.o}. הם רוצים שישחק, ולא אכפת להם איפה.`},o:[
 ['לקחת אותו',10,(c,q)=>fm(valOf(realBy(q.n))*.06)+' ושכר, עד הקיץ',(c,q)=>{const p=realBy(q.n),v=valOf(p)*.06;if(c.P.length>=30)return'הסגל מלא. הוא חיכה על הקו ואז ניתק.';if(v>c.cash)return'אין מספיק בקופה.';const m=offerReal(c,p);c.mk=c.mk.filter(x=>x!==m);const{fee,ln,tries,ct,nx,...z}=m;c.P.push({...z,loan:p.tm,m:75,y:1});S.RP=S.RP.filter(x=>x!==p);led(c,'tout',-v);news(`${p.n} הושאל ל${TN(c.id)} עד הקיץ.`,'good',c.id);return`${p.n} מגיע בבוקר, עם אמא.`}],
 ['לא תודה',5,()=>'',()=>'הוא ימצא מקום אחר.']]},
rage:{t:(c,q)=>`הסוכן של ${P(c,q.p).n}`,go:(c,q)=>!!P(c,q.p),d:(c,q)=>`"או שמשדרגים לו את החוזה עכשיו, או שאני מוציא אותו הלילה." ברקע שומעים אותו אומר לסוכן להירגע.`,o:[
 ['לתת תוספת',10,(c,q)=>`עוד ${fm(P(c,q.p).w*.15)} לשנה`,(c,q)=>{const p=P(c,q.p);p.w*=1.15;p.m=clamp(p.m+15,5,100);p.y=Math.max(p.y,2);return`${p.n} נשאר ומרוצה. הסוכן עוד יותר.`}],
 ['לקרוא לבלוף',15,()=>'חצי סיכוי שהוא נרגע',(c,q)=>{const p=P(c,q.p);if(R()<.55){p.m=clamp(p.m+4,5,100);return'השחקן לקח את הטלפון: "סליחה, הוא מתרגש בלילות כאלה."'}p.m=clamp(p.m-22,5,100);return`${p.n} נשאר, אבל עם פרצוף.`}],
 ['למצוא לו קונה',25,(c,q)=>{const s=sellQ(c,P(c,q.p));return s?fm(s.v):'אין קונים'},(c,q)=>{const s=sellQ(c,P(c,q.p));return s?dnSell(c,{...q,b:s.b},s.v):'התקשרת לחמישה מועדונים. אף אחד לא ענה.'}]]},
vet:{t:()=>'ותיק חופשי מחפש בית',go:()=>1,d:(c,q)=>`${q.v0.n}, ${PNM[q.v0.pos]}, בן ${q.v0.age}, רמה ${q.v0.o}. בלי דמי העברה. "אני לא רץ כמו פעם, אבל אני יודע לאן."`,o:[
 ['להחתים',10,(c,q)=>'שכר '+fm(q.v0.w)+' לשנה',(c,q)=>{if(c.P.length>=30)return'הסגל מלא.';c.P.push({...q.v0,m:85,y:1,paid:0});mo(c,2);news(`${q.v0.n} חתם ב${TN(c.id)} בלי דמי העברה.`,'good',c.id);return'הוא כבר היה בחניה.'}],
 ['לא הפעם',5,()=>'',()=>'הוא איחל לך בהצלחה, ונשמע שהתכוון לזה.']]},
fax:{t:()=>'ההתאחדות: חסר מסמך',go:(c,q)=>!!P(c,q.p),hot:1,d:(c,q)=>`הטופס של ${P(c,q.p).n} הגיע בלי חתימה בעמוד 7. בלי זה הוא לא ישחק עד החלון הבא.`,o:[
 ['לשלוח שליח על אופנוע',10,c=>'-'+fm(sz(c)*.004),c=>{pay(c,.004);return'השליח עבר שלושה רמזורים. הטופס בפנים.'}],
 ['לצלם בטלפון ולקוות',5,()=>'60% שיתקבל',(c,q)=>{if(R()<.6)return'התקבל. עם האגודל שלך בפינה.';const p=P(c,q.p);p.inj=Math.max(p.inj||0,10);p.m=clamp(p.m-10,5,100);return`נדחה. ${p.n} יתאמן לבד בעשרת השבועות הקרובים.`}]]}};
const dnW=q=>{const p=realBy(q.n);return!!p&&!club(p.tm)};
function dnSell(c,q,v){const p=P(c,q.p);if(!p)return'הוא כבר לא אצלך.';sellP(c,p.id,v,q.b);dnFax(c,0);return`${p.n} נמכר תמורת ${fm(v)}.`}
function dnBuy(c,q,v){const p=realBy(q.n);if(!p)return'מישהו הקדים אותך.';if(v>c.cash)return'אין מספיק מזומן. הם ניתקו.';if(c.P.length>=30)return'הסגל מלא. הם ניתקו.';const m=offerReal(c,p);m.fee=v;sign(c,m,v);dnFax(c,m.id);return`${p.n} חתם ב-${dnT(S.dnt.m)}. הדיו עוד רטוב.`}
/* אחרי החתמה, לפעמים חוזרת בעיה עם הניירת */
function dnFax(c,id){if(id&&R()<.4&&S.dnt&&!S.dnt.fx){S.dnt.fx=1;dnPush({k:'fax',p:id},35)}}
const dnT=m=>m<=0?'00:00':`${22+Math.floor((DNM-m)/60)}:${String((DNM-m)%60).padStart(2,'0')}`;
function dnPush(q,x){const D=S.dnt;q.i=D.id=(D.id||0)+1;q.x=Math.max(0,D.m-x);D.q.push(q)}
/* שיחה חדשה, לפי המצב של המועדון */
function dnCall(c){const D=S.dnt,buy=!noBuyS(c)&&!(c.ban>=S.season),used=new Set(D.us),L=[],a=xiAvg(c),bud=c.cash,own=c.P.filter(p=>p.loan==null&&!used.has(p.id)&&!p.kin),x0=xi(c).filter(Boolean);
 const W=S.RP.filter(p=>!club(p.tm)&&!used.has(p.n));
 for(const p of shuf(own).slice(0,8)){const b=bidFor(c,p,1,1.55);if(b){L.push([x0.includes(p)?3:2,{k:'bid',p:p.id,b:b.b,v:b.v},p.id]);break}}
 if(buy){const s=shuf(W.filter(p=>p.o>a-1&&p.o<=c.rep+7&&p.age<33&&valOf(p)*.8<bud)).sort((x,y)=>y.o-x.o)[ri(0,5)];if(s){const v=valOf(s)*rf(.62,.85);L.push([3,{k:'star',n:s.n,f:s.tm,v},s.n])}
  const r=pick(W.filter(p=>p.o>a&&p.o<=c.rep+9&&valOf(p)<bud)),to=r&&S.T.filter(t=>t.id!==r.tm&&!club(t.id)&&Math.abs(t.r-r.o)<5);if(r&&to.length)L.push([2.5,{k:'air',n:r.n,f:r.tm,b:pick(to).id,v:valOf(r)*rf(.95,1.15)},r.n]);
  const y=pick(W.filter(p=>p.age<=22&&p.o>a-4&&p.o<a+6&&S.T[p.tm].r>S.T[c.id].r+2));if(y)L.push([2,{k:'loan',n:y.n,f:y.tm},y.n]);
  if(!used.has('vet')){const z=mkP(pick('GDMF'),a-ri(0,3),S.T[c.id],{age:ri(33,36)});z.p=z.o;L.push([1.3,{k:'vet',v0:z},'vet'])}}
 const u=own.filter(p=>p.m<72&&!p.real).sort((x,y)=>y.o-x.o)[ri(0,4)];if(u&&!used.has('rage'))L.push([1.5,{k:'rage',p:u.id},'rage']);
 const l=L.filter(x=>!D.q.some(q=>q.k===x[1].k));if(!l.length)return;const g=pickW(l,x=>x[0]/(1+2*D.ks.filter(k=>k===x[1].k).length));D.ks.push(g[1].k);D.us.push(g[2]);dnPush(g[1],ri(35,75))}
function dnStart(c){S.dnt={c:c.id,m:DNM,q:[],nx:5,log:[],us:[],ks:[],k0:c.cash};for(let i=0;i<3;i++)dnCall(c)}
const dnLive=()=>{const D=S.dnt,c=D&&club(D.c);return c?D.q.filter(q=>DNC[q.k].go(c,q)):[]};
/* עונים לשיחה: הזמן עובר, מי שחיכה יותר מדי מנתק, ומגיעות שיחות חדשות */
function dnDo(i,n){const D=S.dnt,c=club(D.c),q=D.q.find(q=>q.i===i),K=q&&DNC[q.k];if(!K||!K.go(c,q)||D.end)return'';const o=K.o[n],t0=K.t(c,q);D.q=D.q.filter(x=>x!==q);let r;if(D.m<o[1]){D.m=0;r='חצות. המערכת ננעלה באמצע המשפט.'}else{D.m-=o[1];r=o[3](c,q)}D.log.unshift({t:t0,r,at:dnT(D.m)});
 for(const x of D.q.filter(x=>x.x>=D.m)){if(DNC[x.k].go(c,x)&&D.m>0)D.log.unshift({t:DNC[x.k].t(c,x),r:dnMiss(c,x),at:dnT(D.m),x:1})}D.q=D.q.filter(x=>x.x<D.m&&DNC[x.k].go(c,x));
 if(D.m>=10)for(let k=0;k<2&&D.nx>0&&D.q.length<3;k++){D.nx--;dnCall(c)}if(D.m<=0||!D.q.length)D.end=1;return r}
function dnMiss(c,q){if(q.k==='fax'){const p=P(c,q.p);p.inj=Math.max(p.inj||0,10);return`הטופס לא הגיע בזמן. ${p.n} יתאמן לבד עשרה שבועות.`}if(q.k==='rage'){const p=P(c,q.p);p.m=clamp(p.m-12,5,100);return'חיכה על הקו, וניתק כועס.'}if(q.k==='air'){const p=realBy(q.n);if(p)p.tm=q.b}return'לא ענית, והם ניתקו.'}
function dnEnd(){const D=S.dnt;S.dnt=null;if(!D)return;const c=club(D.c),l=D.log.filter(x=>!x.x);if(c&&l.length)news(`ערב סגירת החלון ב${TN(c.id)}: ${l.length===1?'שיחה אחת':l.length+' שיחות'}, וקופה ${c.cash>=D.k0?'גדולה':'קטנה'} ב-${fm(Math.abs(c.cash-D.k0))}.`,'',c.id)}
function dnWeek(c){if((S.week===3||S.week===22)&&c.dn!==winK()){c.dn=winK();evPut(c,'dnight',null,{},2)}}
EV.dnight={ok:()=>0,own:1,t:()=>'ערב סגירת החלון',d:c=>`22:00. בעוד שעתיים השוק ננעל, ושלושה טלפונים כבר מצלצלים. כל שיחה לוקחת זמן, ומי שלא תענה לו ינתק.`,o:[
['להיכנס לחדר המלחמה',()=>'קניות ומכירות של הרגע האחרון',c=>{dnStart(c);return'22:00. השעון רץ.'}],
['ללכת לישון',()=>'מה שיש, יש',c=>'ישנת מצוין. בבוקר קראת מה כולם עשו.']]};
