import { describe,expect,it } from 'vitest';
import { collectionSnapshot } from './state.js';

describe('collectionSnapshot',()=>{
 it('copies a Map-like schema collection into a native Map',()=>{
  const source={entries:()=>new Map([['session-1',{name:'Pilot'}]]).entries()};
  const snapshot=collectionSnapshot<{name:string}>(source);
  expect(snapshot).toBeInstanceOf(Map);
  expect(snapshot.get('session-1')).toEqual({name:'Pilot'});
 });
 it('accepts a JSON-shaped collection while a schema is initializing',()=>{
  const snapshot=collectionSnapshot<{name:string}>({ 'session-2':{name:'Pilot 2'} });
  expect(snapshot.get('session-2')).toEqual({name:'Pilot 2'});
 });
 it('returns an empty map for an uninitialized value',()=>expect(collectionSnapshot({})).toEqual(new Map()));
});
