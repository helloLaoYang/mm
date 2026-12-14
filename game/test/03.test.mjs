import test from 'node:test'
import assert from 'node:assert/strict'
import {begin,checkChapter,step,reach,choose,fight} from './route.mjs'

test('03 · the convoy, editable orders, the rematch and the buyer',()=>{
  checkChapter(3)
  const g=begin(3,['recovered'],2,'mosquito')
  step(g);reach(g);choose(g,1)
  const hp=g.ui.round.hp
  g.act('ok');g.act('back')
  assert.equal(g.ui.round.orders.length,0)
  assert.equal(g.ui.round.hp,hp)
  fight(g);step(g)
  assert.equal(g.s.hp.length,2)
  step(g)
  assert.equal(g.s.hp.length,3)
  assert(g.s.flags.wager&&!g.s.flags.bell)
  step(g)
  assert(g.s.flags.bell&&g.s.flags.buyer)
  assert.equal(g.s.car,'mosquito')
})

test('A completed earlier build offers the newly available chapter',async()=>{
  const {journey,restore}=await import('../engine.mjs')
  const {book}=await import('../content.mjs')
  const prev=begin(2,['potatoCard'],1,'mosquito',35).s
  prev.step=book[1].steps.length-1
  prev.finished=true
  const resumed=journey(book,restore(JSON.stringify(prev),book))
  assert.equal(resumed.ui.mode,'chapter')
  resumed.act('ok')
  assert.equal(resumed.s.chapter,2)
  assert.equal(resumed.s.step,0)
})
