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
function plabel(p){const m=/^(\d+)-(\d+)-(\d+)/.exec(p.dt||'');return (p.name||'Unnamed patient')+(m?' - '+MON[+m[2]-1]+' '+(+m[3]):'')}
const byNew=(a,b)=>(b.dt||'').localeCompare(a.dt||'')||(b.id>a.id?1:-1);
function arcN(){$('arcv').textContent='Archived ('+S.pts.filter(p=>p.ar).length+')'}
function newPatient(){return{id:'p'+Date.now()+Math.floor(Math.random()*999),name:'',dt:nowLocal(),gdt:estGame(),v:{pulse:'62',bp:'124/82',hb:'15',bv:'5000'},am:'amb',ho:'RGH',don:false,ts:false,bvm:false,hbm:false,sy:{},meds:{},parts:{},tx:'',sp:'',tE:false,sE:false,ar:false,at:{},au:{},pend:{},eb:{},lg:null}}
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.pts&&s.pts.length){s.pts.forEach(p=>{if(p.meds){delete p.meds.vit;delete p.meds.vit_o}if(p.pend)Object.keys(p.pend).forEach(f=>{p.pend[f]=(p.pend[f]||[]).filter(k=>String(k).includes(':'))})});if(!s.pts.some(p=>!p.ar))s.pts.push(newPatient());const c=s.pts.find(p=>p.id===s.cur);if(!c||c.ar)s.cur=s.pts.filter(p=>!p.ar).sort(byNew)[0].id;return s}}catch(e){}const p=newPatient();return{cur:p.id,pts:[p]}}
function save(){localStorage.setItem(KEY,JSON.stringify(S))}
const cur=()=>S.pts.find(p=>p.id===S.cur)||S.pts[0];
let S=load();
