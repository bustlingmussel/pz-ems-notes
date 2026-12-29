(function(){
let box,list;
function row(p){const d=document.createElement('div');d.className='ar';
 const t=document.createElement('span');t.textContent=plabel(p);d.appendChild(t);
 const r=document.createElement('button');r.textContent='Restore';r.onclick=()=>{p.ar=false;S.cur=p.id;save();box.style.display='none';renderAll();$('msg').textContent='Restored '+plabel(p)+'.';setTimeout(()=>$('msg').textContent='',2500)};d.appendChild(r);
 const x=document.createElement('button');x.className='d';x.textContent='Delete';x.onclick=()=>{if(!confirm('Delete this archived patient permanently?'))return;S.pts=S.pts.filter(q=>q!==p);save();arcN();draw()};d.appendChild(x);
 return d}
function draw(){list.innerHTML='';const a=S.pts.filter(p=>p.ar).sort(byNew);
 if(!a.length){list.textContent='No archived patients.';return}
 a.forEach(p=>list.appendChild(row(p)))}
function build(){
 const st=document.createElement('style');
 st.textContent='#aw{position:fixed;inset:0;z-index:9999;background:#121212;color:#e6e6e6;display:flex;flex-direction:column;font:14px/1.45 system-ui,sans-serif}#aw .hd{display:flex;justify-content:space-between;align-items:center;padding:8px 12px;border-bottom:1px solid #333}#aw .bd{flex:1;overflow:auto;padding:10px 12px 30px}#aw .ar{display:flex;align-items:center;gap:6px;padding:8px 0;border-bottom:1px solid #262626}#aw .ar span{flex:1;min-width:0;word-break:break-word}';
 document.head.appendChild(st);
 box=document.createElement('div');box.id='aw';box.style.display='none';
 box.innerHTML='<div class="hd"><b>Archived patients</b><button id="awx">Close</button></div><div class="bd"></div>';
 document.body.appendChild(box);list=box.querySelector('.bd');
 box.querySelector('#awx').onclick=()=>{box.style.display='none'}}
window.openArchive=()=>{if(!box)build();draw();box.style.display='flex'};
})();
