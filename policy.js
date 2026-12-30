// הנחיות קבועות: מה המשרד עושה לבד, בלי לשאול. בלי נגיעה במסך.
/* c.pol: ההנחיות של המועדון. S.skp: 1 = "עד ההחלטה הבאה" עוצר רק על דחוף */
const POL={
pc:{n:'מסיבות עיתונאים',d:'הדובר עונה במקומך. בלי כותרות, בלי הבטחות ובלי השפעה על הקהל',o:[[0,'אני מדבר'],[1,'הדובר מדבר']]},
req:{n:'לאשר למאמן רכש ומכירות',d:'רק מה שבתוך תקציב ההעברות ותקרת השכר, בלי מכרז. מכירה רק של מי שלא בהרכב, קרוב לשווי',o:[[0,'כבוי'],[1,'לאשר'],[2,'ולסרב לשאר']]},
low:{n:'לדחות הצעות נמוכות על שחקנים',d:'הצעה מתחת לסף נדחית בלי לשאול אותך',o:[[0,'כבוי'],[1,'מתחת לשווי'],[1.25,'מתחת ל־125%'],[1.6,'מתחת ל־160%']]},
home:{n:'שחקני הבית לא למכירה',d:'כל הצעה על מי שגדל באקדמיה נדחית',o:[[0,'כבוי'],[1,'פעיל']]},
spo:{n:'לחתום על הספונסר הכי משתלם',d:'מדלג על חברות שהקהל לא אוהב',o:[[0,'כבוי'],[1,'פעיל']]},
con:{n:'להאריך חוזים למי שהמאמן צריך',d:'רק אם זה נכנס בתקרת השכר',o:[[0,'כבוי'],[1,'פעיל']]},
yth:{n:'לשמור על נערי האקדמיה',d:'חותם חוזה נוער כשמנסים לקחת נער, אם יש כסף',o:[[0,'כבוי'],[1,'פעיל']]},
bud:{n:'לאשר את התקציב שמציעים',d:'בתחילת כל עונה, עם היעד המוצע',o:[[0,'כבוי'],[1,'פעיל']]},
bet:{n:'התערבויות עם בעלים אחרים',d:'תשובה קבועה לכל הצעה',o:[[0,'לשאול אותי'],[1,'תמיד על כבוד'],[4,'תמיד לסרב']]}};
let polOn=0;
const polN=c=>Object.keys(POL).filter(k=>c.pol&&c.pol[k]).length;
function polPick(c,i){const q=c.pol,d=i.d;
 if(i.t==='sell'){const p=P(c,d.p);if(!p)return 0;return(q.home&&p.home)||(q.low&&d.v<valOf(p)*q.low)?3:-1}
 if(i.t.startsWith('spo'))return q.spo?(l=>l.length?l[0][1]:-1)(d.o.map((o,n)=>[o.v+(o.wb||0)*12,n,o.bad]).filter(x=>!x[2]).sort((a,b)=>b[0]-a[0])):-1;
 if(i.t==='contracts'){if(!q.con)return-1;const l=conL(c).filter(p=>opin(c,p)!=='לא צריך אותו');return conL(c).length&&l.reduce((s,p)=>s+renewW(c,p)-p.w,0)<=roomW(c)?1:-1}
 if(i.t==='ask'&&d.k==='ext'){const p=P(c,d.p);return q.con&&p&&view(i).o.length>1&&Math.max(curW(c,p),wageOf(p.o,S.T[c.id]))*1.12-p.w<=roomW(c)?0:-1}
 if(i.t==='ask'&&d.k==='out'){const p=P(c,d.p);return q.req&&p&&view(i).o.length>1&&!xi(c).includes(p)&&!(q.home&&p.home)&&d.v>=valOf(p)*.85?0:-1}
 if(i.t==='yth')return q.yth&&view(i).o.length>2&&boyCost(c)*.6<=c.cash*.5?1:-1;
 if(i.t==='budget')return q.bud?0:-1;
 if(i.t==='bet')return q.bet?(q.bet===1?0:3):-1;
 return-1}
/* מה שנסגר בלי לבחור אפשרות מהכרטיס: [מה הוחלט, מה קרה] */
function polDo(c,i){const q=c.pol,d=i.d;if(i.t==='pc')return q.pc?['הדובר ענה במקומך','']:null;if(!q.req)return null;
 const ids=i.t==='req'?d.l:i.t==='ask'&&d.k==='want'?[d.p]:null;if(!ids)return null;for(const x of ids){const m=mk(c,x);if(!m||contested(c,m))continue;const f=feeOf(m);if(f<=roomT(c)&&m.w<=roomW(c)&&!noBuy(c,m,f)&&!agBusy(m)){sign(c,m,f);rl(c,3);return[`אושר: ${m.n}`,fm(f)]}}if(q.req<2)return null;rl(c,-2);return['סורב, לא בתקציב','']}
/* רץ בסוף כל שבוע. מי שלא מתאים להנחיה נשאר אצלך */
function polRun(c){if(!c.pol||!polN(c))return 0;let n=0;polOn=1;try{for(const i of S.inbox.filter(i=>i.c===c.id)){if(!S.inbox.includes(i))continue;const z=polDo(c,i);if(z){const t=i.t==='pc'?'מסיבת עיתונאים':'המאמן ביקש חיזוק';S.inbox=S.inbox.filter(x=>x!==i);(c.plg=c.plg||[]).unshift({s:S.season,w:S.week,t,o:z[0],r:z[1]});n++;c.pln=(c.pln||0)+1;continue}const j=polPick(c,i);if(j<0)continue;const v=view(i),o=v.o[j];if(!o)continue;const r=decide(i.id,j);if(S.inbox.includes(i))continue;(c.plg=c.plg||[]).unshift({s:S.season,w:S.week,t:v.t,o:o[0],r:typeof r==='string'?r:''});n++;c.pln=(c.pln||0)+1}}finally{polOn=0}if(c.plg)c.plg.length=Math.min(16,c.plg.length);return n}
const polAll=()=>S.my.reduce((s,c)=>s+polRun(c),0);
function polSet(c,k,v){c.pol=c.pol||{};if(+v)c.pol[k]=+v;else delete c.pol[k];return polRun(c)}
/* האם להפסיק לדלג */
/* מה שפוגע רק אם מתעלמים ממנו. כל השאר פשוט פג */
const SOFT=['pc','bet','dead','riv','life','co','sell','xv'],urgL=i=>i.x<=1&&!SOFT.includes(i.t)&&!(i.t==='ev'&&!(EV[i.d.k]||{}).lp)&&!(i.t==='ask'&&i.d.k==='out');
const URG=['crisis','nomgr','protest','buyout','fin','foe'];
const skipStop=ids=>S.skp?S.inbox.some(i=>urgL(i)||(!ids.has(i.id)&&(URG.includes(i.t)||view(i).hot))):S.inbox.some(i=>!ids.has(i.id));
