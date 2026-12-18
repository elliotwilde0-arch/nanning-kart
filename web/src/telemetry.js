// Keep only the current stint and the preceding lap, in memory.
export function createTelemetry(course,settings){
  const root=document.createElement('section')
  root.id='analysis'
  root.hidden=true
  root.innerHTML=`<div class="trace-head"><strong>驾驶复盘</strong><button class="ghost" id="trace-switch"></button><button class="ghost" id="trace-save">导出 CSV</button></div>
    <div class="trace-stats"></div><canvas width="1120" height="490"></canvas>
    <div class="trace-key"></div><canvas class="trend" width="1120" height="136"></canvas><div class="trend-key"></div><div class="trace-list"></div>`
  document.getElementById('btn-resume').after(root)
  const get=s=>root.querySelector(s)
  const canvas=get('canvas'),ctx=canvas.getContext('2d')
  const toggle=get('#trace-switch')
  let samples=[],previous=[],selected=false,next=0,start=0,split=true,zoom=-1
  function clear(){
    samples=[];previous=[];selected=false;next=0;split=true;zoom=-1
  }
  function record(time,kart,input,events){
    if(!settings.telemetry)return
    if(events.some(e=>e.type==='lapStart')){
      previous=samples;samples=[];split=true
      next=0
    }
    if(time<next&&!split)return
    if(!samples.length)start=time
    next=time+.05-1e-6
    const {x,z}=kart.pos,last=samples.at(-1)
    const i=course.nearestIndex(x,z)
    const p=course.lane[i],t=course.tangents[i]
    const ds=split||!last?0:Math.hypot(last.x-x,last.z-z)
    samples.push({time:time-start,x,z,speed:kart.speedKmh,gas:input.throttle,brake:input.brake,steer:input.steer,
      distance:(last?.distance||0)+ds,offset:(x-p.x)*t.z-(z-p.z)*t.x,split:+split})
    split=false
    if(samples.length>=12000){samples.splice(0,3000);samples[0].split=1}
  }
  function zones(data){
    const result=[]
    let zone
    for(const p of data){
      if(p.split||p.brake<.05)zone=null
      if(!zone&&p.brake>=.12&&p.speed>3){
        zone={from:p,to:p};result.push(zone)
      }
      if(zone)zone.to=p
    }
    return result
  }
  const km=v=>Math.round(v)
  function draw(){
    const data=selected?previous:samples
    const braking=settings.brakePoints?zones(data):[]
    const line=settings.racingLine
    const last=data.at(-1)
    toggle.hidden=!previous.length
    toggle.textContent=selected?'查看当前段':'查看上一段'
    get('#trace-save').disabled=!last
    get('.trace-stats').textContent=last?
      (selected?'上一段':'当前段')+'　'+(last.time-data[0].time).toFixed(1)+' 秒　'+km(last.distance-data[0].distance)+' m　最高 '+km(Math.max(...data.map(p=>p.speed)))+' km/h'+
      (line?'　平均偏离中心 '+(data.reduce((a,p)=>a+Math.abs(p.offset),0)/data.length).toFixed(2)+' m':''):
      '开始驾驶后记录数据，过起终点自动分段。'
    canvas.hidden=!last||!(line||settings.brakePoints)
    get('.trace-key').textContent=canvas.hidden?'':'灰色 · 赛道中心'+(line?'　青色 · 实际走线':'')+(settings.brakePoints?'　红色 · 制动区间　数字 · 起刹点':'')
    const trend=get('.trend')
    trend.hidden=!last
    get('.trend-key').textContent=last?'蓝色 · 速度　绿色 · 油门　橙色 · 刹车　横轴 · 时间':''
    if(last){
      const g=trend.getContext('2d')
      g.clearRect(0,0,1120,136)
      const max=Math.max(10,Math.ceil(Math.max(...data.map(p=>p.speed))/10)*10)
      const begin=data[0].time, span=Math.max(last.time-begin,.01)
      g.font='20px monospace'
      g.fillStyle='#abc0d6'
      g.fillText(max+' km/h',10,27);g.fillText('0',10,116)
      for(const y of [16,66,116]){g.fillStyle='#32445b';g.fillRect(120,y,980,1)}
      for(const [key,color,limit] of [['gas','#58e7a0',1],['brake','#ff8659',1],['speed','#6cbaff',max]]){
        g.beginPath()
        for(const p of data){
          const x=120+(p.time-begin)*980/span,y=116-p[key]*100/limit
          if(p.split)g.moveTo(x,y)
          else g.lineTo(x,y)
        }
        g.strokeStyle=color;g.lineWidth=3;g.stroke()
      }
    }
    const list=get('.trace-list')
    const existing=[...list.children]
    list.replaceChildren()
    if(canvas.hidden)return
    const focus=braking[zoom]?.from
    const {minX,maxX,minZ,maxZ}=course.bounds
    const scale=focus?9:Math.min(1020/(maxZ-minZ),410/(maxX-minX))
    const X=p=>560-(p.z-(focus?.z??(minZ+maxZ)/2))*scale
    const Y=p=>245+(p.x-(focus?.x??(minX+maxX)/2))*scale
    ctx.clearRect(0,0,1120,490)
    ctx.lineJoin=ctx.lineCap='round'
    function path(points,color,width,filter){
      ctx.beginPath()
      let pen=false
      for(const p of points){
        if(!pen||p.split)ctx.moveTo(X(p),Y(p))
        else ctx.lineTo(X(p),Y(p))
        pen=!filter||filter(p)
        if(!pen)ctx.moveTo(X(p),Y(p))
      }
      ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
    }
    path([...course.lane,course.lane[0]],'#465972',focus?12:9)
    if(line)path(data,'#42e6da',4)
    if(settings.brakePoints){
      path(data,'#ff745d',6,p=>p.brake>=.12)
      if(!braking.length)list.textContent='暂无刹车点 · 车速超过 3 km/h 且制动达到 12% 时标记'
    }
    braking.forEach(({from,to},i)=>{
      const x=X(from),y=Y(from)
      ctx.fillStyle='#ff745d';ctx.beginPath();ctx.arc(x,y,16,0,Math.PI*2);ctx.fill()
      ctx.fillStyle='#101a26';ctx.font='bold 21px sans-serif';ctx.textAlign='center';ctx.fillText(i+1,x,y+7)
      const btn=existing[i]||document.createElement('button')
      btn.textContent=(zoom===i?'返回全图':'B'+(i+1))+'　'+km(from.distance)+' m　'+km(from.speed)+' → '+km(to.speed)+' km/h　制动 '+(to.distance-from.distance).toFixed(1)+' m'+(line?'　起刹偏移 '+Math.abs(from.offset).toFixed(1)+' m':'')
      btn.onclick=()=>{zoom=zoom===i?-1:i;draw();canvas.scrollIntoView({block:'nearest'})}
      list.append(btn)
    })
  }
  toggle.onclick=()=>{selected=!selected;zoom=-1;draw()}
  get('#trace-save').onclick=()=>{
    const data=selected?previous:samples
    if(!data.length)return
    const rows=['time_s,x_m,z_m,speed_kmh,throttle,brake,steer,distance_m,offset_m,segment_start',
      ...data.map(p=>Object.values(p).map(v=>v.toFixed(4)).join(','))]
    const link=document.createElement('a')
    link.href=URL.createObjectURL(new Blob([rows.join('\r\n')],{type:'text/csv'}))
    link.download='kart-'+Date.now()+'.csv';link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),10000)
  }
  function refresh(){
    if(!settings.telemetry)clear()
    root.hidden=!settings.telemetry
    selected=false;zoom=-1
    if(!root.hidden)draw()
    else {get('.trace-list').replaceChildren();get('#trace-save').disabled=true}
  }
  document.getElementById('pause').addEventListener('input',refresh)
  return {record,clear,refresh,split(){split=true}}
}
