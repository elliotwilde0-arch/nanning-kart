import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'

const root=process.argv[2]||'dist'
const html=fs.readFileSync(path.join(root,'index.html'),'utf8')
const embedded=html.match(/window\.__NK_OFFLINE_ASSETS__=(\{[^<]*?\});<\/script>/)
const assets=embedded && JSON.parse(embedded[1])
const refs=[...html.matchAll(/<(?:script|link|img)\b[^>]*? (?:src|href)="([^"]+)"/gi)].map(m=>m[1]).filter(r=>!r.startsWith('data:'))
if(process.argv.includes('--offline') || html.includes('__NK_OFFLINE_ASSETS__={'))assert(assets,'offline assets missing')
if(assets)assert.equal(refs.length,0)
else assert(refs.some(r=>r.endsWith('.js')) && refs.some(r=>r.endsWith('.css')))
for(const ref of refs)assert(fs.statSync(path.join(root,ref)).size>0)
function compare(dir){
  for(const entry of fs.readdirSync(path.join('public',dir),{withFileTypes:true})){
    const key=dir+'/'+entry.name
    if(entry.isDirectory()){compare(key);continue}
    const actual=assets?Buffer.from(assets[key].split(',')[1],'base64'):fs.readFileSync(path.join(root,key))
    assert(actual.equals(fs.readFileSync(path.join('public',key))),key)
  }
}
compare('assets')
let count=0
for(const [id,info] of Object.entries(JSON.parse(fs.readFileSync('src/asset-manifest.json')))){
  let size=0
  info.blocks.forEach((hash,i)=>{
    const key='assets/'+id+'/part-'+i+'-'+hash+'.bin'
    const bytes=assets?Buffer.from(assets[key].split(',')[1],'base64'):fs.readFileSync(path.join(root,key))
    let value=2166136261
    for(const byte of bytes)value=Math.imul(value^byte,16777619)
    assert.equal((value>>>0).toString(16).padStart(8,'0'),hash,key)
    size+=bytes.length
    count++
  })
  assert.equal(size,info.bytes)
}
console.log(root,refs.length,'references,',count,'verified blocks')
