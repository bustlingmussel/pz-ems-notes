function medTexts(m,p){if(m.adren===true)m.adren=1;const FL=[],OT=[],DS=[],MB=[],MS=[],OS=[],sp=[];MEDS.forEach(g=>g.items.forEach(it=>{const v=m[it.id];if(!v)return;const o=optSel(it,m,p||{});
 if(it.jg)FL.push({p:it.jp,x:it.txt(v,o),s:it.sup(v,o)});else if(it.type==='dose'&&!it.sep)DS.push({n:v,w:it.w,s:it.sup(v,o)});else if(g.title==='Mobility aids'){MB.push(it.txt(v,o));MS.push(it.sup(v,o))}else{OT.push(it.txt(v,o));OS.push(it.sup(v,o))}}));
 const t=[];FL.sort((x,y)=>x.p-y.p).forEach(x=>sp.push(x.s));OS.forEach(x=>sp.push(x));{const G={};DS.forEach(d=>(G[d.n]=G[d.n]||[]).push(d.s));Object.keys(G).forEach(n=>G[n].forEach(s=>sp.push(s)))}MS.forEach(x=>sp.push(x));if(FL.length)t.push(FL.sort((x,y)=>x.p-y.p).map(x=>x.x).join(', '));OT.forEach(x=>t.push(x));if(DS.length){const G={};DS.forEach(d=>(G[d.n]=G[d.n]||[]).push(d.w));t.push('administered '+jn(Object.keys(G).map(n=>(NUMW[n]||n)+(n==1?' dose':' doses')+(G[n].length>1?' each':'')+' of '+jn(G[n])))) }MB.forEach(x=>t.push(x));return{t,sp}}
function eff(raw){
 raw=raw||{i:{},c:{}};const i=raw.i||{},c=raw.c||{};
 const e={};
 e.bruising=!!i.bruising;e.bandageRem=!!i.bandageRem;e.sutureRem=!!i.sutureRem;e.castRem=!!i.castRem;e.glass=!!i.glass;e.bullet=!!i.bullet;e.fracture=!!i.fracture;e.burn=!!i.burn;
 e.laceration=!!(i.laceration||i.glass||i.bullet);
 e.abrasion=!!(i.abrasion||i.fracture);
 const wound=e.abrasion||e.laceration||e.burn||e.fracture||e.bandageRem;
 e.infection=!!(i.infection&&wound);
 e.lockLac=!!(i.glass||i.bullet);e.lockAbr=!!i.fracture;e.canInf=wound;
 e.pc={bandageRem:e.bandageRem&&!!c.bandageRem,fracture:e.fracture&&!!c.fracture,laceration:e.laceration&&!!c.laceration,burn:e.burn&&!!c.burn,infection:e.infection&&!!c.infection};
 e.rep=e.bandageRem&&(e.pc.bandageRem||e.infection);
 e.px={fracture:!e.fracture&&!!c.fracture,laceration:!e.laceration&&!!c.laceration,burn:!e.burn&&!!c.burn,infection:!e.infection&&!!c.infection};
 return e;
}
function names(ids,merge){
 const en=[],used={};
 ids.forEach(id=>{
  const p=PM[id];
  if(merge&&p.base){
   const o=(p.side==='right'?'l_':'r_')+p.base;
   if(ids.includes(o)){if(used[p.base])return;used[p.base]=1;en.push({s:'',t:'both '+BASES[p.base].pl});return}
  }
  en.push(p.base?{s:p.side,t:BASES[p.base].l}:{s:'',t:p.n});
 });
 return sj(en);
}
function gen(pt){
 const stitch=(n,p)=>(n==1?'':n==2?'both ':'each ')+(p?'stitched, bandaged, and treated with plantain poultice':'stitched and bandaged');
 const split=ids=>[ids.filter(i=>!L.plLac.includes(i)),ids.filter(i=>L.plLac.includes(i))];
 const burnS=(ids,p)=>(ids.length>1?'burns':'burn')+' on '+names(ids,1)+(p?' bandaged and treated with plantain poultice':' bandaged');
 const L={bRepG:[],bRep:[],bRem:[],bPl:[],sRem:[],cRem:[],burnCov:[],glass:[],bullet:[],lacPlain:[],abr:[],burn:[],fracCast:[],fracNo:[],bruise:[],inf:[],plLac:[],plBurn:[],com:[],gar:[],infNo:[]};
 let suture=0,band=0,cast=0,com=0,pla=0,gar=0,ctN=0;const X={com:[],pla:[],gar:[]};
 PARTS.forEach(p=>{
  const e=eff(pt.parts[p.id]);
  if(e.glass)L.glass.push(p.id);
  if(e.bullet)L.bullet.push(p.id);
  if(e.laceration||e.abrasion||e.burn||e.rep)band++;
  if(e.laceration){suture++;if(!e.glass&&!e.bullet)L.lacPlain.push(p.id);if(e.pc.laceration){pla++;L.plLac.push(p.id)}}
  if(e.abrasion&&!e.laceration&&!e.burn)L.abr.push(p.id);
  if(e.burn){(e.laceration?L.burnCov:L.burn).push(p.id);if(e.pc.burn){pla++;L.plBurn.push(p.id)}}
  if(e.fracture){if(castOK(p)){cast++;L.fracCast.push(p.id)}else if(!e.pc.fracture)L.fracNo.push(p.id);if(e.pc.fracture){com++;L.com.push(p.id)}}
  if(e.fracture&&!castOK(p))ctN++;if(e.bruising)L.bruise.push(p.id);
  if(e.px.fracture){com++;X.com.push(p.id)}if(e.px.laceration||e.px.burn){pla+=(e.px.laceration?1:0)+(e.px.burn?1:0);X.pla.push(p.id)}if(e.px.infection){gar++;X.gar.push(p.id)}
  if(e.bandageRem)(e.infection?(e.pc.infection?L.bRepG:L.bRep):e.pc.bandageRem?L.bPl:L.bRem).push(p.id);if(e.sutureRem)L.sRem.push(p.id);if(e.castRem&&castOK(p))L.cRem.push(p.id);
  if(e.infection){if(e.pc.infection){gar++;if(!e.bandageRem)L.gar.push(p.id)}else if(!e.bandageRem)L.infNo.push(p.id)}
 });
 const IW='requesting treatment',IF='for follow-up',iss=(()=>{const m=pt.meds||{},c={};PARTS.forEach(p=>{const e=eff(pt.parts[p.id]);['bullet','glass','fracture','burn'].forEach(k=>{if(e[k])c[k]=1});if(e.infection&&!e.bandageRem)c.infection=1;if(e.laceration&&!e.glass&&!e.bullet)c.lac=1;if(e.abrasion&&!e.fracture)c.abr=1;if(e.rep)c.rep=1;if(e.castRem&&castOK(p))c.cr=1;if(e.sutureRem)c.sr=1;if(e.bandageRem)c.br=1});
  const T=n=>['requesting '+n+' treatment','for '+n+' follow-up'],R=n=>['requesting '+n,'for '+n];
  const A=[[m.adren,T('resuscitation')],[m.ivabx,T('sepsis')],[c.bullet,T('bullet wound')],[m.blood,T('blood loss')],[c.fracture,T('fracture')]];
  const Rm=[[c.cr,R('plaster cast removal')],[c.sr,R('suture removal')],[c.rep,R('bandage replacement')],[c.br,R('bandage removal')]];
  const B=[[c.glass,T('glass wound')],[c.burn,T('burn')],[c.lac,T('laceration')],[c.infection,T('infection')],[m.lemon,T('food poisoning')],[m.ogt,T('poisoning')],[m.saline,T('fluid loss')],[c.abr,T('abrasion')]];
  const M=[[m.pain,T('pain')],[m.abx,T('infection')],[m.beta,T('heart condition')],[m.cold,T('cold and flu')],[m.heart||m.antac,T('heartburn')],[m.diar,T('diarrhea')],[m.laxa||m.fiber,T('constipation')],[m.cramp,T('stomach cramp')],[m.probi,T('digestive issue')],[m.antip,T('parasite')],[m.sleep,T('insomnia')],[m.antidep,T('depression')],[m.wheel||m.crutch,['requesting mobility assistance','for mobility follow-up']]];
  const l=A.concat(B,Rm,M);
  return(l.find(x=>x[0])||[0,[IW,IF]])[1]})();
 const s=[];
 {const G={};PARTS.forEach(p=>{const k=[L.bRem.includes(p.id),L.sRem.includes(p.id),L.cRem.includes(p.id),L.bPl.includes(p.id)||L.bRep.includes(p.id)||L.bRepG.includes(p.id),L.bRepG.includes(p.id)?1:L.bRep.includes(p.id)?2:0];if(k.some(x=>x)){const ks=k.join();(G[ks]=G[ks]||{k,ids:[]}).ids.push(p.id)}});
 Object.values(G).forEach(g=>{const m=g.ids.length>1,w=[];if(g.k[0])w.push(m?'bandages':'bandage');if(g.k[1])w.push(m?'sutures':'suture');if(g.k[2])w.push(m?'plaster casts':'plaster cast');const rm=w.length?jn(w)+' removed':'',rp=g.k[3]?'bandage'+(m?'s':'')+' replaced':'';const v=g.k[4],nm=names(g.ids,1),tl=v==1?', infection'+(m?'s':'')+' treated with wild garlic poultice':v==2?', with wound infection'+(m?'s':'')+' noted':'';if(v){const ib=m?'infections':'infection',bd=m?'bandages':'bandage',tx=ib+(v==1?' treated with wild garlic poultice, replaced dirty '+bd+' with sterilized '+bd:' treated by replacing dirty '+bd+' with sterilized '+bd);s.push(rm?rm+' from '+nm+', '+tx:nm+' '+tx)}else s.push(rm&&rp?rm+', '+rp+' on '+nm:rp?rp+' on '+nm:rm+' from '+nm)})}
 
 
const inf=id=>L.gar.includes(id)?1:L.infNo.includes(id)?2:0;
 const tail=(v,n)=>v==1?', infection'+(n>1?'s':'')+' treated with wild garlic poultice':v==2?', infection'+(n>1?'s':'')+' treated with sterilized bandage'+(n>1?'s':''):'';
 const frAll=[].concat(L.fracCast,L.com,L.fracNo);
 const IG={},asg={glass:[],bullet:[],lacPlain:[],burn:[],abr:[]},dn={};
 const put=(kind,cls,id)=>{const v=inf(id);if(!v||dn[id])return;dn[id]=1;asg[kind].push(id);const pl=cls=='s'?L.plLac.includes(id):L.plBurn.includes(id);const k=cls+(pl?1:0)+v;const g=IG[k]=IG[k]||{cls,pl,v,it:{}};(g.it[kind]=g.it[kind]||[]).push(id)};
 L.glass.forEach(id=>put('glass','s',id));L.bullet.forEach(id=>put('bullet','s',id));L.lacPlain.forEach(id=>put('lacPlain','s',id));L.burn.forEach(id=>put('burn','b',id));L.abr.forEach(id=>{if(!frAll.includes(id))put('abr','b',id)});
 const SUB={glass:a=>'glass shards removed from '+names(a,1),bullet:a=>(a.length>1?'bullets':'bullet')+' removed from '+names(a,1),lacPlain:a=>(a.length>1?'lacerations':'laceration')+' on '+names(a,1),burn:a=>(a.length>1?'burns':'burn')+' on '+names(a,1),abr:a=>(a.length>1?'abrasions':'abrasion')+' on '+names(a,1)};
 Object.values(IG).forEach(g=>{const ks=Object.keys(g.it),n=new Set([].concat(...ks.map(k=>g.it[k]))).size;const pr=n==1?'':n==2?'both ':'each ';const bd=g.v==2?[]:['bandaged'],pd=jn((g.cls=='s'?['stitched'].concat(bd):bd).concat(g.pl?['treated with plantain poultice']:[]));s.push(jn(ks.map(k=>SUB[k](g.it[k])))+(pd?(g.cls=='s'&&ks.some(k=>k!='lacPlain')?', ':' ')+pr+pd+tail(g.v,n):tail(g.v,n)))});
 Object.keys(asg).forEach(k=>{L[k]=L[k].filter(i=>!asg[k].includes(i))});
 const infF=id=>dn[id]?0:inf(id),infC=id=>L.fracCast.includes(id)?0:infF(id);
 split(L.glass).forEach((g,k)=>{if(g.length)s.push('glass shards removed from '+names(g,1)+', '+stitch(g.length,k))});
 split(L.bullet).forEach((g,k)=>{if(g.length)s.push((g.length>1?'bullets':'bullet')+' removed from '+names(g,1)+', '+stitch(g.length,k))});
 split(L.lacPlain).forEach((g,k)=>{if(g.length)s.push((g.length>1?'lacerations':'laceration')+' on '+names(g,1)+' '+(k?'stitched, bandaged, and treated with plantain poultice':'stitched and bandaged'))});
 {const ab=L.abr.filter(id=>!L.fracCast.includes(id));if(ab.length)s.push('bandages applied to abrasions on '+names(ab,1))}
 [L.burn.filter(i=>!L.plBurn.includes(i)),L.burn.filter(i=>L.plBurn.includes(i))].forEach((g,k)=>{if(g.length)s.push(burnS(g,k))});
 [L.burnCov.filter(i=>!L.plBurn.includes(i)),L.burnCov.filter(i=>L.plBurn.includes(i))].forEach((g,k)=>{if(g.length)s.push((g.length>1?'burns':'burn')+' on '+names(g,1)+(k?' treated with plantain poultice':' covered by the same bandage'))});
 [0,1,2].forEach(v=>{const g=L.com.filter(id=>!L.fracCast.includes(id)&&infF(id)===v);if(g.length)s.push('comfrey poultice applied to '+jn(bones(g,1))+(g.length>1?' fractures':' fracture')+tail(v,g.length))});
 [0,1,2].forEach(v=>{[1,0].forEach(c=>{[1,0].forEach(bd=>{const g=L.fracCast.filter(id=>infF(id)===v&&(L.com.includes(id)?1:0)===c&&(L.abr.includes(id)?1:0)===bd);if(!g.length)return;const n=g.length>1,it=[];if(c)it.push(n?'comfrey poultices':'comfrey poultice');if(bd)it.push(n?'bandages':'bandage');it.push(n?'plaster casts':'plaster cast');const w=it.length>2?it.slice(0,-1).join(', ')+', and '+it[it.length-1]:it.join(' and ');s.push(jn(bones(g))+' fractured, administered '+w+(n?' for each':'')+tail(v,g.length))})})});
 [0,1,2].forEach(v=>{const g=L.fracNo.filter(id=>infF(id)===v);if(g.length)s.push(((L.fracCast.length||L.com.length)?'additional ':'')+(g.length>1?'fractures':'fracture')+' observed on '+jn(bones(g))+tail(v,g.length))});
 [['comfrey',X.com],['plantain',X.pla],['wild garlic',X.gar]].forEach(a=>{if(a[1].length)s.push(a[0]+(a[1].length>1?' poultices':' poultice')+' applied to '+names(a[1],1))});
 if(L.bruise.length)s.push('bruising observed on '+names(L.bruise,1));
 const mt=medTexts(pt.meds||{},pt);mt.t.forEach(x=>s.push(x));
 const fmt=a=>a.map(x=>x.charAt(0).toUpperCase()+x.slice(1)+'.').join(' ');let body;
 {const am=pt.am||'amb',ho=pt.ho||'RGH',sy=SY.filter(a=>symGet(pt,a[0])).map(a=>a[2]);const arr='PT '+(am==='amb'&&!pt.don?'transported by ambulance':'presented')+' to '+ho+(pt.don?' requesting blood donation':am==='amb'?' and admitted to ER':' '+iss[am==='walk'?0:1])+(sy.length&&!pt.don?', '+jn(sy):'');
  if(pt.don){if(sy.length)s.unshift('PT '+jn(sy));body=fmt([arr,'PT\'s '+(pt.bt?pt.bt+' ':'')+'blood taken, no issues'])+(s.length?'\n'+fmt(s):'')}else{s.unshift(arr);body=fmt(s)}}
 const MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
 let gd='';const m=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}:\d{2})/.exec(pt.gdt||'');
 if(m){const hr=+m[4].slice(0,2),mi=m[4].slice(3);const dd=+m[3],ord=dd+((dd%100>=11&&dd%100<=13)?'th':({1:'st',2:'nd',3:'rd'}[dd%10]||'th'));gd=MN[+m[2]-1]+' '+ord+' '+(+m[1]>1997?'1997.'+(+m[1]-1997):m[1])+', '+((hr%12)||12)+':'+mi+' '+(hr<12?'AM':'PM')}
 const f=x=>x||'-';
 const vit='P: '+f(pt.v.pulse)+', BP: '+f(pt.v.bp)+(pt.ts?', Hb: '+f(pt.v.hb)+', V: '+f(pt.v.bv):'');
 const tx=[gd,vit,body].filter(x=>x).join('\n');
 const it=[];const add=(n,w)=>{if(n)it.push(n+'x '+w+(n>1?'s':''))};
 add(suture,'Suture Needle');add(band,'Bandage');add(com,'Comfrey Poultice');add(pla,'Plantain Poultice');add(gar,'Wild Garlic Poultice');add(cast,'Plaster Cast');mt.sp.forEach(x=>it.push(x));if(pt.ts)it.push('1x Haemoglobin Test Strip');if(pt.don){it.push('1x Sterile Syringe');it.push('1x Empty Blood Bag')}
 const cn=[];
 {if(ctN)cn.push('PT advised to contact radiology to schedule CT scan'+(ctN>1?'s':'')+'.');if([1,2].includes(+(pt.meds||{}).ivabx))cn.push('PT instructed to avoid smoking during recovery.');const y=[];if(band)y.push('bandage');if(suture)y.push('suture');if(cast)y.push('plaster cast');if(y.length){const t=cast?'a few days':suture?'a couple days':'a few hours';cn.push('PT advised to return in '+t+' for '+(y.length>2?y.slice(0,-1).join(', ')+', and '+y[y.length-1]:y.join(' and '))+' removal.')}}
 return{tx,sp:it.join(', '),cn:cn.join(' ')};
}
