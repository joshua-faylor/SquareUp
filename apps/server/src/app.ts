import { createServer } from 'node:http';
import { Server,matchMaker } from '@colyseus/core';
import { WebSocketTransport } from '@colyseus/ws-transport';
import { SquareUpRoom } from './room.js';
import { recoveryStore, ROOM_CONTENT_VERSION, ROOM_SCHEMA_VERSION } from './recovery.js';

export function createGameServer(){
 const http=createServer();const failures=new Map<string,number[]>();
 const allowedOrigins=(process.env.CLIENT_ORIGINS??'http://localhost:5173,https://joshua-faylor.github.io').split(',').map(x=>x.trim());
 const server=new Server({transport:new WebSocketTransport({server:http}),greet:false,auth:false,express:(app:any)=>{
  app.set('trust proxy',1);
  app.use((req:any,res:any,next:any)=>{const origin=req.headers.origin;if(origin&&allowedOrigins.includes(origin))res.setHeader('Access-Control-Allow-Origin',origin);res.setHeader('Vary','Origin');res.setHeader('Access-Control-Allow-Methods','GET, OPTIONS');res.setHeader('Access-Control-Allow-Headers','Content-Type');if(req.method==='OPTIONS'){res.sendStatus(204);return;}next();});
  app.get('/health',(_req:any,res:any)=>res.json({status:'ok',game:'squareup'}));
  app.get('/room/:code',async(req:any,res:any)=>{const clientIp=String(req.ip??req.socket.remoteAddress??'unknown');const now=Date.now();const recent=(failures.get(clientIp)??[]).filter(t=>now-t<60_000);if(recent.length>=10){res.status(429).json({error:'Too many room lookups. Try again shortly.'});return;}const roomCode=String(req.params.code??'').toUpperCase();if(!/^[A-HJ-NP-Z2-9]{6}$/.test(roomCode)){recent.push(now);failures.set(clientIp,recent);res.status(404).json({error:'Room not found.'});return;}const matches=await matchMaker.query({name:'squareup',code:roomCode});const room=matches.find((item:any)=>item.metadata?.code===roomCode);if(room){res.json({roomId:room.roomId});return;}if(recoveryStore.enabled){try{const recovery=await recoveryStore.loadRoom(roomCode);if(recovery){if(recovery.row.schema_version!==ROOM_SCHEMA_VERSION||recovery.row.content_version!==ROOM_CONTENT_VERSION){res.status(409).json({error:'This saved room uses an incompatible version.'});return;}const restored=await matchMaker.createRoom('squareup',{code:roomCode,recovery});res.json({roomId:restored.roomId,recovered:true});return;}}catch(error){req.log?.warn?.(error);}}
   recent.push(now);failures.set(clientIp,recent);res.status(404).json({error:'Room not found.'});});
 }});
 server.define('squareup',SquareUpRoom);
 return{http,server};
}
