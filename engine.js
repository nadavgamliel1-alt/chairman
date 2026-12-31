// מנוע המשחק: עולם, כספים, משחקים, החלטות. בלי שום נגיעה במסך.
const R=Math.random,ri=(a,b)=>a+Math.floor(R()*(b-a+1)),rf=(a,b)=>a+R()*(b-a),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const pick=a=>a[Math.floor(R()*a.length)],shuf=a=>{for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const gs=()=>{let s=0;for(let i=0;i<6;i++)s+=R();return(s-3)*1.41};
const poi=l=>{const L=Math.exp(-l);let k=0,p=1;do{k++;p*=R()}while(p>L);return k-1};
const pickW=(a,w)=>{let t=0;const s=a.map(x=>t+=Math.max(0,w(x)));if(!t)return pick(a);const r=R()*t;return a[s.findIndex(x=>x>=r)]};
const fm=x=>{const n=x<0?'-':'',i=t=>'\u2066'+n+'€'+t+'\u2069';x=Math.abs(x);return x>=1000?i((x/1000).toFixed(2))+' מיליארד':x>=100?i(Math.round(x)+'M'):x>=1?i(x.toFixed(1)+'M'):x>=.001?i(Math.round(x*1000)+'K'):i(Math.round(x*1e6))};
const num=x=>Math.round(x).toLocaleString('en-US');
const YR=38,CUPW=[6,12,18,24,30,37],EUG=[5,8,11,14,17,20],EUK=[23,27,32,38];
const PNM={G:'שוער',D:'הגנה',M:'קישור',F:'התקפה'};
const GOALS=['להישאר בליגה','אמצע טבלה','חצי עליון','עלייה או אירופה','אליפות'];
const EUN={1:'ליגת האלופות',2:'הליגה האירופית'};
let S=null;
const TN=id=>S.T[id].n,lkey=t=>t.c+t.t,lname=t=>COUNTRY[t.c].L[t.t-1];
const club=id=>S.my.find(c=>c.id===id),cur=()=>S.my[S.cur]||null;
const inLg=(c,t)=>S.T.filter(x=>x.c===c&&x.t===t);
const news=(m,k,c)=>{S.news.unshift({s:S.season,w:S.week,m,k,c:c??null});newsTrim()};
const yy=s=>s+'/'+String((s+1)%100).padStart(2,'0');
const winOpen=()=>S.week<=3||(S.week>=19&&S.week<=22);

/* ---------- ערכים ---------- */
/* מרמה 88 ומעלה הכסף המסחרי כמעט מפסיק לגדול: אין עוד שוק לכבוש */
const commOf=r=>.36*Math.pow(1.175,Math.min(r,88)-50)*Math.pow(1.06,Math.max(0,r-88));
/* קשה להישאר בפסגה: מי שברמה 89 ומעלה עלול לרדת גם בשיא. 95: בערך שליש מהעונות */
const peakDn=p=>p.o>=89&&p.age>=23&&R()<(p.o-87)*.045?ri(1,3):0;
const attOf=(r,c)=>1.2*Math.pow(1.09,r-42)*COUNTRY[c].fan;               // אלפי צופים
/* כמה כל ליגה משלמת. מכויל כך שמועדון רגיל מוציא על שכר בערך שני שלישים מההכנסות */
const WGLV={isr:[.48,.55,.6,.65],eng:[.72,.75,.52,.57],esp:[.65,.55,.37,.28],ita:[.62,.6,.36,.28],ger:[.65,.8,.52,.42],fra:[.55,.5,.34,.3],por:[.62,.35,.28,.27],ned:[.55,.36,.31,.29]};
const wmOf=t=>(t.t===1?COUNTRY[t.c].wm:1)*WGLV[t.c][t.t-1];
/* מעל רמה 86 המחיר והשכר ממשיכים לעלות, אבל לאט יותר */
const vBase=o=>1.05*Math.pow(1.222,Math.min(o,86)-65)*Math.pow(1.1,Math.max(0,o-86)),wBase=o=>.6*Math.pow(1.162,Math.min(o,87)-65)*Math.pow(1.08,Math.max(0,o-87));
/* תקרת כישרון: שחקן שיכול להגיע ל-90 הוא נדיר, גם באקדמיה של מועדון ענק */
const potC=x=>x>84?84+(x-84)*.5:x;
const wageOf=(o,t)=>wBase(o)*wmOf(t);
const valOf=p=>{let v=vBase(p.o);if(p.age<=23)v*=1.15+(p.p-p.o)*.05;else if(p.age>=30)v*=Math.max(.12,1-(p.age-29)*.17);return v*(p.y<=1?.65:1)*(p.nv||1)};
/* שם בדוי: לפי הרכב האוכלוסייה של המדינה, בלי שם שהופיע לאחרונה ובלי שם של שחקן אמיתי */
let seenN=[],realN=null;
function mkName(c){realN=realN||new Set(Object.values(REAL).flatMap(s=>s.split('|').flatMap(g=>g.slice(2).split(',').map(x=>x.split(':')[0]))));let k=c,q=R();for(const m in MIX[c]||{}){if(q<MIX[c][m]){k=m;break}q-=MIX[c][m]}let f,l,n=0;do{f=pick(NAMES[k][0]);l=pick(NAMES[k][1])}while(++n<14&&(seenN.includes(l)||seenN.includes(f)||f===l||realN.has(f+' '+l)));seenN.push(f,l);if(seenN.length>90)seenN.splice(0,2);return f+' '+l}
const natIn=c=>R()<.65?c:pick(Object.keys(COUNTRY));
function mkP(pos,o,t,x={}){o=clamp(Math.round(o),22,94);const age=x.age||ri(19,33),nat=natIn(t.c);
 return{id:S.nid++,n:mkName(nat),nat,pos,age,o,p:x.p||(age<25?clamp(Math.round(potC(o+rf(0,1)*(26-age)*2.2)),o,96):o),w:wageOf(o,t)*rf(.85,1.15),y:x.y||ri(1,4),m:ri(55,75),g:0,ap:0,inj:0}}
function genSquad(r,t){const P=[];for(const[pos,st,n]of[['G',1,3],['D',4,7],['M',3,7],['F',3,5]])for(let i=0;i<n;i++)P.push(mkP(pos,i<st?r+gs()*1.6:r-2-(i-st)*.8+gs()*1.5,t));return P}
function xi(c){const out=[];for(const[pos,n]of[['G',1],['D',4],['M',3],['F',3]]){const l=c.P.filter(p=>p.pos===pos&&!p.inj).sort((a,b)=>b.o-a.o);for(let i=0;i<n;i++)out.push(l[i]||null)}return out}
const xiAvg=c=>{const base=S.T[c.id].r;return xi(c).reduce((s,p)=>s+(p?p.o+(p.m-60)*.03:Math.min(base,60)-12),0)/11};
const mgrFx=c=>c.mgr?(c.mgr.tac-c.rep)*.09+(c.mgr.mot-c.rep)*.055+styX(c):-1.8;
const clubR=c=>xiAvg(c)+mgrFx(c);
const tr=id=>{const c=club(id);return c?clubR(c):S.T[id].r};
const wages=c=>c.P.reduce((s,p)=>s+p.w,0);
const sz=c=>commOf(c.rep);                                                // קנה המידה הכלכלי של המועדון
const facCost=(k,l)=>FAC[k].c[l]*(S.own.bg==='land'?.75:1);
const upkeep=c=>Object.keys(FAC).reduce((s,k)=>{for(let i=0;i<c.fac[k];i++)s+=FAC[k].c[i]*.05;return s},0)+c.cap*25/1e6+megUp(c);
const staffCost=(c,l)=>l?(.012+sz(c)*.02)*l:0;
const allStaff=c=>Object.values(c.staff).reduce((s,l)=>s+staffCost(c,l),0);
const px=t=>COUNTRY[t.c].px[t.t-1];
function demand(c,q=1,price){const t=S.T[c.id];return Math.min(c.cap*(tempSt(c)?.6:megGo(c,'arena')||c.build.some(b=>b.k==='cap')?.9:1),c.base*1000*(.5+c.mood/115)*Math.pow(px(t)/(price||c.price),.95)*q)}
const gateOf=(c,q,price)=>demand(c,q,price)*(price||c.price)/1e6*(1+.12*c.fac.vip)*byL(c,'arena',[1,1.35,1.5,1.62]);
const tvOf=(t,pos)=>{const n=inLg(t.c,t.t).length;return COUNTRY[t.c].tv[t.t-1]*(.55+.9*(n-pos)/(n-1))};
const homeG=t=>inLg(t.c,t.t).length-1;
function forecast(c){const t=S.T[c.id],pos=posOf(c.id);const inc={gate:gateOf(c)*homeG(t),tv:tvOf(t,pos),spo:Object.values(c.spo).reduce((s,x)=>s+(x?x.v:0),0),merch:sz(c)*.28*(1+.18*c.fac.shop),city:cityInc(c)};if(c.wom&&c.wom.P)inc.wom=wInc(c);if(c.tv&&c.tv.l)inc.chan=tvInc(c);
 const out={wages:wages(c)+(c.mgr?c.mgr.w:0),staff:allStaff(c),upkeep:upkeep(c)*(1-.05*c.staff.cfo),acad:c.bud.acad,mkt:c.bud.mkt,interest:c.debt*irate(c)};if(c.ceo)out.staff+=ceoOut(c);out.staff+=netOut(c);if(inc.wom)out.wom=wOut(c);if(inc.chan)out.chan=tvOut(c);
 const a=Object.values(inc).reduce((x,y)=>x+y,0);
 /* תפעול: רק מתוך העודף. מועדון שמפסיד לא משלם את זה, וזה אף פעם לא מכניס לגירעון */
 out.upkeep+=clamp((a-Object.values(out).reduce((x,y)=>x+y,0))*.35,0,(inc.gate+inc.tv+inc.spo+inc.merch)*.08);
 const b=Object.values(out).reduce((x,y)=>x+y,0);return{inc,out,a,b,net:a-b}}
const irate=c=>.08-.01*c.staff.cfo;
const revOf=c=>forecast(c).a;
const facVal=c=>Object.keys(FAC).reduce((s,k)=>{for(let i=0;i<c.fac[k];i++)s+=FAC[k].c[i];return s},0);
/* השווי לפי מרכיבים: סגל, הכנסות, מוניטין מהישגים, נכסים, והקופה פחות החוב */
/* כמה הסגל שווה בתוך שווי המועדון. מחיר השוק של שחקן נמוך יותר, אבל המועדון לא נהיה זול בגלל זה */
const sqK=o=>clamp(3*Math.pow(1.17,Math.min(o,86)-65)/vBase(Math.min(o,86)),1,2.8),sqV=p=>valOf(p)*sqK(p.o);
function valParts(c){const rev=revOf(c)*1.05;return{sq:c.P.concat(c.lo||[]).reduce((s,p)=>s+(p.loan!=null?0:sqV(p)),0)*.35,rev,br:rev*(c.br||0),as:c.cap*250/1e6+facVal(c)*.5+megVal(c)*.5,cash:c.cash-c.debt}}
const clubVal=c=>Math.max(.05,Object.values(valParts(c)).reduce((a,b)=>a+b,0));
function led(c,k,v){c.cash+=v;c.led[k]=(c.led[k]||0)+v}
const LN={gate:'כרטיסים',tv:'זכויות שידור',spo:'ספונסרים',merch:'מוצרים',city:'נדל"ן סביב האצטדיון',prize:'פרסים',tin:'מכירת שחקנים',tout:'רכש שחקנים',wages:'שכר שחקנים ומאמן',staff:'הנהלה',upkeep:'תפעול ותחזוקה',acad:'אקדמיה',mkt:'שיווק',build:'בנייה',interest:'ריבית',own:'הבעלים (הזרמות ומשיכות)',loan:'הלוואות',misc:'אחר',wom:'קבוצת הנשים',chan:'ערוץ המועדון',tax:'מס חברות'};

/* ---------- עולם ---------- */
const kitOf=(n,k)=>{if(k)return{a:COL[k[0]],b:COL[k[1]],p:k[2]};let h=7;for(const x of n)h=(h*31+x.charCodeAt(0))>>>0;const a=['R','B','G','Y','K','S','M','O','P'][h%9];return{a:COL[a],b:a==='Y'||a==='O'?COL.K:COL.W,p:'pvchsx'[(h>>4)%6]}};
function newWorld(own){for(const k in preview)delete preview[k];const bg=BACK.find(b=>b.id===own.bg);
 own.inc=bg.inc;S={v:1,season:2026,week:0,own,W:bg.w,T:[],L:{},cup:{},eu:{},my:[],cur:0,nv:1,ec:2,inbox:[],news:[],log:[],tro:[],ach:{},nid:1,neg:{},champs:[]};
 for(const c in CLUBS)CLUBS[c].forEach((str,i)=>str.split('|').forEach(s=>{const[n,r,k]=s.split(':');S.T.push({id:S.T.length,n,c,t:i+1,r:+r,b:+r,k:kitOf(n,k),s:[0,0,0,0,0,0,0]})}));
 S.il=2;extraInit();lifeInit();S.RP=realList();S.euq=qualify(true);woInit();startSeason();return S}
/* מי משחק באירופה: לפי הטבלה הסופית בכל מדינה. כמה מקומות לאלופות, ואחריהם לאירופית. 32 בכל מפעל */
const EUQN={eng:6,esp:5,ita:5,ger:5,fra:4,por:3,ned:3,isr:1},EUQ2={eng:4,esp:4,ita:4,ger:4,fra:4,por:5,ned:5,isr:2};
function qualify(init){const q={1:[],2:[]},n=EUQN,w={};
 for(const c in n){const tb=init?inLg(c,1).sort((a,b)=>b.r-a.r):table(c+1).map(id=>S.T[id]);q[1].push(...tb.slice(0,n[c]).map(t=>t.id));q[2].push(...tb.slice(n[c],n[c]+EUQ2[c]).map(t=>t.id));
  const cw=init?null:S.cup[c].win;if(cw!=null&&!q[1].includes(cw)&&!q[2].includes(cw))q[2][q[2].length-1]=cw;tb.slice(0,n[c]+EUQ2[c]).forEach((t,i)=>w[t.id]=i+1);if(cw!=null&&!w[cw])w[cw]=0}
 S.euw=init?null:w; // המקום שהביא כל קבוצה לאירופה, 0 לזוכת הגביע
 return q}
function startSeason(){S.week=0;S.L={};
 for(const c in COUNTRY){for(let t=1;t<=4;t++)S.L[c+t]=shuf(inLg(c,t).map(x=>x.id));
  let e=S.T.filter(x=>x.c===c).sort((a,b)=>tr(b.id)-tr(a.id)).map(x=>x.id);const mine=e.filter(id=>club(id));e=e.slice(0,64);mine.forEach(id=>{if(!e.includes(id))e[e.findLastIndex(x=>!club(x))]=id});
  const by=64-e.length,p=[];for(let i=0;i<by;i++)p.push([e.shift(),null]);shuf(e);while(e.length)p.push([e.pop(),e.pop()]);S.cup[c]={p,win:null,r:0}}
 for(const t of S.T)t.s=[0,0,0,0,0,0,0];
 for(const k of[1,2]){const so=[...S.euq[k]].sort((a,b)=>tr(b)-tr(a)),G=[...Array(8)].map(()=>[]);for(let n=0;n<30;n++){G.forEach(g=>g.length=0);for(let p=0;p<4;p++)shuf(so.slice(p*8,p*8+8)).forEach((id,i)=>G[i].push(id));if(G.every(g=>g.filter(club).length<2))break}S.eu[k]={G,st:{},p:null,r:0,win:null}}
 for(const c of S.my)seasonInit(c)}
function seasonInit(c){rivInit(c);clubLife(c);if(c.wom&&c.wom.P)wLeague(c);const t=S.T[c.id],n=inLg(t.c,t.t).length;c.exp=1+inLg(t.c,t.t).filter(x=>x.id!==c.id&&tr(x.id)>tr(c.id)).length;
 c.led={};c.dl=[];c.res=[];c.trk=[[0,r3(clubVal(c)),r3(c.cash),Math.round(c.mood),0,0]];c.goal=c.exp<=3?4:c.exp<=n*.35?3:c.exp<=n*.5?2:c.exp<=n*.75?1:0;c.price0=c.price;c.start=clubVal(c);c.vp=valParts(c);
 const f=forecast(c);c.bud={tr:Math.max(0,Math.min(c.cash*.5,sz(c)*8)),wage:Math.max(wages(c)*1.15,f.a*.65),acad:f.a*.03,mkt:f.a*.03};c.mk=market(c);
 for(const k of['shirt','kit','name'])if(!c.spo[k])offerSpo(c,k);
 add(c,'budget',{},3);if(!c.mgr)add(c,'nomgr',{},4)}
const sortT=(ids,g)=>[...ids].sort((a,b)=>{const x=g(a),y=g(b);return y[6]-x[6]||(y[4]-y[5])-(x[4]-x[5])||y[4]-x[4]||tr(b)-tr(a)});
const table=k=>sortT(S.L[k],id=>S.T[id].s);
const posOf=id=>table(lkey(S.T[id])).indexOf(id)+1;
function rounds(order,r){const n=order.length,h=n-1,q=r%h,rest=order.slice(1),a=[order[0]];for(let i=0;i<h;i++)a.push(rest[(i+q)%h]);const m=[];
 for(let i=0;i<n/2;i++){let x=a[i],y=a[n-1-i];if((i?i:q)%2)[x,y]=[y,x];m.push(r>=h?[y,x]:[x,y])}return m}
const rAt=(n,w)=>Math.ceil(w*2*(n-1)/YR);
/* כל משחקי השבוע */
function weekMatches(w){const out=[];
 for(const k in S.L){const o=S.L[k];for(let r=rAt(o.length,w-1);r<rAt(o.length,w);r++)rounds(o,r).forEach(m=>out.push({c:'L',h:m[0],a:m[1],r:r+1}))}
 if(CUPW.includes(w))for(const c in S.cup)S.cup[c].p.forEach((m,i)=>out.push({c:'C',cc:c,i,h:m[0],a:m[1],ko:1,nt:w===37}));
 const g=EUG.indexOf(w);for(const k of[1,2]){const E=S.eu[k];if(g>=0)E.G.forEach(o=>rounds(o,g).forEach(m=>out.push({c:'E'+k,h:m[0],a:m[1]})));if(EUK.includes(w)&&E.p)E.p.forEach((m,i)=>out.push({c:'E'+k,i,h:m[0],a:m[1],ko:1,nt:w===38}))}
 return out}
const myMatches=(w,id)=>w>YR?[]:weekMatches(w).filter(m=>(m.h===id||m.a===id)&&m.a!=null);
const koName=n=>({1:'גמר',2:'חצי גמר',4:'רבע גמר',8:'שמינית גמר',16:'סיבוב 32',32:'סיבוב 64'}[n]||'');
const compN=m=>m.c==='L'?lname(S.T[m.h])+(m.r?', מחזור '+m.r:''):m.c==='C'?COUNTRY[m.cc].cup+', '+koName(S.cup[m.cc].p.length):EUN[m.c[1]]+(m.ko?', '+koName(S.eu[m.c[1]].p.length):', שלב הבתים');

/* ---------- משחק ---------- */
function lam(m,b={}){const d=tr(m.h)-tr(m.a)+(m.nt?0:2.4);return[clamp(1.38*Math.exp(d*.055),.12,4.5)*(b[m.h]||1)*fnx(m.h,m)*cfx(m.h,m.a),clamp(1.2*Math.exp(-d*.055),.12,4.5)*(b[m.a]||1)*fnx(m.a,m)*cfx(m.a,m.h)]}
/* מספרי חולצה: כל שחקן שומר על המספר שלו. אצל הבעלים הם נשמרים בסגל (no), אצל אחרים מחושבים תמיד אותו דבר */
const NOS={G:[1,22,12,33,31],D:[2,5,4,3,15,6,23,14,24,13,26],M:[8,6,16,14,10,18,20,21,28,25,30],F:[9,11,7,17,19,10,27,29,77,99]};
const hsh=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))%2147483647;return h};
function giveNo(used,pos,key){const l=NOS[pos].filter(n=>!used.has(n));let n=l[pos==='G'?0:hsh(key)%Math.min(4,l.length)];if(n==null)for(n=32;used.has(n);)n++;used.add(n);return n}
function shirts(c){const u=new Set;for(const p of c.P)if(p.no&&!u.has(p.no))u.add(p.no);else p.no=0;[...c.P].sort((a,b)=>b.o-a.o).forEach(p=>{if(!p.no)p.no=giveNo(u,p.pos,p.n)});return u}
/* ההרכב של כל מועדון. מי שאין לו סגל במשחק מקבל שחקנים קבועים, שמתחלפים בהדרגה בין עונות */
const PSN='GDDDDMMMFFF';
function ghost(id,i){const t=S.T[id],q=Math.floor((S.season+i)/3);let r=(hsh(t.n+'|'+i+'|'+q)+i*7919)%2147483646+1;const rq=()=>(r=r*48271%2147483647)/2147483647,pk=a=>a[Math.floor(rq()*a.length)];rq();rq();let k=t.c,x=rq();for(const m in MIX[k]||{}){if(x<MIX[t.c][m]){k=m;break}x-=MIX[t.c][m]}return{n:pk(NAMES[k][0])+' '+pk(NAMES[k][1]),pos:PSN[i],o:Math.round(t.r-3+rq()*6),age:20+Math.floor(rq()*14)}}
function eleven(id){const c=club(id);if(c){const u=shirts(c);return xi(c).map((p,i)=>p||{n:'שחקן נוער',pos:PSN[i],o:30,age:18,no:giveNo(u,PSN[i],'n'+i)})}
 const L=realOf(id).sort((a,b)=>b.o-a.o),u=new Set,out=[...PSN].map((k,i)=>{const j=L.findIndex(p=>p.pos===k);return j<0?ghost(id,i):{...L.splice(j,1)[0],id:undefined}});if(S.exl)exlIn(id,out);[...out].sort((a,b)=>a.n<b.n?-1:1).forEach(p=>p.no=giveNo(u,p.pos,p.n));return out}
/* מי בועט: לפי העמדה, האיכות וסוג המצב. פנדלים וחופשיות שייכים לרוב לבועט הקבוע */
const SHW={shot:{F:5,M:2.4,D:.5},head:{F:4.5,M:1.3,D:2.6},far:{F:2.4,M:4.5,D:1.2},free:{F:2.5,M:4,D:.6},pen:{F:5,M:3,D:.2}};
const takers=l=>l.filter(p=>p.pos!=='G').sort((a,b)=>b.o+{F:4,M:3,D:-6}[b.pos]-a.o-{F:4,M:3,D:-6}[a.pos]);
function scorer(id,how='shot',off=[]){const all=eleven(id).filter(p=>p.pos!=='G'),l=all.filter(p=>!off.includes(p.n)),L=l.length?l:all;if(how==='pen'&&R()<.8)return takers(L)[0];if(how==='free'&&R()<.6)return L.filter(p=>p.pos!=='D').sort((a,b)=>b.o+(b.pos==='M'?4:0)-a.o-(a.pos==='M'?4:0))[0]||L[0];return pickW(L,p=>SHW[how][p.pos]*Math.pow(p.o/60,3))}
function half(m,f,b){const l=lam(m,b),ev=[];[m.h,m.a].forEach((id,i)=>{for(let k=poi(l[i]/2);k--;){const p=scorer(id);ev.push({m:ri(f?46:1,f?90:45),t:id,n:p.n,p:p.id})}});return ev.sort((x,y)=>x.m-y.m)}
const sim=m=>finish(m,[...half(m,0),...half(m,1)]);
function finish(m,ev,sh){const hg=ev.filter(e=>e.t===m.h).length,ag=ev.length-hg;let win=hg>ag?m.h:ag>hg?m.a:null,pen=null;if(m.ko&&win==null&&sh){win=sh.win;pen=sh.pen}else if(m.ko&&win==null){win=R()<.5+(tr(m.h)-tr(m.a))/80?m.h:m.a;const l=ri(2,4);pen=win===m.h?[l+1,l]:[l,l+1]}return{hg,ag,ev,win,pen}}
function quick(m){const l=lam(m),hg=poi(l[0]),ag=poi(l[1]);return{hg,ag,win:hg>ag?m.h:ag>hg?m.a:m.ko?(R()<.5?m.h:m.a):null}}
const upd=(s,f,a)=>{s[0]++;s[f>a?1:f<a?3:2]++;s[4]+=f;s[5]+=a;s[6]+=f>a?3:f===a?1:0};
/* גביע מקומי: מענק לעולים לכל שלב (32, שמינית, רבע, חצי, גמר) ולזוכה, לפי כספי השידור של המדינה */
const CUPP=[.002,.004,.008,.016,.03],cupP=(c,r)=>COUNTRY[c].tv[0]*CUPP[r],cupWin=c=>COUNTRY[c].tv[0]*.1; // ביחד פחות מבונוס האליפות (0.25)
/* כסף מאירופה: העפלה, כל ניצחון ותיקו בבתים, וכל שלב נוקאאוט */
const euWin={1:20,2:8},euGame=(m,f,a)=>m.c[0]!=='E'||m.ko?0:f>a?euPrize[m.c[1]].w:f===a?euPrize[m.c[1]].d:0;
const euPrize={1:{in:15,w:2.1,d:.7,ko:[9,11,13,18]},2:{in:4,w:.45,d:.15,ko:[1.5,2.5,4,7]}};

/* שבוע שלם. pre: תוצאות שכבר שוחקו בשידור חי */
function playWeek(pre={}){if(S.week>=YR)return;if(S.dnt)dnEnd();const w=++S.week,ms=weekMatches(w),rep=[];
 const cupN={},euN={};
 for(const m of ms){if(m.a==null){(cupN[m.cc]=cupN[m.cc]||[])[m.i]=m.h;continue}
  const own=club(m.h)||club(m.a),r=pre[m.c+m.h+'-'+m.a]||(own?sim(m):quick(m));
  if(m.c==='L'){upd(S.T[m.h].s,r.hg,r.ag);upd(S.T[m.a].s,r.ag,r.hg)}
  else if(m.c==='C')(cupN[m.cc]=cupN[m.cc]||[])[m.i]=r.win;
  else{const E=S.eu[m.c[1]];if(m.ko)(euN[m.c[1]]=euN[m.c[1]]||[])[m.i]=r.win;else for(const[id,f,a]of[[m.h,r.hg,r.ag],[m.a,r.ag,r.hg]])upd(E.st[id]=E.st[id]||[0,0,0,0,0,0,0],f,a)}
  if(own){for(const c of[club(m.h),club(m.a)])if(c)afterMatch(c,m,r);rep.push({m:{...m,cn:compN(m)},r})}}
 for(const c in cupN){const C=S.cup[c],l=shuf(cupN[c].filter(x=>x!=null));if(l.length===1){C.win=l[0];trophy(l[0],COUNTRY[c].cup,cupWin(c))}else{C.p=[];while(l.length)C.p.push([l.pop(),l.pop()]);C.r++;const v=cupP(c,C.r-1);for(const o of S.my)if(v&&C.p.flat().includes(o.id)){led(o,'prize',v);news(`${TN(o.id)} העפילה ל${koName(C.p.length)} ב${COUNTRY[c].cup}. מענק: ${fm(v)}.`,'good',o.id)}}}
 if(w===20)for(const k of[1,2]){const E=S.eu[k],A=[],B=[];E.G.forEach(g=>{const s=sortT(g,id=>E.st[id]);A.push(s[0]);B.push(s[1])});E.p=A.map((x,i)=>[x,B[(i+1)%8]]);S.my.forEach(c=>{if(A.concat(B).includes(c.id)){led(c,'prize',euPrize[k].ko[0]);news(`${TN(c.id)} עברה את שלב הבתים ב${EUN[k]}. בקופה: ${fm(euPrize[k].ko[0])}.`,'good',c.id)}})}
 for(const k in euN){const E=S.eu[k],l=shuf(euN[k]);E.r++;if(l.length===1){E.win=l[0];E.p=null;trophy(l[0],EUN[k],euWin[k])}else{E.p=[];while(l.length)E.p.push([l.pop(),l.pop()]);S.my.forEach(c=>{if(E.p.flat().includes(c.id)){const v=euPrize[k].ko[E.r];led(c,'prize',v);news(`${TN(c.id)} העפילה ל${koName(E.p.length)} ${EUN[k]}: ${fm(v)}.`,'good',c.id)}})}}
 S.W+=S.own.inc/YR;ownerWeek();
 for(const c of S.my)clubWeek(c);
 S.inbox=S.inbox.filter(i=>{if(!club(i.c))return false;if(--i.x>0)return true;lapse(i);return false});
 natWeek();scnWeek();worldWeek();if(w<YR)polAll();ceoWeek();if(w===YR)endSeason();checkAch();return rep}
function trophy(id,n,v){const c=club(id);S.champs.unshift({s:S.season,n,id:id,t:TN(id)});S.champs.length=Math.min(80,S.champs.length);if(c){S.tro.push({s:S.season,n,t:TN(id)});led(c,'prize',v);c.mood=clamp(c.mood+12,0,100);c.rep+=1;moT(c,n);if(!n.startsWith('אליפות')||S.T[id].t===1)celAdd(c,n,1);news(`גביע! ${TN(id)} זכתה: ${n}. פרס ${fm(v)}.`,'good',id)}}
function afterMatch(c,m,r){const home=m.h===c.id,f=home?r.hg:r.ag,a=home?r.ag:r.hg,op=home?m.a:m.h,won=m.ko?r.win===c.id:f>a,lost=m.ko?!won:f<a,d=tr(c.id)-tr(op)+(home?2:-2);
 let att=0;if(home||m.nt){const q=(m.c==='L'?1:m.c==='C'?.85:1.3)*clamp(1+(S.T[op].r-S.T[c.id].r)*.02,.85,1.3);att=demand(c,q);led(c,'gate',gateOf(c,q)*(m.nt?.5:1))}
 {const v=euGame(m,f,a);if(v)led(c,'prize',v)}
 c.res.push({w:S.week,o:op,f,a,h:home,c:m.c,p:r.pen,won,lost,att});
 c.mood=clamp(c.mood+(won?1.3-d*.06:lost?-1.5-d*.07:-d*.05),0,100);
 lifeMatch(c,op,won,lost,f,a,att,r.ev);rivMatch(c,op,won,lost,f,a);memMatch(c,op,r,f,a,won);foeMatch(c,op,won,lost,f,a);if(m.ko&&m.nt&&!won)celAdd(c,cpN(c,cpK(m)),0,op);
 c.P.forEach(p=>p.m=clamp(p.m+(won?1.2:lost?-1.2:0),10,100));
 xi(c).forEach(p=>{if(p){p.ap++;if(R()<.022-.004*c.fac.med){p.inj=Math.max(1,ri(2,9)-c.fac.med);news(`${p.n} (${TN(c.id)}) נפצע ל-${p.inj} שבועות.`,'bad',c.id)}}});
 (r.ev||[]).forEach(e=>{const p=e.t===c.id&&c.P.find(x=>x.id===e.p);if(p)p.g++});
 for(const s of Object.values(c.spo))if(s&&s.wb&&won&&m.c==='L')led(c,'spo',s.wb);
 if(c.mgr)c.mgr.rel=clamp(c.mgr.rel+(won?.4:lost?-.4:0),0,100)}
function clubWeek(c){const f=forecast(c),W=1/YR;
 led(c,'tv',f.inc.tv*W);led(c,'spo',f.inc.spo*W);led(c,'merch',f.inc.merch*W*(.6+c.mood/120));if(f.inc.city)led(c,'city',f.inc.city*W);
 led(c,'wages',-f.out.wages*W);led(c,'staff',-(allStaff(c)+netOut(c))*W);led(c,'upkeep',-f.out.upkeep*W);led(c,'acad',-c.bud.acad*W);led(c,'mkt',-c.bud.mkt*W);if(c.debt>0){led(c,'interest',-f.out.interest*W)}
 if(c.cash<0)led(c,'interest',c.cash*.12*W);
 c.price>px(S.T[c.id])*1.3&&(c.mood=clamp(c.mood-.25,0,100));c.mood+=(byL(c,'hood',[50,58,61,64])-c.mood)*.018;
 c.P.forEach(p=>{if(p.inj)p.inj--;p.m+=(60-p.m)*.03;if(p.age<=22&&p.o<p.p&&R()<(p.o>=89?.35:1)*(.018+.008*c.fac.train+byL(c,'campus',[0,.02,.025,.03])+(c.mgr?c.mgr.dev/6000:0)))p.o++});
 c.build=c.build.filter(b=>{if(--b.w>0)return true;if(b.k==='cap'){c.cap=b.to;news(`הבנייה הושלמה: אצטדיון ${c.st} מכיל עכשיו ${num(c.cap)} צופים.`,'good',c.id);c.mood=clamp(c.mood+4,0,100)}else if(b.k.startsWith('ct:'))cityDone(c,b);else if(b.k.startsWith('cu:'))cityUpD(c,b);else{c.fac[b.k]++;news(`${FAC[b.k].n} של ${TN(c.id)} שודרג לרמה ${c.fac[b.k]}.`,'good',c.id)}return false});
 const w=S.week;if(w===18)c.mk=market(c);rivWeek(c);lifeWeek(c);coachWeek(c);askWeek(c);powerWeek(c);megWeek(c);womWeek(c);tvWeek(c);richWeek(c);memWeek(c);foeWeek(c);finWeek(c);dnWeek(c);boWeek(c);rmWeek(c);extraWeek(c);dealWeek(c);arcWeek(c);trkWeek(c);
 if(w<YR){
  if(winOpen()&&c.mgr&&!noBuyS(c)&&!(c.ban>=S.season)&&R()<.6&&!has(c,'req'))mkReq(c);
  if(winOpen()&&R()<.38)mkSell(c);
  if(w===17&&conL(c).length)add(c,'contracts',{},8);if(w===33&&conL(c).some(p=>opin(c,p)!=='לא צריך אותו')){S.inbox=S.inbox.filter(i=>!(i.c===c.id&&i.t==='contracts'));add(c,'contracts',{l:1},4)}
  if(w===28&&c.mgr&&c.mgr.y<=1)add(c,'mgrdeal',{},8);
  if(!c.mgr&&!has(c,'nomgr'))add(c,'nomgr',{},4);
  if(R()<.16&&!has(c,'ev'))mkEv(c);
  const p=posOf(c.id),n=S.L[lkey(S.T[c.id])].length;if(c.mgr&&w>12&&R()<.02&&p<=c.exp-3)add(c,'poach',{f:Math.max(.05,c.mgr.w*rf(1.5,3)),b:nemOf(c)},3);
  if(c.mgr&&c.mgr.rel<12){news(`${c.mgr.n} התפטר מ${TN(c.id)}: "אי אפשר לעבוד עם הבעלים הזה".`,'bad',c.id);c.mgr=null;add(c,'nomgr',{},4)}
  if(w>8&&c.mood<22&&R()<.25&&!has(c,'protest'))add(c,'protest',{},3);
  if(R()<.008&&S.my.length)add(c,'buyout',{v:clubVal(c)*rf(1.05,1.6)},4)}
 if(c.cash<-Math.max(.06,revOf(c)*.08)&&!has(c,'crisis'))add(c,'crisis',{},4)}
const has=(c,t)=>S.inbox.some(i=>i.c===c.id&&i.t===t);
const add=(c,t,d,x)=>S.inbox.push({id:S.nid++,c:c.id,t,d,x,w:S.week});

/* ---------- שחקנים אמיתיים. S.RP: מי שלא נמצא אצלי, tm = המועדון שלו ---------- */
function realList(){const out=[],by={};S.T.forEach(t=>by[t.n]=t);for(const k in REAL){const t=by[k];if(!t)continue;REAL[k].split('|').forEach(g=>g.slice(2).split(',').forEach(s=>{const[n,a,o]=s.split(':'),age=+a+S.season-2026,p=mkP(g[0],+o,t,{age});p.n=n;p.real=1;p.nat='';p.p=age<26?clamp(Math.round(+o+(26-age)*rf(.3,1.1)),+o,96):+o;p.tm=t.id;out.push(p)}))}return out}
function blend(P,L){P=[...P];for(const x of L){const s=P.filter(p=>p.pos===x.pos&&!p.real).sort((a,b)=>Math.abs(a.o-x.o)-Math.abs(b.o-x.o))[0];if(s)P=P.filter(p=>p!==s);const{tm,...p}=x;P.push(p)}return P}
const realOf=id=>S.RP.filter(p=>p.tm===id),realBy=n=>S.RP.find(p=>p.n===n);
function toWorld(p,tm){if(!p.real)return;if(tm==null){const L=S.T.filter(t=>!club(t.id)&&Math.abs(t.r-p.o)<5);tm=pick(L.length?L:S.T.filter(t=>!club(t.id))).id}S.RP.push({...p,tm,inj:0,g:0,ap:0,y:ri(1,4)});const t=S.T[tm];if(p.o>t.r)t.r+=(p.o-t.r)*.08}
function realYear(){S.RP=S.RP.filter(p=>{p.age++;p.y=p.y>1?p.y-1:ri(2,4);if(p.age<=24)p.o=Math.min(p.p,Math.round(p.o+(p.p-p.o)*rf(.2,.5)));else if(p.age>=31)p.o-=Math.round(rf(0,1)*(p.age-29)*.4);const k=peakDn(p);if(k){p.o-=k;p.p=Math.max(p.o,p.p-k)}return!(p.age>35&&R()<(p.age-35)*.14)});
 for(const p of S.RP)if(R()<.09){const L=S.T.filter(t=>t.id!==p.tm&&!club(t.id)&&Math.abs(t.r-p.o)<4);if(L.length){const t=pick(L);p.tm=t.id;p.y=4;if(p.o>=84)news(`${p.n} עבר ל${t.n} תמורת ${fm(valOf(p)*1.2)}.`,'',-1)}}
 S.RP.forEach(p=>p.w=wageOf(p.o,S.T[p.tm]))}
const askW=(c,p)=>wageOf(p.o,S.T[c.id])*(1+Math.max(0,p.o-c.rep-2)*.11)*(1+richX(c));
function offerReal(c,p){let m=c.mk.find(x=>x.n===p.n);if(!m){m={...p,id:S.nid++,from:p.tm,ln:p.age<=24?R()<.4:R()<.08,w:askW(c,p),fee:valOf(p)*(1+richX(c))*rf(1.2,1.6)*(1-.03*sctOf(c))};delete m.tm;c.mk.push(m)}return m}
/* שמירות ישנות: מחליפים פעם אחת שמות בדויים שחוזרים על עצמם. ראשון שנושא שם שומר עליו */
function freshNames(){if(S.nv)return;S.nv=1;const f=new Set,l=new Set;for(const c of S.my)for(const p of[...c.P,...c.lo,...(c.yth||[]),...c.mk]){if(p.real||p.kin)continue;const[a,...b]=p.n.split(' '),z=b.join(' ');if(f.has(a)||l.has(z))p.n=mkName(COUNTRY[p.nat]?p.nat:S.T[c.id].c);else{f.add(a);l.add(z)}}}
/* שמירות שבהן מועדון שלך הורד מליגת האלופות כי היה לך שם עוד מועדון: מחזירים לו את המקום ואת הפרש המענק */
function fixEu(){const w=S.euw,q=S.euq;if(!w||!q||!(S.over||S.week<EUG[0]))return;const up=x=>w[x]>0&&w[x]<=EUQN[S.T[x].c];for(const c of S.my){const a=c.id;if(!q[2].includes(a)||!up(a))continue;const b=q[1].find(x=>!up(x)&&!club(x));if(b==null)continue;const sw=(l1,l2)=>{l1[l1.indexOf(b)]=a;l2[l2.indexOf(a)]=b};sw(q[1],q[2]);if(!S.over){const g=(k,x)=>S.eu[k].G.find(g=>g.includes(x)),g1=g(1,b),g2=g(2,a);if(g1&&g2)sw(g1,g2)}led(c,'prize',euPrize[1].in-euPrize[2].in);const r=S.over&&S.rec&&S.rec.l.find(r=>r.id===a);if(r)r.eu=1;news(`תיקון: ${TN(a)} סיימה במקום ${w[a]} ותשחק בליגת האלופות. הפרש המענק, ${fm(euPrize[1].in-euPrize[2].in)}, נכנס לקופה.`,'good',a)}}
/* שמירות מלפני תיקון הכלכלה: כל חוזה ומחיר עוברים לסולם החדש, פעם אחת */
/* תיקון: שווי הסגל בתוך שווי המועדון חוזר למה שהיה לפני שינוי המחירים */
function ecoFix(){ecoFix1();if(S.ec>1)return;S.ec=2;for(const c of S.my){const q=c.P.reduce((s,p)=>s+valOf(p),0),v0=clubVal(c);if(c.vp&&c.vp.sq&&q)c.vp.sq*=c.P.reduce((s,p)=>s+sqV(p),0)/q;if(c.vp)c.start=Math.max(.05,Object.values(c.vp).reduce((a,b)=>a+b,0));if(c.trk&&c.trk.length)c.trk=[[c.trk[0][0],r3(c.start||v0),...c.trk[0].slice(2)]];news(`תיקון בחישוב השווי: ${TN(c.id)} שווה עכשיו ${fm(v0)}. הוצאות התפעול נגבות מעכשיו רק מעודף, ולא בעונה של הפסד.`,'good',c.id)}}
function ecoFix1(){if(S.ec)return;S.ec=1;const ow=(p,t)=>.6*Math.pow(1.162,p.o-65)*(t.t===1?COUNTRY[t.c].wm:1),fw=(p,t)=>p.w*=wageOf(p.o,t)/ow(p,t),ov=o=>3*Math.pow(1.17,o-65);
 for(const c of S.my){const t=S.T[c.id],w0=wages(c),a0=c.P.reduce((s,p)=>s+valOf(p)*ov(p.o)/vBase(p.o),0);c.P.forEach(p=>fw(p,t));(c.lo||[]).forEach(p=>fw(p,t));(c.mk||[]).forEach(p=>{fw(p,t);if(p.fee)p.fee*=vBase(p.o)/ov(p.o)});const k=wages(c)/Math.max(w0,1e-6);if(c.bud)c.bud.wage*=k;if(c.vp&&c.vp.sq)c.vp.sq*=c.P.reduce((s,p)=>s+valOf(p),0)/Math.max(a0,1e-6);
  S.inbox=S.inbox.filter(i=>!(i.c===c.id&&(i.t==='sell'||i.t==='cla')));news(`כללי שכר חדשים באירופה: השכר ב${TN(c.id)} ירד ב-${Math.round((1-k)*100)}%, וגם מחירי השחקנים ירדו.`,'',c.id)}
 (S.RP||[]).forEach(p=>p.w=wageOf(p.o,S.T[p.tm]))}
function migrate(){newsInit();S.my.forEach(brandInit);S.my.forEach(megInit);S.my.forEach(womInit);freshNames();fixEu();extraInit();S.my.forEach(c=>c.mgr&&coa(c.mgr));if(!S.riv){S.riv={};S.my.forEach(rivInit)}lifeInit();S.my.forEach(musInit);if((S.il||0)<2&&S.RP){const N4=['בני סכנין','מ.ס. אשדוד','מכבי בני ריינה','הפועל פתח תקווה'];const k=new Set(S.RP.map(p=>p.n));S.my.forEach(c=>[c.P,c.lo,c.mk].forEach(l=>l.forEach(p=>p.real&&k.add(p.n))));S.RP.push(...realList().filter(p=>S.T[p.tm].c==='isr'&&(!S.il||N4.includes(TN(p.tm)))&&!k.has(p.n)&&!club(p.tm)))}woInit();S.il=2;if(S.RP)return ecoFix();S.RP=realList();ecoFix();for(const c of S.my){c.P=blend(c.P,realOf(c.id));S.RP=S.RP.filter(p=>p.tm!==c.id);c.mk=market(c);S.inbox=S.inbox.filter(i=>i.t!=='req')}}

/* ---------- מועדון חדש בבעלותי ---------- */
function makeClub(id,o={}){const t=S.T[id];const c={id,own:100,cash:0,debt:0,st:o.st||'עירוני '+t.n.split(' ').slice(-1)[0],cap:0,price:px(t),base:attOf(t.r,t.c)*rf(.9,1.1),rep:t.r,mood:55,fac:{},build:[],staff:{dof:0,cfo:0,mkt:0,sct:S.own.bg==='tech'?1:0},spo:{shirt:null,kit:null,name:null},P:genSquad(t.r,t),mgr:null,lo:[],auto:0,inv:0,hist:[],res:[],led:{},ffp:0,bud:{tr:0,wage:0,acad:0,mkt:0}};
 {const L=realOf(id);if(L.length)c.P=blend(L.length>10?genSquad(t.r-4,t):c.P,L)}
 c.cap=clamp(Math.round(c.base*rf(1.15,1.6)*10)*100,1000,82000);const l=clamp(Math.round((t.r-50)/9),0,4);for(const k in FAC)c.fac[k]=clamp(l+ri(-1,0),0,5);
 c.mgr=mkMgr(t.r,t.c);{const{n,t:k,f,sty}=coachT(id);Object.assign(c.mgr,{n,t:k,f,sty})}const cm=commOf(t.r);c.spo.shirt={n:pick(BRANDS),v:cm*.36,y:ri(1,3)};if(R()<.6)c.spo.kit={n:pick(BRANDS),v:cm*.18,y:ri(1,2)};
 const rev=revOfRaw(c);c.cash=rev*rf(.04,.15);c.debt=R()<.65?rev*rf(.05,.45):0;return c}
const revOfRaw=c=>{const t=S.T[c.id];return gateOf(c)*homeG(t)+tvOf(t,8)+sz(c)*.8};
const preview={};
function look(id){const k=S.season+'-'+S.week+'-'+id;if(!preview[k]){const c=makeClub(id);const t=S.T[id];preview[k]={c,ask:Math.max(.12,clubVal(c)*(t.r>=82?1.6:1.2))}}return preview[k]}
const askP=id=>look(id).ask*relK(id)*((S.neg[id]||{}).f||1);
const canOwn=id=>!club(id)&&!S.my.some(c=>S.T[c.id].c===S.T[id].c);
function estAsk(t){const c=commOf(t.r);return Math.max(.12,(21*vBase(t.r-1)*sqK(t.r-1)*.37+(c*.8+COUNTRY[t.c].tv[t.t-1]+attOf(t.r,t.c)*1000*px(t)*homeG(t)/1e6*.95)*1.05)*(t.r>=82?1.6:1.2))}
function bidClub(id,pc){const n=S.neg[id]=S.neg[id]||{f:1,t:0};const price=askP(id)*pc;if(price>S.W)return{ok:0,m:'אין לך מספיק הון אישי לסכום הזה.'};if(n.ban>S.season*100+S.week)return{ok:0,m:'הבעלים עזבו את השולחן. חזור בעוד כמה שבועות.'};
 if(pc>=1||R()<(pc>=.9?.55:pc>=.8?.28:.08)){S.W-=price;adopt(look(id).c,price);return{ok:1,m:`העסקה נחתמה. ${TN(id)} שלך תמורת ${fm(price)}.`}}
 n.t++;n.f*=1.04;if(n.t>=3){n.ban=S.season*100+S.week+6;n.t=0;return{ok:0,m:'הבעלים נעלבו ועזבו את השולחן.'}}return{ok:0,m:`ההצעה נדחתה. המחיר עלה ל-${fm(askP(id))}.`}}
function adopt(c,price){S.RP=S.RP.filter(p=>p.tm!==c.id);c.inv=price;c.mood=clamp(c.mood+BACK.find(b=>b.id===S.own.bg).fan,5,95);S.my.push(c);if(S.foe&&S.foe.o===c.id)S.foe.p=S.riv[c.id];if(S.riv)delete S.riv[c.id];S.cur=S.my.length-1;const keep=S.week;seasonInit(c);if(keep>3)S.inbox=S.inbox.filter(i=>!(i.c===c.id&&i.t==='budget'));news(`${S.own.n} הוא הבעלים החדש של ${TN(c.id)}.`,'good',c.id)}
const foundFee=c=>({isr:.25,eng:.9,ned:.35,por:.35}[c]||.5);
function found(o){const w=inLg(o.c,4).filter(t=>!club(t.id)).sort((a,b)=>a.r-b.r)[0],tot=foundFee(o.c)+o.cash;if(tot>S.W||S.my.some(c=>S.T[c.id].c===o.c))return null;S.W-=tot;
 const avg=inLg(o.c,4).reduce((s,t)=>s+t.r,0)/inLg(o.c,4).length;realOf(w.id).forEach(p=>{S.RP=S.RP.filter(x=>x!==p);toWorld(p)});Object.assign(w,{n:o.n,k:o.k,r:avg-3,b:avg-3,mine:1});const c=makeClub(w.id,{st:o.st});c.base*=.45;c.cap=1200;c.cash=o.cash+(S.scn&&S.scn.k==='zero'?commOf(avg)*1.2:0);c.debt=0;c.founded=S.season;c.spo={shirt:null,kit:null,name:null};c.mgr=null;for(const k in FAC)c.fac[k]=0;c.mood=68;
 adopt(c,tot);c.mood=68;return c}
function sellClub(c,price){const get=price*c.own/100;S.W+=get;const t=S.T[c.id];lendSold(c);loansBack(c);t.r=t.b=clubR(c);S.my=S.my.filter(x=>x!==c);c.P.forEach(p=>{if(p.real)S.RP.push({...p,tm:c.id})});S.cur=0;S.inbox=S.inbox.filter(i=>i.c!==c.id);news(`${S.own.n} מכר את ${TN(c.id)} תמורת ${fm(get)}.`);S.sold=Math.max(S.sold||0,get-c.inv)}

/* ---------- מאמנים ---------- */
function mkMgr(r,c){const q=clamp(r+gs()*5,30,92),nat=natIn(c),g=k=>Math.round(clamp(q+gs()*7+k,25,97)),tac=g(0),mot=g(0),dev=g(0);const o=(tac+mot)/2;
 return{id:S.nid++,n:mkName(nat),nat,age:ri(36,66),tac,mot,dev,ego:ri(15,90),w:Math.max(.02,.035*Math.pow(1.13,o-50)*rf(.8,1.25)),y:ri(1,3),rel:60,sty:pick(['לחץ גבוה','החזקת כדור','הגנה ומתפרצות','משחק ישיר','גמיש'])}}
function mgrList(c){if(!c.ml||c.mlw!==S.season*100+Math.floor(S.week/4)){c.mlw=S.season*100+Math.floor(S.week/4);c.ml=[...Array(7)].map((_,i)=>mkMgr(c.rep+(i-2)*1.6+(S.own.bg==='star'?2:0),S.T[c.id].c));c.ml.forEach(m=>{const g=(m.tac+m.mot)/2-c.rep;m.w*=1+Math.max(0,g-4)*.09});c.ml=[...freeCo(c),...c.ml].slice(0,7)}return c.ml}
const fireCost=c=>c.mgr?c.mgr.w*c.mgr.y*.5:0;
function hire(c,m){if(c.mgr)fire(c);c.mgr={...m,y:3,rel:65};c.mgn={w:abs()};c.ml=c.ml.filter(x=>x.id!==m.id);S.inbox=S.inbox.filter(i=>!(i.c===c.id&&(i.t==='nomgr'||i.t==='mgrdeal')));c.P.forEach(p=>p.m=clamp(p.m+4,0,100));styHire(c);if(m.from!=null)wvS().cf=wvS().cf.filter(x=>x.n!==m.n);news(`${m.n} הוא המאמן החדש של ${TN(c.id)}.`,'',c.id)}
function fire(c){if(!c.mgr)return;coachOut(c);led(c,'misc',-fireCost(c));news(`${c.mgr.n} פוטר מ${TN(c.id)}. פיצויים: ${fm(fireCost(c))}.`,'bad',c.id);c.mgr=null;S.inbox=S.inbox.filter(i=>!(i.c===c.id&&(i.t==='req'||i.t==='mgrdeal'||i.t==='poach'||i.t==='co'||i.t==='ask')))}

/* ---------- שוק ---------- */
function market(c){const t=S.T[c.id],L=[],rx=1+richX(c);for(let i=0;i<22+sctOf(c)*7;i++){const pos=pick('GDDDMMMFFF'),up=rf(-3,7+sctOf(c)),q=t.r+up+rf(-1,1),p=mkP(pos,q>88?88+(q-88)*.35:q,t);const near=S.T.filter(x=>x.id!==c.id&&Math.abs(x.r-p.o)<7);const far=near.filter(x=>realOf(x.id).length<11),f=far.length?pick(far):near.length?pick(near):null;
  p.w*=(1+Math.max(0,p.o-c.rep-2)*.11)*rx;L.push({...p,from:f?f.id:null,ln:p.age<=24?R()<.45:R()<.15,fee:valOf(p)*rx*rf(1.05,1.5)*(1-.03*sctOf(c))})}
 const rl=shuf(S.RP.filter(p=>p.o>t.r-3&&p.o<t.r+7+sctOf(c))).slice(0,14+sctOf(c)*3);c.mk=L;rl.forEach(p=>offerReal(c,p));return L}
const mk=(c,id)=>c.mk.find(p=>p.id===id);
function sign(c,m,fee){const{from,fee:_,tries,ct,ln,nx,...p}=m;if(p.real)S.RP=S.RP.filter(x=>x.n!==p.n);if(from!=null&&!club(from)&&p.o>S.T[from].r)S.T[from].r-=(p.o-S.T[from].r)*.08;c.P.push({...p,y:3+(p.age<30?1:0),m:75,paid:fee});onSign(c,p,fee);c.mk=c.mk.filter(x=>x.id!==m.id);led(c,'tout',-fee);c.bud.tr-=fee;const star=p.o-xiAvg(c);if(star>1.5)c.mood=clamp(c.mood+Math.min(8,star*1.6),0,100);S.inbox=S.inbox.filter(i=>!(i.t==='req'&&i.d.l.includes(m.id)));news(`${p.n} (${PNM[p.pos]}, ${p.o}) חתם ב${TN(c.id)}${from!=null?' מ'+TN(from):''} תמורת ${fm(fee)}.`,'good',c.id)}
function bidP(c,id,pc){const m=mk(c,id);const fee=m?feeOf(m)*pc:0,e=noBuy(c,m,fee)||agBusy(m);if(e)return{ok:0,m:e};
 if(pc>=1||R()<(pc>=.88?.5:.2)+.08*c.staff.dof+nego()){dealNew(c,m,fee,'new');return{ok:1,deal:1}}
 m.tries=(m.tries||0)+1;m.fee*=1.05;if(m.tries>=3){c.mk=c.mk.filter(x=>x!==m);return{ok:0,m:'המועדון המוכר ניתק מגע.'}}return{ok:0,m:`סירבו. עכשיו דורשים ${fm(feeOf(m))}.`}}
function sellP(c,id,v,to){const p=c.P.find(x=>x.id===id);if(!p)return;rmSell(c,p);onSell(c,p,v);sold(c,v,to);if(p.so!=null&&!club(p.so))led(c,'tout',-v*.15);delete p.so;const best=[...c.P].sort((a,b)=>b.o-a.o).indexOf(p)<3;exlAdd(c,p,v,to);c.P=c.P.filter(x=>x!==p);toWorld(p,to);led(c,'tin',v);c.bud.tr+=v*.5;if(best)c.mood=clamp(c.mood-6,0,100);fill(c);news(`${p.n} נמכר מ${TN(c.id)} תמורת ${fm(v)}.`,'',c.id)}
function fill(c){const t=S.T[c.id],need={G:2,D:6,M:5,F:4};for(const k in need)while(c.P.filter(p=>p.pos===k).length<need[k])c.P.push(mkP(k,S.T[c.id].r-6+gs(),t,{age:ri(18,21),y:2}))}
const opin=(c,p)=>{const l=xi(c).filter(x=>x&&x.pos===p.pos).map(x=>x.o),mn=Math.min(...l);return p.o>=Math.max(...l)?'שחקן מפתח':p.o>mn?'ישחק בהרכב':p.p>mn+3?'לעתיד':'לא צריך אותו'};
/* חוזים שנגמרים בקיץ, מהשווה ביותר */
/* מאיפה מתחיל המשא ומתן: השכר היום, אבל לא יותר מ-18% מעל השווי שלו. אחרת כל הארכה מתנפחת על הקודמת */
const curW=(c,p)=>Math.min(p.w,wageOf(p.o,S.T[c.id])*domW(c)*1.18);
const conL=c=>c.P.filter(p=>p.y<=1&&p.loan==null).sort((a,b)=>valOf(b)-valOf(a)),renewW=(c,p,k=1.12)=>Math.max(curW(c,p),wageOf(p.o,S.T[c.id])*domW(c)*(1+richX(c)))*k;
function renew(c,p,k=1.12){p.w=renewW(c,p,k);p.y+=3;p.m=clamp(p.m+10,0,100)}
function mkReq(c){const x=xi(c),wk=['G','D','M','F'].map(k=>[k,x.filter(p=>p&&p.pos===k).reduce((s,p,_,a)=>s+p.o/a.length,0)]).sort((a,b)=>a[1]-b[1]),pos=R()<.65?wk[0][0]:pick('DMF'),mn=Math.min(...x.filter(p=>p&&p.pos===pos).map(p=>p.o),99);
 const l=c.mk.filter(p=>p.pos===pos&&p.o>mn&&feeOf(p)<Math.max(c.bud.tr,sz(c)*.3)*1.4&&feeOf(p)<c.cash*1.2&&!noBuy(c,p,0)).sort((a,b)=>(b.o-a.o)||(a.fee-b.fee)).slice(0,2);if(!l.length)return;
 const lf=feeOf(l[0]);if(!contested(c,l[0])&&lf<=c.auto&&lf<=c.bud.tr&&lf<=c.cash&&wages(c)+l[0].w<=c.bud.wage&&c.P.length<30&&!(c.ban>=S.season)){sign(c,l[0],lf);c.mgr.rel=clamp(c.mgr.rel+3,0,100);return}
 add(c,'req',{pos,l:l.map(p=>p.id)},2)}
function mkSell(c){const p=pickW(c.P.filter(p=>p.loan==null),p=>Math.pow(Math.max(1,p.o-S.T[c.id].r+6),1.5));if(!p||S.inbox.some(i=>i.t==='sell'&&i.d.p===p.id))return;const q=bidFor(c,p,.85,1.4,c.nem);if(!q)return;riv(q.b);add(c,'sell',{p:p.id,b:q.b,v:q.v},2)}

/* ---------- ספונסרים ---------- */
const SPN={shirt:'חולצה',kit:'ציוד',name:'שם האצטדיון'},SPV={shirt:.4,kit:.2,name:.16};
function offerSpo(c,k){if(has(c,'spo'+k))return;const v=sz(c)*SPV[k]*(1+.07*c.staff.mkt)*(.9+c.mood/400),b=shuf([...BRANDS]);
 add(c,'spo'+k,{k,o:[{n:b[0],v:v*rf(.95,1.1),y:3},{n:b[1],v:v*.72,y:1,wb:v*.028},{n:pick(SHADY),v:v*1.5,y:2,bad:1}]},7)}

/* ---------- עונה נגמרת ---------- */
function endSeason(){const old={},rec=[];S.euq=qualify();
 for(const k in S.L){old[k]=table(k);const t=S.T[old[k][0]];if(t.t===1||club(t.id))trophy(t.id,'אליפות '+lname(t),COUNTRY[t.c].tv[t.t-1]*.25)}
 for(const c of S.my){const t=S.T[c.id],k=lkey(t),n=old[k].length,pos=old[k].indexOf(c.id)+1,ud=COUNTRY[t.c].updn;
  const up=t.t>1&&pos<=ud,dn=t.t<4&&pos>n-ud;const need=[n-(t.t<4?ud:0),Math.ceil(n*.65),n/2,t.t===1?Math.min(COUNTRY[t.c].tv[0]>10?7:4,EUQN[t.c]+EUQ2[t.c]):ud,1][c.goal],met=pos<=need;
  const op=['gate','tv','spo','merch','city','prize','tin','tout','wages','staff','interest','wom','chan'].reduce((s,x)=>s+(c.led[x]||0),0),rev=['gate','tv','spo','merch','city','prize'].reduce((s,x)=>s+(c.led[x]||0),0);
  led(c,'prize',COUNTRY[t.c].tv[t.t-1]*.1*(n-pos)/n);if(up)led(c,'prize',COUNTRY[t.c].tv[t.t-2]*.15);
  if(t.t<=2&&op<-rev*.45){c.ffp++;if(c.ffp>=2){c.pen=6;c.ban=S.season+1;news(`${TN(c.id)} הפרה את כללי ההוצאות: 6 נקודות פחות ואיסור העברות בעונה הבאה.`,'bad',c.id)}else news(`אזהרה ל${TN(c.id)}: ההפסד השוטף גבוה מדי. עונה נוספת כזאת תביא עונש.`,'bad',c.id)}else c.ffp=0;
  if(c.mgr){c.mgr.rel=clamp(c.mgr.rel+(met?10:-6),0,100);c.mgr.y--}
  c.mood=clamp(c.mood+(met?5:-7)+(up?18:0)-(dn?22:0),3,100);
  const eu=[1,2].find(k=>S.euq[k].includes(c.id));
  rec.push({t0:t.t,id:c.id,t:TN(c.id),lg:lname(t),pos,n,up,dn,met,goal:GOALS[c.goal],rev,op,cash:c.cash,eu,top:[...c.P].sort((a,b)=>b.g-a.g)[0],val:0});rec.at(-1).aw=awards(c,rec.at(-1));rec.at(-1).sum=sumUp(c,rec.at(-1))}
 goalYear(old);foeYear(old);S.my.forEach(c=>{const r=rec.find(x=>x.id===c.id);r.wom=womYear(c)});woYear(old);ownerYear();heirYear();realYear();S.my.forEach(loansBack);
 // עליות וירידות
 for(const c in COUNTRY){const u=COUNTRY[c].updn;for(let t=1;t<4;t++){const A=old[c+t],B=old[c+(t+1)];A.slice(-u).forEach(id=>{const x=S.T[id];x.t=t+1;if(!club(id))x.b-=1});B.slice(0,u).forEach(id=>{S.T[id].t=t;const x=S.T[id];if(!club(id)){x.b+=1.2;x.r+=1.8}})}}
 /* קבוצות עולות ויורדות בין עונות: מגמה איטית, ועונות טובות וחלשות */
 for(const t of S.T)if(!club(t.id)){t.b=clamp(t.b+gs()*.7,30,92);t.r=clamp(t.r+(t.b-t.r)*.6+gs()*3.6,30,92)}
 worldYear();
 for(const k of[1,2])for(const id of S.euq[k]){const c=club(id);if(c)led(c,'prize',euPrize[k].in)}
 for(const c of S.my){const t=S.T[c.id],r=rec.find(x=>x.id===c.id),gone=[],wk=[];let gv=0;yearClub(c,r);
  c.P=c.P.filter(p=>{p.age++;p.y--;if(p.age<=23)p.o=Math.min(p.p,Math.round(p.o+rf(.1,.4)*(p.p-p.o)*(.7+byL(c,'campus',[0,.15,.2,.25])+.09*c.fac.train+(c.mgr?c.mgr.dev:40)/220)));else if(p.age>=31)p.o-=Math.round(rf(0,1)*(p.age-29)*.55);const k=peakDn(p);if(k){p.o-=k;if(p.age<30)p.p=Math.max(p.o,p.p-k);wk.push(p.n)}p.g=p.ap=0;if(p.y<=0||(p.real?p.age>38&&R()<.45:p.age>37)){if(p.y<=0)toWorld(p);if(p.o>=clubR(c)-2){gone.push(p.n);if(p.y<=0)gv+=valOf(p)}return false}return true});
  if(wk.length)news(`קשה להישאר בפסגה. ירדו ברמה אחרי העונה: ${wk.slice(0,4).join(', ')}${wk.length>4?` ועוד ${wk.length-4}`:''}.`,'bad',c.id);
  const kids=youthYear(c);
  if(c.P.length<20){for(const pos of shuf([...'DMFDMF']))if(c.P.length<20)c.P.push(mkP(pos,t.r-3+gs()*2,t))}fill(c);
  if(c.P.length>30)c.P=c.P.sort((a,b)=>b.o+b.p*.3-a.o-a.p*.3),c.P.splice(30).forEach(p=>toWorld(p)),fill(c);
  for(const k in c.spo)if(c.spo[k]&&--c.spo[k].y<=0)c.spo[k]=null;
  if(c.mgr&&c.mgr.y<=0){news(`החוזה של ${c.mgr.n} הסתיים.`,'',c.id);c.mgr=null}
  c.rep+=(tr(c.id)-c.rep)*.35+(r.up?1.5:r.dn?-1.5:0);c.base+=(attOf(c.rep,t.c)*(.75+c.mood/200)-c.base)*.3+c.base*Math.min(.06,c.bud.mkt/Math.max(.02,sz(c))*.12);
  c.pk=Math.max(c.rep,pkOf(c)-.7);t.r=clubR(c);t.b=t.r;const od=px({c:t.c,t:t.t+(r.up?1:r.dn?-1:0)})||px(t);c.price=Math.max(1,Math.round(c.price*px(t)/od));
  if(c.debt>0){const v=c.debt*.1;c.debt-=v;led(c,'loan',-v)}taxYear(c);
  r.sum.c1=c.cash;brandYear(c,r);r.sum.gv=gv;r.sum.vp=[c.vp||null,valParts(c)];Object.assign(r,{gone,kids,led:{...c.led},val:clubVal(c)});c.hist.push({s:S.season,lg:r.lg,pos:r.pos,up:r.up,dn:r.dn,rev:r.rev,val:r.val,cash:c.cash,mood:c.mood,at:attAvg(c),t:r.t0});memYear(c,r)}
 scnYear(rec); powerYear(rec);S.rec={s:S.season,l:rec};S.log.push({s:S.season,W:S.W,V:S.my.reduce((s,c)=>s+clubVal(c)*c.own/100,0)});S.over=1}
function nextSeason(){S.over=0;S.cel=[];S.season++;S.inbox=[];S.neg={};ntSummer();startSeason();ntNews();powerStart();worldStart();for(const c of S.my)if(c.pen){S.T[c.id].s[6]-=c.pen;c.pen=0}polAll()}

/* ---------- דילמות ---------- */
/* קהל מאוהב כבר קשה להלהיב: תוספת אהדה נחלשת ככל שהיא גבוהה */
const mo=(c,v)=>c.mood=clamp(c.mood+(v<0?v*dif().m*byL(c,'hosp',[1,.85,.78,.72]):v*clamp((104-c.mood)/55,.12,1)),0,100),rl=(c,v)=>{if(c.mgr)c.mgr.rel=clamp(c.mgr.rel+(v<0?v*CTY[coa(c.mgr).t].hurt:v),0,100)},pm=(c,v)=>c.P.forEach(p=>p.m=clamp(p.m+v,5,100)),pay=(c,k)=>led(c,'misc',-sz(c)*k),eu=(c,k)=>fm(sz(c)*k);
const EV={
tv:{t:'סדרה דוקומנטרית',d:c=>`חברת הפקה רוצה להיכנס עם מצלמות לחדר ההלבשה של ${TN(c.id)} לכל העונה.`,o:[['לפתוח להם הכול',c=>'+'+eu(c,.15)+', המאמן יתעצבן',c=>{pay(c,-.15);rl(c,-12);c.base*=1.03;return'הסדרה להיט. המאמן פחות.'}],['רק את המשרדים',c=>'+'+eu(c,.05),c=>{pay(c,-.05);return'יצאו שלושה פרקים משעממים. הצ׳ק נפרע.'}],['לא תודה',()=>'שקט',c=>{rl(c,3);return'המאמן הודה לך על השקט.'}]]},
ultras:{t:'ראשי האוהדים בלשכה',d:c=>'הם מבקשים להוזיל כרטיסים ביציע העממי ולממן תפאורה.',o:[['לממן ולהוזיל',c=>'-'+eu(c,.04)+', הקהל מרוצה',c=>{pay(c,.04);mo(c,9);return'היציע שר את השם שלך.'}],['רק תפאורה',c=>'-'+eu(c,.015),c=>{pay(c,.015);mo(c,4);return'התפאורה יפה. הם רצו יותר.'}],['לסרב',()=>'הקהל כועס',c=>{mo(c,-7);return'שלט נגדך נתלה בשער 7.'}]]},
night:{t:'שחקן נתפס במועדון לילה',ok:c=>fic(c),d:c=>`${fic(c).n} צולם בארבע בבוקר, יומיים לפני משחק.`,o:[['קנס כבד',c=>'מחזק משמעת, השחקן ייעלב',c=>{const p=fic(c)||top1(c);p.m-=20;rl(c,5);pay(c,-.01);return'הקנס פורסם. חדר ההלבשה הבין את המסר.'}],['לתת למאמן לטפל',()=>'המאמן יעריך',c=>{rl(c,8);return'המאמן סגר את זה בדלתיים סגורות.'}],['לגבות אותו פומבית',()=>'השחקן מרוצה, הקהל פחות',c=>{(fic(c)||top1(c)).m=95;mo(c,-4);rl(c,-6);return'הוא הבקיע ושלח לך נשיקה ליציע.'}]]},
city:{t:'ראש העיר מתקשר',d:c=>'העירייה תשתתף בשיפוץ המתקנים, אם תממן מגרשים לילדי העיר.',o:[['לחתום',c=>'-'+eu(c,.05)+', שיפור באוהדים ובאקדמיה',c=>{pay(c,.05);mo(c,6);c.base*=1.03;return'שלושה מגרשים חדשים. מאות ילדים בחולצות שלך.'}],['לדרוש מענק קודם',()=>'הימור',c=>{if(R()<.45){pay(c,-.08);return'העירייה מצמצה ראשונה. התקבל מענק.'}mo(c,-3);return'ראש העיר סיפר לעיתונות שאתה חמדן.'}],['לוותר',()=>'כלום לא קורה',()=>'השיחה הסתיימה בנימוס.']]},
press:{t:'ראיון סוף שבוע',d:c=>`שואלים אותך אם ${c.mgr?c.mgr.n+' יישאר':'יגיע מאמן'} עד סוף העונה.`,o:[['"יש לו גיבוי מלא"',()=>'המאמן רגוע',c=>{rl(c,8);return'כותרת: הבעלים מגבה.'}],['"נבחן תוצאות"',()=>'לחץ, לטוב ולרע',c=>{rl(c,-8);pm(c,R()<.5?6:-4);return'המאמן קרא את זה בעיתון.'}],['"אנחנו הולכים לזכות באליפות"',()=>'הקהל עף, הציפיות גם',c=>{mo(c,7);c.exp=Math.max(1,c.exp-2);return'הציטוט הודפס על חולצות.'}]]},
tax:{t:'ביקורת ברשות המיסים',d:c=>'מבקרים מבקשים את הספרים של שלוש השנים האחרונות.',o:[['לשתף פעולה',c=>'-'+eu(c,.04),c=>{pay(c,.04);return'שילמתם הפרש קטן והתיק נסגר.'}],['עורכי דין יקרים',c=>'-'+eu(c,.02)+', סיכון',c=>{pay(c,.02);if(R()<.55)return'עורכי הדין ניצחו.';pay(c,.1);return'הפסדתם. הקנס כואב.'}]]},
bonus:{t:'השחקנים רוצים מענק',d:c=>`הקפטן ${top1(c).n} מבקש מענק ניצחונות לכל הסגל.`,o:[['לאשר',c=>'-'+eu(c,.06)+', מורל גבוה',c=>{pay(c,.06);pm(c,12);return'מחיאות כפיים בחדר ההלבשה.'}],['רק אם עומדים ביעד',()=>'פשרה',c=>{pm(c,4);return'הם לחצו ידיים.'}],['לסרב',()=>'מורל יורד',c=>{pm(c,-9);return'האימון היום היה שקט מאוד.'}]]},
pitch:{t:'הדשא הרוס',d:c=>'אחרי שבועיים של גשם המגרש נראה כמו שדה תפוחי אדמה.',o:[['דשא חדש',c=>'-'+eu(c,.05),c=>{pay(c,.05);pm(c,3);return'משטח חלק. גם השופט החמיא.'}],['לתקן ולקוות',()=>'סיכון לפציעה',c=>{if(R()<.5)return'החזיק מעמד.';const p=top1(c);p.inj=ri(3,6);return`${p.n} נפצע באימון.`}]]},
partner:{t:'משקיע מחפש כניסה',d:c=>`קרן השקעות מציעה ${fm(clubVal(c)*.13)} לקופת המועדון תמורת 10% מהמניות.`,ok:c=>c.own>=70&&!c.bo,o:[['למכור 10%',c=>'+'+fm(clubVal(c)*.13),c=>{led(c,'own',clubVal(c)*.13);c.own-=10;return'יש לך שותף. הוא מתקשר הרבה.'}],['לשמור על שליטה מלאה',()=>'נשאר שלך',()=>'הם אמרו שיחזרו.']]},
legend:{t:'אגדת המועדון רוצה לחזור',d:c=>'שחקן העבר הכי אהוב ביציע מבקש תפקיד ייצוגי.',o:[['למנות לנשיא כבוד',c=>'-'+eu(c,.02)+', הקהל מתרגש',c=>{pay(c,.02);mo(c,8);return'הוא בכה במסיבת העיתונאים.'}],['תפקיד באקדמיה',()=>'הנערים מרוויחים',c=>{c.P.filter(p=>p.age<=20).forEach(p=>p.p=Math.min(95,p.p+1));mo(c,3);return'הוא מגיע לאימונים לפני כולם.'}],['אין מקום',()=>'הקהל נעלב',c=>{mo(c,-6);return'הוא התראיין. לא לטובתך.'}]]},
kit:{t:'חולצה שלישית נועזת',d:c=>'מחלקת השיווק עיצבה חולצה ורודה עם פלמינגו.',o:[['להשיק!',()=>'הימור',c=>{if(R()<.55){pay(c,-.12);return'אזלה מהמדפים תוך יומיים.'}mo(c,-5);pay(c,.02);return'הפכת לבדיחה ברשת.'}],['להישאר קלאסיים',()=>'בטוח',c=>{mo(c,2);return'האוהדים הוותיקים מאשרים.'}]]},
clash:{t:'המאמן והכוכב לא מדברים',ok:c=>c.mgr&&fic(c),d:c=>`${c.mgr.n} הוציא את ${fic(c).n} מהאימון. שניהם מחכים שתבחר צד.`,o:[['עם המאמן',()=>'המאמן מתחזק',c=>{rl(c,14);(fic(c)||top1(c)).m-=28;return'הכוכב מתאמן לבד השבוע.'}],['עם הכוכב',()=>'המאמן נפגע',c=>{rl(c,-18);(fic(c)||top1(c)).m=90;return'כולם יודעים עכשיו מי הבוס האמיתי.'}],['ארוחת ערב לשלושה',()=>'אולי יעבוד',c=>{if(R()<.6){rl(c,6);return'הקינוח פתר הכול.'}rl(c,-5);(fic(c)||top1(c)).m-=10;return'הם רבו גם על החשבון.'}]]},
camp:{t:'מחנה אימונים',d:c=>'המאמן מציע שבוע הכנה בחו"ל.',o:[['מלון חמישה כוכבים',c=>'-'+eu(c,.05)+', מורל וכושר',c=>{pay(c,.05);pm(c,9);rl(c,6);return'הקבוצה חזרה שזופה וחדה.'}],['מתחם צנוע',c=>'-'+eu(c,.015),c=>{pay(c,.015);pm(c,3);return'האוכל היה בסדר.'}],['נשארים בבית',()=>'חיסכון',c=>{rl(c,-5);return'המאמן אמר "בסדר" בטון שלא היה בסדר.'}]]},
women:{t:'להקים קבוצת נשים',ok:()=>0,d:c=>'ההתאחדות מציעה רישיון לקבוצת נשים תחת המועדון, במחיר מוזל. מתחילים בליגה השנייה.',o:[['להקים',c=>'-'+eu(c,.05)+', ועוד הוצאה שנתית',c=>{pay(c,.05);womStart(c,1);c.base*=1.02;mo(c,5);return'הקבוצה הוקמה. עכשיו צריך למנות מאמנת, תחת "קבוצה", בלשונית "נשים".'}],['לא השנה',()=>'אולי בהמשך',()=>'הרישיון עבר ליריבה העירונית.']]},
storm:{t:'סערה פגעה בגג היציע',d:c=>'צריך לתקן לפני משחק הבית הבא.',o:[['תיקון מלא',c=>'-'+eu(c,.06),c=>{pay(c,.06);return'הגג חזק מתמיד.'}],['טלאי זול',c=>'-'+eu(c,.015)+', הקהל יירטב',c=>{pay(c,.015);mo(c,-5);return'דולף בדיוק מעל המנויים הוותיקים.'}]]},
viral:{t:'ילד ביציע הפך לוויראלי',d:c=>'סרטון של ילד בוכה מאושר אחרי שער שלכם צבר 40 מיליון צפיות.',o:[['להזמין אותו לעלות עם השחקנים',()=>'הקהל מתאהב',c=>{mo(c,7);c.base*=1.02;return'הוא החזיק לקפטן את היד כל הדרך.'}],['למכור חולצה עם התמונה שלו',()=>'כסף, וסיכון',c=>{pay(c,-.06);mo(c,-3);return'נמכר מצוין. ההורים פחות אהבו.'}]]}};
const fic=c=>[...c.P].filter(p=>!p.real).sort((a,b)=>b.o-a.o)[0]; // דילמות מביכות נופלות רק על שחקנים בדויים
const top1=c=>[...c.P].sort((a,b)=>b.o-a.o)[0];
// בחירת האירוע והתצוגה שלו: events.js

/* ---------- תיבת ההחלטות ---------- */
const P=(c,id)=>c.P.find(p=>p.id===id);
const swapLoan=(c,v)=>{c.debt+=v;led(c,'loan',v)};
const maxLoan=c=>Math.max(0,revOf(c)*.7-c.debt);
function view(i){const c=club(i.c),d=i.d,g=c.mgr?c.mgr.n:'המאמן הזמני';let k;
 if(i.t.startsWith('spo')){return{t:'ספונסר: '+SPN[d.k],d:'שלוש הצעות על השולחן. הסכומים לשנה.',o:d.o.map(o=>[o.n,`${fm(o.v)}, ${o.y===1?'שנה אחת':o.y+' שנים'}${o.wb?`, ועוד ${fm(o.wb)} על כל ניצחון בליגה`:''}${o.bad?', הקהל לא יאהב':''}`,()=>{c.spo[d.k]={n:o.n,v:o.v,y:o.y,wb:o.wb};if(o.bad)mo(c,-8);if(d.k==='name'){mo(c,-3);c.st=o.n+' ארנה'}return`נחתם הסכם עם ${o.n}.`}])}}
 switch(i.t){
 case'ev':return evView(i,c);
 case'yth':case'life':return lview(i,c);
 case'co':return cview(i,c);
 case'ask':return askView(i,c);
 case'xv':return xvView(i,c);
 case'pc':return pcView(i,c);
 case'arc':return arcView(i,c);
 case'cla':case'rol':return dealView(i,c);
 case'riv':case'bet':case'dead':return rview(i,c);
 case'budget':return{t:'תקציב העונה מחכה לאישורך',d:`היעד שהוצע: ${GOALS[c.goal]}. קבע תקציב העברות, תקרת שכר, אקדמיה, שיווק ומחיר כרטיס.`,go:'fin',o:[['לאשר את ההצעה',`העברות ${fm(c.bud.tr)}, שכר ${fm(c.bud.wage)}`,()=>'התקציב אושר.']]};
 case'foe':return foeView(i,c);
 case'fin':return finView(i,c);
 case'nomgr':return{t:'אין מאמן',d:'מאמן זמני מנהל את הקבוצה והתוצאות ייפגעו. בחר מאמן מהרשימה.',go:'mgr',o:[]};
 case'req':{const l=d.l.map(x=>mk(c,x)).filter(Boolean);return{t:`${g} מבקש חיזוק ב${PNM[d.pos]}`,d:`נשארו ${fm(Math.max(0,c.bud.tr))} בתקציב ההעברות ו-${fm(c.cash)} בקופה.`,pl:l,o:[...l.flatMap(p=>contested(c,p)?[[`להיכנס למכרז על ${p.n}`,`מחיר מבוקש ${fm(feeOf(p))}, יש מתחרים`,()=>({keep:1,auc:p.id})]]:[[`להביא את ${p.n}`,`${fm(feeOf(p))} ושכר ${fm(p.w)} לשנה`,()=>{const r=bidP(c,p.id,1);r.keep=1;return r}],[`להציע פחות על ${p.n}`,fm(feeOf(p)*.88),()=>{const r=bidP(c,p.id,.88);r.keep=!!mk(c,p.id);return r}]]),['לא עכשיו','המאמן יתאכזב',()=>{rl(c,-6);return'סירבת לבקשה.'}]]}}
 case'sell':{const p=P(c,d.p);if(!p)return{t:'ההצעה בוטלה',d:'השחקן כבר לא בסגל.',o:[['סגור','',()=>'']]};return{rv:d.b,t:`${TN(d.b)} רוצה את ${p.n}`,d:`ההצעה: ${fm(d.v)}. השווי המוערך: ${fm(valOf(p))}. התקציב שנשאר להם לחלון: ${fm(Math.max(d.v,buyLeft(d.b)))}. ${satOf(c)<1?`כבר מכרת ${mkS().n[c.id]} שחקנים בחלון הזה, והקונים מציעים פחות. `:''}${c.mgr?g+' אומר: "'+opin(c,p)+'".':''}`,pl:[p],o:[['למכור',fm(d.v),()=>{const key=opin(c,p);sellP(c,p.id,d.v,d.b);if(key!=='לא צריך אותו')rl(c,-7);rr(d.b,4,`קנה ממך את ${p.n}`);return`${p.n} נמכר תמורת ${fm(d.v)}.`}],['לפתוח מכרז','כמה מועדונים יתחרו, אולי יותר ואולי פחות',()=>{const key=opin(c,p);if(key!=='לא צריך אותו')rl(c,-7);return sellAuc(c,p,d.b,d.v)}],['לדרוש 25% יותר',fm(d.v*1.25),()=>{if(d.v*1.25>buyLeft(d.b)*1.001)return'"זה כל מה שיש לנו," הם אמרו, ופרשו מהמשא ומתן.';if(R()<.4+.08*c.staff.dof){sellP(c,p.id,d.v*1.25,d.b);rl(c,-6);return'הם הסכימו לשלם.'}return'הם פרשו מהמשא ומתן.'}],['לא למכירה','השחקן יבין, או לא',()=>{p.m-=d.v>valOf(p)*1.2?14:4;rl(c,4);rr(d.b,-5,`סירבת למכור לו את ${p.n}`);return'ההצעה נדחתה.'}]]}}
 case'contracts':{const l=conL(c),key=l.filter(p=>opin(c,p)!=='לא צריך אותו');return{t:l.length===1?'חוזה אחד מסתיים בקיץ':`${l.length} חוזים מסתיימים בקיץ`,d:l.length?`${d.l?'הזדמנות אחרונה. ':''}מי שלא יוארך יעזוב בחינם. ביחד הם שווים ${fm(l.reduce((s,p)=>s+valOf(p),0))}.${d.l?'':S.week<19?' חלון המכירות נפתח בשבוע 19, למי שמעדיף למכור.':''}`:'כל החוזים כבר טופלו.',hot:d.l&&key.length,pl:l.slice(0,3),con:1,o:[['להאריך לכולם',`+${fm(l.reduce((s,p)=>s+renewW(c,p)-p.w,0))} לשנה`,()=>{l.forEach(p=>renew(c,p));return'כולם חתמו.'}],['רק למי שהמאמן צריך',key.length===1?'שחקן אחד':key.length+' שחקנים',()=>{key.forEach(p=>renew(c,p));return key.length===1?'שחקן אחד חתם.':`${key.length} שחקנים חתמו.`}],['לשחרר את כולם','חיסכון בשכר',()=>{pm(c,-3);return'החוזים יסתיימו בקיץ.'}]]}}
 case'mgrdeal':if(!c.mgr)return{t:'חוזה המאמן',d:'אין מאמן.',o:[['סגור','',()=>'']]};return{t:`החוזה של ${g} מסתיים`,d:`יחסים איתך: ${Math.round(c.mgr.rel)} מ-100. מקום נוכחי: ${posOf(c.id)}.`,o:[['להאריך בשלוש שנים','העלאה של 20%',()=>{c.mgr.w*=1.2;c.mgr.y+=3;rl(c,12);return'נחתם חוזה חדש.'}],['שנה אחת בלבד','באותו שכר',()=>{if(c.mgr.rel<40)return'הוא סירב לשנה אחת.';c.mgr.y+=1;return'חתם לעוד שנה.'}],['לא להאריך','יעזוב בקיץ',()=>{rl(c,-10);return'הודעת לו שזו העונה האחרונה.'}]]};
 case'poach':if(!c.mgr)return{t:'הצעה למאמן',d:'אין מאמן.',o:[['סגור','',()=>'']]};return{rv:d.b,t:`${d.b!=null?riv(d.b).n:'מועדון גדול'} רוצה את ${g}`,d:`מציעים לך פיצוי של ${fm(d.f)} כדי לשחרר אותו באמצע העונה.`,o:[['לשחרר',`+${fm(d.f)}`,()=>{led(c,'misc',d.f);c.mgr=null;mo(c,-6);return'הוא עזב עם חיוך.'}],['להעלות לו את השכר','30% יותר',()=>{c.mgr.w*=1.3;rl(c,15);return'הוא נשאר.'}],['לסרב','היחסים ייפגעו',()=>{rl(c,-14);return'הוא נשאר, בפנים חמוצות.'}]]};
 case'protest':return{t:'הפגנה מול היציע המרכזי',d:'מאות אוהדים שרים שתלך הביתה.',o:[['לרדת לדבר איתם','דורש אומץ',()=>{const g=R()<.6;mo(c,g?14:-4);return g?'הקשיבו לך. חלקם אפילו לחצו יד.':'זרקו עליך כוס בירה.'}],['כרטיסים חינם למשחק הבא','-'+eu(c,.05),()=>{pay(c,.05);mo(c,10);return'היציע התמלא.'}],['להתעלם','זה יחמיר',()=>{mo(c,-5);return'השירה התחזקה.'}]]};
 case'buyout':return{t:`הצעה לקנות את ${TN(c.id)}`,d:`קבוצת משקיעים מציעה ${fm(d.v)}. השווי המוערך ${fm(clubVal(c))}. החלק שלך: ${c.own}%.`,o:[['למכור את המועדון','+'+fm(d.v*c.own/100)+' להון האישי',()=>{sellClub(c,d.v);return'מכרת. הארנק מלא והכיסא ריק.'}],['המועדון לא למכירה','הקהל יעריך',()=>{mo(c,5);return'הודעת לתקשורת: אני כאן כדי להישאר.'}]]};
 case'crisis':{const need=-c.cash+revOf(c)*.05,b=c.P.filter(p=>p.loan==null).sort((a,b)=>valOf(b)-valOf(a))[0],o=[];if(S.W>=need)o.push(['להזרים מהכיס',fm(need),()=>{inject(c,need);return'הזרמת כסף והמשכורות שולמו.'}]);if(maxLoan(c)>need)o.push(['הלוואה מהבנק',fm(need),()=>{swapLoan(c,need);return'הבנק אישר.'}]);o.push([`למכור מיד את ${b.n}`,fm(valOf(b)*.75),()=>{sellP(c,b.id,valOf(b)*.75);rl(c,-10);return'נמכר במחיר חיסול.'}]);return{t:'הקופה ריקה',d:`יתרה: ${fm(c.cash)}. בלי פתרון תוך ${i.x} שבועות המועדון ייכנס לפירוק זמני: 9 נקודות פחות ומכירת שחקנים.`,hot:1,o}}
 }return{t:'',d:'',o:[]}}
function inject(c,v){v=Math.min(v,S.W);S.W-=v;c.inv+=v;led(c,'own',v)}
function draw(c,v){v=clamp(v,0,c.cash);led(c,'own',-v);S.W+=v*c.own/100;mo(c,-Math.min(12,2+v/Math.max(.01,sz(c))*10))}
function decide(id,n){const i=S.inbox.find(x=>x.id===id);if(!i)return'';const o=view(i).o[n],mt=memPre(i,n);let r=o[2]();if(r&&(r.auc||r.pc||r.deal))return r;const keep=r&&r.keep;if(r&&r.m)r=r.m;if(!keep)S.inbox=S.inbox.filter(x=>x!==i);memPost(mt,r);checkAch();return r}
function lapse(i){const c=club(i.c);if(!c)return;if(i.t==='foe')return void foeView(i,c).o.at(-1)[2]();if(i.t==='arc')return arcLapse(i,c);if(i.t==='ev'&&EV[i.d.k]&&EV[i.d.k].lp){evView(i,c).o.at(-1)[2]();return}if(i.t==='cla')return dealView(i,c).o.at(-1)[2]();if(i.t==='req'||(i.t==='ask'&&askView(i,c).co))rl(c,-5);if(i.t==='crisis'&&c.cash<0){S.T[c.id].s[6]-=9;for(let k=0;k<4&&c.cash<revOf(c)*.03;k++){const b=c.P.filter(p=>p.loan==null).sort((a,b)=>valOf(b)-valOf(a))[0];sellP(c,b.id,valOf(b)*.5)}if(c.cash<0){c.debt+=-c.cash;c.cash=0}mo(c,-20);news(`${TN(c.id)} בפירוק זמני: 9 נקודות פחות.`,'bad',c.id)}if(i.t==='protest')mo(c,-4)}
function build(c,k,opt){if(c.build.some(b=>b.k===k))return'כבר בונים את זה.';let cost,w,to;if(k==='cap'){if(megGo(c,'arena'))return'בונים עכשיו אצטדיון חדש.';({cost,w,to}=capOpt(c)[opt])}else{if(c.fac[k]>=5)return'רמה מרבית.';cost=facCost(k,c.fac[k]);w=FAC[k].w}
 if(cost>c.cash)return'אין מספיק מזומן בקופה.';led(c,'build',-cost);c.build.push({k,w,tot:w,to});onBuild(c);return'העבודות התחילו.'}
function capOpt(c){const f=S.own.bg==='land'?.75:1,seat=n=>(n<6000?450:n<15000?1100:n<35000?2400:4200)*f;return[[1.2,8,'הרחבת יציע'],[1.6,16,'יציע חדש'],[2.4,30,'קומה שנייה מסביב']].map(([m,w,n])=>{const to=Math.min(110000,Math.round(c.cap*m/100)*100);return{n,to,w,cost:(to-c.cap)*seat(to)*(w===30?1.15:1)/1e6}})}
function rename(c,o){const t=S.T[c.id],was=t.n,big=o.n!==t.n||o.k.a!==t.k.a;t.n=o.n;t.k=o.k;c.st=o.st;for(const x of[...S.tro,...(S.cer||[])])if(x.t===was)x.t=o.n;if(big&&!t.mine)mo(c,-22);t.mine=1;return big}
function transferSis(a,b,p){const v=valOf(p);if(b.cash<v)return'אין מספיק כסף במועדון הקולט.';if(noBuyS(b))return'בתרחיש הזה המועדון הקולט לא קונה שחקנים.';if(b.P.length>=30)return'הסגל שם מלא.';if(!winOpen())return'חלון ההעברות סגור.';halAdd(a,p);p.g=p.ap=0;a.P=a.P.filter(x=>x!==p);b.P.push(p);led(a,'tin',v);led(b,'tout',-v);fill(a);news(`${p.n} עבר מ${TN(a.id)} ל${TN(b.id)}.`,'',a.id);news(`${p.n} עבר מ${TN(a.id)} ל${TN(b.id)}.`,'',b.id);return`${p.n} עבר ל${TN(b.id)} תמורת ${fm(v)}.`}

/* ---------- הישגים ---------- */
const ACH={own:['הבעלים','רכשת או הקמת מועדון',()=>S.my.length],found:['מאפס','הקמת מועדון חדש',()=>S.my.some(c=>c.founded)],up:['עולים!','עלייה ראשונה',()=>S.my.some(c=>c.hist.some(h=>h.up))],up3:['מהתחתית לצמרת','מועדון שהקמת מגיע לליגה הראשונה',()=>S.my.some(c=>c.founded&&S.T[c.id].t===1)],cup:['ארון גביעים','תואר ראשון',()=>S.tro.length],lg1:['אלוף המדינה','אליפות בליגה הראשונה',()=>S.tro.some(t=>Object.values(COUNTRY).some(c=>t.n==='אליפות '+c.L[0]))],cl:['מלך אירופה','זכייה בליגת האלופות',()=>S.tro.some(t=>t.n===EUN[1])],full:['אין מקום לזוז','אצטדיון של 50,000',()=>S.my.some(c=>c.cap>=50000)],two:['אימפריה','שני מועדונים בבעלותך',()=>S.my.length>=2],four:['קבוצת כדורגל עולמית','ארבעה מועדונים בבעלותך',()=>S.my.length>=4],love:['אחד משלנו','אהדת הקהל מעל 90',()=>S.my.some(c=>c.mood>=90)],flip:['עסקה טובה','מכרת מועדון ברווח',()=>S.sold>0],kid:['ילד בית','שחקן אקדמיה בהרכב',()=>S.my.some(c=>xi(c).some(p=>p&&p.home))],mega:['חותם על העיר','השלמת פרויקט גדול',()=>S.mg>0],bil:['מיליארדר','הון ושווי של מיליארד',()=>S.own.bg!=='heir'&&S.W+S.my.reduce((s,c)=>s+clubVal(c)*c.own/100,0)>=1000]};
function checkAch(){careerChk();goalChk();for(const k in ACH)if(!S.ach[k]&&ACH[k][2]()){S.ach[k]=S.season;S.newAch=k}}
