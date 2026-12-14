import test from 'node:test'
import assert from 'node:assert/strict'
import {begin,checkChapter,step,reach,choose} from './route.mjs'

test('08 · the hotel separates floors, companions and sources',()=>{
  checkChapter(8)
  const g=begin(8,['edenFirst'],3,'r-wolf')
  assert(!g.moveable(11,16))
  step(g);assert.equal(g.s.hp.length,2)
  assert(g.moveable(11,16))
  step(g);step(g);reach(g);choose(g,0)
  assert(!g.s.flags.carsSeen&&!g.s.flags.admission)
  choose(g,1);step(g)
  assert.equal(g.s.hp.length,3)
  assert(g.s.flags.glassCargo&&!g.s.flags.joAway)
  step(g);assert(g.s.flags.uriuMark&&g.s.flags.valleyMap)
})
