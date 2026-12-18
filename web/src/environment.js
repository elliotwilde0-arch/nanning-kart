import * as THREE from 'three'

// World-anchored tiles reuse a fixed GPU allocation as the camera moves.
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
    m.receiveShadow=true
    m.castShadow=m.isInstancedMesh||/architecture|gantry|fence|foliage|hardware|panels|signage|tyre|parts/.test(m.name)
  })
  const size=2, radius=mobile?1:2, capacity=mobile?280:720
  const geometry=new THREE.OctahedronGeometry(1)
  const material=new THREE.MeshStandardMaterial({roughness:.93,flatShading:true})
  // Taper subpixel stones into the road before recycling a tile.
  material.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      float rangeXZ=distance(cameraPosition.xz,instanceMatrix[3].xz);
      transformed*=1.-smoothstep(${mobile?'1.3,2.0':'2.7,4.0'},rangeXZ);
    `)
  }
  const transform=new THREE.Object3D(), color=new THREE.Color()
  const tiles=new Map(),pool=[]
  const up=new THREE.Vector3(0,1,0), normal=new THREE.Vector3()
  function populate(i,j){
    const mesh=pool.pop()||new THREE.InstancedMesh(geometry,material,capacity)
    mesh.name='Asphalt aggregate'
    mesh.receiveShadow=true
    let seed=Math.imul(i,73856093)^Math.imul(j,19349663)
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
    let n=0
    for(let k=0;k<capacity;k++){
      const x=(i+rand())*size,z=(j+rand())*size
      const r=.003+rand()**2*.008, angle=rand()*Math.PI, shade=.046+rand()**2*.15
      const hit=world.groundAt(x,z)
      if(hit?.surface!=='ROAD')continue
      transform.position.set(x,hit.y+.0002,z)
      transform.quaternion.setFromUnitVectors(up,normal.set(hit.nx,hit.ny,hit.nz))
      transform.rotateY(angle)
      transform.scale.set(r,r*.31,r*.68)
      transform.updateMatrix()
      mesh.setMatrixAt(n,transform.matrix)
      mesh.setColorAt(n++,color.setRGB(shade,shade*.97,shade*.92))
    }
    mesh.count=n
    mesh.instanceMatrix.needsUpdate=true
    if(n)mesh.instanceColor.needsUpdate=true
    mesh.computeBoundingSphere()
    mesh.visible=n>0
    scene.add(mesh)
    tiles.set(i+','+j,{mesh,i,j})
  }
  let lastX,lastZ
  return function update(camera,show,shadows,grains){
    const p=camera.position
    const step=84/resolution
    sun.target.position.set(...[p.x,p.y,p.z].map(v=>Math.round(v/step)*step))
    sun.position.copy(sun.target.position).addScaledVector(dir,90)
    sun.castShadow=!!shadows
    const x=Math.floor(p.x/size),z=Math.floor(p.z/size)
    if(!show||!grains){
      for(const {mesh} of tiles.values())mesh.visible=false
      lastX=undefined
      return
    }
    if(x===lastX&&z===lastZ)return
    lastX=x;lastZ=z
    for(const [key,t] of tiles){
      if(Math.abs(t.i-x)>radius||Math.abs(t.j-z)>radius){
        scene.remove(t.mesh);pool.push(t.mesh);tiles.delete(key)
      }else t.mesh.visible=t.mesh.count>0
    }
    for(let i=x-radius;i<=x+radius;i++)for(let j=z-radius;j<=z+radius;j++)
      if(!tiles.has(i+','+j))populate(i,j)
  }
}
