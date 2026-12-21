import assert from 'node:assert/strict'
import {force,resetRoad,steerAxles} from './src/road.js'
import params from './src/tire-params.json' with {type:'json'}
for(const B of [params.frontB,params.rearB]){
  const peak=Math.tan(Math.PI/(2*params.shape))/B
  assert.ok(Math.abs(force(peak,14.8,B)-14.8)<1e-8)
  assert.ok(force(.32,14.8,B)<force(peak,14.8,B))
  assert.equal(force(-.05,14.8,B),-force(.05,14.8,B))
}
function step(brake,drive,latG,yawRate){
  const k={steer:-.72,yawRate}
  resetRoad(k)
  Object.assign(k,{latG,driveAccel:drive})
  steerAxles(k,18,0,0,brake,1/240)
  for(const axle of ['front','rear'])assert.ok(Math.hypot(k[axle+'Demand'],k[axle+'Use'])<=1.000001)
  return k
}
const free=step(0,0,0,.6),braking=step(1,0,0,.6),power=step(0,9,0,.6)
assert.ok(braking.frontScale<free.frontScale && power.rearScale<free.rearScale)
assert.ok(free.rearLeftSlip<0 && free.rearRightSlip>0)
assert.ok(free.axleDrag>step(0,0,1.4,.6).axleDrag)
assert.equal(step(0,0,0,0).axleDrag,0)
console.log('Combined slip, saturation and axle unloading OK')
