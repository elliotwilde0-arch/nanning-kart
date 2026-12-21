import {archive,progress,corners} from './lap-archive.js'
import {clock,delta,cursor} from './review.js'

export function createTelemetry(course,settings,key,single,gates){
  const root=document.createElement('section')
  root.id='analysis'
  root.hidden=true
  root.innerHTML=`<div class="trace-head"><strong>驾驶复盘</strong><button class="ghost" id="trace-switch"></button><button class="ghost" id="trace-save">导出 CSV</button></div>
    <div class="archive-tools"><button class="saved"></button><button class="reference"></button></div>
    <div class="archive-note"></div><div class="trace-stats"></div><div class="plot"><canvas width="1120" height="490"></canvas></div>
    <div class="trace-key"></div><div class="plot"><canvas tabindex="0" aria-label="驾驶曲线，左右键逐点定位" class="trend" width="1120" height="136"></canvas></div><div class="readout"></div><div class="trend-key"></div><div class="trace-list"></div>`
  document.getElementById('btn-resume').after(root)
  const get=s=>root.querySelector(s)
  const canvas=get('canvas'),ctx=canvas.getContext('2d')
  const toggle=get('#trace-switch')
  let samples=[],previous=[],selected=false,next=0,start=0,split=true,zoom=-1
  const store=archive(),locate=cursor(root,()=>{if(zoom>=0){zoom=-1;draw()}})
  let laps=[],lap=null,ref=null,offline=false,token=0,armed=false,note=''
  const activeData=()=>lap?.data||(selected?previous:samples)
  const best=()=>laps.reduce((a,b)=>!a||b.ms<a.ms?b:a,null)
  const title=l=>(l===best()?'最佳 ':'')+'#'+(laps.indexOf(l)+1)+' '+clock(l.ms)
  const saved=get('.saved'),reference=get('.reference')
  saved.onclick=()=>{
    lap=laps[(laps.indexOf(lap)+1)%laps.length]
    ref=lap.meters?laps.filter(l=>l!==lap&&l.meters).sort((a,b)=>a.ms-b.ms)[0]:null
    zoom=-1;draw()
  }
  reference.onclick=()=>{
    const options=[...laps.filter(l=>l!==lap&&l.meters),null]
    ref=options[(options.indexOf(ref)+1)%options.length]
    zoom=-1;draw()
  }
  function clear(){
    token++;armed=false;lap=ref=null;laps=[];note=''
    samples=[];previous=[];selected=false;next=0;split=true;zoom=-1
  }
  function record(time,kart,input,events){
    if(!settings.telemetry)return
    const begin=events.find(e=>e.type==='lapStart')
    if(begin){
      const finish=events.find(e=>e.type==='lap')
      if(finish && single()){
        if(!finish.valid)note='上一圈无效，未存档'
        else if(!armed||split||!samples.length)note='上一圈记录不完整或有复位，未存档'
        else{
          const last=samples.at(-1),{x,z}=kart.pos
          const end={...last,time:finish.lapTimeMs/1000,x,z,speed:kart.speedKmh,gas:input.throttle,
            brake:input.brake,steer:input.steer,distance:last.distance+Math.hypot(x-last.x,z-last.z),split:0,...tireSample(kart)}
          if(last.time>=end.time)samples.pop()
          samples.push(end)
          const entry={ms:finish.lapTimeMs,sectors:finish.sectorsMs,at:Date.now(),data:samples,meters:progress(course,samples,gates,finish.sectorsMs)}
          store.save(key(),entry)
          note=entry.meters?'上一圈已收录':'上一圈已收录，赛道进度异常，无法对比'
        }
      }
      previous=samples;samples=[];split=true
      armed=single();start=begin.time;next=0
    }
    if(time<next&&!split)return
    if(!samples.length&&!begin)start=time
    next=time+.05-1e-6
    const {x,z}=kart.pos,last=samples.at(-1)
    const i=course.nearestIndex(x,z)
    const p=course.lane[i],t=course.tangents[i]
    const ds=split||!last?0:Math.hypot(last.x-x,last.z-z)
    samples.push({time:begin?0:time-start,x,z,speed:kart.speedKmh,gas:input.throttle,brake:input.brake,steer:input.steer,
      distance:(last?.distance||0)+ds,offset:(x-p.x)*t.z-(z-p.z)*t.x,split:+split,...tireSample(kart)})
    split=false
    if(samples.length>=12000){armed=false;samples.splice(0,3000);samples[0].split=1}
  }
  const km=v=>Math.round(v)
  function draw(){
    const data=activeData()
    const braking=settings.brakePoints?zones(data):[]
    const line=settings.racingLine
    const last=data.at(-1)
    saved.hidden=!laps.length
    saved.textContent=lap?'有效圈 '+title(lap)+' ↻':'有效圈 · '+laps.length+' 圈'
    reference.hidden=!lap?.meters||!laps.some(l=>l!==lap&&l.meters)
    reference.textContent=ref?'参考 '+title(ref)+' ↻':'选择参考圈'
    toggle.hidden=!previous.length&&!lap
    get('.archive-note').textContent=(offline?'存储不可用 · 仅本次会话　':'')+(lap?
      new Date(lap.at).toLocaleString()+' · #1 为最近圈'+(!lap.meters?' · 进度异常，无法对比':ref?
        '　全圈 '+delta((lap.ms-ref.ms)/1000)+' · 负值更快　'+lap.sectors.map((v,i)=>'S'+(i+1)+' '+delta((v-ref.sectors[i])/1000)).join('　'):''):
      (note||'单人计时 · 完整记录且无复位的有效圈自动保存，保留最快和最近五圈'))
    toggle.textContent=lap?'返回实时段':selected?'查看当前段':'查看上一段'
    get('#trace-save').disabled=!last
    get('.trace-stats').textContent=last?
      (lap?'存档圈':selected?'上一段':'当前段')+'　'+(last.time-data[0].time).toFixed(1)+' 秒　'+km(last.distance-data[0].distance)+' m　最高 '+km(Math.max(...data.map(p=>p.speed)))+' km/h'+
      (line?'　平均偏离中心 '+(data.reduce((a,p)=>a+Math.abs(p.offset),0)/data.length).toFixed(2)+' m':''):
      '开始驾驶后记录数据，过起终点自动分段。'
    canvas.hidden=!last||!(line||settings.brakePoints)
    get('.trace-key').textContent=canvas.hidden?'':'灰色 · 赛道中心'+(line?'　青色 · 实际走线':'')+(settings.brakePoints?'　红色 · 制动区间　数字 · 起刹点':'')
    if(ref && line && !canvas.hidden)get('.trace-key').textContent+='　紫色 · 参考圈'
    const trend=get('.trend')
    const view={data,lap,ref,line}
    trend.hidden=!last
    get('.trend-key').textContent=last?'蓝色 · 速度　绿色 · 油门　橙色 · 刹车'+(ref?'　紫色 · 参考速度　横轴 · 赛道距离':'　横轴 · 时间'):''
    if(last){
      const g=trend.getContext('2d')
      g.clearRect(0,0,1120,136)
      const max=Math.max(10,Math.ceil(Math.max(...data.map(p=>p.speed),...(ref?.data||[]).map(p=>p.speed))/10)*10)
      const begin=data[0].time, span=Math.max(last.time-begin,.01)
      view.max=max
      view.axis=i=>120+980*(ref?lap.meters[i]/course.total:(data[i].time-begin)/span)
      if(ref){
        g.beginPath()
        ref.data.forEach((p,i)=>g.lineTo(120+980*ref.meters[i]/course.total,116-p.speed*100/max))
        g.strokeStyle='#d4a2ff';g.lineWidth=3;g.stroke()
      }
      g.font='20px monospace'
      g.fillStyle='#abc0d6'
      g.fillText(max+' km/h',10,27);g.fillText('0',10,116)
      for(const y of [16,66,116]){g.fillStyle='#32445b';g.fillRect(120,y,980,1)}
      for(const [key,color,limit] of [['gas','#58e7a0',1],['brake','#ff8659',1],['speed','#6cbaff',max]]){
        g.beginPath()
        for(const [i,p] of data.entries()){
          const x=view.axis(i),y=116-p[key]*100/limit
          if(p.split)g.moveTo(x,y)
          else g.lineTo(x,y)
        }
        g.strokeStyle=color;g.lineWidth=3;g.stroke()
      }
    }
    const list=get('.trace-list')
    const existing=[...list.children]
    list.replaceChildren()
    if(canvas.hidden){locate(view);return}
    const focus=braking[zoom]?.from
    const {minX,maxX,minZ,maxZ}=course.bounds
    const scale=focus?9:Math.min(1020/(maxZ-minZ),410/(maxX-minX))
    const X=p=>560-(p.z-(focus?.z??(minZ+maxZ)/2))*scale
    const Y=p=>245+(p.x-(focus?.x??(minX+maxX)/2))*scale
    locate({...view,X,Y})
    ctx.clearRect(0,0,1120,490)
    ctx.lineJoin=ctx.lineCap='round'
    function path(points,color,width){
      ctx.beginPath()
      let pen=false
      for(const p of points){
        if(!pen||p.split)ctx.moveTo(X(p),Y(p))
        else ctx.lineTo(X(p),Y(p))
        pen=true
      }
      ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
    }
    path([...course.lane,course.lane[0]],'#465972',focus?12:9)
    if(line&&ref)path(ref.data,'#d4a2ff',5)
    if(line)path(data,'#42e6da',4)
    if(settings.brakePoints){
      for(const {start,end} of braking)path(data.slice(start,end+1),'#ff745d',6)
      if(!braking.length)list.textContent='暂无刹车点 · 车速超过 3 km/h 且制动达到 12% 时标记'
    }
    const pairs=ref?corners(lap,ref,braking,zones(ref.data)):[]
    if(ref&&braking.length)get('.trace-key').textContent+='　出弯估算至双方松刹后 30 m，最迟到下一起刹点'
    braking.forEach(({from,to,status},i)=>{
      const x=X(from),y=Y(from)
      ctx.fillStyle='#ff745d';ctx.beginPath();ctx.arc(x,y,16,0,Math.PI*2);ctx.fill()
      ctx.fillStyle='#101a26';ctx.font='bold 21px sans-serif';ctx.textAlign='center';ctx.fillText(i+1,x,y+7)
      const btn=existing[i]||document.createElement('button')
      btn.textContent=(zoom===i?'返回全图':'B'+(i+1))+'　'+km(from.distance)+' m　'+km(from.speed)+' → '+km(to.speed)+' km/h　制动 '+(to.distance-from.distance).toFixed(1)+' m'+(status==='open'?' · 未松刹':status==='split'?' · 复位截断':'')+(line?'　起刹偏移 '+Math.abs(from.offset).toFixed(1)+' m':'')
      const c=pairs[i]
      if(ref)btn.textContent+=c?'　'+(Math.abs(c.brake)<.05?'同步起刹':(c.brake<0?'早刹 ':'晚刹 ')+Math.abs(c.brake).toFixed(1)+' m')+
        '　弯段最低 '+c.low.toFixed(1)+' / '+c.refLow.toFixed(1)+' km/h　弯段 '+delta(c.gain)+'　出弯累计 '+delta(c.delta):'　无匹配制动段'
      btn.onclick=()=>{zoom=zoom===i?-1:i;draw();canvas.scrollIntoView({block:'nearest'})}
      list.append(btn)
    })
  }
  toggle.onclick=()=>{selected=lap?false:!selected;lap=ref=null;zoom=-1;draw()}
  get('#trace-save').onclick=()=>{
    const data=activeData()
    if(!data.length)return
    const rows=csvRows(data)
    const link=document.createElement('a')
    link.href=URL.createObjectURL(new Blob([rows.join('\r\n')],{type:'text/csv'}))
    link.download='kart-'+Date.now()+'.csv';link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),10000)
  }
  function refresh(){
    if(!settings.telemetry)clear()
    root.hidden=!settings.telemetry
    selected=false;zoom=-1;lap=ref=null;laps=[]
    const id=++token
    if(!root.hidden){
      draw()
      store.read(key()).then(result=>{
        if(id!==token||document.getElementById('pause').classList.contains('hidden'))return
        laps=result.laps;offline=result.offline;draw()
      })
    }
    else {get('.trace-list').replaceChildren();get('#trace-save').disabled=true}
  }
  document.getElementById('pause').addEventListener('input',refresh)
  return {record,clear,refresh,split(){split=true;armed=false},erase(){
    note=''
    store.erase(key())
    refresh()
  }}
}

export function zones(data){
  const result=[]
  let zone
  data.forEach((p,i)=>{
    if(zone && (p.split || p.brake<.05)){
      zone.status=p.split?'split':'released'
      zone=null
    }
    if(!zone && p.brake>=.12 && p.speed>3){
      zone={start:i,from:p,status:'open'}
      result.push(zone)
    }
    if(zone){zone.end=i;zone.to=p}
  })
  return result
}

export function tireSample(k){
  return {
    rpm:k.rpm,gear:k.gear,long_g:k.longG,lat_g:k.latG,yaw_rad_s:k.yawRate,
    wheel_angle_rad:k.wheelAngle,front_slip_rad:k.frontSlip,rear_slip_rad:k.rearSlip,
    front_ay_mps2:k.frontAy,rear_ay_mps2:k.rearAy,front_scale:k.frontScale,rear_scale:k.rearScale,
    front_demand:k.frontDemand,rear_demand:k.rearDemand,left_slip:k.rearLeftSlip,right_slip:k.rearRightSlip,
    unload:k.unload,axle_drag_mps2:k.axleDrag,axle_speed_mps:k.axleSpeed
  }
}

export function csvRows(data){
  const tags=Array(data.length).fill('0,')
  zones(data).forEach(({start,end,status},i)=>tags.fill((i+1)+','+status,start,end+1))
  const base=['time','x','z','speed','gas','brake','steer','distance','offset','split']
  const extra=Object.keys(tireSample({}))
  const keys=[...base,...extra]
  return ['time_s,x_m,z_m,speed_kmh,throttle,brake,steer,distance_m,offset_m,segment_start,'+extra.join(',')+',brake_zone,zone_status',
    ...data.map((p,i)=>keys.map(k=>Number.isFinite(p[k])?p[k].toFixed(6):'').join(',')+','+tags[i])]
}
