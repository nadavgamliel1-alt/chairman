// נטען רק באפליקציה: עבודה בלי אינטרנט, שמירה קבועה והתקנה
const APP={ev:null,on:matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,ios:/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.userAgent)};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();APP.ev=e;if(!S)render()});
addEventListener('appinstalled',()=>{APP.on=true;APP.ev=null;if(!S)render()});
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
navigator.storage?.persist?.().catch(()=>{});
