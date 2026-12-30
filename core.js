const $=id=>document.getElementById(id);
document.querySelectorAll('details').forEach(d=>d.dataset.def=d.open?'1':'0');
function resetUI(){document.querySelectorAll('details').forEach(d=>{d.open=d.dataset.def!=='0'});$('calbox').style.display='none'}
const KEY='pzems_v1';
let selPart=null;
function nowLocal(){const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,16)}
const REF_REAL=Date.UTC(2026,11,22,21,32),REF_GAME=Date.UTC(1998,7,5,12,53),RATE=2.81;
let CAL;try{CAL=JSON.parse(localStorage.getItem('pzems_cal'))}catch(e){}
CAL=CAL&&CAL.r&&CAL.g?CAL:{r:REF_REAL,g:REF_GAME};
function estGame(){return new Date(CAL.g+(Date.now()-CAL.r)*(CAL.k||RATE)).toISOString().slice(0,16)}
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const PSH={head:'Head',neck:'Neck',torsoU:'Chest',torsoL:'Abdomen',groin:'Groin'},LIMB={upperarm:'Upper Arm',forearm:'Forearm',hand:'Hand',thigh:'Thigh',shin:'Shin',foot:'Foot'};
const ILP=['bullet','glass','fracture','laceration','burn','infection','abrasion','bruising','sutureRem','castRem','bandageRem'];
const ILN={bullet:['Bullet','Bullets'],glass:['Glass Shards','Glass Shards'],fracture:['Fracture','Fractures'],laceration:['Laceration','Lacerations'],burn:['Burn','Burns'],infection:['Infection','Infections'],abrasion:['Abrasion','Abrasions'],bruising:['Bruising','Bruises'],sutureRem:['Suture Removal','Suture Removals'],castRem:['Cast Removal','Cast Removals'],bandageRem:['Bandage Removal','Bandage Removals']};
const partTag=p=>p.base?(p.side==='right'?'R.':'L.')+LIMB[p.base]:PSH[p.id];
function autoLabel(pt){
 const es=[];
 PARTS.forEach(p=>{const e=eff((pt.parts||{})[p.id]);const k=ILP.find(k=>e[k]&&(k!=='castRem'||p.base));if(k)es.push({p,k})});
 if(!es.length)return '';
 const top=ILP.find(k=>es.some(x=>x.k===k)),g=es.filter(x=>x.k===top),more=es.length-g.length;
 let s;
 if(g.length===1)s=partTag(g[0].p)+' '+ILN[top][0];
 else if(g.length===2&&g[0].p.base&&g[0].p.base===g[1].p.base)s='L+R '+LIMB[g[0].p.base]+' '+ILN[top][1];
 else if(g.length===2)s=partTag(g[0].p)+' + '+partTag(g[1].p)+' '+ILN[top][1];
 else s='Several '+ILN[top][1];
 return s+(more?' +'+more:'');
}
function plabel(p){const m=/^(\d+)-(\d+)-(\d+)/.exec(p.dt||'');return (p.name||autoLabel(p)||'Unnamed patient')+(m?' - '+MON[+m[2]-1]+' '+(+m[3]):'')}
const byNew=(a,b)=>(b.dt||'').localeCompare(a.dt||'')||(b.id>a.id?1:-1);
function arcN(){$('arcv').textContent='Archived ('+S.pts.filter(p=>p.ar).length+')'}
function newPatient(){return{id:'p'+Date.now()+Math.floor(Math.random()*999),name:'',dt:nowLocal(),gdt:estGame(),v:{pulse:'62',bp:'124/82',hb:'15',bv:'5000'},am:'amb',ho:'RGH',don:false,ts:false,bvm:false,hbm:false,sy:{},meds:{},parts:{},tx:'',sp:'',tE:false,sE:false,ar:false,at:{},au:{},pend:{},eb:{},lg:null}}
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.pts&&s.pts.length){s.pts.forEach(p=>{if(p.meds){delete p.meds.vit;delete p.meds.vit_o}if(p.pend)Object.keys(p.pend).forEach(f=>{p.pend[f]=(p.pend[f]||[]).filter(k=>String(k).includes(':'))})});if(!s.pts.some(p=>!p.ar))s.pts.push(newPatient());const c=s.pts.find(p=>p.id===s.cur);if(!c||c.ar)s.cur=s.pts.filter(p=>!p.ar).sort(byNew)[0].id;return s}}catch(e){}const p=newPatient();return{cur:p.id,pts:[p]}}
function save(){localStorage.setItem(KEY,JSON.stringify(S))}
const cur=()=>S.pts.find(p=>p.id===S.cur)||S.pts[0];
let S=load();
