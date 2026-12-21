import {KartSim} from './src/kart.js'
import {buildCollisionWorld} from './src/collision.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { gunzipSync } from 'node:zlib'
const dir=new URL('./public/assets/track/',import.meta.url)
const track=JSON.parse(fs.readFileSync(new URL('track.json',dir)))
const packageInfo=JSON.parse(fs.readFileSync(new URL('./src/asset-manifest.json',import.meta.url))).track
const packed=Buffer.concat(packageInfo.blocks.map((hash,i)=>fs.readFileSync(new URL('part-'+i+'-'+hash+'.bin',dir))))
const directoryLength=packed.readUInt32LE(0)
const directory=JSON.parse(packed.subarray(4,4+directoryLength).toString())
const [offset,length,codec]=directory['collision.bin']
assert.equal(codec,1)
const unpacked=gunzipSync(packed.subarray(4+directoryLength+offset,4+directoryLength+offset+length))
const world=buildCollisionWorld(unpacked.buffer.slice(unpacked.byteOffset,unpacked.byteOffset+unpacked.byteLength),track)
import {LapSession} from './src/lap.js'
import {makeCourse} from './src/course.js'
import {CONFIG} from './src/config.js'
import {VEHICLES,buildKartConfig} from './src/vehicles.js'
const course=makeCourse(track),a=course.lane,N=a.length,t=course.tangents
const car=VEHICLES.find(v=>v.id==='acfl')
Object.assign(CONFIG.kart,buildKartConfig(car))
const k=new KartSim(world),lap=new LapSession(track,course)
let i=N-16
k.placeAt(a[i].x,a[i].z,Math.atan2(t[i].x,t[i].z),a[i].y)
lap.resync(k.pos)
import {tireSample,csvRows} from './src/telemetry.js'
const rows=[]
let meters=0
let off=0,peak=0,completed=0
for(let j=0;j<240*205;j++){
 const v=k.speed
 i=course.nearestIndex(k.pos.x,k.pos.z,i)
 const p=a[(i+Math.round(4+v*.23))%N],x=p.x-k.pos.x,z=p.z-k.pos.z
 const curv=2*(x*Math.cos(k.yaw)-z*Math.sin(k.yaw))/(x*x+z*z)
 let limit=28
 for(let r=0;r<=35;r+=2){
  const u=t[(i+r+N-3)%N],w=t[(i+r+3)%N],bend=Math.hypot(u.x-w.x,u.z-w.z)/9
  limit=Math.min(limit,Math.sqrt(13.9/Math.max(.001,bend)+2*8*r*1.5))
 }
 const old={...k.pos}
 const command={steer:-curv*Math.max(4,v*v)/12.9,throttle:Math.min(1,Math.max(0,(limit-v)*3)),brake:Math.min(1,Math.max(0,(v-limit)*2))}
 command.steer=Math.max(-1,Math.min(1,command.steer))
 k.step(1/240,command)
 meters+=Math.hypot(k.pos.x-old.x,k.pos.z-old.z)
 if(process.argv[2] && j%12===0){
  const x=k.pos.x,z=k.pos.z
  rows.push({time:(j+1)/240,x,z,speed:k.speedKmh,gas:command.throttle,brake:command.brake,steer:command.steer,
    distance:meters,offset:(x-a[i].x)*t[i].z-(z-a[i].z)*t[i].x,split:Number(j===0),...tireSample(k)})
 }
 peak=Math.max(peak,k.speedKmh)
 const ev=lap.update(old,k.pos,j/240,(j+1)/240)
 if(!k.wheelHits.some(h=>CONFIG.surfaces[h?.surface]?.valid))off+=1/240;else off=Math.max(0,off-3/240)
 if(off>.3)lap.addInvalid('out')
 for(const e of ev)if(e.type==='lap'){assert.equal(e.valid,true); completed++}
}
assert.equal(completed,3);assert.ok(peak>96 && peak<99)



import {defaultStore,storageKeyFor,recordLap,saveStore,loadStore} from './src/store.js'
// Timing-only replay through the real gate coordinates at 80 km/h.
lap.resetAll()
let at=0,prev=a.at(-6)
const store=defaultStore()
for(let n=0;n<4;n++)for(const point of a){
 const dt=Math.hypot(point.x-prev.x,point.z-prev.z)*3.6/80
 for(const event of lap.update(prev,point,at,at+dt)){
   if(event.type!=='lap')continue
   assert.ok(event.lapTimeMs>53000 && event.lapTimeMs<54000)
   assert.equal(event.valid,true)
   assert.equal(event.sectorsMs.length,3)
   recordLap(store,event)
 }
 at+=dt
 prev=point
}
assert.equal(store.stats.valid,3)
const db=new Map(),key=storageKeyFor(car.id)
globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)}
assert.ok(saveStore(store,key))
assert.deepEqual(loadStore(key).store,store)
for(const [ms,reason] of [[29999,'short'],[30000,null],[59999,null],[60000,null],[180000,null],[180001,'long'],[53132,'out'],[53132,'reverse'],[53132,'cut']]){
 lap.resetAll()
 const events=[]
 lap.handleGate(lap.gates[0],0,events)
 if(reason==='out'||reason==='reverse')lap.addInvalid(reason)
 if(reason!=='cut')lap.handleGate(lap.gates[1],ms/3000,events)
 lap.handleGate(lap.gates[2],ms/1500,events)
 lap.handleGate(lap.gates[0],ms/1000,events)
 assert.equal(lap.lastLap.valid,!reason)
 assert.deepEqual(lap.lastLap.reasons,reason?[reason]:[])
}
console.log('ACFL timing, gates and reload OK',store.top5.map(x=>x.ms))

if(rows.length)fs.writeFileSync(process.argv[2],csvRows(rows).join('\n')+'\n')
