/* لعبة الشركة: عرض ثلاثي الأبعاد لشركة بهجت داخل مركز القيادة. بيانات حقيقية بس من الموقع. */
(function(){
const THREE_URL='https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js';
let G=null;
window.OPSGAME={state:()=>G&&G.state(),
 async mount(){
  const ctx=window.OPSCTX,root=document.getElementById('gm');
  if(!root||!ctx)return;
  if(G){G.stop()}
  const fail=m=>{root.querySelector('.gm-load').innerHTML='<b>'+m+'</b>'};
  let T;
  try{T=await import(THREE_URL)}catch(e){fail('مقدرتش أحمّل مكتبة الـ3D. اتأكد من النت وجرب تاني.');return}
  const cv=root.querySelector('canvas');
  let R;
  try{R=new T.WebGLRenderer({canvas:cv,antialias:true})}catch(e){fail('المتصفح ده مش بيدعم WebGL، فمقدرتش أفتح اللعبة.');return}
  if(!root.isConnected)return;
  G=build(T,R,cv,root,ctx);
  root.querySelector('.gm-load').remove();
 }
};
function build(T,R,cv,root,ctx){
 const {state,TEAM,MGR,byKind,meta,ST,E,AR,money,mmcls}=ctx;
 const SC=new T.Scene();SC.background=new T.Color(0xe8f0fe);SC.fog=new T.Fog(0xe8f0fe,38,80);
 const CAM=new T.PerspectiveCamera(55,1,0.1,200);
 R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 SC.add(new T.HemisphereLight(0xffffff,0xb8c4d8,0.85));
 const sun=new T.DirectionalLight(0xffffff,1.1);sun.position.set(14,26,10);sun.castShadow=true;
 sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:70});SC.add(sun);
 const mat=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.7,metalness:.05},o||{}));
 const box=(w,h,d,c,x,y,z,p)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;(p||SC).add(m);return m};
 const COL={live:0x34a853,pend:0xf9ab00,blk:0xd93025,none:0x9aa0a6};
 const hexs=c=>'#'+new T.Color(c).getHexString();
 // أرضية
 const fl=new T.Mesh(new T.PlaneGeometry(64,50),mat(0xffffff,{roughness:.95}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;SC.add(fl);
 const grid=new T.GridHelper(64,64,0xe3e6ea,0xeef0f3);grid.position.y=.01;SC.add(grid);
 // سور وحيطان
 const WALL=0xffffff;box(64,3,.4,WALL,0,1.5,-17);box(.4,3,34,WALL,-27,1.5,0);box(.4,3,34,WALL,27,1.5,0);
 const strip=box(64,.25,.45,0x1a73e8,0,2.9,-17);
 // ملصق نصي
 function label(txt,sub,col,sc){
  const c=document.createElement('canvas');c.width=512;c.height=sub?160:100;const g=c.getContext('2d');
  g.fillStyle='rgba(255,255,255,.94)';const r=22;g.beginPath();g.roundRect(4,4,504,c.height-8,r);g.fill();
  g.lineWidth=5;g.strokeStyle=col||'#1a73e8';g.stroke();
  g.fillStyle='#202124';g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
  g.font='700 44px Cairo,Tahoma,sans-serif';g.fillText(txt,256,sub?58:52,480);
  if(sub){g.fillStyle='#5f6368';g.font='600 30px Cairo,Tahoma,sans-serif';g.fillText(sub,256,115,480)}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
  const s=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthTest:false}));
  const w=(sc||3.2);s.scale.set(w,w*c.height/512,1);s.renderOrder=10;return s}
 const objs=[];const OX=o=>o.userData.px!==undefined?o.userData.px:o.position.x,OZ=o=>o.userData.pz!==undefined?o.userData.pz:o.position.z;// {pos, info(), grp, r}
 function reg(grp,info,r,px,pz){if(px!==undefined){grp.userData.px=px;grp.userData.pz=pz}grp.traverse(o=>{o.userData.obj=grp});grp.userData.info=info;grp.userData.r=r||2.4;objs.push(grp);SC.add(grp)}
 const animated=[];
 // مكتب
 function desk(x,z,rot,col,screenCol){
  const g=new T.Group();g.position.set(x,0,z);g.rotation.y=rot||0;
  box(2.6,.12,1.3,0xffffff,0,.85,0,g);box(.1,.85,1.1,0xbdc1c6,-1.15,.42,0,g);box(.1,.85,1.1,0xbdc1c6,1.15,.42,0,g);
  box(.9,.55,.06,0x202124,0,1.38,-.35,g);
  const sc=new T.Mesh(new T.PlaneGeometry(.8,.45),new T.MeshBasicMaterial({color:screenCol}));sc.position.set(0,1.38,-.31);g.add(sc);
  box(.12,.3,.12,0x5f6368,0,1.0,-.35,g);
  return {g,screen:sc}}
 // شخصية
 function person(col,x,z){
  const g=new T.Group();g.position.set(x,0,z);
  const body=new T.Mesh(new T.CapsuleGeometry(.32,.7,6,12),mat(col));body.position.y=.75;body.castShadow=true;g.add(body);
  const head=new T.Mesh(new T.SphereGeometry(.27,18,14),mat(0xf1c9a5));head.position.y=1.6;head.castShadow=true;g.add(head);
  const hair=new T.Mesh(new T.SphereGeometry(.28,18,10,0,Math.PI*2,0,Math.PI/2),mat(0x2b2b2b));hair.position.y=1.63;g.add(hair);
  return g}
 function robot(col,x,z){
  const g=new T.Group();g.position.set(x,0,z);
  box(.7,.8,.5,col,0,.75,0,g);box(.55,.45,.45,0xffffff,0,1.4,0,g);
  const e1=box(.1,.1,.05,0x202124,-.12,1.43,.24,g),e2=box(.1,.1,.05,0x202124,.12,1.43,.24,g);
  box(.04,.25,.04,0x5f6368,0,1.8,0,g);const ball=new T.Mesh(new T.SphereGeometry(.07,10,8),new T.MeshBasicMaterial({color:col}));ball.position.y=1.97;g.add(ball);
  return g}
 const TM=(state.meta.team||{}).value||null,AG=(TM&&TM.agents)||{};
 const stale=!TM||!TM.updated||(Date.now()-new Date(TM.updated).getTime())>864e5;const updTxt=TM&&TM.updated?new Date(TM.updated).toLocaleString('ar-EG',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}):'مفيش';
 // === مكتب بهجت (المالك) في النص ===
 const goal=meta('goal')||{target:1000000,earned:0};
 const pct=Math.max(0,Math.min(100,(goal.earned/goal.target)*100));
 const hub=new T.Mesh(new T.CylinderGeometry(4.2,4.2,.12,48),mat(0xd2e3fc));hub.position.y=.07;hub.receiveShadow=true;SC.add(hub);
 const oD=desk(0,1.2,Math.PI,0x1a73e8,0x8ab4f8);
 const owner=person(0x1a73e8,0,2.4);owner.rotation.y=Math.PI;
 const oGrp=new T.Group();oGrp.add(oD.g);oGrp.add(owner);
 const oLab=label('بهجت','المالك والمدير','#1a73e8',3);oLab.position.set(0,2.9,1.8);oGrp.add(oLab);
 reg(oGrp,()=>({t:'بهجت: صاحب الشركة والمدير',s:'إنت اللي بتدير الشركة من هنا.',rows:[['الفلوس اللي دخلت فعلا',money(goal.earned)],['الهدف',money(goal.target)],['النسبة',AR(Math.round(pct*10)/10)+'٪']].concat(goal.deadline?[['الميعاد',E(goal.deadline)]]:[]),note:goal.note||''}),3,0,1.2);
 // === ندى ===
 const nD=desk(-5.5,-1,Math.PI/2,0x1967d2,0x8ab4f8);const nP=person(0x1967d2,-4.2,-1);nP.rotation.y=-Math.PI/2;
 const nG=new T.Group();nG.add(nD.g);nG.add(nP);
 const nl=label('ندى','منسّقة الفريق · ذكاء اصطناعي','#1967d2',3.4);nl.position.set(-5.5,2.9,-1);nG.add(nl);
 reg(nG,()=>({t:'ندى: مديرة الفريق (وكيل ذكاء اصطناعي)',s:MGR.d,rows:[['الدور',E(MGR.r)]],note:'ندى وكيل ذكاء اصطناعي مش إنسان، بتوزع المهام وبتتابع تقارير الوكلاء.'}),2.8,-5.5,-1);
 // === الوكلاء التسعة ===
 const nowTxt=k=>(AG[k]&&AG[k].now)||'';
 const agentGrps={};
 TEAM.forEach((a,i)=>{
  const cols=5,row=i<5?0:1,idx=row?i-5:i,n=row?TEAM.length-5:5;
  const x=(idx-(n-1)/2)*5.2,z=-9-row*4.6;
  const has=!!(AG[a.k]&&AG[a.k].now);
  const c=new T.Color(a.c||'#1a73e8');
  const d=desk(x,z,0,c,has?(stale?COL.pend:COL.live):COL.none);
  const rb=robot(c.getHex(),x,z-1.3);
  const g=new T.Group();g.add(d.g);g.add(rb);
  const lb=label(a.n,a.r,hexs(c),3.4);lb.position.set(x,2.9,z);g.add(lb);
  animated.push(t=>{rb.position.y=Math.sin(t*2+i)*.05});
  agentGrps[a.k]=g;
  reg(g,()=>{const A=AG[a.k]||{};const rows=[['الدور',E(a.r)],['شغال على',E(a.d)]];
   if(A.at)rows.push(['وقت آخر تقرير',E(A.at)]);rows.push(['آخر تحديث للتقارير',E(updTxt)+(stale?' (قديم)':'')]);
   const nx=(A.next||[]).slice(0,4);
   return {t:a.n+' (وكيل ذكاء اصطناعي)',s:A.now?E(A.now):'مفيش تقرير حديث من '+a.n+' لسه.',rows,list:nx.length?['الجاي: ',nx]:null,note:'وكيل ذكاء اصطناعي، مش إنسان. الحالة من تقاريره الفعلية بس.'}},2.6,x,z);
 });
 // === خطوط الشغل: كبسولات ===
 const lines=byKind('line');
 const LN=lines.length;
 lines.forEach((l,i)=>{
  const PER=9,row=Math.floor(i/PER),inRow=Math.min(PER,LN-row*PER),x=((i%PER)-(inRow-1)/2)*5.2,z=9+row*4.6;
  const cl=mmcls(l.status),col=COL[cl]||COL.none;
  const g=new T.Group();g.position.set(x,0,z);
  const base=box(3,.25,3,0xffffff,0,.12,0,g);
  const pod=new T.Mesh(new T.CylinderGeometry(.7,.85,1.3,6),mat(col,{emissive:col,emissiveIntensity:.25}));pod.position.y=.9;pod.castShadow=true;g.add(pod);
  const top=new T.Mesh(new T.ConeGeometry(.85,.55,6),mat(0xffffff));top.position.y=1.9;g.add(top);
  const lb=label(l.title.length>22?l.title.slice(0,21)+'…':l.title,ST[l.status]||l.status||'','#'+new T.Color(col).getHexString(),3.6);lb.position.y=3.1;g.add(lb);
  animated.push(t=>{pod.rotation.y=t*.4});
  const p=l.payload||{};
  reg(g,()=>{const rows=[['الحالة',E(ST[l.status]||l.status||'-')]];if(p.next)rows.push(['الخطوة الجاية',E(p.next)]);if(p.blocker)rows.push(['اللي مأخره',E(p.blocker)]);
   return {t:'خط شغل: '+l.title,s:l.body?E(l.body):'',rows}},2.8);
 });
 // === برج الهدف ===
 const tw=new T.Group();tw.position.set(-17,0,2);
 const tH=8;box(2.4,tH,2.4,0xe8eaed,0,tH/2,0,tw).material.transparent=true;tw.children[0].material.opacity=.45;
 const fh=Math.max(.08,tH*pct/100);const fill=box(2.2,fh,2.2,0x34a853,0,fh/2,0,tw);fill.material.emissive=new T.Color(0x34a853);fill.material.emissiveIntensity=.25;
 const tl=label(money(goal.earned),'من '+money(goal.target)+' · '+AR(Math.round(pct*10)/10)+'٪','#188038',4);tl.position.set(0,tH+1.4,0);tw.add(tl);
 const tl2=label('تحدي المليون','دخل فعلي مش متوقع','#188038',3.4);tl2.position.set(0,.2+(-0),3);tw.add(tl2);tl2.position.set(0,1.2,2.2);
 reg(tw,()=>({t:'برج الهدف',s:'الارتفاع الأخضر = اللي دخل فعلا من الهدف.',rows:[['دخل فعلا',money(goal.earned)],['الهدف',money(goal.target)],['النسبة',AR(Math.round(pct*10)/10)+'٪']].concat(goal.deadline?[['الميعاد',E(goal.deadline)]]:[]),note:goal.note||''}),3.5);
 // === لوحة الأوردرات والمهام ===
 const orders=byKind('order'),tasksUs=byKind('task_us').length,tasksHim=byKind('task_him').length,appr=byKind('decision').filter(d=>d.status==='open').length;
 const bd=new T.Group();bd.position.set(17,0,2);
 box(.3,3.6,.3,0x5f6368,-1.8,1.8,0,bd);box(.3,3.6,.3,0x5f6368,1.8,1.8,0,bd);box(4.2,2.4,.2,0xffffff,0,2.6,0,bd);
 const bl=label('لوحة الشغل','','#e37400',4);bl.position.set(0,4.3,0);bd.add(bl);
 reg(bd,()=>({t:'لوحة الشغل',s:'أرقام فعلية من مركز القيادة.',rows:[['قرارات مستنية موافقتك',AR(appr)],['مهام علينا',AR(tasksUs)],['مهام عليك',AR(tasksHim)],['أوردرات',AR(orders.length)]]}),3);
 // === اللاعب ===
 const me=person(0x1a73e8,0,5);SC.add(me);
 const sp=decodeURIComponent((location.hash.split('/')[1])||'');if(agentGrps[sp]){me.position.set(OX(agentGrps[sp]),0,OZ(agentGrps[sp])+2)}
 const tgt=new T.Vector3(0,0,6);let walking=null;
 const keys={};const kd=e=>{if(['INPUT','TEXTAREA'].includes((e.target||{}).tagName))return;keys[e.key.toLowerCase()]=true;if(e.key.startsWith('Arrow'))e.preventDefault()};const ku=e=>{keys[e.key.toLowerCase()]=false};
 addEventListener('keydown',kd);addEventListener('keyup',ku);
 // joystick
 const joy={x:0,y:0};const jz=root.querySelector('.gm-joy'),jk=root.querySelector('.gm-joy i');
 let jid=null;const jset=(e)=>{const r=jz.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=(e.clientX-cx)/(r.width/2),dy=(e.clientY-cy)/(r.height/2);const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}joy.x=dx;joy.y=dy;jk.style.transform=`translate(${dx*30}px,${dy*30}px)`};
 jz.addEventListener('pointerdown',e=>{jid=e.pointerId;jz.setPointerCapture(jid);jset(e);walking=null});
 jz.addEventListener('pointermove',e=>{if(e.pointerId===jid)jset(e)});
 const jend=e=>{if(e.pointerId===jid){jid=null;joy.x=joy.y=0;jk.style.transform=''}};jz.addEventListener('pointerup',jend);jz.addEventListener('pointercancel',jend);
 // نقر
 const ray=new T.Raycaster(),mp=new T.Vector2();let pinned=null;
 cv.addEventListener('pointerdown',e=>{
  const r=cv.getBoundingClientRect();mp.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(mp,CAM);
  const hit=ray.intersectObjects(objs,true).find(h=>h.object.userData.obj);
  if(hit){pinned=hit.object.userData.obj;showInfo(pinned);const px=OX(pinned),pz=OZ(pinned);walking=new T.Vector3(px,0,pz+(pz>3?-2.6:2.2));return}
  const fh=ray.intersectObject(fl)[0];if(fh){walking=new T.Vector3(Math.max(-24,Math.min(24,fh.point.x)),0,Math.max(-15,Math.min(21,fh.point.z)));pinned=null}});
 // لوحة معلومات
 const panel=root.querySelector('.gm-panel');let shown=null;
 function showInfo(g){
  if(!g){panel.innerHTML='<div class="gm-hint"><b>اتحرك</b> بالأسهم أو WASD أو العصا، أو دوس على أي مكان. قرّب من أي مكتب أو خط شغل أو دوس عليه تشوف تفاصيله.</div>';shown=null;return}
  const i=g.userData.info();
  let h=`<h3>${E(i.t)}</h3>`;if(i.s)h+=`<p>${i.s}</p>`;
  if(i.rows&&i.rows.length)h+='<dl>'+i.rows.map(r=>`<dt>${E(r[0])}</dt><dd>${r[1]}</dd>`).join('')+'</dl>';
  if(i.list)h+=`<p><b>${i.list[0]}</b></p><ul>${i.list[1].map(x=>'<li>'+E(x)+'</li>').join('')}</ul>`;
  if(i.note)h+=`<p class="gm-note">${E(i.note)}</p>`;
  panel.innerHTML=h;shown=g}
 showInfo(null);
 // حلقة
 function size(){const w=cv.clientWidth,h=cv.clientHeight;R.setSize(w,h,false);CAM.aspect=w/h;CAM.updateProjectionMatrix()}
 const ro=new ResizeObserver(size);ro.observe(cv);size();
 let run=true,last=performance.now(),af=0;const cp=new T.Vector3(me.position.x,14,me.position.z+15);
 function frame(now){
  if(!run)return;
  if(!root.isConnected||(location.hash||'').slice(1).split('/')[0]!=='game'){stop();return}
  af=requestAnimationFrame(frame);
  const dt=Math.min(.05,(now-last)/1000);last=now;const t=now/1000;
  let dx=(keys['arrowright']||keys['d']?1:0)-(keys['arrowleft']||keys['a']?1:0)+joy.x;
  let dz=(keys['arrowdown']||keys['s']?1:0)-(keys['arrowup']||keys['w']?1:0)+joy.y;
  if(Math.abs(dx)+Math.abs(dz)>.05){walking=null;const l=Math.hypot(dx,dz)||1;dx/=Math.max(1,l);dz/=Math.max(1,l);
   me.position.x=Math.max(-25,Math.min(25,me.position.x+dx*6*dt));me.position.z=Math.max(-15.5,Math.min(21.5,me.position.z+dz*6*dt));me.rotation.y=Math.atan2(dx,dz)}
  else if(walking){const v=walking.clone().sub(me.position);v.y=0;const l=v.length();if(l<.15)walking=null;else{v.normalize();me.position.addScaledVector(v,Math.min(l,6*dt));me.rotation.y=Math.atan2(v.x,v.z)}}
  me.position.y=(Math.abs(dx)+Math.abs(dz)>.05||walking)?Math.abs(Math.sin(t*10))*.08:0;
  animated.forEach(f=>f(t));
  // أقرب كائن
  let best=null,bd2=1e9;objs.forEach(o=>{const d=Math.hypot(OX(o)-me.position.x,OZ(o)-me.position.z);if(d<o.userData.r&&d<bd2){bd2=d;best=o}});
  if(best&&best!==shown)showInfo(best);else if(!best&&shown&&shown!==pinned)showInfo(null);
  const tp=new T.Vector3(me.position.x,0,me.position.z);
  const want=new T.Vector3(tp.x,14,tp.z+15);cp.lerp(want,1-Math.pow(.001,dt));CAM.position.copy(cp);CAM.lookAt(tp.x,.5,tp.z-3);
  R.render(SC,CAM)}
 function stop(){run=false;cancelAnimationFrame(af);removeEventListener('keydown',kd);removeEventListener('keyup',ku);ro.disconnect();try{R.dispose()}catch(e){}if(G&&G.stop===stop)G=null}
 af=requestAnimationFrame(frame);
 return {stop,state:()=>({x:me.position.x,z:me.position.z,objs:objs.length,lines:LN,sp:sp,ag:Object.keys(agentGrps)})};
}
})();
