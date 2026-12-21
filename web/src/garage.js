import * as T from 'three'
import {loadKartModel,disposeKartModel} from './kart-assets.js'

// 复用主渲染器和预览中的模型；切换车辆后释放不再使用的资源。
export function createGarage(renderer,trackScene) {
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(32,1,.05,30)
  scene.background=new T.Color(0x131d29)
  scene.add(new T.HemisphereLight(0xeaf3ff,0xd2dae3,2))
  for(const [x,y,z,color,power] of [[4,6,3,0xfff5e1,3],[-3,3,-4,0x96caff,4]]){
    const light=new T.DirectionalLight(color,power)
    light.position.set(x,y,z)
    scene.add(light)
  }
  const floor=new T.Mesh(new T.PlaneGeometry(50,50),new T.ShaderMaterial({
    vertexShader:`varying vec2 ground;
      void main(){ground=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 ground;
      void main(){
        vec2 p=ground;
        float pool=exp(-dot(p,p)*.19);
        vec2 cell=abs(fract(p+.5)-.5)/max(fwidth(p),vec2(.0001));
        float grid=1.-min(min(cell.x,cell.y),1.);
        float r=length(p);
        float ring=1.-smoothstep(.003,.012,abs(r-1.61));
        vec3 col=mix(vec3(.036,.054,.084),vec3(.261,.326,.404),pool);
        col+=.045*grid*pool+ring*vec3(.19,.21,.22);
        vec2 q=p*vec2(1.4,1.);
        col*=1.-.94*exp(-pow(dot(q,q)*1.22,2.));
        gl_FragColor=vec4(col,1.);
      }`
  }))
  floor.rotation.x=-Math.PI/2
  scene.add(floor)
  let current, previous, lastWidth, lastHeight, dirty=true
  function select(v){
    if(current?.id===v.id)return
    dirty=true
    const old=current
    if(old?.model){scene.remove(old.model.root);disposeKartModel(old.model)}
    const entry=current={id:v.id}
    const note=document.getElementById('model-note')
    note.textContent='装载车辆…'
    entry.promise=loadKartModel(renderer,v.model,v.overrides||{}).then(m=>{
      if(entry.claimed)return m
      if(entry!==current){disposeKartModel(m);return}
      entry.model=m
      m.setPose(0,m.groundOffsetY,0,0,0,0)
      m.setView('cockpit')
      scene.add(m.root)
      note.textContent=''
      return m
    }).catch(()=>{if(entry===current)note.textContent='预览暂不可用，开始驾驶时重试'})
  }
  async function take(v,progress){
    if(current?.id===v.id){
      const entry=current
      entry.claimed=true
      current=null
      const m=await entry.promise
      if(m){scene.remove(m.root);return m}
    }
    return loadKartModel(renderer,v.model,v.overrides||{},progress)
  }
  function draw(){
    const w=innerWidth,h=innerHeight,a=w/h
    if(scene.environment!==trackScene.environment){
      scene.environment=trackScene.environment
      scene.environmentIntensity=trackScene.environmentIntensity
      scene.environmentRotation.copy(trackScene.environmentRotation)
      dirty=true
    }
    if(!dirty && previous===current?.model && w===lastWidth && h===lastHeight)return
    dirty=false;previous=current?.model;lastWidth=w;lastHeight=h
    const dist=Math.max(1,1.55/a)
    camera.position.set(-2.95*dist,1.96*dist,3.38*dist)
    camera.lookAt(0,.24,0)
    camera.setViewOffset(w,h,-.175*w,0,w,h)
    renderer.render(scene,camera)
  }
  // 启动画面借用车库模型和赛道场景，仅在模型就绪或尺寸改变时重绘。
  const intro=new T.PerspectiveCamera(43,1,.04,4000)
  function drawWelcome(track,course,world){
    const w=innerWidth,h=innerHeight,m=current?.model
    if(!dirty && previous===m && w===lastWidth && h===lastHeight)return
    previous=m;lastWidth=w;lastHeight=h;dirty=false
    const p=course.lane.at(-16),t=course.tangents.at(-16)
    const road=world.groundAt(p.x,p.z,p.y+1)
    const y=road?.y??p.y
    const dist=Math.max(1,1.82*h/w)
    intro.position.set(p.x-2.0*dist,y+.87*dist,p.z-2.16*dist)
    intro.lookAt(p.x,y+.48,p.z)
    intro.setViewOffset(w,h,-.192*w,-.045*h,w,h)
    if(m){
      track.add(m.root)
      m.setPose(p.x,y+m.groundOffsetY,p.z,Math.atan2(t.x,t.z),0,0)
      m.setDriverColor(0xffba24)
      m.setView('chase')
    }
    renderer.render(track,intro)
    if(m){
      scene.add(m.root)
      m.setPose(0,m.groundOffsetY,0,0,0,0)
      m.setView('cockpit')
    }
  }
  return {select,take,draw,drawWelcome,invalidate(){dirty=true}}
}

