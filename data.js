const INJ=['bruising','abrasion','laceration','fracture','burn','bullet','glass','infection','bandageRem','sutureRem','castRem'];
const INJLBL={bruising:'Bruising',abrasion:'Abrasion',laceration:'Laceration',fracture:'Fracture',burn:'Burn',bullet:'Bullet',glass:'Glass',infection:'Infection',bandageRem:'Bandage removal',sutureRem:'Suture removal',castRem:'Plaster cast removal'};
const POUL={fracture:'Comfrey',laceration:'Plantain',burn:'Plantain',infection:'Wild garlic'};
const BASES={upperarm:{l:'upper arm',pl:'upper arms',bone:'humerus',bp:'humeri',cast:1},forearm:{l:'forearm',pl:'forearms',bone:'radius/ulna',bp:'forearm bones',ba:'forearm',cast:1},hand:{l:'hand',pl:'hands',bone:'wrist',bp:'wrists',cast:1},thigh:{l:'thigh',pl:'thighs',bone:'femur',bp:'femurs',cast:1},shin:{l:'shin',pl:'shins',bone:'tibia/fibula',bp:'lower leg bones',ba:'lower leg',cast:1},foot:{l:'foot',pl:'feet',bone:'ankle',bp:'ankles',cast:1}};
const PARTS=[
{id:'head',n:'head',x:90,y:6,w:40,h:48,sh:'e'},
{id:'neck',n:'neck',x:100,y:56,w:20,h:14},
{id:'torsoU',n:'upper torso',x:76,y:72,w:68,h:56},
{id:'torsoL',n:'lower torso',x:80,y:130,w:60,h:42},
{id:'groin',n:'groin',x:88,y:174,w:44,h:24}];
[['upperarm',72,56,24,56],['forearm',68,130,22,52],['hand',64,184,22,30],['thigh',84,200,26,86],['shin',86,288,22,80],['foot',80,370,28,26]].forEach(a=>{
 const [b,xr,y,w,h]=a;
 PARTS.push({id:'r_'+b,n:'right '+BASES[b].l,base:b,side:'right',x:xr-(b=='upperarm'?24:b=='forearm'?22:b=='hand'?22:0)+(b=='upperarm'?0:0),y,w,h});
 PARTS.push({id:'l_'+b,n:'left '+BASES[b].l,base:b,side:'left',x:0,y,w,h});
});
const LAYOUT={r_upperarm:[48,70,24,56],l_upperarm:[148,70,24,56],r_forearm:[44,130,22,52],l_forearm:[154,130,22,52],r_hand:[40,184,22,30],l_hand:[158,184,22,30],r_thigh:[82,200,26,86],l_thigh:[112,200,26,86],r_shin:[84,288,22,80],l_shin:[114,288,22,80],r_foot:[78,370,28,26],l_foot:[114,370,28,26]};
PARTS.forEach(p=>{if(LAYOUT[p.id]){[p.x,p.y,p.w,p.h]=LAYOUT[p.id]}});
const PM={};PARTS.forEach(p=>PM[p.id]=p);
const castOK=p=>!!p.base;
const NB={head:'skull',neck:'cervical spine',torsoU:'ribs',torsoL:'lumbar spine',groin:'pelvis'};
const bone=p=>p.base?p.side+' '+BASES[p.base].bone:NB[p.id];
const sj=(en,all)=>{const it=[],g={};en.forEach(e=>{if(e.s){if(!g[e.s]){g[e.s]={s:e.s,t:[]};it.push(g[e.s])}g[e.s].t.push(e.t)}else it.push(e.t)});const o=it.map(x=>typeof x==='string'?x:x.s+' '+jn(x.t));if(all&&o.length>1&&o.every(x=>x.startsWith('both ')))return'both '+jn(o.map(x=>x.slice(5)));const c=o.some(x=>/ and |, /.test(x));return o.length<2?o.join(''):o.length==2?(c?o[0]+', and '+o[1]:o.join(' and ')):(c?o.slice(0,-1).join('; ')+'; and '+o[o.length-1]:jn(o))};
const bones=(ids,adj)=>{const en=[],used={};ids.forEach(id=>{const p=PM[id];if(p.base){const o=(p.side==='right'?'l_':'r_')+p.base;if(ids.includes(o)){if(used[p.base])return;used[p.base]=1;en.push({s:'',t:'both '+(adj?(BASES[p.base].ba||BASES[p.base].bone):BASES[p.base].bp)});return}en.push({s:p.side,t:BASES[p.base].bone})}else en.push({s:'',t:NB[p.id]})});return[sj(en,1)]};
const jn=b=>b.length<2?b.join(''):b.length==2?b.join(' and '):b.slice(0,-1).join(', ')+', and '+b[b.length-1];
const SY=[['unc','Unconscious','unconscious'],['heavy','Breathing heavily','breathing heavily'],['cough','Coughing','coughing'],['bleed','Bleeding','bleeding'],['pain','In pain','in pain'],['limp','Limping','limping'],['naus','Nauseous','nauseous'],['fever','Running fever','running fever'],['off','Off color','off color']];
const symGet=(pt,k)=>(k==='heavy'||k==='off')?!!pt[k]:!!(pt.sy&&pt.sy[k]);
const symSet=(pt,k,v)=>{if(k==='heavy'||k==='off')pt[k]=v;else(pt.sy=pt.sy||{})[k]=v};
const NUMW=['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
const dose=(id,label,w)=>({id,label,w,type:'dose',txt:n=>'administered '+(NUMW[n]||n)+(n==1?' dose':' doses')+' of '+w,sup:n=>n+'x Dose'+(n>1?'s':'')+' '+label});
const chk=(id,label,txt,sup,opts)=>({id,label,type:'check',txt,sup,opts});
const BLOOD=['O-','O+','A-','A+','B-','B+','AB-','AB+'];
const MEDS=[
 {title:'Emergency medicine',items:[
  {id:'adren',label:'Adrenaline shot',type:'dose',sep:1,txt:n=>(n>1?(NUMW[n]||n)+' adrenaline shots':'adrenaline shot')+' administered for resuscitation',sup:n=>n+'x Adrenaline Shot'+(n>1?'s':'')},
  dose('pain','Painkillers','painkillers'),
  dose('abx','Antibiotics','antibiotics'),
  dose('beta','Beta Blockers','beta blockers')]},
 {title:'Blood & fluids',items:[
  chk('blood','Blood bag',(v,o)=>'blood transfused with '+o,(v,o)=>'1x Blood Bag ('+o+')',p=>p.bt?BT_OK[p.bt]:BLOOD),
  chk('saline','Saline solution',()=>'fluid resuscitation performed with saline solution',()=>'1x Saline Solution'),
  {id:'ivabx',label:'IV Antibiotics',type:'dose',sep:1,max:3,lbl:['None','First dose','Second dose','Third dose'],txt:n=>['','first','second','third'][n]+' dose of IV antibiotics administered'+(n>2?', sepsis cured':' for sepsis'),sup:()=>'1x Dose IV Antibiotics'},
  chk('ogt','Orogastric tube',()=>'stomach pump performed with orogastric tube',()=>'1x Orogastric Tube')]},
 {title:'Mobility aids',items:[
  chk('wheel','Wheelchair',()=>'wheelchair provided',()=>'1x Wheelchair'),
  chk('crutch','Crutches',()=>'crutches provided',()=>'1x Crutches')]},
 {title:'Non-emergency medicine',collapsed:true,items:[
  dose('sleep','Sleeping Pills','sleeping pills'),
  dose('antidep','Antidepressants','antidepressants'),
  dose('antac','Antacid Tablets','antacid tablets'),
  dose('antip','Antiparasitic Tablets','antiparasitic tablets'),
  dose('cold','Cold and Flu Tablets','cold and flu tablets'),
  dose('diar','Diarrhea Medication','diarrhea medication'),
  dose('fiber','Fiber Supplement','fiber supplement'),
  dose('heart','Heartburn Medication','heartburn medication'),
  dose('laxa','Laxative','laxative'),
  dose('probi','Probiotic Supplement','probiotic supplement'),
  dose('cramp','Stomach Cramp Medication','stomach cramp medication'),
  {id:'lemon',label:'Lemongrass',type:'dose',sep:1,txt:()=>'provided lemongrass to treat food poisoning',sup:n=>n+'x Dose'+(n>1?'s':'')+' Lemongrass'}]}
];
MEDS.forEach(g=>g.items.forEach(it=>{if(it.id==='saline'){it.jg='fl';it.jp=0}if(it.id==='blood'){it.jg='fl';it.jp=1}}));
const MI={};MEDS.forEach(g=>g.items.forEach(it=>MI[it.id]=it));
const optsOf=(it,p)=>typeof it.opts==='function'?it.opts(p):it.opts;
const optSel=(it,m,p)=>{const l=optsOf(it,p);if(!l)return l;const s=m[it.id+'_o'];return l.includes(s)?s:(p&&p.bt&&l.includes(p.bt)?p.bt:l[0])};
const BT_OK={'O-':['O-'],'O+':['O-','O+'],'A-':['O-','A-'],'A+':['O-','O+','A-','A+'],'B-':['O-','B-'],'B+':['O-','O+','B-','B+'],'AB-':['O-','A-','B-','AB-'],'AB+':BLOOD};
