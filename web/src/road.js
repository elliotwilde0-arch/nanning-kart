import tireParams from './tire-params.json' with {type:'json'}
// 四轮采样。几何坡度来自碰撞网格，细碎路感和路肩纹理是按行驶距离生成的近似。
import {CONFIG,clamp} from './config.js'
export function resetRoad(k){
  k.tireLoad=k.kerb=k.bump=k.slip=k.travel=k.kerbLoad=0
  k.driveAccel=k.axleSpeed=k.longG=k.latG=k.unload=k.axleSlip=k.wheelAngle=k.cornerDrag=0
  k.frontSlip=k.rearSlip=k.frontAy=k.rearAy=k.rearLeftSlip=k.rearRightSlip=0
  k.frontUse=k.rearUse=k.axleDrag=k.rearDemand=k.frontDemand=0
  k.frontScale=k.rearScale=1
  k.frontGrip=k.rearGrip=1
  k.wheelHits=[]
}
export function contact(k,s,c,dt){
  const hits=k.wheelHits
  const speed=Math.abs(k.speed)
  let count=0
  for(let i=0;i<4;i++){
    const x=i%2?-.52:.52,z=i<2?.48:-.48
    hits[i]=k.world.groundAt(k.pos.x+c*x+s*z,k.pos.z-s*x+c*z,k.pos.y+.8)
    if(CONFIG.surfaces[hits[i]?.surface]?.rumble)count++
  }
  k.travel+=speed*dt
  const scale=Math.min(1,speed/16)
  k.kerbLoad=count/4
  k.kerb=Math.sqrt(k.kerbLoad)*scale
  function grip(h){
    const sf=CONFIG.surfaces[h?.surface]
    if(!sf?.drivable)return .25
    return sf.friction/.99*(sf.rumble? .81-.22*scale:1)
  }
  k.frontGrip=(grip(hits[0])+grip(hits[1]))/2
  k.rearGrip=(grip(hits[2])+grip(hits[3]))/2
  const t=k.travel
  const texture=scale*(.0025*Math.sin(t*2.7)+.0015*Math.sin(t*5.1))
  const target=texture+k.kerb*(.017*Math.sin(t*6.8)+.009)
  k.bump+=(target-k.bump)*Math.min(1,dt*85)
}
export function roadPlane(k,hit,s,c){
  const [a,b,d,e]=k.wheelHits
  if(!a||!b||!d||!e)return hit
  const y=(a.y+b.y+d.y+e.y)/4
  if(Math.abs(y-hit.y)>.18)return hit
  const side=clamp((a.y+d.y-b.y-e.y)/2.08,-.25,.25)
  const slope=clamp((a.y+b.y-d.y-e.y)/1.92,-.25,.25)
  const ny=1/Math.hypot(side,1,slope)
  return {y,nx:-(side*c+slope*s)*ny,ny,nz:(side*s-slope*c)*ny,surface:hit.surface}
}

// 简化双轴模型。按纵向加速度转移载荷，前后轴各自限制侧向加速度。
// 低速/倒车保留运动学转向，避免接近静止时的侧偏抖动。
export function steerAxles(k,v,lateral,accel,brake,dt){
  const K=CONFIG.kart, speed=Math.abs(v), half=K.wheelbase/2
  // Load transfer is filtered at physics rate, independent of rendering.
  const follow=1-Math.exp(-dt/.085)
  k.longG+=(clamp(accel/9.81,-1.25,1.25)-k.longG)*follow
  const transfer=clamp(.109*k.longG,-.095,.105)

  const drive=clamp(k.driveAccel/K.tractionAccel,0,1)
  const braking=clamp(brake*3,0,1)
  const blend=clamp((v-2)/3,0,1)
  // Both rear wheels run at a common circumferential speed. Bias toward the loaded wheel.
  const halfTrack=K.trackWidth*.5
  const delta=k.yawRate*halfTrack
  const denom=Math.max(speed,5)
  const unload=blend*clamp((Math.abs(k.latG)-.43)*.86+Math.abs(k.wheelAngle)*.34,0,.94)
  const bias=Math.sign(k.latG)*unload
  const rim=k.axleSpeed=v+blend*(delta*bias+denom*(drive*.042-brake*.035))
  k.rearLeftSlip=(rim-v-delta)/denom
  k.rearRightSlip=(rim-v+delta)/denom
  k.unload=unload
  const mismatch=Math.abs(delta)*(1-unload*unload)
  k.axleDrag=blend*tireParams.scrub*2*mismatch
  const twist=clamp(mismatch/denom*4,0,.45)
  k.frontDemand=.58*brake
  k.rearDemand=Math.min(1,Math.hypot(.52*brake+.62*drive,twist))
  // Longitudinal demand limits lateral force; last substep's lateral demand limits drive/braking.
  k.frontScale=k.frontGrip*(1-transfer)*ellipse(k.frontDemand)
  k.rearScale=k.rearGrip*(1+transfer)*ellipse(k.rearDemand)
  const front=K.latGripAccel*tireParams.grip*k.frontScale
  const rear=K.latGripAccel*tireParams.grip*k.rearScale
  const budget=Math.min(K.latGripAccel,front*.98,rear*.935)
  const angle=-k.steer*Math.min(K.maxSteer,Math.atan(K.wheelbase*budget*K.steerAssist/Math.max(v*v,2.25)))
  k.wheelAngle=angle
  const target=speed>.12?v*Math.tan(angle)/K.wheelbase:0

  const rSlip=half*k.yawRate-lateral
  // Slip angle in radians. Fade to kinematic steering below 5 m/s.
  k.frontSlip=angle-Math.atan2(lateral+half*k.yawRate,denom)
  k.rearSlip=Math.atan2(rSlip,denom)
  const f=k.frontAy=force(k.frontSlip,front,tireParams.frontB)
  const r=k.rearAy=force(k.rearSlip,rear,tireParams.rearB)
  k.frontUse=blend*Math.abs(f)/Math.max(.01,front)*ellipse(k.frontDemand)
  k.rearUse=blend*Math.abs(r)/Math.max(.01,rear)*ellipse(k.rearDemand)
  k.latG+=(blend*(f+r)/19.62-k.latG)*follow
  k.axleSlip=blend*drive*clamp((k.rearUse-.42)*1.8,0,1)
  k.cornerDrag=blend*Math.max(0,f*Math.tan(angle))*.5+k.axleDrag
  k.tireLoad=blend*Math.max(Math.abs(f)/Math.max(front,.01),Math.abs(r)/Math.max(rear,.01))
  const resist=.52*k.yawRate*(1-unload*unload)
  const yawAccel=(f-r)*half/(2*.31)-resist+(braking*14+blend*3+Math.max(0,v-14)*.95)*(target-k.yawRate)
  const yawLimit=1.26*K.latGripAccel/Math.max(speed,4)
  k.yawRate=clamp(k.yawRate+dt*(blend*yawAccel+(1-blend)*30*(target-k.yawRate)),-yawLimit,yawLimit)
  k.slip=blend*clamp((Math.max(Math.abs(k.frontSlip),Math.abs(k.rearSlip))-.031)*14,0,1)
  const slow=clamp(-lateral/dt,-rear,rear)
  return lateral+dt*(blend*(f+r)/2+(1-blend)*slow)
}

function ellipse(demand){return Math.sqrt(Math.max(0,1-demand*demand))}
export function force(alpha,cap,B){
  return cap*Math.sin(tireParams.shape*Math.atan(B*alpha))
}
