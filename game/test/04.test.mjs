import test from 'node:test'
import assert from 'node:assert/strict'
import {begin,checkChapter,step,reach,choose,finish} from './route.mjs'

test('04 · the building changes collision before the letter crosses',()=>{
  checkChapter(4)
  const g=begin(4,[],3,'mosquito')
  assert(!g.moveable(23,10))
  step(g);reach(g);choose(g,0)
  assert(!g.s.flags.trust)
  choose(g,1);step(g)
  assert.equal(g.ground(23,10),'bridge')
  assert(g.moveable(23,10))
  assert.notEqual(g.ground(28,9),'wall')
  finish(g)
  assert(g.s.flags.posted&&g.s.flags.rumor&&!g.s.flags.copies)
  assert(!g.s.flags.sealed)
})
