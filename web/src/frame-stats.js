// Keep the latest continuous driving window. Sort only on pause.
export function frameStats(){
  const frames=new Float64Array(72000)
  let count=0,last,base,elapsed=0,summary=''
  const reset=()=>{count=elapsed=0;last=undefined}
  return (ts,driving,diag)=>{
    if(document.hidden){reset();return}
    if(driving){
      if(last===undefined)base=diag.stepOverflow
      else if(count<frames.length){
        frames[count++]=ts-last
        elapsed+=ts-last
      }
      last=ts
      return
    }
    if(count && diag.state==='paused'){
      const sorted=frames.slice(0,count).sort()
      const median=(sorted[(count-1)>>1]+sorted[count>>1])/2
      summary=diag.vehicle+' · '+diag.view+' · '+(elapsed/1000).toFixed(1)+' 秒 / '+count+' 帧 · 中位 '+median.toFixed(1)+' ms · P95 '+sorted[Math.ceil(.95*count)-1].toFixed(1)+' ms · 物理积压 '+(diag.stepOverflow-base)+' 次'
      diag.frameReport=summary
      document.querySelector('#pause .frame-report').textContent=summary
    }
    reset()
  }
}
