// משא ומתן עם סוכנים: שכר, אורך חוזה, מענק, סעיף שחרור ומקום בהרכב. מה שנחתם חוזר אחר כך. בלי נגיעה במסך.
/* x: כמה מעל שכר הבסיס הוא מתחיל. p: סבלנות. b/c/r: כמה חשובים לו מענק, סעיף ותפקיד */
const AGT={
cash:{n:'מזומן קודם',d:'מענק חתימה שווה כאן כמעט כפול. השאר פחות מעניין.',x:10,p:4,b:1.9,c:.7,r:.6,h:'"דיברנו על שכר. לא שמעתי מספר ליום החתימה."',bad:'"באתי עד לפה בשביל זה? המונית עלתה יותר."',ok:'"תעביר את המענק עד הצהריים ויש לנו עסקה."'},
exit:{n:'תמיד עם דלת יציאה',d:'סעיף שחרור פותח את הלב, ואת הדלת.',x:8,p:6,b:.9,c:2.2,r:.9,h:'"ומה קורה אם מחר מגיע מועדון גדול? תכתוב לי מספר."',bad:'"קראתי את הטיוטה פעמיים. חיפשתי את הבדיחה."',ok:'"הכול כתוב, הכול ברור. חותמים."'},
play:{n:'מחפש דקות משחק',d:'הבטחה למקום בהרכב שווה יותר מכסף. אבל זוכרים אותה.',x:7,p:5,b:.8,c:.8,r:2,h:'"הבחור רוצה לשחק. איפה הוא נכנס אצל המאמן?"',bad:'"על הספסל הזה יש כבר מספיק אנשים."',ok:'"הוא כבר מחפש דירה ליד מגרש האימונים."'},
wage:{n:'שכר לפני הכול',d:'רק המספר השנתי קובע, וגם אורך החוזה.',x:9,p:4,b:.8,c:.7,r:.7,h:'"בסוף מסתכלים על שורה אחת. תעלה אותה."',bad:'"שלחתי את המספר לשחקן. הוא שלח בחזרה סמיילי צוחק."',ok:'"המספר טוב. איפה העט?"'},
dad:{n:'הורה, לא סוכן',d:'רוצה חוזה ארוך, יציבות, ושהילד ישחק.',x:5,p:6,b:.6,c:.5,r:1.8,h:'"כסף זה יפה. אבל הילד ישחק, או יחמם כיסא?"',bad:'"לימדתי אותו לקום מהשולחן כשלא מכבדים."',ok:'"תשמור לי עליו. ושיאכל ירקות."'}};
const AGN=[['רוני שחם','cash','f'],['ויקטור דראי','cash','m'],['מאיה קלדרון','exit','f'],['ז׳אן מרסו','exit','m'],['בוקי אלקיים','play','m'],['טינה ורגה','play','f'],['סטיבן הולט','wage','m'],['אורלי צור','wage','f']];
const AB=[['בלי מענק',0,0],['רבע משכורת שנתית',.25,6],['חצי משכורת שנתית',.5,11],['משכורת שנתית שלמה',1,19]];
const AC=[['בלי סעיף',0,0],['סעיף גבוה',2.2,3],['סעיף נמוך',1.4,8]];
const AR=[['בלי הבטחה',0,0],['שליש מהמשחקים',1/3,4],['מקום בהרכב',.5,9]];
const now2=()=>S.season*100+S.week;
function agentOf(p){let h=11;for(const x of p.n)h=(h*33+x.charCodeAt(0))>>>0;if(p.age<=21&&h%2)return{id:'d'+p.n,k:'dad',g:h%4<2?'m':'f',n:(h%4<2?'אבא של ':'אמא של ')+p.n.split(' ')[0],f:h%9999};const a=AGN[h%AGN.length];return{id:'a'+h%AGN.length,k:a[1],g:a[2],n:a[0],f:(h%AGN.length)*37+5}}
const agRel=(id,v)=>{const R=S.agr=S.agr||{};if(v)R[id]=clamp(Math.round((R[id]||0)+v),-60,60);return R[id]||0};
const agBusy=p=>p&&p.nx>now2()?'הסוכן לא עונה לטלפון. נסה שוב בעוד '+(p.nx-now2()>1?'כמה שבועות.':'שבוע.'):'';
const dealP=d=>{const c=club(d.c);return c&&(d.k==='ext'?c.P:c.mk).find(p=>p.id===d.p)};
const dealVal=(d,o)=>{const A=AGT[d.a.k];return 100*o.w+AB[o.b][2]*A.b+AC[o.c][2]*A.c+AR[o.r][2]*A.r-Math.abs(o.y-d.yp)*(d.a.k==='wage'||d.a.k==='dad'?4.5:2.5)};
const dealBon=(d,o)=>d.w0*o.w*AB[o.b][1],dealCl=(p,o)=>valOf({...p,y:3})*AC[o.c][1];
function dealAsk(d){const k=d.a.k,o={w:1,y:d.yp,b:k==='cash'?2:k==='wage'||k==='dad'?0:1,c:k==='exit'?2:0,r:k==='play'||k==='dad'?2:0};o.w=Math.max(d.wg?1.25:1,Math.ceil((d.need+12-dealVal(d,{...o,w:0}))*2)/200);return o}
/* fee: מה שסוכם עם המועדון המוכר. x: התחייבויות מהמכרז */
function dealNew(c,p,fee,k,x={}){const a=agentOf(p),w0=k==='ext'?Math.max(curW(c,p),wageOf(p.o,S.T[c.id])*domW(c)):p.w*domW(c),yp=p.age>=30?5:p.age<=23?3:4,key=opin(c,p),A=AGT[a.k];
 const d=S.deal={c:c.id,p:p.id,n:p.n,k,fee,a,w0,yp,pat:A.p,mx:A.p,rd:0,sat:0,...x,log:[]};
 d.nj=rf(-8,9);d.lo=-8;d.need=100+A.x+d.nj-agRel(a.id)*.07-nego()*25+(dif().f-1)*25+(key==='לא צריך אותו'&&k!=='ext'?5:0)+(k==='ext'?(60-p.m)*.12:0);
 d.o={w:d.wg?1.25:1,y:yp,b:0,c:0,r:0};d.ask=dealAsk(d);
 d.log.push(k==='ext'?`${a.n} ביקש${a.g==='f'?'ה':''} לדבר על העתיד של ${p.n}.`:`המועדונים סיכמו. עכשיו נשאר לשכנע את ${p.n}, ו${a.n} כבר על הקו.`);return d}
const dealOver=(m,ok)=>{S.deal=null;S.dn=(S.dn||0)+1;gf('deal');return{end:1,ok,m}};
function dealGo(all){const d=S.deal,c=club(d.c),p=dealP(d),A=AGT[d.a.k];if(!p)return dealOver('השחקן כבר לא זמין.');const o=all?(all.w?all:d.ask):d.o,full=all&&!all.w;
 if(d.k!=='ext'){const e=noBuy(c,p,d.fee);if(e)return dealOver(e)}
 if(d.fee*(d.com?1.1:1)+dealBon(d,o)>c.cash)return'אין מספיק מזומן בקופה למענק הזה.';d.rd++;const gap=d.need-dealVal(d,o);if(gap<=0||full){const r=dealSign(d,c,p,o);if(o.jo&&r.ok){const q=c.P.find(x=>x.id===d.p);if(q)q.m=clamp(q.m+8,0,100)}return r}d.lo=Math.max(d.lo??-8,Math.min(8.8,(d.nj||0)-gap));
 d.sat=clamp(Math.round(100-gap*4),6,96);if(gap>16){d.pat-=2;d.log.unshift(A.bad)}else{d.pat--;if(gap<=6)d.need-=1.5;d.log.unshift(gap<=4?`"אנחנו ממש קרובים. עוד מאמץ קטן."`:A.h)}
 if(d.pat<=0){agRel(d.a.id,-6);p.nx=now2()+5;if(d.k==='ext')p.m=clamp(p.m-10,5,100);return dealOver(`${d.a.n} ${d.a.g==='f'?'קמה והלכה':'קם והלך'}. העסקה עם ${p.n} לא נסגרה.`)}return''}
function dealSign(d,c,p,o){const bon=dealBon(d,o),cl=dealCl(p,o);agRel(d.a.id,7);let q=p;
 if(d.k==='ext'){q.m=clamp(q.m+10,0,100);const i=S.inbox.find(i=>i.c===c.id&&i.t==='ask'&&i.d.k==='ext'&&i.d.p===p.id);if(i){S.inbox=S.inbox.filter(x=>x!==i);rl(c,8);cmem(c,`הארכת בשבילו את ${p.n}`,1)}}
 else{delete p.nx;if(d.com)led(c,'tout',-d.fee*.1);if(d.so&&p.from!=null)p.so=p.from;dropReq(c,p.id,8);sign(c,p,d.fee);q=c.P.find(x=>x.id===d.p)}
 q.w=d.w0*o.w;q.y=o.y;delete q.nx;if(cl)q.cl=cl;else delete q.cl;if(o.r)q.rl={k:o.r,a:q.ap,g:c.res.length};else delete q.rl;if(bon)led(c,'misc',-bon);checkAch();
 return dealOver(`${AGT[d.a.k].ok} ${p.n} חתם עד ${S.season+o.y}, ${fm(q.w)} לשנה${bon?`, ועוד מענק של ${fm(bon)}`:''}.`,1)}
function dealMove(k){const d=S.deal,c=club(d.c);if(d['u_'+k])return'';d['u_'+k]=1;
 if(k==='cof'){led(c,'misc',-sz(c)*.002);d.need-=3;agRel(d.a.id,5);d.log.unshift(`הזמנת את ${d.a.n} לקפה. דיברתם על הכול חוץ מכדורגל, והאווירה השתפרה.`)}
 else if(R()<.62){d.need-=5;d.log.unshift(`דיברת ישירות עם ${d.n} וסיפרת לאן המועדון הולך. "אני רוצה להיות חלק מזה."`)}else{d.need+=2;d.log.unshift(`דיברת ישירות עם ${d.n}. ${d.a.n} ${d.a.g==='f'?'שמעה על זה וכעסה':'שמע על זה וכעס'}.`)}return''}
function dealOut(){const d=S.deal,p=dealP(d);if(p)p.nx=now2()+1;agRel(d.a.id,-2);return dealOver(`קמת מהשולחן. ${d.a.n} עדיין מחזיק${d.a.g==='f'?'ה':''} את הטלפון.`)}
/* שלוש הצעות מוכנות. nj הוא מה שהסוכן לא מגלה (בין 8- ל-9), ו-lo הוא מה שכבר למדנו מסירובים. מכאן הסיכוי האמיתי */
const dealP1=(d,o)=>{const lo=d.lo??-8;return clamp((dealVal(d,o)-(d.need-(d.nj||0))-lo)/(9-lo),0,1)};
function dealTri(d){const k=d.a.k,lo=d.lo??-8,T={y:d.yp,b:k==='cash'?1:0,c:k==='exit'?1:0,r:k==='play'||k==='dad'?1:0},mk=(n,q,up,jo)=>{const o={...T,w:0,jo};o.w=Math.max(d.wg?1.25:.6,Math.ceil(d.need-(d.nj||0)+lo+(9-lo)*q+up-dealVal(d,o)+1e-6)/100);return{n,o,p:dealP1(d,o)}};
 return[mk('חסכונית',.3,0,0),mk('הוגנת',.7,0,0),mk('נדיבה',1,3,1)].filter((x,i,l)=>!i||x.o.w>l[i-1].o.w)}
/* כמה התנאי הזה חשוב לסוכן, לרמז במסך */
const dealHot=(d,k)=>AGT[d.a.k][k]>=1.5;

/* ---------- מה שחתמת חוזר אליך ---------- */
function dealWeek(c){const w=S.week;if(w>=YR)return;
 if(winOpen()&&!has(c,'cla')&&R()<.2){const p=c.P.find(p=>p.cl&&p.loan==null&&valOf(p)>p.cl*.6&&R()<.4);if(p){const L=S.T.filter(t=>!club(t.id)&&t.r>p.o-4&&t.r<p.o+10&&buyLeft(t.id)>=p.cl);if(L.length){const b=pick(L).id;riv(b);add(c,'cla',{p:p.id,b,v:p.cl},2)}}}
 if(w===19||w===37)for(const p of c.P){const r=p.rl;if(!r)continue;const g=c.res.length-r.g,f=(p.ap-r.a)/Math.max(1,g);if(g>=5&&!p.inj){const need=AR[r.k][1],a=agentOf(p);if(f>=need){p.m=clamp(p.m+6,5,100);agRel(a.id,3)}else{p.m=clamp(p.m-24,5,100);agRel(a.id,-12);news(`${p.n} כועס: בחוזה הבטחת ${r.k===2?'מקום בהרכב':'שליש מהמשחקים'}, והוא שיחק רק ב-${p.ap-r.a} מתוך ${g}.`,'bad',c.id);if(!has(c,'rol'))add(c,'rol',{p:p.id},3);delete p.rl;continue}}if(w===37)p.rl={k:r.k,a:0,g:0}}}
function dealView(i,c){const d=i.d,p=P(c,d.p),gone={t:'זה כבר לא רלוונטי',d:'השחקן כבר לא בסגל.',o:[['סגור','',()=>'']]};if(!p||p.loan!=null)return gone;
 if(i.t==='cla'){if(!p.cl)return gone;const go=()=>{sellP(c,p.id,d.v,d.b);return`${p.n} עזב תמורת ${fm(d.v)}.`};return{rv:d.b,hot:1,t:`${TN(d.b)} הפעילה את סעיף השחרור של ${p.n}`,d:`בחוזה שחתמת כתוב ${fm(d.v)}, והכסף כבר הופקד. השווי שלו היום: ${fm(valOf(p))}. אי אפשר לסרב, אפשר רק לשכנע אותו להישאר.`,pl:[p],o:[['לשכנע אותו להישאר',`שכר גבוה ב-30%, בלי סעיף. מצב הרוח שלו: ${Math.round(p.m)} מ-100`,()=>{if(R()<.15+p.m/140+nego()){p.w*=1.3;delete p.cl;p.m=clamp(p.m+8,5,100);mo(c,3);return`${p.n} נשאר, והקהל שר את שמו.`}return go()}],['לכבד את החוזה','+'+fm(d.v),go]]}}
 return{t:`${p.n} דורש הסבר`,d:`"חתמתי פה כי הבטחת לי שאשחק." ${agentOf(p).n} כבר בודק הצעות אחרות.`.replace('בודק',agentOf(p).g==='f'?'בודקת':'בודק'),pl:[p],o:[['להתנצל ולפצות אותו',fm(p.w*.2),()=>{led(c,'misc',-p.w*.2);p.m=clamp(p.m+18,5,100);agRel(agentOf(p).id,6);return'הוא קיבל את ההתנצלות.'}],['לבקש מהמאמן לשתף אותו','המאמן לא אוהב את זה',()=>{rl(c,-7);p.m=clamp(p.m+12,5,100);return'המאמן אמר שיחשוב על זה. בקול של מי שלא יחשוב על זה.'}],['"תרוויח את המקום שלך"','הוא ייפגע',()=>{p.m=clamp(p.m-10,5,100);return'הוא טרק את הדלת.'}]]}}
/* לסימולציה ולבדיקות: סוגר את השולחן לבד */
function dealAuto(q){let n=0;while(S.deal&&n++<12){const d=S.deal;if(q)d.o={...d.o,w:d.o.w+.04*n};const r=dealGo(!q);if(typeof r==='string'&&r)return dealOut();if(r&&r.end)return r}return S.deal?dealOut():null}
