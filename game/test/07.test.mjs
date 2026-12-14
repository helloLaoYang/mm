import test from 'node:test'
import assert from 'node:assert/strict'
import {begin,checkChapter,step} from './route.mjs'

test('07 · two reading lengths preserve the handover, evacuation and news',()=>{
  checkChapter(7)
  for(const option of [0,1]){
    const g=begin(7,['escapeMap','owner','sealed','wolfLost'],3,'r-wolf')
    for(let i=0;i<4;i++)step(g)
    assert(g.s.flags.redBelow&&g.s.riding)
    step(g)
    assert(!g.s.riding&&g.s.flags.doorsOpen)
    step(g)
    assert(g.s.flags.delivered&&!g.s.flags.sealed)
    step(g,option)
    assert(g.s.flags.ninaLost&&g.s.flags.edenFirst)
  }
})
