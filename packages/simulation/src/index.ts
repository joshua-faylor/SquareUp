import type { PlayerClass, PlayerStats, Point } from '@squareup/shared';
import { CLASSES_DATA, BOSS_ATTACKS, AWARDS } from '@squareup/game-data';

export const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));
export const normalize=(p:Point):Point=>{const d=Math.hypot(p.x,p.y);return d>1?{x:p.x/d,y:p.y/d}:p;};
export const scaleForParty=(players:number)=>({enemyCount:1+.65*(players-1),enemyHp:1+.1*(players-1),bossHp:1+.8*(players-1)});
export const reviveBaseSeconds=(stagePlayers:number)=>Math.min(10,3.5+.9*(stagePlayers-1));
export const reviveRate=(helpers:number)=>helpers>0?1+.5*(helpers-1):0;
export const resolveRevive=(progress:number,delta:number,helpers:number,baseSeconds:number)=>helpers<1?progress:Math.min(1,progress+delta*reviveRate(helpers)/baseSeconds);
export const classStats=(className:PlayerClass)=>CLASSES_DATA[className];
export const bossPhase=(hp:number,maxHp:number)=>hp/maxHp<=.3?3:hp/maxHp<=.65?2:1;
export const bossAttackCount=(boss:string)=>BOSS_ATTACKS[boss]?.length??0;
export const calculateAward=(stats:PlayerStats,seed=0)=>{
 const eligible=AWARDS.filter(a=>!a.fallback&&((stats[a.metric]??0)>= (a.minimum??1)));
 const fallback=AWARDS.filter(a=>a.fallback);
 const pool=eligible.length?eligible:fallback;
 const eligibleByMetric=new Map<string,typeof pool>();
 for(const item of pool){const list=eligibleByMetric.get(item.metric)??[];list.push(item);eligibleByMetric.set(item.metric,list);}
 const metrics=[...eligibleByMetric.keys()];
 if(!metrics.length)return fallback[seed%fallback.length]!.title;
 const metric=metrics[seed%metrics.length]!;
 return eligibleByMetric.get(metric)![Math.floor(seed/Math.max(1,metrics.length))%eligibleByMetric.get(metric)!.length]!.title;
};
export function moveCircle(x:number,y:number,input:Point,speed:number,dt:number,walls:readonly{x:number;y:number;w:number;h:number}[],bounds:{w:number;h:number},r=18,walkable?:(x:number,y:number)=>boolean){
 const v=normalize(input);const dx=v.x*speed*dt,dy=v.y*speed*dt;const steps=Math.max(1,Math.ceil(Math.hypot(dx,dy)/Math.max(4,r*.45)));const sx=dx/steps,sy=dy/steps;let px=x,py=y;
 const collides=(cx:number,cy:number)=>walls.some(w=>{const qx=clamp(cx,w.x,w.x+w.w),qy=clamp(cy,w.y,w.y+w.h);return Math.hypot(cx-qx,cy-qy)<r;});
 for(let i=0;i<steps;i++){const nx=clamp(px+sx,r,bounds.w-r);if(!collides(nx,py)&&(!walkable||walkable(nx,py)))px=nx;const ny=clamp(py+sy,r,bounds.h-r);if(!collides(px,ny)&&(!walkable||walkable(px,ny)))py=ny;}
 return{x:px,y:py};
}
export const pointSegmentDistance=(p:Point,a:Point,b:Point)=>{const dx=b.x-a.x,dy=b.y-a.y,t=clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(p.x-(a.x+t*dx),p.y-(a.y+t*dy));};
export function isMapWalkable(p:Point,map:{nodes:readonly{id:string;x:number;y:number;radius:number}[];links:readonly[string,string][]}){return map.nodes.some(n=>distancePoint(p,n)<=n.radius)||map.links.some(([from,to])=>{const a=map.nodes.find(n=>n.id===from),b=map.nodes.find(n=>n.id===to);return Boolean(a&&b&&pointSegmentDistance(p,a,b)<=130);});}
const distancePoint=(a:Point,b:Point)=>Math.hypot(a.x-b.x,a.y-b.y);
export function applyDamage(hp:number,amount:number,invulnerable=false){return invulnerable?hp:Math.max(0,hp-Math.max(0,amount));}
export function stageStatsForCheckpoint<T extends {players:Record<string,PlayerStats>;elapsed:number}>(s:T){return structuredClone(s);}
