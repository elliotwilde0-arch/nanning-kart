import fs from 'node:fs'
import {build} from 'esbuild'
const out=process.argv[2]
fs.mkdirSync(out,{recursive:true})
const b=await build({entryPoints:['src/asset-package.js'],bundle:true,format:'esm',write:false})
const {openPackage}=await import('data:text/javascript;base64,'+Buffer.from(b.outputFiles[0].contents).toString('base64'))
globalThis.fetch=async file=>new Response(fs.readFileSync('public/'+file))
const pack=await openPackage('track')
const manifest=JSON.parse(fs.readFileSync('public/assets/track/manifest.json'))
for(const m of manifest.materials){
  fs.writeFileSync(out+'/'+m.name+'.bin',Buffer.from(await pack.read(m.file)))
  if(m.textures.BaseColor)fs.writeFileSync(out+'/'+m.name+'.webp',Buffer.from(await pack.read(m.textures.BaseColor)))
}
fs.writeFileSync(out+'/foliage-alpha.webp',Buffer.from(await pack.read(manifest.materials.find(m=>m.name==='foliage').textures.Alpha)))
