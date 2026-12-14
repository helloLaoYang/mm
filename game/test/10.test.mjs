import test from 'node:test'
import assert from 'node:assert/strict'
import {begin,checkChapter,step} from './route.mjs'

test('10 · water returns, the invoice survives and the two work orders pay differently',()=>{
  checkChapter(10)
  for(const job of [0,1]){
    const g=begin(10,['noahDown','convoy','sevenSafe','owner','honey'],3)
    step(g);step(g)
    assert.equal(g.ground(36,19),'water')
    step(g)
    assert.equal(g.ground(36,19),'sand')
    assert(g.s.flags.meterCargo&&!g.s.flags.pumps)
    step(g);step(g,job)
    assert.equal(g.s.credits,job?90:150)
    assert.equal(g.s.packs,job?6:3)
    step(g);assert(g.s.flags.pumps&&g.s.flags.missingFeet)
    assert.equal(g.s.car,'r-wolf')
  }
})
