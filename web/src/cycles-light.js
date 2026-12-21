import {bakedTint,bakeWeight} from './lighting.js'
import * as THREE from 'three'

// Cycles DIFFUSE (direct + indirect, albedo excluded), in Blender vertex order.
export async function decodeLight(buffer) {
  const stream = new Blob([buffer]).stream().pipeThrough(new DecompressionStream('gzip'))
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer())
  const start = 4 + new DataView(bytes.buffer).getUint32(0,true)
  const directory = JSON.parse(new TextDecoder().decode(bytes.subarray(4,start)))
  return (name, count) => {
    const [offset,size] = directory[name] || []
    if (size !== count || start+offset+size*3 > bytes.length) throw Error('Light mismatch: '+name)
    return bytes.subarray(start+offset,start+offset+size*3)
  }
}

function shadeStatic(material, name, tires) {
  const previous = material.onBeforeCompile
  const key = material.customProgramCacheKey()
  const building = name==='architecture'
  const ground = ['grid','road','outer','kerb','verge','runoff','apron','staging','white','yellow'].includes(name)
  material.customProgramCacheKey = () => 'cycles-'+name+'-'+key
  material.onBeforeCompile = (shader,renderer) => {
    previous.call(material,shader,renderer)
    shader.uniforms.nkTint=bakedTint;shader.uniforms.nkWeight=bakeWeight
    // Feather the moving shadow map's last 9 m into the static bake.
    const shadows=THREE.ShaderChunk.shadowmap_pars_fragment.replace(
      'return mix( 1.0, shadow, shadowIntensity );',
      'vec2 edge=abs(shadowCoord.xy-.5); return mix(1.,shadow,shadowIntensity*(1.-smoothstep(.39,.495,max(edge.x,edge.y))));'
    )
    shader.fragmentShader=shader.fragmentShader.replace('#include <shadowmap_pars_fragment>',shadows)
    let input = 'attribute vec3 baked;'
    if(building) input+=' attribute float pane; varying float vPane;'
    let read = 'vBake=baked*(255.0/64.0);'
    if(building) read+='vPane=pane;'
    if (tires) {
      shader.uniforms.tireBake = {value:tires}
      input = 'uniform highp sampler2D tireBake; attribute vec2 bakeAddress;'
      read = `
        int slot=int(bakeAddress.x)+gl_InstanceID*int(bakeAddress.y)+gl_VertexID;
        vBake=texelFetch(tireBake,ivec2(slot%1024,slot/1024),0).rgb*(255.0/64.0);
      `
    }
    shader.vertexShader = input+' varying vec3 vBake; varying float vAltitude;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\n'+read+'\nvAltitude=position.y;')
    // Static windows never depend on the moving sun shadow map, camera vector or PMREM roughness.
    const finish = building ? `
      vec3 paint=diffuseColor.rgb;
      vec3 wall=paint*(vec3(.31,.315,.32)+.89*vBake);
      float skyBand=smoothstep(11.85,14.7,vAltitude);
      vec3 paneTint=mix(vec3(.04,.069,.082),vec3(.076,.118,.145),skyBand);
      vec3 windowColor=paneTint*(.93+.14*clamp(vBake,0.,1.))+.085*paint;
      outgoingLight=mix(wall,windowColor,vPane)*nkTint;` : `
      vec3 fixedDiffuse=diffuseColor.rgb*(${ground?'.11':'.28'}+vBake*1.04);
      outgoingLight=mix(totalDiffuse,fixedDiffuse*nkTint,(1.-${ground?'.36':'.23'})*nkWeight)+totalSpecular*${ground?'.67':'.28'}+totalEmissiveRadiance;`
    shader.fragmentShader = 'uniform vec3 nkTint; uniform float nkWeight;\n' + (building?'varying float vPane;':'')+'varying vec3 vBake; varying float vAltitude;\n'+shader.fragmentShader.replace(
      '#include <opaque_fragment>',finish+'\n#include <opaque_fragment>')
  }
}

export function applyLight(group,light) {
  const extras={trees:'Orchard',perimeter:'Low tree line',pitSteel:'Pit terraces and back straight'}
  const items=[]
  let count=0
  group.traverse(mesh=>{
    if(!mesh.isMesh)return
    const name=extras[mesh.name] || mesh.name.replace(/^vis_/,'')
    if(!name || name==='foliage')return
    const size=mesh.geometry.attributes.position.count
    const rgb=light(name,size*(mesh.isInstancedMesh?mesh.count:1))
    items.push({mesh,name,size,rgb})
    if(mesh.isInstancedMesh)count+=rgb.length/3
  })
  const data=new Uint8Array(4096*Math.ceil(count/1024))
  const texture=new THREE.DataTexture(data,1024,data.length/4096)
  let slot=0
  for(const {mesh,name,size,rgb} of items){
    const geometry=mesh.geometry
    if(mesh.isInstancedMesh){
      const address=new THREE.InstancedBufferAttribute(new Float32Array([slot,size]),2,false,mesh.count)
      geometry.setAttribute('bakeAddress',address)
      for(let i=0;i<rgb.length;i+=3,slot++){
        data[slot*4]=rgb[i]; data[slot*4+1]=rgb[i+1]; data[slot*4+2]=rgb[i+2]
      }
      if(!mesh.material.userData.cycles){
        shadeStatic(mesh.material,'tyre',texture)
        mesh.material.userData.cycles=true
      }
    }else if(extras[mesh.name]){
      const color=geometry.attributes.color
      for(let i=0;i<rgb.length;i++)color.array[i]*=.88+.46*rgb[i]/64
      color.needsUpdate=true
    }else{
      geometry.setAttribute('baked',new THREE.BufferAttribute(rgb,3,true))
      if(name==='architecture'){
        // Identify panes by their shared atlas island; avoid camera-dependent mip colour thresholds.
        const {uv,position}=geometry.attributes
        const pane=new Float32Array(size)
        const map=mesh.material.map
        for(let i=0;i<size;i++){
          const u=uv.getX(i)*map.repeat.x+map.offset.x
          const v=uv.getY(i)*map.repeat.y+map.offset.y
          if(u>.51 && u<.74 && v>.50 && v<.75 && position.getY(i)>11.6) pane[i]=1
        }
        geometry.setAttribute('pane',new THREE.BufferAttribute(pane,1))
      }
      shadeStatic(mesh.material,name)
    }
  }
  texture.needsUpdate=true
}
