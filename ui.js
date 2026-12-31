function drawSym(){const pt=cur();$('symbody').innerHTML=SY.map(a=>`<div><label class="chk"><input type="checkbox" data-sy="${a[0]}" ${symGet(pt,a[0])?'checked':''}>${a[1]}</label></div>`).join('');paintChg()}
function autoSym(pt){const m=pt.meds||{};let lac=false,leg=false,ch=false;PARTS.forEach(p=>{const e=eff(pt.parts[p.id]);if(e.laceration||e.abrasion)lac=true;if(e.fracture&&(p.base==='thigh'||p.base==='shin'||p.base==='foot'))leg=true});
 const T={unc:(+m.adren||0)>0,pain:(+m.pain||0)>0,bleed:lac,limp:leg,cough:(+m.cold||0)>0,fever:(+m.cold||0)>0,naus:(+m.lemon||0)>0},first=!pt.at,old=!!pt.lg;pt.at=pt.at||{};
 Object.keys(T).forEach(k=>{const t=k==='limp'?T[k]&&!symGet(pt,'unc'):T[k];
  if(first||(old&&pt.at[k]===undefined)){pt.at[k]=t;return}
  if(t&&!pt.at[k]){symSet(pt,k,true);(pt.au=pt.au||{})[k]=true;ch=true}
  else if(!t&&pt.at[k]&&pt.au&&pt.au[k]){if(symGet(pt,k)){symSet(pt,k,false);ch=true}pt.au[k]=false}
  pt.at[k]=t});
 const unc=symGet(pt,'unc'),X={xunc:unc,xamb:unc||(+m.adren||0)>0,xdon:!!pt.don,xrem:PARTS.some(p=>{const e=eff(pt.parts[p.id]);return e.bandageRem||e.sutureRem||(e.castRem&&castOK(p))}),xiv:(+m.ivabx||0)>=2};
 Object.keys(X).forEach(k=>{const was=pt.at[k];pt.at[k]=X[k];if(first||(old&&was===undefined)||!X[k]||was)return;
  if(k==='xunc'){if(symGet(pt,'limp')){symSet(pt,'limp',false);(pt.au=pt.au||{}).limp=false;ch=true}}
  else{const v={xamb:'amb',xdon:'walk',xrem:'fu',xiv:'fu'}[k];if(pt.am!==v){pt.am=v;$('am').value=v}}});
 if(ch)drawSym()}
function drawMeds(){
 const pt=cur(),m=pt.meds=pt.meds||{};if(m.adren===true)m.adren=1;
 const cell=it=>it.type==='dose'
  ?`<div><label class="f">${it.label}</label><div class="st"><button data-m="${it.id}" data-d="-1">&minus;</button><input readonly value="${it.lbl?it.lbl[m[it.id]||0]:(m[it.id]||0)}"><button data-m="${it.id}" data-d="1">+</button></div></div>`
  :`<div style="display:flex;align-items:center;gap:6px"><label class="chk" style="flex:1 1 auto;min-width:0"><input type="checkbox" data-mc="${it.id}" ${m[it.id]?'checked':''}>${it.label}</label>${it.opts?`<select data-mo="${it.id}" style="flex:0 0 64px;width:64px;padding:6px 2px;font-size:13px;${m[it.id]?'':'display:none'}">${optsOf(it,pt).map(o=>`<option ${optSel(it,m,pt)===o?'selected':''}>${o}</option>`).join('')}</select>`:''}</div>`;
 const was=[...document.querySelectorAll('#medbody details.msub')].map(d=>d.open);
 $('medbody').innerHTML=MEDS.map(g=>`<details class="msub" data-def="${g.collapsed?0:1}"${g.collapsed?'':' open'}><summary>${g.title}</summary><div style="height:6px"></div><div class="grid mg">${g.items.map(cell).join('')}</div></details>`).join('');
 document.querySelectorAll('#medbody details.msub').forEach((d,i)=>{if(i<was.length)d.open=was[i]});
 paintChg();
}
function showBT(){const v=cur().bt||'';$('btc').textContent=v?'Compatible: '+BT_OK[v].join(', '):''}
const COL={bruising:'#9c6fd6',abrasion:'#e6c35c',laceration:'#d32f2f',fracture:'#8fa3c0',burn:'#f07f1d',bullet:'#ff4fa3',glass:'#4fc3c3',infection:'#8bc34a',bandageRem:'#f0e6c8',sutureRem:'#5c6bc0',castRem:'#b08968'};
const PRI=['bullet','glass','laceration','fracture','burn','infection','abrasion','bruising','sutureRem','castRem','bandageRem'];
const WX={fracture:['castRem','bandageRem'],laceration:['sutureRem','bandageRem'],glass:['sutureRem','bandageRem'],bullet:['sutureRem','bandageRem'],abrasion:['bandageRem'],burn:['bandageRem']};
function drawBody(){
 const pt=cur();let h='';
 PARTS.forEach(p=>{
  const ef=eff(pt.parts[p.id]),act=INJ.filter(k=>ef[k]);
  const top=PRI.find(k=>ef[k]);
  const cls='bp'+(selPart===p.id?' sel':'');
  const fill=top?` style="fill:${COL[top]}55;stroke:${COL[top]}"`:'';
  if(p.sh==='e')h+=`<ellipse class="${cls}"${fill} data-id="${p.id}" cx="${p.x+p.w/2}" cy="${p.y+p.h/2}" rx="${p.w/2}" ry="${p.h/2}"/>`;
  else h+=`<rect class="${cls}"${fill} data-id="${p.id}" x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="6"/>`;
  const short={head:'Head',neck:'Neck',torsoU:'Chest',torsoL:'Abdomen',groin:'Groin'}[p.id];
  if(short)h+=`<text class="lbl" x="${p.x+p.w/2}" y="${p.y+p.h/2-2}">${short}</text>`;
  const cols=Math.max(1,Math.floor((p.w-2)/7));
  act.forEach((k,i)=>{
   const r=Math.floor(i/cols),c=i%cols,n=Math.min(cols,act.length-r*cols);
   const cx=p.x+p.w/2+(c-(n-1)/2)*7,cy=p.y+p.h-6-r*7;
   h+=`<circle cx="${cx}" cy="${cy}" r="3" fill="${COL[k]}" stroke="#111" stroke-width=".6" pointer-events="none"/>`;
  });
 });
 const svg=document.getElementById('body');svg.innerHTML=h;
 svg.querySelectorAll('[data-id]').forEach(el=>el.addEventListener('click',()=>{selPart=el.dataset.id;drawBody();drawPanel()}));
 paintChg();
}
function drawPanel(){
 const pn=document.getElementById('panel'),pt=cur();
 if(!selPart){pn.innerHTML='';return}
 const p=PM[selPart],raw=pt.parts[selPart]||{i:{},c:{}},e=eff(raw);
 let h=`<b style="text-transform:capitalize">${p.n}</b><div class="hint">${(()=>{const t=p.base?BASES[p.base].bone:NB[p.id];return t.charAt(0).toUpperCase()+t.slice(1)})()}</div>`;
 INJ.forEach(k=>{
  const manual=!!(raw.i&&raw.i[k]),shown=e[k];
  let dis=false,note='';
  if(k==='laceration'&&e.lockLac&&!manual){dis=true;note='auto'}
  if(k==='laceration'&&e.lockLac&&manual){dis=false}
  if(k==='abrasion'&&e.lockAbr&&!manual){dis=true;note='auto'}
  if(k==='infection'&&!e.canInf&&!manual){dis=true;note='needs a wound'}
  if(k==='castRem'&&!castOK(p)){dis=true;note='limbs only'}
  if(k==='infection'&&!e.canInf&&manual){dis=false}
  const RX={castRem:e.fracture,sutureRem:e.laceration,bandageRem:e.laceration||e.abrasion||e.burn};
  if(RX[k]&&!manual&&!dis){dis=true;note='not with wounds'}
  if(WX[k]&&!manual&&WX[k].some(r=>raw.i&&raw.i[r])){dis=true;note='not with removals'}
  const chk=(k==='infection')?(e.infection):shown,vis=dis&&note&&note!=='auto';
  h+=`<div class="inj${vis?' dis':''}"><label class="${note==='auto'?'au':''}"><input type="checkbox" data-k="${k}" ${chk?'checked':''} ${dis?'disabled':''}><i class="dot" style="background:${COL[k]}"></i>${INJLBL[k]} ${vis?`<span class="auto">(${note})</span>`:''}</label>`;
  if(k==='bandageRem'&&chk)h+=`<label class="pc"><input type="checkbox" data-c="bandageRem" ${(raw.c&&raw.c.bandageRem)||e.infection?'checked':''} ${e.infection?'disabled':''}>Replace bandage</label>`;
  if(POUL[k])h+=`<label class="pc"><input type="checkbox" data-c="${k}" ${raw.c&&raw.c[k]?'checked':''}>${POUL[k]} poultice</label>`;
  h+='</div>';
 });
 h+='<div class="row" style="margin-top:8px"><button id="clr">Clear this part</button></div>';
 pn.innerHTML=h;
 pn.querySelectorAll('[data-k]').forEach(el=>el.addEventListener('change',()=>{
  const r=pt.parts[selPart]=pt.parts[selPart]||{i:{},c:{}};r.i=r.i||{};r.c=r.c||{};
  const k=el.dataset.k;
  if(el.checked)r.i[k]=true;else{
   r.i[k]=false;
   const ee=eff(r);
   if(k==='laceration'&&ee.laceration){}
  }
  if(!el.checked&&k==='bandageRem'){r.c.bandageRem=false;
  }
  if(!eff(r).canInf)r.i.infection=false;
  afterChange();
 }));
 pn.querySelectorAll('[data-c]').forEach(el=>el.addEventListener('change',()=>{
  const r=pt.parts[selPart]=pt.parts[selPart]||{i:{},c:{}};r.c=r.c||{};r.c[el.dataset.c]=el.checked;refreshOut();
 }));
 const c=document.getElementById('clr');if(c)c.onclick=()=>{delete pt.parts[selPart];afterChange()};
 paintChg();
}
function afterChange(){refreshOut();drawBody();drawPanel()}
function nameShow(force){const pt=cur(),f=$('name');if(!force&&document.activeElement===f&&!pt.name)return;const a=pt.name?'':autoLabel(pt);f.value=pt.name||a;f.style.fontStyle=a?'italic':''}
function labelRefresh(){const s=$('sel'),o=s.options[s.selectedIndex];if(o)o.textContent=plabel(cur());nameShow()}
function drawTop(){
 const s=$('sel');
 s.innerHTML=S.pts.filter(p=>!p.ar).sort(byNew).map(p=>`<option value="${p.id}" ${p.id===S.cur?'selected':''}>${plabel(p).replace(/&/g,'&amp;').replace(/</g,'&lt;')}</option>`).join('');arcN();
 const pt=cur();
 $('bt').value=pt.bt||'';$('don').checked=!!pt.don;$('ts').checked=!!pt.ts;showBT();drawSym();$('am').value=pt.am||'amb';$('ho').value=pt.ho||'RGH';nameShow(1);$('dt').value=pt.dt;$('gdt').value=pt.gdt;
 $('pulse').value=pt.v.pulse;{const q=(pt.v.bp||'').split('/');$('bps').value=(q[0]||'').trim()==='-'?'':(q[0]||'').trim();$('bpd').value=(q[1]||'').trim()==='-'?'':(q[1]||'').trim()}$('hb').value=pt.v.hb;$('bv').value=pt.v.bv;
}
function renderAll(){drawTop();drawMeds();selPart=null;drawBody();drawPanel();
 const pt=cur();document.getElementById('tx').value=pt.tx;document.getElementById('sp').value=pt.sp;$('cn').value=pt.cn||'';
 if(!pt.tx&&!pt.sp)refreshOut();showPend();}
