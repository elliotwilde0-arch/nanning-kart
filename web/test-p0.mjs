import assert from 'node:assert/strict'
import {zones,csvRows} from './src/telemetry.js'
import {choosePad} from './src/gamepads.js'
import {frameStats} from './src/frame-stats.js'

const samples=[.8,0,.12,0,.4,.08,.05,.04,.15,.22,.08].map((brake,i)=>({
  speed:i===0?3:45,brake,split:Number(i===9)
}))
assert.deepEqual(zones(samples).map(z=>[z.start,z.end,z.status]),[
  [2,2,'released'],[4,6,'released'],[8,8,'split'],[9,10,'open']
])
assert.deepEqual(csvRows(samples).slice(1).map(r=>Number(r.split(',').at(-2))),[0,0,1,0,2,2,2,0,3,4,4])
assert.deepEqual(zones([]),[])

function device(index,id,mapping){
  return {index,id,mapping,connected:true,axes:[0,0,0,0,0,0],
    buttons:Array.from({length:16},()=>({pressed:false,value:0}))}
}
const ps=device(1,'DualSense','')
const virtual=device(0,'Virtual','standard')
const devices=[virtual,ps],lock='1|DualSense'
const read=()=>choosePad(devices,lock).pad
assert.equal(read().buttons[7].value,0)
virtual.buttons[0].pressed=true
assert.equal(read().index,1)
for(const v of [-1,0,1]){
  ps.axes[3]=ps.axes[4]=v
  for(const n of [6,7])assert.equal(read().buttons[n].value,(v+1)/2)
}
ps.connected=false
assert.equal(read(),undefined)
assert.equal(choosePad(devices).pad.index,0)
ps.connected=true
ps.axes.fill(0)
assert.equal(read().buttons[6].value,0)
ps.buttons[1].pressed=true
assert.equal(choosePad(devices).pad.index,1)
assert.equal(read().buttons[0].pressed,true)

globalThis.document={hidden:false,querySelector:()=>({})}
const measure=frameStats(),diag={state:'drive',stepOverflow:3}
for(const t of [10,20,40,70,270])measure(t,true,diag)
diag.state='paused'
diag.stepOverflow++
measure(280,false,diag)
assert.match(diag.frameReport,/中位 25.0 ms · P95 200.0 ms · 物理积压 1 次/)
console.log('P0 OK')
