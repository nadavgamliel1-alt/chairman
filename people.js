// דמויות תלת-ממד: כל פרצוף במשחק נבנה מצורות פשוטות, מצולם פעם אחת ונשמר כתמונה.
var People=(()=>{let R,scene,cam,root,rim,env,dead=0;const cache=new Map();
const col=h=>new THREE.Color(h);
function init(){if(R||dead)return!dead;try{R=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})}catch(e){dead=1;return false}
 R.setPixelRatio(1);R.setSize(300,300);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.12;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
 scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(25,1,.1,50);
 // סביבה קטנה של פנסי סטודיו, בשביל ברק בעיניים, במשקפיים ובגביע
 const es=new THREE.Scene(),bx=(c,i,x,y,z,w,h)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:col(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)};es.background=col('#3a3d4c');bx('#ffffff',9,4,5,5,4,4);bx('#ffd9b0',4,-6,2,3,3,6);bx('#9fc4ff',5,0,3,-7,9,3);bx('#fff4e4',1.5,1,1,9,9,7);bx('#ffffff',5,-3.5,1,6,1.2,6);
 const pg=new THREE.PMREMGenerator(R);env=pg.fromScene(es,.03).texture;scene.environment=env;
 const k=new THREE.DirectionalLight('#fff2e0',2.6);k.position.set(3,4,5);k.castShadow=true;k.shadow.mapSize.set(512,512);k.shadow.radius=4;k.shadow.bias=-.002;k.shadow.normalBias=.09;Object.assign(k.shadow.camera,{left:-3,right:3,top:3,bottom:-3,far:14});
 rim=new THREE.DirectionalLight('#8fb7ff',3.4);rim.position.set(-4,2.5,-3.5);scene.add(k,rim,new THREE.HemisphereLight('#ffffff','#4a3b46',.5));return true}
const M=(c,r=.62,m=0)=>new THREE.MeshStandardMaterial({color:col(c),roughness:r,metalness:m,envMapIntensity:.55});
const add=(g,m,x=0,y=0,z=0,s=[1,1,1],rt=[0,0,0],to=root)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.scale.set(...s);o.rotation.set(...rt);o.castShadow=o.receiveShadow=true;to.add(o);return o};
const ball=(r,a=28,b=20)=>new THREE.SphereGeometry(r,a,b),caps=(r,l)=>new THREE.CapsuleGeometry(r,l,6,14);
/* ראש אחד רציף: גולגולת שמצטמצמת ללסת. נ: ניפוח, ל: מאיפה מתחילים (לזקן) */
function skull(p,n=1,t0=0,t1=Math.PI){const g=new THREE.SphereGeometry(1,48,40,0,Math.PI*2,t0,t1-t0),a=g.attributes.position,jw=p.kid?.14:p.w?.2:.06;for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i),z=a.getZ(i);const d=Math.max(0,-y);x*=(.87-jw*d*d)*n;z=(z*(.88-.12*d*d)+(d*.1))*n;y=(y<0?y*(p.kid?1.04:p.w?1.13:1.16):y*1)*n+.08;a.setXYZ(i,x,y,z)}g.computeVertexNormals();return g}
function hairOf(H,st,h,seed){const m=M(h,.72);let q=seed||1;const rn=()=>(q=(q*16807)%2147483647)/2147483647;
 const dome=(sx=.93,sy=1.09,sz=.97,rx=-.42,th=.5)=>add(new THREE.SphereGeometry(1,36,24,0,6.2832,0,Math.PI*th),m,0,.07,-.04,[sx*1.01,sy*1.02,sz],[rx,0,0],H),tuft=(n,tz,y=.82,k=1)=>{for(let i=0;i<n;i++){const u=i/(n-1)*2-1;add(ball(.23*k,18,12),m,u*.58,y-u*u*.19+Math.sin(i*2.7)*.03,.42-u*u*.1,[1.3,.8+Math.sin(i*1.9)*.12,1.45],[-.3,0,tz-u*.35],H)}};
 if(st==='bald')for(const s of[-1,1])for(let i=0;i<7;i++)add(ball(.17),m,s*(.8+rn()*.06),.18-i*.07,-.12-i*.09,[.7,1,1.1],[0,0,0],H);
 else if(st==='short'){dome();tuft(6,.2,.83,.92)}
 else if(st==='side'){dome();tuft(6,-.55,.86,1.12);for(const s of[-1,1])add(caps(.09,.24),m,s*.84,.08,.12,[1,1,1],[0,0,0],H)}
 else if(st==='quiff'){dome();for(let i=0;i<6;i++)add(ball(.27),m,-.45+i*.18,.93+Math.sin(i*.63)*.16,.48,[1,1.05,1.25],[-.4,0,0],H)}
 else if(st==='slick'){dome(.93,1.1,1,-.38);add(ball(.6),m,0,.62,-.42,[1.12,.8,1],[0,0,0],H)}
 else if(st==='spiky'){dome();for(let i=0;i<26;i++){const a=rn()*6.28,t=rn()*.95,x=Math.sin(t)*Math.cos(a)*.8,z=Math.sin(t)*Math.sin(a)*.8-.05,y=Math.cos(t)*.98;add(new THREE.ConeGeometry(.13,.46,9),m,x,y+.1,z,[1,1,1],[z*.9+.15,0,-x*.9],H)}}
 else if(st==='curly'||st==='afro'){dome();const n=st==='afro'?80:58,k=st==='afro'?1.13:1;for(let i=0;i<n;i++){const y=1-i/n*.95,a=i*2.4,r=Math.sqrt(1-y*y);const z=Math.sin(a)*r;if(z>.45&&y<.52)continue;add(ball(.2+rn()*.06,14,10),m,Math.cos(a)*r*.86*k,y*.98*k+.06,z*.86*k-.06,[1,1,1],[0,0,0],H)}}
 else{// long, bob, bun, wave
  dome(.96,1.12,.99,-.4,.52);tuft(7,-.4,.82,1);
  if(st==='bun'){add(ball(.36),m,0,1.28,-.25,[1.1,.95,1.1],[0,0,0],H)}
  const L=st==='bob'?.75:st==='bun'?0:1.35;if(L){add(ball(.92),m,0,-.18-L*.32,-.32,[1.02,.62+L*.5,.68],[0,0,0],H);for(const s of[-1,1]){add(caps(.21,L*.85),m,s*.83,.12-L*.42,.1,[.85,1,1.25],[0,0,s*.05],H);if(st==='wave')for(let i=0;i<4;i++)add(ball(.23),m,s*(.88+i%2*.07),-.1-i*.3,.14,[1,1,1],[0,0,0],H)}}}}
function build(p){root=new THREE.Group();scene.add(root);const H=new THREE.Group();root.add(H);const k=p.kid,skin=M(p.skin,.56),dk=M(p.dark,.6),hm=M(p.hair,.7),blk=M('#120d0c',.12),w=M('#ffffff',.35);
 // ראש
 add(skull(p),skin,0,0,0,[1,1,1],[0,0,0],H);for(const s of[-1,1]){add(ball(.2),skin,s*.85,-.04,-.02,[.5,1,.8],[0,0,0],H);add(ball(.26),new THREE.MeshStandardMaterial({color:col('#e4604f'),transparent:true,opacity:p.red?.5:.2,roughness:.8}),s*.45,-.24,.62,[1,.7,.5],[0,0,0],H).castShadow=false}
 add(ball(k?.12:.155),skin,0,-.12,.86,[p.w?.8:1,1,1],[0,0,0],H);
 // עיניים, גבות, פה
 const ez=k?1.28:1;for(const s of[-1,1]){if(!p.shades){add(ball(.155),w,s*.31,.08,.745,[1*ez,1.12*ez,.5],[0,s*.2,0],H);add(ball(.095),blk,s*.3,.07,.815,[1*ez,1.15*ez,.5],[0,0,0],H);const g=add(ball(.026,10,8),new THREE.MeshBasicMaterial({color:'#fff'}),s*.3+.035,.12,.868,[1,1,1],[0,0,0],H);g.castShadow=false;add(new THREE.SphereGeometry(.168,20,10,0,6.28,0,p.mood==='grim'?1.25:.95),skin,s*.31,.085,.742,[1.02*ez,1.14*ez,.58],[.5,s*.2,0],H)}
  const an={angry:.42,grim:.2,smug:s>0?-.25:.12}[p.mood]??-.08;add(caps(p.w||k?.03:.05,.24),hm,s*.32,.37+(p.mood==='angry'?-.05:0),.78,[1,1,1],[0,0,1.57+s*an],H)}
 const mo=M('#8c3b33',.5);if(p.mood==='shout'||p.mood==='angry'){add(ball(.2),M('#3c0f0f',.5),0,-.48,.78,[1.15,.95,.35],[0,0,0],H);add(ball(.17),w,0,-.4,.825,[1,.28,.3],[0,0,0],H)}
 else if(p.mood==='grin'){const g=add(new THREE.SphereGeometry(.27,26,14,0,6.28,Math.PI*.5,Math.PI*.5),w,0,-.34,.775,[1,.72,.42],[.05,0,0],H);g.castShadow=false;add(new THREE.TorusGeometry(.27,.022,8,26),mo,0,-.34,.8,[1,.04,1],[0,0,0],H)}
 else if(p.mood==='grim')add(caps(.026,.28),mo,0,-.46,.8,[1,1,1],[0,0,1.57],H);
 else add(new THREE.TorusGeometry(.21,.028,8,26,Math.PI*.8),mo,p.mood==='smug'?.06:0,-.34,.79,[1,.85,1],[0,0,Math.PI*1.1+(p.mood==='smug'?.22:0)],H);
 if(p.beard){add(skull(p,1.055,1.86),hm,0,.0,0,[1,1,1],[.2,0,0],H)}
 if(p.beard||p.mus)for(const s of[-1,1])add(caps(.062,.2),hm,s*.135,-.29,.87,[1,1,.8],[0,0,1.57+s*(p.mus?.35:.18)],H);
 if(p.hs)hairOf(H,p.hs,p.hair,p.seed);
 // אביזרים על הראש
 if(p.glasses){const g=M('#17181d',.25,.3);for(const s of[-1,1]){add(new THREE.TorusGeometry(.235,.028,10,34),g,s*.31,.08,.87,[1,.9,1],[0,0,0],H);add(caps(.02,.75),g,s*.7,.12,.5,[1,1,1],[1.57,0,s*.42],H)}add(caps(.022,.12),g,0,.1,.9,[1,1,1],[0,0,1.57],H)}
 if(p.shades){const g=M('#0c0d11',.08,.6);for(const s of[-1,1]){add(ball(.27),g,s*.32,.1,.76,[1.02,.72,.42],[0,s*.22,0],H);add(caps(.025,.7),g,s*.75,.14,.42,[1,1,1],[1.57,0,s*.3],H)}add(caps(.03,.14),g,0,.14,.88,[1,1,1],[0,0,1.57],H)}
 if(p.cap){const g=M(p.cap,.75);add(new THREE.SphereGeometry(1,36,20,0,6.28,0,1.45),g,0,.2,-.03,[.96,.98,1],[-.1,0,0],H);add(new THREE.CylinderGeometry(.62,.66,.06,34,1,false,-1.35,2.7),g,0,.36,.56,[1.12,1,1.15],[.16,0,0],H);add(ball(.07),g,0,1.18,-.12,[1,.6,1],[0,0,0],H)}
 if(p.hat){const g=M('#1c1d24',.6);add(new THREE.CylinderGeometry(1.28,1.28,.07,44),g,0,.62,-.05,[1,1,1],[-.1,0,0],H);add(new THREE.SphereGeometry(.88,36,20,0,6.28,0,1.6),g,0,.6,-.08,[1,1,1],[-.1,0,0],H);add(new THREE.CylinderGeometry(.89,.9,.2,40,1,true),M(p.c1||'#a33',.6),0,.72,-.09,[1,1,1],[-.1,0,0],H)}
 if(p.headset){const g=M('#1b1c22',.35);add(new THREE.TorusGeometry(1.02,.05,10,40,Math.PI),g,0,.12,-.05,[.94,1.05,1],[0,0,0],H);add(ball(.24),g,-.9,-.02,0,[.5,1,1],[0,0,0],H);add(caps(.028,.62),g,-.62,-.36,.5,[1,1,1],[1.25,0,-.75],H);add(ball(.075),g,-.32,-.47,.8,[1,1,1],[0,0,0],H)}
 H.rotation.set(p.tilt||.02,p.turn??-.2,p.roll||0);
 // צוואר וגוף
 const by=k?.2:0,bs=k?.72:p.w?.86:1;add(new THREE.CylinderGeometry(k?.24:.33,.4,.75,24),dk,0,-1.12,-.06);
 const B=new THREE.Group();B.position.y=by;B.scale.set(bs,1,bs);root.add(B);const cl=M(p.cloth||'#2a2d38',.82),pts=[[.3,0],[.44,-.06],[.8,-.17],[1.16,-.34],[1.38,-.62],[1.44,-1.05],[1.42,-1.8]].map(a=>new THREE.Vector2(...a));
 const t=add(new THREE.LatheGeometry(pts,46),cl,0,-1.2,-.08,[1,1,.66],[0,0,0],B);t.material.side=2;
 const T=p.top||'crew',c1=M(p.c1||'#ffffff',.7);
 if(T==='suit'){add(ball(.62),M('#f4f4f2',.7),0,-1.62,.36,[.62,1.1,.62],[0,0,0],B);const lp=new THREE.BoxGeometry(.2,.95,.07);for(const s of[-1,1]){add(lp,cl,s*.36,-1.7,.77,[1,1,1],[-.3,s*.3,s*.36],B);add(new THREE.BoxGeometry(.3,.15,.07),M('#fbfbfa',.7),s*.17,-1.28,.5,[1,1,1],[-.2,s*.3,s*-.5],B)}if(p.bow){for(const s of[-1,1])add(new THREE.ConeGeometry(.14,.28,18),c1,s*.14,-1.36,.68,[1,1,.6],[0,0,s*1.57],B)}else if(p.open){add(ball(.3),skin,0,-1.45,.5,[.62,1,.5],[0,0,0],B);add(new THREE.TorusGeometry(.33,.03,10,32),M('#f2b632',.2,1),0,-1.34,.35,[1,1.05,1],[-.75,0,0],B)}else{add(ball(.1),c1,0,-1.37,.67,[1,.9,.8],[0,0,0],B);add(new THREE.CylinderGeometry(.075,.13,.85,4),c1,0,-1.82,.82,[1,1,.35],[-.16,.785,0],B)}}
 else if(T==='turtle')add(new THREE.CylinderGeometry(.4,.46,.46,30),cl,0,-1.12,-.05,[1,1,1],[0,0,0],B);
 else if(T==='track'){add(new THREE.CylinderGeometry(.44,.5,.3,30,1,true),cl,0,-1.2,-.05,[1,1,1],[0,0,0],B).material.side=2;add(caps(.018,1),M('#d5d8de',.3,.8),0,-1.75,.83,[1,1,1],[-.2,0,0],B);for(const s of[-1,1])add(caps(.035,1.1),c1,s*.98,-1.55,.42,[1,1,1],[.1,0,s*.55],B)}
 else if(T==='kit'){add(new THREE.TorusGeometry(.42,.06,10,34),c1,0,-1.24,-.04,[1,.9,1],[1.35,0,0],B);for(const s of[-1,1])add(caps(.05,.62),c1,s*.8,-1.42,.2,[1,1,.6],[0,0,s*1.1],B)}
 else{add(new THREE.TorusGeometry(.42,.055,10,34),cl,0,-1.24,-.04,[1,.9,1],[1.35,0,0],B)}
 if(p.scarf){const g=M(p.scarf,.95);add(new THREE.TorusGeometry(.5,.19,14,34),g,0,-1.17,.02,[1,.9,1],[1.45,0,0]);add(caps(.17,.8),g,.32,-1.75,.72,[1,1,.55],[-.15,0,.12])}
 if(p.whistle){const g=M('#f4c93a',.5);for(const s of[-1,1])add(caps(.02,.85),g,s*.2,-1.62,.72,[1,1,1],[-.35,0,s*-.36]);add(ball(.1),M('#d9dde3',.15,1),0,-2.02,.92,[1.2,.9,.8])}
 cam.position.set(0,k?-.3:-.42,k?7.7:8.2);cam.lookAt(0,k?-.3:-.42,0)}
function wipe(){scene.remove(root);root.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()})}
function shot(key,fn,rc){if(cache.has(key))return cache.get(key);if(!self.THREE||!init())return'';try{rim.color.set(rc||'#8fb7ff');fn();R.render(scene,cam);const u=R.domElement.toDataURL('image/png');wipe();if(cache.size>260)cache.delete(cache.keys().next().value);cache.set(key,u);return u}catch(e){dead=1;return''}}
function trophy(){root=new THREE.Group();scene.add(root);const g=new THREE.MeshStandardMaterial({color:'#ffcf4d',emissive:'#a86400',emissiveIntensity:.42,metalness:1,roughness:.2,envMapIntensity:1.9}),L=(a,y=0,m=g)=>{const o=new THREE.Mesh(new THREE.LatheGeometry(a.map(p=>new THREE.Vector2(...p)),64),m);o.material.side=2;o.position.y=y;o.castShadow=o.receiveShadow=true;root.add(o)};
 L([[0,-1.35],[.2,-1.35],[.16,-1.1],[.12,-.95],[.2,-.82],[.17,-.72],[.42,-.55],[.74,-.2],[.9,.3],[.95,.85],[1.03,1],[.98,1.03],[.88,.9],[.82,.3],[.5,-.3],[0,-.45]]);L([[0,-1.9],[.78,-1.9],[.78,-1.74],[.6,-1.7],[.5,-1.5],[.24,-1.38],[0,-1.35]],0,new THREE.MeshStandardMaterial({color:'#4a2a18',roughness:.3}));L([[.62,-1.62],[.8,-1.62],[.8,-1.56],[.6,-1.54]]);
 for(const s of[-1,1]){const c=new THREE.CatmullRomCurve3([[.9,.75],[1.35,.95],[1.55,.55],[1.3,.05],[.74,-.2]].map(([x,y])=>new THREE.Vector3(s*x,y,0))),o=new THREE.Mesh(new THREE.TubeGeometry(c,40,.075,12),g);o.castShadow=true;root.add(o)}
 cam.position.set(0,.5,9);cam.lookAt(0,-.42,0)}
function thing(k,c,l){root=new THREE.Group();scene.add(root);THINGS(k,add,M,ball,caps,()=>root)(c);root.rotation.y=-.5;const z=l==null?1:.82+l*.06;root.scale.setScalar(z);root.position.y=-.55;cam.position.set(0,3.25,9.3);cam.lookAt(0,.22,0)}
/* כל תמונה מתמלאת בתורה, כדי שהמסך לא ייתקע */
const Q=[];let qn=0;function pump(){qn=0;const t=performance.now();while(Q.length&&performance.now()-t<14){const e=Q.shift();if(!e.isConnected)continue;const f=job[+e.dataset.p];if(f)e.src=f()||e.src}if(Q.length)qn=requestAnimationFrame(pump)}
const job=[],ids=new Map(),nil='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
function img(key,f,z,bg,cls=''){if(!self.THREE||dead)return'';const h=cache.get(key);let i=ids.get(key);if(i==null){i=job.length;job.push(f);ids.set(key,i)}return`<img class="face ${cls}" src="${h||nil}" ${h?'':`data-p="${i}"`} width="${z}" height="${z}" alt=""${bg?` style="--fb:${bg}"`:''}>`}
return{fill(r){r.querySelectorAll('img[data-p]').forEach(e=>{if(!e.q){e.q=1;Q.push(e)}});if(Q.length&&!qn)qn=requestAnimationFrame(pump)},face(p,z,bg){return img(JSON.stringify(p),()=>this.url(p),z,bg)},thing(k,c,z,l){const key='t:'+k+c+l;return img(key,()=>shot(key,()=>thing(k,c,l)),z,'','th')},cup(z){return img('trophy',()=>this.trophy(),z,'','th')},url:p=>shot(JSON.stringify(p),()=>build(p),p.rim),trophy:()=>shot('trophy',trophy,'#ffd9a0'),img(p,z,bg){const u=this.url(p);return u&&`<img class="face" src="${u}" width="${z}" height="${z}" alt="" style="--fb:${bg||'#33415f'}">`},get ok(){return!!self.THREE&&!dead}}})();
