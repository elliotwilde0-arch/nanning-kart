import * as THREE from 'three'

export async function loadDetails(read,aniso) {
  const [tile,encoded]=await Promise.all(['grain','rubber'].map(name=>read('./assets/track/'+name+'.bin')))
  const data=new Uint8Array(encoded),mask=new Uint8Array(2048*4096)
  let pos=0
  for(let i=0;i<data.length;){
    const b=data[i++]
    if(b)mask[pos++]=b
    else pos+=data[i++]+256*data[i++]
  }
  if(pos!==mask.length||tile.byteLength!==512*512*4)throw Error('Invalid surface detail data')
  function texture(bytes,w,h,fmt,repeat){
    const tex=new THREE.DataTexture(bytes,w,h,fmt)
    if(repeat)tex.wrapS=tex.wrapT=THREE.RepeatWrapping
    tex.generateMipmaps=true
    tex.minFilter=THREE.LinearMipmapLinearFilter
    tex.magFilter=THREE.LinearFilter
    tex.anisotropy=Math.min(aniso,4)
    tex.needsUpdate=true
    return tex
  }
  return {aggregate:{value:1},wear:weathering(),grain:texture(new Uint8Array(tile),512,512,THREE.RGBAFormat,true),
    rubber:texture(mask,2048,4096,THREE.RedFormat,false)}
}

// 静态赛道使用米制 XZ 坐标，避免原图集的 UV 接缝。不同尺度共用一张颗粒图。
const layers={
  road:`
    float tire = texture2D(nkRubber,(nkXZ+vec2(144.,288.))/vec2(256.,512.)).r;
    vec3 base = diffuseColor.rgb;
    float gray = dot(base,vec3(.299,.587,.114));
    base=mix(base,vec3(gray)*vec3(1.015,1.,.975),.72);
    base=mix(base,vec3(.205,.221,.231),.43);
    diffuseColor.rgb=base*(.69+.70*grain+.24*patches)*(1.-tire*.84);
    vec2 wear=texture2D(nkWear,mat2(.96,.28,-.28,.96)*nkXZ/19.).rg;
    diffuseColor.rgb*=1.-.57*wear.r-wear.g*(.42+.33*tire);
    nkRough=.84-.29*tire+.11*grain;
  `,
  grid:`
    vec3 base=diffuseColor.rgb;
    float marking=smoothstep(.44,.76,base.g);
    vec3 asphalt=mix(base,vec3(.235,.24,.246),.68)*(.69+.71*grain+.24*patches);
    vec2 wear=texture2D(nkWear,mat2(.96,.28,-.28,.96)*nkXZ/19.).rg;
    diffuseColor.rgb=mix(asphalt,base*(.87+.29*grain),marking)*(1.-.51*wear.r-.42*wear.g);
    nkRough=.84+.09*grain;
  `,
  kerb:`
    float scars=texture2D(nkGrain,nkXZ*.72).a;
    float chip=smoothstep(.16,.39,grain+patches*.35+.43*(scars-.5));
    vec3 paint=diffuseColor.rgb;
    paint=mix(vec3(dot(paint,vec3(.3,.59,.11))),paint,.86);
    diffuseColor.rgb=mix(max(paint,vec3(.012)),vec3(.28,.25,.21),chip*.72)*(.79+.48*grain+.22*patches);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.215,.202,.178),chip*.71);
    diffuseColor.rgb*=1.-.58*texture2D(nkWear,nkXZ/7.).r;
    nkRough=.68+chip*.23+.14*grain;
  `,
  apron:`nkRough=.9;`,
  staging:`nkRough=.88;`,
  runoff:`
    float fleck=smoothstep(.19,.45,grain);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.38,.31),.32)*(.82+.67*grain+.39*patches)+fleck*.045;
    nkRough=.94;
  `,
  outer:`
    float straw=texture2D(nkGrain,nkXZ*.083).a-.5;
    vec3 turf=mix(vec3(.043,.102,.031),vec3(.27,.247,.075),smoothstep(-.32,.43,patches+straw*.54));
    diffuseColor.rgb=mix(diffuseColor.rgb,turf,.76)*(.99+(fine.a-.5)*1.12+grain*.46+patches*.31);
    float tufts=texture2D(nkGrain,nkXZ*vec2(.53,1.05)).a;
    diffuseColor.rgb*=vec3(.87,1.,.89)*(.8+.4*tufts);
    nkRough=.97;
  `
}
export function detailSurface(mat,details){
  const name=mat.name==='verge'?'outer':mat.name
  if(!details||!layers[name])return
  const tileSize={grid:2.45,road:2.45,kerb:1.8,runoff:3.3,outer:3.8,apron:3.2,staging:3.2}[name]
  mat.customProgramCacheKey=()=> 'nk-surface-'+name
  mat.onBeforeCompile=shader=>{
    shader.uniforms.nkAggregate=details.aggregate
    shader.uniforms.nkWear={value:details.wear}
    shader.uniforms.nkShade={value:details.shade}
    shader.uniforms.nkGrain={value:details.grain}
    shader.uniforms.nkRubber={value:details.rubber}
    shader.vertexShader='varying vec2 nkXZ;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nnkXZ=position.xz;')
    shader.fragmentShader='varying vec2 nkXZ; uniform float nkAggregate; uniform sampler2D nkGrain,nkRubber,nkShade,nkWear;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`#include <map_fragment>
        vec4 fine=texture2D(nkGrain,nkXZ/${tileSize});
        float grain=fine.b-.5;
        float patches=texture2D(nkGrain,mat2(.8,-.6,.6,.8)*nkXZ*.023).b-.5;
        float nkRough=.9;
        ${layers[name]}
        ${name==='road'||name==='grid'?`
        // Fine stones from the existing mipmapped normal/grain tile. No CPU triangle queries.
        if(nkAggregate>.5){
          vec4 stone=texture2D(nkGrain,mat2(.8,.6,-.6,.8)*nkXZ*.93);
          float peak=smoothstep(.18,.39,abs(stone.b-.5));
          diffuseColor.rgb*=1.+(stone.b-.5)*(.24+.68*peak);
          fine.rg+=(stone.rg-.5)*.49;
          nkRough+=.085*peak;
        }`:''}
        float contact=texture2D(nkShade,(nkXZ+vec2(144.,288.))/vec2(256.,512.)).r;
        diffuseColor.rgb*=1.-.68*contact;`)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        roughnessFactor=clamp(mix(roughnessFactor,nkRough,.82),.4,1.);`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        normal=normalize(normal+mat3(viewMatrix)*vec3(fine.r-.5,0.,fine.g-.5)*.39);`)
  }
}
// Red = fine cracks, green = scattered rubber. A repeat spans 19 metres.
function weathering(){
  const tile=document.createElement('canvas')
  tile.width=tile.height=1024
  const ctx=tile.getContext('2d')
  ctx.fillStyle='black';ctx.fillRect(0,0,1024,1024)
  let seed=7281
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
  function fissure(x,y,a,length,width){
    ctx.strokeStyle='#ff0000';ctx.lineWidth=width
    ctx.beginPath();ctx.moveTo(x,y)
    const forks=[]
    for(let i=0;i<length;i++){
      a+=(rnd()-.5)*.88
      x+=Math.cos(a)*4;y+=Math.sin(a)*4
      ctx.lineTo(x,y)
      if(width>1&&rnd()<.065)forks.push([x,y,a+1.1,10,.75])
    }
    ctx.stroke()
    for(const f of forks)fissure(...f)
  }
  for(let i=0;i<9;i++)fissure(190+640*rnd(),190+640*rnd(),6.28*rnd(),18+24*rnd(),1.35)
  ctx.fillStyle='#00ff00'
  for(let i=0;i<1450;i++){
    ctx.beginPath();ctx.ellipse(1024*rnd(),1024*rnd(),.6+1.4*rnd(),.61,rnd()*3.14,0,6.29);ctx.fill()
  }
  const tex=new THREE.CanvasTexture(tile)
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping
  tex.anisotropy=4
  return tex
}
