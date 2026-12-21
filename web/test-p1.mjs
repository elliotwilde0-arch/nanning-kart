import assert from 'node:assert/strict'
import {archive,retain,at,corners,progress} from './src/lap-archive.js'
import {storageKeyFor} from './src/store.js'
import {makeCourse} from './src/course.js'

let laps=[]
for(let ms=70;ms<80;ms++)laps=retain(laps,{ms})
assert.deepEqual(laps.map(l=>l.ms),[79,78,77,76,75,70])
assert.deepEqual(retain(laps,{ms:60}).map(l=>l.ms),[60,79,78,77,76])
const db=archive(),a=storageKeyFor('otk_kz'),b=storageKeyFor('trkg200')
await db.save(a,laps[0])
assert.deepEqual(await db.read(b),{laps:[],offline:true})
await db.save(b,laps[1])
await db.erase(a)
assert.equal((await db.read(a)).laps.length,0)
assert.equal((await db.read(b)).laps[0].ms,78)

const route=Array.from({length:101},(_,i)=>{
  const f=2*Math.PI*i/100
  return [20*Math.cos(f),0,20*Math.sin(f),i]
})
const course=makeCourse({routes:{fast_lane:route}})
const data=Array.from({length:101},(_,i)=>({...course.lane[(i+95)%100],time:i}))
const gates=[95,25,60].map(s=>({s}))
const meters=progress(course,data,gates,[30000,35000,35000])
assert.equal(meters[5],5)
assert.equal(meters.at(-1),100)
assert.equal(progress(course,data.slice(0,70)),null)
assert.equal(progress(course,data,gates,[55000,10000,35000]),null)
assert.equal(progress(course,[...data.slice(0,40),...data.slice(60)]),null)
const lap={meters,data:data.map((p,i)=>({...p,speed:Math.abs(i-40)+40,distance:i*1.1}))}
const ref={meters,data:lap.data.map((p,i)=>({...p,time:i*.9,speed:p.speed+3,distance:i}))}
assert.equal(at(lap,20.5).time,20.5)
const [pair]=corners(lap,ref,[{start:30,end:45}],[{start:33,end:46}])
assert.equal(pair.brake,-3)
assert.equal(pair.low,40)
assert.equal(pair.refLow,43)
assert.equal(pair.exit,76)
assert.equal(pair.gain.toFixed(1),'4.6')
assert.equal(pair.delta.toFixed(1),'7.6')
assert.deepEqual(corners(lap,ref,[{start:30,end:45}],[{start:60,end:70}]),[null])
console.log('P1 OK')
