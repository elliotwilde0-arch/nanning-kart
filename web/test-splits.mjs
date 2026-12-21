import assert from 'node:assert/strict'
import {newStint} from './src/splits.js'
import {defaultStore,recordLap,clearRecords,saveStore,loadStore,storageKeyFor} from './src/store.js'
const data=new Map()
globalThis.localStorage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)}
const s=defaultStore(),stint=newStint()
function lap(sectorsMs,valid=true){
 const e={sectorsMs,valid,lapTimeMs:sectorsMs.reduce((a,b)=>a+b)}
 const row=stint.finish(e,[...Array.from({length:3},(_,i)=>s.sectorBest[i]),s.best?.ms])
 recordLap(s,e)
 return row.colors
}
assert.deepEqual(lap([18000,20000,19000]),Array(4).fill('purple'))
stint.reset()
assert.deepEqual(lap([19000,20000,20000]),Array(4).fill('green'))
assert.deepEqual(lap([17000,21000,19500]),['purple','yellow','green','green'])
assert.deepEqual(lap([13000,17000,12000],false),Array(4).fill('invalid'))
assert.deepEqual(lap([17000,21000,19500]),Array(4).fill('yellow'))
for(let i=0;i<6;i++)lap([18000,20000,19000])
assert.equal(stint.rows.length,5)
const key=storageKeyFor('otk_kz')
saveStore(s,key)
assert.deepEqual(loadStore(key).store.sectorBest,[17000,20000,19000])
assert.deepEqual(loadStore(storageKeyFor('other')).store.sectorBest,[])
delete s.sectorBest
saveStore(s,key)
assert.deepEqual(loadStore(key).store.sectorBest,[18000,20000,19000])
clearRecords(s)
assert.deepEqual(s.sectorBest,[])
console.log('PASS splits')
