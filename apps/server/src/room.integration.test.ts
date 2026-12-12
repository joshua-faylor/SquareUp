import { afterAll,beforeAll,describe,expect,it } from 'vitest';
import { createServer } from 'node:http';
import { Client as RoomClient } from '@colyseus/sdk';
import { createGameServer } from './app.js';

describe('authoritative multiplayer room',()=>{
 let gameServer:ReturnType<typeof createGameServer>['server'];let port:number;const clients:RoomClient[]=[];const rooms:any[]=[];
 beforeAll(async()=>{const probe=createServer();await new Promise<void>(resolve=>probe.listen(0,'127.0.0.1',resolve));port=(probe.address() as {port:number}).port;await new Promise<void>(resolve=>probe.close(()=>resolve()));gameServer=createGameServer().server;await gameServer.listen(port,'127.0.0.1');});
 afterAll(async()=>{for(const room of rooms)try{await room.leave();}catch{/* room was already closed */}await gameServer.gracefullyShutdown(false);});
 const newClient=()=>{const c=new RoomClient(`ws://127.0.0.1:${port}`);clients.push(c);return c;};
 const joinByCode=async(name:string,code:string)=>{const response=await fetch(`http://127.0.0.1:${port}/room/${code}`);if(!response.ok)throw new Error('Room code was not found');const data=await response.json() as {roomId:string};return newClient().joinById(data.roomId,{name} as any);};
 const until=async(predicate:()=>boolean,timeout=2500)=>{const end=Date.now()+timeout;while(Date.now()<end){if(predicate())return;await new Promise(r=>setTimeout(r,25));}throw new Error('Expected room state did not arrive before timeout');};
 it('creates a private code room, joins by code and enforces unique colors/readiness',async()=>{
  const host=await newClient().create('squareup',{name:'Host'});rooms.push(host);await until(()=>Boolean(host.state?.code));
  await until(()=>Boolean(host.state?.code));const friend=await joinByCode('Friend',host.state.code);rooms.push(friend);await until(()=>host.state.players.size===2&&friend.state.players.size===2);
  const colors=[...host.state.players.values()].map((p:any)=>p.color);expect(new Set(colors).size).toBe(2);
  host.send('start');await new Promise(r=>setTimeout(r,150));expect(host.state.phase).toBe('lobby');
  host.send('ready',true);friend.send('ready',true);await until(()=>[...host.state.players.values()].every((p:any)=>p.ready));
  friend.send('class','support');await until(()=>friend.state.players.get(friend.sessionId)?.className==='support');
  host.send('map','neon');await until(()=>host.state.mapId==='neon');expect([...host.state.players.values()].some((p:any)=>p.ready)).toBe(false);
  host.onMessage('stage',()=>{});friend.onMessage('stage',()=>{});host.onMessage('connection',()=>{});friend.onMessage('connection',()=>{});host.send('start');await new Promise(r=>setTimeout(r,100));expect(host.state.phase).toBe('lobby');
  host.send('ready',true);friend.send('ready',true);await until(()=>[...host.state.players.values()].every((p:any)=>p.ready));host.send('start');await until(()=>host.state.phase==='countdown');
 });
 it('restores a dropped player in the same session during the rejoin window',async()=>{const host=await newClient().create('squareup',{name:'Rejoin'});rooms.push(host);await until(()=>Boolean(host.state?.code));await until(()=>host.state.players.size===1);const oldSession=host.sessionId;const token=host.reconnectionToken;await host.leave(false);const resumed=await newClient().reconnect(token);rooms.push(resumed);await until(()=>resumed.state?.players?.get(oldSession)?.connected===true);expect(resumed.sessionId).toBe(oldSession);expect(resumed.state.players.size).toBe(1);});
 it('admits eight players and rejects the ninth',async()=>{
  const host=await newClient().create('squareup',{name:'Pilot 0'});rooms.push(host);const joined=[host];await until(()=>Boolean(host.state?.code));
  for(let i=1;i<8;i++){const r=await joinByCode(`Pilot ${i}`,host.state.code);rooms.push(r);joined.push(r);await until(()=>host.state.players.size===i+1);}
  await until(()=>host.state.players.size===8);expect(new Set([...host.state.players.values()].map((p:any)=>p.color)).size).toBe(8);
  await expect(joinByCode('Pilot 8',host.state.code).then(r=>{rooms.push(r);return r;})).rejects.toBeTruthy();
 });
});
