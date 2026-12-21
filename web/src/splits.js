// Indices 0–2 are independent sectors. Index 3 is the complete lap.
export function validSplits(entry) {
  const a=entry?.sectorsMs
  return Array.isArray(a) && a.length===3 && a.every(v=>Number.isInteger(v)&&v>0)
    && Math.abs(a[0]+a[1]+a[2]-entry.ms)<=2
}
export function mergeSplits(best,entry){
  if(!validSplits(entry))return best
  return entry.sectorsMs.map((v,i)=>Math.min(v,best[i]??Infinity))
}
export function classify(value,record,session){
  if(value==null)return ''
  if(value<(record??Infinity))return 'purple'
  return value<(session??Infinity)?'green':'yellow'
}
export function newStint(){
  const rows=[],best=[]
  return {
    rows,best,
    reset(){rows.length=best.length=0},
    finish(event,records){
      const values=[...event.sectorsMs,event.lapTimeMs]
      const colors=values.map((v,i)=>event.valid?classify(v,records[i],best[i]):'invalid')
      if(event.valid)values.forEach((v,i)=>best[i]=Math.min(v,best[i]??Infinity))
      const row={event,colors}
      rows.unshift(row)
      if(rows.length>5)rows.pop()
      return row
    }
  }
}
