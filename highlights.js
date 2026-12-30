let WHY=null;
const WHYID={pulse:1,bps:1,bpd:1,hb:1,bv:1,bt:1,ts:1,don:1,am:1,ho:1,gdt:1,calset:1};
function whyOf(t){const x=t.closest&&t.closest('[data-st],[data-m],[data-mc],[data-mo],[data-sy],[data-k],[data-c],[id]');if(!x)return null;const d=x.dataset;
 if(d.st)return 'id:'+d.st;
 if(d.m)return 'm:'+d.m;if(d.mc)return 'mc:'+d.mc;if(d.mo)return 'mo:'+d.mo;
 if(d.sy)return 'sy:'+d.sy;
 if(d.k)return 'k:'+selPart+':'+d.k;if(d.c)return 'c:'+selPart+':'+d.c;
 return WHYID[x.id]?'id:'+(x.id==='calset'?'gdt':x.id):null}
['input','change','click'].forEach(ev=>document.addEventListener(ev,e=>{const w=whyOf(e.target);if(w){WHY=w;setTimeout(()=>{WHY=null},0)}},true));
function paintChg(){
 document.querySelectorAll('.chg').forEach(e=>e.classList.remove('chg'));
 const pt=cur(),FL={tx:'tE',sp:'sE',cn:'cE'},ks=new Set();
 Object.keys(FL).forEach(f=>{if(pt[FL[f]])((pt.pend&&pt.pend[f])||[]).forEach(k=>ks.add(k))});
 const lab=e=>{const c=e.closest('.grid>div');return e.closest('label')||(c?c.querySelector('label'):null)};
 const mark=e=>{if(!e)return;e.classList.add('chg');const l=lab(e);if(l)l.classList.add('chg')};
 ks.forEach(k=>{const p=k.split(':'),t=p[0],q=s=>document.querySelector(s);
  if(t==='id')mark($(p[1]));
  else if(t==='m'){const b=q('#medbody [data-m="'+p[1]+'"]');mark(b&&b.parentNode.querySelector('input'))}
  else if(t==='mc')mark(q('#medbody [data-mc="'+p[1]+'"]'));
  else if(t==='mo')mark(q('#medbody [data-mo="'+p[1]+'"]'));
  else if(t==='sy')mark(q('#symbody [data-sy="'+p[1]+'"]'));
  else if(t==='k'||t==='c'){const b=q('#body [data-id="'+p[1]+'"]');if(b)b.classList.add('chg');if(selPart===p[1])mark(q('#panel [data-'+t+'="'+p[2]+'"]'))}
 })}
function showPend(){const pt=cur(),FL={tx:'tE',sp:'sE',cn:'cE'};Object.keys(FL).forEach(f=>{$(f).classList.toggle('need',!!(pt[FL[f]]&&pt.pend&&(pt.pend[f]||[]).length))});paintChg()}
function refreshOut(force){
 const pt=cur();autoSym(pt);{let tk=false;const o=String(pt.v.bv)!=='5000',h=String(pt.v.hb)!=='15';if(pt.bvm===undefined)pt.bvm=o;else{if(o&&!pt.bvm)tk=true;pt.bvm=o}if(pt.hbm===undefined)pt.hbm=h;else{if(h&&!pt.hbm)tk=true;pt.hbm=h}if(tk){pt.ts=true;$('ts').checked=true}}const g=gen(pt);
 if(force){pt.tE=false;pt.sE=false;pt.cE=false}
 {const FL={tx:'tE',sp:'sE',cn:'cE'},lg=pt.lg||g,why=WHY||'x:other';pt.pend=pt.pend||{};pt.eb=pt.eb||{};
  Object.keys(FL).forEach(f=>{if(!pt[FL[f]]){pt[f]=g[f];pt.pend[f]=[]}else if(pt[f]===g[f]||pt.eb[f]===g[f])pt.pend[f]=[];else if(g[f]!==lg[f]){const l=pt.pend[f]=pt.pend[f]||[];if(!l.includes(why))l.push(why)}});
  pt.lg={tx:g.tx,sp:g.sp,cn:g.cn};WHY=null}
 $('cn').value=pt.cn||'';
 document.getElementById('tx').value=pt.tx;
 document.getElementById('sp').value=pt.sp;
 showPend();save();labelRefresh();
}
