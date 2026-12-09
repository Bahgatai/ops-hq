/* لعبة الشركة v3: عرض ثلاثي الأبعاد لشركة بهجت داخل مركز القيادة. بيانات حقيقية بس من الموقع. */
(function(){
const THREE_URL='https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js';
const ESM='https://cdn.jsdelivr.net/npm/three@0.160.1/';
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
.gm-btn.q{top:132px;background:#e37400}.gm-btn.fx{top:174px;background:#fff;color:#202124}
.gm-next{position:absolute;bottom:44px;left:50%;transform:translateX(-50%);z-index:6;background:#e37400;color:#fff;border:0;border-radius:99px;padding:10px 22px;font:800 15px Cairo,sans-serif;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.45)}
.gm-np{position:absolute;bottom:96px;left:50%;transform:translateX(-50%);width:min(430px,92vw);z-index:7;background:rgba(255,255,255,.98);border:1px solid #e0e3e7;border-radius:16px;padding:14px;box-shadow:0 8px 30px rgba(0,0,0,.45);direction:rtl;display:none}
.gm-np h4{margin:0 0 6px;font-size:15px;color:#e37400}
.gm-np .np-t{font:800 15px/1.5 Cairo,sans-serif;color:#202124;margin:0 0 6px}
.gm-np .np-b{font:600 13px/1.6 Cairo,sans-serif;color:#3c4043;margin:0 0 8px}
.gm-np a.ok{display:inline-block;background:#188038;color:#fff;text-decoration:none;border-radius:99px;padding:8px 16px;font:800 13px Cairo,sans-serif;margin:2px 4px 4px 0}
.gm-np .np-m{font:600 12px/1.6 Cairo,sans-serif;color:#5f6368;margin-top:8px}
.gm-np .np-x{position:absolute;top:8px;left:10px;border:0;background:#f1f3f4;border-radius:99px;width:26px;height:26px;font:800 14px Cairo,sans-serif;cursor:pointer;color:#5f6368}
@media(max-width:900px){.gm-next{bottom:40px;padding:9px 18px;font-size:14px}.gm-np{bottom:92px}}
.gm-q{position:absolute;top:216px;left:10px;width:310px;max-height:calc(100% - 300px);overflow:auto;z-index:4;background:rgba(255,255,255,.96);border-radius:14px;padding:12px;box-shadow:0 4px 20px rgba(0,0,0,.35);display:none;direction:rtl}
.gm-q h4{margin:6px 0;font-size:14px;color:#1a73e8}.gm-q .qp{font-size:13px;color:#188038;font-weight:700;margin-bottom:6px}
.gm-q .qi{display:block;width:100%;text-align:right;background:#f8f9fa;border:1px solid #e0e3e7;border-radius:10px;padding:8px 10px;margin:5px 0;font:600 13px/1.5 Cairo,sans-serif;color:#202124;cursor:pointer}
.gm-q .qi:hover{background:#e8f0fe}.gm-q .qi small{display:block;color:#5f6368;font-weight:400}
.gm-panel .qb{background:#fff4e0;border:1px solid #f1c27a;border-radius:10px;padding:8px 10px;margin:8px 0;font-size:13px}
@media(max-width:900px){.gm-btn{padding:6px 12px;font-size:12px}.gm-btn.s{top:84px}.gm-btn.q{top:120px}.gm-btn.fx{top:156px}.gm-q{top:196px;width:260px}}
@media(max-width:900px){.gm-stage{height:62vh!important}.gm-mini{width:120px;height:94px;bottom:130px}.gm-keys{display:none}.gm.gm-full .gm-panel{top:auto;bottom:12px;right:12px;max-height:34vh}}
`;
window.OPSGAME={
 state:()=>G&&G.state(),sim:s=>G&&G.sim(s),npcs:()=>G&&G.npcs(),
 async mount(){
  const ctx=window.OPSCTX,root=document.getElementById('gm');
  if(!root||!ctx)return;
  if(G){KEEP=G.keep();G.stop()}
  if(!document.getElementById('gm-css')){const s=document.createElement('style');s.id='gm-css';s.textContent=CSS;document.head.appendChild(s)}
  const fail=m=>{const l=root.querySelector('.gm-load');if(l)l.innerHTML='<b>'+m+'</b>'};
  let T,FX=null;
  try{T=await import(ESM+'+esm');try{const P=ESM+'examples/jsm/postprocessing/';const m=await Promise.all(['EffectComposer','RenderPass','UnrealBloomPass','OutputPass'].map(n=>import(P+n+'.js/+esm')));FX={EffectComposer:m[0].EffectComposer,RenderPass:m[1].RenderPass,UnrealBloomPass:m[2].UnrealBloomPass,OutputPass:m[3].OutputPass}}catch(e){FX=null}}
  catch(e){try{T=await import(THREE_URL)}catch(e2){fail('مقدرتش أحمّل مكتبة الـ3D. اتأكد من النت وجرب تاني.');return}}
  const cv=root.querySelector('canvas');
  let R;
  try{R=new T.WebGLRenderer({canvas:cv,antialias:true})}catch(e){fail('المتصفح ده مش بيدعم WebGL، فمقدرتش أفتح اللعبة.');return}
  if(!root.isConnected)return;
  G=build(T,R,cv,root,ctx,FX);
  const l=root.querySelector('.gm-load');if(l)l.remove();
 }
};
function build(T,R,cv,root,ctx,FX){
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
 const sun=new T.DirectionalLight(night?0x9db4ff:dusk?0xffd2a0:0xfff4e0,night?.7:1.2);sun.position.set(16,28,12);sun.castShadow=true;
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
 const fl=new T.Mesh(new T.PlaneGeometry(64,56),mat(0xd9dee7,{map:ftex,roughness:.4,metalness:.1}));fl.rotation.x=-Math.PI/2;fl.position.z=4;fl.receiveShadow=true;SC.add(fl);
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
 const FACES={};
 function faceTex(kind,col){const key=kind+col;if(FACES[key])return FACES[key];
  const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');
  g.fillStyle='#0b1220';g.beginPath();g.roundRect(0,0,256,128,36);g.fill();g.strokeStyle=col;g.lineWidth=5;g.fillStyle=col;g.lineCap='round';g.shadowColor=col;g.shadowBlur=14;
  const eye=(x,h)=>{g.beginPath();g.roundRect(x-20,64-h/2-6,40,h,14);g.fill()};
  if(kind==='focus'){eye(84,40);eye(172,40);g.beginPath();g.moveTo(104,102);g.lineTo(152,102);g.stroke()}
  else if(kind==='happy'){[84,172].forEach(x=>{g.beginPath();g.arc(x,66,20,Math.PI*1.1,Math.PI*1.9);g.stroke()});g.beginPath();g.arc(128,86,26,.15*Math.PI,.85*Math.PI);g.stroke()}
  else if(kind==='sleepy'){[84,172].forEach(x=>{g.beginPath();g.moveTo(x-20,66);g.lineTo(x+20,66);g.stroke()});g.font='800 34px sans-serif';g.fillText('z',200,40);g.beginPath();g.arc(128,100,10,0,7);g.stroke()}
  else if(kind==='talk'){eye(84,46);eye(172,46);g.beginPath();g.ellipse(128,102,16,11,0,0,7);g.fill()}
  else{eye(84,34);eye(172,34);g.beginPath();g.arc(128,96,22,.2*Math.PI,.8*Math.PI);g.stroke()}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;FACES[key]=t;return t}
 function robot(col,o){
  o=o||{};const big=o.big,k=big?1.15:1,acc=o.acc;
  const g=new T.Group();const cm=new T.Color(col);
  const white=mat(0xf6f8fb,{roughness:.3});
  const mkLeg=x=>{const p=new T.Group();p.position.set(x*k,.62*k,0);const m=new T.Mesh(new T.CapsuleGeometry(.1*k,.3*k,4,8),white);m.position.y=-.27*k;m.castShadow=true;p.add(m);const f=new T.Mesh(new T.BoxGeometry(.2*k,.1*k,.3*k),mat(col));f.position.set(0,-.55*k,.05*k);f.castShadow=true;p.add(f);g.add(p);return p};
  g.userData.legL=mkLeg(-.15);g.userData.legR=mkLeg(.15);
  const body=new T.Mesh(new T.CapsuleGeometry(.3*k,.45*k,6,14),white);body.position.y=1.05*k;body.castShadow=true;g.add(body);
  const band=new T.Mesh(new T.CylinderGeometry(.305*k,.305*k,.22*k,20),mat(col,{roughness:.4}));band.position.y=1.0*k;g.add(band);
  const chest=new T.Mesh(new T.CircleGeometry(.07*k,12),new T.MeshBasicMaterial({color:col}));chest.position.set(0,1.12*k,.3*k);g.add(chest);
  const head=new T.Group();head.position.y=1.72*k;g.add(head);
  const hs=new T.Mesh(new T.SphereGeometry(.34*k,24,18),white);hs.scale.set(1.1,.92,1);hs.castShadow=true;head.add(hs);
  const faceMat=new T.MeshBasicMaterial({map:faceTex('neutral','#'+cm.getHexString()),transparent:true});
  const face=new T.Mesh(new T.PlaneGeometry(.5*k,.25*k),faceMat);face.position.set(0,.01,.31*k);head.add(face);
  g.userData.faceMat=faceMat;g.userData.faceCol='#'+cm.getHexString();g.userData.head=head;
  const ac=mat(col,{roughness:.4}),dk=mat(0x1b2230,{roughness:.4});
  if(acc==='phones'){const a=new T.Mesh(new T.TorusGeometry(.36*k,.04*k,8,20,Math.PI),dk);a.position.y=0;head.add(a);[-1,1].forEach(s=>{const c=new T.Mesh(new T.CylinderGeometry(.12*k,.12*k,.1*k,14),ac);c.rotation.z=Math.PI/2;c.position.set(s*.38*k,0,0);head.add(c)})}
  else if(acc==='glasses'||acc==='monocle'){[-1,1].slice(acc==='monocle'?1:0).forEach(s=>{const r=new T.Mesh(new T.TorusGeometry(.085*k,.015*k,8,18),dk);r.position.set(s*.12*k,.02,.34*k);head.add(r)});}
  else if(acc==='cap'){const h=new T.Mesh(new T.SphereGeometry(.345*k,18,10,0,Math.PI*2,0,Math.PI/2),ac);h.position.y=.04;h.rotation.x=-.15;head.add(h);const b=new T.Mesh(new T.BoxGeometry(.4*k,.03,.25*k),ac);b.position.set(0,.08,.38*k);head.add(b)}
  else if(acc==='hat'){const h=new T.Mesh(new T.SphereGeometry(.36*k,18,10,0,Math.PI*2,0,Math.PI/2),mat(0xf9ab00));h.position.y=.05;head.add(h);const b=new T.Mesh(new T.CylinderGeometry(.42*k,.42*k,.04,20),mat(0xf9ab00));b.position.y=.05;head.add(b)}
  else if(acc==='beret'){const b=new T.Mesh(new T.CylinderGeometry(.3*k,.34*k,.1*k,18),ac);b.position.set(.04,.3*k,0);b.rotation.z=.15;head.add(b)}
  else if(acc==='bulb'){const b=new T.Mesh(new T.SphereGeometry(.1*k,12,10),new T.MeshBasicMaterial({color:0xffe27a}));b.position.y=.62*k;head.add(b);const gg=glow(0xffd24a,.9,0,.62*k,0,head,.6)}
  if(acc==='bow'){[-1,1].forEach(s=>{const c=new T.Mesh(new T.ConeGeometry(.09*k,.16*k,8),ac);c.rotation.z=s*Math.PI/2;c.position.set(s*.09*k,1.4*k,.28*k);g.add(c)})}
  if(acc==='scarf'){const t=new T.Mesh(new T.TorusGeometry(.28*k,.07*k,8,20),ac);t.rotation.x=Math.PI/2;t.position.y=1.38*k;g.add(t)}
  const an=new T.Mesh(new T.CylinderGeometry(.02,.02,.26,6),mat(0x7d8593));an.position.set(0,.4*k+(acc==='bulb'||acc==='hat'?.1:0),0);if(acc!=='bulb'&&acc!=='cap'&&acc!=='hat'&&acc!=='beret')head.add(an);
  const bm=new T.MeshBasicMaterial({color:COL.none});const bc=new T.Mesh(new T.SphereGeometry(.075,12,10),bm);bc.position.y=2.55*k;g.add(bc);
  const gl=glow(COL.none,.9,0,2.55*k,0,g,.7);g.userData.beacon=bm;g.userData.bglow=gl;
  const arm=x=>{const p=new T.Group();p.position.set(x*k,1.28*k,0);const m=new T.Mesh(new T.CapsuleGeometry(.07*k,.4*k,4,8),white);m.position.y=-.25*k;m.castShadow=true;p.add(m);g.add(p);return p};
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
 const ring=new T.Mesh(new T.TorusGeometry(4.4,.07,10,80),mat(0x1a73e8,{emissive:0x1a73e8,emissiveIntensity:2.2}));ring.rotation.x=Math.PI/2;ring.position.y=.28;hubG.add(ring);
 const ring2=new T.Mesh(new T.TorusGeometry(3.4,.04,8,64),mat(0x8ab4f8,{emissive:0x8ab4f8,emissiveIntensity:1.6}));ring2.rotation.x=Math.PI/2;ring2.position.y=.28;hubG.add(ring2);
 const globe=new T.Mesh(new T.IcosahedronGeometry(.8,1),new T.MeshBasicMaterial({color:0x1a73e8,wireframe:true,transparent:true,opacity:.55}));globe.position.set(0,4.3,-1.2);hubG.add(globe);
 glow(0x1a73e8,3.5,0,4.3,-1.2,hubG,.35);
 const oD=desk(0,0,0,0x1a73e8,screenTex('بهجت','المالك والمدير','دخل فعلي: '+money(goal.earned)+' من '+money(goal.target),'', '#1a73e8','#34a853'),true);
 const owner=person(0x1a73e8);owner.position.set(2.7,0,.4);owner.rotation.y=0;
 const oGrp=new T.Group();oGrp.add(oD);oGrp.add(owner);owner.userData.armL.rotation.x=-.9;owner.userData.armR.rotation.x=-.9;
 const oLab=label('بهجت','المالك والمدير','#1a73e8',3.2);oLab.position.set(0,3.2,0);oGrp.add(oLab);
 reg(oGrp,()=>({t:'بهجت: صاحب الشركة والمدير',s:'إنت اللي بتدير الشركة من هنا.',rows:[['الفلوس اللي دخلت فعلا',money(goal.earned)],['الهدف',money(goal.target)],['النسبة',pctTxt]].concat(goal.deadline?[['الميعاد',E(goal.deadline)]]:[]),note:goal.note||''}),3.6,0,0.4,[1.9,1.1]);
 // === ندى (وكيل) ===
 const nR=robot(0x1967d2,{big:true,acc:'bow'});nR.position.set(-7.6,0,-1);
 const nD=desk(-9.5,-1,0,0x1967d2,screenTex('ندى','مديرة الفريق · ذكاء اصطناعي','بتوزع المهام وبتتابع تقارير الوكلاء العشرة.','', '#1967d2','#34a853'));
 const nG=new T.Group();nG.add(nD);nG.add(nR);const nl=label('ندى','منسّقة الفريق · ذكاء اصطناعي','#1967d2',3.4);nl.position.set(-9,3.5,-1);nG.add(nl);
 nR.userData.beacon.color.setHex(COL.live);nR.userData.bglow.material.color.setHex(COL.live);
 reg(nG,()=>({t:'ندى: مديرة الفريق (وكيل ذكاء اصطناعي)',s:E(MGR.d),rows:[['الدور',E(MGR.r)]],note:'ندى وكيل ذكاء اصطناعي مش إنسان، بتوزع المهام وبتتابع تقارير الوكلاء.'}),3.2,-9,-1,[1.6,.9]);

 // === الوكلاء (ذكاء اصطناعي) ===
 const PERS={
  karim:{acc:'bow',spd:1,w:{work:6,board:2,coffee:1,chat:2,wander:1},line:'أهلا يا بهجت. جاهز.',trait:'منظّم وحاسم'},
  salwa:{acc:'phones',spd:1.1,w:{work:5,board:2,coffee:1,chat:3,wander:1},line:'أهلا يا بهجت. أنا سلوى، جديدة في الفريق.',trait:'هادية ومرتبة، لسه بتتعلم الشغل'},
  salma:{acc:'phones',spd:1.25,w:{work:4,board:1,coffee:2,chat:4,wander:2},line:'أهلا يا بهجت!',trait:'نشيطة وبتحب تتكلم'},
  yousef:{acc:'glasses',spd:.85,w:{work:7,board:1,coffee:1,chat:1,wander:0},line:'أهلا. أنا مركّز.',trait:'هادي وبيركّز'},
  nour:{acc:'cap',spd:1.4,w:{work:4,board:2,coffee:1,chat:2,wander:3},line:'أهلا يا بهجت!',trait:'سريعة ومتحمسة'},
  hani:{acc:'hat',spd:1.1,w:{work:4,board:3,coffee:1,chat:2,wander:2},line:'مرحبا يا بهجت.',trait:'فضولي وبيدوّر'},
  layla:{acc:'scarf',spd:.95,w:{work:4,board:1,coffee:4,chat:2,wander:1},line:'صباح الخير يا بهجت.',trait:'بتحب القهوة'},
  omar:{acc:'monocle',spd:.9,w:{work:6,board:1,coffee:2,chat:1,wander:0},line:'أهلا. قاعد على الإيميلات.',trait:'دقيق وبيقرأ كل حاجة'},
  mariam:{acc:'beret',spd:.8,w:{work:4,board:5,coffee:1,chat:2,wander:0},line:'أهلا يا بهجت.',trait:'هادية ومنظمة'},
  adam:{acc:'bulb',spd:1.15,w:{work:3,board:2,coffee:2,chat:3,wander:4},line:'أهلا! خطرت لي فكرة.',trait:'صاحب أفكار'}};
 const agentGrps={},npcs=[],podG={},agentPos={};
 const GAPS=[-9,-3,3,9];
 const nearGap=x=>GAPS.reduce((b,g)=>Math.abs(g-x)<Math.abs(b-x)?g:b,GAPS[0]);
 function up(p){if(Math.abs(p.x)>15||p.z>-7.8)return[];const g=nearGap(p.x);if(p.z>-10.2)return[{x:p.x,z:-6.8}];if(p.z>-12.8)return[{x:g,z:p.z<-11.6?p.z:-11.6},{x:g,z:-6.8}];return[{x:p.x,z:-11.6},{x:g,z:-11.6},{x:g,z:-6.8}]}
 function route(from,to){const a=up(from),b=up(to).slice().reverse();return a.concat(b,[{x:to.x,z:to.z}])}
 function bubbleSprite(){const c=document.createElement('canvas');c.width=512;c.height=200;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const sp=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthTest:false,fog:false}));sp.scale.set(3.6,3.6*200/512,1);sp.renderOrder=12;sp.visible=false;sp.userData.c=c;sp.userData.t=t;return sp}
 function setBubble(sp,txt,col){const c=sp.userData.c,g=c.getContext('2d');g.clearRect(0,0,512,200);g.fillStyle='rgba(255,255,255,.97)';g.beginPath();g.roundRect(6,6,500,150,26);g.fill();g.beginPath();g.moveTo(236,154);g.lineTo(256,190);g.lineTo(276,154);g.fill();g.lineWidth=5;g.strokeStyle=col;g.beginPath();g.roundRect(6,6,500,150,26);g.stroke();
  g.fillStyle='#202124';g.direction='rtl';g.textAlign='center';g.textBaseline='middle';g.font='700 30px Cairo,Tahoma,sans-serif';const L=wrap(g,txt,470,3);L.forEach((l,i)=>g.fillText(l,256,81+(i-(L.length-1)/2)*38,480));sp.userData.t.needsUpdate=true;sp.visible=true}
 TEAM.forEach((a,i)=>{
  const row=i<5?0:1,idx=row?i-5:i,n=row?TEAM.length-5:5;
  const x=(idx-(n-1)/2)*6,z=-9-row*4.8;
  const A=AG[a.k]||{},has=!!A.now;const c=new T.Color(a.c||'#1a73e8');
  const stCol=has?(stale?COL.pend:COL.live):COL.none;
  const P=PERS[a.k]||{acc:'cap',spd:1,w:{work:5,board:2,coffee:1,chat:2,wander:1},line:'أهلا يا بهجت.',trait:'وكيل'};
  const d=desk(x,z,0,c.getHex(),screenTex(a.n,a.r+' · ذكاء اصطناعي',has?A.now:'مفيش تقرير حديث لسه.',A.at?('آخر تقرير '+A.at):'',hexs(c),hexs(stCol)));
  const rb=robot(c.getHex(),{acc:P.acc});
  rb.userData.beacon.color.setHex(stCol);rb.userData.bglow.material.color.setHex(stCol);
  const st={x:x+1.9,z:z};rb.position.set(st.x,0,st.z);rb.rotation.y=-Math.PI/2;
  const g=new T.Group();g.add(d);g.add(rb);
  const lb=label(a.n,a.r,hexs(c),3.4);lb.position.set(x,3.7,z);g.add(lb);
  agentPos[a.k]={x:x,z:z};
  const taskTxt=has?String(A.now||'').slice(0,42):'مفيش مهمة مسجلة';
  const tl2=label(taskTxt,has?'مهمة حقيقية من تقريره':'قاعد مستني شغل',has?hexs(c):'#9aa0a6',2.4);tl2.position.set(x,5.1,z);g.add(tl2);
  const bub=bubbleSprite();bub.position.set(0,3.9,0);rb.add(bub);
  const npc={k:a.k,a,P,A,has,rb,st,bub,col:hexs(c),state:'work',t:3+Math.random()*8,path:[],spd:2.2*P.spd,ph:Math.random()*6,say:0,hello:0,partner:null,stuckT:0,lastD:1e9,ry:-Math.PI/2,idx:i};
  npcs.push(npc);agentGrps[a.k]=g;
  reg(g,()=>{const rows=[['الدور',E(a.r)],['شغال على',E(a.d)]];
   if(A.at)rows.push(['وقت آخر تقرير',E(A.at)]);rows.push(['آخر تحديث للتقارير',E(updTxt)+(stale?' (قديم)':'')]);
   rows.push(['الشخصية (طابع للعبة)',E(P.trait)]);rows.push(['بيعمل إيه في اللعبة دلوقتي (تمثيل)',E(STAR[npc.state]||'')]);
   const nx=(A.next||[]).slice(0,4);
   return {t:a.n+' (وكيل ذكاء اصطناعي)',s:A.now?E(A.now):'مفيش تقرير حديث من '+a.n+' لسه.',rows,list:nx.length?['الجاي: ',nx]:null,note:'وكيل ذكاء اصطناعي، مش إنسان. الحالة والمهام من تقاريره الفعلية. حركته في اللعبة تمثيل بس.'}},2.7,x,z,[1.6,.9]);
 });
 const STAR={work:'بيشتغل على مكتبه',walk:'ماشي',coffee:'واخد قهوة',board:'بيبص على لوحة الخطوط',chat:'بيتكلم مع زميله',idle:'قاعد مستني شغل — مفيش مهمة مسجلة'};
 // أماكن
 const SPOT={coffee:{x:26.2,z:-8.2,ry:Math.PI/2},board:{x:-27.6,z:-8.2,ry:-Math.PI/2}};
 // آلة قهوة
 (function(){const g=new T.Group();g.position.set(28.2,0,-8.2);box(1.1,2.1,1.1,0x2b2f38,0,1.05,0,g);box(.9,.7,.05,0x1b2230,-.05,1.5,.57,g);const l=new T.Mesh(new T.CircleGeometry(.07,10),new T.MeshBasicMaterial({color:0xff7043}));l.position.set(.3,1.2,.57);g.add(l);box(.5,.05,.4,0xcfd4dc,0,.6,.5,g);const cup=new T.Mesh(new T.CylinderGeometry(.08,.07,.14,10),mat(0xffffff));cup.position.set(0,.7,.5);g.add(cup);SC.add(g)})();
 // لوحة خطوط الشغل (كانبان) بعناوين حقيقية
 (function(){const lines0=byKind('line');const cols=[['شغال','live','#188038'],['مستني','pend','#e37400'],['واقف','blk','#d93025']];
  const c=document.createElement('canvas');c.width=1024;c.height=640;const g=c.getContext('2d');g.fillStyle='#fffefa';g.fillRect(0,0,1024,640);g.direction='rtl';g.textBaseline='middle';
  g.fillStyle='#202124';g.textAlign='center';g.font='800 48px Cairo,Tahoma,sans-serif';g.fillText('لوحة خطوط الشغل',512,40);
  cols.forEach((cl,i)=>{const x0=i*341+8,list=lines0.filter(l=>mmcls(l.status)===cl[1]);g.fillStyle=cl[2];g.fillRect(x0,80,325,50);g.fillStyle='#fff';g.font='800 32px Cairo,Tahoma,sans-serif';g.textAlign='center';g.fillText(cl[0]+' ('+AR(list.length)+')',x0+162,106);
   g.fillStyle='#202124';g.font='600 24px Cairo,Tahoma,sans-serif';list.slice(0,10).forEach((l,j)=>{g.textAlign='right';g.fillText(l.title.length>22?l.title.slice(0,21)+'…':l.title,x0+315,160+j*45,300)});if(list.length>10){g.textAlign='center';g.fillStyle='#5f6368';g.fillText('و'+AR(list.length-10)+' كمان',x0+162,160+10*45)}});
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
  const gp=new T.Group();gp.position.set(-30.2,0,-9);gp.rotation.y=Math.PI/2;box(.2,.2,.2,0,0,0,0,gp);const bd2=box(6,3.8,.15,0x2b2f38,0,3,0,gp);const pl=new T.Mesh(new T.PlaneGeometry(5.8,5.8*640/1024),new T.MeshBasicMaterial({map:t}));pl.position.set(0,3,.09);gp.add(pl);box(.15,1.2,.15,0x5f6368,-2.6,.6,0,gp);box(.15,1.2,.15,0x5f6368,2.6,.6,0,gp);
  reg(gp,()=>({t:'لوحة خطوط الشغل',s:'كل خط حسب حالته الحقيقية.',rows:[['شغال',AR(lines0.filter(l=>mmcls(l.status)==='live').length)],['مستني',AR(lines0.filter(l=>mmcls(l.status)==='pend').length)],['واقف',AR(lines0.filter(l=>mmcls(l.status)==='blk').length)]]}),4,-28.4,-9)})();
 // === خطوط الشغل ===
 const lines=byKind('line'),LN=lines.length,cnt={live:0,pend:0,blk:0};
 lines.forEach((l,i)=>{
  const PER=9,row=Math.floor(i/PER),inRow=Math.min(PER,LN-row*PER),x=((i%PER)-(inRow-1)/2)*5.2,z=11+row*5;
  const cl=mmcls(l.status),col=COL[cl]||COL.none;cnt[cl]=(cnt[cl]||0)+1;
  const g=new T.Group();g.position.set(x,0,z);
  const base=new T.Mesh(new T.CylinderGeometry(1.5,1.7,.3,8),mat(0xffffff,{roughness:.3}));base.position.y=.15;base.castShadow=true;base.receiveShadow=true;g.add(base);
  const core=new T.Mesh(new T.CylinderGeometry(.55,.55,1.9,8),mat(col,{emissive:col,emissiveIntensity:1.8}));core.position.y=1.25;g.add(core);
  const shell=new T.Mesh(new T.CylinderGeometry(.85,.85,2.1,8,1,true),new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.28,roughness:.05,side:T.DoubleSide}));shell.position.y=1.35;g.add(shell);
  const cap=new T.Mesh(new T.CylinderGeometry(.9,.9,.12,8),mat(0xffffff));cap.position.y=2.45;g.add(cap);
  const rg=new T.Mesh(new T.TorusGeometry(1.1,.04,8,40),mat(col,{emissive:col,emissiveIntensity:2}));rg.rotation.x=Math.PI/2;rg.position.y=1.3;g.add(rg);
  glow(col,3.2,0,1.3,0,g,cl==='live'?.55:.4);
  const lb=label(l.title.length>24?l.title.slice(0,23)+'…':l.title,ST[l.status]||l.status||'',hexs(col),3.7);lb.position.y=3.5;g.add(lb);
  animated.push(t=>{rg.position.y=1.3+Math.sin(t*1.6+i)*.55;core.rotation.y=t*.8});
  podG[l.key]=g;const p=l.payload||{};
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
 const fh=Math.max(.1,tH*pct/100);const fill=new T.Mesh(new T.CylinderGeometry(1,1,fh,24),mat(0x34a853,{emissive:0x34a853,emissiveIntensity:1.6}));fill.position.y=.3+fh/2;tw.add(fill);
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
 // كل الأرقام دي من نفس مصدر المركز: meta('goal').earned (الخزنة / الدخل الفعلي المسجل)
 const earnedN=Math.max(0,Number(goal.earned)||0),coinsN=Math.floor(earnedN/1000);
 const MS=[['أول دخل فعلي','أول جنيه دخل فعلي مسجل',earnedN>0],['ألف جنيه','دخل فعلي ١٠٠٠ جنيه',earnedN>=1000],['١٠ آلاف جنيه','دخل فعلي ١٠ آلاف جنيه',earnedN>=1e4],['١٠٠ ألف جنيه','دخل فعلي ١٠٠ ألف جنيه',earnedN>=1e5],['٢٥٠ ألف جنيه','دخل فعلي ٢٥٠ ألف جنيه',earnedN>=25e4],['الهدف','المليون وصل',earnedN>=goal.target]];
 const lvlOf=()=>{if(earnedN<=0)return 0;let l=0;while(l<MS.length&&MS[l][2])l++;return l};
 const hud=mk('div','gm-hud',`<span class="gm-chip g">الخزنة (دخل مسجل) <b>${money(earnedN)}</b> · ${pctTxt}</span><span class="gm-chip">مستوى <b>${AR(lvlOf())}</b> من ${AR(MS.length)}</span><span class="gm-chip a">كوينز <b>${AR(coinsN)}</b></span><span class="gm-chip a">قرارات مستنية <b>${AR(appr)}</b></span><span class="gm-chip">خطوط <b>${AR(LN)}</b> · شغال <b>${AR(cnt.live)}</b> · واقف <b>${AR(cnt.blk)}</b></span><span class="gm-chip">${night?'🌙 ليل':dusk?'🌇 غروب':'☀ نهار'} · ${new Date().toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'})}</span>`);
 const bFull=mk('button','gm-btn','⛶ ملء الشاشة');
 const bHelp=mk('button','gm-btn s','؟ التحكم');
 const bQ=mk('button','gm-btn q','📜 المهام');
 const bFx=mk('button','gm-btn fx','✨ جودة عالية');
 const keysTip=mk('div','gm-keys','WASD أو الأسهم للمشي · Q/E أو سحب الماوس للدوران · عجلة الماوس للتقريب · F ملء الشاشة');
 const mini=mk('canvas','gm-mini');mini.width=336;mini.height=264;
 // === اللي بعده: خطوة واحدة بس من بيانات المركز (مش قائمة اختيارات) ===
 const sortQ=(a,b)=>(Number(a.sort)||100)-(Number(b.sort)||100);
 function nextStep(){
  const him=byKind('task_him').filter(x=>x.status!=='done');
  const h1=him.filter(x=>x.link).slice().sort(sortQ)[0];
  if(h1)return {t:h1.title,b:h1.body,link:h1.link,cta:(h1.payload||{}).cta,where:'#today',why:'أقرب مهمة عليك ليها لينك، بترتيب المركز ('+AR(Number(h1.sort)||100)+')'};
  const h2=him.slice().sort(sortQ)[0];
  if(h2)return {t:h2.title,b:h2.body,link:null,where:'#today',why:'أقرب مهمة عليك، بترتيب المركز ('+AR(Number(h2.sort)||100)+')'};
  const dec=byKind('decision').filter(d=>d.status==='open').slice().sort(sortQ);
  const d1=dec.filter(d=>d.link)[0]||dec[0];
  if(d1)return {t:d1.title,b:d1.body,link:d1.link||null,cta:(d1.payload||{}).cta,where:'#approvals',why:'قرار مستنيك في المركز'};
  const l1=lines.filter(l=>l.status==='run'&&(l.payload||{}).next)[0];
  if(l1)return {t:(l1.payload||{}).next,b:l1.title,link:null,where:'#lines',why:'الخطوة الجاية على خط شغل شغال'};
  return null;
 }
 const bNext=mk('button','gm-next','اللي بعده ←'),nPanel=mk('div','gm-np','');
 function npDraw(){const s=nextStep();let h='<button class="np-x" data-nx="1">✕</button>';
  if(!s){h+='<h4>اللي بعده</h4><div class="np-t">مفيش خطوة مسجلة بتجيب فلوس النهاردة</div><div class="np-b">مفيش مهمة عليك ولا قرار مستنيك ولا خطوة جاية مسجلة في المركز.</div><div class="np-m">اللعبة بتقرأ من بيانات المركز بس، ومش بتخترع خطوة.</div>'}
  else{h+='<h4>اللي بعده · خطوة واحدة</h4><div class="np-t">'+E(s.t)+'</div>'+(s.b?'<div class="np-b">'+E(s.b)+'</div>':'')+(s.link?'<a class="ok" href="'+E(s.link)+'" target="_blank" rel="noopener">'+E(s.cta||'افتح الخطوة')+'</a>':'<div class="np-b">الخطوة دي من غير لينك — شغل ورقي أو بالبريد.</div>')+'<a class="ok" style="background:#1a73e8" href="'+E(s.where)+'">شوفها في المركز</a><div class="np-m">'+E(s.why)+' · خطوة واحدة بس، مش قائمة اختيارات. اللعبة مش بتنفّذ حاجة، المركز هو اللي بيسجل.</div>'}
  nPanel.innerHTML=h}
 bNext.onclick=()=>{if(nPanel.style.display==='block'){nPanel.style.display='none';return}[qPanel,mPanel,gPanel].forEach(p=>{if(p)p.style.display='none'});npDraw();nPanel.style.display='block'};
 nPanel.onclick=e=>{if(e.target.closest('[data-nx]'))nPanel.style.display='none'};
 // === نواتج حقيقية على الأرض: أثر لكل شغل مسجل إنه خلص ===
 (function(){
  const outs=[];
  const dtxt=ts=>{if(!ts)return '';const d=new Date(ts);return isNaN(d.getTime())?'':d.toLocaleDateString('ar-EG',{day:'numeric',month:'long'})};
  TEAM.forEach(a=>{const A=AG[a.k]||{},p=agentPos[a.k];if(!p)return;
   (A.today||[]).slice(0,2).forEach((t,i)=>{const tx=typeof t==='string'?t:((t&&(t.t||t.text))||'');if(!tx)return;
    outs.push({x:p.x-1.6+i*1.4,z:p.z+1.7,t:tx,d:dtxt(A.ts),who:a.n,col:hexs(a.c||'#1a73e8')})})});
  byKind('order').filter(o=>o.status==='done').forEach(o=>outs.push({x:-19,z:6.6,t:'فاتورة: '+o.title,d:'حالتها خلص في المركز',who:'المركز',col:'#188038'}));
  byKind('money').filter(m=>((m.payload||{}).type==='income')&&m.status==='done').forEach(m=>outs.push({x:-16.2,z:6.6,t:'تحصيل: '+m.title,d:money((m.payload||{}).amount),who:'المركز',col:'#188038'}));
  outs.forEach(o=>{const g=new T.Group();g.position.set(o.x,0,o.z);
   box(1.1,.05,1.4,0xffffff,0,.06,0,g);box(1.2,.02,1.5,0xd0d5dd,0,.02,0,g);
   const lb=label(String(o.t).slice(0,36),o.d?('خلص · '+o.d):'خلص',o.col,2.2);lb.position.set(0,1.45,0);g.add(lb);
   reg(g,()=>({t:'ناتج حقيقي على الأرض',s:E(o.t),rows:[['مين',E(o.who)],['التاريخ',E(o.d||'-')]],note:'الشكل تمثيل، لكنه موجود هنا لأن فيه شغل مسجل إنه خلص فعلا.'}),2.2,o.x,o.z)});
 })();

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
 function showInfo(g,q){
  if(!g){panel.innerHTML='<div class="gm-hint"><b>اتحرك</b> بالأسهم أو WASD أو العصا، أو دوس على أي مكان. قرّب من أي مكتب أو خط شغل أو دوس عليه تشوف تفاصيله.</div>';shown=null;return}
  const i=g.userData.info();let h='<h3>'+E(i.t)+'</h3>';if(i.s)h+='<p>'+i.s+'</p>';
  if(i.rows&&i.rows.length)h+='<dl>'+i.rows.map(r=>'<dt>'+E(r[0])+'</dt><dd>'+r[1]+'</dd>').join('')+'</dl>';
  if(i.list)h+='<p><b>'+i.list[0]+'</b></p><ul>'+i.list[1].map(x=>'<li>'+E(x)+'</li>').join('')+'</ul>';
  const qs=q?[q]:Q.filter(x=>x.who===g).slice(0,4);
  qs.forEach(x=>{h+='<div class="qb"><b>'+x.ico+' '+E(x.kind)+'</b><br>'+E(x.t)+(x.det?'<br><small>'+E(x.det)+'</small>':'')+'<br><a href="'+x.link+'">افتح في مركز القيادة</a>'+(x.dk?apprBtns(x.dk):'')+'</div>'});
  if(i.note)h+='<p class="gm-note">'+E(i.note)+'</p>';
  panel.innerHTML=h;shown=g}

 const sentSet=()=>{try{return JSON.parse(localStorage.getItem('gm-sent')||'{}')}catch(e){return {}}};
 const sentInfo=k=>{const c=(state.cmds||[]).find(c=>c.ref===k&&(c.kind==='approval'||c.kind==='reject'));if(c)return {t:c.created_at,k:c.kind};const s=sentSet()[k];return s?{t:s.t,k:s.k}:null};
 const hhmm=t=>{try{return new Date(t).toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'})}catch(e){return ''}};
 const apprBtns=d=>{const si=sentInfo(d.key);if(si)return '<div class="gm-ap gm-sent">✔ '+(si.k==='reject'?'الرفض':'الموافقة')+' اتبعت للفريق '+E(hhmm(si.t))+'. مستنية التنفيذ، مفيش داعي تدوس تاني. (قرار بس، مش إذن دفع أو نشر.)</div>';const p=d.payload||{};const ops=(p.options&&p.options.length)?p.options:null;return '<div class="gm-ap" data-k="'+E(d.key)+'">'+(ops?ops.map(o=>'<button class="ok" data-ga="choose" data-v="'+E(o)+'">'+E(o)+'</button>').join(''):'<button class="ok" data-ga="approve">موافق</button>')+'<button class="no" data-ga="reject">رفض</button></div>'};
 panel.addEventListener('click',async e=>{const b=e.target.closest('[data-ga]');if(!b)return;const box=b.closest('.gm-ap'),k=box.dataset.k,a=b.dataset.ga,v=b.dataset.v;
  if(a==='cancel'){showInfo(shown);return}
  if(a!=='go'){const it=(state.items||[]).find(i=>i.key===k)||{};box.dataset.pa=a;box.dataset.pv=v||'';box.innerHTML='<div class="gm-cf">'+(a==='reject'?'هترفض: ':'هتوافق على: ')+E(it.title||k)+(v?' ('+E(v)+')':'')+'<br><small>الموافقة هنا على القرار بس. أي دفع أو نشر لايف بيتأكد معاك في الشات قبل التنفيذ.</small></div><button class="ok" data-ga="go">تأكيد</button><button data-ga="cancel">إلغاء</button>';return}
  const pa=box.dataset.pa,pv=box.dataset.pv;if(box.dataset.busy)return;box.dataset.busy=1;if(sentInfo(k)){box.innerHTML='اتبعت قبل كده.';return}box.innerHTML='جاري الإرسال…';
  const ok=await ctx.send(pa==='reject'?'reject':'approval',k,pa==='choose'?'اختار: '+pv+' (من اللعبة)':'(من اللعبة)');if(ok){const s=sentSet();s[k]={t:new Date().toISOString(),k:pa==='reject'?'reject':'approval'};localStorage.setItem('gm-sent',JSON.stringify(s))}const el=document.querySelector('.gm-ap[data-k="'+k+'"]')||box;el.className='gm-ap gm-sent';el.innerHTML=ok?'✔ اتبعت للفريق دلوقتي. مستنية التنفيذ، مفيش داعي تدوس تاني. (قرار بس، مش إذن دفع أو نشر.)':'ماوصلش، جرب من تبويب القرارات.'});
 showInfo(null);
 // === المهام (من بيانات حقيقية) ===
 const Q=[];const pushQ=(who,kind,t,det,link,ico,dk)=>{if(who)Q.push({who,kind,t,det,link,ico,dk})};
 byKind('decision').filter(d=>d.status==='open').forEach(d=>pushQ(oGrp,((d.payload||{}).what||'').startsWith('مقترح توظيف')?'مقترح توظيف من ندى':'قرار مستنيك',d.title,d.body,'#approvals','✔',d));
 byKind('task_him').filter(x=>x.status!=='done').forEach(x=>pushQ(nG,'مهمة عليك',x.title,x.body,'#today','📌'));
 lines.filter(l=>mmcls(l.status)==='blk').forEach(l=>{const p=l.payload||{};pushQ(podG[l.key],'أزمة: خط واقف',l.title,(p.blocker?'السبب: '+p.blocker:(l.body||''))+(p.next?' | الخطوة الجاية: '+p.next:''),'#lines','⛔')});
 byKind('task_us').filter(x=>x.status!=='done').forEach(x=>pushQ(nG,'مهمة الفريق',x.title,x.body,'#board','🛠'));
 TEAM.forEach(a=>{const nx=(AG[a.k]||{}).next;if(nx&&nx.length)pushQ(agentGrps[a.k],'الجاي عند '+a.n,nx[0],'','#board','➜')});
 // === مكتب الأزمات: كابل أحمر نابض من كل خط واقف لمكتب بهجت ===
 (function(){const ox=OX(oGrp),oz=OZ(oGrp);lines.filter(l=>mmcls(l.status)==='blk').forEach((l,k)=>{const g=podG[l.key];if(!g)return;const x=g.position.x,z=g.position.z;
  const dx=ox-x,dz=oz-z,len=Math.hypot(dx,dz);const m=new T.MeshStandardMaterial({color:0xd93025,emissive:0xd93025,emissiveIntensity:1.4,transparent:true,opacity:.85});
  const cab=new T.Mesh(new T.BoxGeometry(len,.07,.22),m);cab.position.set((x+ox)/2,.05,(z+oz)/2);cab.rotation.y=-Math.atan2(dz,dx);SC.add(cab);
  const bm=new T.MeshStandardMaterial({color:0xd93025,emissive:0xd93025,emissiveIntensity:2});const bc=new T.Mesh(new T.ConeGeometry(.35,.7,12),bm);bc.position.set(x,4.3,z);bc.rotation.x=Math.PI;g.parent?SC.add(bc):0;bc.position.set(x,4.3,z);
  animated.push(t=>{const p=.5+.5*Math.sin(t*4+k);m.emissiveIntensity=.6+1.6*p;m.opacity=.55+.4*p;bm.emissiveIntensity=.8+2*p;bc.position.y=4.3+Math.sin(t*3+k)*.2;bc.rotation.y=t*2})})})();
 const mkTex=n=>{const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.fillStyle='#f9ab00';g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.arc(48,48,38,0,7);g.fill();g.stroke();g.fillStyle='#fff';g.font='900 56px Cairo,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(n>1?AR(n):'!',48,52);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
 const markers=[];[...new Set(Q.map(x=>x.who))].forEach(w=>{const n=Q.filter(x=>x.who===w).length;const sp=new T.Sprite(new T.SpriteMaterial({map:mkTex(n),transparent:true,depthTest:false,fog:false}));sp.scale.set(.9,.9,1);sp.renderOrder=11;sp.position.set(OX(w),5,OZ(w));SC.add(sp);markers.push(sp)});
 const qPanel=mk('div','gm-q','');
 const doneUs=byKind('task_us').filter(x=>x.status==='done').length,totUs=byKind('task_us').length;
 (function(){const grp={};Q.forEach((x,i)=>{(grp[x.kind.startsWith('الجاي')?'الجاي عند الوكلاء':x.kind]=grp[x.kind.startsWith('الجاي')?'الجاي عند الوكلاء':x.kind]||[]).push(i)});
  let h='<div class="qp">مهام الفريق: خلصت '+AR(doneUs)+' من '+AR(totUs)+'</div>';
  if(!Q.length)h+='<div class="gm-hint">مفيش مهام مفتوحة في البيانات دلوقتي.</div>';
  Object.keys(grp).forEach(k=>{h+='<h4>'+E(k)+' ('+AR(grp[k].length)+')</h4>';grp[k].forEach(i=>{const x=Q[i];h+='<button class="qi" data-q="'+i+'">'+(x.dk&&sentInfo(x.dk.key)?'✔ اتبعت · ':x.ico+' ')+E(x.t.length>70?x.t.slice(0,69)+'…':x.t)+(x.kind.startsWith('الجاي')?'<small>'+E(x.kind)+'</small>':'')+'</button>'})});
  h+='<div class="gm-note">المهمة بتتقفل لما حالتها تتغير في مركز القيادة، مش من اللعبة.</div>';qPanel.innerHTML=h;
  qPanel.onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const x=Q[+b.dataset.q];pinned=x.who;showInfo(x.who,x);const px=OX(x.who),pz=OZ(x.who);walking=new T.Vector3(px,0,pz+(pz>3?-3:3))}})();
 // === الاجتماع اليومي (من التقارير الفعلية، الحركة والحوار تمثيل) ===
 // === النمو: مستويات من إنجازات حقيقية + بوابة الفلوس ===
 const lvl=lvlOf();
 const bG=mk('button','gm-btn gr','🏆 النمو (مستوى '+AR(lvl)+'/'+AR(MS.length)+')'),gPanel=mk('div','gm-q gm-gp','');
 gPanel.innerHTML='<div class="qp">مستوى الشركة '+AR(lvl)+' من '+AR(MS.length)+'</div><div class="gm-note">المستوى كله على الفلوس: كل درجة = مبلغ دخل فعلي مسجل في المركز. قبل أول دخل مسجل المستوى صفر، مهما اتحرك الوكلاء أو اتلعب في اللعبة.</div>'+MS.map((m,i)=>'<div class="qb">'+(m[2]?'✔ ':'🔒 ')+'<b>'+E(m[0])+'</b><br><small>'+E(m[1])+'</small></div>').join('')+'<div class="gm-note">الكوينز: عملة واحدة لكل ١٠٠٠ جنيه دخل فعلي مسجل. الكوينز دلوقتي: '+AR(coinsN)+' · الخزنة: '+money(earnedN)+(earnedN>0?'':' — يعني مفيش كوينز ولا مستوى لسه.')+'</div>';
 bG.onclick=()=>{gPanel.style.display=gPanel.style.display==='block'?'none':'block'};
 const bT=mk('button','gm-btn tk','💬 كلّم وكيل'),tPanel=mk('div','gm-q gm-tp','');bT.style.cssText='top:48px;left:150px;background:#188038';
 bT.onclick=()=>{if(tPanel.style.display==='block'){tPanel.style.display='none';return}[qPanel,mPanel,gPanel].forEach(p=>{if(p)p.style.display='none'});if(window.OPSTALK)window.OPSTALK.mount(tPanel,null);tPanel.style.display='block'};
 (function(){const n=Math.min(60,Math.floor((goal.earned||0)/1000));if(!n)return;const gm=new T.MeshStandardMaterial({color:0xf9ab00,emissive:0xf9ab00,emissiveIntensity:.6,metalness:.8,roughness:.3});const coins=[];
  for(let i=0;i<n;i++){const c=new T.Mesh(new T.CylinderGeometry(.35,.35,.08,16),gm);c.rotation.x=Math.PI/2;tw.add(c);coins.push([c,i])}
  animated.push(t=>{coins.forEach(([c,i])=>{const p=((t*.35+i/n)%1);c.position.set(Math.cos(i*2.4)*1.6*(1-p),tH*1.5*(1-p)+.4,Math.sin(i*2.4)*1.6*(1-p));c.rotation.z=t*3+i})})})();
 const bM=mk('button','gm-btn m','🗓 الاجتماع'),mPanel=mk('div','gm-q gm-m','');let meetT=[];
 function meeting(){meetT.forEach(clearTimeout);meetT=[];const ox=OX(oGrp),oz=OZ(oGrp),N=npcs.length,R=5.2;
  npcs.forEach((n,i)=>{const an=Math.PI*(.18+.64*(i/Math.max(1,N-1)));const pt={x:ox+R*Math.cos(an),z:oz-R*Math.sin(an)*.8};
   goTo(n,pt,()=>{n.state='meet';n.t=70;n.ry=Math.atan2(ox-n.rb.position.x,oz-n.rb.position.z)})});
  const dec=byKind('decision').filter(d=>d.status==='open').length,blk=lines.filter(l=>mmcls(l.status)==='blk').length,th=byKind('task_him').filter(x=>x.status!=='done').length;
  const d0=new Date().toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'});
  let h='<div class="qp">محضر اجتماع '+E(d0)+'</div><div class="gm-note">من تقارير الوكلاء الفعلية. الحركة والكلام في اللعبة تمثيل. اللي بيتقرر بيتقرر عندك في غرفة الموافقات.</div>';
  h+='<h4>الأرقام</h4><div class="qb">قرارات مستنياك: '+AR(dec)+' · خطوط واقفة: '+AR(blk)+' · مهام عليك: '+AR(th)+'</div><h4>تقارير الفريق</h4>';
  npcs.forEach(n=>{const A=n.A||{};h+='<div class="qb"><b>'+E(n.a.n)+'</b> <small>'+E(A.at?('(تقرير '+A.at+')'):'(مفيش تقرير)')+'</small><br>'+E(A.now?snip(A.now):'مفيش تقرير لسه')+(A.next&&A.next[0]?'<br><small>الجاي: '+E(snip(A.next[0]))+'</small>':'')+'</div>'});
  mPanel.innerHTML=h;mPanel.style.display='block';qPanel.style.display='none';
  const ready=()=>{npcs.forEach((n,i)=>{meetT.push(setTimeout(()=>{if(n.state!=='meet')return;n.say=5;n.talk=5;setBubble(n.bub,snip(n.A.now||'مفيش تقرير لسه.'),n.col)},i*5200))})};
  meetT.push(setTimeout(ready,9000))}
 bM.onclick=()=>{if(mPanel.style.display==='block'){mPanel.style.display='none';meetT.forEach(clearTimeout);npcs.forEach(n=>{if(n.state==='meet'){n.state='idle';n.t=1}})}else meeting()};
 try{const dk=new Date().toISOString().slice(0,10),ch=new Date(Date.now()+2*36e5);if(ch.getUTCHours()>=9&&localStorage.getItem('gm-auto')!==dk){localStorage.setItem('gm-auto',dk);setTimeout(()=>{if(root.isConnected)meeting()},6000)}}catch(e){}
 bQ.textContent='📜 المهام ('+AR(Q.length)+')';bQ.onclick=()=>{qPanel.style.display=qPanel.style.display==='block'?'none':'block'};
 // === حركة الشخصيات ===
 function pickAct(n){const W=Object.assign({},n.P.w);if(!n.has){W.work*=.3;W.wander+=2}let tot=0;for(const k in W)tot+=W[k];let r=Math.random()*tot,ch='work';for(const k in W){if((r-=W[k])<=0){ch=k;break}}return ch}
 function goTo(n,pt,then){n.path=route({x:n.rb.position.x,z:n.rb.position.z},pt);n.then=then;n.dest=pt;n.state='walk';n.stuckT=0;n.lastD=1e9}
 function snip(t){t=String(t||'');return t.length>110?t.slice(0,109)+'…':t}
 function startAct(n){if(!n.has){n.path=[];n.state='idle';n.t=1e9;n.ry=-Math.PI/2;return}const ch=pickAct(n);
  if(ch==='work'){goTo(n,n.st,()=>{n.state='work';n.t=14+Math.random()*12;n.ry=-Math.PI/2;if(n.has){n.say=6;setBubble(n.bub,snip(n.A.now),n.col)}})}
  else if(ch==='coffee'){goTo(n,SPOT.coffee,()=>{n.state='coffee';n.t=6;n.ry=SPOT.ry})}
  else if(ch==='board'){goTo(n,SPOT.board,()=>{n.state='board';n.t=8;n.ry=SPOT.ry})}
  else if(ch==='chat'){const o=npcs.filter(q=>q!==n&&q.state!=='chat'&&q.state!=='walk')[0]?npcs.filter(q=>q!==n&&q.state!=='chat'&&q.state!=='walk')[Math.floor(Math.random()*npcs.filter(q=>q!==n&&q.state!=='chat'&&q.state!=='walk').length)]:null;
   if(!o){n.state='work';n.t=4;return}
   const pt=o.st.z>-10.2?{x:o.st.x-.2,z:-7.1}:{x:o.st.x,z:-11.9};
   goTo(n,pt,()=>{n.state='chat';n.t=8;n.ry=Math.atan2(o.rb.position.x-n.rb.position.x,o.rb.position.z-n.rb.position.z);
    n.say=7;setBubble(n.bub,snip((n.A.next&&n.A.next[0])||n.A.now||'مفيش جديد عندي لسه.'),n.col);
    o.talk=8;o.partner=n;o.t=Math.max(o.t,9);o.say=7;setBubble(o.bub,snip(o.A.now||'مستني تقرير.'),o.col)})}
  else{goTo(n,{x:-12+Math.random()*24,z:-6.3+Math.random()*1.4},()=>{n.state='idle';n.t=3+Math.random()*3;n.ry=0})}}
 const shortAng=(a,b)=>((b-a+Math.PI*3)%(Math.PI*2))-Math.PI;
 function npcUpdate(dt,t){npcs.forEach(n=>{const rb=n.rb,U=rb.userData;
  const dpx=me.position.x-rb.position.x,dpz=me.position.z-rb.position.z,dp=Math.hypot(dpx,dpz);
  const near=dp<3.4&&n.state!=='walk';
  if(n.state==='walk'){const w=n.path[0];
   if(!w){const d=Math.hypot(n.dest.x-rb.position.x,n.dest.z-rb.position.z);if(d>.7){rb.position.x=n.dest.x;rb.position.z=n.dest.z}n.then&&n.then()}
   else{const dx=w.x-rb.position.x,dz=w.z-rb.position.z,l=Math.hypot(dx,dz);
    if(l<.18){n.path.shift();n.lastD=1e9;n.stuckT=0}
    else{const sp=n.spd*dt;rb.position.x+=dx/l*Math.min(sp,l);rb.position.z+=dz/l*Math.min(sp,l);n.ry=Math.atan2(dx,dz);n.ph+=dt*9*n.spd/2.2;
     obst.forEach(o=>{const ex=rb.position.x-o.x,ez=rb.position.z-o.z,px=o.hw+.2-Math.abs(ex),pz=o.hd+.2-Math.abs(ez);if(px>0&&pz>0){if(px<pz)rb.position.x+=Math.sign(ex||1)*px;else rb.position.z+=Math.sign(ez||1)*pz}});
     if(l<n.lastD-.04){n.lastD=l;n.stuckT=0}else{n.stuckT+=dt;if(n.stuckT>1.3){n.path.shift();n.stuckT=0;n.lastD=1e9}}}}}
  else{n.t-=dt;if(n.t<=0)startAct(n)}
  // اتجاه
  let want=n.ry;if(near){want=Math.atan2(dpx,dpz)}
  if(n.state==='chat'&&n.partner===undefined){}
  rb.rotation.y+=shortAng(rb.rotation.y,want)*Math.min(1,dt*8);
  // حركة الجسم
  const sw=Math.sin(n.ph);let aL=0,aR=0,lL=0,lR=0,aRz=0;
  if(n.state==='walk'){lL=sw*.7;lR=-sw*.7;aL=-sw*.6;aR=sw*.6}
  else if(n.state==='work'&&!near){aL=-1.05+Math.sin(t*13+n.idx)*.12;aR=-1.05+Math.cos(t*11+n.idx)*.12;U.head.rotation.x=Math.sin(t*2+n.idx)*.05}
  else if(n.state==='coffee'){aR=-1.7+Math.sin(t*2)*.1}
  else if(n.state==='board'){aR=-2.6+Math.sin(t*1.5)*.15}
  else if(n.state==='chat'||n.talk>0){aR=-.7+Math.sin(t*5+n.idx)*.4;aL=-.3+Math.sin(t*4)*.2}
  else{aL=Math.sin(t*1.2+n.idx)*.05;aR=-aL}
  if(near){aRz=-2.5+Math.sin(t*9)*.35;aR=0}
  U.legL.rotation.x=lL;U.legR.rotation.x=lR;U.armL.rotation.x=aL;U.armR.rotation.x=aR;U.armR.rotation.z=aRz;
  rb.position.y=n.state==='walk'?Math.abs(Math.sin(n.ph))*.05:Math.sin(t*2+n.idx)*.015;
  // وش
  const fk=near?'happy':(n.state==='chat'||n.state==='meet'&&n.talk>0||n.talk>0)?'talk':n.state==='coffee'?'happy':(n.state==='work'||n.state==='board')?(n.has?'focus':'sleepy'):n.state==='walk'?'neutral':(n.has?'neutral':'sleepy');
  if(n.fk!==fk){n.fk=fk;U.faceMat.map=faceTex(fk,U.faceCol);U.faceMat.needsUpdate=true}
  // فقاعة
  n.talk=Math.max(0,(n.talk||0)-dt);n.hcd=Math.max(0,(n.hcd||0)-dt);
  if(near&&n.hcd<=0&&n.say<=0){n.say=3.2;n.hcd=14;setBubble(n.bub,n.P.line,n.col)}
  if(n.say>0){n.say-=dt;if(n.say<=0)n.bub.visible=false}
 })}
 // تحديث الداتا
 let sig0=null;const sig=()=>JSON.stringify([byKind('line').map(l=>[l.key,l.status,l.title]),meta('goal'),(state.meta.team||{}).updated_at||((meta('team')||{}).updated),byKind('decision').map(d=>d.status)]);
 sig0=sig();
 const rt=setInterval(async()=>{try{await ctx.load();if(sig()!==sig0&&root.isConnected)window.OPSGAME.mount()}catch(e){}},45000);
 let comp=null,useFx=false;
 try{if(FX&&localStorage.getItem('gm-fx')!=='0'){comp=new FX.EffectComposer(R);comp.addPass(new FX.RenderPass(SC,CAM));comp.addPass(new FX.UnrealBloomPass(new T.Vector2(512,512),.3,.4,1.0));comp.addPass(new FX.OutputPass());useFx=true}}catch(e){comp=null;useFx=false}
 if(!FX)bFx.style.display='none';
 bFx.onclick=()=>{if(!comp){try{comp=new FX.EffectComposer(R);comp.addPass(new FX.RenderPass(SC,CAM));comp.addPass(new FX.UnrealBloomPass(new T.Vector2(512,512),.3,.4,1.0));comp.addPass(new FX.OutputPass())}catch(e){return}}useFx=!useFx;try{localStorage.setItem('gm-fx',useFx?'1':'0')}catch(e){}bFx.textContent=useFx?'✨ جودة عالية: شغالة':'✨ جودة عالية: واقفة';size()};
 bFx.textContent=useFx?'✨ جودة عالية: شغالة':'✨ جودة عالية: واقفة';
 function size(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setSize(w,h,false);if(comp){comp.setPixelRatio(R.getPixelRatio());comp.setSize(w,h)}CAM.aspect=w/h;CAM.updateProjectionMatrix()}
 const ro=new ResizeObserver(size);ro.observe(cv);size();
 // خريطة صغيرة
 const mg=mini.getContext('2d');
 function drawMini(){mg.clearRect(0,0,336,264);mg.fillStyle='rgba(255,255,255,.12)';mg.fillRect(0,0,336,264);
  const X=x=>(x+30)/60*336,Z=z=>(z+16)/44*264;
  objs.forEach(o=>{const i=o.userData;mg.fillStyle=o===shown?'#fff':'#8ab4f8';mg.beginPath();mg.arc(X(OX(o)),Z(OZ(o)),5,0,7);mg.fill()});
  npcs.forEach(n=>{mg.fillStyle=n.col;mg.beginPath();mg.arc(X(n.rb.position.x),Z(n.rb.position.z),4,0,7);mg.fill()});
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
  animated.forEach(f=>f(t));npcUpdate(dt,t);markers.forEach((m,i)=>{m.position.y=5+Math.sin(t*3+i)*.18});ring.rotation.z=t*.3;ring2.rotation.z=-t*.4;globe.rotation.y=t*.5;globe.rotation.x=t*.2;
  let best=null,bd2=1e9;objs.forEach(o=>{const d=Math.hypot(OX(o)-me.position.x,OZ(o)-me.position.z);if(d<o.userData.r&&d<bd2){bd2=d;best=o}});
  if(best&&best!==shown)showInfo(best);else if(!best&&shown&&shown!==pinned)showInfo(null);
  if(shown&&shown===pinned&&best!==pinned&&Math.hypot(OX(pinned)-me.position.x,OZ(pinned)-me.position.z)>pinned.userData.r+2.5){pinned=null}
  const cosP=Math.cos(.82),sinP=Math.sin(.82);
  const want=new T.Vector3(me.position.x+Math.sin(yaw)*dist*cosP,dist*sinP,me.position.z+Math.cos(yaw)*dist*cosP);if(!cp.lengthSq())cp.copy(want);cp.lerp(want,1-Math.pow(.002,dt));
  CAM.position.copy(cp);CAM.lookAt(me.position.x,1,me.position.z);
  if(useFx&&comp)comp.render();else R.render(SC,CAM);if((mt+=dt)>.08){mt=0;drawMini()}}
 function stop(){run=false;cancelAnimationFrame(af);clearInterval(rt);removeEventListener('keydown',kd);removeEventListener('keyup',ku);document.removeEventListener('fullscreenchange',fsc);ro.disconnect();
  if(root.classList.contains('gm-full')){root.classList.remove('gm-full');document.body.classList.remove('gm-lock');if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
  [hud,bFull,bHelp,bQ,bFx,qPanel,keysTip,mini].forEach(e=>e.remove());try{R.dispose()}catch(e){}if(G&&G.stop===stop)G=null}
 af=requestAnimationFrame(frame);
 return {stop,sim:(sec)=>{for(let i=0;i<sec*20;i++)npcUpdate(.05,i*.05)},npcs:()=>npcs.map(n=>[n.k,n.state,+n.rb.position.x.toFixed(1),+n.rb.position.z.toFixed(1)]),fsReal:false,keep:()=>({x:me.position.x,z:me.position.z,yaw,dist}),state:()=>({fx:useFx,q:Q.length,fr,x:me.position.x,z:me.position.z,yaw,objs:objs.length,lines:LN,sp,ag:Object.keys(agentGrps),full:root.classList.contains('gm-full')}),fullscreen:toggleFull};
}
})();
