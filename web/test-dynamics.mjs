import assert from 'node:assert/strict'
import {KartSim} from './src/kart.js'
import {CONFIG} from './src/config.js'
import {VEHICLES,buildKartConfig} from './src/vehicles.js'
const world={resolveCircle:()=>null,groundAt:()=>({surface:'ROAD',nx:0,ny:1,nz:0,y:0})}
for(const v of VEHICLES){
  Object.assign(CONFIG.kart,buildKartConfig(v))
  const kart=new KartSim(world)
  kart.vz=17
  let peak=0
  for(let i=0;i<2400;i++){
    const steer=Math.sin(i/226)
    const brake=i>=1500 && i<1660?.72:0
    kart.step(1/240,{steer,throttle:brake?0:.81,brake})
    for(const key of ['longG','latG','wheelAngle','axleSlip','yawRate','speed'])assert.ok(Number.isFinite(kart[key]))
    assert.ok(kart.unload>=0 && kart.unload<=.94)
    peak=Math.max(peak,kart.unload)
  }
  assert.ok(peak>.18)
  kart.placeAt(0,0,0)
  for(const key of ['longG','latG','wheelAngle','axleSlip','unload','slip'])assert.equal(kart[key],0)
  console.log(v.id,'peak unloading',peak.toFixed(2))
}
