import * as T from 'three'
import {RGBELoader} from 'three/addons/loaders/RGBELoader.js'
import {assetUrl} from './runtime-assets.js'

// Peak coordinates measured in the 1024 x 512 source maps. Yaw is clockwise from +Z.
const skies=[
  {id:'kloofendal_48d_partly_cloudy_puresky',peak:609,heading:108,elevation:48,sun:0xffebcd,key:2.72,sky:0xcfe4ff,ambient:1.05,env:.52,bg:.82,fog:0xc6d9ed,density:.0022,tint:0xfffaf4},
  {id:'kloofendal_overcast_puresky',peak:595,heading:108,elevation:32,sun:0xecf4ff,key:.36,sky:0xe1ecff,ambient:1.37,env:.35,bg:.56,fog:0xb5c3cf,density:.0036,tint:0xd7e0e8},
  {id:'qwantani_sunset_puresky',peak:614,heading:32,elevation:6.2,sun:0xff9956,key:2.35,sky:0xffdccb,ambient:.88,env:.43,bg:.245,fog:0xf0be96,density:.003,tint:0xffd3b0}
]
export const bakedTint={value:new T.Color()}
export const bakeWeight={value:1}

export function createLighting(renderer,scene,sun,hemi,fill,dir){
  let generation=0,active,requested=-1
  const supported=renderer.extensions.has('EXT_color_buffer_float')
  return async function switchLight(index){
    if(index===requested)return
    requested=index
    const generationId=++generation
    const spec=skies[index]
    try{
      const response=await fetch(assetUrl('./assets/sky/'+spec.id+'.hdr'))
      if(!response.ok)throw Error('HTTP '+response.status)
      const bytes=await response.arrayBuffer()
      if(generationId!==generation)return
      const {data,width,height}=new RGBELoader().setDataType(T.FloatType).parse(bytes)
      // Limit the solar disc as the directional sun supplies the direct component.
      const half=new Uint16Array(data.length)
      for(let i=0;i<data.length;i+=4){
        const scale=Math.min(1,32/Math.max(data[i],data[i+1],data[i+2],.01))
        for(let j=0;j<3;j++)half[i+j]=T.DataUtils.toHalfFloat(data[i+j]*scale)
        half[i+3]=0x3c00
      }
      const map=new T.DataTexture(half,width,height,T.RGBAFormat,T.HalfFloatType)
      map.flipY=true
      map.mapping=T.EquirectangularReflectionMapping
      map.magFilter=map.minFilter=T.LinearFilter
      map.colorSpace=T.LinearSRGBColorSpace
      map.needsUpdate=true
      const heading=T.MathUtils.degToRad(spec.heading),elevation=T.MathUtils.degToRad(spec.elevation)
      const yaw=heading-Math.PI/2+2*Math.PI*(spec.peak/1024-.5)
      dir.set(Math.sin(heading)*Math.cos(elevation),Math.sin(elevation),Math.cos(heading)*Math.cos(elevation))
      sun.color.setHex(spec.sun);sun.intensity=spec.key
      sun.shadow.intensity=index===1?.22:1
      sun.shadow.camera.far=index===2?260:180
      sun.shadow.camera.updateProjectionMatrix()
      hemi.color.setHex(spec.sky);hemi.intensity=spec.ambient
      fill.position.set(-dir.x*300,180,-dir.z*300)
      fill.intensity=index===2?.14:.26
      scene.fog.color.setHex(spec.fog);scene.fog.density=spec.density
      scene.background=map
      scene.backgroundIntensity=spec.bg
      scene.backgroundRotation.y=scene.environmentRotation.y=yaw
      scene.environment=supported?map:null
      scene.environmentIntensity=spec.env
      bakedTint.value.setHex(spec.tint)
      bakeWeight.value=[1,.49,.56][index]
      scene.getObjectByName('trackVisual')?.traverse(node=>{
        if(node.isMesh && node.material?.isMeshBasicMaterial && node.material.vertexColors && !node.material.map){

            node.material.color.setHex([0xffffff,0xd4dce2,0xffc28e][index])
        }
      })
      scene.userData.lighting=index
      document.querySelectorAll('.sky-status').forEach(el=>el.textContent='赛道光照')
      active?.dispose()
      active=map
      document.querySelectorAll('[data-sky]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.sky===index)))
    }catch(e){
      if(generationId!==generation)return
      requested=-1
      console.warn('HDRI loading failed',spec.id,e)
      document.querySelectorAll('.sky-status').forEach(el=>el.textContent='光照加载失败，请重试')
    }
  }
}

