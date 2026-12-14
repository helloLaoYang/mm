import assert from 'node:assert/strict'
import {book,atlas} from '../content.mjs'
import {journey,directions,distance,newRun,maxHp,maxSp,roles} from '../engine.mjs'

export function begin(number,flags=[],members=1,car=null,credits=0){
  const s=newRun()
  s.chapter=number-1
  const ch=book[s.chapter]
  ;[s.x,s.y]=ch.start
  for(const flag of flags)s.flags[flag]=true
  s.car=car
  s.riding=!!car
  s.sp=car?maxSp(s):0
  s.hp=roles.slice(0,members).map((_,i)=>maxHp(s,i))
  s.credits=credits
  return journey(book,s)
}

export function visit(g,dest=g.target()){
  const queue=[{x:g.s.x,y:g.s.y,path:[]}]
  const seen=new Set()
  for(const p of queue){
    if(distance(p,dest)<=1){
      for(const key of p.path)g.act(key)
      assert(distance(g.s,dest)<=1)
      return
    }
    for(const [key,[dx,dy]] of Object.entries(directions)){
      const x=p.x+dx,y=p.y+dy
      if(seen.has(x+','+y)||!g.moveable(x,y))continue
      seen.add(x+','+y)
      queue.push({x,y,path:[...p.path,key]})
    }
  }
  assert.fail('No path to '+dest.name+' from '+g.s.x+','+g.s.y)
}
export function read(g){
  while(g.ui.mode==='talk')g.act('ok')
}
export function choose(g,i){
  assert.equal(g.ui.mode,'choice')
  for(let n=0;n<i;n++)g.act('down')
  g.act('ok')
  read(g)
}
export function fight(g){
  for(let n=0;n<72&&g.ui.mode==='battle';n++){
    const r=g.ui.round
    if(r.hold)g.act('down')
    g.act('ok')
  }
  assert.equal(g.ui.mode,'victory',g.step().goal)
  g.act('ok')
  read(g)
}
export function reach(g){
  const stop=g.step()
  assert.equal(g.ui.mode,'field')
  if(stop.drive&&!g.s.riding){visit(g,g.s.park);g.act('ride')}
  if(stop.walk&&g.s.riding)g.act('ride')
  visit(g)
  g.act('ok')
  read(g)
}
export function step(g,answer){
  const old=g.s.step,stop=g.step()
  if(stop.collect){
    for(let i=0;i<stop.collect.length;i++)reach(g)
  }else reach(g)
  if(stop.options)choose(g,answer??stop.options.findIndex(o=>!o.retry&&!o.explore))
  if(g.ui.mode==='battle')fight(g)
  assert(g.s.step>old||g.s.finished||g.s.boundary,'Blocked at '+stop.goal+' · '+g.ui.note)
}
export function finish(g){
  while(!g.s.boundary&&!g.s.finished)step(g)
}
export function checkChapter(n){
  const c=book[n-1]
  const stops=[...c.steps,...c.detour||[]]
  const two=value=>assert(typeof value==='string'&&value.split('|').length===2&&value.split('|').every(v=>v.trim()),value)
  const art=id=>assert(!id||atlas[id]||roles.includes(id)||id==='crate','Missing sprite '+id)
  for(const label of [c.title,c.region,c.coda])two(label)
  for(const p of [...Object.values(c.sites),...c.extras,...stops,...stops.flatMap(s=>s.options||[])]){
    for(const k of ['art','actor','car'])art(p[k])
    if(p.at)assert(c.sites[p.at])
    if(p.enemy)art(p.enemy[0])
    for(const k of ['name','hint','goal','reward','record','label','question','retry','explore'])if(p[k])two(p[k])
    for(const [speaker,line,alias] of [...p.talk||[],...p.after||[]]){art(speaker);two(line);if(alias)two(alias)}
  }
}
