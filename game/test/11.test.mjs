import test from 'node:test'
import assert from 'node:assert/strict'
import {begin,checkChapter,step,reach,choose} from './route.mjs'

test('11 · an optional freight run returns to a voluntary retirement',()=>{
  checkChapter(11)
  const g=begin(11,['posted','pumps','meterCargo','cinema','edenFirst','receipt','missingFeet','glassCargo'],3,'r-wolf')
  step(g);step(g)
  assert.equal(g.s.hp.length,1)
  step(g);step(g);step(g)
  assert(!g.s.flags.meterCargo&&g.s.flags.hillMap&&g.s.flags.feetCargo)
  reach(g);choose(g,1)
  assert.equal(g.s.side,0)
  assert(!g.s.flags.retired)
  reach(g)
  assert.equal(g.s.side,1)
  reach(g)
  assert.equal(g.s.side,undefined)
  assert.equal(g.s.credits,60)
  assert(!g.s.finished&&!g.s.flags.retired)
  step(g,0);step(g)
  assert(g.s.flags.bowls&&g.s.flags.retired&&g.s.flags.installed&&g.s.finished)
  assert(!g.s.flags.feetCargo&&!g.s.flags.glassCargo)
  g.act('map');g.act('back')
  assert.equal(g.ui.mode,'ending')
})
