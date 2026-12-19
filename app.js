(function(){
const SB_URL='https://vdfjwqpupnvplnszenfn.supabase.co';
const SB_KEY='sb_publishable_XJAjrirx-qzebMEdhkV51w_eX3LBlwG';
const OWNER='bahgat.aipowered@gmail.com';
const sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,storageKey:'ops-hq-auth'}});
const $=s=>document.querySelector(s);
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const AR=n=>Number(n).toLocaleString('ar-EG');
function NCP(n,one,two,few,many){n=Number(n)||0;if(n===1)return AR(1)+' '+one;if(n===2)return two;return AR(n)+' '+(n>=3&&n<=10?few:many)}
const state={items:[],cmds:[],meta:{},ok:true,last:null,session:null};
const TB=s=>String(s==null?'':s).split(/([A-Za-z0-9][A-Za-z0-9.:_\/@+\-]*(?: [A-Za-z0-9][A-Za-z0-9.:_\/@+\-]*)*)/).map((p,i)=>i%2?'<bdi dir="ltr">'+E(p)+'</bdi>':E(p)).join('');
const AGR=k=>{const T=((typeof state!=='undefined'&&state.meta&&state.meta.team)||{}).value||{};const d=((T.agents)||{})[k]||{};const tx=v=>typeof v==='string'?v:(v&&v.t)||'';let ts=d.ts||null,age=null;if(ts){const m=new Date(ts).getTime();if(!isNaN(m))age=(Date.now()-m)/36e5}
 const td=(d.today||[]).map(tx).filter(Boolean),nx=(d.next||[]).map(tx).filter(Boolean);
 const doing=d.doing||(td[0])||(d.now?String(d.now).slice(0,110):'');const wait=d.wait||(nx[0])||'';
 const stale=age==null||age>6;
 return {d,at:d.at||'',doing,wait,stale,age,hasTs:age!=null}};
const AGB=k=>{const r=AGR(k);const w=!r.at?'<span class="badge b-wait">مفيش تقرير</span>':r.stale?'<span class="badge b-wait">⚠ تقرير قديم</span>':'';return w};
const AGS=(k,nm)=>{const r=AGR(k);if(!r.at)return nm+': مفيش تقرير مسجل عندي لحد دلوقتي.';const ago=r.hasTs?(r.age<1?'من أقل من ساعة':'من حوالي '+Math.round(r.age)+' ساعة'):'';return nm+' (وكيل AI، الرد ده من آخر تقرير مش لحظي): آخر تقرير الساعة '+r.at+(ago?' ('+ago+')':'')+'. شغال على: '+(r.doing||'مفيش مهمة متسجلة')+'. مستني: '+(r.wait||'مفيش حاجة متسجلة')+'.'+(r.stale?' مفيش جديد من ساعتها، التقرير قديم.':'')};
const TEAM=[{"k": "karim", "n": "كريم", "r": "مدير العمليات", "d": "مركز القيادة، اللابتوب، PayPal", "c": "#188038"}, {"k": "salma", "n": "سلمى", "r": "الأفلييت والدروبشيبنج", "d": "CJ، JForce، Linqin، Payoneer", "c": "#b06000"}, {"k": "yousef", "n": "يوسف", "r": "الفريلانس", "d": "Mostaql، Truelancer، Khamsat", "c": "#1a73e8"}, {"k": "nour", "n": "نور", "r": "الوظائف", "d": "التقديم والمتابعة", "c": "#d01884"}, {"k": "hani", "n": "هاني", "r": "الفرص والمسابقات والتمويل", "d": "فرص ومسابقات ومنح وتمويل", "c": "#e37400"}, {"k": "layla", "n": "ليلى", "r": "الدومينات", "d": "شراء وتجديد وربط الدومينات", "c": "#8430ce"}, {"k": "omar", "n": "عمر", "r": "الإيميلات وردود الشركات", "d": "قراءة الإيميلات ومتابعة الردود", "c": "#137333"}, {"k": "mariam", "n": "مريم", "r": "الذاكرة", "d": "حفظ وترتيب كل اللي اتقال واتعمل", "c": "#d93025"}, {"k": "adam", "n": "آدم", "r": "القيمة الاستباقية", "d": "أفكار الدخل واقتراحات مبادرة", "c": "#098591"}, {"k": "salwa", "n": "سلوى", "r": "المبيعات وخدمة العملاء", "d": "متابعة العملاء والأوردرات وتجهيز الردود (بتجهز وبتقترح بس)", "c": "#c2185b"}, {"k": "legal", "n": "المستشار القانوني", "r": "قانون الشركات والعقود المصرية", "d": "مراجعة أي عقد أو ورقة قبل التوقيع، ومتابعة الملفات القانونية", "c": "#5f6368"}];
const TEAM_SVG={};(function(){const K=['nada','karim','salma','yousef','nour','hani','layla','omar','mariam','adam','salwa','legal'];const tpl=k=>'<span style="position:relative;display:block;width:100%;height:100%"><img src="img/team/'+k+'.jpg" alt="" loading="lazy" style="width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;box-sizing:border-box;border:2px solid rgba(46,230,200,.45)"><span style="position:absolute;left:-2px;bottom:-2px;background:#070b1a;border:2px solid #2ee6c8;color:#2ee6c8;font:700 11px/1 Arial,sans-serif;border-radius:8px;padding:2px 6px">AI</span></span>';K.forEach(k=>{TEAM_SVG[k]=tpl(k)})})();
const MGR={k:'nada',n:'ندى',r:'مديرة الفريق (المنسّقة)',d:'توزيع المهام على الوكلاء ومتابعة التقارير',c:'#1967d2'};
const ALL=[MGR].concat(TEAM);
const TABS=[
 ['today','النهارده','☀'],['approvals','موافقات','✔'],['council','قرارات المجلس','🏛'],['n8n','الأتمتة n8n','⚙'],['board','مين بيعمل إيه','⇄'],['lines','خطوط الشغل','☰'],
 ['trade','التجارة','▣'],['orders','الأوردرات','📦'],['money','الفلوس','◎'],['commands','أوامر','⌘'],['escape','خطة الهروب','🛡'],['team','الفريق','👥'],['meetings','الاجتماعات','🎙'],['motivate','حفّز الشركة','🔥'],['projects','المشاريع','🗂'],['game','لعبة الشركة','🎮'],['minutes','المحاضر','🗓'],['history','التاريخ','📜'],['log','السجل اليومي','📖'],['plan','خطة الصبح','🗒'],['ideas','أفكار التطوير','💡'],['loops','الحلقات','∞'],['talk','كلّمني','🎙']];
const ST={run:'شغال',wait:'مستني',block:'واقف',pause:'متوقف',done:'خلص',open:'مستني قرارك',approved:'اتوافق',rejected:'اترفض',help:'محتاج مساعدة',listed:'اتحط للمراجعة',waiting_price:'مستني سعرك',sent:'اتبعت',seen:'اتشاف',pending:'مستني',draft:'مسودة'};
const badge=s=>`<span class="badge b-${E(s)}">${E(ST[s]||s||'-')}</span>`;
function adate(s){if(!s)return '';const M=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];const p=String(s).split('-');if(p.length<3)return '';return (+p[2])+' '+M[(+p[1])-1]}
const est=p=>p&&p.estimate?'<span class="est">تقديري</span>':'';
const money=n=>n==null||n===''?'-':AR(n)+' جنيه';
function stars(){const s=$('#stars');let h='';for(let i=0;i<46;i++)h+=`<i style="left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${(Math.random()*4).toFixed(1)}s"></i>`;s.innerHTML=h}
const LAMP=`<svg class="lamp" viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2b8"/><stop offset=".5" stop-color="#e8c36a"/><stop offset="1" stop-color="#a8761f"/></linearGradient><radialGradient id="gl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#2ee6c8" stop-opacity=".55"/><stop offset="1" stop-color="#2ee6c8" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="150" cy="230" rx="110" ry="14" fill="url(#gl)"/>
<g class="smoke"><path d="M214 100c20-24-18-36 2-62 12-16 34-8 24 14" fill="none" stroke="#2ee6c8" stroke-width="5" stroke-linecap="round"/><circle cx="244" cy="24" r="5" fill="#f6e2a4"/><circle cx="262" cy="52" r="3" fill="#2ee6c8"/><circle cx="228" cy="10" r="3" fill="#e8c36a"/></g>
<path d="M60 168c0-40 36-66 86-66 38 0 62 14 76 36l34-22-10 40c-6 40-40 72-92 72-58 0-94-20-94-60z" fill="url(#g)" stroke="#6b4a0e" stroke-width="3"/>
<path d="M60 168c-14-2-30-14-38-34 20 4 34 14 42 26" fill="none" stroke="#e8c36a" stroke-width="9" stroke-linecap="round"/>
<path d="M110 100c8-14 22-20 36-20s28 6 36 20" fill="none" stroke="#e8c36a" stroke-width="8" stroke-linecap="round"/>
<ellipse cx="146" cy="76" rx="22" ry="8" fill="#e8c36a" stroke="#6b4a0e" stroke-width="2"/>
<path d="M90 160c20 14 70 18 104 0" fill="none" stroke="#fff2b8" stroke-width="3" opacity=".7"/>
<circle cx="146" cy="150" r="10" fill="#2ee6c8" opacity=".9"/><circle cx="146" cy="150" r="4" fill="#fff"/>
<rect x="104" y="214" width="84" height="14" rx="7" fill="url(#g)" stroke="#6b4a0e" stroke-width="2"/></svg>`;
const byKind=k=>state.items.filter(i=>i.kind===k).sort((a,b)=>(a.sort-b.sort)||String(a.title).localeCompare(String(b.title),'ar'));
const meta=k=>(state.meta[k]||{}).value||null;
function fmtTime(t){if(!t)return '-';const d=new Date(t);return d.toLocaleString('ar-EG',{timeZone:'Africa/Cairo',day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,3500)}
function loginView(msg){
 $('#app').innerHTML=`<div class="login"><div class="box">${LAMP}<h1>مركز القيادة</h1><p>دخول خاص بيك بس. هنبعتلك كود على الإيميل.</p>
 <div id="s1"><input id="em" type="email" placeholder="الإيميل" value="${OWNER}" autocomplete="email"><button class="btn gold" id="sendc" style="width:100%;justify-content:center">ابعتلي الكود</button></div>
 <div id="s2" hidden><input id="cd" inputmode="numeric" autocomplete="one-time-code" placeholder="الكود اللي وصلك"><button class="btn gold" id="ver" style="width:100%;justify-content:center">دخول</button></div>
 <div class="err" id="er">${E(msg||'')}</div></div></div>`;
 $('#sendc').onclick=async()=>{const em=$('#em').value.trim().toLowerCase();
  if(em!==OWNER){$('#er').textContent='الموقع ده خاص بصاحبه بس.';return}
  $('#sendc').disabled=true;$('#er').textContent='';
  const {error}=await sb.auth.signInWithOtp({email:em,options:{shouldCreateUser:true}});
  $('#sendc').disabled=false;
  if(error){$('#er').textContent='ماقدرناش نبعت الكود: '+error.message;return}
  $('#s1').hidden=true;$('#s2').hidden=false;$('#er').textContent='الكود اتبعت. بص في الإيميل (وفي الاسبام لو مش باين).'};
 $('#ver').onclick=async()=>{const em=$('#em').value.trim().toLowerCase();const token=$('#cd').value.replace(/\s/g,'');
  $('#ver').disabled=true;
  const {data,error}=await sb.auth.verifyOtp({email:em,token,type:'email'});
  $('#ver').disabled=false;
  if(error){$('#er').textContent='الكود غلط أو انتهى. جرب تاني.';return}
  state.session=data.session;start()};
}
async function load(){
 try{
  const [a,b,c]=await Promise.all([sb.from('ops_items').select('*'),sb.from('ops_state').select('*'),sb.from('ops_commands').select('*').order('created_at',{ascending:false}).limit(60)]);
  if(a.error||b.error||c.error)throw (a.error||b.error||c.error);
  state.items=a.data;state.meta=Object.fromEntries(b.data.map(r=>[r.key,r]));state.cmds=c.data;state.ok=true;state.last=new Date();
 }catch(e){state.ok=false;console.warn(e)}
}
function route(){return ((location.hash||'#today').slice(1)||'today').split('/')[0]}
function sub(){return decodeURIComponent(((location.hash||'').slice(1).split('/')[1])||'')}
function pendingCount(){return byKind('decision').filter(d=>d.status==='open'&&!state.cmds.some(c=>c.ref===d.key&&['approval','reject'].includes(c.kind))).length+byKind('input').filter(d=>d.status==='open'&&!state.cmds.some(c=>c.ref===d.key)).length}
function shell(inner,title){
 const r=route();
 const nav=TABS.map(([k,n,ic])=>`<a href="#${k}" class="${r===k?'on':''}"><span class="ic">${ic}</span>${n}${k==='approvals'&&pendingCount()?`<span class="bd">${AR(pendingCount())}</span>`:''}</a>`).join('');
 const snap=meta('snapshot');
 return `<div class="shell"><aside class="side"><div class="brand"><svg viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0d1430"/><path d="M14 38c0-8 7-13 16-13s14 4 17 8l8-5-2 9c-1 8-8 14-19 14-12 0-20-5-20-13z" fill="#e8c36a"/><path d="M24 25c0-5 3-8 8-8" stroke="#2ee6c8" stroke-width="3" fill="none" stroke-linecap="round"/></svg><div><b>مركز القيادة</b><small>بهجت + الفريق</small></div></div><nav class="nav">${nav}</nav>
 <div class="foot"><div>آخر تحديث للبيانات: ${snap&&snap.at?fmtTime(snap.at):'لسه ما اتحدثتش'}</div><button class="btn" style="margin-top:8px;width:100%;justify-content:center" id="out">خروج</button></div></aside>
 <main class="main">${cbarHtml()}<div class="top"><h1>${title}</h1><div class="sync"><span class="dot ${state.ok?'':'off'}"></span>${state.ok?'متصل':'مفيش اتصال'}${state.last?' · '+fmtTime(state.last):''}</div></div>${inner}</main></div>`;
}
function det(i){const d=i.payload&&i.payload.details;return d?`<div class="btns"><button class="btn" data-a="details" data-k="${E(i.key)}">📋 التفاصيل والخطوات</button></div>`:''}
async function loadFiles(list){for(const k of list){if(window.OPS_FILES&&window.OPS_FILES[k])continue;await new Promise(r=>{const x=document.createElement('script');x.src='f-'+k+'.js';x.onload=r;x.onerror=r;document.head.appendChild(x)})}}
async function showDetails(it){const d=(it.payload||{}).details||{};const m=$('#modal');await loadFiles((d.files||[]).filter(f=>f.file).map(f=>f.file));
 const steps=(d.steps||[]).length?`<h5>الخطوات</h5><ol class="steps">${d.steps.map(x=>`<li>${E(x)}</li>`).join('')}</ol>`:'';
 const blocks=(d.blocks||[]).map((b,n)=>`<div class="cb"><div class="row"><b>${E(b.label||'')}</b><button class="btn" data-copy="${n}">نسخ</button></div><pre id="cb${n}">${E(b.text||'')}</pre></div>`).join('');
 const files=(d.files||[]).length?`<h5>ملفات للتحميل</h5><div class="btns">${d.files.map(f=>`<a class="btn" href="${f.file?((window.OPS_FILES||{})[f.file]||'#'):E(f.url)}" ${f.file?'':'target="_blank" rel="noopener" '}download="${E(f.save||f.name||'file')}">⬇ ${E(f.name||'ملف')}</a>`).join('')}</div>`:'';
 m.innerHTML=`<div class="m det"><h3>${E(it.title)}</h3>${it.body?`<p>${E(it.body)}</p>`:''}${steps}${blocks}${files}${it.link?`<div class="btns"><a class="btn cta" href="${E(it.link)}" target="_blank" rel="noopener">${E((it.payload&&it.payload.cta)||'افتح اللينك')} ↗</a></div>`:''}<div class="btns"><button class="btn" id="dx">إغلاق</button></div></div>`;m.hidden=false;
 $('#dx').onclick=()=>{m.hidden=true};m.onclick=e=>{if(e.target===m)m.hidden=true};
 m.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{const t=d.blocks[+b.dataset.copy].text||'';try{await navigator.clipboard.writeText(t)}catch(e){const r=document.createRange();r.selectNodeContents($('#cb'+b.dataset.copy));const sl=getSelection();sl.removeAllRanges();sl.addRange(r);document.execCommand('copy')}b.textContent='اتنسخ ✓';setTimeout(()=>b.textContent='نسخ',1500)})}
function cta(i,def){if(!i.link)return'';const l=(i.payload&&i.payload.cta)||def;return `<div class="btns"><a class="btn cta" href="${E(i.link)}" target="_blank" rel="noopener">${E(l)} ↗</a></div>`}
function itemCard(i,extra){return `<div class="card item"><div class="row"><h4>${E(i.title)}</h4>${badge(i.status)}</div>${i.body?`<p>${E(i.body)}</p>`:''}${extra||''}${det(i)}${cta(i,'افتح اللينك')}</div>`}
function cmdFor(ref,kinds){return state.cmds.find(c=>c.ref===ref&&kinds.includes(c.kind))}
function outBadge(c){const r=c.reply||'';const M=[['تم:','اتنفذ','b-done'],['شغل عندنا:','شغل عندنا','b-done'],['محتاج كلمتك:','محتاج كلمتك','b-wait'],['مستني سعرك:','مستني سعرك','b-wait'],['مستحيل دلوقتي:','مستحيل دلوقتي','b-block'],['مرفوض بأمرك:','مرفوض','b-block']];for(const p of M)if(r.indexOf(p[0])===0)return '<span class="badge '+p[2]+'">'+p[1]+'</span>';return badge(c.status)}
function decisionCard(d){
 const c=cmdFor(d.key,['approval','reject']);
 const p=d.payload||{};
 let acts='';
 if(d.status==='open'&&!c) acts=`<div class="btns">${(p.options&&p.options.length)?p.options.map(o=>`<button class="btn ok" data-a="choose" data-k="${E(d.key)}" data-v="${E(o)}">${E(o)}</button>`).join(''):`<button class="btn ok" data-a="approve" data-k="${E(d.key)}">موافق</button>`}<button class="btn no" data-a="reject" data-k="${E(d.key)}">رفض</button></div>`;
 else if(c) acts=`<div class="note">${c.kind==='approval'?'وافقت':'رفضت'}${c.body?' ('+E(c.body)+')':''} · ${fmtTime(c.created_at)} · ${c.reply?'<br>'+E(c.reply):''}</div>`;
 return `<div class="card item"><div class="row"><h4>${E(d.title)}</h4>${c?outBadge(c):badge(d.status)}</div>${d.body?`<p>${E(d.body)}</p>`:''}${p.amount?`<div class="kv"><span>المبلغ</span><b>${money(p.amount)}${est(p)}</b></div>`:''}${p.what?`<div class="kv"><span>نوع القرار</span><b>${E(p.what)}</b></div>`:''}${det(d)}${cta(d,'افتح اللينك')}${acts}</div>`}
function inputCard(i){
 const c=cmdFor(i.key,['message']);const f=(i.payload&&i.payload.fields)||[];
 let acts='';
 if(i.status==='open'&&!c) acts=f.map((x,n)=>`<label>${E(x.label)}</label><input data-f="${n}" data-key="${E(i.key)}" ${x.inputmode?'inputmode="'+E(x.inputmode)+'"':''} autocomplete="off">`).join('')+`<div class="btns"><button class="btn gold" data-a="submit" data-k="${E(i.key)}">ابعت</button></div>`;
 else if(c) acts=`<div class="note">اتبعت · ${fmtTime(c.created_at)} · ${badge(c.status)}${c.reply?'<br>رد الفريق: '+E(c.reply):''}</div>`;
 return itemCard(i,acts).replace(/(<span class="badge b-open">)[^<]*/,'$1مستني بياناتك')}
function taskHim(t){
 const c=cmdFor(t.key,['task_done','task_help']);
 let acts='';
 if(t.status==='open'&&!c) acts=`<div class="btns"><button class="btn ok" data-a="task_done" data-k="${E(t.key)}">خلصت</button><button class="btn" data-a="task_help" data-k="${E(t.key)}">محتاج مساعدة</button></div>`;
 else if(c) acts=`<div class="note">${c.kind==='task_done'?'قلت خلصت':'طلبت مساعدة'} · ${fmtTime(c.created_at)} · ${badge(c.status)}${c.reply?'<br>رد الفريق: '+E(c.reply):''}</div>`;
 return itemCard(t,acts).replace(/(<span class="badge b-open">)[^<]*/,'$1عليك')}
function goalBlock(){
 const g=meta('goal')||{target:1000000,earned:0};const pct=Math.max(0,Math.min(100,(g.earned/g.target)*100));
 let days='';if(g.deadline){const d=Math.ceil((new Date(g.deadline)-new Date())/864e5);days=`<span>باقي ${AR(Math.max(d,0))} يوم</span>`}
 return `<div class="goal"><div class="bar"><i style="width:${pct}%"></i></div><div class="nums"><span><b>${money(g.earned)}</b> دخلت فعلا</span><span>${AR(Math.round(pct*10)/10)}٪ من الهدف</span>${days}<span>الهدف ${money(g.target)}</span></div>${g.note?`<div class="note">${E(g.note)}</div>`:''}</div>`}
window.MM=window.MM||{open:{}};if(!window.MMB){window.MMB=1;document.addEventListener('click',e=>{const b=e.target.closest('[data-mm]');const a=e.target.closest('[data-mmall]');if(b){const k=b.dataset.mm;MM.open[k]=!MM.open[k];render();return}if(a){const on=a.dataset.mmall==='1';byKind('line').forEach(i=>MM.open[i.key]=on);render()}})}
function mmcls(st){return st==='block'?'blk':(st==='run'||st==='done'||st==='approved')?'live':'pend'}
function mindmap(){
 const l=byKind('line');const g=meta('goal')||{target:1000000,earned:0};
 const cnt={live:0,pend:0,blk:0};l.forEach(i=>cnt[mmcls(i.status)]++);
 const lab={live:'شغال',pend:'مستني',blk:'واقف'};
 const br=l.map(i=>{const p=i.payload||{};const c=mmcls(i.status);const o=!!MM.open[i.key];
  const kids=[];
  if(i.body)kids.push(['وصف',i.body,'']);
  if(p.next)kids.push(['الخطوة الجاية',p.next,'live']);
  if(p.blocker)kids.push(['واقف على',p.blocker,'blk']);
  const has=kids.length>0;
  return `<div class="mb ${c}${o?' open':''}"><button class="mn ${c}" data-mm="${E(i.key)}"><span class="dt"></span><b>${E(i.title)}</b><em>${lab[c]}</em>${has?`<span class="ar">${o?'−':'+'}</span>`:''}</button>${o&&has?`<div class="mk">${kids.map(k=>`<div class="mc ${k[2]||c}"><small>${k[0]}</small>${TB(k[1])}</div>`).join('')}</div>`:''}${o&&!has?'<div class="mk"><div class="mc"><small>لسه مفيش خطوات مسجلة للخط ده</small></div></div>':''}</div>`}).join('');
 return `<div class="sec">خريطة المليون</div><div class="card mm"><div class="mtools"><span class="lg live"><i></i>شغال ${AR(cnt.live)}</span><span class="lg pend"><i></i>مستني ${AR(cnt.pend)}</span><span class="lg blk"><i></i>واقف ${AR(cnt.blk)}</span><span class="sp"></span><button class="btn" data-mmall="1">فتح الكل</button><button class="btn" data-mmall="0">قفل الكل</button></div>
 <div class="mtree"><div class="mroot"><div class="core"><b>${money(g.target)}</b><span>الهدف</span><small>دخل فعلا: ${money(g.earned)}</small></div></div><div class="mbs">${br||'<div class="empty">لسه مفيش خطوط شغل</div>'}</div></div><div class="note">الألوان من حالة كل خط في البيانات الفعلية. دوس على أي خط يفتح خطوته الجاية واللي واقف عليه.</div></div>`}
function viz(){
 const J=((meta('jobs')||{}).series)||[];
 const mx=Math.max(1,...J.map(x=>Math.max(+x.applied||0,+x.replies||0)));
 const jobs=J.length?`<div class="vjobs">${J.map(x=>`<div class="vd"><div class="vb"><i class="a" style="height:${(+x.applied||0)/mx*100}%"></i><i class="r" style="height:${(+x.replies||0)/mx*100}%"></i></div><div class="vn">${AR(+x.applied||0)} / ${AR(+x.replies||0)}</div><div class="note">${E(String(x.d||'').slice(5))}</div></div>`).join('')}</div><div class="note"><span class="dot a"></span> تقديمات <span class="dot r"></span> ردود</div>`:'<div class="empty">لسه مفيش أرقام تقديم وردود مسجلة بالتواريخ. هتظهر هنا أول ما الفريق يسجلها.</div>';
 return mindmap()+`<div class="sec">التقديم على وظايف والردود</div><div class="card">${jobs}</div>`}
const mtgSec=m=>{const L={run:'شغال',wait:'مستني',idle:'فاضي'};let h='';
 if(m.council&&(m.council.advisors||[]).length)h+=`<div class="sec">المجلس الاستشاري (ذكاء اصطناعي)</div><div class="note">${E(m.council.label)}</div>`+m.council.advisors.map(x=>`<p><b>${E(x.role)}</b> <small>(AI)</small><br>${E(x.opinion)}<br><small>المقترح: ${E(x.action)}</small></p>`).join('');
 if((m.assignments||[]).length)h+=`<div class="sec">توزيع المهام</div>`+m.assignments.map(x=>`<p><b>${E(x.name)}</b> · <small>${L[x.state]||''}</small><br>${E(x.task)}</p>`).join('');
 if((m.decisions||[]).length)h+=`<div class="sec">قرارات مقترحة مفتوحة عندك (مش منفذة)</div>`+m.decisions.map(x=>`<p><b>${E(x.name)}</b><br>${E(x.text)}</p>`).join('');
 if((m.changes||[]).length)h+=`<div class="sec">اللي اتغير من آخر محضر</div>`+m.changes.map(x=>`<p>${E(x)}</p>`).join('');
 return h};
const VIEWS={
 council(){return councilView()},
 n8n(){return n8nView()},
 game(){const pxm=(()=>{try{return localStorage.getItem('ops-mode')==='pixel'}catch(e){return false}})();return `<div class="gm-mode" style="display:flex;gap:8px;margin:0 0 8px"><button class="gm-btn" style="position:static;${pxm?'background:#fff;color:#202124':''}" onclick="localStorage.setItem('ops-mode','3d');location.reload()">🧊 3D</button><button class="gm-btn" style="position:static;${pxm?'':'background:#fff;color:#202124'}" onclick="localStorage.setItem('ops-mode','pixel');location.reload()">👾 بيكسل أرت</button></div><div class="gm" id="gm"><div class="gm-stage"><canvas></canvas><div class="gm-load">بحمّل الشركة ثلاثية الأبعاد…</div><div class="gm-joy"><i></i></div></div><div class="gm-panel"></div></div><p class="gm-cap">الشركة بالشكل ده ثلاثي الأبعاد: كل مكتب وكل خط شغل وكل رقم جاي من بيانات مركز القيادة الفعلية. ندى والوكلاء العشرة ذكاء اصطناعي. الأرقام المقدرة بتتكتب "تقديري".</p>`},
 talk(){return `<div class="card"><h3>🎙 كلّمني بالصوت</h3><p>كلامك بيتحوّل لنص بواسطة <b>Gemini (ذكاء اصطناعي)</b> ويتبعت لمركز القيادة. <b>الرد بيتولّد بمساعد ذكاء اصطناعي جوه مركز القيادة من بياناتك، مش من وكيل بيتكلم معاك.</b> أي أمر حساس (فلوس، نشر، إرسال) محتاج موافقتك الصريحة. <b>فيه تأخير بسيط:</b> الرد غالبًا بياخد من ٣٠ لـ٦٠ ثانية، والصفحة هتنطقه أول ما يوصل (سيبها مفتوحة). الصوت بيروح لجوجل علشان يتحوّل لنص. الصفحة محادثة بس، ومفيش أمر بيتنفذ من الصوت.</p>
 <div class="btns"><button class="btn gold" id="mic">ابدأ المحادثة 🎙</button><button class="btn" id="micx" style="display:none">وقّف</button></div><div class="note" id="mst">جاهز. الزرار بيطلب إذن الميكروفون.</div><div class="sec">النص</div><div class="card" id="mlog" style="min-height:120px;white-space:pre-wrap"></div></div>`},
 ideas(){const D=(state.meta['ideas-log']||{}).value||{items:[]};const L=D.items||[];
  const NS=(state.meta['notify-settings']||{}).value||{};const nc=state.cmds.filter(c=>c.ref==='notify'&&c.line==='تنبيهات').sort((x,y)=>String(y.created_at).localeCompare(String(x.created_at)))[0];const nwait=nc&&nc.status==='sent';
  const ncard=`<div class="card item"><p><b>🔔 تنبيهات واتساب (من غير أداة مدفوعة)</b> <span class="badge ${NS.enabled?'b-done':'b-pause'}">${NS.enabled?'شغّالة':'مقفولة'}</span>${nwait?' <span class="badge b-wait">طلبك قيد التنفيذ</span>':''}</p><p>لما مهمة تخلص أو تظهر مهمة محتاجة قرارك، بيوصلك تنبيه على واتساب. التنبيه بيتبعت عن طريق المدير (مش من الموقع مباشرة)، وبيوصل في حدود ٥ دقايق تقريبًا من الحدث. الأحداث بتتاخد من قايمة المهام الحقيقية بس.${NS.updated?' <small>آخر فحص: '+E(NS.updated)+'</small>':''}</p><div class="btns"><button class="btn ok" onclick="window.NTF(true)">شغّلها</button><button class="btn no" onclick="window.NTF(false)">اقفلها</button></div></div>`;
    const BS={built:['مبني','b-done'],part:['مبني جزئيًا','b-wait'],missing:['ناقص','b-block']};
  const dec=n=>state.items.find(i=>i.key==='d-r-idea-'+n);
  const DS={open:['مستني قرارك','b-wait'],approved:['اتوافق: هنبنيه','b-done'],rejected:['اترفض: يتشال من الخطة','b-block']};
  if(!L.length)return `<div class="note">لسه مفيش أفكار متسجلة.</div>`;
  const IL=(state.meta['improve-log']||{}).value||{};const ic=state.cmds.filter(c=>c.ref==='improve10').sort((x,y)=>String(y.created_at).localeCompare(String(x.created_at)))[0];const iwait=ic&&ic.status==='sent';
  const icard=`<div class="card item"><p><b>💡 اديني 10 تحسينات</b>${iwait?' <span class="badge b-wait">طلبك قيد التنفيذ</span>':''}</p><p>المنسق بيراجع حالة المركز والمشاريع الحقيقية ويكتب 10 اقتراحات تحسين. بتتجهز في حدود ١٠ دقايق تقريبا من الضغطة وبتظهر هنا بوقتها. الاقتراحات دي مقترحات للموافقة، مش شغل متنفذ.</p><div class="btns"><button class="btn gold" onclick="window.IMP()"${iwait?' disabled':''}>اديني 10 تحسينات</button></div>${(IL.items||[]).length?`<p><small>آخر قايمة: ${E(IL.at||'')}</small></p><ul class="steps">${IL.items.map(x=>`<li><b>${E(x.t)}</b>: ${E(x.d)}</li>`).join('')}</ul>`:'<p class="note">لسه مفيش قايمة اقتراحات.</p>'}</div>`;
  return ncard+icard+`<div class="note">10 أفكار من فيديوهين (بهاء حنيش وهيرميس). الحالة مكتوبة من اللي اتبنى فعلًا في مركز القيادة بس. كل فكرة ليها بند في «موافقات»: موافقة = نبنيها، رفض = تتشال.${D.updated?' <small>آخر تحديث: '+E(D.updated)+'</small>':''}</div>`+L.map(x=>{const b=BS[x.st]||[x.st,'b-pause'];const d=dec(x.n);const vc=d?cmdFor(d.key,['approval','reject']):null;const ds=d?(vc?(vc.kind==='approval'?DS.approved:DS.rejected):(DS[d.status]||[ST[d.status]||d.status,'b-pause'])):null;
   return `<div class="card item" ${(vc&&vc.kind==='reject')||(d&&d.status==='rejected')?'style="opacity:.55"':''}><p><b>${AR(x.n)}. ${E(x.t)}</b> <span class="badge ${b[1]}">${E(b[0])}</span>${ds?` <span class="badge ${ds[1]}">${E(ds[0])}</span>`:''}</p><p>${E(x.d)}</p><p><small>${E(x.note)}</small></p><p><small>المصدر: ${E(x.src)}</small></p></div>`}).join('')},
 plan(){const T=meta('team')||{};const ag=T.agents||{};const today=new Date().toLocaleDateString('sv',{timeZone:'Africa/Cairo'});
  const PA=meta('plan-approval')||{};const pc=state.cmds.filter(c=>c.ref==='plan-approve'&&c.line==='خطة اليوم').sort((x,y)=>String(y.created_at).localeCompare(String(x.created_at)))[0];const wait=pc&&pc.status==='sent';
  const txt=v=>typeof v==='string'?v:(v&&v.t)||'';
  let tot=0;
  const rows=TEAM.map(a=>{const d=ag[a.k]||{};const td=(d.today||[]).map(txt).filter(Boolean);const nx=(d.next||[]).map(txt).filter(Boolean);const L=td.length?td:nx;const src=td.length?'من قايمة "النهارده" في تقرير الوكيل (ممكن تكون قديمة، شوف وقت التقرير)':'الخطوات الجاية من آخر تقرير';tot+=L.length;
   return `<div class="card item"><p><b>${E(a.n)}</b> · <small>${E(a.r)}</small> <span class="badge b-pause">${E(d.at?('تقرير '+(d.at_date?adate(d.at_date)+' ':'')+d.at):'لسه مفيش تقرير')}</span></p>${L.length?`<p><small>${E(src)}</small></p><ul>${L.map(x=>`<li>${E(x)}</li>`).join('')}</ul>`:`<p class="note">مفيش خطة متسجلة لحد دلوقتي.</p>`}</div>`}).join('');
  const ok=PA.date===today;const PR=T.priorities;const prc=PR&&PR.items?`<div class="card item"><p><b>🎯 اللي واقف على بهجت (${E(PR.day||'')})</b></p><p class="note">${E(PR.note||'')}</p><ol>${PR.items.map(x=>`<li>${E(x)}</li>`).join('')}</ol></div>`:'';
  return prc+`<div class="card item"><p><b>🗒 اجتماع الصبح: خطة كل موظف في مكان واحد</b> ${ok?'<span class="badge b-done">اتوافق عليها '+E(PA.at||'')+'</span>':'<span class="badge b-wait">مستنية موافقتك</span>'}${wait?' <span class="badge b-wait">طلبك قيد التنفيذ</span>':''}</p><p>الخطة مأخوذة من تقارير الوكلاء الحقيقية بس (مفيش حاجة متألفة). موافقتك هنا بتسجّل إنك اطّلعت ووافقت على الخطة دي، لكن أي دفع أو نشر أو إرسال باسمك بيتأكد معاك في الشات الأول.</p>${ok?'<p class="note">تمت الموافقة</p>':'<div class="btns"><button class="btn ok" onclick="window.PLAN()">وافق على الخطة كلها</button></div>'}</div>`+rows},
 loops(){const D=(state.meta.loops||{}).value||{loops:[]};const L=D.loops||[];
  const lastCmd=id=>state.cmds.filter(c=>c.ref==='loop:'+id&&c.line==='حلقة').sort((x,y)=>String(y.created_at).localeCompare(String(x.created_at)))[0];
  return `<div class="note">الحلقات اللي شغالة فعلا بس، من سجل الوكلاء (مفيش حالة متألفة). الأزرار بتبعت أمر: الوكيل بينفذه في الدورة الجاية. حلقات الوكلاء التانيين بتتبعتلهم عن طريق المدير، والموقع نفسه مبينفذش حاجة. آخر تحديث للسجل: ${E(D.updated?fmtTime(D.updated):'لسه')}.</div>`+(L.length?L.map(l=>{const c=lastCmd(l.id);const st=l.status==='stop'?'متوقفة':'شغالة';return `<div class="card item"><div class="row"><h4>${E(l.name)}</h4><span class="badge">${st}</span></div><p>${E(l.does)}</p><div class="kv"><span>بتشتغل</span><b>${E(l.every)}</b></div>${l.once?'<div class="note">موعد مرة واحدة، مش حلقة متكررة</div>':''}<div class="kv"><span>المسؤول</span><b>${E(l.owner)}</b></div>${l.changed?`<div class="note">آخر تغيير ${E(l.changed)}</div>`:''}${c?`<div class="note">آخر أمر: ${E(c.body)} · ${fmtTime(c.created_at)} · ${badge(c.status)}${c.reply?'<br>'+E(c.reply):''}</div>`:''}<div class="btns"><button class="btn" onclick="send('command','loop:${E(l.id)}','${l.status==='stop'?'start':'stop'}','حلقة').then(()=>render())">${l.own?(l.status==='stop'?'شغّل':'وقّف'):'ابعت طلب إيقاف للمدير'}</button></div>${l.own?'':`<div class="note">مش بيتنفذ من الموقع. الطلب بيوصل للمدير يبلّغه للوكيل. المصدر: ${E(l.src||'')}</div>`}</div>`}).join(''):`<div class="note">مفيش حلقات متسجلة لسه.</div>`)},
 meetings(){const M=(meta('meetings')||{});const S=(M.sessions||[]).slice().sort((a,b)=>String(b.day+(b.time||'')).localeCompare(String(a.day+(a.time||'')))||(b.n-a.n));
  const R=M.real||[];
  const SB={done:['منفّذ','b-done'],run:['شغال','b-run'],wait:['مستني','b-wait'],block:['متعطل','b-block'],over:['تجاوزته الأحداث','b-pause'],cancel:['لاغٍ','b-pause'],skip:['اتخطت','b-pause']};
  const WD=['الأحد','الاثنين','التلات','الأربع','الخميس','الجمعة','السبت'];
  const dn=d=>{try{return WD[new Date(d+'T12:00:00').getDay()]+' '+d}catch(e){return d}};
  const pc=state.cmds.filter(c=>c.ref==='meeting-now').sort((x,y)=>String(y.created_at).localeCompare(String(x.created_at)))[0];const wait=pc&&(pc.status==='sent'||pc.status==='seen');
  const lines=(L,sim)=>L.map(x=>{const w=Array.isArray(x)?x[0]:(x.who||x.role||'');const t=Array.isArray(x)?x[1]:(x.text||'');const to=(!Array.isArray(x)&&x.to)?' ← '+E(x.to):'';return `<p><b>${E(w)}</b>${to}<br>${TB(t)}</p>`}).join('');
  const body=m=>{let h='';
   h+=`<p><small>${E(dn(m.day))}${m.time?' · '+E(m.time):''}</small> <span class="badge ${(SB[m.st]||['','b-pause'])[1]}">${E((SB[m.st]||[m.st])[0])}</span> <span class="badge b-pause">محاكاة AI</span></p>`;
   if(m.topic)h+=`<div class="sec">الموضوع</div><p>${TB(m.topic)}</p>`;
   if((m.dialogue||[]).length)h+=`<div class="sec">الحوار (جلسة محاكاة بالذكاء الاصطناعي، تمثيل مش كلام حقيقي)</div>`+lines(m.dialogue);
   if((m.opinions||[]).length)h+=`<div class="sec">آراء الأعضاء (جلسة محاكاة بالذكاء الاصطناعي، تمثيل)</div>`+lines(m.opinions);
   if((m.councilAdv||[]).length)h+=`<div class="sec">آراء المجلس الاستشاري (محاكاة AI)</div>`+lines(m.councilAdv);
   if((m.scenarios||[]).length)h+=`<div class="sec">السيناريوهات (محاكاة AI)</div>`+m.scenarios.map(x=>`<p>${TB(x)}</p>`).join('');
   if(m.decisions)h+=`<div class="sec">القرارات</div><p>${TB(m.decisions)}</p>`;
   if(m.actions)h+=`<div class="sec">الإجراءات</div><p>${TB(m.actions)}</p>`;
   if((m.proposed||[]).length)h+=`<div class="sec">قرارات مقترحة (لم تُنفذ)</div>`+m.proposed.map(p=>`<p>${TB(p.text)}${p.owner?'<br><small>المالك: '+E(p.owner)+'</small>':''}</p>`).join('');
   if((m.executed||[]).length)h+=`<div class="sec">اتنفذ</div>`+m.executed.map(x=>`<p>${TB(x)}</p>`).join('');
   if(m.real&&typeof m.real==='string')h+=`<div class="sec">الحالة الحقيقية وقتها</div><p>${TB(m.real)}</p>`;
   h+=`<div class="sec">الحالة دلوقتي</div><p>${TB(m.now||'-')}</p>`;
   if(m.st!=='skip'&&!(m.opinions||[]).length&&!(m.dialogue||[]).length&&!(m.councilAdv||[]).length&&!m.real)h+=`<div class="note">نص الجلسة الكامل عند وكيل الجلسات ولسه ما وصلش للصفحة.</div>`;
   return h};
  const last=S[0];
  return `<div class="card" style="margin-bottom:14px;border-color:var(--gold)"><div class="btns"><button class="btn gold" onclick="window.MEETNOW()">🎙 اعمل اجتماع دلوقتي</button>${wait?' <span class="badge b-wait">طلبك قيد التنفيذ</span>':''}</div><p class="note" style="margin-top:8px">الزرار بيبعت طلب. الجلسة اللي بتتولد بتتكتب «جلسة محاكاة بالذكاء الاصطناعي» لأن الوكلاء بيتكلموا بتمثيل من تقاريرهم الفعلية، ومبتتحسبش شغل منجز. ${M.updated?'آخر تحديث: '+E(M.updated)+'.':''}</p></div>`+
  (last?`<div class="sec">🔝 آخر جلسة (${AR(last.n)})</div><div class="card item"><h4>${TB(last.agenda||'جلسة '+last.n)}</h4>${body(last)}</div>`:'')+
  `<div class="sec">💬 آخر حاجة الفريق قالها لبعضه (حوار حقيقي، جولتين تنسيق 3 ديسمبر)</div>`+(R.length?R.map(r=>`<details class="card item" ${r===R[0]?'open':''}><summary><b>${E(r.title)}</b> <small>${E(r.at)}</small> <span class="badge b-done">حوار فعلي</span></summary>${lines(r.lines)}</details>`).join(''):'<div class="note">لسه مفيش.</div>')+
  `<div class="sec">🗓 كل الجلسات (الأحدث الأول) <span class="c">${NCP(S.length,'جلسة','جلستين','جلسات','جلسة')}</span></div>`+S.map(m=>`<details class="card item"><summary><b>جلسة ${AR(m.n)}</b> · ${E(dn(m.day))} ${E(m.time||'')} · ${TB(m.agenda||'(تخطي)')} <span class="badge ${(SB[m.st]||['','b-pause'])[1]}">${E((SB[m.st]||[m.st])[0])}</span></summary>${body(m)}</details>`).join('')},
 minutes(){const sb2=sub()==='decisions';
  const tabs=`<div style="display:flex;gap:8px;margin-bottom:12px"><a class="badge ${sb2?'':'b-done'}" href="#minutes" style="text-decoration:none">🗓 المحاضر</a><a class="badge ${sb2?'b-done':''}" href="#minutes/decisions" style="text-decoration:none">✅ قرارات</a></div>`;
  return tabs+(sb2?VIEWS.decisions():VIEWS.minutesList())},
 decisions(){const D=(state.meta['decisions-log']||{}).value||{days:[]};const days=(D.days||[]).slice().sort((a,b)=>String(b.day).localeCompare(String(a.day)));
  const WD=['الأحد','الاثنين','التلات','الأربع','الخميس','الجمعة','السبت'];
  const dname=d=>{try{return WD[new Date(d+'T12:00:00').getDay()]+' '+d}catch(e){return d}};
  const ST={done:['منفّذ','b-done'],wait:['مستني بهجت','b-wait'],blocked:['متعطل','b-block'],proposed:['مقترح','b-pause'],cancel:['لاغٍ','b-pause'],part:['جزئي','b-wait']};const S3=s=>(s==='done'?['منفذ','b-done']:((!s||s==='proposed'||s==='cancel')?['مقترح','b-wait']:['جاري','b-run']));const cmdOf=id=>state.cmds.filter(c=>c.ref==='decision:'+id).sort((a,b)=>String(b.created_at||'').localeCompare(String(a.created_at||'')))[0];
  let h=`<div class="note">قرارات الاجتماعات مجمّعة باليوم (الأحدث الأول): القرار، المالك، الموعد، الحالة. بتتحدّث بعد كل جلسة من تقرير وكيل الاجتماعات. الحالة بتتغيّر لوحدها من قراءة الأوامر: «اتبعت» لما تدوس نفّذ، «جاري» لما اللي بيقرا الأوامر ياخدها، «منفذ» لما يخلص — من غير أي كتابة من الصفحة. القرارات اللي "مستني بهجت" بتتاخد عندك أنت بس، والدفع والنشر بيتأكدوا معاك في الشات.${D.updated?' <small>آخر تحديث: '+E(D.updated)+'</small>':''}</div>`;
  if(!days.length)return h+`<div class="note">لسه مفيش قرارات متسجلة.</div>`;
  h+=days.map(d=>{const it=d.items||[];
   const body=it.length?it.map((x,ix)=>{const did=x.id||(d.day+'-'+ix);const cc=cmdOf(did);const eff=(cc&&cc.status==='done')?'done':((cc&&cc.status==='seen')?'run':x.status);const st=S3(eff);
    const done=eff==='done';
    const cta=done?'':`<div class="btns">${x.href?`<a class="btn" target="_blank" rel="noopener" href="${E(x.href)}">افتح اللينك</a>`:''}${(cc&&cc.status==='sent')?'<span class="badge b-wait">اتبعت للتنفيذ — مستني الوكيل</span>':`<button class="btn ok" onclick="window.DEC('${E(did)}')">نفّذ</button>`}</div>`;
    return `<div class="card item"><p><b>${E(x.text)}</b></p><p><small>المسؤول: ${E(x.owner||'مش محدد')} · الموعد: ${E(x.due||'—')}${x.sess?' · '+E(x.sess):''}</small> <span class="badge ${st[1]}">${E(st[0])}</span>${x.stl?' <small>'+E(x.stl)+'</small>':''}</p>${cta}</div>`}).join(''):`<div class="note">${E(d.note||'القائمة لسه مستنية من وكيل الاجتماعات.')}</div>`;
   return `<div class="sec" style="margin-top:14px">📅 ${E(dname(d.day))}</div>`+body}).join('');
  return h},
 minutesList(){const ks=Object.keys(state.meta).filter(k=>k.startsWith('meeting:'));
  if(!ks.length)return `<div class="note">لسه مفيش محاضر محفوظة. أول محضر بيتخزن أول مرة التقارير تتجمع بعد الساعة ٩ الصبح (بتوقيت القاهرة).</div>`;
  const dayOf=(k,m)=>m.day||(k.slice(8).match(/^\d{4}-\d{2}-\d{2}/)||[''])[0];
  const ms=ks.map(k=>{const m=(state.meta[k]||{}).value||{};return{k,m,day:dayOf(k,m)}}).filter(x=>x.day);
  const days=[...new Set(ms.map(x=>x.day))].sort().reverse();
  const WD=['الأحد','الاثنين','التلات','الأربع','الخميس','الجمعة','السبت'];
  const dname=d=>{try{return WD[new Date(d+'T12:00:00').getDay()]+' '+d}catch(e){return d}};
  const isSim=m=>m.sim||m.v===2||(m.date||'').includes('محاكاة');
  const timeOf=m=>m.time||m.made_at||'';
  const simBody=m=>{let h='';
   h+=`<div class="note">🤖 <b>جلسة محاكاة بالذكاء الاصطناعي</b> — مش اجتماع حقيقي ولا شغل منجز.${m.n?' الجلسة '+AR(m.n)+'.':''}${m.time?' الساعة '+E(m.time)+'.':''}</div>`;
   if(m.agenda)h+=`<div class="sec">جدول الأعمال</div><p>${E(m.agenda)}</p>`;
   if(m.real)h+=`<div class="sec">الحالة الحقيقية</div><p>${E(m.real)}</p>`;
   if((m.opinions||[]).length)h+=`<div class="sec">آراء الأعضاء (محاكاة AI)</div>`+m.opinions.map(o=>`<p><b>${E(o.who)}</b>: ${E(o.text)}</p>`).join('');
   if((m.councilAdv||[]).length)h+=`<div class="sec">آراء المجلس الاستشاري (محاكاة AI)</div>`+m.councilAdv.map(o=>`<p><b>${E(o.role)}</b>: ${E(o.text)}</p>`).join('');
   if((m.scenarios||[]).length)h+=`<div class="sec">السيناريوهات</div>`+m.scenarios.map((x,i)=>`<p>${AR(i+1)}) ${E(x)}</p>`).join('');
   if((m.proposed||[]).length)h+=`<div class="sec">قرارات مقترحة (لم تُنفذ — مستنية موافقتك)</div>`+m.proposed.map(p=>`<p><b>قرار مقترح:</b> ${E(p.text)}${p.owner?`<br><small>المالك: ${E(p.owner)}</small>`:''}${p.due?`<br><small>الموعد: ${E(p.due)}</small>`:''}</p>`).join('');
   h+=`<div class="sec">اتنفذ</div>`+((m.executed||[]).length?m.executed.map(x=>`<p>${E(x)}</p>`).join(''):'<p>لا شيء.</p>');
   return h};
  const realBody=m=>{const ag=m.agents||{};let h=mtgSec(m);
   if(Object.keys(ag).length)h+=`<div class="sec">تقارير الوكلاء</div>`+Object.keys(ag).map(n=>{const x=ag[n]||{};const nm=((TEAM.find(t=>t.k===n)||{}).n)||n;return `<p><b>${E(nm)}</b> <small>${x.at?'(تقرير '+(x.at_date?E(adate(x.at_date))+' ':'')+E(x.at)+')':''}</small><br>${E(x.now||'مفيش تقرير')}<br><small>${(x.today&&x.today.length)?'ناتج النهاردة: '+E(x.today.join('، ')):'مفيش ناتج النهاردة'}</small>${x.next&&x.next[0]?'<br><small>الجاي: '+E(x.next[0])+'</small>':''}</p>`}).join('');
   return h};
  const daySum=dm=>{const sims=dm.filter(x=>isSim(x.m));const real=dm.find(x=>!isSim(x.m));
   const parts=[];
   if(real)parts.push('محضر التقارير الفعلية');
   if(sims.length)parts.push(AR(sims.length)+' '+(sims.length===1?'جلسة محاكاة AI':'جلسات محاكاة AI'));
   const nd=(real&&real.m.decisions||[]).length;if(nd)parts.push(nd===1?'قرار مقترح لسه ما اتنفذ':AR(nd)+' قرارات مقترحة لسه ما اتنفذتش');
   const prop=sims.reduce((a,x)=>a+((x.m.proposed||[]).length),0);if(prop)parts.push(AR(prop)+' قرار مقترح لم يُنفذ');
   const ex=sims.reduce((a,x)=>a+((x.m.executed||[]).length),0);if(ex)parts.push(AR(ex)+' بند اتنفذ');
   return parts.join(' · ')||'—'};
  let h=`<div class="note">كل المحاضر مرتبة باليوم (الأحدث الأول). دوس على أي محضر يتفتح: جدول الأعمال والحالة الحقيقية والآراء والسيناريوهات والقرارات. محضر اليوم بيتجمع من تقارير الوكلاء الفعلية (مش حوار مألف)، وجلسات المحاكاة معلّمة "جلسة محاكاة بالذكاء الاصطناعي". القرارات بتتاخد عندك أنت بس، والدفع والنشر بيتأكدوا معاك في الشات. <a href="#history">📜 صفحة التاريخ الكامل</a></div>`;
  h+=days.map(d=>{const dm=ms.filter(x=>x.day===d).sort((a,b)=>String(timeOf(b.m)).localeCompare(String(timeOf(a.m))));
   return `<div class="sec" style="margin-top:14px">📅 ${E(dname(d))}</div><div class="note">ملخص اليوم: ${E(daySum(dm))}</div>`+dm.map(x=>{const m=x.m;const sim=isSim(m);
    const title=sim?`جلسة محاكاة بالذكاء الاصطناعي${m.n?' '+AR(m.n):''}${m.agenda?': '+E(m.agenda):''}`:`محضر ${E(m.date||x.k.slice(8))}`;
    return `<details class="card item"><summary style="cursor:pointer"><b>${title}</b> ${sim?'<span class="badge">محاكاة AI</span>':'<span class="badge b-done">تقارير فعلية</span>'} <span class="mut">${E(timeOf(m))}</span></summary>${sim?simBody(m):realBody(m)}</details>`}).join('')}).join('');
  return h},
 log(){const L=meta('daily-log')||{};const P=meta('projects')||{};
  const nm=id=>{const all=(P.projects||[]).concat(P.stopped||[]).concat(P.ideas||[]);const p=all.find(x=>x.id===id);return p?p.n:(id||'—')};
  const WD=['الأحد','الاثنين','التلات','الأربع','الخميس','الجمعة','السبت'];
  const dname=d=>{try{return WD[new Date(d+'T12:00:00').getDay()]+' '+adate(d)+' '+String(d).slice(0,4)}catch(e){return String(d)}};
  const days=(L.days||[]).slice().sort((a,b)=>String(b.d).localeCompare(String(a.d)));
  return `<div class="hero"><div><h2>السجل اليومي</h2><p>تاريخ الحضارة: كل يوم بيتكتب فيه اللي اتحرك فعلاً — إيه، مين عمله، وواقف على مين. مفيش حدث بيتكتب من غير مصدر من تقارير الوكلاء أو تحديثات التاسكات. آخر تحديث: ${L.updated?fmtTime(L.updated):'لسه'}.</p><div class="btns"><a class="btn" href="#projects">🗂 المشاريع</a></div></div></div>`+
   (days.map(d=>{const ev=(d.ev||[]);return `<div class="sec">${E(dname(d.d))} <span class="c">${NCP(ev.length,'حدث','حدثين','أحداث','حدث')}</span></div><div class="grid g2">${ev.map(e=>`<div class="card"><div class="row"><h4>${E(e.pn||nm(e.p))}</h4>${e.on?`<span class="badge b-wait">${E(e.on)}</span>`:''}</div><p>${E(e.t)}</p><p class="note">مين عمله: ${E(e.who||'—')}</p></div>`).join('')||'<div class="empty">مفيش أحداث مسجلة.</div>'}</div>`}).join('')||'<div class="empty">مفيش سجل لسه.</div>')+
   `<div class="card" style="margin-top:14px"><p class="note">المصدر: تقارير الوكلاء وتحديثات التاسكات. المحاضر في <a href="#minutes">المحاضر</a>، وتاريخ المحاضر في <a href="#history">التاريخ</a>.</p></div>`},
 history(){const ks=Object.keys(state.meta).filter(k=>k.startsWith('meeting:'));
  if(!ks.length)return `<div class="note">لسه مفيش تاريخ مسجل. التاريخ بيتبنى من المحاضر أول بأول.</div>`;
  const dayOf=(k,m)=>m.day||(k.slice(8).match(/^\d{4}-\d{2}-\d{2}/)||[''])[0];
  const ms=ks.map(k=>{const m=(state.meta[k]||{}).value||{};return{k,m,day:dayOf(k,m)}}).filter(x=>x.day);
  const days=[...new Set(ms.map(x=>x.day))].sort().reverse();
  const WD=['الأحد','الاثنين','التلات','الأربع','الخميس','الجمعة','السبت'];
  const dname=d=>{try{return WD[new Date(d+'T12:00:00').getDay()]+' '+d}catch(e){return d}};
  const isSim=m=>m.sim||m.v===2||(m.date||'').includes('محاكاة');
  let h=`<div class="note">تاريخ الحضارة من المحاضر: كل قرار وجلسة وناتج حقيقي متسجل هنا بالترتيب (الأحدث الأول). جلسات المحاكاة بالذكاء الاصطناعي معلّمة ومش بتحتسب كشغل منجز. المصدر: <a href="#minutes">صفحة المحاضر</a>. السجل اليومي للشغل الفعلي في <a href="#log">السجل اليومي</a>.</div>`;
  h+=days.map(d=>{const dm=ms.filter(x=>x.day===d);
   const ev=[];
   dm.filter(x=>!isSim(x.m)).forEach(x=>{(x.m.decisions||[]).forEach(q=>ev.push({t:'قرار',x:'<b>'+E(q.name)+':</b> '+E(q.text)}));
    (x.m.changes||[]).forEach(c=>ev.push({t:'تغيير',x:E(c)}))});
   dm.filter(x=>isSim(x.m)).sort((a,b)=>String(a.m.time||'').localeCompare(String(b.m.time||''))).forEach(x=>{const m=x.m;
    ev.push({t:'محاكاة',x:'🤖 <b>جلسة محاكاة بالذكاء الاصطناعي'+(m.n?' '+AR(m.n):'')+'</b>'+(m.time?' ('+E(m.time)+')':'')+(m.agenda?': '+E(m.agenda):'')+((m.proposed||[]).length?'<br><small>قرار مقترح (لم يُنفذ): '+E(m.proposed.map(p=>p.text).join(' ؛ '))+'</small>':'')});
    (m.executed||[]).forEach(x2=>ev.push({t:'اتنفذ',x:'✅ '+E(x2)}))});
   if(!ev.length)ev.push({t:'—',x:'مفيش أحداث مسجلة في المحاضر لهذا اليوم'});
   return `<div class="sec" style="margin-top:14px">📅 ${E(dname(d))}</div><div class="card item">`+ev.map(e=>`<p>${e.x}</p>`).join('')+`</div>`}).join('');
  return h},
 team(){const T=(state.meta.team||{}).value||null;const ag=T&&T.agents||{};const upd=T&&T.updated;
  const id=sub();const a=ALL.find(x=>x.k===id);
  if(a){const d=ag[a.k]||{};const ins=state.cmds.find(c=>c.kind==='command'&&c.ref==='agent:'+a.k&&c.line==='تعليمات');const msgs=state.cmds.filter(c=>c.kind==='message'&&c.ref==='agent:'+a.k);const wk=state.cmds.find(c=>c.kind==='command'&&c.ref==='agent:'+a.k&&c.line==='اشتغل');
   return `<div class="btns" style="margin-bottom:14px"><a class="btn" href="#team">→ كل الفريق</a></div>
   <div class="card" style="display:flex;gap:16px;align-items:center;border-color:${a.c}66"><div style="width:96px;height:96px;flex:none">${TEAM_SVG[a.k]}</div><div><h4 style="font-size:20px">${a.n} <span class="est">وكيل AI</span></h4><div style="color:${a.c};font-weight:700">${a.r}</div>${a.k==='nada'?'<div class="note">بتدير الوكلاء التسعة</div>':'<a class="note" href="#team/nada" style="color:var(--gold2)">بيتبع ندى (مديرة الفريق)</a>'}<div class="note">آخر تحديث: ${upd?fmtTime(upd):'لسه'} · ${TB(d.at?(d.at_date?adate(d.at_date)+' '+d.at:d.at):'')}</div></div></div>
   ${a.k==='nada'?'':`<div class="card" style="margin-top:14px;border-color:${a.c}66"><div class="row"><h4>زرار اشتغل</h4>${wk?badge(wk.status):''}</div><p>بيسجل أمر لـ${a.n} يولّد قايمة مهام لنفسه من مجاله ويبدأ ينفذها بالقواعد: بدون دفع، ومحاولة واحدة لكل خطوة.</p>${wk?`<div class="note">${wk.status==='sent'?'تم الإرسال':wk.status==='seen'?'اتشاف، التنفيذ بيبدأ':'اتنفذ'} · ${fmtTime(wk.created_at)}</div>`:''}<div class="btns"><button class="btn gold" id="tw" data-agent="${a.k}"${wk&&wk.status==='sent'?' disabled':''}>${wk&&wk.status==='sent'?'تم الإرسال':'اشتغل'}</button></div><div class="note">التنفيذ مبيبدأش فوري: الأمر بيوصل للمنسق في الـpoll (حوالي ١٠ دقايق) وهو اللي بيوجّه ${a.n}. الحالة هنا: تم الإرسال ثم اتشاف ثم اتنفذ. ${a.n} وكيل ذكاء اصطناعي.</div></div>`}
   <div class="sec">حالة ${a.n} دلوقتي (من آخر تقرير) ${AGB(a.k)}</div><div class="card"><p>${TB(AGS(a.k,a.n))}</p></div><div class="sec">بيعمل إيه دلوقتي</div><div class="card"><p>${TB(d.now||'مفيش تقرير متاح.')}</p></div>
   <div class="sec">ناتج النهاردة (حقيقي بس) <span class="c">${NCP((d.today||[]).length,'نتيجة','نتيجتين','نتايج','نتيجة')}</span></div><div class="card">${(d.today||[]).length?'<ul class="steps">'+d.today.map(x=>`<li>${TB(x)}</li>`).join('')+'</ul>':'<p>مفيش ناتج النهاردة.</p>'}</div>
   ${(d.steps||[]).length?`<div class="sec">سجل الخطوات <span class="c">${NCP(d.steps.length,'خطوة','خطوتين','خطوات','خطوة')}</span></div><div class="card"><ul class="steps">${d.steps.slice().reverse().map(x=>`<li>${TB(x.t)} <small class="note">${TB(x.at||'')}</small></li>`).join('')}</ul><div class="note">كل خطوة هنا جاية من تقرير حقيقي للوكيل بوقتها، ومفيش خطوة بتتسجل من غير تقرير.</div></div>`:''}
   <div class="sec">اللي قدامه <span class="c">${NCP((d.next||[]).length,'بند','بندين','بنود','بند')}</span></div><div class="card">${(d.next||[]).length?'<ul class="steps">'+d.next.map(x=>`<li>${TB(x)}</li>`).join('')+'</ul>':'<p>مفيش.</p>'}</div>
   ${(d.proposed||[]).length?`<div class="sec" style="color:var(--mut)">مقترح (لسه متنفذش ومش محسوب في التقدم) <span class="c">${NCP(d.proposed.length,'مقترح','مقترحين','مقترحات','مقترح')}</span></div><div class="card" style="opacity:.75;border-style:dashed"><ul class="steps">${d.proposed.map(x=>`<li>${TB(x)}</li>`).join('')}</ul></div>`:''}
   <div class="sec">اللي خلصه <span class="c">${NCP((d.done||[]).length,'بند','بندين','بنود','بند')}</span></div><div class="grid g2">${(d.done||[]).map(x=>`<div class="card"><p style="color:var(--text)">${TB(x.t)}</p><div class="note">${TB(x.at||'')}</div></div>`).join('')||'<div class="empty">مفيش سجل.</div>'}</div>
   ${(()=>{const P=meta('permissions');const g=P&&P.agents&&P.agents[a.k];if(!g)return '';const pr=g.preset&&P.presets[g.preset];const li=x=>`<li>${E(x)}</li>`;
    return `<div class="sec">الصلاحيات</div><div class="card"><p class="note">ملف صلاحيات مكتوب من التعليمات المحفوظة ودور الوكيل. هو توثيق وقواعد للوكيل، مش قفل تقني على الأدوات. القالب المقترح مش مفروض لحد ما بهجت يوافق.</p><p><b>الأدوات والمجال:</b> ${E(g.tools||'—')}</p>${pr?`<p><b>القالب المقترح:</b> ${E(pr.n)}</p><p><small>يقدر:</small></p><ul class="steps">${pr.can.map(li).join('')}</ul><p><small>ممنوع (القالب):</small></p><ul class="steps">${pr.cannot.map(li).join('')}</ul>`:'<p class="note">مفيش قالب مقترح لدور الوكيل ده لسه.</p>'}<p><small>ممنوع على كل الوكلاء (من التعليمات المحفوظة):</small></p><ul class="steps">${(P.common_cannot||[]).map(li).join('')}</ul>${P.security_review?`<p><small>مراجعة أمن لأي صلاحية جديدة (${E(P.security_review.status)}):</small></p><ul class="steps">${P.security_review.checks.map(li).join('')}</ul>`:''}${P.loop_prompt?`<p><small>${E(P.loop_prompt.title)} (${E(P.loop_prompt.status)}):</small></p><ul class="steps">${P.loop_prompt.phases.map(li).join('')}</ul>`:''}${(g.extra||[]).length?`<p><small>قواعد خاصة بالوكيل ده (من تعليماته):</small></p><ul class="steps">${g.extra.map(li).join('')}</ul>`:''}</div>`})()}
   <div class="sec">تعليمات الموظف</div><div class="card"><textarea id="ti" style="min-height:190px">${E(ins?ins.body.replace(/^تعليمات: /,''):(d.instr||''))}</textarea><div class="btns"><button class="btn gold" id="tis" data-agent="${a.k}">حفظ التعليمات</button></div>
   <div class="note">${ins?(ins.status==='sent'?'محفوظ في النظام، لسه ما اتبلغش للوكيل':ins.status==='seen'?'محفوظ واتشاف عند المنسّقة، بيتبلغ للوكيل':'اتبلغ للوكيل'):'النص ده التعليمات الحالية مبدئيا من القواعد الفعلية. لو عدّلت وحفظت هتتسجل.'}${ins?' · '+fmtTime(ins.created_at):''}</div>
   <div class="note">الحفظ بيسجل أمر برقم ${a.n} بيوصل للمنسّقة في الـpoll (حوالي ١٠ دقايق) وهي اللي تبلّغ الوكيل. الوكيل مش بيقرا الصفحة دي بنفسه.</div></div>
   <div class="sec">كلّم ${a.n}</div><div class="card"><textarea id="tm" placeholder="اكتب رسالتك لـ${a.n} بالعربي"></textarea><div class="btns"><button class="btn gold" id="ts" data-agent="${a.k}">ابعت</button></div>
   <div class="note">الرسالة بتتسجل هنا وبتوصل للمنسق (مش للوكيل مباشرة) وهو بيوجهها لـ${a.n}، في حدود ١٠ دقايق تقريبا. مفيش رد فوري. ${a.n} وكيل ذكاء اصطناعي مش موظف.</div></div>
   ${msgs.length?'<div class="sec">رسايلك</div><div class="grid g2">'+msgs.map(c=>`<div class="card"><div class="row"><h4>رسالة</h4>${badge(c.status)}</div><p>${E(c.body||'')}</p><div class="note">${fmtTime(c.created_at)}</div></div>`).join('')+'</div>':''}`}
  return `<div class="btns" style="margin-bottom:12px"><a class="btn gold" href="#motivate" onclick="setTimeout(()=>window.MOTGO(),50)">🔥 حفّز الشركة</a></div><div class="card" style="margin-bottom:16px"><p>الهيكل: ندى (سكرتيرة) فوق والحداشر تحتها. الفريق ده حداشر وكيل ذكاء اصطناعي (AI) بيشتغلوا لحساب بهجت، مش موظفين حقيقيين. الصور مرسومة. دوس على أي كارت تشوف بيعمل إيه ومحتاج إيه. البيانات من تقارير الوكلاء الفعلية، آخر تحديث: ${upd?fmtTime(upd):'لسه'}.</p></div>${(()=>{const a=MGR,d=ag.nada||{};return `<a href="#team/nada" class="card" style="display:flex;gap:16px;align-items:center;margin-bottom:16px;border-color:${a.c}88;text-decoration:none;color:inherit"><div style="width:104px;height:104px;flex:none">${TEAM_SVG.nada}</div><div><h4 style="font-size:19px">${a.n} <span class="est">وكيل AI</span></h4><div style="color:${a.c};font-weight:700;margin:4px 0">${a.r}</div><p class="sub" style="font-size:13px">${TB((d.now||a.d).slice(0,140))}</p><div class="note">${TB(d.at?(d.at_date?adate(d.at_date)+' '+d.at:d.at):'')} · التسعة بيتبعوها</div></div></a>`})()}<div class="grid g3">${TEAM.map(a=>{const d=ag[a.k]||{};return `<a href="#team/${a.k}" class="card" style="text-align:center;border-color:${a.c}66;text-decoration:none;color:inherit;display:block"><div style="width:110px;height:110px;margin:0 auto 10px">${TEAM_SVG[a.k]}</div><h4>${a.n} <span class="est">وكيل AI</span></h4><div style="color:${a.c};font-weight:700;margin:4px 0">${a.r}</div><p class="sub" style="font-size:13px">${TB((d.now||a.d).slice(0,95))}${(d.now||'').length>95?'…':''}</p>${(()=>{const tx=v=>typeof v==='string'?v:(v&&v.t)||'';const td=(d.today||[]).map(tx).filter(Boolean),nx=(d.next||[]).map(tx).filter(Boolean);const L=td.length?td:nx;return L.length?`<div style="text-align:right;font-size:12px;margin-top:6px"><b>${td.length?(d.at_date&&d.at_date!==new Date().toLocaleDateString('sv',{timeZone:'Africa/Cairo'})?'ماسك من تقرير '+adate(d.at_date):'ماسك دلوقتي'):'الجاي'}:</b><ul style="margin:4px 18px 0 0">${L.slice(0,3).map(x=>'<li>'+TB(x)+'</li>').join('')}</ul></div>`:'<div class="note">مفيش مهام متسجلة في تقريره</div>'})()}<div class="note"><b>آخر تقرير:</b> ${TB(d.at?(d.at_date?adate(d.at_date)+' '+d.at:'الساعة '+d.at):'مفيش')} ${AGB(a.k)}</div><div class="note"><b>شغال دلوقتي على:</b> ${TB(AGR(a.k).doing||'مفيش مهمة متسجلة')}</div><div class="note">بيتبع ندى</div></a>`}).join('')}</div>`}, projects(){const P=meta('projects')||{};const all=P.projects||[];const ideas=P.ideas||[];const stp=P.stopped||[];
  const ON={'بهجت':'عليك انت','وكيل':'على وكيل','الدنيا':'على ظروف خارجية','':'مفيش حاجة واقفة'};
  const bS=s=>{const M={'شغال':'#3ecf8e','واقف على بهجت':'#e0a03c','واقف على حد تاني':'#1a73e8','متجمّد':'#9aa0a6','خلص':'#2e7d32'};const c=M[s]||'#9aa0a6';return `<span class="est" style="color:${c};border-color:${c}">${E(s||'فكرة')}</span>`};
  const ev3=id=>{const L=meta('daily-log')||{};const o=[];(L.days||[]).forEach(d=>(d.ev||[]).forEach(e=>{if(e.p===id)o.push({d:d.d,t:e.t,who:e.who,on:e.on})}));o.sort((a,b)=>String(b.d).localeCompare(String(a.d)));return o.slice(0,3)};
  const evh=p=>{if(!p.id)return '';const L=ev3(p.id);if(!L.length)return '';return `<div style="margin-top:8px"><small><b>آخر الأحداث:</b></small><ul class="steps" style="margin:4px 18px 0 0">${L.map(e=>`<li><b>${E(adate(e.d))}:</b> ${E(e.t)}</li>`).join('')}</ul></div>`};
  const HL='<svg viewBox="110 130 800 560" width="150" height="105" role="img" aria-label="شعار حضارة" style="display:block;margin:0 auto 8px"><g stroke="#FFB93B" stroke-width="10" fill="none"><path d="M512 250L388 383L264 517L140 650M512 250L636 383L760 517L884 650M388 383L512 517L636 650M636 383L512 517L388 650M264 517L388 650M760 517L636 650"/></g><circle cx="512" cy="186" r="36" fill="none" stroke="#FFB93B" stroke-width="12"/><circle cx="512" cy="250" r="30" fill="#F4E9D3"/><g fill="#FFB93B"><circle cx="388" cy="383" r="26"/><circle cx="636" cy="383" r="26"/><circle cx="264" cy="517" r="26"/><circle cx="512" cy="517" r="26"/><circle cx="760" cy="517" r="26"/><circle cx="140" cy="650" r="26"/><circle cx="388" cy="650" r="26"/><circle cx="636" cy="650" r="26"/><circle cx="884" cy="650" r="26"/></g></svg>';
  const card=p=>p.brand?`<div class="card" style="background:${E(p.brand.teal)};border-color:${E(p.brand.amber)};color:${E(p.brand.cream)}">${HL}<div class="row"><h4 style="color:${E(p.brand.cream)}">${E(p.n)}</h4>${bS(p.st)}</div><p style="color:${E(p.brand.amber)};font-weight:700;margin:4px 0">${E(p.tagline||'')}</p>${p.what?`<p>${TB(p.what)}</p>`:''}<p><small>آخر خطوة:</small><br>${TB(p.last||'مفيش')}</p>${evh(p)}<p class="note" style="color:${E(p.brand.cream)}">مشروع بين بهجت وعمر</p></div>`:`<div class="card"><div class="row"><h4>${E(p.n)}</h4>${bS(p.st)}</div>${p.what?`<p class="sub" style="margin:2px 0 8px">${TB(p.what)}</p>`:''}<p><small>آخر خطوة:</small><br>${TB(p.last||'مفيش')}</p>${evh(p)}<p class="note">واقف على: ${E(ON[p.on]||p.on||'—')}${p.own?' · المسؤول: '+E(p.own):''}</p>${p.link?`<div class="btns"><a class="btn" target="_blank" rel="noopener" href="${E(p.link)}">افتح</a></div>`:''}</div>`;
  return `<div class="hero"><div><h2>المشاريع</h2><p>كل مشروع فاتح عندك دلوقتي، بحالته الحقيقية مش المتفائلة، ومرتّب باللي بيجيب فلوس أقرب. آخر تحديث: ${P.updated?fmtTime(P.updated):'لسه'}.</p><div class="btns"><a class="btn" href="#log">📖 السجل اليومي</a></div></div></div>
  <div class="sec">المشاريع <span class="c">${NCP(all.length,'مشروع','مشروعين','مشاريع','مشروع')}</span></div><div class="grid g2">${all.map(card).join('')||'<div class="empty">مفيش مشاريع مسجلة.</div>'}</div>
  <div class="sec">متوقف <span class="c">${NCP(stp.length,'مشروع','مشروعين','مشاريع','مشروع')}</span></div><div class="grid g2">${stp.map(card).join('')||'<div class="empty">مفيش مشاريع متوقفة.</div>'}</div>
  <div class="sec">أفكار لسه ما بدأتش <span class="c">${NCP(ideas.length,'فكرة','فكرتين','أفكار','فكرة')}</span></div><div class="grid g2">${ideas.map(card).join('')||'<div class="empty">مفيش أفكار مسجلة.</div>'}</div>
  <div class="card" style="margin-top:14px"><p class="note">الحالة بتتاخد من الشغل الحقيقي: مشروع عليه شغل مفتوح = شغال، ومشروع واقف على قرارك = واقف عليك. المسؤول المكتوب «مقترح» يعني ترشيح من المنسق مش تعيين رسمي. أي مشروع محتاج قرار منك هتلاقيه في تاب موافقات. الأحداث اللي تحت كل مشروع جاية من <a href="#log">السجل اليومي</a>.</p></div>`}, motivate(){const S=meta('motivate-session')||{lines:[]};const g=meta('goal')||{target:1000000,earned:0};const pct=Math.round((g.earned/g.target)*1000)/10;
  const open=pendingCount();const nm=k=>k==='nada'?MGR.n:((TEAM.find(t=>t.k===k)||{}).n||k);const col=k=>k==='nada'?MGR.c:((TEAM.find(t=>t.k===k)||{}).c||'#888');
  const all=[{k:'nada',t:`صباح الخير يا فريق. الصورة الحقيقية: الهدف ${money(g.target)} والدخل الفعلي لحد دلوقتي ${money(g.earned)} (${AR(pct)}٪). يعني لسه في أول الطريق ومفيش داعي نجمّل. قدام بهجت ${AR(open)} بند مستني قرار. كل واحد يقول وضعه الحقيقي وهيعمل إيه النهاردة.`}].concat(S.lines||[]).concat(S.close?[{k:'nada',t:S.close}]:[]);
  const n=Math.min(MOT.n,all.length);const done=n>=all.length;
  const msgs=all.slice(0,n).map(m=>`<div class="card" style="display:flex;gap:12px;align-items:flex-start;margin-bottom:10px;border-color:${col(m.k)}66"><div style="width:52px;height:52px;flex:none">${TEAM_SVG[m.k]||''}</div><div><b style="color:${col(m.k)}">${E(nm(m.k))}</b> <span class="est">وكيل AI</span><p style="margin-top:4px">${E(m.t)}</p></div></div>`).join('');
  return `<div class="hero"><div><h2>🔥 حفّز الشركة</h2><p>اجتماع تحفيزي مع الفريق، بيظهر خطوة خطوة. الأرقام والمهام من البيانات الحقيقية، والحوار نفسه تمثيل.</p><div class="btns"><button class="btn gold" onclick="window.MOTGO()">${n?'ابدأ من الأول':'ابدأ الاجتماع'}</button></div></div></div>
  <div class="note">🤖 <b>جلسة محاكاة بالذكاء الاصطناعي (تمثيل)</b>: الوكلاء مش بيتكلموا فعلا، والكلام مكتوب من تقاريرهم الحقيقية${S.at?' (آخر تجهيز: '+E(S.at)+')':''}. مفيش حاجة هنا اتنفذت، وأي دفع أو نشر باسمك بيتأكد معاك في الشات.</div>
  <div style="margin-top:12px">${msgs||'<div class="empty">دوس «ابدأ الاجتماع».</div>'}${n&&!done?'<div class="note">بيكتب...</div>':''}${done?'<div class="note">الاجتماع خلص وتسجل في المحاضر (جلسة محاكاة 19).</div>':''}</div>`}, escape(){const its=byKind('escape');
  const G={1:'١. حسابات جيميل (الأول)',2:'٢. الدومينات',3:'٣. الفلوس والعمل',4:'٤. أدوات التقنية',5:'٥. السوشيال'};
  const STEPS=['غيّر الباسورد','اعمل خروج من كل الأجهزة','راجع إيميل ورقم الاسترجاع','راجع التحقق بخطوتين (2FA)','راجع آخر نشاط','شيل أي جهاز أو تطبيق مش عارفه'];
  const ld=k=>{try{return JSON.parse(localStorage.getItem('esc:'+k)||'[]')}catch(e){return []}};
  let tot=0,dn=0;its.forEach(i=>{tot+=STEPS.length;dn+=ld(i.key).length});
  const blocks=[1,2,3,4,5].map(g=>{const l=its.filter(i=>((i.payload||{}).g||3)===g);if(!l.length)return '';
   return `<div class="sec">${G[g]} <span class="c">${NCP(l.length,'بند','بندين','بنود','بند')}</span></div><div class="grid g2">${l.map(i=>{const p=i.payload||{};const d=ld(i.key);
    return `<div class="card"><b>${E(i.title)}</b>${p.id?`<div class="note">${E(p.id)}</div>`:''}
    <div style="margin:10px 0">${i.link?`<a class="btn gold" target="_blank" rel="noopener" href="${E(i.link)}">${p.exact?'افتح صفحة الأمان':'افتح الموقع'}</a>`:'<span class="est">مفيش رابط</span>'}</div>
    ${p.note?`<div class="note">${E(p.note)}</div>`:''}
    ${STEPS.map((t,n)=>`<label style="display:flex;gap:10px;align-items:center;padding:6px 0;font-size:16px"><input type="checkbox" data-esc="${E(i.key)}" data-n="${n}" ${d.includes(n)?'checked':''} style="width:22px;height:22px"> ${E(t)}</label>`).join('')}</div>`}).join('')}</div>`}).join('');
  return `<div class="hero"><div><h2>خطة الهروب</h2><p>لو بعتّ «اهرب» ننفّذ الخطة دي. افتح كل حساب بالترتيب وعلّم كل خطوة بعد ما تخلصها. الباسوردات مش متخزنة هنا خالص.</p><p class="note">بعد ما تغيّر باسورد حساب، قولنا عشان نحدّث الخزنة برابط آمن، من غير ما تكتبه في الشات. العلامات بتتحفظ في المتصفح ده بس.</p></div></div>
  <div class="goal"><div class="bar"><i style="width:${tot?dn/tot*100:0}%"></i></div><div class="nums"><span><b>${AR(dn)}</b> من ${AR(tot)} خطوة خلصت</span></div></div>${blocks||'<div class="empty">القائمة لسه بتتحمل</div>'}`},

 blockedHtml(){const B=meta('blocked-on-you')||{items:[],resolved:[]};const rs=(B.resolved||[]).map(r=>r.k);
  const its=(B.items||[]).filter(i=>!rs.includes(i.k)&&!(i.dec&&cmdFor(i.dec,['approval','reject'])));
  const pend=k=>state.cmds.some(c=>c.ref==='blocked-done'&&c.body===k&&c.status==='sent');
  return `<div class="sec">📌 واقف عليك <span class="c">${NCP(its.length,'بند','بندين','بنود','بند')}</span></div><div class="note">كل بند هنا محتاج منك إنت شخصيا. افتح البند وهتلاقي الخطوات بالترتيب. الأوقات «تقديري». لما تخلص بند دوس «خلصتها» وهيتشال. بند القرار بيتشال لوحده لما تقرر في موافقات.</div>`+(its.map(i=>`<details class="card item" style="border-color:var(--gold)"><summary style="cursor:pointer"><b>${E(i.t)}</b> <span class="badge b-wait">${E(i.time||'')}</span>${bahgatOnly(i)?' <span class="badge" style="background:#fdecea;color:#b3261e">مستنية بهجت — مش من صلاحية المجلس</span>':''}${pend(i.k)?' <span class="badge b-wait">قيد الشطب</span>':''}</summary><p style="margin-top:8px"><small>ليه واقف عليك:</small><br>${E(i.why||'')}</p><p><small>الخطوات:</small></p><ol class="steps">${(i.steps||[]).map(x=>`<li>${E(x)}</li>`).join('')}</ol><p class="note">المسؤول عن الجاي بعدك: ${E(i.owner||'')}</p><div class="btns">${i.link?`<a class="btn" target="_blank" rel="noopener" href="${E(i.link)}">افتح الرابط</a>`:''}<button class="btn ok" onclick="window.BLK('${E(i.k)}')">خلصتها</button></div></details>`).join('')||'<div class="empty">مفيش حاجة واقفة عليك دلوقتي.</div>')},
 today(){
  const dec=byKind('decision').filter(d=>d.status==='open'&&!cmdFor(d.key,['approval','reject']));
  const mine=byKind('task_him').filter(t=>t.status==='open'&&!cmdFor(t.key,['task_done','task_help']));
  const run=byKind('task_us').filter(t=>['run','wait'].includes(t.status));
  const lines=byKind('line');
  return VIEWS.blockedHtml()+`<div class="hero"><div><h2>ماكينة المليون</h2><p>هنا كل حاجة قدامك: اللي مستني قرارك، اللي إنت عليك، واللي إحنا شغالين فيه. اتكلم معانا من تبويب أوامر.</p><div class="btns"><a class="btn gold" href="#motivate" onclick="setTimeout(()=>window.MOTGO(),50)">🔥 حفّز الشركة</a></div>${goalBlock()}</div>${LAMP}</div>
  <div class="grid g4 k"><div class="card kpi"><div class="v">${AR(dec.length)}</div><div class="l">قرارات مستنياك</div></div><div class="card kpi"><div class="v">${AR(mine.length)}</div><div class="l">مهام عليك</div></div><div class="card kpi"><div class="v">${AR(run.length)}</div><div class="l">شغال دلوقتي</div></div><div class="card kpi"><div class="v">${AR(lines.length)}</div><div class="l">خطوط شغل</div></div></div>
  ${viz()}<div class="sec">مستني موافقتك <span class="c">${NCP(dec.length,'قرار','قرارين','قرارات','قرار')}</span></div>
  <div class="grid g2">${dec.map(decisionCard).join('')||'<div class="empty">مفيش قرارات واقفة عليك دلوقتي</div>'}</div>
  ${byKind('input').filter(x=>x.status==='open'&&!cmdFor(x.key,['message'])).length?`<div class="sec">محتاجين منك بيانات</div><div class="grid g2">${byKind('input').filter(x=>x.status==='open'&&!cmdFor(x.key,['message'])).map(inputCard).join('')}</div>`:''}
  <div class="sec">مطلوب منك <span class="c">${NCP(mine.length,'مهمة','مهمتين','مهام','مهمة')}</span></div>
  <div class="grid g2">${mine.map(taskHim).join('')||'<div class="empty">مفيش مهام عليك دلوقتي</div>'}</div>
  <div class="sec">إحنا شغالين دلوقتي <span class="c">${NCP(run.length,'مهمة','مهمتين','مهام','مهمة')}</span></div>
  <div class="grid g2">${run.map(t=>itemCard(t)).join('')||'<div class="empty">مفيش حاجة شغالة مسجلة</div>'}</div>`},
 approvals(){
  const all=byKind('decision');
  const open=all.filter(d=>d.status==='open'&&!cmdFor(d.key,['approval','reject']));
  const pend=d=>{const c=cmdFor(d.key,['approval','reject']);const r=c?(c.reply||''):'';return /^(محتاج كلمتك|مستني سعرك)/.test(r)};
  const wait=all.filter(d=>!open.includes(d)&&pend(d));
  const rest=all.filter(d=>!open.includes(d)&&!wait.includes(d));
  return `<div class="note" style="margin:0 0 14px">كل فلوس أو نشر لازم يعدي من هنا بزرار موافق. الموافقة هنا على القرار نفسه، وأي دفع أو إعلان لايف بيتأكد معاك في الشات قبل التنفيذ.</div>
  <div class="sec">مستني كلمتك <span class="c">${NCP(wait.length,'بند','بندين','بنود','بند')}</span></div><div class="note">دول بهجت داس عليهم «موافق»، بس التنفيذ نفسه مستني كلمة منه: رقم، تأكيد، أو قرار إرسال. مفيش حاجة منهم اتنفذت.</div><div class="grid g2">${wait.map(decisionCard).join('')||'<div class="empty">مفيش حاجة مستنية كلمتك</div>'}</div>
  <div class="sec">مستنية قرارك <span class="c">${NCP(open.length,'قرار','قرارين','قرارات','قرار')}</span></div><div class="grid g2">${open.map(decisionCard).join('')||'<div class="empty">مفيش حاجة مستنية</div>'}</div>
  <div class="sec">محتاجين منك بيانات <span class="c">${NCP(byKind('input').filter(x=>x.status==='open'&&!cmdFor(x.key,['message'])).length,'بند','بندين','بنود','بند')}</span></div><div class="grid g2">${byKind('input').map(inputCard).join('')||'<div class="empty">مفيش</div>'}</div>
  <div class="sec">اتقرر قبل كده</div><div class="grid g2">${rest.map(decisionCard).join('')||'<div class="empty">لسه مفيش</div>'}</div>`},
 board(){
  const us=byKind('task_us'),him=byKind('task_him');
  return `<div class="two"><div class="col"><h3 class="ch">⚙ إحنا بنعمل</h3><div class="stack">${us.map(t=>itemCard(t)).join('')||'<div class="empty">لسه مفيش</div>'}</div></div>
  <div class="col him"><h3 class="ch">👤 إنت تعمل</h3><div class="stack">${him.map(taskHim).join('')||'<div class="empty">مفيش مهام عليك</div>'}</div></div></div>
  <div class="note">لما تخلص مهمة دوس خلصت، ولو واقف في حاجة دوس محتاج مساعدة. تحب تدينا أمر جديد روح تبويب أوامر.</div>`},
 lines(){const l=byKind('line');
  return `<div class="grid g2">${l.map(i=>{const p=i.payload||{};return itemCard(i,(p.next?`<div class="kv"><span>الخطوة الجاية</span><b>${E(p.next)}</b></div>`:'')+(p.blocker?`<div class="kv"><span>واقف على</span><b>${E(p.blocker)}</b></div>`:''))}).join('')||'<div class="empty">لسه مفيش خطوط</div>'}</div>`},
 jumia(){const F=(state.meta['jumia-feed']||{}).value||{};const P=F.products||[];
  const ST={qc:['مراجعة جودة (QC)','b-wait'],review:['قيد المراجعة','b-wait'],approved:['مقبول','b-done'],live:['لايف','b-done'],rejected:['مرفوض','b-block'],draft:['مسودة','b-pause'],blocked:['واقف','b-block']};
  const n=k=>P.filter(x=>x.status===k).length;
  const sum=P.length?`<div class="kv"><span>إجمالي</span><b>${AR(P.length)}</b></div><div class="kv"><span>قيد المراجعة</span><b>${AR(n('qc')+n('review'))}</b></div><div class="kv"><span>مقبول</span><b>${AR(n('approved'))}</b></div><div class="kv"><span>لايف</span><b>${AR(n('live'))}</b></div><div class="kv"><span>مرفوض</span><b>${AR(n('rejected'))}</b></div>`:'';
  const dash=v=>(v==null||v==='')?'<span class="note">لسه مش متاح</span>':E(String(v));
  const card=x=>{const st=ST[x.status]||[x.status||'—','b-pause'];
   return `<div class="card item"><div class="row"><h4>${E(x.name||x.sku||'منتج')}</h4><span class="badge ${st[1]}">${E(st[0])}</span></div>
   <div class="kv"><span>السعر</span><b>${x.price!=null&&x.price!==''?money(x.price)+(x.est?' (تقديري)':''):dash()}</b></div>
   <div class="kv"><span>الوزن</span><b>${dash(x.weight)}</b></div>
   <div class="kv"><span>مصدر الوزن</span><b>${dash(x.weight_source)}</b></div>
   <div class="kv"><span>المخزون</span><b>${dash(x.stock)}</b></div>
   <div class="kv"><span>الصور</span><b>${dash(x.images)}</b></div>
   <div class="kv"><span>الإعلانات</span><b>${dash(x.ads)}</b></div>
   ${x.note?`<p>${E(x.note)}</p>`:''}${x.link?`<div class="btns"><a class="btn" href="${E(x.link)}" target="_blank" rel="noopener">افتح على Jumia</a></div>`:''}</div>`};
  return `<div class="sec">🛒 منتجات Jumia <span class="c">${NCP(P.length,'منتج','منتجين','منتجات','منتج')}</span></div>
  <div class="note" style="margin:0 0 10px">${F.updated?'آخر تحديث من وكيل Jumia: '+E(F.updated)+'. ':''}${E(F.summary||'')} الحالة والأسعار من تقارير الوكيل، وأي إعلان أو إنفاق لسه "مقترح" لحد موافقتك.</div>
  ${sum?`<div class="card">${sum}</div>`:''}
  <div class="grid g3">${P.map(card).join('')||'<div class="empty">مستني قايمة المنتجات من وكيل Jumia (بتتحدث مع كل جولة).</div>'}</div>`},
 trade(){const pr=byKind('product');
  return VIEWS.jumia()+`<div class="sec">منتجات تانية</div>`+`<div class="note" style="margin:0 0 14px">الأرباح كلها تقديرية لحد ما يجي أوردر حقيقي. الأسعار والتكلفة من تقارير الفريق.</div>
  <div class="grid g3">${pr.map(i=>{const p=i.payload||{};return itemCard(i,['cost','price','commission','profit'].map(k=>p[k]!=null&&p[k]!==''?`<div class="kv"><span>${{cost:'التكلفة',price:'سعر البيع',commission:'عمولة المنصة',profit:'ربح الوحدة'}[k]}</span><b>${k==='commission'?E(p[k]):money(p[k])}${k==='profit'?est({estimate:1}):''}</b></div>`:'').join('')+(p.platform?`<div class="kv"><span>المنصة</span><b>${E(p.platform)}</b></div>`:''))}).join('')||'<div class="empty">لسه مفيش منتجات</div>'}</div>`},
 orders(){const o=byKind('order');
  return `<div class="grid g2">${o.map(i=>{const p=i.payload||{};return itemCard(i,(p.amount?`<div class="kv"><span>القيمة</span><b>${money(p.amount)}</b></div>`:'')+(p.ref?`<div class="kv"><span>رقم الأوردر</span><b>${E(p.ref)}</b></div>`:''))}).join('')||'<div class="empty">لسه مفيش أوردرات</div>'}</div>`},
 money(){const m=byKind('money');const g=meta('goal')||{target:1000000,earned:0};
  return `<div class="card"><h3>◎ التحدي</h3>${goalBlock()}</div>
  <div class="sec">حركة الفلوس</div>
  <div class="grid g2">${m.map(i=>{const p=i.payload||{};return `<div class="card item"><div class="row"><h4>${E(i.title)}</h4>${badge(i.status)}</div>${i.body?`<p>${E(i.body)}</p>`:''}<div class="kv"><span>${p.type==='income'?'دخل':p.type==='expense'?'مصروف':'رقم'}</span><b>${money(p.amount)}${est(p)}</b></div></div>`}).join('')||'<div class="empty">لسه مفيش حركة مسجلة</div>'}</div>`},
 commands(){
  const lines=byKind('line');
  const rows=state.cmds.map(c=>`<div class="card item"><div class="row"><h4>${E({command:'أمر',approval:'موافقة',reject:'رفض',task_done:'خلصت مهمة',task_help:'طلب مساعدة',message:'رسالة'}[c.kind]||c.kind)}${c.line?' · '+E(c.line):''}</h4>${badge(c.status)}</div>${c.body?`<p>${E(c.body)}</p>`:''}${c.ref?`<div class="note">${E((state.items.find(i=>i.key===c.ref)||{}).title||c.ref)}</div>`:''}<div class="note">${fmtTime(c.created_at)}${c.seen_at?' · اتشاف '+fmtTime(c.seen_at):''}${c.done_at?' · اتنفذ '+fmtTime(c.done_at):''}</div>${c.reply?`<div class="kv"><span>رد الفريق</span><b style="text-align:start">${E(c.reply)}</b></div>`:''}</div>`).join('');
  return `<div class="card"><h3>⌘ أمر جديد للفريق</h3><label>الخط</label><select id="cl"><option value="">عام</option>${lines.map(l=>`<option>${E(l.title)}</option>`).join('')}</select><label>الأمر</label><textarea id="ct" placeholder="اكتب اللي عايزه بالعربي"></textarea><div class="btns"><button class="btn gold" id="cs">ابعت</button></div>
  <div class="note">الأمر بيتسجل وبيتقرا من الفريق كل ١٠ دقايق تقريبا، مش لحظي. الحالة: اتبعت ثم اتشاف ثم اتنفذ. لو مستعجل ابعتلنا على واتساب. الأوامر هنا مفيهاش دفع ولا نشر، دول بس بزرار موافق.</div></div>
  <div class="sec">آخر الأوامر</div><div class="grid g2">${rows||'<div class="empty">لسه ما بعتش حاجة</div>'}</div>`}
};
const TITLES=Object.fromEntries(TABS.map(t=>[t[0],t[1]]));

let VC=null;
async function voiceStart(){
 const st=t=>{$('#mst').textContent=t},log=(w,t)=>{const l=$('#mlog');if(!t)return;l.textContent+=(l.textContent&&!l.textContent.endsWith('\n')?'':'')+w+': '+t+'\n'};
 try{
  st('بطلب التوكن...');
  const {data:ss}=await sb.auth.getSession();
  const r=await fetch(SB_URL+'/functions/v1/gemini-token',{method:'POST',headers:{Authorization:'Bearer '+ss.session.access_token,apikey:SB_KEY,'Content-Type':'application/json'},body:'{}'});
  const j=await r.json().catch(()=>({}));
  if(!r.ok||!j.token){st('ماقدرتش أبدأ: '+(j.error||r.status)+(j.detail?' ('+j.detail+')':''));return}
  st('بطلب الميكروفون...');
  const mic=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});
  const ac=new (window.AudioContext||window.webkitAudioContext)({sampleRate:16000});
  const out=new (window.AudioContext||window.webkitAudioContext)({sampleRate:24000});
  const ws=new WebSocket('wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token='+encodeURIComponent(j.token));
  VC={ws,mic,ac,out,t:0,q:[],buf:''};VC.pt=setInterval(voicePoll,5000);voicePoll();
  ws.onopen=()=>{ws.send(JSON.stringify({setup:{model:'models/'+j.model,generationConfig:{responseModalities:['AUDIO'],speechConfig:{languageCode:'ar-EG'}},systemInstruction:{parts:[{text:'انت قارئ صوتي بس، ذكاء اصطناعي. المستخدم بيتكلم عربي مصري بس، فأي نص ناسخه لازم يكون بالعربي. متردش من عندك على كلام المستخدم وفضّل ساكت. لما توصلك رسالة نصية تبدأ بـ اقرأ بالنص، اقراها بصوت واضح بالعامية المصرية بالنص بالظبط من غير أي إضافة. لو سألك حد قول إنك ذكاء اصطناعي والرد بييجي من المدير.'}]},inputAudioTranscription:{},outputAudioTranscription:{}}}))};
  ws.onmessage=async ev=>{let m;try{m=JSON.parse(ev.data instanceof Blob?await ev.data.text():ev.data)}catch(e){return}
   if(m.setupComplete){st('شغال. اتكلم، وبعدين استنى رد المدير (بياخد وقت).');const src=ac.createMediaStreamSource(mic);const pr=ac.createScriptProcessor(4096,1,1);pr.onaudioprocess=e=>{if(ws.readyState!==1||VC.reading)return;const f=e.inputBuffer.getChannelData(0),b=new Int16Array(f.length);for(let i=0;i<f.length;i++){b[i]=Math.max(-1,Math.min(1,f[i]))*32767}let s='',u=new Uint8Array(b.buffer);for(let i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);ws.send(JSON.stringify({realtimeInput:{audio:{data:btoa(s),mimeType:'audio/pcm;rate=16000'}}}))};src.connect(pr);pr.connect(ac.destination);VC.pr=pr}
   const sc=m.serverContent;if(!sc)return;
   if(sc.inputTranscription&&!VC.reading){VC.buf=(VC.buf||'')+sc.inputTranscription.text;clearTimeout(VC.ft);VC.ft=setTimeout(()=>voiceFlush(),3000)}
   if(sc.turnComplete&&VC.reading){VC.reading=false;setTimeout(()=>voiceNext(),300)}
   if(sc.interrupted){VC.t=0}
   const ps=VC.reading&&sc.modelTurn&&sc.modelTurn.parts||[];for(const p of ps){if(p.inlineData&&p.inlineData.data){const bin=atob(p.inlineData.data),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);const d=new Int16Array(u.buffer),f=new Float32Array(d.length);for(let i=0;i<d.length;i++)f[i]=d[i]/32768;const ab=out.createBuffer(1,f.length,24000);ab.copyToChannel(f,0);const bs=out.createBufferSource();bs.buffer=ab;bs.connect(out.destination);VC.t=Math.max(VC.t,out.currentTime);bs.start(VC.t);VC.t+=ab.duration}}
  };
  ws.onerror=()=>st('حصل خطأ في الاتصال');
  ws.onclose=()=>{st('المحادثة اتقفلت');voiceStop(true)};
  $('#mic').style.display='none';$('#micx').style.display='';
 }catch(e){st('ماقدرتش أبدأ: '+(e.name==='NotAllowedError'?'الميكروفون اتمنع':e.message));voiceStop(true)}
}

function arOk(t){const L=(String(t).match(/[A-Za-z\u00C0-\u024F\u0600-\u06FF]/g)||[]).length;if(L<2)return false;const A=(String(t).match(/[\u0600-\u06FF]/g)||[]).length;return A/L>=0.6}
async function voiceFlush(){if(!VC)return;const t=(VC.buf||'').trim();VC.buf='';if(t.length<2)return;
 const l=$('#mlog');if(!arOk(t)){l.textContent+='🎙 مش سامع كويس، اتكلم تاني بالعربي وبصوت أوضح (النص اللي طلع مش عربي فمبعتّوش).\n';const ms=$('#mst');if(ms)ms.textContent='مش سامع كويس، اتكلم تاني';return}
 l.textContent+='انت: '+t+'\n   ⏳ اتبعت للمدير، استنى الرد (بياخد وقت)\n';
 const {error}=await sb.from('ops_commands').insert({kind:'message',ref:'voice',body:t,line:'رسالة صوتية (نص مُلتقط)'});
 if(error){l.textContent+='   ⚠ ماوصلش: '+error.message+'\n'}}
async function voicePoll(){if(!VC)return;try{const {data}=await sb.from('ops_state').select('*').eq('key','voice_replies');
 const v=data&&data[0]&&data[0].value||{};const items=v.items||[];let sp=[];try{sp=JSON.parse(localStorage.getItem('voiceSpoken')||'[]')}catch(e){}
 for(const it of items){if(!it.id||sp.includes(it.id))continue;if(it.at&&Date.now()-new Date(it.at).getTime()>3600e3)continue;sp.push(it.id);VC.q.push(it)}
 localStorage.setItem('voiceSpoken',JSON.stringify(sp.slice(-100)));voiceNext()}catch(e){}}
function voiceNext(){if(!VC||VC.reading||!VC.q.length||VC.ws.readyState!==1)return;const it=VC.q.shift();VC.reading=true;
 const l=$('#mlog');if(l)l.textContent+='الرد من المدير: '+it.text+'\n';
 VC.ws.send(JSON.stringify({clientContent:{turns:[{role:'user',parts:[{text:'اقرأ بالنص بالظبط وبصوت واضح من غير أي إضافة: '+it.text}]}],turnComplete:true}}));
 clearTimeout(VC.rt);VC.rt=setTimeout(()=>{if(VC){VC.reading=false;voiceNext()}},60000)}
function voiceStop(quiet){if(VC){clearInterval(VC.pt);clearTimeout(VC.ft);clearTimeout(VC.rt);try{VC.ws.close()}catch(e){}try{VC.pr&&VC.pr.disconnect()}catch(e){}try{VC.mic.getTracks().forEach(t=>t.stop())}catch(e){}try{VC.ac.close();VC.out.close()}catch(e){}VC=null}
 const m=$('#mic'),x=$('#micx');if(m)m.style.display='';if(x)x.style.display='none';if(!quiet){const s=$('#mst');if(s)s.textContent='اتقفلت.'}}
async function send(kind,ref,body,line){
 const {error}=await sb.from('ops_commands').insert({kind,ref:ref||null,body:body||null,line:line||null});
 if(error){toast('ماوصلش: '+error.message);return false}
 toast('اتبعت. الفريق هيشوفه خلال دقايق.');await load();render();return true}
function confirmBox(title,text,ok,withNote){
 return new Promise(res=>{const m=$('#modal');m.hidden=false;
  m.innerHTML=`<div class="m"><h3>${E(title)}</h3><p>${E(text)}</p>${withNote?'<textarea id="mn" placeholder="ملاحظة (اختياري)" style="min-height:70px"></textarea>':''}<div class="btns"><button class="btn ok" id="my">${E(ok)}</button><button class="btn" id="mx">إلغاء</button></div></div>`;
  $('#my').onclick=()=>{const v=withNote?$('#mn').value:'';m.hidden=true;res({ok:true,note:v})};
  $('#mx').onclick=()=>{m.hidden=true;res({ok:false})}})}
function bind(){
 const out=$('#out');if(out)out.onclick=async()=>{await sb.auth.signOut();state.session=null;loginView()};
 document.querySelectorAll('[data-a]').forEach(b=>b.onclick=async()=>{
  const a=b.dataset.a,k=b.dataset.k,it=state.items.find(i=>i.key===k)||{};
  if(a==='details'){showDetails(it);return}
  if(a==='approve'){const r=await confirmBox('تأكيد الموافقة','هتوافق على: '+it.title+'. الموافقة دي على القرار بس، وأي دفع أو نشر لايف هيتأكد معاك في الشات قبل التنفيذ.','موافق',true);if(r.ok)await send('approval',k,r.note)}
  else if(a==='choose'){const v=b.dataset.v;const r=await confirmBox('تأكيد الاختيار','اختيارك: '+v+' ('+it.title+'). ده اختيار بس، وأي دفع أو نشر بيتأكد معاك في الشات.','تأكيد',true);if(r.ok)await send('approval',k,'اختار: '+v+(r.note?' | '+r.note:''))}
  else if(a==='submit'){const f=((it.payload||{}).fields)||[];const vals=f.map((x,n)=>{const el=document.querySelector(`[data-key="${k}"][data-f="${n}"]`);return [x.label,(el&&el.value||'').trim()]});
   if(vals.some(v=>!v[1])){toast('كمل كل الخانات الأول');return}
   await send('message',k,vals.map(v=>v[0]+': '+v[1]).join('\n'))}
  else if(a==='reject'){const r=await confirmBox('تأكيد الرفض','هترفض: '+it.title,'رفض',true);if(r.ok)await send('reject',k,r.note)}
  else if(a==='task_done'){const r=await confirmBox('خلصت؟','هنسجل إنك خلصت: '+it.title,'خلصت',true);if(r.ok)await send('task_done',k,r.note)}
  else if(a==='task_help'){const r=await confirmBox('محتاج مساعدة','اكتب لنا واقف فين','ابعت',true);if(r.ok)await send('task_help',k,r.note)}});
 const mic=$('#mic');if(mic){mic.onclick=voiceStart;$('#micx').onclick=()=>voiceStop()}
 const tis=$('#tis');if(tis)tis.onclick=async()=>{const t=$('#ti').value.trim();if(!t){toast('التعليمات فاضية');return}tis.disabled=true;const ok=await send('command','agent:'+tis.dataset.agent,'تعليمات: '+t,'تعليمات');if(!ok)tis.disabled=false};
 const tw=$('#tw');if(tw)tw.onclick=async()=>{const r=await confirmBox('اشتغل','هيتسجل أمر لـ'+TEAM.find(x=>x.k===tw.dataset.agent).n+' يولد مهام لنفسه وينفذها بدون دفع. التنفيذ بيبدأ بعد وصول الأمر (دقايق). تكمل؟','ابعت');if(!r.ok)return;tw.disabled=true;const ok=await send('command','agent:'+tw.dataset.agent,'اشتغل: ولّد قايمة مهام لنفسك من مجالك وابدأ نفّذها بدون دفع ومحاولة واحدة لكل خطوة','اشتغل');if(!ok)tw.disabled=false};
 const ts=$('#ts');if(ts)ts.onclick=async()=>{const t=$('#tm').value.trim();if(!t){toast('اكتب الرسالة الأول');return}ts.disabled=true;const ok=await send('message','agent:'+ts.dataset.agent,t,'الفريق');if(!ok)ts.disabled=false;else toast(AGS(ts.dataset.agent,(TEAM.find(x=>x.k===ts.dataset.agent)||{}).n||''))};
 const cs=$('#cs');if(cs)cs.onclick=async()=>{const t=$('#ct').value.trim();if(!t){toast('اكتب الأمر الأول');return}
  cs.disabled=true;const ok=await send('command',null,t,$('#cl').value);if(!ok)cs.disabled=false};
}
function bindEsc(){
 document.querySelectorAll('[data-esc]').forEach(c=>c.onchange=()=>{const k=c.dataset.esc,n=+c.dataset.n;let a;try{a=JSON.parse(localStorage.getItem('esc:'+k)||'[]')}catch(e){a=[]}a=a.filter(x=>x!==n);if(c.checked)a.push(n);localStorage.setItem('esc:'+k,JSON.stringify(a));render()});
}
VIEWS._team0=VIEWS.team;VIEWS.team=function(){const h=VIEWS._team0();if(sub())return h;const C=(state.meta.council||{}).value;if(!C||!(C.advisors||[]).length)return h;
 return h+`<div class="sec">المجلس الاستشاري <span class="c">${NCP(C.advisors.length,'مستشار','مستشارين','مستشارين','مستشار')}</span></div><div class="note">${E(C.appointed||'')} · منفصل عن الوكلاء الحداشر. ${E(C.label||'')} · كل دور هنا استشاري مش وكيل تنفيذي؛ الوكيل التنفيذي للقانون هو المستشار القانوني.</div><div class="grid g2">`+C.advisors.map(x=>`<div class="card"><div class="row"><h4>مستشار ${E(x.role)}</h4><span class="est">AI</span></div><p>${E(x.scope||'')}</p><div class="note">آخر رأي (${E(C.date||'')}): ${E(x.opinion)}</div></div>`).join('')+'</div>'};
window.DEC=async id=>{
 const D=(state.meta['decisions-log']||{}).value||{days:[]};let found=null;
 (D.days||[]).forEach(d=>(d.items||[]).forEach((x,ix)=>{if((x.id||(d.day+'-'+ix))===id)found=x}));
 if(!found){toast('مش لاقي القرار ده');return}
 const x=found;
 const r=await confirmBox('تنفيذ القرار','هنبعت للفريق ينفذ: '+x.text+' | المسؤول: '+(x.owner||'يتحدد')+'. أي دفع أو نشر أو إرسال باسمك بيتأكد معاك الأول.','ابعت التنفيذ',true);
 if(!r.ok)return;
 await send('command','decision:'+id,'نفّذ القرار: '+x.text+' | المسؤول: '+(x.owner||'يتحدد')+' | الموعد: '+(x.due||'—')+(r.note?' | '+r.note:''),'قرار')};
window.MEETNOW=()=>send('message','meeting-now',new Date().toLocaleDateString('sv',{timeZone:'Africa/Cairo'}),'اجتماع دلوقتي');
window.PLAN=()=>send('message','plan-approve',new Date().toLocaleDateString('sv',{timeZone:'Africa/Cairo'}),'خطة اليوم');
let MOT={n:0,t:null};
window.MOTGO=()=>{MOT.n=1;clearInterval(MOT.t);const tot=((meta('motivate-session')||{}).lines||[]).length+2;MOT.t=setInterval(()=>{if(route()!=='motivate'){clearInterval(MOT.t);return}MOT.n++;render();if(MOT.n>=tot)clearInterval(MOT.t)},3500);render()};
window.BLK=k=>send('message','blocked-done',k,'واقف عليك');
window.NTF=on=>send('message','notify',on?'on':'off','تنبيهات');
window.IMP=()=>send('message','improve10',new Date().toLocaleString('sv',{timeZone:'Africa/Cairo'}),'تحسينات');
function render(){if(VC&&route()!=='talk')voiceStop(true);const r=VIEWS[route()]?route():'today';const y=window.scrollY;$('#app').innerHTML=shell(VIEWS[r](),TITLES[r]);bind();bindEsc();window.scrollTo(0,y);cdStart();if(r==='game')loadGame();if(r==='n8n')n8nLoad()}

// ===== كلّم وكيل من داخل اللعبة (3D وبيكسل): نفس آلية كلّمني (صف في ops_commands + تحويل صوت لنص بـGemini) =====
const TK={rec:null};
async function talkInsert(row){const {error}=await sb.from('ops_commands').insert(row);if(error)return {ok:false,msg:error.message};try{await load()}catch(e){}return {ok:true}}
async function talkRecStart(cb){
 try{
  cb('بطلب التوكن...');
  const {data:ss}=await sb.auth.getSession();
  const r=await fetch(SB_URL+'/functions/v1/gemini-token',{method:'POST',headers:{Authorization:'Bearer '+ss.session.access_token,apikey:SB_KEY,'Content-Type':'application/json'},body:'{}'});
  const j=await r.json().catch(()=>({}));
  if(!r.ok||!j.token){cb('ماقدرتش أبدأ: '+(j.error||r.status));return null}
  cb('بطلب الميكروفون...');
  const mic=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});
  const ac=new (window.AudioContext||window.webkitAudioContext)({sampleRate:16000});
  const ws=new WebSocket('wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token='+encodeURIComponent(j.token));
  const c={buf:'',pr:null,closed:false};
  const close=()=>{c.closed=true;try{c.pr&&c.pr.disconnect()}catch(e){}try{mic.getTracks().forEach(t=>t.stop())}catch(e){}try{ac.close()}catch(e){}try{ws.close()}catch(e){}};
  ws.onopen=()=>{ws.send(JSON.stringify({setup:{model:'models/'+j.model,generationConfig:{responseModalities:['AUDIO'],speechConfig:{languageCode:'ar-EG'}},systemInstruction:{parts:[{text:'انت ناسخ صوتي بس، ذكاء اصطناعي. المستخدم بيتكلم عربي مصري بس، فأي نص ناسخه لازم يكون بالعربي. متردش على أي كلام وفضّل ساكت تمامًا.'}]},inputAudioTranscription:{}}}))};
  ws.onmessage=async ev=>{let m;try{m=JSON.parse(ev.data instanceof Blob?await ev.data.text():ev.data)}catch(e){return}
   if(m.setupComplete){const src=ac.createMediaStreamSource(mic);const pr=ac.createScriptProcessor(4096,1,1);pr.onaudioprocess=e=>{if(ws.readyState!==1||c.stopping)return;const f=e.inputBuffer.getChannelData(0),b=new Int16Array(f.length);for(let i=0;i<f.length;i++){b[i]=Math.max(-1,Math.min(1,f[i]))*32767}let s='',u=new Uint8Array(b.buffer);for(let i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);ws.send(JSON.stringify({realtimeInput:{audio:{data:btoa(s),mimeType:'audio/pcm;rate=16000'}}}))};src.connect(pr);pr.connect(ac.destination);c.pr=pr;cb('بيسجّل. اتكلم، ولما تخلص دوس "وقّف وابعت".')}
   const sc=m.serverContent;if(sc&&sc.inputTranscription)c.buf+=sc.inputTranscription.text};
  ws.onerror=()=>cb('حصل خطأ في الاتصال');
  c.finish=async()=>{c.stopping=true;try{ws.send(JSON.stringify({realtimeInput:{audioStreamEnd:true}}))}catch(e){}await new Promise(r=>setTimeout(r,3000));let t=c.buf.trim();close();if(t&&!arOk(t)){c.rejected=true;t=''}return t};
  c.cancel=close;
  return c;
 }catch(e){cb('ماقدرتش أبدأ: '+(e.name==='NotAllowedError'?'الميكروفون اتمنع':e.message));return null}}
window.OPSTALK={mount(el,defKey){
 const ag=[['nada',MGR.n+' (المديرة)']].concat(TEAM.map(a=>[a.k,a.n+': '+a.r]));
 const nm=k=>(ag.find(x=>x[0]===k)||[k,k])[1].split(':')[0].replace(' (المديرة)','');
 const replies=(((state.meta.voice_replies||{}).value||{}).items||[]).filter(i=>i.text&&(!i.at||Date.now()-new Date(i.at).getTime()<864e5)).slice(-3).reverse();
 el.innerHTML='<h3 style="margin:0 0 4px">💬 كلّم وكيل</h3><small>اكتب رسالة أو سجّل فويس نوت لأي وكيل. الرسالة بتتسجل في مركز القيادة وبتوصل للمدير الرئيسي اللي بيوصّلها للوكيل، والرد مش فوري (غالبًا من دقيقة لعدة دقايق). الفويس بيتحوّل لنص بواسطة Gemini (ذكاء اصطناعي) والصوت بيروح لجوجل علشان يتحوّل لنص. أي أمر فلوس أو نشر أو إرسال باسمك لازم موافقتك الصريحة في الشات.</small>'+
 '<div style="margin:8px 0"><select class="tk-a" style="font:600 13px Cairo,sans-serif;padding:4px 8px;border-radius:6px;width:100%">'+ag.map(x=>'<option value="'+E(x[0])+'"'+(x[0]===defKey?' selected':'')+'>'+E(x[1])+'</option>').join('')+'</select></div>'+
 '<textarea class="tk-t" rows="3" placeholder="اكتب رسالتك هنا" style="width:100%;box-sizing:border-box;font:600 13px Cairo,sans-serif;padding:6px 8px;border-radius:6px;border:1px solid #bbb"></textarea>'+
 '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0"><button class="tk-s" style="background:#1a73e8;color:#fff;border:0;border-radius:6px;padding:5px 14px;font:700 13px Cairo,sans-serif;cursor:pointer">إرسال ✉</button><button class="tk-r" style="background:#d93025;color:#fff;border:0;border-radius:6px;padding:5px 14px;font:700 13px Cairo,sans-serif;cursor:pointer">🎙 سجّل فويس نوت</button><button class="tk-x" style="display:none;background:#188038;color:#fff;border:0;border-radius:6px;padding:5px 14px;font:700 13px Cairo,sans-serif;cursor:pointer">⏹ وقّف وابعت</button></div>'+
 '<div class="tk-st" style="font-weight:700;font-size:13px;min-height:20px"></div>'+
 (replies.length?'<div style="margin-top:6px"><b>آخر ردود المدير:</b>'+replies.map(i=>'<div style="background:#f1f3f4;border-radius:6px;padding:4px 8px;margin:3px 0;font-size:12.5px">'+E(String(i.text).slice(0,400))+'</div>').join('')+'</div>':'');
 const q=c=>el.querySelector(c),st=t=>{q('.tk-st').textContent=t},sel=q('.tk-a'),ta=q('.tk-t'),bs=q('.tk-s'),br=q('.tk-r'),bx=q('.tk-x');
 ['keydown','keyup'].forEach(ev=>ta.addEventListener(ev,e=>e.stopPropagation()));
 const tm=()=>new Date().toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'});
 bs.onclick=async()=>{const t=ta.value.trim();if(!t){st('اكتب الرسالة الأول');return}bs.disabled=true;st('جاري الإرسال...');const k=sel.value;
  const r=await talkInsert({kind:'message',ref:'agent:'+k,body:t,line:'الفريق'});bs.disabled=false;
  if(r.ok){ta.value='';st('✔ اتبعت لـ'+nm(k)+' '+tm()+'. '+AGS(k,nm(k)))}else st('⚠ ماوصلش: '+r.msg)};
 br.onclick=async()=>{br.disabled=true;const k=sel.value;const c=await talkRecStart(st);if(!c){br.disabled=false;return}TK.rec=c;br.style.display='none';bx.style.display='';sel.disabled=true;
  bx.onclick=async()=>{bx.disabled=true;st('بيخلّص النص...');const t=await c.finish();TK.rec=null;bx.style.display='none';br.style.display='';br.disabled=false;bx.disabled=false;sel.disabled=false;
   if(t.length<2){st('مسمعتش كلام واضح. جرب تاني.');return}
   const r=await talkInsert({kind:'message',ref:'voice',body:'[موجّه إلى '+nm(k)+' (agent:'+k+')] '+t,line:'رسالة صوتية (نص مُلتقط) إلى '+nm(k)});
   if(r.ok){st('✔ الفويس نوت اتبعتت للمدير '+tm()+' (موجّهة لـ'+nm(k)+'). النص اللي اتلقط: «'+t.slice(0,200)+'». '+AGS(k,nm(k)))}else st('⚠ ماوصلش: '+r.msg)}}
}};
function loadGame(){window.OPSCTX={send,state,TEAM,MGR,byKind,meta,ST,E,AR,money,mmcls,load};let PXM=false;try{PXM=localStorage.getItem('ops-mode')==='pixel'}catch(e){}if(PXM){const gp=()=>window.OPSPIXEL.mount();if(window.OPSPIXEL)gp();else{const x=document.createElement('script');x.src='pixel.js?v=7';x.onload=gp;x.onerror=()=>{const l=document.querySelector('.gm-load');if(l)l.textContent='ملف لعبة البيكسل مش بيتحمل'};document.head.appendChild(x)}return}const go=()=>window.OPSGAME.mount();if(window.OPSGAME)go();else{const x=document.createElement('script');x.src='game.js?v=15';x.onload=go;x.onerror=()=>{const l=document.querySelector('.gm-load');if(l)l.textContent='ملف اللعبة مش بيتحمل'};document.head.appendChild(x)}}
let timer;
async function start(){await load();render();clearInterval(timer);timer=setInterval(async()=>{if(route()==='talk'||route()==='game'||VC||$('#modal').hidden===false||(document.activeElement&&['TEXTAREA','INPUT','SELECT'].includes(document.activeElement.tagName)))return;await load();render()},20000)}
window.addEventListener('hashchange',()=>{window.scrollTo(0,0);if(state.session)render()});
stars();
(async()=>{const {data}=await sb.auth.getSession();
 if(data.session&&(data.session.user.email||'').toLowerCase()===OWNER){state.session=data.session;start()}
 else{if(data.session)await sb.auth.signOut();loginView()}})();
;(function(){var o=VIEWS.meetings;VIEWS.meetings=function(){var h=o.apply(this,arguments);var M=(state.meta&&state.meta.mirsa&&state.meta.mirsa.value)||null;if(!M||!M.title)return h;var b='<div class="sec">🏛 '+E(M.title)+'</div><div class="card item">';if(M.sub)b+='<p class="note">'+E(M.sub)+'</p>';if(M.warn)b+='<p>'+TB(M.warn)+'</p>';(M.sections||[]).forEach(function(sc){b+='<div class="sec">'+E(sc.h)+'</div>';(sc.items||[]).forEach(function(x){b+='<p>'+TB(x)+'</p>'})});if(M.footer)b+='<p class="note">'+TB(M.footer)+'</p>';b+='</div>';var k=h.indexOf('كل الجلسات');if(k>-1){var j=h.lastIndexOf('<div class="sec">',k);if(j>-1)h=h.slice(0,j)+b+h.slice(j);else h+=b}else h+=b;return h};})();

// ===== المجلس الاستشاري: بانر + عدّاد + صفحة قرارات المجلس (البيانات من meta('council-mode') و meta('council-log')) =====
function councilMode(){const m=meta('council-mode')||{};let u=null;try{u=m.until?new Date(m.until):null}catch(e){u=null}
 const ok=!!(u&&!isNaN(u.getTime()));return {m,until:ok?u:null,active:!!(ok&&Date.now()<u.getTime())}}
function pad2(n){return String(n).padStart(2,'0')}
function h12(d){let h=d.getHours()%12;h=h||12;return h+':'+pad2(d.getMinutes())+' '+(d.getHours()<12?'ص':'م')}
function dayWord(d){const n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1);
 if(d.getFullYear()===t.getFullYear()&&d.getMonth()===t.getMonth()&&d.getDate()===t.getDate())return 'بكرة';
 if(d.getFullYear()===n.getFullYear()&&d.getMonth()===n.getMonth()&&d.getDate()===n.getDate())return 'النهاردة';
 return 'حتى '+d.getDate()+'/'+(d.getMonth()+1)}
function cdLeft(u){const d=Math.max(0,u-Date.now());return pad2(Math.floor(d/3600000))+':'+pad2(Math.floor(d%3600000/60000))+':'+pad2(Math.floor(d%60000/1000))}
function cbarHtml(){const c=councilMode();if(!c.active)return '';
 return `<div id="cbar" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:#0d1430;color:#e8c36a;border:1px solid #e8c36a55;border-radius:14px;padding:10px 14px;margin:0 0 12px;font-weight:700">
 <span>🏛 المجلس يدير — لحد ${dayWord(c.until)} ${h12(c.until)}</span>
 <span style="color:#2ee6c8">فاضل <b id="cd" style="font-variant-numeric:tabular-nums">${cdLeft(c.until)}</b></span>
 <a href="#council" style="margin-inline-start:auto;color:#2ee6c8;text-decoration:none;font-weight:700">قرارات المجلس ←</a></div>`}
function cdStart(){clearInterval(window.__cdT);
 const tick=()=>{const c=councilMode();const bar=document.getElementById('cbar');
  if(!c.active){if(bar)bar.style.display='none';clearInterval(window.__cdT);return}
  const a=document.getElementById('cd'),b=document.getElementById('cd2');
  if(a)a.textContent=cdLeft(c.until);if(b)b.textContent=cdLeft(c.until)};
 tick();window.__cdT=setInterval(tick,1000);
 if(!window.__rvBound){window.__rvBound=1;document.addEventListener('click',async e=>{
  const el=e.target&&e.target.closest?e.target.closest('[data-rv]'):null;if(!el)return;
  const id=el.getAttribute('data-rv'),t=el.getAttribute('data-rvt')||'';
  const ok=await confirmBox('ترجيع القرار','هيتبعت طلب رجوع القرار للمجلس وهيتنفذ في أول دورة. القرار: '+t,'رجّعه');
  if(ok)await send('council-revert',id,t)})}}
function bahgatOnly(i){try{const t=JSON.stringify(i||{});
 const comp=/(مسابقة|مسابقات|هاكاثون|hackathon|CXC|ITIDA|إيتيدا|جائزة|منحة|منح|تمويل|grant|مكسب|منصات بديلة)/i.test(t);
 const hard=/(فاتورة|اشتراك|شراء|توقيع|عقد|التزام مالي|رسوم|جنيه|دولار|ترخيص)/.test(t)||!!(i&&(i.amount||i.money||i.pay||i.payment));
 if(comp&&!hard)return false;
 if(hard)return true;
 if(/(دفع|مفيش رجوع|مش قابل للرجوع|حذف)/.test(t)&&!/(مفيش|من غير|بدون)\s*(أي\s*)?(دفع|فلوس)/.test(t))return true;
 return /(رسالة|إرسال|نشر|إعلان)/.test(t)}catch(e){return false}}
function councilView(){const c=councilMode();const L=meta('council-log')||{};const its=Array.isArray(L.items)?L.items:[];
 const st=x=>x==='executed'?['منفّذ','#0b7a4b','#e6f4ec']:x==='reverted'?['اترجع','#5f6368','#f1f3f4']:['متوقف','#b3261e','#fdecea'];
 const rvd=id=>state.cmds.some(x=>x.ref===id&&x.kind==='council-revert'&&x.status==='sent');
 const head=c.active?`<div class="sec">🏛 المجلس الاستشاري بيدير المركز مؤقتا</div>
  <div class="card" style="border-color:var(--gold)"><p style="margin:0 0 6px"><b>المجلس يدير لحد ${dayWord(c.until)} ${h12(c.until)}</b> — فاضل <b id="cd2" style="font-variant-numeric:tabular-nums">${cdLeft(c.until)}</b></p>
  <p style="margin:0;color:var(--mut);font-size:13px">كل قرار بياخده المجلس في المدة دي بيتسجل هنا: القرار، مين من الستة سانده، السبب في سطرين، وحالته. لو حابب ترجّع أي قرار دوس «رجّعه». البنود اللي فيها فلوس أو التزام مالي أو رسالة/نشر باسمك أو مفيش رجوع فيها المجلس ما بياخدهاش — بتفضل مستنياك إنت.</p></div>`
  :`<div class="sec">🏛 قرارات المجلس</div><div class="note">المجلس مش شغال دلوقتي (مدة الإدارة خلصت أو ما اشتغلتش). السجل تحت بيفضل زي ما هو.</div>`;
 const list=its.length?its.map(i=>{const [lbl,fg,bg]=st(i.status);const who=Array.isArray(i.who)?i.who:[];
  return `<div class="card item" style="border-color:${i.status==='held'?'#b3261e33':'#0b7a4b33'}">
  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b style="flex:1 1 220px">${E(i.decision||i.t||'')}</b>
   <span class="badge" style="background:${bg};color:${fg}">${lbl}</span>
   ${i.bahgatOnly?'<span class="badge" style="background:#fdecea;color:#b3261e">مستنية بهجت — مش من صلاحية المجلس</span>':''}
   ${rvd(i.id)?'<span class="badge b-wait">الرجوع مطلوب</span>':''}</div>
  <p style="margin:8px 0 4px"><small>سانده:</small> ${who.length?who.map(w=>`<span class="badge">${E(w)}</span>`).join(' '):'—'}</p>
  <p style="margin:0 0 4px"><small>السبب:</small><br>${E(i.reason||'—')}</p>
  <p style="margin:0;color:var(--mut);font-size:12px">${i.ref?'مرجع: '+E(i.ref)+' · ':''}${i.at?fmtTime(i.at):''}${i.by?' · القرار من: '+E(i.by):''}</p>
  ${i.status!=='reverted'?`<div class="btns" style="margin-top:8px"><button class="btn" data-rv="${E(i.id||'')}" data-rvt="${E(i.decision||i.t||'')}">رجّعه</button></div>`:''}</div>`}).join('')
  :`<div class="note">لسه مفيش قرارات مسجلة في المدة دي.</div>`;
 return head+list}


// ===== تاب الأتمتة n8n: بيقرا حالة n8n لايف من webhook الحالة (CORS مفتوح). لو القراية فشلت: «تعذر الاتصال بـn8n» ومفيش أرقام =====
const N8N_STATUS='https://ops-n8n.app.n8n.cloud/webhook/ops?mode=status';
const N8N_APP='https://ops-n8n.app.n8n.cloud';
function n8nView(){
 return `<div class="sec">⚙ الأتمتة n8n <span class="badge" id="n8n-badge" style="background:#f1f3f4;color:var(--mut)">بقرأ من n8n…</span></div>
 <div class="card"><p style="margin:0 0 8px">n8n Cloud بيدير أحداث المركز. الأرقام تحت بتتقري لايف من webhook الحالة بتاع n8n — مش محسوبة عندنا ولا مقدّرة. أي خانة من غير بيانات بتتعرض «—».</p>
 <div class="grid g3">
  <div class="card" style="text-align:center"><div class="note">حالة الاتصال</div><div id="n8n-active" style="font-weight:800;font-size:18px">—</div></div>
  <div class="card" style="text-align:center"><div class="note">آخر تشغيل</div><div id="n8n-last" style="font-weight:800;font-size:16px">—</div></div>
  <div class="card" style="text-align:center"><div class="note">أحداث مسجلة عند n8n</div><div id="n8n-count" style="font-weight:800;font-size:18px">—</div></div>
 </div>
 <div class="btns" style="margin-top:12px"><button class="btn" onclick="window.N8NLOAD&&window.N8NLOAD()">حدّث</button><a class="btn gold" href="${N8N_APP}" target="_blank" rel="noopener">افتح n8n ↗</a></div>
 <p class="note" style="margin-top:10px" id="n8n-when">بستنى رد n8n…</p></div>
 <div class="sec">آخر الأحداث</div><div id="n8n-events"><div class="note">بستنى رد n8n…</div></div>`}
async function n8nLoad(){
 const setT=(id,t)=>{const e=document.getElementById(id);if(e)e.textContent=t};
 const box=document.getElementById('n8n-events');const bd=document.getElementById('n8n-badge');
 const paint=(txt,bg,fg)=>{if(bd){bd.textContent=txt;bd.style.background=bg;bd.style.color=fg}};
 try{
  const r=await fetch(N8N_STATUS,{cache:'no-store'});
  if(!r.ok)throw new Error('HTTP '+r.status);
  const j=await r.json();
  const active=j.active===true;
  paint(active?'متصل':'واقف',active?'#e6f4ec':'#fdecea',active?'#0b7a4b':'#b3261e');
  setT('n8n-active',active?'متصل':'واقف');
  const ae=document.getElementById('n8n-active');if(ae)ae.style.color=active?'#0b7a4b':'#b3261e';
  setT('n8n-last',j.lastRun?fmtTime(j.lastRun):'مفيش تشغيل مسجل');
  setT('n8n-count',typeof j.count==='number'?AR(j.count):'—');
  setT('n8n-when','اتقريت من n8n: '+fmtTime(j.checkedAt||new Date().toISOString())+(j.workflow?' · الـworkflow: '+j.workflow:'')+(j.lastStatus?' · آخر نتيجة: '+j.lastStatus:''));
  const ev=Array.isArray(j.events)?j.events:[];
  if(box)box.innerHTML=ev.length?`<div class="card" style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:13px"><thead><tr><th style="text-align:right;padding:6px">الوقت</th><th style="text-align:right;padding:6px">المصدر</th><th style="text-align:right;padding:6px">الحدث</th><th style="text-align:right;padding:6px">ملاحظة</th></tr></thead><tbody>${ev.map(e=>`<tr><td style="padding:6px;border-top:1px solid #eee;white-space:nowrap">${E(e.at?fmtTime(e.at):'—')}</td><td style="padding:6px;border-top:1px solid #eee">${E(e.source||'—')}</td><td style="padding:6px;border-top:1px solid #eee">${E(e.event||'—')}</td><td style="padding:6px;border-top:1px solid #eee">${E(e.note||'—')}</td></tr>`).join('')}</tbody></table><p class="note" style="margin:8px 0 0">دي آخر ${AR(ev.length)} أحداث (n8n بيرجّع آخر ١٠ من ٥٠ متخزنين).</p></div>`
   :'<div class="note">الاتصال بـn8n شغال، بس مفيش أحداث متسجلة لسه.</div>';
 }catch(err){
  paint('واقف','#fdecea','#b3261e');
  setT('n8n-active','تعذر الاتصال بـn8n');
  setT('n8n-last','—');setT('n8n-count','—');
  setT('n8n-when','آخر محاولة: '+fmtTime(new Date().toISOString())+' — المحاولة فشلت');
  if(box)box.innerHTML='<div class="note" style="color:#b3261e">تعذر الاتصال بـn8n — مفيش أرقام معروضة.</div>';
 }}
window.N8NLOAD=n8nLoad;

// ===== v56: كل كارت في الموافقات له إجراء ظاهر =====
function _cs(c){const r=(c.reply||'').trim(),st=c.status||'';
 if(/^(تم:|شغل عندنا:)/.test(r)||st==='done')return ['تم','b-done'];
 if(/^(محتاج كلمتك:|مستني سعرك:)/.test(r))return ['محتاج حاجة','b-wait'];
 if(/^(مستحيل دلوقتي:|مرفوض)/.test(r))return ['مرفوض','b-block'];
 return ['جاري','b-wait']}
function _sh(t,n){t=String(t||'').replace(/\s+/g,' ').trim();return t.length>n?t.slice(0,n)+'…':t}
function _al(d){const p=d.payload||{};return _sh(p.cta||p.action||p.what||d.title,46)}
function _last(ref){const l=state.cmds.filter(c=>c.ref===ref);if(!l.length)return null;return l.slice().sort((a,b)=>String(b.created_at||'').localeCompare(String(a.created_at||'')))[0]}
function _res(c){const s=_cs(c);return '<div class="kv"><span>نتيجة الضغطة</span><b style="text-align:start"><span class="badge '+s[1]+'">'+s[0]+'</span> '+(c.reply?E(c.reply):'مستنية الفريق')+' <span class="note">· '+fmtTime(c.created_at)+'</span></b></div>'}
function _ask(k){return '<div class="btns"><button class="btn" data-a="ask" data-k="'+E(k)+'">❓ اسأل عن البند</button></div>'}
decisionCard=function(d){
 const c=cmdFor(d.key,['approval','reject']);const p=d.payload||{};const m=_last(d.key);
 const an=m&&c&&String(m.created_at||'')>=String(c.created_at||'')&&m.kind!=='approval'&&m.kind!=='reject';
 let acts='';
 if(d.status==='open'&&!c) acts='<div class="btns">'+((p.options&&p.options.length)?p.options.map(o=>'<button class="btn ok" data-a="choose" data-k="'+E(d.key)+'" data-v="'+E(o)+'">✅ اختار: '+E(_sh(o,30))+'</button>').join(''):'<button class="btn ok" data-a="approve" data-k="'+E(d.key)+'">✅ وافق: '+E(_al(d))+'</button>')+'<button class="btn no" data-a="reject" data-k="'+E(d.key)+'">✕ ارفض البند</button></div>';
 else if(c){const st=_cs(an?m:c)[0];
  if(st==='محتاج حاجة'&&!an){const pr=/^مستني سعرك:/.test(c.reply||'');
   acts='<label>'+(pr?'السعر اللي توافق عليه':'كلمتك في البند')+'</label><input data-ans="'+E(d.key)+'" placeholder="'+(pr?'اكتب الرقم بالجنيه':'اكتب قرارك أو التأكيد')+'" autocomplete="off"><div class="btns"><button class="btn gold" data-a="answer" data-k="'+E(d.key)+'">'+(pr?'سجّل السعر':'ابعت كلمتك')+'</button><button class="btn no" data-a="reject" data-k="'+E(d.key)+'">✕ اقفل البند</button></div>'}
  acts+=_res(an?m:c); if(!d.link)acts+=_ask(d.key)}
 else acts='<div class="note">البند مقفول، مفيش إجراء مطلوب منك.</div>'+(d.link?'':_ask(d.key));
 return '<div class="card item"><div class="row"><h4>'+E(d.title)+'</h4>'+(an?outBadge(m):(c?outBadge(c):badge(d.status)))+'</div>'+(d.body?'<p>'+E(d.body)+'</p>':'')+(p.amount?'<div class="kv"><span>المبلغ</span><b>'+money(p.amount)+est(p)+'</b></div>':'')+(p.what?'<div class="kv"><span>نوع القرار</span><b>'+E(p.what)+'</b></div>':'')+det(d)+cta(d,'افتح المكان')+acts+'</div>'};
inputCard=function(i){
 const c=cmdFor(i.key,['message']);const f=(i.payload&&i.payload.fields)||[];let acts='';
 if(i.status==='open'&&!c) acts=f.map((x,n)=>'<label>'+E(x.label)+'</label><input data-f="'+n+'" data-key="'+E(i.key)+'" '+(x.inputmode?'inputmode="'+E(x.inputmode)+'"':'')+' autocomplete="off">').join('')+'<div class="btns"><button class="btn gold" data-a="submit" data-k="'+E(i.key)+'">ابعت '+E(_sh(f.length?f[0].label:'البيانات',30))+'</button></div>';
 else if(c) acts=_res(c)+(i.link?'':_ask(i.key));
 else acts=_ask(i.key);
 return itemCard(i,acts).replace(/(<span class="badge b-open">)[^<]*/,'$1مستني بياناتك')};
const _ap0=VIEWS.approvals;
VIEWS.approvals=function(){return _ap0().replace('كل فلوس أو نشر لازم يعدي من هنا بزرار موافق','كل بند هنا فيه إجراء ظاهر: زرار مكتوب عليه بيعمل إيه، أو خانة تكتب فيها اللي ناقص، أو لينك يفتح المكان الصح').replace('دول بهجت داس عليهم «موافق»، بس التنفيذ نفسه مستني كلمة منه','دول داس عليهم «موافق»، والتنفيذ مستني كلمة منك')};
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-a="answer"],[data-a="ask"]');if(!b)return;
 const a=b.dataset.a,k=b.dataset.k,it=state.items.find(i=>i.key===k)||{};
 if(a==='answer'){const el=document.querySelector('[data-ans="'+k+'"]');const v=((el&&el.value)||'').trim();
  if(!v){toast('اكتب الحاجة الأول');return}
  const r=await confirmBox('تأكيد الإرسال','هيتسجل على البند: '+(it.title||k)+'\n\n'+v,'ابعت',false);if(r.ok)await send('message',k,v)}
 else{const r=await confirmBox('استفسار','هنبعت للفريق استفسار عن: '+(it.title||k),'ابعت',false);if(r.ok)await send('message',k,'استفسار عن البند')}});
try{render()}catch(e){}
// ===== نهاية v56 =====
// ===== v60: صفحة المطابع (مطابع التنفيذ الفوري) =====
const PRESSES=[
 {id:'printd',n:'Printd',tel:'01005333662',wa:'01005333662',
  prods:['كروت','فلاير','استيكر','فولدر','كارت ID','دفتر سلك','بوستر','بانر','رول أب','كنفاس'],
  kind:'ديجيتال ورق',hours:'سبت–خميس ١٠ص–٨م · الجمعة مقفول',where:'',note:'أوسع كتالوج'},
 {id:'gds',n:'GDS Xerox',tel:'01061118835',wa:'01061118835',
  prods:['تشطيب وتجليد','رول أب','فينيل على فوم','كتب','كروت ID'],
  kind:'تشطيب وتجليد',hours:'المواعيد تتأكد بالتليفون',where:'',note:''},
 {id:'sketch',n:'سكتش',tel:'01100966954',wa:'01014040166',
  prods:['ليزر','فوم','كنفاس','بوسترات','هندسي'],
  kind:'ليزر وفوم',hours:'٨ص–١٢ بالليل · الخميس لـ٨م · الجمعة من ٢م',where:'',note:'واتساب على ٠١٠١٤٠٤٠١٦٦'},
 {id:'pse',n:'Printshop Express',tel:'01000419194',wa:'01000419194',
  prods:['كروت','فولدر','بوستر','بانر','رول أب','PVC ID'],
  kind:'ديجيتال',hours:'',where:'الرحاب + جاردينيا',note:''},
 {id:'sky',n:'SKY for UV',tel:'01271119293',wa:'01271119293',
  prods:['مج','تيشيرت','بازل','دروع','كوستر'],
  kind:'سبليميشن وUV',hours:'٩ص–٥م',where:'البنفسج',note:''}
];
const PRESS_MSG=p=>'مساء الخير، أنا أحمد بهجت من ZoomCairo. محتاج أعرف من المنتجات دي إيه اللي تنفذه في أقل من ساعة من وصول الملف، وأقصى كمية في الساعة، وآخر ميعاد بتقبل فيه طلب: '+p.prods.join('، ');
const pressWa=p=>'https://wa.me/20'+String(p.wa).replace(/^0/,'')+'?text='+encodeURIComponent(PRESS_MSG(p));
VIEWS.printers=function(){
 const C=(meta('presses-confirm')||{}).value||{};
 const conf=id=>{const c=C[id];return c&&c.at?('<span class="badge b-done">'+E(c.at)+'</span>'+(c.note?' <small>'+E(c.note)+'</small>':'')):'<span class="note">لسه — يتسجل بعد مكالمة التليفون</span>'};
 const rows=PRESSES.map(p=>'<tr>'+
   '<td><b>'+E(p.n)+'</b><br><small>'+E(p.kind)+(p.where?' · '+E(p.where):'')+'</small></td>'+
   '<td>'+p.prods.map(x=>'<span class="est" style="margin:2px">'+E(x)+'</span>').join(' ')+'</td>'+
   '<td><a href="tel:'+E(p.tel)+'" style="direction:ltr;display:inline-block">'+E(p.tel)+'</a>'+(p.wa!==p.tel?'<br><small>واتساب: '+E(p.wa)+'</small>':'')+'</td>'+
   '<td><a class="btn gold" target="_blank" rel="noopener" href="'+pressWa(p)+'">واتساب جاهز ↗</a></td>'+
   '<td>'+conf(p.id)+'</td></tr>').join('');
 return '<div class="hero"><div><h2>المطابع — التنفيذ الفوري</h2><p>مطابع بنتعامل معاها، وكل واحدة بنوع شغل مختلف. زرار الواتساب بيفتح المحادثة برسالة جاهزة فيها المنتجات وسؤال التنفيذ في أقل من ساعة. عمود «آخر تأكيد» بيفضل فاضي لحد ما نتأكد بالتليفون — مفيش مواعيد أو أسعار مكتوبة من غير تأكيد.</p></div></div>'+
  '<div class="card" style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;text-align:right"><thead><tr><th>المطبعة</th><th>المنتجات</th><th>التليفون</th><th>واتساب</th><th>آخر تأكيد</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
  '<div class="sec">تفاصيل كل مطبعة</div><div class="grid g2">'+PRESSES.map(p=>'<div class="card item"><div class="row"><h4>'+E(p.n)+'</h4><span class="est">'+E(p.kind)+'</span></div>'+
   '<div class="kv"><span>المنتجات</span><b style="text-align:start">'+E(p.prods.join(' · '))+'</b></div>'+
   (p.hours?'<div class="kv"><span>المواعيد</span><b style="text-align:start">'+E(p.hours)+'</b></div>':'<div class="kv"><span>المواعيد</span><b style="text-align:start">تتأكد بالتليفون</b></div>')+
   (p.where?'<div class="kv"><span>المكان</span><b style="text-align:start">'+E(p.where)+'</b></div>':'')+
   '<div class="kv"><span>التليفون</span><b style="direction:ltr;text-align:start"><a href="tel:'+E(p.tel)+'">'+E(p.tel)+'</a></b></div>'+
   (p.wa!==p.tel?'<div class="kv"><span>واتساب</span><b style="direction:ltr;text-align:start"><a href="'+pressWa(p)+'" target="_blank" rel="noopener">'+E(p.wa)+'</a></b></div>':'')+
   (p.note?'<div class="note">'+E(p.note)+'</div>':'')+
   '<div class="kv"><span>آخر تأكيد</span><b style="text-align:start">'+conf(p.id)+'</b></div>'+
   '<div class="btns"><a class="btn gold" target="_blank" rel="noopener" href="'+pressWa(p)+'">ابعته واتساب ↗</a><a class="btn" href="tel:'+E(p.tel)+'">اتصل</a></div></div>').join('')+'</div>'+
  '<div class="note">الرسالة الجاهزة: «'+E(PRESS_MSG(PRESSES[0]).split(':')[0])+': …» + قايمة منتجات كل مطبعة. المصدر: أرقام ومنتجات اتجمعت في ١٩ ديسمبر ٢٠٢٦، ومحتاجة تأكيد بالتليفون قبل أي وعد لعميل.</div>';
};
if(!TABS.some(t=>t[0]==='printers')){
 const oi=TABS.findIndex(t=>t[0]==='orders');
 TABS.splice(oi>=0?oi+1:TABS.length,0,['printers','المطابع','🖨']);
 TITLES.printers='المطابع';
}
try{render()}catch(e){}
// ===== نهاية v60 =====
// ===== v61: غرفة العمليات =====
const ORS={running:['شغال','b-run'],waiting:['مستني','b-wait'],done:['خلص','b-done'],'blocked-on-user':['واقف عليك','b-block']};
const ORSTREAM={'ops-center':'مركز القيادة','zoomcairo':'ZoomCairo','email':'الإيميلات','jumia':'جوميا','jobs':'الوظايف','competitions':'المسابقات والتمويل','qessa':'قصة الدرس','seo':'السيو','reply-app':'تطبيق الرد','printers':'المطابع'};
let OPSR_T=null;
function orAll(){return Object.keys(state.meta).filter(k=>k.indexOf('activity:')===0).map(k=>(state.meta[k]||{}).value||{}).filter(e=>e&&e.ts).sort((a,b)=>String(b.ts).localeCompare(String(a.ts)))}
function orDay(ts){try{return new Date(ts).toLocaleDateString('sv',{timeZone:'Africa/Cairo'})}catch(e){return ''}}
function orCard(s,list){
 const e=list[0],st=ORS[e.status]||[e.status,'b-pause'];
 return '<div class="card item"><div class="row"><h4>'+E(ORSTREAM[s]||s)+'</h4><span class="badge '+st[1]+'">'+E(st[0])+'</span></div>'+
  '<p><b>'+E(e.action)+'</b>'+(e.note?'<br>'+E(e.note):'')+'</p>'+
  '<div class="note">آخر حركة: '+fmtTime(e.ts)+' · '+E(e.agent||'')+(e.link?' · <a href="'+E(e.link)+'">افتح</a>':'')+'</div>'+
  '<div class="sec" style="margin:8px 0 4px">آخر ٣ أحداث</div><ul class="steps" style="margin:0 18px 0 0">'+list.slice(0,3).map(x=>'<li>'+E(x.action)+' <small>· '+fmtTime(x.ts)+'</small></li>').join('')+'</ul></div>';
}
VIEWS.opsroom=function(){
 const evs=orAll();
 const today=new Date().toLocaleDateString('sv',{timeZone:'Africa/Cairo'});
 const tdy=evs.filter(e=>orDay(e.ts)===today);
 const byS={};evs.forEach(e=>{const s=e.stream||'عام';(byS[s]=byS[s]||[]).push(e)});
 const streams=Object.keys(byS).sort((a,b)=>String(byS[b][0].ts).localeCompare(String(byS[a][0].ts)));
 const blocked=streams.filter(s=>byS[s][0].status==='blocked-on-user');
 if(!OPSR_T)OPSR_T=setInterval(opsroomTick,60000);
 return '<div class="hero"><div><h2>غرفة العمليات</h2><p>كل شغلة بتحصل في المركز بتتكتب هنا: مين عملها، حالتها إيه، وآخر ٣ حركات. الصفحة بتحدّث نفسها كل ٦٠ ثانية. الحالات: شغال · مستني · خلص · واقف عليك.</p><div class="btns"><span class="est">آخر تحديث '+fmtTime(new Date().toISOString())+'</span></div></div></div>'+
  '<div class="sec">واقف عليك <span class="c">'+NCP(blocked.length,'بند','بندين','بنود','بند')+'</span></div>'+
  (blocked.length?'<div class="grid g2">'+blocked.map(s=>{const e=byS[s][0];return '<div class="card item" style="border-color:#b3261e55"><div class="row"><h4>'+E(ORSTREAM[s]||s)+'</h4><span class="badge b-block">واقف عليك</span></div><p><b>'+E(e.action)+'</b>'+(e.note?'<br>'+E(e.note):'')+'</p><div class="note">'+fmtTime(e.ts)+' · '+E(e.agent||'')+(e.link?' · <a href="'+E(e.link)+'">افتح</a>':'')+'</div></div>'}).join('')+'</div>':'<div class="card"><p class="note">مفيش حاجة واقفة عليك دلوقتي — كل الشغل ماشي أو مستني دوره.</p></div>')+
  '<div class="sec">الشغل الجاري <span class="c">'+NCP(streams.length,'شغلة','شغلتين','شغلات','شغلة')+'</span></div>'+
  (streams.length?'<div class="grid g2">'+streams.map(s=>orCard(s,byS[s])).join('')+'</div>':'<div class="card"><p class="note">مفيش أحداث متسجلة لسه.</p></div>')+
  '<div class="sec">تایملاین النهارده <span class="c">'+NCP(tdy.length,'حدث','حدثين','أحداث','حدث')+'</span></div>'+
  (tdy.length?'<div class="card"><ul class="steps" style="margin:0 18px 0 0">'+tdy.map(e=>{const st=ORS[e.status]||[e.status,'b-pause'];return '<li><b>'+fmtTime(e.ts)+'</b> · '+E(ORSTREAM[e.stream]||e.stream||'عام')+' — '+E(e.action)+' <span class="badge '+st[1]+'">'+E(st[0])+'</span>'+(e.note?' <small>'+E(e.note)+'</small>':'')+'</li>'}).join('')+'</ul></div>':'<div class="card"><p class="note">مفيش أحداث النهارده لسه.</p></div>');
};
function opsroomTick(){if(route()!=='opsroom'){if(OPSR_T){clearInterval(OPSR_T);OPSR_T=null}return}
 load().then(()=>{const y=window.scrollY;render();window.scrollTo(0,y)}).catch(()=>{})}
if(!TABS.some(t=>t[0]==='opsroom')){
 const oi=TABS.findIndex(t=>t[0]==='orders');
 TABS.splice(oi>=0?oi:TABS.length,0,['opsroom','غرفة العمليات','📡']);
 TITLES.opsroom='غرفة العمليات';
}
try{render()}catch(e){}
// ===== نهاية v61 =====
// ===== v63: عدّاد صادق (الكورة في ملعبه) + ترتيب أقسام + سجل =====
function lastAny(ref){const l=state.cmds.filter(c=>c.ref===ref);if(!l.length)return null;return l.slice().sort((a,b)=>String(b.created_at||'').localeCompare(String(a.created_at||'')))[0]}
function needsHim(c){const r=c?(c.reply||''):'';return /^(محتاج كلمتك|مستني سعرك|محتاج مراجعة النص|محتاج تأكيد المبلغ)/.test(r)}
function decClass(d){const last=lastAny(d.key);if(!last)return 'open';if(needsHim(last))return 'wait';return 'closed'}
function inpClass(i){const last=lastAny(i.key);if(!last)return 'open';if(needsHim(last))return 'wait';return 'closed'}
function apprCounts(){
 const dec=byKind('decision').map(decClass);
 const inp=byKind('input').map(inpClass);
 const wait=dec.filter(x=>x==='wait').length+inp.filter(x=>x==='wait').length;
 const open=dec.filter(x=>x==='open').length+inp.filter(x=>x==='open').length;
 return {wait,open,ball:wait+open};
}
pendingCount=function(){return apprCounts().ball};
VIEWS.approvals=function(){
 const decs=byKind('decision'),inps=byKind('input');
 const dWait=decs.filter(d=>decClass(d)==='wait'),dOpen=decs.filter(d=>decClass(d)==='open'),dClosed=decs.filter(d=>decClass(d)==='closed');
 const iWait=inps.filter(i=>inpClass(i)==='wait'),iOpen=inps.filter(i=>inpClass(i)==='open'),iClosed=inps.filter(i=>inpClass(i)==='closed');
 const log=dClosed.concat(iClosed).sort((a,b)=>String((lastAny(b.key)||{}).created_at||'').localeCompare(String((lastAny(a.key)||{}).created_at||'')));
 const logRow=d=>{const c=lastAny(d.key)||{};const r=(c.reply||'');
  const tag=c.kind==='reject'?'مرفوض':(/^(تم:|شغل عندنا:)/.test(r)?'اتنفذ':(c.kind==='approval'?'اتوافق':'اتقفل'));
  return '<div class="card item"><div class="row"><h4>'+E(d.title)+'</h4><span class="badge '+(tag==='مرفوض'?'b-block':'b-done')+'">'+E(tag)+'</span></div>'+
   '<div class="kv"><span>تاريخ القرار</span><b style="text-align:start">'+E(fmtTime(c.created_at))+'</b></div>'+
   (r?'<div class="note">'+E(r)+'</div>':'')+
   (d.link?'<div class="btns"><a class="btn" href="'+E(d.link)+'" target="_blank" rel="noopener">افتح المكان</a></div>':'')+'</div>'};
 return '<div class="note" style="margin:0 0 14px">البادج فوق = عدد البنود اللي الكورة في ملعبه: اللي مستني كلمتك + اللي مستني قرارك + اللي محتاجين منه بيانات. الموافقة على القرار مش إذن دفع أو نشر.</div>'+
  '<div class="sec">مستني كلمتك <span class="c">'+NCP(dWait.length,'بند','بندين','بنود','بند')+'</span></div><div class="note">دول آخر أمر عليهم بيقول إن التنفيذ مستني كلمة منك.</div><div class="grid g2">'+(dWait.map(decisionCard).join('')||'<div class="empty">مفيش</div>')+'</div>'+
  '<div class="sec">مستنية قرارك <span class="c">'+NCP(dOpen.length,'قرار','قرارين','قرارات','قرار')+'</span></div><div class="grid g2">'+(dOpen.map(decisionCard).join('')||'<div class="empty">مفيش قرار مفتوح</div>')+'</div>'+
  '<div class="sec">محتاجين منك بيانات <span class="c">'+NCP(iOpen.length+iWait.length,'بند','بندين','بنود','بند')+'</span></div><div class="grid g2">'+((iWait.concat(iOpen)).map(inputCard).join('')||'<div class="empty">مفيش</div>')+'</div>'+
  '<div class="sec">السجل — اتقرر قبل كده <span class="c">'+NCP(log.length,'قرار','قرارين','قرارات','قرار')+'</span></div><div class="note">كل قرار اتاخد بيفضل هنا بتاريخه وقراره، مش بيختفي.</div><div class="grid g2">'+(log.map(logRow).join('')||'<div class="empty">لسه مفيش قرارات مسجلة</div>')+'</div>';
};
try{render()}catch(e){}
// ===== نهاية v63 =====
// ===== v64: عادل — أدمن موقع ZoomCairo =====
const ADEL={k:'adel',n:'عادل',r:'أدمن موقع ZoomCairo',d:'موقع ZoomCairo: الصفحات، المحتوى، والتحديثات',c:'#0b7285',agent:'agent-01MA6MY9EYSYRR17FXVZKN2PNA'};
if(!TEAM.some(x=>x.k==='adel')){TEAM.push(ADEL);if(!ALL.some(x=>x.k==='adel'))ALL.push(ADEL)}
TEAM_SVG.adel='<span style="position:relative;display:block;width:100%;height:100%"><svg viewBox="0 0 100 100" style="width:100%;height:100%;border-radius:50%;display:block;box-sizing:border-box;border:2px solid rgba(46,230,200,.45);background:#070b1a"><circle cx="50" cy="50" r="49" fill="#070b1a"/><circle cx="50" cy="50" r="42" fill="none" stroke="#2ee6c8" stroke-opacity=".35" stroke-width="2"/><text x="50" y="60" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="28" fill="#2ee6c8">ZC</text></svg><span style="position:absolute;left:-2px;bottom:-2px;background:#070b1a;border:2px solid #2ee6c8;color:#2ee6c8;font:700 11px/1 Arial,sans-serif;border-radius:8px;padding:2px 6px">AI</span></span>';
try{render()}catch(e){}
// ===== نهاية v64 =====
// ===== v65: العدّاد = الكروت المرسومة فعلاً + مين ضغط الزرار =====
function _u65(a){const s={},o=[];(a||[]).forEach(x=>{const k=x&&x.key;if(k&&!s[k]){s[k]=1;o.push(x)}});return o}
function _decO65(){return _u65(byKind('decision')).filter(d=>decClass(d)==='open')}
function _decW65(){return _u65(byKind('decision')).filter(d=>decClass(d)==='wait')}
function _decC65(){return _u65(byKind('decision')).filter(d=>decClass(d)==='closed')}
function _inpO65(){return _u65(byKind('input')).filter(i=>inpClass(i)==='open')}
function _inpW65(){return _u65(byKind('input')).filter(i=>inpClass(i)==='wait')}
function _inpC65(){return _u65(byKind('input')).filter(i=>inpClass(i)==='closed')}
function _cards65(list,fn){return (list||[]).map(fn).filter(s=>s&&String(s).trim())}
function clickerOf(c){if(!c)return '';if(c.clicked_by)return String(c.clicked_by);const m=/ضغط:\s*(.+)$/.exec(String(c.line||''));return m?m[1].trim():''}
function clicker(){const em=String((((state.session||{}).user)||{}).email||'').toLowerCase();const ua=navigator.userAgent||'';
 const dev=/iPhone|iPod/i.test(ua)?'آيفون':/iPad/i.test(ua)?'آيباد':/Android/i.test(ua)?'أندرويد':/Windows/i.test(ua)?'ويندوز':/Macintosh/i.test(ua)?'ماك':/Linux/i.test(ua)?'لينكس':'جهاز';
 const who=!em?'مش معروف':(em===String(OWNER).toLowerCase()?'بهجت':em);
 return who+' · '+dev}
const _res65=_res;
_res=function(c){const s=_res65(c);const by=clickerOf(c);return s+(by?'<div class="kv"><span>ضغط بواسطة</span><b style="text-align:start">'+E(by)+'</b></div>':'')};
load=async function(){
 try{
  const [a,b,c]=await Promise.all([sb.from('ops_items').select('*'),sb.from('ops_state').select('*'),sb.from('ops_commands').select('*').order('created_at',{ascending:false}).limit(300)]);
  if(a.error||b.error||c.error)throw (a.error||b.error||c.error);
  state.items=a.data;state.meta=Object.fromEntries(b.data.map(r=>[r.key,r]));state.cmds=c.data;state.ok=true;state.last=new Date();
 }catch(e){state.ok=false;console.warn(e)}
};
const _send65=send;
send=async function(kind,ref,body,line){
 const by=clicker();
 let r=await sb.from('ops_commands').insert({kind:kind,ref:ref||null,body:body||null,line:line||null,clicked_by:by});
 let e=r.error;
 if(e&&/clicked_by/i.test(String(e.message||''))){
  const l2=(line?line+' · ':'')+'ضغط: '+by;
  r=await sb.from('ops_commands').insert({kind:kind,ref:ref||null,body:body||null,line:l2});
  e=r.error;if(!e)toast('صاحب الضغطة اتسجل في خانة السطر — عمود clicked_by لسه مش متضاف.');
 }
 if(e){toast('ماوصلش: '+e.message);return false}
 toast('اتبعت. الفريق هيشوفه خلال دقايق.');await load();render();return true};
pendingCount=function(){return _decO65().length+_decW65().length+_inpO65().length+_inpW65().length};
VIEWS.today=function(){
 const dOpen=_decO65(),dOpenC=_cards65(dOpen,decisionCard);
 const mine=_u65(byKind('task_him')).filter(t=>t.status==='open'&&!cmdFor(t.key,['task_done','task_help']));
 const run=_u65(byKind('task_us')).filter(t=>['run','wait'].includes(t.status));
 const lines=byKind('line');
 const inpC=_cards65(_inpO65(),inputCard);
 return VIEWS.blockedHtml()+`<div class="hero"><div><h2>ماكينة المليون</h2><p>هنا كل حاجة قدامك: اللي مستني قرارك، اللي إنت عليك، واللي إحنا شغالين فيه. اتكلم معانا من تبويب أوامر.</p><div class="btns"><a class="btn gold" href="#motivate" onclick="setTimeout(()=>window.MOTGO(),50)">🔥 حفّز الشركة</a></div>${goalBlock()}</div>${LAMP}</div>
  <div class="grid g4 k"><div class="card kpi"><div class="v">${AR(dOpenC.length)}</div><div class="l">قرارات مستنياك</div></div><div class="card kpi"><div class="v">${AR(mine.length)}</div><div class="l">مهام عليك</div></div><div class="card kpi"><div class="v">${AR(run.length)}</div><div class="l">شغال دلوقتي</div></div><div class="card kpi"><div class="v">${AR(lines.length)}</div><div class="l">خطوط شغل</div></div></div>
  ${viz()}<div class="sec">مستني موافقتك <span class="c">${NCP(dOpenC.length,'قرار','قرارين','قرارات','قرار')}</span></div>
  <div class="grid g2">${dOpenC.join('')||'<div class="empty">مفيش قرارات واقفة عليك دلوقتي</div>'}</div>
  ${inpC.length?`<div class="sec">محتاجين منك بيانات</div><div class="grid g2">${inpC.join('')}</div>`:''}
  <div class="sec">مطلوب منك <span class="c">${NCP(mine.length,'مهمة','مهمتين','مهام','مهمة')}</span></div>
  <div class="grid g2">${mine.map(taskHim).join('')||'<div class="empty">مفيش مهام عليك دلوقتي</div>'}</div>
  <div class="sec">إحنا شغالين دلوقتي <span class="c">${NCP(run.length,'مهمة','مهمتين','مهام','مهمة')}</span></div>
  <div class="grid g2">${run.map(t=>itemCard(t)).join('')||'<div class="empty">مفيش حاجة شغالة مسجلة</div>'}</div>`};
VIEWS.approvals=function(){
 const dW=_decW65(),dO=_decO65(),dC=_decC65(),iW=_inpW65(),iO=_inpO65(),iC=_inpC65();
 const dWC=_cards65(dW,decisionCard),dOC=_cards65(dO,decisionCard),iOC=_cards65(iW.concat(iO),inputCard);
 const log=dC.concat(iC).sort((a,b)=>String((lastAny(b.key)||{}).created_at||'').localeCompare(String((lastAny(a.key)||{}).created_at||'')));
 const logRow=d=>{const c=lastAny(d.key)||{};const r=(c.reply||'');
  const tag=c.kind==='reject'?'مرفوض':(/^(تم:|شغل عندنا:)/.test(r)?'اتنفذ':(c.kind==='approval'?'اتوافق':'اتقفل'));
  const by=clickerOf(c);
  return '<div class="card item"><div class="row"><h4>'+E(d.title)+'</h4><span class="badge '+(tag==='مرفوض'?'b-block':'b-done')+'">'+E(tag)+'</span></div>'+
   '<div class="kv"><span>تاريخ القرار</span><b style="text-align:start">'+E(fmtTime(c.created_at))+'</b></div>'+
   (by?'<div class="kv"><span>ضغط بواسطة</span><b style="text-align:start">'+E(by)+'</b></div>':'')+
   (r?'<div class="note">'+E(r)+'</div>':'')+
   (d.link?'<div class="btns"><a class="btn" href="'+E(d.link)+'" target="_blank" rel="noopener">افتح المكان</a></div>':'')+'</div>'};
 return '<div class="note" style="margin:0 0 14px">البادج فوق = عدد البنود اللي الكورة في ملعبه: اللي مستني كلمتك + اللي مستني قرارك + اللي محتاجين منه بيانات. وكل رقم في العنوان ده عدد الكروت اللي تحته بالظبط. الموافقة على القرار مش إذن دفع أو نشر.</div>'+
  '<div class="sec">مستني كلمتك <span class="c">'+NCP(dWC.length,'بند','بندين','بنود','بند')+'</span></div><div class="note">دول آخر أمر عليهم بيقول إن التنفيذ مستني كلمة منك.</div><div class="grid g2">'+(dWC.join('')||'<div class="empty">مفيش</div>')+'</div>'+
  '<div class="sec">مستنية قرارك <span class="c">'+NCP(dOC.length,'قرار','قرارين','قرارات','قرار')+'</span></div><div class="grid g2">'+(dOC.join('')||'<div class="empty">مفيش قرار مفتوح</div>')+'</div>'+
  '<div class="sec">محتاجين منك بيانات <span class="c">'+NCP(iOC.length,'بند','بندين','بنود','بند')+'</span></div><div class="grid g2">'+(iOC.join('')||'<div class="empty">مفيش</div>')+'</div>'+
  '<div class="sec">السجل — اتقرر قبل كده <span class="c">'+NCP(log.length,'قرار','قرارين','قرارات','قرار')+'</span></div><div class="note">كل قرار اتاخد بيفضل هنا بتاريخه وقراره، ومين ضغط الزرار.</div><div class="grid g2">'+(log.map(logRow).join('')||'<div class="empty">لسه مفيش قرارات مسجلة</div>')+'</div>';
};
try{render()}catch(e){}
// ===== نهاية v65 =====


// ===== v66: تاب الأخطاء =====
if(!TABS.some(t=>t[0]==='mistakes')){
 const mi=TABS.findIndex(t=>t[0]==='approvals');
 TABS.splice(mi>=0?mi+1:TABS.length,0,['mistakes','الأخطاء','⚠']);
 TITLES.mistakes='الأخطاء';
}
VIEWS.mistakes=function(){
 const D=meta('mistakes')||{items:[]};const L=(D.items||[]).slice().reverse();
 const row=m=>'<div class="card item"><div class="row"><h4>'+E(m.p||'')+'</h4><span class="badge">'+E(m.status||'')+'</span></div><p>'+E(m.text||'')+'</p><div class="kv"><span>التاريخ</span><b>'+E(m.d||'')+'</b></div>'+(m.penalty?'<div class="kv"><span>الجزاء</span><b>'+E(m.penalty)+'</b></div>':'')+(m.until?'<div class="kv"><span>ساري لحد</span><b>'+E(m.until)+'</b></div>':'')+'<div class="kv"><span>القرار</span><b>'+E(m.by||'')+'</b></div></div>';
 return '<div class="note">سجل الأخطاء والجزاءات — كل غلطة بتاريخها والجزاء اللي اتقرر وحالته. آخر تحديث: '+E(D.updated||'لسه')+'.</div>'+(L.length?L.map(row).join(''):'<div class="note">مفيش أخطاء مسجلة لحد دلوقتي.</div>');
};
try{render()}catch(e){}

// ===== v67: بادج الكارت من حالته هو، مش من نص الرد =====
function _stB67(s){s=String(s||'');
 if(s==='rejected')return '<span class="badge b-rejected">اترفض</span>';
 if(s==='done')return '<span class="badge b-done">خلص</span>';
 if(s==='approved')return '<span class="badge b-approved">اتوافق</span>';
 return ''}
const _dc67=decisionCard;
decisionCard=function(d){
 const out=_dc67(d);const b=_stB67(d&&d.status);
 if(!b)return out;
 return out.replace(/(<div class="row"><h4>[\s\S]*?<\/h4>)[\s\S]*?(<\/div>)/,'$1'+b+'$2')};
VIEWS.approvals=function(){
 const dW=_decW65(),dO=_decO65(),dC=_decC65(),iW=_inpW65(),iO=_inpO65(),iC=_inpC65();
 const dWC=_cards65(dW,decisionCard),dOC=_cards65(dO,decisionCard),iOC=_cards65(iW.concat(iO),inputCard);
 const log=dC.concat(iC).sort((a,b)=>String((lastAny(b.key)||{}).created_at||'').localeCompare(String((lastAny(a.key)||{}).created_at||'')));
 const logRow=d=>{const c=lastAny(d.key)||{};const r=(c.reply||'');const s=String(d.status||'');
  const tag=(s==='rejected')?'مرفوض':(s==='done')?'اتنفذ':(s==='approved')?'اتوافق':(c.kind==='reject'?'مرفوض':(/^(تم:|شغل عندنا:)/.test(r)?'اتنفذ':(c.kind==='approval'?'اتوافق':'اتقفل')));
  const by=clickerOf(c);
  return '<div class="card item"><div class="row"><h4>'+E(d.title)+'</h4><span class="badge '+(tag==='مرفوض'?'b-block':'b-done')+'">'+E(tag)+'</span></div>'+
   '<div class="kv"><span>تاريخ القرار</span><b style="text-align:start">'+E(fmtTime(c.created_at))+'</b></div>'+
   (by?'<div class="kv"><span>ضغط بواسطة</span><b style="text-align:start">'+E(by)+'</b></div>':'')+
   (r?'<div class="note">'+E(r)+'</div>':'')+
   (d.link?'<div class="btns"><a class="btn" href="'+E(d.link)+'" target="_blank" rel="noopener">افتح المكان</a></div>':'')+'</div>'};
 return '<div class="note" style="margin:0 0 14px">البادج فوق = عدد البنود اللي الكورة في ملعبه: اللي مستني كلمتك + اللي مستني قرارك + اللي محتاجين منه بيانات. وكل رقم في العنوان ده عدد الكروت اللي تحته بالظبط. بادج الكارت بياخد حالته من حالة البند نفسه (اترفض / خلص / اتوافق)، والنص اللي مكتوب في خانة الرد مش هو اللي بيحددها. الموافقة على القرار مش إذن دفع أو نشر.</div>'+
  '<div class="sec">مستني كلمتك <span class="c">'+NCP(dWC.length,'بند','بندين','بنود','بند')+'</span></div><div class="note">دول آخر أمر عليهم بيقول إن التنفيذ مستني كلمة منك.</div><div class="grid g2">'+(dWC.join('')||'<div class="empty">مفيش</div>')+'</div>'+
  '<div class="sec">مستنية قرارك <span class="c">'+NCP(dOC.length,'قرار','قرارين','قرارات','قرار')+'</span></div><div class="grid g2">'+(dOC.join('')||'<div class="empty">مفيش قرار مفتوح</div>')+'</div>'+
  '<div class="sec">محتاجين منك بيانات <span class="c">'+NCP(iOC.length,'بند','بندين','بنود','بند')+'</span></div><div class="grid g2">'+(iOC.join('')||'<div class="empty">مفيش</div>')+'</div>'+
  '<div class="sec">السجل — اتقرر قبل كده <span class="c">'+NCP(log.length,'قرار','قرارين','قرارات','قرار')+'</span></div><div class="note">كل قرار اتاخد بيفضل هنا بتاريخه وقراره، ومين ضغط الزرار.</div><div class="grid g2">'+(log.map(logRow).join('')||'<div class="empty">لسه مفيش قرارات مسجلة</div>')+'</div>';
};
try{render()}catch(e){}
// ===== نهاية v67 =====


// ===== v68: الحالة القاطعة من status + التقسيم يتبع نفس الحالة =====
_stB67=function(s){s=String(s||'');
 if(s==='rejected')return '<span class="badge b-rejected">اترفض</span>';
 if(s==='done')return '<span class="badge b-done">خلص</span>';
 return ''};
decClass=function(d){
 const st=String((d&&d.status)||'');const last=lastAny(d&&d.key);
 if(st==='rejected'||st==='done')return 'closed';
 if(last&&needsHim(last))return 'wait';
 if(st==='approved'||st==='closed')return 'closed';
 if(last)return 'closed';
 return 'open'};
inpClass=function(i){
 const st=String((i&&i.status)||'');const last=lastAny(i&&i.key);
 if(st==='rejected'||st==='done')return 'closed';
 if(last&&needsHim(last))return 'wait';
 if(last)return 'closed';
 return 'open'};
try{render()}catch(e){}
// ===== نهاية v68 =====


// ===== v69: عدّاد القايمة الجانبية = نفس تقسيم الصفحة، ومن غير تكرار =====
apprCounts=function(){
 const dec=_u65(byKind('decision')).map(decClass);
 const inp=_u65(byKind('input')).map(inpClass);
 const wait=dec.filter(x=>x==='wait').length+inp.filter(x=>x==='wait').length;
 const open=dec.filter(x=>x==='open').length+inp.filter(x=>x==='open').length;
 return {wait:wait,open:open,ball:wait+open}};
pendingCount=function(){return apprCounts().ball};
try{render()}catch(e){}
// ===== نهاية v69 =====


})();



