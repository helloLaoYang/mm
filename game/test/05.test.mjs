import test from 'node:test'
import assert from 'node:assert/strict'
import {begin,checkChapter,step,reach,choose} from './route.mjs'

test('05 · the bell identifies the buyer, never the woman',()=>{
  checkChapter(5)
  const g=begin(5,['film','wager','buyer','bell'],3,'mosquito')
  step(g);step(g);reach(g);choose(g,0)
  assert(!g.s.flags.recognized)
  choose(g,1)
  assert(g.s.flags.recognized&&!g.s.flags.owner)
  step(g)
  assert.equal(g.s.car,'mosquito')
  step(g)
  assert.equal(g.s.car,'r-wolf')
  assert(g.s.flags.owner&&g.s.flags.wolfLost&&g.s.flags.cabClue)
  assert(!g.s.flags.sealed&&!g.s.flags.letterFound)
})
