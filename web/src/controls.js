import {choosePad,isSupported} from './gamepads.js'
export const settings = {motion:65,effects:75,telemetry:0,brakePoints:1,racingLine:1,shadows:1,aggregate:1,magnetic:0, dead:12, curve:140, time:420, speed:15, gas:100, brake:100, rumble:65}
const fields = [
  ['magnetic','磁轴键盘',0,1,1,''],
  ['telemetry','遥测记录',0,1,1,''],
  ['brakePoints','刹车点',0,1,1,''],
  ['racingLine','走线分析',0,1,1,''],
  ['shadows','动态阴影',0,1,1,''],
  ['aggregate','沥青颗粒',0,1,1,''],
  ['dead','摇杆死区',0,40,1,'%'],
  ['curve','转向曲线',100,250,5,''],
  ['speed','高速柔化',0,50,5,'%'],
  ['gas','油门曲线',50,200,5,''],
  ['brake','刹车曲线',50,200,5,''],
  ['motion','视角动态',0,100,5,'%'],
  ['effects','环境与机械音量',0,100,5,'%'],
  ['rumble','震动强度',0,100,5,'%'],
  ['time','键盘打满',140,800,10,' ms']
]
const key = 'nk.controls.v1'
try {
  const saved = JSON.parse(localStorage.getItem(key))
  for (const [id,,min,max] of fields)
    if (Number.isFinite(saved?.[id]) && saved[id]>=min && saved[id]<=max) settings[id]=saved[id]
} catch {}


const pages=[
  ['常用设置','GENERAL',['motion','effects','rumble']],
  ['画面质量','GRAPHICS',['shadows','aggregate']],
  ['操控调校','CONTROLS',['time','dead','curve','speed','gas','brake']],
  ['遥测复盘','TELEMETRY',['telemetry','brakePoints','racingLine']],
  ['输入设备','DEVICES',['magnetic']],
  ['驾驶指南','GUIDE',[]],
]
const guide=[
  ['键盘','W / S 油门与刹车　 A / D 转向<br>R 复位　 C 视角　 M 音效　 Esc 暂停'],
  ['Xbox 手柄','左摇杆转向　 RT 油门　 LT 刹车<br>X 复位　 Y 视角　 Start 暂停　 A 确认　 B 返回'],
  ['PlayStation 手柄','左摇杆转向　 R2 油门　 L2 刹车<br>□ 复位　 △ 视角　 Options 暂停　 × 确认　 ○ 返回'],
  ['触屏','左侧转向。按住右侧推杆上下滑动，推到顶部满格，松开回位。'],
  ['磁轴键盘','驱动启用 Xbox 模拟手柄，W / S 映射 RT / LT，A / D 映射左摇杆。仅快速触发无法读取行程。<br>启用后按行程线性输入，跳过普通 WASD、曲线、死区和高速柔化。方向键仍可用。'],
  ['计时规则','过起终点开表，按序通过三道计时门。四轮出界超过 0.3 秒、逆行或漏门会使本圈无效。'],
  ['查看遥测','暂停后点「有效圈」切换，拖动速度图定位，点击刹车点放大，也可导出 CSV。单人有效圈保留最快圈和最近五圈。']
]
function row(id){
  const [,title,min,max,step]=fields.find(f=>f[0]===id)
  return '<label>'+title+'<input aria-label="'+title+'" type="range" class="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'"><output></output></label>'
}

document.querySelector('.intro-version').textContent='赛道 v8.2.0 · '+__NK_BUILD__
let lock='', devices=[], lastUpdate=-Infinity
let custom=false
const presets=['省电','均衡','自定义','高画质']
function diagnostics(panel,pad){
  const box=panel.querySelector('.devices')
  const list=devices.filter(d=>d?.connected)
  const signature=JSON.stringify([lock,...list.map(d=>[d.index,d.id,d.mapping])])
  if(box.dataset.signature!==signature){
    box.dataset.signature=signature
    box.replaceChildren()
    function option(key,title,disabled=false){
      const button=document.createElement('button')
      button.type='button'
      button.textContent=title
      button.disabled=disabled
      button.setAttribute('aria-pressed',String(lock===key))
      button.onclick=()=>{lock=key;lastUpdate=-Infinity}
      box.append(button)
    }
    option('','自动选择')
    if(lock&&!list.some(d=>d.index+'|'+d.id===lock))box.append('已断开 · 等待 '+lock+'，输入已归零')
    for(const d of list){
      const key=d.index+'|'+d.id
      const supported=isSupported(d)
      option(key,'#'+d.index+' '+d.id+' · '+(d.mapping||'原始映射')+(supported?'':' · 暂不支持'),!supported)
      box.append(document.createElement('div'))
    }
  }
  list.forEach((d,i)=>{
    const fmt=(v,j)=>j+'='+v.toFixed(2)
    const row=box.querySelectorAll('div')[i]
    const value=(pad?.index===d.index?'使用中 · ':'')+'轴 '+d.axes.map(fmt).join(' ')+'\n按键 '+d.buttons.map((b,j)=>fmt(b.value,j)).join(' ')
    if(row.textContent!==value)row.textContent=value
  })
}
const panels = []
export let lighting=0
try { const id=Number(localStorage.getItem('nk.sky')); if([0,1,2].includes(id))lighting=id }catch{}
function sync() {
  for(const panel of panels){
    const mode=custom?2:settings.shadows*2+settings.aggregate
    for(const button of panel.querySelectorAll('[data-quality]'))
      button.setAttribute('aria-pressed',String(+button.dataset.quality===mode))
  }
  for (const panel of panels) for (const [id,,,max,,unit] of fields) {
    const slider = panel.querySelector('.'+id)
    slider.value = settings[id]
    slider.style.setProperty('--fill', (slider.valueAsNumber-slider.min)/(slider.max-slider.min)*100+'%')
    slider.nextElementSibling.textContent = max===1 ? (settings[id]?'开':'关') : !unit ? (settings[id]/100).toFixed(2) : settings[id]+unit
    slider.setAttribute('aria-valuetext',slider.nextElementSibling.textContent)
  }
}
for (const selector of ['#ctl-tabs','#ctl-tabs-pause']) {
  const panel = document.createElement('details')
  const tabs=document.querySelector(selector)
  const root=tabs.closest('.card')
  panel.className='tune'

  panel.innerHTML='<summary><b>游戏设置</b><span></span></summary>'+
    '<div class="tune-grid"><nav aria-label="设置分类">'+pages.map(([title],i)=>
      '<button type="button" data-page="'+i+'"><i>0'+(i+1)+'</i>'+title+'</button>').join('')+'</nav>'+
    pages.map(([title,en,ids],i)=>'<section hidden class="adjust page-'+i+'"><h2>'+title+'<small>'+en+'</small></h2>'+ids.map(row).join('')+'</section>').join('')+'</div>'
  const sections=[...panel.querySelectorAll('.adjust')]
  const links=[...panel.querySelectorAll('[data-page]')]
  function showPage(index){
    sections.forEach((el,i)=>{
      el.hidden=index!==i
      links[i].setAttribute('aria-pressed',String(i===index))
      if(!el.hidden)el.scrollTop=0
    })
  }
  links.forEach((btn,i)=>btn.onclick=()=>{
    showPage(i)
    if(active && panel.open)highlight(btn)
  })
  sections[2].insertAdjacentHTML('beforeend','<p>曲线值越大，轻推摇杆或轻踩踏板时响应越缓。</p>')
  sections[3].insertAdjacentHTML('beforeend','<p>关闭记录或回到发车格会清空临时数据，已保存的有效圈保留。</p>')
  sections[4].classList.add('manual')
  sections[4].insertAdjacentHTML('beforeend','<p>磁轴需先在驱动中映射手柄，详见驾驶指南。</p><div class="live"></div><div class="device-panel"><div class="devices"></div><p>按手柄按键激活，选择设备名锁定输入。</p><p class="frame-report"></p></div>')
  for(const [name,note] of guide){
    const button=document.createElement('button')
    button.className='topic'
    button.textContent=name
    const body=document.createElement('p')
    body.innerHTML=note
    body.hidden=true
    button.setAttribute('aria-expanded','false')
    button.onclick=()=>{
      body.hidden=!body.hidden
      button.setAttribute('aria-expanded',String(!body.hidden))
      if(!body.hidden)body.scrollIntoView({block:'nearest'})
    }
    sections[5].append(button,body)
  }
  const light=document.createElement('div')
  light.className='quality lighting'
  light.innerHTML='<b class="sky-status">赛道光照</b>'+['晴天','阴天','夕阳'].map((s,i)=>'<button type="button" data-sky="'+i+'" aria-pressed="'+(i===lighting)+'">'+s+'</button>').join('')
  panel.querySelector('.motion').parentElement.before(light)
  for(const button of light.querySelectorAll('button'))button.onclick=()=>{
    lighting=Number(button.dataset.sky)
    try{localStorage.setItem('nk.sky',String(lighting))}catch{}
    window.dispatchEvent(new Event('nk-light'))
  }
  const quality=document.createElement('div')
  quality.className='quality'
  quality.innerHTML=presets.map((name,i)=>'<button type="button" data-quality="'+i+'">'+name+'</button>').join('')
  panel.querySelector('.shadows').parentElement.before(quality)
  for(const btn of quality.children)btn.onclick=()=>{
    const mode=Number(btn.dataset.quality)
    custom=mode===2
    if(custom){
      sync()
      const shadows=panel.querySelector('.shadows')
      shadows.focus()
      if(active===btn)highlight(shadows)
      return
    }
    settings.shadows=mode>>1
    settings.aggregate=mode&1
    save()
  }
  tabs.after(panel)
  if(selector==='#ctl-tabs'){
    const opener=document.getElementById('open-tune')
    opener.onclick=()=>{panel.open=true;panel.querySelector('summary').focus()}
    panel.addEventListener('toggle',()=>{
      if(!panel.open && opener.getClientRects().length){
        opener.focus({preventScroll:true})
        if(active && panel.contains(active))highlight(opener)
      }
    })
  }
  sections[4].querySelector('h2').after(tabs)
  if(selector==='#ctl-tabs-pause')sections[3].append(document.getElementById('btn-clear'))
  panel.addEventListener('toggle',()=>{
    panel.querySelector('summary b').textContent=panel.open?'←　返回':'游戏设置'
    if(panel.open){
      showPage(0)
      links[0].parentElement.scrollTop=0
      if(active)highlight(links[0])
    }
    root.scrollTop=0
  })
  panels.push(panel)
  function save(){
    sync()
    try { localStorage.setItem(key,JSON.stringify(settings)) } catch {}
  }
  panel.oninput=e=>{
    if(!e.target.matches('input[type=range]'))return
    if(e.target.matches('.aggregate,.shadows'))custom=true
    settings[e.target.classList[0]]=e.target.valueAsNumber
    save()
  }
  for(const toggle of panel.querySelectorAll('input[max="1"]')){
    toggle.onpointerdown=e=>{
      if(e.button!==0||!e.isPrimary)return
      e.preventDefault()
      toggle.focus()
      flip(toggle)
    }
  }
}
sync()
function flip(toggle){
  toggle.value=1-toggle.valueAsNumber
  toggle.dispatchEvent(new Event('input',{bubbles:true}))
}
export function closeSettings(){
  for(const panel of panels)panel.open=false
}
window.addEventListener('keydown',e=>{
  const panel=panels.find(p=>p.open)
  if(!panel){
    if(e.code==='Enter' && e.target.matches('summary,button:focus-visible'))e.stopImmediatePropagation()
    return
  }
  if(e.code==='Escape'){closeSettings();e.preventDefault()}
  if(e.target.matches('[data-page]') && ['ArrowUp','ArrowDown','ArrowRight'].includes(e.key)){
    e.preventDefault()
    const links=[...panel.querySelectorAll('[data-page]')]
    if(e.key==='ArrowRight'){
      e.target.click()
      panel.querySelector('.adjust:not([hidden]) :is(button:enabled,input)')?.focus()
    }else{
      const next=links[(links.indexOf(e.target)+(e.key==='ArrowUp'?-1:1)+links.length)%links.length]
      next.focus()
      next.click()
    }
  }
  if(e.target.matches('input[max="1"]') && ['Enter','Space'].includes(e.code)){
    e.preventDefault()
    if(!e.repeat)flip(e.target)
  }
  if(e.code!=='KeyF')e.stopImmediatePropagation()
},true)

const shortcuts=document.getElementById('topbtns')
let keyboard=0, stick=0, gas=0, brake=0
export function ignoreDigitalKey(code){return settings.magnetic && /^Key[WASD]$/.test(code)}
export function clearKeys(){keyboard=0}
export function poll(input,app,cancelClear,kmh) {
  const state=app.state
  devices=[]
  let pad, unknown, available=true
  try {
    available=!!navigator.getGamepads
    if (available && document.hasFocus())
      {devices=navigator.getGamepads();({pad,unknown}=choosePad(devices,lock))}
  } catch { available=false }
  const raw=Math.max(-1,Math.min(1,pad?.axes[0]||0))
  const dead=settings.magnetic?0:settings.dead/100
  stick=Math.sign(raw)*Math.pow(Math.max(0,Math.abs(raw)-dead)/(1-dead),settings.magnetic?1:settings.curve/100)
  if(!settings.magnetic)stick*=1-settings.speed/100*Math.min(1,Math.max(0,(kmh-45)/65))*(1-Math.abs(stick))
  gas=(pad?.buttons[7]?.value||0)**(settings.magnetic?1:settings.gas/100)
  brake=(pad?.buttons[6]?.value||0)**(settings.magnetic?1:settings.brake/100)

  const layout=!pad?'keyboard':pad.name.startsWith('PS ')?'sony':'xbox'
  if(shortcuts.dataset.pad!==layout)shortcuts.dataset.pad=layout
  edges=pad?.edges||0
  actuator=pad?.vibrationActuator
  if(!pad || (state!=='paused' && state!=='start') || edge(9)){
    if(active)highlight(null)
    lastMenu=null;held=0
  }
  if(state==='welcome'){
    if(edge(0))input.emit('welcome')
    return
  }
  if(edge(9))input.emit(state==='start'?'confirm':'pause')
  else if(state==='drive'){
    if(edge(3))input.emit('camera')
    if(edge(2))input.emit('reset')
  }else if(pad && (state==='start'||state==='paused'))menu(pad,state,input,app,cancelClear)
  if(state==='start'||state==='paused'){
    const percent=x=>Math.round(x*100)+'%'
    for(const panel of panels){
      if(!panel.getClientRects().length) continue
      const status=panel.querySelector('summary span')
      if(panel.open && !panel.querySelector('.manual').hidden && performance.now()-lastUpdate>100){diagnostics(panel,pad);lastUpdate=performance.now()}
      const msg=lock&&!pad?'锁定设备已断开':pad?pad.name+(actuator?.playEffect?' · 支持震动':' · 已连接'):unknown?'未识别布局 · '+unknown.slice(0,32):available?'按手柄 A / × 激活':'浏览器未提供手柄接口'
      if(status.textContent!==msg)status.textContent=msg
      if(panel.open) panel.querySelector('.live').textContent=!pad?(settings.magnetic?'未检测到标准手柄，请检查键盘映射':msg):'摇杆 '+percent(raw)+' → 转向 '+percent(stick)+'　油门 '+percent(gas)+'　刹车 '+percent(brake)
    }
  }
}
export function sample(input,dt){
  const keys=input.keys
  const target=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'))
  let remaining=dt
  if (keyboard*target<0){
    remaining=Math.max(0,dt-Math.abs(keyboard)*.16)
    keyboard=Math.sign(keyboard)*Math.max(0,Math.abs(keyboard)-dt/.16)
  }
  const step=remaining/(target?settings.time/1000:.16)
  keyboard+=Math.max(-step,Math.min(step,target-keyboard))
  const other=input.wheel.steer+input.tiltSteer
  const steer=target||keyboard ? keyboard : Math.abs(other)>Math.abs(stick)?other:stick
  return {steer:Math.max(-1,Math.min(1,steer)),throttle:Math.max(input.throttle,gas),brake:Math.max(input.brake,brake)}
}
let active, lastMenu, held=0, repeatAt=0
function highlight(el){
  active?.classList.remove('pad-focus')
  active=el
  if(!el)return
  el.classList.add('pad-focus')
  el.scrollIntoView({block:'nearest',inline:'nearest'})
}
// Sidebar and page controls have separate focus loops. Never traverse hidden pages.
function settingsMenu(panel,category,move,app,cancelClear){
  const section=panel.querySelector('.adjust:not([hidden])')
  const options=()=>[...section.querySelectorAll('button:enabled,input[type=range]:enabled')]
    .filter(el=>el.getClientRects().length)
  const inside=section.contains(active)
  if(edge(1)){
    if(app.clearArmed){cancelClear();return}
    if(inside){
      highlight(category)
    }else{
      panel.open=false
      highlight(panel.closest('#start')?document.getElementById('open-tune'):panel.querySelector('summary'))
    }
    return
  }
  if(edge(0)){
    if(!inside){
      highlight(options()[0]||category)
    }else if(active.type==='range'){
      if(active.max==='1')flip(active)
    }else active.click()
    return
  }
  if(!move)return
  cancelClear()
  if(inside && active.type==='range' && Math.abs(move)===2){
    move>0?active.stepUp():active.stepDown()
    active.dispatchEvent(new Event('input',{bubbles:true}))
    return
  }
  const list=inside?options():[...panel.querySelectorAll('[data-page]')]
  const next=list[(list.indexOf(active)+Math.sign(move)+list.length)%list.length]
  if(inside)highlight(next)
  else next.click()
}
function menu(pad,state,input,app,cancelClear){
  const root=document.getElementById(state==='start'?'start':'pause')
  const panel=root.querySelector('.tune[open]')
  const category=panel?.querySelector('[data-page][aria-pressed=true]')
  const home=category||root.querySelector(state==='start'?'#btn-start':'#btn-resume')
  const items=()=>[...root.querySelectorAll('button:enabled,summary,input[type=range]')].filter(e=>e.getClientRects().length && (e.tagName==='SUMMARY'||!e.closest('details:not([open])')))
  if(panel&&!category)return // wait for the native toggle event
  if(lastMenu!==state || (panel && active!==category && !panel.querySelector('.adjust:not([hidden])')?.contains(active)) || !active?.isConnected || !active.getClientRects().length || (active.tagName!=='SUMMARY'&&active.closest('details:not([open])'))){
    highlight(home)
    lastMenu=state
  }
  const down=i=>pad.buttons[i]?.pressed
  const x=pad.axes[0]||0,y=pad.axes[1]||0
  const dir=down(12)?-1:down(13)?1:down(14)?-2:down(15)?2:
    Math.max(Math.abs(x),Math.abs(y))<.58?0:Math.abs(x)>Math.abs(y)?2*Math.sign(x):Math.sign(y)
  const now=performance.now()
  const move=dir && (dir!==held||now>=repeatAt)
  if(move)repeatAt=now+(dir===held?110:370)
  held=dir
  if(!active)return
  if(panel){
    settingsMenu(panel,category,move?dir:0,app,cancelClear)
    return
  }
  if(edge(1)){
    if(app.clearArmed){cancelClear();return}
    if(state==='paused')input.emit('pause')
    else highlight(home)
  }else if(edge(0)){
    const id=active.dataset.vehicle
    active.click()
    if(id)highlight(items().find(el=>el.dataset.vehicle===id))
  }else if(move){
    cancelClear()
    const list=items(), i=list.indexOf(active)
    highlight(list[(i+Math.sign(dir)+list.length)%list.length])
  }
}
let edges=0, actuator, nextPulse=0
const edge=i=>edges & (1<<i)
export function vibrate(kart,events){
  const now=performance.now()
  if(!actuator?.playEffect || !settings.rumble)return
  const impact=events.find(e=>e.type==='wall')?.impact||0
  if(!impact && now<nextPulse)return
  const level=settings.rumble/100
  const strong=Math.min(1,impact/9+kart.kerb*.56)*level
  const weak=Math.min(1,kart.kerb+kart.slip*.65+Math.abs(kart.bump)*12)*level
  if(strong+weak<.035)return
  nextPulse=now+55
  try{
    actuator.playEffect('dual-rumble',{duration:impact?135:65,startDelay:0,strongMagnitude:strong,weakMagnitude:weak})?.catch(()=>{})
  }catch{}
}


