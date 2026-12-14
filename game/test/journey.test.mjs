import test from 'node:test'
import assert from 'node:assert/strict'
import {book} from '../content.mjs'
import {journey,restore,landscape,travel,directions} from '../engine.mjs'
import {finish} from './route.mjs'

test('The main route survives ten chapter reloads and ends with three bowls',()=>{
  let raw
  const save=s=>{raw=JSON.stringify(s)}
  let g=journey(book,null,save)
  for(let i=0;i<book.length;i++){
    assert.equal(g.s.chapter,i)
    finish(g)
    const resumed=restore(raw,book)
    assert.deepEqual(resumed,g.s)
    g=journey(book,resumed,save)
    if(i<book.length-1){
      assert.equal(g.ui.mode,'chapter')
      g.act('ok')
      assert.equal(g.ui.mode,'routes')
      assert.equal(g.ui.cursor,i)
      g.act('down');g.act('ok')
    }
  }
  assert.equal(g.ui.mode,'ending')
  for(const key of ['potatoes','ruby','bell','posted','cinema','delivered','diary','admission','pumps','reply','hillMap','installed','retired','bowls']){
    assert(g.s.flags[key],key)
  }
  assert(!g.s.flags.sealed&&!g.s.flags.glassCargo&&!g.s.flags.meterCargo)
  g.act('menu');g.act('down');g.act('ok')
  assert.equal(g.s.chapter,0)
  assert.deepEqual(g.s.flags,{})
  assert.equal(g.s.car,null)
})

test('Every marked site and optional encounter is accessible after crossings open',()=>{
  for(const c of book){
    const grid=landscape(c,{crossed:true,drained:true,overflow:true})
    const seen=new Set()
    const queue=[c.start]
    for(const [x,y] of queue){
      const key=x+','+y
      if(seen.has(key)||!grid[y]?.[x]||!travel({riding:false},grid[y][x]))continue
      seen.add(key)
      for(const [dx,dy] of Object.values(directions))queue.push([x+dx,y+dy])
    }
    for(const p of [...Object.values(c.sites),...c.extras])assert(seen.has(p.x+','+p.y),c.title+' · '+p.name)
  }
})
