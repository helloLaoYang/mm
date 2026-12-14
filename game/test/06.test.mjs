import test from 'node:test'
import assert from 'node:assert/strict'
import {begin,checkChapter,step,reach,choose} from './route.mjs'

test('06 · ownership survives a change of driver and hearsay stays out of print',()=>{
  checkChapter(6)
  const g=begin(6,['wolfLost','owner','buggy','cabClue','gallery','promise'],3,'r-wolf')
  step(g)
  assert(g.s.flags.owner&&g.s.driver===1)
  step(g);step(g)
  assert(g.s.flags.wolfLost&&g.s.flags.minchTried&&!g.s.flags.sealed)
  step(g);reach(g);choose(g,0)
  assert(!g.s.flags.corrected&&g.s.flags.sealed)
  choose(g,1);step(g)
  assert(g.s.flags.corrected&&g.s.flags.escapeMap&&g.s.flags.sealed)
  assert.equal(g.s.driver,0)
})
