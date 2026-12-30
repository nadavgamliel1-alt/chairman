// פרישה, סיכום הדרך, והדור הבא. בלי נגיעה במסך.
const eraOf=()=>S.era||(S.era={s:S.log[0]?S.log[0].s:S.season,W0:(BACK.find(b=>b.id===S.own.bg)||{w:10}).w,tro:0,leg:0});
const eraNew=()=>S.era={s:S.season,W0:Math.max(.2,total()),tro:S.tro.length,leg:S.leg};
const troW=n=>n===EUN[1]?8:n===EUN[2]?5:n.startsWith('אליפות')?Object.values(COUNTRY).some(c=>n==='אליפות '+c.L[0])?4:1.5:2;
const p20=x=>Math.round(20*clamp(x,0,1));
/* חמישה חלקים, 20 נקודות לכל אחד */
function eraScore(){const e=eraOf(),tr0=S.tro.slice(e.tro),w=S.my.flatMap(c=>c.wom&&c.wom.tro||[]).filter(t=>t.s>=e.s),pts=tr0.reduce((s,t)=>s+troW(t.n),0)+w.length*1.5,W=total(),
 cl=S.my.map(c=>{const h=c.hist.filter(h=>h.s>=e.s),f=h[0],v=clubVal(c);return f?clamp(Math.log10(v/Math.max(.01,Math.min(f.val,v)))/1.2,0,1)*.6+clamp(((f.t||S.T[c.id].t)-S.T[c.id].t)/3,0,1)*.4+(S.T[c.id].t===1?.15:0):.1}),
 pr=S.my.flatMap(c=>c.prom.filter(p=>p.r)),kept=pr.length?pr.filter(p=>p.r>0).length/pr.length:.5,md=S.my.length?S.my.reduce((s,c)=>s+c.mood,0)/S.my.length:30;
 const l=[['תארים',p20(1-Math.exp(-pts/28)),tr0.length+w.length===1?'תואר אחד':tr0.length+w.length+' תארים'],['כסף',p20(Math.log10(Math.max(.1,W/Math.max(.1,e.W0)))/1.6+.12),`התחלת עם ${fm(e.W0)}, והיום ${fm(W)}`],['המועדונים',p20(cl.length?Math.max(...cl):0),S.my.length===1?'מועדון אחד':S.my.length+' מועדונים'],['הקהל',p20(md/100*.75+kept*.25),`אהדה ${Math.round(md)} מ-100`],['מעמד',p20((S.leg-e.leg)/110),`${S.leg-e.leg} נקודות`]];
 const t=l.reduce((s,x)=>s+x[1],0);return{l,t,n:t>=85?'אגדה לדורות':t>=70?'מהגדולים שהיו':t>=50?'שם שזוכרים':t>=30?'דרך מכובדת':'פרק קצר',y:S.season-e.s+1,s0:e.s}}
const lastN=()=>{const w=S.own.n.trim().split(' ');return w.length>1?w.at(-1):''};
/* מי יכול להמשיך: ילדים מגיל 18, ותמיד גם מישהו מהמשפחה המורחבת */
function heirs(){const L=S.life.kids.filter(k=>k.age>=18).map(k=>({n:[k.n,lastN()].filter(Boolean).join(' '),g:k.g,f:k.f,age:k.age,kid:1}));if(!S.neph||S.neph.gen!==(S.gen||1)){const g=pick(['f','m']);const l=(g==='f'?['נועה','תמר','שירה','דנה','מיכל','יערה']:['איתמר','גיא','אורי','עומר','אלון','רפאל']).filter(x=>!S.life.kids.some(k=>k.n===x));S.neph={gen:S.gen||1,n:pick(l),g,f:ri(1,99999),age:ri(24,33)}}
 const q=S.neph;return[...L,{n:[q.n,lastN()].filter(Boolean).join(' '),g:q.g,f:q.f,age:q.age,kid:0}]}
/* החלפת דור: הכסף מתחלק, המעמד מתחיל כמעט מחדש, והמועדונים נשארים */
function passOn(j){const h=heirs()[j];if(!h)return'';const x=eraScore(),old=S.own.n,cut=h.kid?.15:.3;S.eras=[{n:old,s0:x.s0,s1:S.season,t:x.t,r:x.n,tro:S.tro.length-eraOf().tro},...(S.eras||[])].slice(0,8);
 for(const c of S.my)moT(c,`המועדון עבר מ${old} ל${h.n}`);
 S.gen=(S.gen||1)+1;S.W*=1-cut;S.own.n=h.n;S.own.fc={f:h.f,g:h.g,age:Math.max(24,h.age)};S.leg=Math.round(S.leg*.25);S.car={p:null,d:{}};S.tone={calm:0,bold:0,joke:0,fire:0};S.quo=[];Object.assign(S.life,{joy:65,mate:null,kids:[]});
 for(const c of S.my){c.mood=clamp(c.mood*.6+(h.kid?26:20),5,95);if(c.mgr)c.mgr.rel=clamp(50+(c.mgr.rel-50)*.4,0,100);news(`${h.n} במקום ${old} ב${TN(c.id)}. הקהל סקרן, והמאמן מחכה לפגישה הראשונה.`,'good',c.id)}
 eraNew();return`${h.n} על הכיסא. המפתחות, והאחריות, עברו הלאה.`}
/* הרגעים הגדולים מכל המועדונים, לסיכום */
function eraMom(){const e=eraOf(),l=S.my.flatMap(c=>(c.mom||[]).filter(m=>m.s>=e.s).map(m=>({...m,c:c.id}))),w=m=>/אלופות|הליגה האירופית/.test(m.t)?5:/^אליפות/.test(m.t)?4:/גביע/.test(m.t)?3:/עלייה/.test(m.t)?3:/דרבי|תהילה|יריב/.test(m.t)?2:1;return l.sort((a,b)=>w(b)-w(a)||b.s-a.s).slice(0,7).sort((a,b)=>a.s-b.s||a.w-b.w)}
function heirYear(){for(const k of S.life.kids)if(k.age===18)news(`${k.n}, מהילדים שלך, בגיל 18. מעכשיו אפשר להעביר לדור הבא את המועדונים, במסך הקריירה.`,'good')}
