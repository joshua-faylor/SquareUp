import { createHash, randomUUID } from 'node:crypto';

export const ROOM_SCHEMA_VERSION = 1;
export const ROOM_CONTENT_VERSION = 'reconstructed-2026-12-11';
export const recoveryTokenHash = (token:string) => createHash('sha256').update(token).digest('hex');
export type RecoveryMember = { player_id:string; room_id:string; token_hash:string; join_order:number; expires_at:string };
export type RecoveryRow = { room_id:string; room_code:string; schema_version:number; content_version:string; snapshot:unknown; revision:number; updated_at:string; lease_expires_at:string; expires_at:string };

export class SupabaseRecoveryStore {
  private readonly url:string;
  private readonly key:string;
  constructor(url=process.env.SUPABASE_URL??'',key=process.env.SUPABASE_SERVICE_ROLE_KEY??'') { this.url=url.replace(/\/$/,'');this.key=key; }
  get enabled(){return Boolean(this.url&&this.key);}
  newRoomId(){return randomUUID();}
  private async request(path:string,init:RequestInit={}){
    if(!this.enabled)throw new Error('Supabase room recovery is not configured');
    const response=await fetch(`${this.url}/rest/v1/${path}`,{...init,signal:init.signal??AbortSignal.timeout(5000),headers:{apikey:this.key,Authorization:`Bearer ${this.key}`,'Content-Type':'application/json',...init.headers}});
    if(!response.ok)throw new Error(`Supabase recovery request failed (${response.status})`);
    return response;
  }
  async saveSnapshot(input:{roomId:string;code:string;revision:number;snapshot:unknown;leaseExpiresAt:string;expiresAt:string}):Promise<number>{
    const response=await this.request('rpc/squareup_save_room_snapshot',{method:'POST',body:JSON.stringify({p_room_id:input.roomId,p_room_code:input.code,p_schema_version:ROOM_SCHEMA_VERSION,p_content_version:ROOM_CONTENT_VERSION,p_snapshot:input.snapshot,p_expected_revision:input.revision,p_lease_expires_at:input.leaseExpiresAt,p_expires_at:input.expiresAt})});
    return Number(await response.json());
  }
  async saveMember(member:RecoveryMember){await this.request('room_members?on_conflict=player_id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(member)});}
  async deleteMember(playerId:string){await this.request(`room_members?player_id=eq.${encodeURIComponent(playerId)}`,{method:'DELETE'});}
  async loadRoom(code:string):Promise<{row:RecoveryRow;members:RecoveryMember[]}|null>{
    const tombstones=await this.request(`room_tombstones?room_code=eq.${encodeURIComponent(code)}&expires_at=gt.${encodeURIComponent(new Date().toISOString())}&select=room_id&limit=1`);
    if((await tombstones.json() as unknown[]).length)return null;
    const rooms=await this.request(`room_recovery?room_code=eq.${encodeURIComponent(code)}&expires_at=gt.${encodeURIComponent(new Date().toISOString())}&select=*&limit=1`);
    const rows=await rooms.json() as RecoveryRow[];const row=rows[0];if(!row)return null;
    const membersResponse=await this.request(`room_members?room_id=eq.${encodeURIComponent(row.room_id)}&expires_at=gt.${encodeURIComponent(new Date().toISOString())}&select=*&order=join_order.asc`);
    return {row,members:await membersResponse.json() as RecoveryMember[]};
  }
  async closeRoom(roomId:string,code:string,expiresAt:string){
    await this.request('room_tombstones?on_conflict=room_id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({room_id:roomId,room_code:code,expires_at:expiresAt})});
    await this.request(`room_recovery?room_id=eq.${encodeURIComponent(roomId)}`,{method:'DELETE'});
  }
  async pruneExpired(now=new Date().toISOString()){
    await Promise.all(['room_members','room_recovery','room_tombstones'].map(table=>this.request(`${table}?expires_at=lt.${encodeURIComponent(now)}`,{method:'DELETE'})));
  }
}

export const recoveryStore=new SupabaseRecoveryStore();
