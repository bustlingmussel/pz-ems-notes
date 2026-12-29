(function(){
let box,list,search;
const expanded=new Set();
const monthNames=['January','February','March','April','May','June','July','August','September','October','November','December'];
function monthOf(p){const m=/^(\d{4})-(0[1-9]|1[0-2])-\d{2}/.exec(p.dt||'');return m?[m[1]+'-'+m[2],monthNames[+m[2]-1]+' '+m[1]]:['','No date']}
function groups(pts,query){
 const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean), out=new Map();
 for(const p of pts.filter(p=>p.ar).sort(byNew)){
  const [key,title]=monthOf(p), text=[plabel(p),title,(p.dt||'').slice(0,10)].join(' ').toLowerCase();
  if(!terms.every(t=>text.includes(t)))continue;
  if(!out.has(key))out.set(key,{title,patients:[]});
  out.get(key).patients.push(p);
 }
 return [...out].sort(([a],[b])=>b.localeCompare(a));
}
function row(p){const d=document.createElement('div');d.className='ar';
 const t=document.createElement('span');t.textContent=plabel(p);d.appendChild(t);
 const r=document.createElement('button');r.textContent='Restore';r.onclick=()=>{p.ar=false;S.cur=p.id;save();box.style.display='none';renderAll();$('msg').textContent='Restored '+plabel(p)+'.';setTimeout(()=>$('msg').textContent='',2500)};d.appendChild(r);
 const x=document.createElement('button');x.className='d';x.textContent='Delete';x.onclick=()=>{if(deletePatient(p))draw()};d.appendChild(x);
 return d}
function draw(){
 const searching=!!search.value.trim(), matches=groups(S.pts,search.value);
 list.replaceChildren();
 if(!matches.length){list.textContent=searching?'No matching archived patients.':'No archived patients.';return}
 for(const [key,g] of matches){
  const section=document.createElement('details'), title=document.createElement('summary');
  title.textContent=g.title+' ('+g.patients.length+')';section.appendChild(title);
  section.open=searching||expanded.has(key);
  section.ontoggle=()=>{if(!search.value.trim()&&section.isConnected){if(section.open)expanded.add(key);else expanded.delete(key)}};
  g.patients.forEach(p=>section.appendChild(row(p)));list.appendChild(section);
 }
}
function build(){
 const st=document.createElement('style');
 st.textContent='#aw{position:fixed;inset:0;z-index:9999;background:#121212;color:#e6e6e6;display:flex;flex-direction:column;font:14px/1.45 system-ui,sans-serif}#aw .hd{display:flex;justify-content:space-between;align-items:center;padding:8px 12px;border-bottom:1px solid #333}#aw .bd{flex:1;overflow:auto;padding:10px 12px 30px}#aw .search{padding:8px 12px}#aw details{padding:8px 0;border-bottom:1px solid #333}#aw .ar{display:flex;align-items:center;gap:6px;padding:8px 0;border-bottom:1px solid #262626}#aw .ar span{flex:1;min-width:0;word-break:break-word}';
 document.head.appendChild(st);
 box=document.createElement('div');box.id='aw';box.style.display='none';
 box.innerHTML='<div class="hd"><b>Archived patients</b><button id="awx">Close</button></div><div class="search"><input type="search" aria-label="Search archived patients" placeholder="Search by name or date"></div><div class="bd"></div>';
 document.body.appendChild(box);list=box.querySelector('.bd');search=box.querySelector('input');search.oninput=draw;
 box.querySelector('#awx').onclick=()=>{box.style.display='none'}}
window.openArchive=()=>{if(!box)build();draw();box.style.display='flex'};
})();
