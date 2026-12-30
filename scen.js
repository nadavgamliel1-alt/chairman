// תרחישי פתיחה: מצב התחלתי, חוק אחד, ויעד עם תאריך. בלי נגיעה במסך.
/* st: שלבים לפי הסדר, [מה צריך, עד סוף עונה מספר, בדיקה]. pk: מאיזה מקום בליגה הראשונה נבחרים המועדונים, לפי מדינה */
const SCN={
debt:{n:'על סף פשיטת רגל',d:'החוב גדול פי אחד וחצי מההכנסות בשנה, השכר מנופח והקופה כמעט ריקה.',go:'לסגור את החוב תוך שתי עונות, בלי לרדת ליגה.',lv:'קשה',pk:{isr:6,eng:9,ita:9},w:.12,
 set(c){const r=revOf(c);c.debt=r*1.6;c.cash=r*.02;c.P.forEach(p=>p.w*=1.3);c.mood=42},st:[['לסגור את החוב, והקופה לא במינוס',2,c=>c.debt<=revOf(c)*.03&&c.cash>=0]],bad:(c,r)=>r.dn&&'המועדון ירד ליגה.'},
fall:{n:'ענק שנפל',d:'מועדון גדול ירד לליגה השנייה. השכר נשאר של הליגה הראשונה, והקהל רותח.',go:'לעלות מיד, ולזכות באליפות תוך 5 עונות.',lv:'בינוני',pk:{isr:3,eng:7,ger:5},w:.8,pre(id){const t=S.T[id],o=inLg(t.c,2).sort((a,b)=>b.r-a.r)[0];t.t=2;o.t=1},
 set(c){c.mood=24;c.P.forEach(p=>{p.w*=1.25;p.m=38});c.cash=revOf(c)*.08},st:[['לחזור לליגה הראשונה',1,c=>S.T[c.id].t===1],['לזכות באליפות',5,(c,r)=>r.t0===1&&r.pos===1]]},
home:{n:'רק ילדי הבית',d:'הבטחת לקהל: לא קונים אף שחקן. האקדמיה מצוינת, וזה כל מה שיש.',go:'אליפות תוך 6 עונות, בלי לקנות שחקנים.',lv:'קשה',pk:{isr:3,ned:3,por:4},w:.5,no:1,
 set(c){c.fac.acad=4;c.fac.train=Math.max(3,c.fac.train);c.mood=72;c.yth.forEach(y=>{y.p=Math.min(95,y.p+5);y.lock=1})},st:[['לזכות באליפות',6,(c,r)=>S.T[c.id].t===1&&r.t0===1&&r.pos===1]]},
last:{n:'מינוס תשע',d:'הקבוצה הכי חלשה בליגה פותחת עם 9 נקודות פחות. עונה אחת, בלי תירוצים.',go:'להישאר בליגה הראשונה בסוף העונה.',lv:'קצר וקשה',pk:{isr:-1,esp:-1,fra:-1},w:1.5,
 set(c){S.T[c.id].s[6]=-9;c.mood=46},st:[['לא לרדת ליגה',1,(c,r)=>!r.dn]]},
euro:{n:'ישראלית באירופה',d:'מועדון ישראלי, תקציב ישראלי, וחלום אחד בימי שלישי בלילה.',go:'להגיע לחצי גמר אירופי, אלופות או אירופית, תוך 8 עונות.',lv:'קשה',pk:{isr:[0,1,2]},w:5,
 set(c){c.mood=64},st:[['להגיע לחצי גמר באחד ממפעלי אירופה',8,()=>(S.scn.eb||0)>=3]]},
zero:{n:'מתחילים מאפס',d:'אין מועדון, אין קהל, אין שחקנים. יש כסף קטן, שם שתבחר וליגה רביעית.',go:'להקים מועדון ולהעלות אותו לליגה השנייה תוך 8 עונות.',lv:'ארוך',W:4,inc:.6,st:[['להגיע לליגה השנייה',8,c=>S.T[c.id].t<=2]]}};
const noBuyS=c=>!!(S.scn&&!S.scn.end&&S.scn.no&&S.scn.no===c.id);
/* שלושה מועדונים לבחירה, לפי מקום בדירוג ולא לפי שם */
function scnClubs(k){const o=[],pk=SCN[k].pk;for(const c in pk||{}){const l=CLUBS[c][0].split('|').map(s=>s.split(':')).sort((a,b)=>b[1]-a[1]);for(const i of[].concat(pk[c]))o.push([l.at(i)[0],c])}return o}
function scnStart(k,name){const x=SCN[k];S.scn={k,s:S.season,i:0,eb:0};S.gd=null;if(!x.pk){S.W=x.W;S.own.inc=x.inc;return}
 const t=S.T.find(t=>t.n===name);if(x.pre){x.pre(t.id);S.euq=qualify(true);startSeason()}
 const c=makeClub(t.id);S.W=Math.max(.3,sz(c)*x.w);S.own.inc=S.W*.06;adopt(c,0);S.news=S.news.filter(n=>n.c===c.id||n.id===c.id);x.set(c);if(x.no)S.scn.no=c.id;S.scn.c=c.id;
 c.start=clubVal(c);c.vp=valParts(c);c.trk=[[0,r3(clubVal(c)),r3(c.cash),Math.round(c.mood),0,0]];const f=forecast(c);c.bud={tr:x.no?0:Math.max(0,c.cash*.4),wage:wages(c)*1.05,acad:f.a*(x.no?.06:.03),mkt:f.a*.03}}
const scnC=()=>{const s=S.scn;return s?s.c!=null?club(s.c):S.my.find(c=>c.founded):null};
const scnBy=s=>S.scn.s+s[1]-1;
/* כמה רחוק באירופה: 1 שמינית, 2 רבע, 3 חצי, 4 גמר, 5 זכייה */
function scnWeek(){const s=S.scn;if(!s||s.end||s.k!=='euro'||s.c==null)return;for(const k of[1,2]){const E=S.eu[k];if(!E)continue;if(E.win===s.c)s.eb=5;else if(E.p&&E.p.flat().includes(s.c))s.eb=Math.max(s.eb,{8:1,4:2,2:3,1:4}[E.p.length]||0)}}
function scnEnd(ok,m){const s=S.scn,x=SCN[s.k];s.end=ok?1:-1;s.es=S.season;s.msg=m;delete s.no;const c=scnC();if(ok){S.leg+=15;if(c){mo(c,15);moT(c,`התרחיש "${x.n}" הושלם`)}news(`התרחיש "${x.n}" הושלם. ${m}`,'good',c?c.id:undefined)}else news(`התרחיש "${x.n}" לא הצליח. ${m} המשחק ממשיך בלי יעד ובלי חוקים מיוחדים.`,'bad',c?c.id:undefined)}
function scnYear(rec){const s=S.scn;if(!s||s.end)return;scnWeek();const x=SCN[s.k],c=scnC(),r=c&&rec.find(r=>r.id===c.id);
 if(s.c!=null&&!c)return scnEnd(0,'המועדון נמכר.');
 if(c){const b=x.bad&&x.bad(c,r);if(b)return scnEnd(0,b);while(s.i<x.st.length&&x.st[s.i][2](c,r)){s.i++;if(s.i<x.st.length){S.leg+=4;news(`שלב בתרחיש הושלם: ${x.st[s.i-1][0]}. הבא: ${x.st[s.i][0]}.`,'good',c.id)}}if(s.i>=x.st.length)return scnEnd(1,`לקח לך ${S.season-s.s+1===1?'עונה אחת':S.season-s.s+1+' עונות'}.`)}
 if(S.season>=scnBy(x.st[s.i]))scnEnd(0,`הזמן נגמר, והיעד לא הושג: ${x.st[s.i][0]}.`)}
/* איפה עומדים עכשיו, במשפט אחד */
function scnNow(){const s=S.scn,c=scnC();if(!c)return'עוד לא הקמת מועדון.';const t=S.T[c.id];switch(s.k){case'debt':return`החוב עכשיו: ${fm(c.debt)}. בקופה: ${fm(c.cash)}.`;case'fall':return s.i?`מקום ${posOf(c.id)} ב${lname(t)}.`:`מקום ${posOf(c.id)} בטבלה, ו-${COUNTRY[t.c].updn} הראשונות עולות.`;case'home':return`מקום ${posOf(c.id)}. ${c.P.filter(p=>p.home).length} מתוך ${c.P.length} בסגל גדלו אצלך.`;case'last':return`מקום ${posOf(c.id)} מתוך ${table(lkey(t)).length}, ${S.T[c.id].s[6]} נקודות. ${COUNTRY[t.c].updn} האחרונות יורדות.`;case'euro':return s.eb?`הכי רחוק עד עכשיו: ${['','שמינית גמר','רבע גמר','חצי גמר','גמר','זכייה'][s.eb]}.`:'עוד לא עברת שלב בתים באירופה.';default:return`הליגה עכשיו: ${lname(t)}, מקום ${posOf(c.id)}.`}}
