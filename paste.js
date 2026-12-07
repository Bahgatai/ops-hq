/* paste.js - يعرض نص اللصق الكامل جوه كارت البند في تبويب «واقف عليك». لا يغيّر أي حرف. */
(function(){
  var SB_URL='https://vdfjwqpupnvplnszenfn.supabase.co';
  var SB_KEY='sb_publishable_XJAjrirx-qzebMEdhkV51w_eX3LBlwG';
  var MATCH=[{k:'itida-impact-proposal',m:'Impact Hackathon'},{k:'cxc-2027',m:'CXC 2027'}];
  var row=null, tries=0, timer=null;
  function txt(v){return String(v==null?'':v);}
  function copyText(s,btn){
    var done=function(ok){var o=btn.textContent;btn.textContent=ok?'اتنسخ ✓':'مقدرتش أنسخ';setTimeout(function(){btn.textContent=o;},1800);};
    try{
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(function(){done(true);},function(){fallback();});return;}
    }catch(e){}
    fallback();
    function fallback(){
      try{
        var ta=document.createElement('textarea');ta.value=s;ta.setAttribute('readonly','');
        ta.style.position='fixed';ta.style.top='-1000px';document.body.appendChild(ta);ta.select();
        var ok=document.execCommand('copy');document.body.removeChild(ta);done(ok);
      }catch(e){done(false);}
    }
  }
  function block(item,title){
    var wrap=document.createElement('div');
    wrap.setAttribute('data-paste','1');
    wrap.style.cssText='margin-top:10px;border:1px dashed var(--gold,#c9a227);border-radius:10px;padding:10px';
    var h=document.createElement('div');
    h.style.cssText='display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px';
    var lab=document.createElement('small');lab.textContent=title||'نص اللصق الكامل (زي ما هو، متغيرش ولا حرف)';
    var b=document.createElement('button');b.className='btn ok';b.type='button';b.textContent='انسخ النص كله';
    b.onclick=function(){copyText(txt(item.paste),b);};
    h.appendChild(lab);h.appendChild(b);
    var pre=document.createElement('pre');
    pre.dir='auto';pre.style.cssText='white-space:pre-wrap;word-break:break-word;max-height:320px;overflow:auto;font-size:12.5px;line-height:1.6;background:rgba(0,0,0,.18);padding:10px;border-radius:8px;margin:0;text-align:start';
    pre.textContent=txt(item.paste);
    wrap.appendChild(h);wrap.appendChild(pre);
    return wrap;
  }
  function items(){
    if(!row||!row.items)return [];
    return row.items;
  }
  function render(){
    var app=document.getElementById('app');if(!app)return;
    var dets=app.querySelectorAll('details');
    if(!dets.length)return;
    var its=items();if(!its.length)return;
    for(var i=0;i<MATCH.length;i++){
      var m=MATCH[i],it=null;
      for(var j=0;j<its.length;j++){if(its[j]&&txt(its[j].k)===m.k){it=its[j];break;}}
      if(!it||!txt(it.paste))continue;
      for(var d=0;d<dets.length;d++){
        var el=dets[d];
        if(el.querySelector('[data-paste]'))continue;
        var s=el.querySelector('summary');
        var head=s?s.textContent:el.textContent.slice(0,200);
        if(head.indexOf(m.m)>-1){
          var btns=el.querySelector('.btns');
          var blk=block(it,it.pasteTitle);
          if(btns&&btns.parentNode===el){el.insertBefore(blk,btns);}else{el.appendChild(blk);}
          break;
        }
      }
    }
  }
  function load(){
    if(row)return;
    try{
      var c=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,storageKey:'ops-hq-auth'}});
      c.from('ops_state').select('key,value').eq('key','blocked-on-you').then(function(r){
        if(r&&r.data&&r.data.length&&r.data[0]&&r.data[0].value){row=r.data[0].value;render();}
        else{retry();}
      },function(){retry();});
    }catch(e){retry();}
  }
  function retry(){if(tries++<240){setTimeout(load,5000);}}
  function kick(){clearTimeout(timer);timer=setTimeout(render,400);}
  function start(){
    load();
    var app=document.getElementById('app');
    if(app&&window.MutationObserver){new MutationObserver(kick).observe(app,{childList:true,subtree:true});}
    setInterval(function(){if(row)render();},4000);
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',start);}else{start();}
})();
