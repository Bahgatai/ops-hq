/* لعبة الشركة v3: عرض ثلاثي الأبعاد لشركة بهجت داخل مركز القيادة. بيانات حقيقية بس من الموقع. */
(function(){
const THREE_URL='https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js';
let G=null,KEEP=null;
const CSS=`
.gm-stage{height:min(76vh,720px)!important;background:#0b1220!important}
.gm-hud{position:absolute;top:10px;right:10px;left:10px;display:flex;gap:8px;flex-wrap:wrap;pointer-events:none;z-index:3}
.gm-chip{background:rgba(255,255,255,.92);border:1px solid rgba(0,0,0,.08);border-radius:99px;padding:5px 12px;font-size:13px;font-weight:700;color:#202124;box-shadow:0 2px 8px rgba(0,0,0,.18)}
.gm-chip b{color:#1a73e8}.gm-chip.g b{color:#188038}.gm-chip.r b{color:#d93025}.gm-chip.a b{color:#b06000}
.gm-btn{position:absolute;top:48px;left:10px;z-index:4;background:#1a73e8;color:#fff;border:0;border-radius:99px;padding:8px 16px;font:700 14px Cairo,sans-serif;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.3)}
.gm-btn.s{top:90px;background:#fff;color:#202124}
.gm-stage canvas.gm-mini{width:168px;height:132px}
.gm-mini{position:absolute;bottom:10px;right:10px;z-index:3;border-radius:10px;border:2px solid rgba(255,255,255,.85);box-shadow:0 2px 10px rgba(0,0,0,.35);background:rgba(11,18,32,.6);width:168px;height:132px;touch-action:none}
.gm-keys{position:absolute;bottom:10px;left:50%;transform:translateX(-50%);z-index:3;background:rgba(0,0,0,.45);color:#fff;font-size:12px;border-radius:99px;padding:4px 12px;pointer-events:none;white-space:nowrap}
.gm.gm-full{position:fixed;inset:0;z-index:2000;background:#0b1220;display:block;padding:0;margin:0}
.gm.gm-full .gm-stage{height:100vh!important;height:100dvh!important;border-radius:0;border:0;min-height:0}
.gm.gm-full .gm-panel{position:absolute;top:96px;right:12px;width:min(340px,86vw);max-height:56vh;z-index:5;background:rgba(255,255,255,.96);box-shadow:0 4px 24px rgba(0,0,0,.4)}
body.gm-lock{overflow:hidden}
@media(max-width:900px){.gm-stage{height:62vh!important}.gm-mini{width:120px;height:94px;bottom:130px}.gm-keys{display:none}.gm.gm-full .gm-panel{top:auto;bottom:12px;right:12px;max-height:34vh}}
`;
window.OPSGAME={
 state:()=>G&&G.state(),
 async mount(){
  const ctx=window.OPSCTX,root=document.getElementById('gm');
  if(!root||!ctx)return;
  if(G){KEEP=G.keep();G.stop()}
  if(!document.getElementById('gm-css')){const s=document.createElement('style');s.id='gm-css';s.textContent=CSS;document.head.appendChild(s)}
  const fail=m=>{const l=root.querySelector('.gm-load');if(l)l.innerHTML='<b>'+m+'</b>'};
  let T;
  try{T=await import(THREE_URL)}catch(e){fail('مقدرتش أحمّل مكتبة الـ3D. اتأكد من النت وجرب تاني.');return}
  const cv=root.querySelector('canvas');
  let R;
  try{R=new T.WebGLRenderer({canvas:cv,antialias:true})}catch(e){fail('المتصفح ده مش بيدعم WebGL، فمقدرتش أفتح اللعبة.');return}
  if(!root.isConnected)return;
  G=build(T,R,cv,root,ctx);
  const l=root.querySelector('.gm-load');if(l)l.remove();
 }
};
function build(T,R,cv,root,ctx){
 const {state,TEAM,MGR,byKind,meta,ST,E,AR,money,mmcls}=ctx;
 const stage=root.querySelector('.gm-stage');
 const hr=new Date().getHours(),night=hr<6||hr>=19,dusk=(hr>=17&&hr<19)||(hr>=5&&hr<7);
 const SKY=night?[0x0a1022,0x22345c]:dusk?[0x5b7fc4,0xffc79a]:[0x6fa8f0,0xeaf3ff];
 const SC=new T.Scene();
 const CAM=new T.PerspectiveCamera(52,1,0.1,300);
 R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=night?.95:1.05;
 // سما
 const sky=new T.Mesh(new T.SphereGeometry(150,24,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new T.Color(SKY[0])},b:{value:new T.Color(SKY[1])}},
  vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 a;uniform vec3 b;varying float h;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.05,.6,h)),1.);}'}));
 SC.add(sky);SC.fog=new T.Fog(SKY[1],60,140);
 const amb=new T.HemisphereLight(night?0x8aa4e0:0xffffff,night?0x2a3350:0xc9d3e6,night?.75:.95);SC.add(amb);
 const sun=new T.DirectionalLight(night?0x9db4ff:dusk?0xffd2a0:0xfff4e0,night?.7:1.5);sun.position.set(16,28,12);sun.castShadow=true;
 sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-34,right:34,top:30,bottom:-30,near:1,far:80});sun.shadow.bias=-.0004;SC.add(sun);
 const mat=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.6,metalness:.08},o||{}));
 const add=(m,p)=>{(p||SC).add(m);return m};
 const box=(w,h,d,c,x,y,z,p,o)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c,o));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;add(m,p);return m};
 function rtop(w,d,h,r,c,x,y,z,p,o){const s=new T.Shape(),hw=w/2,hd=d/2;s.moveTo(-hw+r,-hd);s.lineTo(hw-r,-hd);s.quadraticCurveTo(hw,-hd,hw,-hd+r);s.lineTo(hw,hd-r);s.quadraticCurveTo(hw,hd,hw-r,hd);s.lineTo(-hw+r,hd);s.quadraticCurveTo(-hw,hd,-hw,hd-r);s.lineTo(-hw,-hd+r);s.quadraticCurveTo(-hw,-hd,-hw+r,-hd);
  const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:6});g.rotateX(-Math.PI/2);
  const m=new T.Mesh(g,mat(c,o));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;add(m,p);return m}
 const glowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
 function glow(col,s,x,y,z,p,op){const sp=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:col,transparent:true,opacity:op||.8,blending:T.AdditiveBlending,depthWrite:false}));sp.scale.set(s,s,1);sp.position.set(x,y,z);add(sp,p);return sp}
 const COL={live:0x34a853,pend:0xf9ab00,blk:0xd93025,none:0x9aa0a6};
 const hexs=c=>'#'+new T.Color(c).getHexString();
 // نص على كانفس
 function wrap(g,txt,maxW,maxL){const w=String(txt||'').split(/\s+/),L=[];let cur='';for(let i=0;i<w.length;i++){const t=cur?cur+' '+w[i]:w[i];if(g.measureText(t).width>maxW&&cur){L.push(cur);cur=w[i];if(L.length>=maxL){cur='';break}}else cur=t}if(cur&&L.length<maxL)L.push(cur);const used=L.join(' ').length;if(used<w.join(' ').length&&L.length)L[L.length-1]=L[L.length-1].replace(/\s*\S*$/,'')+'…';return L}
 function label(txt,sub,col,sc){
  const c=document.createElement('canvas');c.width=640;c.height=sub?190:120;const g=c.getContext('2d');
  g.fillStyle='rgba(255,255,255,.96)';g.beginPath();g.roundRect(6,6,628,c.height-12,28);g.fill();
  g.lineWidth=7;g.strokeStyle=col||'#1a73e8';g.stroke();
  g.fillStyle='#202124';g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
  g.font='800 54px Cairo,Tahoma,sans-serif';g.fillText(txt,320,sub?70:62,590);
  if(sub){g.fillStyle='#5f6368';g.font='600 36px Cairo,Tahoma,sans-serif';g.fillText(sub,320,142,590)}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
  const s=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthTest:false,fog:false}));
  const w=(sc||3.2);s.scale.set(w,w*c.height/640,1);s.renderOrder=10;return s}
 function flatSign(txt,col,w,x,z,rot){
  const c=document.createElement('canvas');c.width=1024;c.height=160;const g=c.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
  g.fillStyle=col;g.globalAlpha=.9;g.font='800 80px Cairo,Tahoma,sans-serif';g.fillText(txt,512,84,980);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(w,w*160/1024),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));
  m.rotation.x=-Math.PI/2;m.rotation.z=rot||0;m.position.set(x,.03,z);SC.add(m)}
 // أرضية
 const ftex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#f4f6f9';g.fillRect(0,0,256,256);
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?'#eceff4':'#f7f9fb';g.fillRect(i*128,j*128,128,128)}
  g.strokeStyle='#d5dae3';g.lineWidth=3;g.strokeRect(0,0,256,256);g.strokeRect(128,0,1,256);g.strokeRect(0,128,256,1);
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(16,14);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t})();
 const fl=new T.Mesh(new T.PlaneGeometry(64,56),mat(0xffffff,{map:ftex,roughness:.35,metalness:.12}));fl.rotation.x=-Math.PI/2;fl.position.z=4;fl.receiveShadow=true;SC.add(fl);
 const carpet=(w,d,x,z,c)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),mat(c,{roughness:.95,metalness:0}));m.rotation.x=-Math.PI/2;m.position.set(x,.02,z);m.receiveShadow=true;SC.add(m)};
 carpet(36,13,0,-11.3,0xdbe7fb);carpet(46,16,0,15.6,0xe3f1e6);
 flatSign('مكتب الوكلاء (ذكاء اصطناعي)','#1a56b3',10,-12,-5.2);flatSign('ساحة خطوط الشغل','#188038',8,-16,7.6);
 // جدران زجاج
 const WH=6.5;
 function wallRun(x0,z0,x1,z1){const L=Math.hypot(x1-x0,z1-z0),a=Math.atan2(z1-z0,x1-x0);const g=new T.Group();g.position.set((x0+x1)/2,0,(z0+z1)/2);g.rotation.y=-a;
  box(L,1.1,.5,0xffffff,0,.55,0,g);box(L,.35,.6,0x1a73e8,0,WH,0,g);
  const gl=new T.Mesh(new T.BoxGeometry(L,WH-1.4,.08),new T.MeshPhysicalMaterial({color:0xcfe4ff,transparent:true,opacity:.22,roughness:.05,metalness:0}));gl.position.y=1.1+(WH-1.4)/2;g.add(gl);
  const n=Math.round(L/8);for(let i=0;i<=n;i++)box(.3,WH,.35,0xf1f3f4,-L/2+i*(L/n),WH/2,0,g);SC.add(g)}
 wallRun(-32,-17,32,-17);wallRun(-32,-17,-32,31);wallRun(32,-17,32,31);
 // مدينة بعيدة
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 for(let i=0;i<46;i++){const w=3+rnd()*5,h=6+rnd()*26,x=-70+i*3.2+rnd()*2,z=-45-rnd()*30;const b=new T.Mesh(new T.BoxGeometry(w,h,w),new T.MeshStandardMaterial({color:night?0x1b2745:0x9fb4d4,roughness:.9,emissive:night?0xffd27a:0x000000,emissiveIntensity:night?.12:0}));b.position.set(x,h/2-1,z);SC.add(b)}
 const objs=[],obst=[],animated=[];
 const OX=o=>o.userData.px!==undefined?o.userData.px:o.position.x,OZ=o=>o.userData.pz!==undefined?o.userData.pz:o.position.z;
 function reg(grp,info,r,px,pz,solid){if(px!==undefined){grp.userData.px=px;grp.userData.pz=pz}grp.traverse(o=>{o.userData.obj=grp});grp.userData.info=info;grp.userData.r=r||2.4;objs.push(grp);SC.add(grp);if(solid)obst.push({x:px,z:pz,hw:solid[0],hd:solid[1]})}
 // شاشة مكتب
 function screenTex(name,sub,body,at,col,dotCol){
  const c=document.createElement('canvas');c.width=512;c.height=288;const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,0,288);gr.addColorStop(0,'#101a30');gr.addColorStop(1,'#0a1224');g.fillStyle=gr;g.fillRect(0,0,512,288);
  g.fillStyle=col;g.fillRect(0,0,512,8);g.direction='rtl';g.textAlign='right';g.textBaseline='middle';
  g.fillStyle='#fff';g.font='800 40px Cairo,Tahoma,sans-serif';g.fillText(name,490,44,330);
  g.fillStyle='#9fb3d9';g.font='600 22px Cairo,Tahoma,sans-serif';g.fillText(sub,490,82,330);
  g.fillStyle=dotCol;g.beginPath();g.arc(30,44,13,0,7);g.fill();
  g.fillStyle='#dbe6ff';g.font='600 25px Cairo,Tahoma,sans-serif';const L=wrap(g,body,460,4);L.forEach((t,i)=>g.fillText(t,490,130+i*34,470));
  if(at){g.fillStyle='#7f94bf';g.font='600 20px Cairo,Tahoma,sans-serif';g.textAlign='left';g.fillText(at,20,268)}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
 function desk(x,z,rot,col,tex,big){
  const g=new T.Group();g.position.set(x,0,z);g.rotation.y=rot||0;const k=big?1.25:1;
  rtop(2.8*k,1.4*k,.1,.12,0xffffff,0,.8,0,g,{roughness:.3});
  box(.12,.8,1.2*k,0xb9bfc8,-1.25*k,.4,0,g);box(.12,.8,1.2*k,0xb9bfc8,1.25*k,.4,0,g);
  box(.8,.55,.9*k,0xe2e6ec,.85*k,.5,0,g);
  box(1.2*k,.62*k,.05,0x151a26,0,1.4,-.4,g);
  const sc=new T.Mesh(new T.PlaneGeometry(1.1*k,.62*k*.9),new T.MeshBasicMaterial({map:tex}));sc.position.set(0,1.4,-.37);g.add(sc);
  box(.14,.35,.14,0x5f6368,0,1.05,-.4,g);box(.45,.03,.18,0x2d3340,0,.87,.2,g);
  const mug=new T.Mesh(new T.CylinderGeometry(.07,.07,.12,12),mat(col));mug.position.set(-.9*k,.92,.1);mug.castShadow=true;g.add(mug);
  // كرسي
  const ch=new T.Group();ch.position.set(0,0,-1.1);ch.rotation.y=Math.PI;const sT=new T.Mesh(new T.CylinderGeometry(.34,.34,.1,16),mat(0x3c4350));sT.position.y=.55;sT.castShadow=true;ch.add(sT);
  box(.6,.55,.1,0x3c4350,0,.9,.28,ch);const st=new T.Mesh(new T.CylinderGeometry(.05,.05,.5,8),mat(0x888f9b));st.position.y=.28;ch.add(st);g.add(ch);
  return g}
 // شخصية بهجت
 function person(col){
  const g=new T.Group();const skin=mat(0xf1c9a5,{roughness:.8});
  const body=new T.Mesh(new T.CapsuleGeometry(.3,.55,6,12),mat(col));body.position.y=1.05;body.castShadow=true;g.add(body);
  const head=new T.Mesh(new T.SphereGeometry(.26,20,16),skin);head.position.y=1.72;head.castShadow=true;g.add(head);
  const hair=new T.Mesh(new T.SphereGeometry(.275,20,10,0,Math.PI*2,0,Math.PI/2),mat(0x23201f));hair.position.y=1.76;g.add(hair);
  const mk=(x,y,w,h,c)=>{const p=new T.Group();p.position.set(x,y,0);const m=new T.Mesh(new T.CapsuleGeometry(w,h,4,8),mat(c));m.position.y=-h/2;m.castShadow=true;p.add(m);g.add(p);return p};
  g.userData.armL=mk(-.4,1.3,.09,.5,col);g.userData.armR=mk(.4,1.3,.09,.5,col);
  g.userData.legL=mk(-.15,.75,.12,.55,0x2b3550);g.userData.legR=mk(.15,.75,.12,.55,0x2b3550);
  return g}
 // روبوت (وكيل ذكاء اصطناعي)
 function robot(col,big){
  const g=new T.Group(),k=big?1.15:1;const c=new T.Color(col);
  const body=new T.Mesh(new T.CapsuleGeometry(.3*k,.5*k,6,14),mat(0xf4f6fa,{roughness:.35}));body.position.y=.95*k;body.castShadow=true;g.add(body);
  const belt=new T.Mesh(new T.TorusGeometry(.3*k,.045,8,24),mat(col,{emissive:col,emissiveIntensity:.6}));belt.rotation.x=Math.PI/2;belt.position.y=.95*k;g.add(belt);
  const head=new T.Mesh(new T.SphereGeometry(.31*k,22,16),mat(0xffffff,{roughness:.3}));head.position.y=1.65*k;head.castShadow=true;g.add(head);
  const visor=new T.Mesh(new T.SphereGeometry(.27*k,18,12,-Math.PI/2.4,Math.PI/1.2,Math.PI/3.2,Math.PI/2.4),mat(0x0c1426,{roughness:.1,metalness:.5}));visor.rotation.y=0;visor.position.copy(head.position);visor.scale.set(1.03,1.03,1.03);g.add(visor);
  const e1=new T.Mesh(new T.SphereGeometry(.05*k,8,8),new T.MeshBasicMaterial({color:col}));e1.position.set(-.1*k,1.68*k,.27*k);const e2=e1.clone();e2.position.x=.1*k;g.add(e1,e2);
  const an=new T.Mesh(new T.CylinderGeometry(.02,.02,.3,6),mat(0x7d8593));an.position.y=2.1*k;g.add(an);
  const bm=new T.MeshBasicMaterial({color:COL.none});const bc=new T.Mesh(new T.SphereGeometry(.08,12,10),bm);bc.position.y=2.28*k;g.add(bc);
  const gl=glow(COL.none,.9,0,2.28*k,0,g,.7);g.userData.beacon=bm;g.userData.bglow=gl;
  const arm=(x)=>{const p=new T.Group();p.position.set(x*k,1.2*k,0);const m=new T.Mesh(new T.CapsuleGeometry(.07,.4*k,4,8),mat(0xdfe3ea));m.position.y=-.25*k;m.castShadow=true;p.add(m);g.add(p);return p};
  g.userData.armL=arm(-.4);g.userData.armR=arm(.4);
  return g}
 const TM=(state.meta.team||{}).value||null,AG=(TM&&TM.agents)||{};
 const stale=!TM||!TM.updated||(Date.now()-new Date(TM.updated).getTime())>864e5;
 const updTxt=TM&&TM.updated?new Date(TM.updated).toLocaleString('ar-EG',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}):'مفيش';
 // === الهدف وبهجت ===
 const goal=meta('goal')||{target:1000000,earned:0};
 const pct=Math.max(0,Math.min(100,(goal.earned/goal.target)*100)),pctTxt=AR(Math.round(pct*10)/10)+'٪';
 const hubG=new T.Group();SC.add(hubG);
 const plat=new T.Mesh(new T.CylinderGeometry(4.6,4.8,.25,64),mat(0xe8f0fe,{roughness:.25,metalness:.15}));plat.position.y=.12;plat.receiveShadow=true;hubG.add(plat);
 const ring=new T.Mesh(new T.TorusGeometry(4.4,.07,10,80),mat(0x1a73e8,{emissive:0x1a73e8,emissiveIntensity:1.2}));ring.rotation.x=Math.PI/2;ring.position.y=.28;hubG.add(ring);
 const ring2=new T.Mesh(new T.TorusGeometry(3.4,.04,8,64),mat(0x8ab4f8,{emissive:0x8ab4f8,emissiveIntensity:.8}));ring2.rotation.x=Math.PI/2;ring2.position.y=.28;hubG.add(ring2);
 const globe=new T.Mesh(new T.IcosahedronGeometry(.8,1),new T.MeshBasicMaterial({color:0x1a73e8,wireframe:true,transparent:true,opacity:.55}));globe.position.set(0,4.3,-1.2);hubG.add(globe);
 glow(0x1a73e8,3.5,0,4.3,-1.2,hubG,.35);
 const oD=desk(0,0,0,0x1a73e8,screenTex('بهجت','المالك والمدير','دخل فعلي: '+money(goal.earned)+' من '+money(goal.target),'', '#1a73e8','#34a853'),true);
 const owner=person(0x1a73e8);owner.position.set(2.7,0,.4);owner.rotation.y=0;
 const oGrp=new T.Group();oGrp.add(oD);oGrp.add(owner);owner.userData.armL.rotation.x=-.9;owner.userData.armR.rotation.x=-.9;
 const oLab=label('بهجت','المالك والمدير','#1a73e8',3.2);oLab.position.set(0,3.2,0);oGrp.add(oLab);
 reg(oGrp,()=>({t:'بهجت: صاحب الشركة والمدير',s:'إنت اللي بتدير الشركة من هنا.',rows:[['الفلوس اللي دخلت فعلا',money(goal.earned)],['الهدف',money(goal.target)],['النسبة',pctTxt]].concat(goal.deadline?[['الميعاد',E(goal.deadline)]]:[]),note:goal.note||''}),3.6,0,0.4,[1.9,1.1]);
 // === ندى (وكيل) ===
 const nR=robot(0x1967d2,true);nR.position.set(-7.6,0,-1);
 const nD=desk(-9.5,-1,0,0x1967d2,screenTex('ندى','مديرة الفريق · ذكاء اصطناعي','بتوزع المهام وبتتابع تقارير الوكلاء التسعة.','', '#1967d2','#34a853'));
 const nG=new T.Group();nG.add(nD);nG.add(nR);const nl=label('ندى','منسّقة الفريق · ذكاء اصطناعي','#1967d2',3.4);nl.position.set(-9,3.5,-1);nG.add(nl);
 nR.userData.beacon.color.setHex(COL.live);nR.userData.bglow.material.color.setHex(COL.live);
 reg(nG,()=>({t:'ندى: مديرة الفريق (وكيل ذكاء اصطناعي)',s:E(MGR.d),rows:[['الدور',E(MGR.r)]],note:'ندى وكيل ذكاء اصطناعي مش إنسان، بتوزع المهام وبتتابع تقارير الوكلاء.'}),3.2,-9,-1,[1.6,.9]);
 // === الوكلاء ===
 const agentGrps={},agentRob=[];
 TEAM.forEach((a,i)=>{
  const row=i<5?0:1,idx=row?i-5:i,n=row?TEAM.length-5:5;
  const x=(idx-(n-1)/2)*6,z=-9-row*4.8;
  const A=AG[a.k]||{},has=!!A.now;const c=new T.Color(a.c||'#1a73e8');
  const stCol=has?(stale?COL.pend:COL.live):COL.none;
  const d=desk(x,z,0,c.getHex(),screenTex(a.n,a.r+' · ذكاء اصطناعي',has?A.now:'مفيش تقرير حديث لسه.',A.at?('آخر تقرير '+A.at):'',hexs(c),hexs(stCol)));
    const rb=robot(c.getHex());rb.position.set(x+2.1,0,z);
  rb.userData.beacon.color.setHex(stCol);rb.userData.bglow.material.color.setHex(stCol);
  const g=new T.Group();g.add(d);g.add(rb);
  const lb=label(a.n,a.r,hexs(c),3.4);lb.position.set(x,3.5,z);g.add(lb);
  animated.push(t=>{rb.position.y=Math.sin(t*2+i)*.04;rb.userData.armL.rotation.x=Math.sin(t*3+i)*.25;rb.userData.armR.rotation.x=-Math.sin(t*3+i)*.25});
  agentGrps[a.k]=g;
  reg(g,()=>{const rows=[['الدور',E(a.r)],['شغال على',E(a.d)]];
   if(A.at)rows.push(['وقت آخر تقرير',E(A.at)]);rows.push(['آخر تحديث للتقارير',E(updTxt)+(stale?' (قديم)':'')]);
   const nx=(A.next||[]).slice(0,4);
   return {t:a.n+' (وكيل ذكاء اصطناعي)',s:A.now?E(A.now):'مفيش تقرير حديث من '+a.n+' لسه.',rows,list:nx.length?['الجاي: ',nx]:null,note:'وكيل ذكاء اصطناعي، مش إنسان. الحالة من تقاريره الفعلية بس.'}},2.7,x,z,[1.6,.9]);
 });
 // === خطوط الشغل ===
 const lines=byKind('line'),LN=lines.length,cnt={live:0,pend:0,blk:0};
 lines.forEach((l,i)=>{
  const PER=9,row=Math.floor(i/PER),inRow=Math.min(PER,LN-row*PER),x=((i%PER)-(inRow-1)/2)*5.2,z=11+row*5;
  const cl=mmcls(l.status),col=COL[cl]||COL.none;cnt[cl]=(cnt[cl]||0)+1;
  const g=new T.Group();g.position.set(x,0,z);
  const base=new T.Mesh(new T.CylinderGeometry(1.5,1.7,.3,8),mat(0xffffff,{roughness:.3}));base.position.y=.15;base.castShadow=true;base.receiveShadow=true;g.add(base);
  const core=new T.Mesh(new T.CylinderGeometry(.55,.55,1.9,8),mat(col,{emissive:col,emissiveIntensity:.9}));core.position.y=1.25;g.add(core);
  const shell=new T.Mesh(new T.CylinderGeometry(.85,.85,2.1,8,1,true),new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.28,roughness:.05,side:T.DoubleSide}));shell.position.y=1.35;g.add(shell);
  const cap=new T.Mesh(new T.CylinderGeometry(.9,.9,.12,8),mat(0xffffff));cap.position.y=2.45;g.add(cap);
  const rg=new T.Mesh(new T.TorusGeometry(1.1,.04,8,40),mat(col,{emissive:col,emissiveIntensity:1}));rg.rotation.x=Math.PI/2;rg.position.y=1.3;g.add(rg);
  glow(col,3.2,0,1.3,0,g,cl==='live'?.55:.4);
  const lb=label(l.title.length>24?l.title.slice(0,23)+'…':l.title,ST[l.status]||l.status||'',hexs(col),3.7);lb.position.y=3.5;g.add(lb);
  animated.push(t=>{rg.position.y=1.3+Math.sin(t*1.6+i)*.55;core.rotation.y=t*.8});
  const p=l.payload||{};
  reg(g,()=>{const rows=[['الحالة',E(ST[l.status]||l.status||'-')]];if(p.next)rows.push(['الخطوة الجاية',E(p.next)]);if(p.blocker)rows.push(['اللي مأخره',E(p.blocker)]);
   return {t:'خط شغل: '+l.title,s:l.body?E(l.body):'',rows}},2.6,x,z,[1.5,1.5]);
 });
 // === شاشة الحيطة ===
 (function(){
  const c=document.createElement('canvas');c.width=1536;c.height=420;const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,0,420);gr.addColorStop(0,'#0f1b36');gr.addColorStop(1,'#0a1328');g.fillStyle=gr;g.fillRect(0,0,1536,420);
  g.fillStyle='#1a73e8';g.fillRect(0,0,1536,10);g.direction='rtl';g.textBaseline='middle';
  g.textAlign='right';g.fillStyle='#fff';g.font='800 74px Cairo,Tahoma,sans-serif';g.fillText('تحدي المليون',1490,70);
  g.fillStyle='#9fb3d9';g.font='600 38px Cairo,Tahoma,sans-serif';g.fillText('دخل فعلي بس، من غير توقعات',1490,128);
  g.fillStyle='#1c2a4a';g.beginPath();g.roundRect(46,170,1444,56,28);g.fill();
  g.fillStyle='#34a853';g.beginPath();g.roundRect(46,170,Math.max(56,1444*pct/100),56,28);g.fill();
  g.textAlign='left';g.fillStyle='#fff';g.font='800 64px Cairo,Tahoma,sans-serif';g.fillText(money(goal.earned),50,300);
  g.textAlign='right';g.fillStyle='#9fb3d9';g.font='600 40px Cairo,Tahoma,sans-serif';g.fillText('من '+money(goal.target)+' · '+pctTxt+(goal.deadline?' · الميعاد '+goal.deadline:''),1490,300);
  g.font='700 38px Cairo,Tahoma,sans-serif';g.fillStyle='#8ee0a0';g.fillText('شغال '+AR(cnt.live),1490,370);g.fillStyle='#ffd27a';g.fillText('مستني '+AR(cnt.pend),1250,370);g.fillStyle='#ff9b92';g.fillText('واقف '+AR(cnt.blk),1030,370);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
  const gp=new T.Group();gp.position.set(0,4,-16.5);
  box(9.4,2.8,.2,0x10151f,0,0,0,gp);const sc=new T.Mesh(new T.PlaneGeometry(9.1,9.1*420/1536),new T.MeshBasicMaterial({map:t}));sc.position.z=.12;gp.add(sc);
  glow(0x1a73e8,14,0,0,.5,gp,.18);
  reg(gp,()=>({t:'شاشة الشركة',s:'ملخص حي من مركز القيادة.',rows:[['دخل فعلا',money(goal.earned)],['الهدف',money(goal.target)],['خطوط شغالة',AR(cnt.live)],['خطوط مستنية',AR(cnt.pend)],['خطوط واقفة',AR(cnt.blk)]]}),5,0,-15);
 })();
 // === برج الهدف ===
 const tw=new T.Group();tw.position.set(-20,0,3);
 const tH=8;const tube=new T.Mesh(new T.CylinderGeometry(1.2,1.2,tH,24,1,true),new T.MeshPhysicalMaterial({color:0xcfe4ff,transparent:true,opacity:.3,roughness:.05,side:T.DoubleSide}));tube.position.y=tH/2+.3;tw.add(tube);
 const fh=Math.max(.1,tH*pct/100);const fill=new T.Mesh(new T.CylinderGeometry(1,1,fh,24),mat(0x34a853,{emissive:0x34a853,emissiveIntensity:.8}));fill.position.y=.3+fh/2;tw.add(fill);
 const b1=new T.Mesh(new T.CylinderGeometry(1.7,1.9,.35,24),mat(0x202734));b1.position.y=.17;b1.castShadow=true;tw.add(b1);const b2=new T.Mesh(new T.CylinderGeometry(1.4,1.4,.25,24),mat(0x202734));b2.position.y=tH+.45;tw.add(b2);
 for(let i=1;i<10;i++){const m=new T.Mesh(new T.TorusGeometry(1.22,.015,6,32),new T.MeshBasicMaterial({color:0x9aa0a6}));m.rotation.x=Math.PI/2;m.position.y=.3+tH*i/10;tw.add(m)}
 glow(0x34a853,4,0,.3+fh,0,tw,.5);
 const tl=label(money(goal.earned),'من '+money(goal.target)+' · '+pctTxt,'#188038',4);tl.position.set(0,tH+2,0);tw.add(tl);
 reg(tw,()=>({t:'برج الهدف',s:'الارتفاع الأخضر = اللي دخل فعلا من الهدف.',rows:[['دخل فعلا',money(goal.earned)],['الهدف',money(goal.target)],['النسبة',pctTxt]].concat(goal.deadline?[['الميعاد',E(goal.deadline)]]:[]),note:goal.note||''}),3.6,-20,3,[1.9,1.9]);
 // === لوحة الشغل ===
 const orders=byKind('order'),tUs=byKind('task_us').length,tHim=byKind('task_him').length,appr=byKind('decision').filter(d=>d.status==='open').length;
 const bd=new T.Group();bd.position.set(20,0,3);
 box(.3,4,.3,0x5f6368,-2.1,2,0,bd);box(.3,4,.3,0x5f6368,2.1,2,0,bd);
 (function(){const c=document.createElement('canvas');c.width=768;c.height=420;const g=c.getContext('2d');g.fillStyle='#fffdf5';g.fillRect(0,0,768,420);g.fillStyle='#e37400';g.fillRect(0,0,768,12);g.direction='rtl';g.textAlign='right';g.textBaseline='middle';
  g.fillStyle='#202124';g.font='800 56px Cairo,Tahoma,sans-serif';g.fillText('لوحة الشغل',730,60);
  const rows=[['قرارات مستنية موافقتك',appr],['مهام علينا',tUs],['مهام عليك',tHim],['أوردرات',orders.length]];
  rows.forEach((r,i)=>{g.fillStyle='#5f6368';g.font='600 40px Cairo,Tahoma,sans-serif';g.textAlign='right';g.fillText(r[0],730,140+i*70);g.fillStyle='#1a73e8';g.font='800 48px Cairo,Tahoma,sans-serif';g.textAlign='left';g.fillText(AR(r[1]),40,140+i*70)});
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(4.2,4.2*420/768),new T.MeshBasicMaterial({map:t}));m.position.set(0,3,.12);bd.add(m);box(4.4,2.5,.18,0x2b2f38,0,3,0,bd)})();
 bd.children[bd.children.length-1].position.z=0;
 reg(bd,()=>({t:'لوحة الشغل',s:'أرقام فعلية من مركز القيادة.',rows:[['قرارات مستنية موافقتك',AR(appr)],['مهام علينا',AR(tUs)],['مهام عليك',AR(tHim)],['أوردرات',AR(orders.length)]]}),3.2,20,3,[2.3,.6]);
 // زينة: نباتات وإضاءة
 function plant(x,z){const g=new T.Group();g.position.set(x,0,z);const p=new T.Mesh(new T.CylinderGeometry(.35,.28,.55,12),mat(0xffffff));p.position.y=.28;p.castShadow=true;g.add(p);
  [[0,.95,0,.5],[.25,.75,.1,.35],[-.22,.8,-.1,.38]].forEach(q=>{const s=new T.Mesh(new T.IcosahedronGeometry(q[3],1),mat(0x2e8b57,{roughness:.9}));s.position.set(q[0],q[1],q[2]);s.castShadow=true;g.add(s)});SC.add(g)}
 [[-29,-14],[29,-14],[-29,26],[29,26],[-12,-1],[12,-1],[-27,6],[27,10]].forEach(p=>plant(p[0],p[1]));
 // جزيئات
 (function(){const n=160,pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=(rnd()-.5)*60;pos[i*3+1]=1+rnd()*9;pos[i*3+2]=-16+rnd()*44}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));const pts=new T.Points(geo,new T.PointsMaterial({color:night?0xffe9a8:0xffffff,size:.12,transparent:true,opacity:.7,depthWrite:false,map:glowTex,blending:T.AdditiveBlending}));SC.add(pts);
  animated.push(t=>{pts.rotation.y=Math.sin(t*.05)*.05;pts.position.y=Math.sin(t*.4)*.2})})();
 // === اللاعب ===
 const me=person(0x1a73e8);SC.add(me);
 const ml=label('إنت (بهجت)','','#1a73e8',1.9);ml.position.y=2.55;me.add(ml);
 me.position.set(0,0,6.5);let yaw=0,dist=19,walking=null;
 const sp=decodeURIComponent((location.hash.split('/')[1])||'');
 if(KEEP){me.position.set(KEEP.x,0,KEEP.z);yaw=KEEP.yaw;dist=KEEP.dist}
 else if(agentGrps[sp]){me.position.set(OX(agentGrps[sp]),0,OZ(agentGrps[sp])+3)}
 const keys={};
 const kd=e=>{if(['INPUT','TEXTAREA','SELECT'].includes((e.target||{}).tagName))return;const k=e.key.toLowerCase();keys[k]=true;if(k.startsWith('arrow')||k===' ')e.preventDefault();if(k==='f')toggleFull();if(k==='q')yaw-=.3;if(k==='e')yaw+=.3};
 const ku=e=>{keys[e.key.toLowerCase()]=false};
 addEventListener('keydown',kd);addEventListener('keyup',ku);
 // عصا
 const joy={x:0,y:0};const jz=root.querySelector('.gm-joy'),jk=jz.querySelector('i');
 let jid=null;const jset=e=>{const r=jz.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=(e.clientX-cx)/(r.width/2),dy=(e.clientY-cy)/(r.height/2);const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}joy.x=dx;joy.y=dy;jk.style.transform='translate('+dx*30+'px,'+dy*30+'px)'};
 jz.onpointerdown=e=>{jid=e.pointerId;jz.setPointerCapture(jid);jset(e);walking=null};
 jz.onpointermove=e=>{if(e.pointerId===jid)jset(e)};
 const jend=e=>{if(e.pointerId===jid){jid=null;joy.x=joy.y=0;jk.style.transform=''}};jz.onpointerup=jend;jz.onpointercancel=jend;
 // HUD
 const mk=(tag,cls,html)=>{const e=document.createElement(tag);e.className=cls;if(html!=null)e.innerHTML=html;stage.appendChild(e);return e};
 const hud=mk('div','gm-hud',`<span class="gm-chip g">دخل فعلي <b>${money(goal.earned)}</b> · ${pctTxt}</span><span class="gm-chip a">قرارات مستنية <b>${AR(appr)}</b></span><span class="gm-chip">خطوط <b>${AR(LN)}</b> · شغال <b>${AR(cnt.live)}</b> · واقف <b>${AR(cnt.blk)}</b></span><span class="gm-chip">${night?'🌙 ليل':dusk?'🌇 غروب':'☀ نهار'} · ${new Date().toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'})}</span>`);
 const bFull=mk('button','gm-btn','⛶ ملء الشاشة');
 const bHelp=mk('button','gm-btn s','؟ التحكم');
 const keysTip=mk('div','gm-keys','WASD أو الأسهم للمشي · Q/E أو سحب الماوس للدوران · عجلة الماوس للتقريب · F ملء الشاشة');
 const mini=mk('canvas','gm-mini');mini.width=336;mini.height=264;
 function setFull(on){root.classList.toggle('gm-full',on);document.body.classList.toggle('gm-lock',on);bFull.textContent=on?'✕ خروج من ملء الشاشة':'⛶ ملء الشاشة';
  if(on&&root.requestFullscreen&&!document.fullscreenElement)root.requestFullscreen().catch(()=>{});
  else if(!on&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});setTimeout(size,60)}
 function toggleFull(){setFull(!root.classList.contains('gm-full'))}
 const fsc=()=>{if(!document.fullscreenElement&&root.classList.contains('gm-full')&&G&&G.fsReal)setFull(false);if(document.fullscreenElement)G&&(G.fsReal=true)};
 document.addEventListener('fullscreenchange',fsc);
 bFull.onclick=toggleFull;
 bHelp.onclick=()=>{keysTip.style.display=keysTip.style.display==='block'?'none':'block';keysTip.style.whiteSpace='normal'};
 // نقر وسحب
 const ray=new T.Raycaster(),mp=new T.Vector2();let pinned=null,drag=null;
 cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,moved:false,id:e.pointerId,yaw}});
 cv.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>6)drag.moved=true;if(drag.moved)yaw=drag.yaw-dx*.006});
 cv.addEventListener('pointerup',e=>{if(!drag)return;const d=drag;drag=null;if(d.moved)return;
  const r=cv.getBoundingClientRect();mp.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(mp,CAM);
  const hit=ray.intersectObjects(objs,true).find(h=>h.object.userData.obj);
  if(hit){pinned=hit.object.userData.obj;showInfo(pinned);const px=OX(pinned),pz=OZ(pinned);walking=new T.Vector3(px,0,pz+(pz>3?-3:3));return}
  const f=ray.intersectObject(fl)[0];if(f){walking=new T.Vector3(Math.max(-30,Math.min(30,f.point.x)),0,Math.max(-15,Math.min(27,f.point.z)));pinned=null}});
 cv.addEventListener('wheel',e=>{e.preventDefault();dist=Math.max(8,Math.min(30,dist+e.deltaY*.02))},{passive:false});
 mini.addEventListener('pointerdown',e=>{const r=mini.getBoundingClientRect();const x=((e.clientX-r.left)/r.width)*60-30,z=((e.clientY-r.top)/r.height)*44-16;walking=new T.Vector3(x,0,z);pinned=null;e.stopPropagation()});
 const panel=root.querySelector('.gm-panel');let shown=null;
 function showInfo(g){
  if(!g){panel.innerHTML='<div class="gm-hint"><b>اتحرك</b> بالأسهم أو WASD أو العصا، أو دوس على أي مكان. قرّب من أي مكتب أو خط شغل أو دوس عليه تشوف تفاصيله.</div>';shown=null;return}
  const i=g.userData.info();let h='<h3>'+E(i.t)+'</h3>';if(i.s)h+='<p>'+i.s+'</p>';
  if(i.rows&&i.rows.length)h+='<dl>'+i.rows.map(r=>'<dt>'+E(r[0])+'</dt><dd>'+r[1]+'</dd>').join('')+'</dl>';
  if(i.list)h+='<p><b>'+i.list[0]+'</b></p><ul>'+i.list[1].map(x=>'<li>'+E(x)+'</li>').join('')+'</ul>';
  if(i.note)h+='<p class="gm-note">'+E(i.note)+'</p>';
  panel.innerHTML=h;shown=g}
 showInfo(null);
 // تحديث الداتا
 let sig0=null;const sig=()=>JSON.stringify([byKind('line').map(l=>[l.key,l.status,l.title]),meta('goal'),(state.meta.team||{}).updated_at||((meta('team')||{}).updated),byKind('decision').map(d=>d.status)]);
 sig0=sig();
 const rt=setInterval(async()=>{try{await ctx.load();if(sig()!==sig0&&root.isConnected)window.OPSGAME.mount()}catch(e){}},45000);
 function size(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setSize(w,h,false);CAM.aspect=w/h;CAM.updateProjectionMatrix()}
 const ro=new ResizeObserver(size);ro.observe(cv);size();
 // خريطة صغيرة
 const mg=mini.getContext('2d');
 function drawMini(){mg.clearRect(0,0,336,264);mg.fillStyle='rgba(255,255,255,.12)';mg.fillRect(0,0,336,264);
  const X=x=>(x+30)/60*336,Z=z=>(z+16)/44*264;
  objs.forEach(o=>{const i=o.userData;mg.fillStyle=o===shown?'#fff':'#8ab4f8';mg.beginPath();mg.arc(X(OX(o)),Z(OZ(o)),5,0,7);mg.fill()});
  mg.fillStyle='#34a853';mg.beginPath();mg.arc(X(me.position.x),Z(me.position.z),7,0,7);mg.fill();mg.strokeStyle='#fff';mg.lineWidth=2;mg.stroke()}
 let run=true,last=performance.now(),af=0,mt=0,fr=0;const cp=new T.Vector3();let walkPh=0;
 function frame(now){
  if(!run)return;
  if(!root.isConnected||(location.hash||'').slice(1).split('/')[0]!=='game'){stop();return}
  af=requestAnimationFrame(frame);
  fr++;const dt=Math.min(.05,(now-last)/1000);last=now;const t=now/1000;
  let ix=(keys['arrowright']||keys['d']?1:0)-(keys['arrowleft']||keys['a']?1:0)+joy.x;
  let iz=(keys['arrowdown']||keys['s']?1:0)-(keys['arrowup']||keys['w']?1:0)+joy.y;
  let dx=0,dz=0,moving=false;
  if(Math.abs(ix)+Math.abs(iz)>.05){walking=null;const l=Math.hypot(ix,iz);if(l>1){ix/=l;iz/=l}
   dx=Math.cos(yaw)*ix+Math.sin(yaw)*iz;dz=-Math.sin(yaw)*ix+Math.cos(yaw)*iz;moving=true}
  else if(walking){const v=walking.clone().sub(me.position);v.y=0;const l=v.length();if(l<.2)walking=null;else{v.normalize();dx=v.x;dz=v.z;moving=true}}
  if(moving){const sp2=(keys['shift']?10:6)*dt;me.position.x=Math.max(-30,Math.min(30,me.position.x+dx*sp2));me.position.z=Math.max(-15.5,Math.min(27,me.position.z+dz*sp2));
   let a=Math.atan2(dx,dz),cur=me.rotation.y,df=((a-cur+Math.PI*3)%(Math.PI*2))-Math.PI;me.rotation.y=cur+df*Math.min(1,dt*12);walkPh+=dt*10}
  obst.forEach(o=>{const ex=me.position.x-o.x,ez=me.position.z-o.z,px=o.hw+.4-Math.abs(ex),pz=o.hd+.4-Math.abs(ez);if(px>0&&pz>0){if(px<pz)me.position.x+=Math.sign(ex||1)*px;else me.position.z+=Math.sign(ez||1)*pz}});
  const U=me.userData,sw=moving?Math.sin(walkPh)*.7:0;U.legL.rotation.x=sw;U.legR.rotation.x=-sw;U.armL.rotation.x=-sw*.8;U.armR.rotation.x=sw*.8;
  me.position.y=moving?Math.abs(Math.sin(walkPh))*.06:0;
  animated.forEach(f=>f(t));ring.rotation.z=t*.3;ring2.rotation.z=-t*.4;globe.rotation.y=t*.5;globe.rotation.x=t*.2;
  let best=null,bd2=1e9;objs.forEach(o=>{const d=Math.hypot(OX(o)-me.position.x,OZ(o)-me.position.z);if(d<o.userData.r&&d<bd2){bd2=d;best=o}});
  if(best&&best!==shown)showInfo(best);else if(!best&&shown&&shown!==pinned)showInfo(null);
  if(shown&&shown===pinned&&best!==pinned&&Math.hypot(OX(pinned)-me.position.x,OZ(pinned)-me.position.z)>pinned.userData.r+2.5){pinned=null}
  const cosP=Math.cos(.82),sinP=Math.sin(.82);
  const want=new T.Vector3(me.position.x+Math.sin(yaw)*dist*cosP,dist*sinP,me.position.z+Math.cos(yaw)*dist*cosP);if(!cp.lengthSq())cp.copy(want);cp.lerp(want,1-Math.pow(.002,dt));
  CAM.position.copy(cp);CAM.lookAt(me.position.x,1,me.position.z);
  R.render(SC,CAM);if((mt+=dt)>.08){mt=0;drawMini()}}
 function stop(){run=false;cancelAnimationFrame(af);clearInterval(rt);removeEventListener('keydown',kd);removeEventListener('keyup',ku);document.removeEventListener('fullscreenchange',fsc);ro.disconnect();
  if(root.classList.contains('gm-full')){root.classList.remove('gm-full');document.body.classList.remove('gm-lock');if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
  [hud,bFull,bHelp,keysTip,mini].forEach(e=>e.remove());try{R.dispose()}catch(e){}if(G&&G.stop===stop)G=null}
 af=requestAnimationFrame(frame);
 return {stop,fsReal:false,keep:()=>({x:me.position.x,z:me.position.z,yaw,dist}),state:()=>({fr,x:me.position.x,z:me.position.z,yaw,objs:objs.length,lines:LN,sp,ag:Object.keys(agentGrps),full:root.classList.contains('gm-full')}),fullscreen:toggleFull};
}
})();
