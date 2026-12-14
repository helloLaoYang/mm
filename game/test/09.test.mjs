import test from 'node:test'
import assert from 'node:assert/strict'
import {begin,checkChapter,step,reach,choose,visit,read} from './route.mjs'

test('09 · terminals accept a different order and the lift can wait',()=>{
  checkChapter(9)
  const g=begin(9,['uriuMark','valleyMap','diary','carsSeen','buggy'],3,'r-wolf')
  step(g);step(g)
  for(const id of ['southKey','westKey','eastKey','northKey']){
    assert(!g.s.flags.liftReady)
    visit(g,g.chapter().sites[id]);g.act('ok');read(g)
    assert(g.s.flags[id])
  }
  assert(g.s.flags.liftReady)
  step(g);step(g)
  assert(g.s.flags.notebook&&g.s.flags.sevenSafe&&!g.s.flags.admission)
  step(g);step(g)
  assert(!g.s.flags.buggy&&g.s.flags.forecast)
  reach(g);choose(g,1)
  assert.equal(g.ui.mode,'field')
  assert(!g.s.flags.noahDown)
  step(g,0)
  assert(g.s.flags.noahDown)
  assert.equal(g.s.car,null)
})

test('Partial terminal progress resumes from the same wing',async()=>{
  const {journey,restore}=await import('../engine.mjs')
  const {book}=await import('../content.mjs')
  const g=begin(9,['uriuMark','valleyMap','diary','carsSeen'],3,'r-wolf')
  step(g);step(g)
  let save
  const first=journey(book,g.s,s=>save=JSON.stringify(s))
  visit(first);first.act('ok');read(first)
  const loaded=journey(book,restore(save,book))
  assert.deepEqual(book[8].steps[2].collect.filter(key=>!loaded.s.flags[key]),['northKey','eastKey','southKey'])
  assert.equal(loaded.s.x,first.s.x)
  assert.equal(loaded.s.y,first.s.y)
  assert(loaded.s.flags.westKey)
})
