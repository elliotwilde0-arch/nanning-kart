import {classify,newStint} from './splits.js'

export function timingBoard(fmtTime){
  const stint=newStint()
  const table=document.getElementById('sector-board')
  const review=document.getElementById('stint-review')
  const cells=table.querySelectorAll('td')
  const sector=v=>v==null?'—':(v/1000).toFixed(3)
  const records=s=>[...Array.from({length:3},(_,i)=>s.sectorBest[i]),s.best?.ms]
  function set(el,text,tone){
    if(el.textContent!==text)el.textContent=text
    if(el.dataset.tone!==tone)el.dataset.tone=tone
  }
  return {
    reset(){stint.reset();review.hidden=true},
    finish(event,s){return stint.finish(event,records(s))},
    review(single){
      review.hidden=!single||!stint.rows.length
      const body=review.querySelector('tbody')
      body.replaceChildren()
      if(review.hidden)return
      for(const {event,colors} of stint.rows){
        const tr=body.insertRow()
        tr.insertCell().textContent=event.valid?'L'+event.lapNo:'L'+event.lapNo+' ×'
        for(let i=0;i<3;i++)set(tr.insertCell(),sector(event.reasons.includes('cut')?null:event.sectorsMs[i]),colors[i])
        set(tr.insertCell(),fmtTime(event.lapTimeMs),colors[3])
      }
    },
    update(snap,s,last,single){
      if(table.hidden===single)table.hidden=!single
      const recent=stint.rows[0]
      const previous=document.getElementById('t-last')
      const tone=last&&!last.valid?'invalid':single&&last&&last===recent?.event?recent.colors[3]:''
      if(previous.dataset.tone!==tone)previous.dataset.tone=tone
      const best=document.getElementById('t-best'),color=single&&s.best?'purple':''
      if(best.dataset.tone!==color)best.dataset.tone=color
      if(!single||document.body.classList.contains('touch'))return
      const invalid=snap.invalidReasons.length>0
      for(let i=0;i<3;i++){
        const pb=s.sectorBest[i]
        const done=snap.timing&&!snap.invalidReasons.includes('cut')&&i<snap.sectors.length
        const running=snap.timing&&!snap.invalidReasons.includes('cut')&&i===snap.sectors.length
        const v=done?Math.round(snap.sectors[i]*1000):running?snap.sectorMs:null
        set(cells[i],sector(v),invalid?'invalid':done?classify(v,pb,stint.best[i]):running?'live':'')
        const prev=last&&!last.reasons.includes('cut')?last.sectorsMs[i]:null
        set(cells[3+i],sector(prev),recent?.colors[i]??'')
        set(cells[6+i],sector(pb),pb?'purple':'')
      }
    }
  }
}
