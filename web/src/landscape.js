import * as THREE from 'three'

// circuit.py packs three meshes followed by a world-space shadow mask.
export async function readLandscape(buffer) {
  const stream = new Blob([buffer]).stream().pipeThrough(new DecompressionStream('gzip'))
  const raw = await new Response(stream).arrayBuffer()
  const view = new DataView(raw)
  let offset = 0
  const group = new THREE.Group()
  for (const name of ['trees','perimeter','pitSteel']) {
    const count = view.getUint32(offset,true), indices = view.getUint32(offset+4,true)
    offset += 8
    const pos = new Float32Array(count*3), rgb = new Float32Array(count*3)
    for(let i=0;i<pos.length;i++,offset+=2)pos[i]=view.getInt16(offset,true)/96
    for(let i=0;i<rgb.length;i++)rgb[i]=(view.getUint8(offset++)/255)**2
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position',new THREE.BufferAttribute(pos,3))
    geo.setAttribute('color',new THREE.BufferAttribute(rgb,3))
    geo.setIndex(new THREE.BufferAttribute(new Uint32Array(raw.slice(offset,offset+indices*4)),1))
    offset+=indices*4
    const material = name==='pitSteel' ? new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}) : leafMaterial()
    const mesh = new THREE.Mesh(geo,material)
    if(name==='trees')group.add(sprays(pos,rgb,material))
    mesh.name = name
    group.add(mesh)
  }
  if(raw.byteLength-offset!==1024*2048)throw Error('Invalid landscape mask')
  return {group,shade:new Uint8Array(raw,offset)}
}

// Static tufts sampled by triangle area. No camera-driven generation or LOD switches.
export function grass(geo) {
  let seed=147
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296
  const verts=[], colors=[], a=new THREE.Vector3(), b=a.clone(), c=a.clone(), n=a.clone()
  const p=geo.attributes.position, idx=geo.index.array
  for(let i=0;i<idx.length;i+=3){
    a.fromBufferAttribute(p,idx[i])
    b.fromBufferAttribute(p,idx[i+1]).sub(a)
    c.fromBufferAttribute(p,idx[i+2]).sub(a)
    const count=Math.floor(Math.abs(n.crossVectors(b,c).y)*.62+rand())
    for(let j=0;j<count;j++){
      let u=rand(),v=rand()
      if(u+v>1){u=1-u;v=1-v}
      n.copy(a).addScaledVector(b,u).addScaledVector(c,v)
      const h=.034+rand()**2*.135,t=rand()
      for(let k=0;k<3;k++){
        const angle=rand()*6.28, dx=Math.cos(angle)*.021,dz=Math.sin(angle)*.021
        verts.push(n.x-dx,n.y-.012,n.z-dz,n.x+dx,n.y-.012,n.z+dz,n.x+dz*3,n.y+h,n.z-dx*3)
        colors.push(.046,.074,.017,.046,.074,.017,.14+.23*t,.24+.12*t,.054+.055*t)
      }
    }
  }
  const blades=new THREE.BufferGeometry()
  blades.setAttribute('position',new THREE.Float32BufferAttribute(verts,3))
  blades.setAttribute('color',new THREE.Float32BufferAttribute(colors,3))
  return new THREE.Mesh(blades,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}))
}

// Project tyre footprints once. Max blending keeps vertical stacks from accumulating.
export function tyreShade(meshes,baked) {
  const data = baked || new Uint8Array(1024 * 2048)
  const center = new THREE.Vector3(), matrix = new THREE.Matrix4()
  for (const mesh of meshes) {
    const box = mesh.geometry.boundingBox
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, matrix)
      box.getCenter(center).applyMatrix4(matrix)
      const x = (center.x + 144) * 4 - .5, z = (center.z + 288) * 4 - .5
      for (let j = Math.floor(z)-4; j <= z+4; j++) {
        for (let k = Math.floor(x)-4; k <= x+4; k++) {
          if (k<0 || k>=1024 || j<0 || j>=2048) continue
          const d2 = (x-k)**2 + (z-j)**2
          const index = j * 1024 + k
          data[index] = Math.max(data[index], Math.round(245*Math.exp(-d2*.27)))
        }
      }
    }
  }
  const tex = new THREE.DataTexture(data,1024,2048,THREE.RedFormat)
  tex.magFilter = tex.minFilter = THREE.LinearFilter
  tex.needsUpdate = true
  return tex
}



// Trilinear filtering keeps fine detail stable at grazing angles and distance.
function leafMaterial() {
  const mat = new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})
  const pixels=new Uint8Array(256*256)
  let seed=502
  for(let i=0;i<pixels.length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    pixels[i]=seed>>>24
  }
  const noise=new THREE.DataTexture(pixels,256,256,THREE.RedFormat)
  noise.wrapS=noise.wrapT=THREE.RepeatWrapping
  noise.generateMipmaps=true
  noise.magFilter=THREE.LinearFilter
  noise.minFilter=THREE.LinearMipmapLinearFilter
  noise.needsUpdate=true
  mat.onBeforeCompile=shader=>{
    shader.uniforms.leafNoise={value:noise}
    shader.vertexShader='varying vec3 forestPos;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n forestPos=position;')
    shader.fragmentShader='varying vec3 forestPos; uniform sampler2D leafNoise;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 st=vec2(forestPos.x+.68*forestPos.z,forestPos.y-.31*forestPos.z);
      float light=texture2D(leafNoise,st*.009).r-.5;
      vec2 alt=vec2(forestPos.z-.41*forestPos.x,forestPos.y+.57*forestPos.x);
      light+=.87*(texture2D(leafNoise,alt*.024).r-.5);
      light+=.92*(texture2D(leafNoise,st*.067).r-.5);
      light+=.63*(texture2D(leafNoise,alt*.147).r-.5);
      diffuseColor.rgb*=vec3(1.01,.92,.99)*clamp(1.+1.11*light,.32,1.94);
    `)
  }
  return mat
}

// Opaque sprays soften silhouettes without alpha-tested leaves disappearing between mip levels.
function sprays(pos,rgb,material) {
  const v=[],c=[]
  let seed=141
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
  for(let k=0;k<pos.length;k+=3){
    if(rgb[k+1]<rgb[k]||random()<.27)continue
    const x=pos[k],y=pos[k+1],z=pos[k+2]
    const h=.13+.28*random()
    for(let i=0;i<2;i++){
      const dx=h*(random()*2-1),dz=h*(random()*2-1)
      v.push(x-dx,y-h*.32,z-dz,x+dx,y-h*.45,z+dz,x+dz,y+h,z-dx)
      for(const f of [.67,.97,1.52])c.push(rgb[k]*f,rgb[k+1]*f,rgb[k+2]*f)
    }
  }
  const g=new THREE.BufferGeometry()
  g.setAttribute('position',new THREE.Float32BufferAttribute(v,3))
  g.setAttribute('color',new THREE.Float32BufferAttribute(c,3))
  return new THREE.Mesh(g,material)
}
