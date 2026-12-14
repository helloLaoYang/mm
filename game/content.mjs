import {readdir,readFile} from 'node:fs/promises'
export const read=path=>readFile(new URL(path,import.meta.url),'utf8')
export const book=[]
for(const file of (await readdir(new URL('./chapters/',import.meta.url))).filter(f=>/^\d\d\.mjs$/.test(f)).sort()){
  book.push((await import('./chapters/'+file)).default)
}
const actors=JSON.parse(await read('../docs/art-atlas/atlas.json'))
const environment=JSON.parse(await read('art/atlas.json'))
export const atlas={...actors.frames,...environment.frames}
export const sheets={}
for(const [images,base] of [[actors,'../docs/art-atlas/'],[environment,'art/']]){
  for(const [key,info] of Object.entries(images.sheets))sheets[key]=new URL(base+info.file,import.meta.url)
}
