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

// The manuscript route is a test fixture. The game has no destination or pathfinder.
function manuscript(g){
  return g.s.side===undefined?g.chapter().steps.find((stop,i)=>!g.s.done.includes(i)&&!g.s.flags[stop.until]):g.chapter().detour[g.s.side]
}
export function toArea(g,zone){
  if(g.s.zone===zone)return
  const queue=[[g.s.zone,[]]],seen=new Set()
  for(const [id,path] of queue){
    if(seen.has(id))continue
    seen.add(id)
    if(id===zone){
      for(const door of path){
        visit(g,door)
        assert.equal(g.s.zone,door.to)
      }
      return
    }
    const area=id==='world'?g.chapter():g.chapter().zones[id]
    for(const p of Object.values(area.sites))if(p.to)queue.push([p.to,[...path,p]])
  }
  assert.fail('No doors to '+zone)
}
export function visit(g,dest){
  if(!dest){
    const stop=manuscript(g)
    toArea(g,stop.zone||'world')
    dest=g.area().sites[stop.collect?.find(id=>!g.s.flags[id])||stop.at]
  }
  const queue=[{x:g.s.x,y:g.s.y,path:[]}]
  const seen=new Set()
  for(const p of queue){
    if(dest.to?g.doorway(p.x,p.y)===dest:distance(p,dest)<=1){
      for(const key of p.path){
        g.act(key)
        if(g.ui.round?.wild){
          settle(g)
          g.act('right');g.act('up');g.act('ok')
          settle(g)
          assert.equal(g.ui.mode,'field')
        }
      }
      if(dest.to)return
      assert(distance(g.s,dest)<=1)
      if(g.siteHere()!==dest&&distance(g.s,dest)===1&&!g.moveable(dest.x,dest.y)){
        const face=Object.keys(directions).find(k=>g.s.x+directions[k][0]===dest.x&&g.s.y+directions[k][1]===dest.y)
        g.act(face)
      }
      return
    }
    for(const [key,[dx,dy]] of Object.entries(directions)){
      const x=p.x+dx,y=p.y+dy
      if(g.doorway(x,y)&&g.doorway(x,y)!==dest)continue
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
export function settle(g){
  if(g.ui.fx)g.tick(5000)
}
export function fight(g){
  settle(g)
  for(let n=0;n<72&&g.ui.mode==='battle';n++){
    const r=g.ui.round
    if(r.hold)g.act('down')
    g.act('ok');settle(g)
  }
  assert.equal(g.ui.mode,'victory',manuscript(g)?.goal)
  g.act('ok');settle(g)
  read(g)
}
export function reach(g){
  const stop=manuscript(g)
  assert.equal(g.ui.mode,'field')
  if(stop.drive&&!g.s.riding){toArea(g,g.s.park.zone);visit(g,g.s.park);g.act('ride')}
  if(stop.walk&&g.s.riding)g.act('ride')
  visit(g)
  g.act('ok')
  read(g);settle(g)
}
export function step(g,answer){
  const old=g.s.done.length,stop=manuscript(g)
  if(stop.collect){
    for(let i=0;i<stop.collect.length;i++)reach(g)
  }else reach(g)
  if(stop.options)choose(g,answer??stop.options.findIndex(o=>!o.retry&&!o.explore))
  if(g.ui.mode==='battle')fight(g)
  assert(g.s.done.length>old||g.s.finished||g.s.boundary,'Blocked at '+stop.goal+' · '+g.ui.note)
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
  for(const p of [...[c,...Object.values(c.zones||{})].flatMap(a=>[...Object.values(a.sites),...a.extras]),...stops,...stops.flatMap(s=>s.options||[])]){
    for(const k of ['art','actor','car'])art(p[k])
    if(p.at&&!p.to)assert((p.zone?c.zones[p.zone]:c).sites[p.at])
    if(p.enemy)art(p.enemy[0])
    for(const k of ['name','hint','goal','reward','record','label','question','retry','explore'])if(p[k])two(p[k])
    for(const [speaker,line,alias] of [...p.talk||[],...p.after||[]]){art(speaker);two(line);if(alias)two(alias)}
  }
}
