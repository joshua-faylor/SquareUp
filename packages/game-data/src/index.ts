import type { Award, MapData, PlayerClass } from '@squareup/shared';

export const PALETTE = [
  {id:'blue',name:'Blue',value:'#3b82f6'},{id:'red',name:'Red',value:'#ef4444'},
  {id:'green',name:'Green',value:'#22c55e'},{id:'purple',name:'Purple',value:'#a855f7'},
  {id:'yellow',name:'Yellow',value:'#eab308'},{id:'orange',name:'Orange',value:'#f97316'},
  {id:'teal',name:'Teal',value:'#14b8a6'},{id:'pink',name:'Pink',value:'#ec4899'},
  {id:'white',name:'White',value:'#f1f5f9'},{id:'cyan',name:'Cyan',value:'#22d3ee'},
  {id:'lime',name:'Lime',value:'#a3e635'},{id:'indigo',name:'Indigo',value:'#6366f1'},
] as const;

export const CLASSES_DATA: Record<PlayerClass,{name:string;hp:number;speed:number;shotDamage:number;cadence:number;range:number;special:string;cooldown:number;color:string}> = {
  damage:{name:'Damage',hp:100,speed:235,shotDamage:12,cadence:6,range:420,special:'Grenade · 65 blast damage',cooldown:12,color:'#ef4444'},
  defense:{name:'Defense',hp:200,speed:235,shotDamage:24,cadence:1.5,range:320,special:'Shockwave · stun nearby squares',cooldown:16,color:'#3b82f6'},
  support:{name:'Support',hp:150,speed:235,shotDamage:10,cadence:3,range:520,special:'Heal field · 12 HP/s for 5s',cooldown:18,color:'#22c55e'},
};

export const ENEMIES = [
 {id:'chaser',name:'Chaser',hp:45,speed:155,damage:10,windup:.45,cooldown:1.2,range:34,accent:'#ef4444',role:'Closes the gap and swings.'},
 {id:'shooter',name:'Shooter',hp:55,speed:105,damage:9,windup:.55,cooldown:1.5,range:380,accent:'#fb923c',role:'Keeps distance and fires a slow bolt.'},
 {id:'tank',name:'Tank',hp:150,speed:65,damage:20,windup:.8,cooldown:2,range:44,accent:'#94a3b8',role:'Slow, armored, and hard to ignore.'},
 {id:'dasher',name:'Dasher',hp:70,speed:120,damage:18,windup:.9,cooldown:4,range:300,accent:'#f43f5e',role:'Marks a lane before a straight charge.'},
 {id:'healer',name:'Healer',hp:65,speed:95,damage:0,windup:0,cooldown:1,range:150,accent:'#22c55e',role:'Restores nearby enemy health; cannot revive.'},
 {id:'swarm',name:'Swarm',hp:20,speed:190,damage:5,windup:.3,cooldown:.9,range:28,accent:'#f472b6',role:'Small fast squares that group up.'},
 {id:'artillery',name:'Artillery',hp:80,speed:70,damage:20,windup:1.2,cooldown:4,range:360,accent:'#f97316',role:'Marks a ground burst with time to move.'},
 {id:'sentinel',name:'Sentinel',hp:100,speed:0,damage:12,windup:.65,cooldown:2,range:460,accent:'#a78bfa',role:'Stationary turret with an aimed volley.'},
] as const;

const mapBase = [
 {id:'verdant',name:'Verdant Ruins',boss:'Thorn Guardian',floor:'#294634',accent:'#a3e635',difficulty:'Easy',checkpoints:2,travelMinutes:3,width:3200,height:1920,description:'A vine-wrapped jungle path loops through sunlit clearings.', shape:'branch'},
 {id:'ironworks',name:'Ironworks',boss:'Furnace Titan',floor:'#493b30',accent:'#fb923c',difficulty:'Medium',checkpoints:2,travelMinutes:3,width:3000,height:1800,description:'Assembly bays joined by tight conveyor corridors.',shape:'rect'},
 {id:'sunken',name:'Sunken Vault',boss:'Abyss Sentinel',floor:'#214454',accent:'#67e8f9',difficulty:'Medium',checkpoints:2,travelMinutes:3,width:3200,height:2000,description:'Radial stone halls circle a flooded central vault.',shape:'ring'},
 {id:'dustfall',name:'Dustfall Canyon',boss:'Sand Colossus',floor:'#705b3d',accent:'#fcd34d',difficulty:'Medium',checkpoints:3,travelMinutes:4,width:3840,height:2200,description:'A long canyon winds between narrow cuts and wide plateaus.',shape:'canyon'},
 {id:'frostline',name:'Frostline Station',boss:'Cryo Warden',floor:'#3e5667',accent:'#bae6fd',difficulty:'Hard',checkpoints:2,travelMinutes:3,width:3200,height:1900,description:'Research hubs connect through snowy service tunnels.',shape:'hub'},
 {id:'neon',name:'Neon Grid',boss:'Circuit Overlord',floor:'#302b49',accent:'#c084fc',difficulty:'Hard',checkpoints:3,travelMinutes:3,width:3200,height:1920,description:'Guided city streets, open plazas, and short dead-end alleys.',shape:'grid'},
] as const;
const formations: Record<string, [number,number][]> = {
 branch:[[.08,.78],[.25,.28],[.46,.68],[.67,.25],[.86,.6],[.93,.18]],
 rect:[[.1,.22],[.28,.24],[.28,.76],[.5,.76],[.5,.24],[.73,.24],[.73,.72],[.91,.7]],
 ring:[[.1,.5],[.27,.2],[.48,.18],[.73,.28],[.85,.5],[.73,.76],[.48,.8],[.27,.72]],
 canyon:[[.08,.72],[.22,.3],[.4,.25],[.55,.7],[.7,.72],[.78,.28],[.92,.35],[.95,.72]],
 hub:[[.08,.52],[.28,.52],[.4,.24],[.58,.52],[.74,.52],[.58,.78],[.83,.24],[.94,.52]],
 grid:[[.08,.8],[.25,.8],[.25,.25],[.5,.25],[.5,.65],[.73,.65],[.73,.2],[.92,.2]],
};
const enemySets: Record<string,string[]> = { verdant:['chaser','swarm','healer'],ironworks:['shooter','sentinel','tank'],sunken:['dasher','healer','artillery'],dustfall:['chaser','dasher','tank'],frostline:['shooter','artillery','sentinel'],neon:['chaser','shooter','tank','dasher','healer','swarm','artillery','sentinel'] };
export const MAPS: MapData[] = mapBase.map((m) => {
 const route=formations[m.shape]; const cpIndexes=m.checkpoints===3?[2,4,6]:[2,5];
 const nodes=route.map(([x,y],i)=>({id:`${m.id}-${i}`,x:Math.round(m.width*x),y:Math.round(m.height*y),radius:i===route.length-1?240:150,label:i===0?'Drop-in':i===route.length-1?m.boss:cpIndexes.includes(i)?`Checkpoint ${cpIndexes.indexOf(i)+1}`:`Sector ${i}`,kind:(i===0?'start':i===route.length-1?'boss':cpIndexes.includes(i)?'checkpoint':'encounter') as 'start'|'encounter'|'checkpoint'|'boss',encounter:i>0&&i<route.length-1?i-1:undefined}));
 const links=nodes.slice(1).map((n,i)=>[nodes[i]!.id,n.id] as [string,string]);
 if(m.shape==='branch'||m.shape==='ring'||m.shape==='grid') links.push([nodes[1]!.id,nodes[4]!.id]);
 const obstacles=Array.from({length:18},(_,i)=>{ const n=nodes[(i*3+2)%nodes.length]!;const offset=(i%2?1:-1)*95;return {x:n.x+offset,y:n.y+(i%3-1)*90,w:50+(i%4)*13,h:45+(i%3)*15,shape:(i%3===0?'circle':'rect') as 'rect'|'circle'}; });
 const enemies=enemySets[m.id]!;
 const encounters=Array.from({length:8},(_,i)=>Array.from({length:2+(i%3)},(_,j)=>{const n=nodes[1+(i%(nodes.length-2))]!;return {type:enemies[(i+j)%enemies.length]!,x:n.x+(j-1)*55,y:n.y+(j%2?62:-62)};}));
 return {id:m.id,name:m.name,boss:m.boss,floor:m.floor,accent:m.accent,difficulty:m.difficulty,checkpoints:m.checkpoints,travelMinutes:m.travelMinutes,width:m.width,height:m.height,nodes,links,obstacles,encounters,description:m.description};
});

export const BOSS_ATTACKS: Record<string,{name:string;kind:'ring'|'jump'|'volley'|'summon'|'dash'|'sweep'|'pulse'|'cone'|'grid';telegraph:number;damage:number;cooldown:number}[]> = {
 'Thorn Guardian':[{name:'Thorn Ring',kind:'ring',telegraph:1.2,damage:20,cooldown:4},{name:'Root Jump',kind:'jump',telegraph:1.2,damage:23,cooldown:5},{name:'Bramble Volley',kind:'volley',telegraph:1.2,damage:26,cooldown:6},{name:'Vine Summon',kind:'summon',telegraph:1.2,damage:0,cooldown:7}],
 'Furnace Titan':[{name:'Industrial Charge',kind:'dash',telegraph:1.2,damage:20,cooldown:4},{name:'Heat Sweep',kind:'sweep',telegraph:1.2,damage:23,cooldown:5},{name:'Furnace Burst',kind:'volley',telegraph:1.2,damage:26,cooldown:6},{name:'Molten Impact',kind:'pulse',telegraph:1.2,damage:29,cooldown:7}],
 'Abyss Sentinel':[{name:'Ripple Wave',kind:'ring',telegraph:1.2,damage:20,cooldown:4},{name:'Sequential Dive',kind:'jump',telegraph:1.2,damage:23,cooldown:5},{name:'Pressure Jets',kind:'volley',telegraph:1.2,damage:26,cooldown:6},{name:'Abyss Pulse',kind:'pulse',telegraph:1.2,damage:29,cooldown:7}],
 'Sand Colossus':[{name:'Sand Sweep',kind:'sweep',telegraph:1.2,damage:20,cooldown:4},{name:'Canyon Charge',kind:'dash',telegraph:1.2,damage:23,cooldown:5},{name:'Sandfall',kind:'jump',telegraph:1.2,damage:26,cooldown:6},{name:'Dust Volley',kind:'volley',telegraph:1.2,damage:29,cooldown:7}],
 'Cryo Warden':[{name:'Ice Cone',kind:'cone',telegraph:1.2,damage:20,cooldown:4},{name:'Glacial Impact',kind:'jump',telegraph:1.2,damage:23,cooldown:5},{name:'Shard Volley',kind:'volley',telegraph:1.2,damage:26,cooldown:6},{name:'Frozen Ring',kind:'ring',telegraph:1.2,damage:29,cooldown:7}],
 'Circuit Overlord':[{name:'Cross Laser',kind:'grid',telegraph:1.2,damage:20,cooldown:4},{name:'Chain Dash',kind:'dash',telegraph:1.2,damage:23,cooldown:5},{name:'Pulse Grid',kind:'grid',telegraph:1.2,damage:26,cooldown:6},{name:'Circuit Volley',kind:'volley',telegraph:1.2,damage:29,cooldown:7},{name:'Overload',kind:'pulse',telegraph:1.2,damage:32,cooldown:8}],
};

const buckets: [keyof import('@squareup/shared').PlayerStats,string[]][] = [
 ['damage',['Heavy Hitter','Big Shot','Damage Dealer','Square Slayer','Wrecking Ball']],['kills',['Clean Up','Finisher','Last Hit','Square Crusher','The Janitor']],
 ['hits',['Deadeye','Laser Focus','Sharp Shot','On Target','Bullseye']],['shots',['Warning Shots','Air Support','Wall Enthusiast','Stormtrooper','Close Enough']],
 ['healing',['Life Support','Medic','Health Inspector','First Aid','Team Mom']],['revives',['Lifeguard','Second Chance','Rescue Crew','Back From the Dead','Paramedic']],
 ['damageTaken',['Human Shield','Punching Bag','Tank Engine','Bullet Magnet','Built Different']],['downs',['Floor Inspector','Nap Time','Weakest Link','Ground Control','Frequent Flyer']],
 ['abilities',['Grenadier','Special Delivery','Shock Value','Field Medic','Cooldown King']],['distance',['Marathoner','Tour Guide','Road Runner','Wrong Turn','Scenic Route']],
 ['bossDamage',['Boss Bully','Big Game','Core Crusher','Final Boss','Square Up']],['checkpoints',['Checkpoint Crew','Found the Way','Progress Report','Milestone Maker','Pathfinder']],
];
export const AWARDS: Award[] = [
 ...buckets.flatMap(([metric,titles])=>titles.map((title):Award=>({title,metric,direction:'high',minimum:metric==='shots'?5:1}))),
 ...['Moral Support','Just Happy to Be Here','Team Player','The Intern','Along for the Ride','Good Sport','Still Standing','Squad Goals','The Regular','Showed Up','Solid Backup','Nice Try'].map((title):Award=>({title,metric:'damage',direction:'low',fallback:true})),
];

