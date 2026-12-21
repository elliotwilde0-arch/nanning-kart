// Keep five recent laps plus the fastest, even when it ages out of the five.
export function retain(laps,lap){
  const all=[lap,...laps]
  const best=all.reduce((a,b)=>a.ms<=b.ms?a:b)
  const recent=all.slice(0,5)
  if(!recent.includes(best))recent.push(best)
  return recent
}

let connection
function open(){
  return connection??=new Promise((resolve,reject)=>{
    const request=indexedDB.open('nk-driving-review',1)
    request.onupgradeneeded=()=>request.result.createObjectStore('laps')
    request.onsuccess=()=>resolve(request.result)
    request.onerror=()=>reject(request.error)
    request.onblocked=()=>reject(new Error("blocked"))
  })
}
function transaction(db,key,action){
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('laps',action?'readwrite':'readonly')
    const store=tx.objectStore('laps')
    const request=store.get(key)
    let laps
    request.onsuccess=()=>{
      laps=request.result||[]
      if(action){
        laps=action(laps)
        if(laps.length)store.put(laps,key)
        else store.delete(key)
      }
    }
    tx.oncomplete=()=>resolve(laps)
    tx.onabort=()=>reject(tx.error)
  })
}

export function archive(){
  const memory=new Map()
  let queue=Promise.resolve(),offline=false
  function update(key,action){
    return queue=queue.then(async()=>{
      if(!offline){
        try{
          const laps=await transaction(await open(),key,action)
          memory.set(key,laps)
        }catch{offline=true}
      }
      if(offline && action)memory.set(key,action(memory.get(key)||[]))
      return {laps:memory.get(key)||[],offline}
    })
  }
  return {
    read:key=>update(key),
    save:(key,lap)=>update(key,laps=>retain(laps,lap)),
    erase:key=>update(key,()=>[])
  }
}

// Project onto nearby line segments, unwrap the start seam and reject jumps.
export function progress(course,data,gates,sectors){
  const {lane,total}=course
  let hint,origin,prev=0
  const out=[]
  for(const p of data){
    hint=course.nearestIndex(p.x,p.z,hint??null)
    let best=Infinity,s
    for(let j=-3;j<=2;j++){
      const i=(hint+j+lane.length)%lane.length
      const a=lane[i],b=lane[(i+1)%lane.length]
      const x=b.x-a.x,z=b.z-a.z
      const f=Math.max(0,Math.min(1,((p.x-a.x)*x+(p.z-a.z)*z)/(x*x+z*z||1)))
      const d=(p.x-a.x-f*x)**2+(p.z-a.z-f*z)**2
      if(d<best){best=d;s=a.s+f*((i===lane.length-1?total:b.s)-a.s)}
    }
    origin??=s
    const raw=s-origin
    const value=raw+Math.round((prev-raw)/total)*total
    if(!Number.isFinite(value)||value-prev>12||value-prev< -5||best>225)return null
    prev=Math.max(prev,value)
    out.push(Math.min(prev,total))
  }
  if(Math.abs(prev-total)>10)return null
  out[out.length-1]=total
  // Reject an apparent shortcut to a neighbouring section at either timing gate.
  if(gates){
    let elapsed=0
    for(let i=1;i<=2;i++){
      elapsed+=sectors[i-1]/1000
      const index=data.findIndex(p=>p.time>=elapsed)
      const expected=(gates[i].s-gates[0].s+total)%total
      if(index<0||Math.abs(out[index]-expected)>15)return null
    }
  }
  return out
}

export function at(lap,s){
  const {meters,data}=lap
  let lo=0,hi=meters.length-1
  if(s>=meters[hi])return data[hi]
  while(hi-lo>1){
    const mid=(lo+hi)>>1
    if(meters[mid]<=s)lo=mid
    else hi=mid
  }
  const f=(s-meters[lo])/(meters[hi]-meters[lo]||1)
  const p={}
  for(const key of ['time','speed','x','z'])p[key]=data[lo][key]+f*(data[hi][key]-data[lo][key])
  return p
}

// Match nearby brake onsets one-to-one. Minimum speed and exit use a common window.
export function corners(a,b,az,bz){
  let used=-1
  return az.map((zone,i)=>{
    const s=a.meters[zone.start]
    let match=-1,dist=25
    for(let j=used+1;j<bz.length;j++){
      const diff=b.meters[bz[j].start]-s
      if(diff>25)break
      if(Math.abs(diff)<dist){dist=Math.abs(diff);match=j}
    }
    if(match<0)return null
    used=match
    const t=b.meters[bz[match].start]
    const end=Math.min(a.meters.at(-1),Math.max(a.meters[zone.end],b.meters[bz[match].end])+30,
      az[i+1]?a.meters[az[i+1].start]:Infinity,bz[match+1]?b.meters[bz[match+1].start]:Infinity)
    if(end<=Math.max(s,t))return null
    function min(lap){
      let v=Infinity
      lap.meters.forEach((m,k)=>{if(m>=Math.min(s,t)&&m<=end)v=Math.min(v,lap.data[k].speed)})
      return v
    }
    const start=Math.min(s,t)
    const gain=at(a,end).time-at(b,end).time-(at(a,start).time-at(b,start).time)
    return {gain,brake:s-t,low:min(a),refLow:min(b),exit:end,delta:at(a,end).time-at(b,end).time}
  })
}
