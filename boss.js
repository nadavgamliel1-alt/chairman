// יעדי קריירה, דירוג הבעלים העולמי, והמנכ"ל שמטפל בדברים הקטנים. בלי נגיעה במסך.
/* ---------- יעדים גדולים ---------- */
const byT=n=>S.T.find(t=>t.n===n),myTop=()=>S.tro.filter(isTop),topC=()=>new Set(myTop().map(t=>Object.keys(COUNTRY).find(k=>t.n==='אליפות '+COUNTRY[k].L[0])));
function streak(){let b=0;const g={};for(const t of myTop())(g[t.t]=g[t.t]||new Set()).add(t.s);for(const k in g)for(const s of g[k]){let n=1;while(g[k].has(s+n))n++;b=Math.max(b,n)}return b}
const treble=()=>{let b=0;for(const t of S.tro.filter(t=>t.n===EUN[1])){const l=S.tro.filter(x=>x.s===t.s&&x.t===t.t);b=Math.max(b,1+(l.some(isTop)?1:0)+(l.some(x=>Object.values(COUNTRY).some(c=>c.cup===x.n))?1:0))}return b};
const bestT=f=>S.my.reduce((b,c)=>f(c)?Math.min(b,S.T[c.id].t):b,5);
/* [שם, מה צריך, ()=>[כמה, מתוך], מעמד] */
const GOL={
ctry:['כובש היבשת','אליפות בליגה הראשונה בשלוש מדינות שונות',()=>[topC().size,3],12],
own:['מאפס לאירופה','זכייה באירופה עם מועדון שהקמת',()=>[S.my.some(c=>c.founded&&S.tro.some(t=>t.t===TN(c.id)&&Object.values(EUN).includes(t.n)))?5:S.my.some(c=>c.founded)?5-bestT(c=>c.founded):0,5],20],
three:['שושלת','שלוש אליפויות ברצף עם אותו מועדון',()=>[streak(),3],10],
treb:['הטרבל','אליפות, גביע וליגת האלופות באותה עונה',()=>[treble(),3],15],
unb:['בלי הפסד','עונת ליגה שלמה בליגה הראשונה בלי להפסיד',()=>[S.unb?1:0,1],12],
tro:['היכל התהילה','25 תארים בקריירה',()=>[S.tro.length,25],12],
kids:['דור הזהב','אליפות עם חמישה שחקני אקדמיה בהרכב',()=>[S.gk||0,5],15],
wom:['שוות','אליפות הנשים בליגת העל',()=>[S.my.reduce((b,c)=>c.wom&&c.wom.P?Math.max(b,c.wom.tro.some(t=>t.n==='אליפות הנשים')?3:c.wom.t===1?2:1):b,0),3],10],
city:['בנאי ערים','חמישה פרויקטים גדולים שהושלמו',()=>[S.mg||0,5],8],
emp:['על חמש מדינות','חמישה מועדונים בבעלותך באותו זמן',()=>[S.my.length,5],10],
rich:['עשרה מיליארד','הון ומועדונים בשווי €10 מיליארד',()=>[Math.floor(total()/100)/10,10],12],
one:['מספר אחת','המקום הראשון בדירוג הבעלים העולמי',()=>[S.wb&&S.tro.length?Math.max(0,101-S.wb):0,100],20]};
function goalChk(){if(!S.gl)return;for(const k in GOL)if(!S.gl[k]){const[a,b]=GOL[k][2]();if(a>=b){S.gl[k]=S.season;S.leg+=GOL[k][3];const m=`יעד קריירה הושלם: ${GOL[k][0]}!`;news(m,'good');S.newCar=m}}}
function goalYear(old){for(const c of S.my){const t=S.T[c.id],l=c.res.filter(r=>r.c==='L');if(t.t===1&&l.length>20&&l.every(r=>!r.lost))S.unb=1;if(t.t===1&&old[lkey(t)][0]===c.id)S.gk=Math.max(S.gk||0,homeXI(c))}}

/* ---------- דירוג הבעלים העולמי. S.wo: נקודות לפי מועדון, S.wm: שלך. שלוש עונות אחרונות שוקלות רוב הניקוד ---------- */
const WPL=[30,16,11,6,6,6],cF=c=>.15+.85*Math.sqrt(COUNTRY[c].tv[0]/Math.max(...Object.values(COUNTRY).map(x=>x.tv[0])));
function woInit(){S.gl=S.gl||{};if(S.wo)return;S.wo={};for(const k in COUNTRY)inLg(k,1).sort((a,b)=>b.r-a.r).slice(0,6).forEach((t,i)=>S.wo[t.id]=Math.round(WPL[i]*cF(k)*3.2*rf(.7,1.1)*10)/10);for(const k of[1,2])[...S.euq[k]].map(id=>S.T[id]).sort((a,b)=>b.r-a.r).slice(0,4).forEach((t,i)=>S.wo[t.id]=(S.wo[t.id]||0)+(k===1?40:18)*[1,.6,.4,.2][i]);
 S.wm=S.tro.filter(t=>t.s>S.season-3).length*14;woPos()}
const woList=()=>[...Object.entries(S.wo).filter(([id])=>!club(+id)).map(([id,p])=>({id:+id,p})),{me:1,p:S.wm}].sort((a,b)=>b.p-a.p);
/* שם קבוע לכל בעלים בלי ליצור יריב בשמירה */
const ownN=id=>S.riv&&S.riv[id]?S.riv[id].n:((S.wn=S.wn||{})[id]=S.wn[id]||mkName(S.T[id].c));
function woPos(){woList().forEach(x=>x.me||ownN(x.id));S.wp=S.wq;S.wq=woList().findIndex(x=>x.me)+1;if(S.my.length)S.wb=Math.min(S.wb||999,S.wq)}
function woYear(old){const g={},add=(id,v)=>{if(id!=null)g[id]=(g[id]||0)+v};for(const k in COUNTRY){old[k+1].slice(0,6).forEach((id,i)=>add(id,WPL[i]*cF(k)));add(S.cup[k].win,8*cF(k))}add(S.eu[1].win,40);add(S.eu[2].win,18);
 for(const c of S.my){const t=S.T[c.id],p=old[lkey(t)].indexOf(c.id);if(t.t>1&&p<COUNTRY[t.c].updn)add(c.id,p?3:5);if(c.wom&&c.wom.P)add(c.id,c.wom.tro.filter(x=>x.s===S.season).length*4)}
 for(const id in S.wo)S.wo[id]*=.75;S.wm*=.75;for(const id in g)if(club(+id))S.wm+=g[id];else S.wo[id]=(S.wo[id]||0)+g[id];for(const id in S.wo)if(S.wo[id]<1||club(+id))delete S.wo[id];else S.wo[id]=Math.round(S.wo[id]*10)/10;woPos()}

/* ---------- שדרוג נכסים בעיר ---------- */
/* כמה הנכס היה מכניס אילו נבנה היום, וכמה עולה להגיע לשם */
const cityFull=(c,k)=>{const l=(c.city[k]||{l:0}).l,u=Math.max(.03,pz(c)*CITY[k].c),d=S.own.bg==='land'?.75:1;let v=0,q=0;for(let i=0;i<l;i++){v+=u*CITY[k].v/CITY[k].c*(1+i*.45);q+=u*(1+i*.5)*d}return{v,q}},cityOld=(c,k)=>{const x=c.city[k];return!!x&&x.l>0&&x.v<cityFull(c,k).v*.75},cityUpC=(c,k)=>{const f=cityFull(c,k);return f.q*(1-c.city[k].v/f.v)};
function cityUp(c,k){if(c.build.some(b=>b.k==='ct:'+k||b.k==='cu:'+k))return'כבר בונים שם.';if(!cityOld(c,k))return'הנכס כבר מתאים לגודל המועדון.';const v=cityUpC(c,k);if(v>c.cash)return'אין מספיק מזומן בקופה.';led(c,'build',-v);const w=Math.max(4,Math.round(CITY[k].w*.6));c.build.push({k:'cu:'+k,w,tot:w,v:cityFull(c,k).v});return`השדרוג התחיל. עוד ${w} שבועות.`}
function cityUpD(c,b){const k=b.k.slice(3),x=c.city[k];if(!x)return;const a=x.v;x.v=Math.max(x.v,b.v);news(`${CITY[k].n} ליד אצטדיון ${c.st} שודרג: ${fm(x.v)} בשנה במקום ${fm(a)}.`,'good',c.id)}

/* ---------- מנכ"ל ---------- */
const CET={save:{n:'חוסך',d:'כל שקל נספר. הקהל לפעמים נאנח',w:[1.6,.7,.7]},folk:{n:'של הקהל',d:'בוחר במה שהיציע אוהב, גם אם זה עולה',w:[.6,1.6,.9]},man:{n:'מנהל אנשים',d:'שומר על המאמן ועל חדר ההלבשה',w:[.8,.8,1.7]}};
const CER={ev:['עניינים יומיומיים','תקלות, חגיגות, קהל ושחקנים'],spo:['ספונסרים','בוחר את ההצעה הטובה, בלי חברות שהקהל שונא'],con:['חוזים','מאריך למי שהמאמן צריך, אם זה בתוך תקרת השכר'],yth:['נערים באקדמיה','חותם חוזה נוער כשמנסים לקחת לך נער'],sel:['הצעות על שחקני ספסל','מוכר במחיר טוב מי שהמאמן לא צריך, ודוחה הצעות נמוכות'],xv:['קבוצת הנשים והערוץ','ההחלטות השוטפות שלהם']};
const CEL2=[.01,.03,.08],ceoW=(c,x)=>Math.max(.008,sz(c)*(.015+.0009*(x.q-50)));
function ceoList(c){const k=S.season*10+Math.floor(S.week/13);if(!c.cq||c.cqk!==k){c.cqk=k;c.cq=shuf(Object.keys(CET)).map(t=>{const f=R()<.5?1:0;return{n:f?wName(S.T[c.id].c):mkName(S.T[c.id].c),f:ri(1,99999),g:f?'f':'m',t,q:ri(52,92)}})}return c.cq}
function ceoHire(c,j){const x=ceoList(c)[j];if(!x)return'';c.ceo={...x,s:S.season,on:c.ceo?c.ceo.on:{ev:1,spo:1,con:1,yth:1,sel:1,xv:1},lim:c.ceo?c.ceo.lim:1,log:[],n0:0};c.cq=null;news(`${x.n} ${x.g==='f'?'מונתה למנכ"לית':'מונה למנכ"ל'} ${TN(c.id)}.`,'',c.id);const n=ceoRun(c);return n?`${x.n} כבר ${x.g==='f'?'סגרה':'סגר'} ${n===1?'החלטה אחת':n+' החלטות'}.`:`${x.n} ${x.g==='f'?'מתחילה':'מתחיל'} לעבוד.`}
const ceoOut=c=>c.ceo?ceoW(c,c.ceo):0,avgM=c=>c.P.reduce((s,p)=>s+p.m,0)/Math.max(1,c.P.length);
const ceoK=(c,i)=>i.t==='ev'?'ev':i.t.startsWith('spo')?'spo':i.t==='contracts'||(i.t==='ask'&&i.d.k==='ext')?'con':i.t==='yth'?'yth':i.t==='sell'?'sel':i.t==='xv'?'xv':null;
/* בודק כל אפשרות על עותק של המשחק. אם אחת מהן נוגעת בדבר גדול, ההחלטה עוברת לבעלים */
function ceoTry(c,i,v){const K=S,j=JSON.stringify(S),lim=revOf(c)*CEL2[c.ceo.lim],W=CET[c.ceo.t].w,o=[];let big=0;const seen=seenN.slice();
 const snap=c=>({cash:c.cash-c.debt,mood:c.mood,rel:c.mgr?c.mgr.rel:50,m:avgM(c),f:c.wom&&c.wom.P?c.wom.f:0,own:c.own,mg:c.mgr&&c.mgr.id,n:c.P.length,W:S.W,pr:c.prom.length,dem:c.dem?1:0,base:c.base,wn:c.wom&&c.wom.P?c.wom.P.length:0,wy:c.wom&&c.wom.yth?c.wom.yth.length:0,wc:c.wom&&c.wom.co?1:0,bw:c.bud.wage}),a=snap(c);
 try{for(let n=0;n<v.o.length;n++){S=JSON.parse(j);const q=club(c.id),it=S.inbox.find(x=>x.id===i.id),r=view(it).o[n][2]();if(r&&typeof r==='object'){big=1;break}const q2=club(c.id);if(!q2){big=1;break}const b=snap(q2),d=b.cash-a.cash;if(b.own!==a.own||b.mg!==a.mg||b.n!==a.n||b.wn<a.wn||b.wy<a.wy||b.wc!==a.wc||Math.abs(b.W-a.W)>1e-9||b.pr!==a.pr||b.dem!==a.dem||Math.abs(b.bw-a.bw)>1e-9||Math.abs(d)>lim){big=1;break}
  o.push(d/Math.max(.001,sz(c))*55*W[0]+(b.mood-a.mood)*W[1]+((b.rel-a.rel)*.45+(b.m-a.m)*.6)*W[2]+(b.f-a.f)*.7+(b.base/a.base-1)*120+gs()*(100-c.ceo.q)*.06)}}catch(e){big=1}finally{S=K;seenN.length=0;seenN.push(...seen)}
 return big||!o.length?-1:o.indexOf(Math.max(...o))}
function ceoPick(c,i){if(i.t==='ev'&&EV[i.d.k]&&EV[i.d.k].own)return-1;const k=ceoK(c,i),v=view(i),lim=revOf(c)*CEL2[c.ceo.lim];if(!k||!c.ceo.on[k]||!v.o.length||v.hot&&k!=='con')return-1;
 if(k==='spo'){const l=i.d.o.map((o,n)=>[o.v+(o.wb||0)*12-(o.bad?1e9:0),n]).sort((a,b)=>b[0]-a[0]);return l[0][1]}
 if(k==='con'){const room=roomW(c);if(i.t==='ask'){const p=P(c,i.d.p);return p&&v.o.length>1&&Math.max(curW(c,p),wageOf(p.o,S.T[c.id]))*1.12-p.w<=room?0:-1}const l=conL(c).filter(p=>opin(c,p)!=='לא צריך אותו');return conL(c).length&&l.reduce((s,p)=>s+renewW(c,p)-p.w,0)<=room?1:-1}
 if(k==='yth')return v.o.length>2&&boyCost(c)*.6<=lim&&boyCost(c)*.6<=c.cash?1:-1;
 if(k==='sel'){const p=P(c,i.d.p);if(!p)return 0;const u=opin(c,p)==='לא צריך אותו'&&!p.home&&!p.kin;return u&&i.d.v>=valOf(p)*.95&&c.P.length>19?0:!u&&i.d.v>valOf(p)*1.15||u&&i.d.v>=valOf(p)*.8?-1:3}
 return ceoTry(c,i,v)}
function ceoRun(c){const e=c.ceo;if(!e||c.cash<0)return 0;let n=0;for(const i of S.inbox.filter(i=>i.c===c.id)){if(i.ow)continue;const j=ceoPick(c,i);if(j<0){i.ow=1;continue}const v=view(i),o=v.o[j],a=c.cash,r=decide(i.id,j);e.log.unshift({s:S.season,w:S.week,t:v.t,o:o[0],r:typeof r==='string'?r:'',v:c.cash-a});e.n0=(e.n0||0)+1;n++}e.log.length=Math.min(24,e.log.length);return n}
function ceoWeek(){for(const c of[...S.my])if(c.ceo&&club(c.id)){led(c,'staff',-ceoOut(c)/YR);if(S.week<YR)ceoRun(c)}}
