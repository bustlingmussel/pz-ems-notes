(function(){
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const inl=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
function md(t){const o=[];let ul=false;const cl=()=>{if(ul){o.push('</ul>');ul=false}};
 t.split('\n').forEach(l=>{let m;
  if(m=l.match(/^(#{1,3}) (.*)/)){cl();const n=m[1].length+1;o.push('<h'+n+'>'+inl(m[2])+'</h'+n+'>')}
  else if(m=l.match(/^(\s*)[-*] (.*)/)){if(!ul){o.push('<ul>');ul=true}o.push('<li'+(m[1].length?' class="in"':'')+'>'+inl(m[2])+'</li>')}
  else if(!l.trim())cl();
  else{cl();o.push('<p>'+inl(l)+'</p>')}});
 cl();return o.join('')}
const FILES=[['Changelog','CHANGELOG.md'],['Manifest','MANIFEST.md'],['Behavior','MANIFEST-behavior.md']],cache={};
let box,body,tabs,cur=0;
async function show(i){cur=i;[...tabs.children].forEach((b,j)=>b.className=j===i?'on':'');
 if(cache[i]===undefined){body.textContent='Loading...';try{const r=await fetch(FILES[i][1]);if(!r.ok)throw 0;cache[i]=md(await r.text())}catch(e){body.textContent='Could not load '+FILES[i][1]+'. Open it once while online and it will work offline too.';return}}
 if(cur===i){body.innerHTML=cache[i];body.scrollTop=0}}
function build(){
 const st=document.createElement('style');
 st.textContent='#vw{position:fixed;inset:0;z-index:9999;background:#121212;color:#e6e6e6;display:flex;flex-direction:column;font:14px/1.45 system-ui,sans-serif}#vw .hd{display:flex;gap:6px;padding:8px;border-bottom:1px solid #333;align-items:center}#vw .hd div{flex:1;display:flex;gap:6px}#vw button{padding:8px 12px;border:1px solid #444;border-radius:8px;background:#1e1e1e;color:#e6e6e6;font-size:14px}#vw button.on{background:#2d4f4f;border-color:#4fc3c3}#vw .bd{flex:1;overflow:auto;padding:10px 14px 30px}#vw h2{font-size:20px;margin:6px 0}#vw h3{font-size:17px;margin:18px 0 6px;color:#4fc3c3}#vw h4{font-size:15px;margin:14px 0 4px;color:#9ad}#vw p{margin:6px 0}#vw ul{margin:4px 0;padding-left:20px}#vw li{margin:3px 0}#vw li.in{margin-left:16px}#vw code{background:#222;padding:1px 4px;border-radius:4px;font-size:12.5px;word-break:break-word}';
 document.head.appendChild(st);
 box=document.createElement('div');box.id='vw';box.style.display='none';
 box.innerHTML='<div class="hd"><div></div><button id="vwx">Close</button></div><div class="bd"></div>';
 document.body.appendChild(box);
 tabs=box.querySelector('.hd div');body=box.querySelector('.bd');
 FILES.forEach((f,i)=>{const b=document.createElement('button');b.textContent=f[0];b.onclick=()=>show(i);tabs.appendChild(b)});
 box.querySelector('#vwx').onclick=()=>{box.style.display='none'}}
window.openViewer=()=>{if(!box)build();box.style.display='flex';show(cur)};
window._vmd=md;
})();
