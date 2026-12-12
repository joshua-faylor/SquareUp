import { MapSchema, Schema, type } from '@colyseus/schema';
import type { PlayerClass } from '@squareup/shared';

export class PlayerState extends Schema {
 @type('string') id=''; @type('string') name=''; @type('string') color='#3b82f6'; @type('string') className:PlayerClass='damage';
 @type('number') x=0; @type('number') y=0; @type('number') hp=100; @type('number') maxHp=100; @type('boolean') downed=false; @type('number') revive=0;
 @type('boolean') ready=false; @type('boolean') connected=true; @type('boolean') host=false; @type('number') abilityAt=0; @type('number') invulnerableUntil=0; @type('number') switchedAtCheckpoint=-1;
 @type('number') damage=0; @type('number') bossDamage=0; @type('number') damageTaken=0; @type('number') shots=0; @type('number') hits=0; @type('number') kills=0; @type('number') healing=0; @type('number') revives=0; @type('number') downs=0; @type('number') abilities=0; @type('number') distance=0; @type('number') checkpoints=0;
}
export class EnemyState extends Schema {
 @type('string') id=''; @type('string') enemyType='chaser'; @type('number') x=0; @type('number') y=0; @type('number') hp=40; @type('number') maxHp=40; @type('number') nextAttack=0; @type('number') homeX=0; @type('number') homeY=0;
}
export class ShotState extends Schema {
 @type('string') id=''; @type('string') owner=''; @type('number') x=0; @type('number') y=0; @type('number') vx=0; @type('number') vy=0; @type('number') damage=0; @type('number') life=0; @type('boolean') enemy=false;
}
export class RoomState extends Schema {
 @type('string') code=''; @type('string') hostId=''; @type('string') phase='lobby'; @type('string') mapId='verdant'; @type('number') countdown=0; @type('number') elapsed=0; @type('number') wipes=0; @type('number') checkpoint=0; @type('string') boss=''; @type('number') bossHp=0; @type('number') bossMaxHp=0; @type('number') bossPhase=1;
 @type({map:PlayerState}) players=new MapSchema<PlayerState>(); @type({map:EnemyState}) enemies=new MapSchema<EnemyState>(); @type({map:ShotState}) shots=new MapSchema<ShotState>();
}
