const sony = /054c.*(?:05c4|09cc|0ba0|0ce6|0df2)|dualshock|dualsense|playstation|\bps[45]\b/i
const button = value => ({value, pressed:value>.5})
function normalize(pad,ready) {
  const {id,axes,buttons:b,index,vibrationActuator}=pad
  const ps=sony.test(id) || /^(?:sony )?wireless controller$/i.test(id)
  const name=ps?'PS 手柄':'手柄'
  if(pad.mapping==='standard')return {name,axes,buttons:b,index,vibrationActuator}
  // Windows 的原始 Sony HID 布局。标准映射已由浏览器转换，不能再交换按键。
  if(!ps || b.length<14 || axes.length<6)return null
  const buttons=[b[1],b[2],b[0],b[3],...b.slice(4,12)]
  for(const i of [6,7]){
    const axis=axes[i-3]
    // 部分设备在第一次扣动扳机前报告 0，避免静止时出现半油门。
    if(axis<0 || axis>0 || b[i].pressed)ready[i]=true
    if(Number.isFinite(axis) && ready[i])
      buttons[i]=button(Math.max(0,Math.min(1,(axis+1)/2)))
  }
  const hat=axes[9]??axes[6]
  const dir=Math.round((hat+1)*3.5)
  for(const directions of [[7,0,1],[3,4,5],[5,6,7],[1,2,3]])
    buttons.push(button(Number(Math.abs((hat+1)*3.5-dir)<.1 && directions.includes(dir))))
  return {name:'PS 手柄 · 兼容模式',axes,buttons,index,vibrationActuator}
}

export const isSupported=source=>!!normalize(source,[])
let selected, history=new Map()
export function choosePad(devices, lock){
  const next=new Map()
  let current,first,pressed,moved,unknown
  for(const source of devices){
    if(!source?.connected)continue
    const key=source.index+'|'+source.id
    const before=history.get(key)
    const ready=before?.ready||[]
    const pad=normalize(source,ready)
    if(!pad){unknown??=source.id;continue}
    const mask=pad.buttons.slice(0,16).reduce((bits,b,i)=>b.pressed?bits|(1<<i):bits,0)
    const motion=Math.max(Math.abs(pad.axes[0]||0),Math.abs(pad.axes[1]||0),pad.buttons[6]?.value||0,pad.buttons[7]?.value||0)
    next.set(key,{mask,motion,ready})
    pad.edges=mask & ~(before?.mask||0)
    pad.key=key
    first??=pad
    if(key===(lock||selected))current=pad
    if(pad.edges)pressed=pad
    if(motion>.18 && !(before?.motion>.18))moved=pad
  }
  history=next
  const pad=lock?current:pressed||moved||current||first
  selected=pad?.key
  return {pad,unknown}
}
