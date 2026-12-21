import {at} from './lap-archive.js'

export const delta=v=>(v>0?'+':'')+v.toFixed(3)+' s'
export const clock=ms=>Math.floor(ms/60000)+':'+(ms%60000/1000).toFixed(3).padStart(6,'0')

export function cursor(root,unzoom){
  const trend=root.querySelector('.trend'),map=root.querySelector('canvas')
  const label=root.querySelector('.readout')
  const overlay=canvas=>{
    const layer=document.createElement('canvas')
    layer.width=canvas.width;layer.height=canvas.height
    layer.className='marker'
    canvas.after(layer)
    return layer.getContext('2d')
  }
  const g=overlay(trend),m=overlay(map)
  let view,index=-1
  function dot(ctx,x,y,color,r){
    ctx.beginPath()
    ctx.arc(x,y,r,0,2*Math.PI)
    ctx.fillStyle=color;ctx.fill()
    ctx.lineWidth=3;ctx.strokeStyle='#071624';ctx.stroke()
  }
  function show(i){
    g.clearRect(0,0,1120,136)
    m.clearRect(0,0,1120,490)
    index=i
    if(i<0){label.textContent='拖动曲线查看驾驶数据 · 方向键逐点移动';return}
    const {data,X,Y,max,lap,ref,axis}=view
    const p=data[i],x=axis(i)
    g.fillStyle='#ffe38e';g.fillRect(x-1.5,0,3,136)
    dot(g,x,116-p.speed*100/max,'#6cbaff',7)
    dot(g,x,116-p.gas*100,'#58e7a0',7)
    dot(g,x,116-p.brake*100,'#ff8659',7)
    const pct=v=>Math.round(Math.abs(v)*100)+'%'
    const dir=Math.abs(p.steer)<.005?'回正':(p.steer>0?'右':'左')+pct(p.steer)
    let text=p.time.toFixed(2)+' s　行驶 '+p.distance.toFixed(1)+' m　'+p.speed.toFixed(1)+' km/h　油门 '+pct(p.gas)+'　刹车 '+pct(p.brake)+'　转向 '+dir
    if(ref){
      const s=lap.meters[i],q=at(ref,s)
      text+='　赛道 '+s.toFixed(1)+' m　参考 '+q.speed.toFixed(1)+' km/h　累计 '+delta(p.time-q.time)
      if(!map.hidden&&view.line)dot(m,X(q),Y(q),'#d4a2ff',16)
    }
    if(!map.hidden)dot(m,X(p),Y(p),'#ffe38e',11)
    label.textContent=text
  }
  function seek(e){
    unzoom()
    const r=trend.getBoundingClientRect()
    const x=(e.clientX-r.left)*1120/r.width
    let lo=0,hi=view.data.length-1
    while(hi-lo>1){
      const mid=(lo+hi)>>1
      if(view.axis(mid)<x)lo=mid
      else hi=mid
    }
    show(Math.abs(view.axis(lo)-x)<Math.abs(view.axis(hi)-x)?lo:hi)
  }
  trend.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return
    trend.setPointerCapture(e.pointerId);seek(e)
  }
  trend.onpointermove=e=>{if(trend.hasPointerCapture(e.pointerId))seek(e)}
  trend.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
    e.preventDefault();e.stopPropagation()
    unzoom()
    const last=view.data.length-1
    show(e.key==='Home'?0:e.key==='End'?last:Math.max(0,Math.min(last,index+(e.key==='ArrowRight'?1:-1))))
  }
  return next=>{
    const same=view?.data===next.data
    view=next
    label.hidden=!next.data.length
    show(same?index:-1)
  }
}
