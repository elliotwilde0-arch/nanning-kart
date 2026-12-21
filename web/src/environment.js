import * as THREE from 'three'

// Keep the sun snapped to its depth map grid.
export function buildEnvironment(renderer,scene,track,sun,dir,world,mobile){
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=THREE.PCFSoftShadowMap
  const resolution=mobile?768:2048
  sun.castShadow=true
  sun.shadow.mapSize.set(resolution,resolution)
  Object.assign(sun.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:1,far:180})
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.bias=-.00016
  sun.shadow.normalBias=.026
  scene.add(sun.target)
  track.traverse(m=>{
    if(!m.isMesh)return
    m.receiveShadow=!m.material.isMeshBasicMaterial
    m.castShadow=m.isInstancedMesh||/architecture|gantry|fence|pitSteel|hardware|panels|signage|tyre|parts/.test(m.name)
  })
  const grains=track.userData.aggregate
  return function update(camera,show,shadows,enabled){
    const p=camera.position,step=84/resolution
    sun.target.position.set(Math.round(p.x/step)*step,Math.round(p.y/step)*step,Math.round(p.z/step)*step)
    sun.position.copy(sun.target.position).addScaledVector(dir,90)
    sun.castShadow=!!shadows
    if(grains)grains.value=show && enabled ? 1 : 0
  }
}
