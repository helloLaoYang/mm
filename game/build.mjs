import {readFile,writeFile} from 'node:fs/promises'
import {read,atlas,book,sheets} from './content.mjs'

const textures={}
const ids=new Set(['hunter-south','mechanic-south','soldier-south','mosquito','wild-buggy','r-wolf','mesa','ash','grove','ruby'])
for(const ch of book){
  const locations=[ch,...Object.values(ch.zones||{})]
  for(const area of locations)for(const [id] of area.wild||[])ids.add(id)
  for(const p of [...locations.flatMap(area=>[...Object.values(area.sites),...area.extras]),...ch.steps,...ch.detour||[]]){
    for(const key of [p.actor,p.art,p.car,p.enemy?.[0]])if(key)ids.add(key)
    for(const page of [...p.talk||[],...p.after||[]])if(page[0])ids.add(page[0])
  }
}
for(const id of ids) {
  const key=atlas[id]?.sheet
  if(key && !textures[key])textures[key]='data:image/png;base64,'+(await readFile(sheets[key])).toString('base64')
}
for(const scene of ['horizon','prologue','streets','rooms','annex','depths','relief','stages','bay']){
  textures[scene]='data:image/png;base64,'+(await readFile(new URL('art/'+scene+'.png',import.meta.url))).toString('base64')
}
const js=val=>JSON.stringify(val,(key,value)=>key==='goal'?undefined:value).replaceAll('<','\\u003c')
const source=[
  'const atlas='+js(atlas)+', textures='+js(textures)+', book='+js(book),
  'const decoration=['+book.map(ch=>ch.decorate?.toString()||'null').join(',')+']',
  'book.forEach((ch,i)=>ch.decorate=decoration[i])',
  ...await Promise.all(['controls.mjs','engine.mjs','models.mjs','paint.mjs','music.mjs','front.mjs','screen.mjs','view.mjs'].map(read))
].join(';\n')
const html=(await read('page.html')).replace('/*STYLE*/',await read('style.css')).replace('/*GAME*/',()=>source)
if(!process.argv[2])throw new Error('Supply an HTML output path')
await writeFile(process.argv[2],html)
console.log('Built',book.length,'chapters and',Object.keys(textures).length,'texture sheets')
