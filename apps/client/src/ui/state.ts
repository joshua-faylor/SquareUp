/** Snapshot a Schema collection, native Map, or JSON-shaped object for React rendering. */
export function collectionSnapshot<T extends object>(value:unknown):Map<string,T>{
 if(value&&typeof (value as {entries?:unknown}).entries==='function')return new Map(Array.from((value as {entries:()=>Iterable<[string,T]>}).entries(),([id,item])=>[id,{...item}]));
 if(value&&typeof value==='object')return new Map(Object.entries(value).map(([id,item])=>[id,{...(item as T)}]));
 return new Map();
}
