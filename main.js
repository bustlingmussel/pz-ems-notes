function initCal(){
 $('recal').onclick=()=>{const b=$('calbox');b.style.display=b.style.display==='none'?'block':'none';$('calin').value=estGame()};
 $('calx').onclick=()=>{$('calbox').style.display='none'};
 $('calset').onclick=()=>{const v=$('calin').value,t=Date.parse(v+':00Z');if(!v||isNaN(t))return;const now=Date.now(),el=now-REF_REAL,k=(t-REF_GAME)/el;CAL={r:now,g:t,k:(el>=1800000&&k>=0.5&&k<=20)?k:(CAL.k||RATE)};try{localStorage.setItem('pzems_cal',JSON.stringify(CAL))}catch(e){}const pt=cur();pt.gdt=v;$('gdt').value=v;$('calbox').style.display='none';refreshOut();$('msg').textContent='Recalibrated. Rate: '+(CAL.k||RATE).toFixed(2)+' game min per real min.';setTimeout(()=>$('msg').textContent='',4000)};
 $('calrst').onclick=()=>{CAL={r:REF_REAL,g:REF_GAME};try{localStorage.removeItem('pzems_cal')}catch(e){}$('calin').value=estGame()};
}
function initMeds(){
 $('bt').innerHTML='<option value="">-</option>'+BLOOD.map(o=>'<option>'+o+'</option>').join('');$('bt').onchange=e=>{cur().bt=e.target.value;showBT();drawMeds();refreshOut()};
 const b=$('medbody');
 b.addEventListener('click',e=>{const x=e.target.closest('button[data-m]');if(!x)return;const m=cur().meds=cur().meds||{},id=x.dataset.m,it=MI[id],n=Math.max(0,Math.min(it.max||20,(m[id]||0)+(+x.dataset.d)));m[id]=n;x.parentNode.querySelector('input').value=it.lbl?it.lbl[n]:n;refreshOut()});
 b.addEventListener('change',e=>{const m=cur().meds=cur().meds||{},t=e.target;
  if(t.dataset.mc){m[t.dataset.mc]=t.checked;const s=t.closest('.mg').querySelector('select[data-mo="'+t.dataset.mc+'"]');if(s)s.style.display=t.checked?'':'none';refreshOut()}
  else if(t.dataset.mo){m[t.dataset.mo+'_o']=t.value;refreshOut()}});
}
$('sel').onchange=()=>{S.cur=$('sel').value;save();renderAll()};
$('new').onclick=()=>{const p=newPatient();S.pts.push(p);S.cur=p.id;save();renderAll();resetUI()};
let deletedPatient=null;
function deletePatient(p){
 if(!S.pts.includes(p)||!confirm('Delete '+plabel(p)+'? You can undo the most recent deletion from Tools until the app reloads.'))return false;
 let replacement=null;
 S.pts=S.pts.filter(q=>q!==p);
 if(!S.pts.some(q=>!q.ar)){replacement=newPatient();S.pts.push(replacement)}
 if(S.cur===p.id)S.cur=S.pts.filter(q=>!q.ar).sort(byNew)[0].id;
 save();renderAll();
 deletedPatient={patient:p,replacement,snapshot:replacement&&JSON.stringify(replacement)};
 $('undoDel').hidden=false;$('undoDel').disabled=false;
 $('msg').textContent='Patient deleted. Undo delete is in Tools.';
 return true;
}
$('del').onclick=()=>deletePatient(cur());
$('undoDel').onclick=()=>{
 if(!deletedPatient)return;
 const {patient:p,replacement,snapshot}=deletedPatient;deletedPatient=null;
 if(replacement&&JSON.stringify(replacement)===snapshot)S.pts=S.pts.filter(q=>q!==replacement);
 S.pts.push(p);
 if(!p.ar)S.cur=p.id;
 save();$('undoDel').hidden=true;$('undoDel').disabled=true;renderAll();
 $('msg').textContent='Restored '+plabel(p)+(p.ar?' to the archive.':'.');
};
$('reset').onclick=()=>{
 if(!confirm('Reset this patient? All injuries, text and vitals will be cleared.'))return;
 const p=cur(),n=newPatient();n.id=p.id;S.pts[S.pts.indexOf(p)]=n;save();renderAll();resetUI();
};
$('arch').onclick=()=>{const p=cur(),l=plabel(p);p.ar=true;if(!S.pts.some(q=>!q.ar))S.pts.push(newPatient());S.cur=S.pts.filter(q=>!q.ar).sort(byNew)[0].id;save();renderAll();$('msg').textContent='Archived '+l+'.';setTimeout(()=>$('msg').textContent='',2500)};
$('arcv').onclick=()=>{if(window.openArchive)return openArchive();const s=document.createElement('script');s.src='patients.js?v=1.9.7';s.onload=()=>openArchive();s.onerror=()=>{$('msg').textContent='Could not load the archive. Try again when online.'};document.head.appendChild(s)};
$('regen').onclick=()=>{refreshOut(true)};
[['name','name'],['dt','dt'],['gdt','gdt']].forEach(a=>$(a[0]).addEventListener('input',e=>{cur()[a[1]]=e.target.value;save();if(a[0]==='gdt')refreshOut();if(a[0]==='name'||a[0]==='dt'){const se=$('sel');const o=se.options[se.selectedIndex];if(o)o.textContent=plabel(cur())}}));
$('name').addEventListener('focus',()=>{if(!cur().name){$('name').value='';$('name').style.fontStyle=''}});$('name').addEventListener('blur',()=>nameShow(1));
[['pulse','pulse'],['hb','hb'],['bv','bv']].forEach(a=>$(a[0]).addEventListener('input',e=>{cur().v[a[1]]=e.target.value;save();refreshOut()}));
$('tx').addEventListener('input',e=>{const p=cur();if(!p.tE)(p.eb=p.eb||{}).tx=p.lg?p.lg.tx:null;p.tx=e.target.value;p.tE=true;showPend();save()});
$('cn').addEventListener('input',e=>{const p=cur();if(!p.cE)(p.eb=p.eb||{}).cn=p.lg?p.lg.cn:null;p.cn=e.target.value;p.cE=true;showPend();save()});
$('symbody').addEventListener('change',e=>{const k=e.target.dataset.sy;if(!k)return;symSet(cur(),k,e.target.checked);if(cur().au)cur().au[k]=false;refreshOut()});
$('ts').onchange=e=>{cur().ts=e.target.checked;refreshOut()};
$('don').onchange=e=>{cur().don=e.target.checked;refreshOut()};
$('am').onchange=e=>{cur().am=e.target.value;refreshOut()};
$('ho').onchange=e=>{cur().ho=e.target.value;refreshOut()};
const STEP={pulse:1,hb:0.1,bv:100,bps:2,bpd:2};
function setBP(){const s=$('bps').value.trim(),d=$('bpd').value.trim();cur().v.bp=(s||d)?(s||'-')+'/'+(d||'-'):'';save();refreshOut()}
$('bps').addEventListener('input',setBP);$('bpd').addEventListener('input',setBP);
document.querySelectorAll('[data-st]').forEach(b=>b.addEventListener('click',()=>{
 const k=b.dataset.st,inp=$(k),v=parseFloat(inp.value)||0;
 const n=Math.max(0,Math.round((v+(+b.dataset.d)*STEP[k])*10)/10);
 inp.value=n;if(k==='bps'||k==='bpd')setBP();else{cur().v[k]=String(n);refreshOut()}
}));
$('sp').addEventListener('input',e=>{const p=cur();if(!p.sE)(p.eb=p.eb||{}).sp=p.lg?p.lg.sp:null;p.sp=e.target.value;p.sE=true;showPend();save()});
async function copyText(t,label){
 let ok=false;
 try{await navigator.clipboard.writeText(t);ok=true}catch(e){}
 if(!ok){const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{ok=document.execCommand('copy')}catch(e){}ta.remove()}
 $('msg').textContent=ok?label+' copied to clipboard.':'Copy failed. Select the text manually.';
 setTimeout(()=>$('msg').textContent='',2500);
}
$('cptx').onclick=()=>copyText($('tx').value,'Treatment');
$('cpcn').onclick=()=>copyText($('cn').value,'Clinical notes');
$('cpsp').onclick=()=>copyText($('sp').value,'Medicine used');
$('ver').style.cssText='cursor:pointer;padding:12px 0';$('ver').onclick=()=>{if(window.openViewer)return openViewer();const s=document.createElement('script');s.src='viewer.js?v=1.9.5';s.onload=()=>openViewer();s.onerror=()=>{$('msg').textContent='Could not load the viewer. Try again when online.'};document.head.appendChild(s)};
initCal();initMeds();renderAll();try{save()}catch(e){}
$('bkx').onclick=()=>{if(!localStorage.getItem(KEY)){$('msg').textContent='Nothing to export yet.';return}const d=JSON.stringify({app:'pzems',data:localStorage.getItem(KEY),cal:localStorage.getItem('pzems_cal')});const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([d],{type:'application/json'}));a.download='pz-ems-backup.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);$('msg').textContent='Backup exported.';setTimeout(()=>$('msg').textContent='',2500)};
$('bkf').onchange=e=>{const inp=e.target,f=inp.files&&inp.files[0],M=t=>{$('msg').textContent=t};if(!f){M('No file selected.');return}M('Reading '+f.name+'...');const r=new FileReader();r.onerror=()=>{M('Could not read the file.');inp.value=''};r.onload=()=>{let o;try{o=JSON.parse(r.result)}catch(x){M('Not a valid backup file (not JSON).');inp.value='';return}if(!o||o.app!=='pzems'||typeof o.data!=='string'){M('Backup file has no patient data.');inp.value='';return}try{JSON.parse(o.data)}catch(x){M('Backup data is damaged.');inp.value='';return}inp.value='';if(!confirm('Replace all current patient records with this backup?')){M('Import cancelled.');return}try{localStorage.setItem(KEY,o.data);if(o.cal)localStorage.setItem('pzems_cal',o.cal)}catch(x){M('Could not save the backup.');return}location.reload()};r.readAsText(f)};
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
