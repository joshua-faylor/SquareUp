import { describe, expect, it } from 'vitest';
import { bossAttackCount,bossPhase,calculateAward,moveCircle,resolveRevive,reviveBaseSeconds,scaleForParty } from './index.js';
import { emptyStats } from '@squareup/shared';

describe('shared game balance rules',()=>{
 it('scales encounter population and boss health for eight players',()=>{const scale=scaleForParty(8);expect(scale.enemyCount).toBeCloseTo(5.55);expect(scale.enemyHp).toBeCloseTo(1.7);expect(scale.bossHp).toBeCloseTo(6.6);});
 it('caps revive duration and retains progress with no nearby helper',()=>{expect(reviveBaseSeconds(8)).toBe(9.8);expect(resolveRevive(.45,1,0,5)).toBe(.45);expect(resolveRevive(.45,1,2,5)).toBeCloseTo(.75);});
 it('exposes the three boss thresholds and every authored pattern',()=>{expect([bossPhase(100,100),bossPhase(65,100),bossPhase(30,100)]).toEqual([1,2,3]);expect(['Thorn Guardian','Furnace Titan','Abyss Sentinel','Sand Colossus','Cryo Warden'].every(b=>bossAttackCount(b)===4)).toBe(true);expect(bossAttackCount('Circuit Overlord')).toBe(5);});
 it('resolves obstacle collision by sliding and stays in bounds',()=>{const p=moveCircle(80,50,{x:1,y:1},100,1,[{x:100,y:0,w:20,h:100}],{w:200,h:100});expect(p.x).toBeLessThan(100);expect(p.y).toBeGreaterThan(50);});
 it('awards an eligible title even when stats are empty',()=>{expect(calculateAward(emptyStats(),0)).toBeTruthy();expect(calculateAward({...emptyStats(),bossDamage:120},0)).toBeTruthy();});
});
