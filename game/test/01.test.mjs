import test from 'node:test'
import assert from 'node:assert/strict'
import {book} from '../content.mjs'
import {journey,restore} from '../engine.mjs'
import {controller,padActions} from '../controls.mjs'
import {checkChapter,step,reach,choose,visit,fight} from './route.mjs'

test('01 · pay, errand, rescue, parked vehicle and guarded exit',()=>{
  checkChapter(1)
  let saved
  const g=journey(book,null,s=>saved=JSON.stringify(s))
  step(g)
  assert.equal(g.s.credits,35)
  assert.equal(restore(saved,book).step,1)
  reach(g);choose(g,0)
  assert.equal(g.ui.mode,'choice')
  assert(!g.s.flags.potatoCard)
  choose(g,1);step(g);reach(g)
  assert.equal(g.ui.round.hold,2)
  g.act('down');g.act('ok')
  assert.equal(g.ui.round.turn,2)
  assert(!g.s.car)
  fight(g)
  assert.equal(g.s.car,'mosquito')
  g.act('ride');const parked=g.s.park
  visit(g);g.act('ok')
  assert.equal(g.ui.mode,'field')
  assert(!g.s.flags.gatePass)
  visit(g,parked);g.act('ride')
  step(g)
  assert(g.s.flags.gatePass)
})
test('01 · Xbox stick dead zone, D-pad, held confirm and keyboard release',()=>{
  const pad={axes:[-.4,.15],mapping:'standard',buttons:[]}
  assert.deepEqual(padActions(pad),[])
  pad.axes[0]=.6
  assert.deepEqual(padActions(pad),['right'])
  pad.buttons[12]={pressed:true}
  assert.deepEqual(padActions(pad),['up'])
  const actions=[]
  const c=controller(a=>actions.push(a))
  pad.buttons[0]={pressed:true};pad.axes=[0,0];pad.buttons[12]=null
  c.poll(0,pad,100);c.poll(500,pad,100)
  c.poll(525,null,100);c.down('KeyZ');c.poll(550,null,100)
  c.up('KeyZ');c.down('ArrowRight');c.poll(575,null,100);c.poll(600,null,100);c.poll(780,null,100)
  assert.deepEqual(actions,['ok','ok','right','right'])
})
test('01 · an optional win pays once and saves a cleared marker',()=>{
  let saved
  const g=journey(book,null,s=>saved=JSON.stringify(s))
  const can=g.pending().find(p=>p.id==='can')
  visit(g,can);g.act('ok');fight(g)
  const resumed=journey(book,restore(saved,book))
  assert.equal(resumed.s.credits,20)
  assert(!resumed.pending().some(p=>p.id==='can'))
  assert.equal(restore('{broken',book),null)
})
