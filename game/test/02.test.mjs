import test from 'node:test'
import assert from 'node:assert/strict'
import {begin,checkChapter,step,finish} from './route.mjs'

test('02 · one lens, one school payment and separate recoveries',()=>{
  checkChapter(2)
  const g=begin(2,['potatoCard'],1,'mosquito')
  step(g);step(g)
  assert(g.s.flags.ruby&&g.s.flags.potatoes&&!g.s.flags.potatoCard)
  step(g)
  const amount=g.s.credits
  for(let i=0;i<5;i++){
    g.act('menu')
    for(let j=0;j<3;j++)g.act('down')
    g.act('ok');g.act('back')
  }
  assert(g.s.credits>=530&&g.s.credits<amount)
  const before=g.s.credits
  step(g)
  assert.equal(before-g.s.credits,530)
  assert(g.s.flags.receipt&&!g.s.flags.schoolFund)
  step(g);assert.equal(g.s.hp.length,2)
  step(g);assert.equal(g.s.hp.length,1);assert.equal(g.s.car,null)
  finish(g)
  assert(g.s.flags.recovered&&!g.s.flags.stranded)
  assert.equal(g.s.hp.length,2)
  assert.equal(g.s.car,'mosquito')
})
