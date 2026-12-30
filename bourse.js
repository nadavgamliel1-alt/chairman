// הבורסה: מנפיקים חלק מהמועדון, המניה זזה כל שבוע, והמשקיעים רוצים לראות כסף. בלי נגיעה במסך.
/* c.bo: {f מכפיל על השווי, q0 שווי מניה בהנפקה, n אחוזים בידי הציבור, mo סבלנות המשקיעים, h היסטוריית מחיר, rd פורץ {n,p}, pr הבטחה, s עונה} */
const BOF=[[20,'20%','שליטה מלאה אצלך'],[40,'40%','יותר כסף, ועדיין רוב בטוח'],[60,'60%','הכי הרבה כסף, אבל אפשר להשתלט עליך']],BORD=['קרן "אופק אפור"','איש הנדל"ן מהקומה העליונה','קרן גידור עם לוגו של נץ','מיליארדר שאוהב לקנות דברים שלא מוצעים למכירה'];
const boNo=c=>S.scn&&!S.scn.end?'בתרחיש אי אפשר להנפיק.':c.bo?'המועדון כבר נסחר.':c.own<100?'קודם צריך לקנות בחזרה את החלק של השותפים.':S.T[c.id].t>2?'רק מועדון משתי הליגות הראשונות יכול להנפיק.':clubVal(c)<20?`הבורסה דורשת שווי של ${fm(20)} לפחות.`:(c.bx||0)>S.season?'מחקת את המניה לאחרונה. אפשר להנפיק שוב בעונה הבאה.':'';
/* מחיר לפי שווי, אהדה והמקום בטבלה */
const boF0=c=>clamp(.82+c.mood/400+(c.br||0)*.3+((c.exp||8)-posOf(c.id))*.012,.7,1.3);
const boCap=c=>clubVal(c)*c.bo.f,boPx=c=>boCap(c)/c.bo.q0*100,boGet=(c,n)=>clubVal(c)*boF0(c)*n/100*.94;
function boGo(c,n,me){if(boNo(c))return'';const v=boGet(c,n),f=boF0(c),q=clubVal(c)*f;c.own=100-n;if(me)S.W+=v;else led(c,'own',v);c.bo={f,q0:q,n,mo:62,h:[100],s:S.season,me:me?1:0};c.bo.q0=boCap(c);mo(c,me?-10:-3);moT(c,'המועדון הונפק בבורסה');news(`${TN(c.id)} בבורסה: ${n}% מהמניות נמכרו ב-${fm(v)}.${me?' הכסף הלך לבעלים, והיציע שם לב.':''}`,me?'':'good',c.id);return`צלצלת בפעמון. ${fm(v)} ${me?'בחשבון שלך':'בקופת המועדון'}.`}
const boP=c=>Math.max(0,c.led.gate||0)+(c.led.tv||0)+(c.led.spo||0)+(c.led.merch||0)+(c.led.prize||0)+(c.led.tin||0)+(c.led.wages||0)+(c.led.tout||0)+(c.led.upkeep||0);
/* אירועים אחרים יכולים לשנות את החלק של הבעלים. הציבור הוא כל השאר */
function boFix(c){const b=c.bo;if(!b)return;b.n=100-c.own;if(b.rd)b.rd.p=Math.min(b.rd.p,b.n);if(b.n<=0)boOut(c)}
function boWeek(c){boFix(c);const b=c.bo;if(!b)return;const r=c.res.at(-1);b.f=clamp(b.f+(boF0(c)*(1+(b.mo-55)/300)-b.f)*.12+rf(-.018,.018)+(r&&r.w===S.week?r.won?.012:r.lost?-.014:0:0),.45,1.7);b.mo=clamp(b.mo+(c.cash<0?-1.4:.05),0,100);b.h.push(Math.round(boPx(c)));if(b.h.length>76)b.h.splice(0,b.h.length-76);
 if([12,25,36].includes(S.week)&&!S.inbox.some(i=>i.c===c.id&&i.t==='ev'&&i.d.k==='borep'))evPut(c,'borep',null,{v:Math.max(sz(c)*.02,boCap(c)*.018),g:boP(c)>=0?1:0},3);
 if(b.rd){if(S.week%3===0){const k=Math.min(b.n,b.rd.p+ri(2,5));if(k>b.rd.p){b.rd.p=k;if(b.rd.p>c.own&&!b.rd.v){b.rd.v=1;evPut(c,'bovote',null,{n:b.rd.n},3)}}}if(b.mo>62&&!b.rd.v){news(`${b.rd.n} מכר את המניות שלו ב${TN(c.id)} והלך לחפש טרף אחר.`,'good',c.id);b.rd=null}}
 else if(b.mo<42&&S.week>4&&S.week<34&&(b.rn||0)<=abs()&&R()<.09){b.rd={n:pick(BORD),p:ri(5,9)};evPut(c,'boraid',null,{n:b.rd.n,p:b.rd.p},4)}}
/* דיבידנד לכולם: מהקופה, לפי אחוזים. החלק שלך מגיע אליך */
function boDiv(c,v){if(v>c.cash)return 0;led(c,'own',-v);S.W+=v*c.own/100;c.bo.mo=clamp(c.bo.mo+16,0,100);return 1}
const boBp=(c,n)=>boCap(c)*n/100*1.08;
function boBuy(c,n){boFix(c);const b=c.bo;if(!b)return'';n=Math.min(n,b.n);const v=boBp(c,n);if(!n)return'';if(S.W<v)return{keep:1,m:'אין לך מספיק הון אישי.'};S.W-=v;c.inv+=v;c.own+=n;b.n-=n;b.f=Math.min(1.7,b.f+.02);if(b.rd)b.rd.p=Math.min(b.rd.p,b.n);if(b.n<=0)return boOut(c);return`קנית ${n}% ב-${fm(v)}. עכשיו יש לך ${c.own}%.`}
function boOut(c){c.bo=null;c.bx=S.season+1;S.inbox=S.inbox.filter(i=>!(i.c===c.id&&i.t==='ev'&&/^bo(rep|raid|vote)$/.test(i.d.k)));news(`${TN(c.id)} נמחקה מהמסחר וחזרה להיות פרטית.`,'good',c.id);mo(c,6);return'קנית את המניה האחרונה. המועדון כולו שלך.'}
const boX=c=>c.bo||{mo:0,n:0};
Object.assign(EV,{
borep:{ok:()=>0,own:1,lp:1,t:()=>'דוח רבעוני למשקיעים',d:(c,p,d)=>`${d.g?'המספרים סבירים.':'המספרים אדומים.'} אולם מלא, קפה חלש, ואדם אחד בשורה הראשונה עם מחשבון. הם מבקשים דיבידנד של ${fm(d.v)}.`,o:[
['לחלק דיבידנד',(c,p,d)=>`-${fm(d.v)} מהקופה, ${fm(d.v*c.own/100)} מזה אליך`,(c,p,d)=>{if(!c.bo)return'המועדון כבר לא נסחר.';return boDiv(c,d.v)?'מחיאות כפיים. המחשבון חזר לתיק.':{keep:1,m:'אין מספיק בקופה.'}}],
['להציג תוכנית צמיחה',(c,p,d)=>d.g?'רוב הסיכויים שיקנו את זה':'יהיה קשה למכור את זה',(c,p,d)=>{const b=boX(c),ok=R()<(d.g?.7:.35);b.mo=clamp(b.mo+(ok?7:-10),0,100);return ok?'שקף 14 עשה את העבודה. אף אחד לא שאל מה כתוב בו.':'"ואיפה הכסף?" שאל האיש עם המחשבון.'}],
['"זה מועדון, לא בנק"',()=>'הקהל יאהב, המשקיעים לא',c=>{mo(c,5);const b=boX(c);b.mo=clamp(b.mo-14,0,100);b.f=Math.max(.45,b.f-.05);return'המשפט הגיע לחולצות. המניה הגיעה לרצפה.'}]]},
boraid:{ok:()=>0,own:1,t:(c,p,d)=>'מישהו קונה את המניות שלך',d:(c,p,d)=>`${d.n} כבר מחזיק ${d.p}% מהמועדון. ${c.own>50?'אין לו דרך לקחת שליטה כל עוד יש לך רוב, אבל הוא יכול להרעיש.':`לך יש ${c.own}%. אם יעבור אותך, הוא יכנס אספה וידרוש שליטה.`}`,o:[
['לקנות 10% מהשוק',c=>c.bo?'-'+fm(boBp(c,Math.min(10,c.bo.n)))+' מהכיס שלך':'',c=>{if(!c.bo)return'';const r=boBuy(c,10);if(typeof r==='string'&&c.bo)c.bo.mo=clamp(c.bo.mo+8,0,100);return r}],
['לרצות את שאר המשקיעים',c=>c.bo?'-'+fm(boCap(c)*.025)+' מהקופה':'',c=>{if(!c.bo)return'';if(!boDiv(c,boCap(c)*.025))return{keep:1,m:'אין מספיק בקופה.'};c.bo.mo=clamp(c.bo.mo+8,0,100);return'הם סירבו למכור לו. לפחות הרבעון.'}],
['להזמין אותו לצהריים',()=>'הימור',(c,p,d)=>{const b=boX(c);if(R()<.4){b.rd=null;b.rn=abs()+30;return'עד הקינוח הוא הבין שזה הרבה יותר מדי עבודה.'}b.mo=clamp(b.mo-4,0,100);return'הוא הזמין את המנה הכי יקרה, והשאיר לך את החשבון.'}]]},
bovote:{ok:()=>0,own:1,lp:1,t:()=>'אספה כללית: מי בעל הבית?',d:(c,p,d)=>`${d.n} עבר אותך במניות ודורש שליטה. בעלי המניות הקטנים, רובם אוהדים, יכריעו. הסיכוי שלך עכשיו: בערך ${Math.round(boVp(c)*100)}%.`,o:[
['לקנות מספיק כדי לעבור אותו',c=>c.bo?'-'+fm(boBp(c,boNd(c))*1.2)+' מהכיס':'',c=>{const b=c.bo;if(!b)return'';const n=boNd(c),v=boBp(c,n)*1.2;if(S.W<v)return{keep:1,m:'אין לך מספיק הון אישי.'};S.W-=v;c.inv+=v;c.own+=n;b.n-=n;b.rd=null;b.rn=abs()+38;return b.n>0?`${n}% בלילה אחד. הבוקר אתה שוב בעל הבית.`:boOut(c)}],
['לנאום לפני האוהדים',c=>`${Math.round(clamp(boVp(c)+.1,0,.95)*100)}% סיכוי, תלוי באהדה`,(c,p,d)=>boDo(c,d,.1)],
['לסמוך על ההצבעה',c=>`${Math.round(boVp(c)*100)}% סיכוי. אם תפסיד, המועדון יימכר`,(c,p,d)=>boDo(c,d,0)]]}});
const boNd=c=>c.bo?Math.min(c.bo.n,Math.max(5,(c.bo.rd?c.bo.rd.p:c.own)-c.own+3)):0,boVp=c=>clamp(.3+(c.mood-50)/110+(boX(c).mo-40)/220+(c.own-35)/150,.08,.9);
function boDo(c,d,x){const b=c.bo;if(!b)return'האספה בוטלה.';if(R()<clamp(boVp(c)+x,0,.95)){b.rd=null;b.rn=abs()+38;b.mo=clamp(b.mo+15,0,100);S.leg+=4;mo(c,8);news(`${S.own.n} ניצח באספה הכללית. ${d.n} יצא בדלת האחורית.`,'good',c.id);return'האוהדים הצביעו לך. חלקם עם צעיפים, אחד עם תוף.'}
 const v=boCap(c)*1.2,n=TN(c.id);news(`${d.n} השתלט על ${n}.`,'bad');sellClub(c,v);return`הפסדת בהצבעה. ${n} כבר לא שלך, וקיבלת ${fm(v*(100-b.n)/100)} על המניות.`}
