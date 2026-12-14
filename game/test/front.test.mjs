import test from 'node:test'
import assert from 'node:assert/strict'
import {book} from '../content.mjs'
import {journey,restore} from '../engine.mjs'
import {frontDesk,prologue,shotLength} from '../front.mjs'
import {compose,sampleRate} from '../music.mjs'

function fixture(){
  const store=new Map()
  const open=()=>frontDesk(book,restore,journey,{
    getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)
  },'zh-CN')
  return {store,open}
}
function item(front,id){
  const rows=front.state.mode==='title'?front.titleRows():front.game().menuItems()
  const index=rows.findIndex(([key])=>key===id)
  assert.notEqual(index,-1)
  for(let i=0;i<rows.length;i++){
    const selection=front.state.mode==='title'?front.state:front.game().ui
    if(selection.cursor===index)return front.action('ok')
    front.action('down')
  }
  assert.fail(id)
}

test('Opening · automatic handoff, skip, replay and new-game cancellation preserve records',()=>{
  const {store,open}=fixture(),front=open()
  assert.equal(front.state.mode,'title')
  item(front,'new')
  assert.equal(front.track(),'opening')
  front.tick(shotLength*prologue.length-1);assert(!front.game())
  front.tick(1);assert.equal(front.game().s.zone,'town')
  assert.equal(front.track(),'town')
  front.action('right');front.action('menu');item(front,'save')
  front.action('ok');assert.equal(front.slots[1].x,21)
  front.action('left');front.action('menu');item(front,'save')
  front.action('ok');assert.equal(front.state.mode,'confirm')
  front.action('back');front.action('back')
  assert.equal(front.slots[1].x,21)
  item(front,'title')
  const before=[...store]
  item(front,'replay');front.action('ok');assert.equal(front.state.elapsed,shotLength)
  front.action('back');assert.equal(front.state.mode,'title')
  item(front,'new');front.action('ok')
  assert.deepEqual([...store],before)
  item(front,'new');front.action('down');front.action('ok');front.action('back')
  assert.equal(front.game().s.x,20)
  const again=open()
  item(again,'load');again.action('down');again.action('ok');again.action('down');again.action('ok')
  assert.equal(again.game().s.x,21)
  again.action('right')
  assert.equal(again.slots[1].x,21)
})

test('Settings · language, levels and mute persist independently, storage failure keeps the session',()=>{
  const {open}=fixture(),front=open()
  item(front,'settings')
  front.action('right');front.action('down');front.action('left')
  front.action('down');front.action('right');front.action('down');front.action('ok')
  assert.deepEqual(open().state.prefs,{lang:0,music:5,effects:6,muted:true})
  const temp=frontDesk(book,restore,journey,{getItem(){throw Error()},setItem(){throw Error()}},'en')
  item(temp,'new');temp.action('back');temp.action('menu');item(temp,'title')
  item(temp,'continue')
  assert.equal(temp.state.disk,false)
  assert.equal(temp.game().s.zone,'town')
})

test('Earlier field-only record opens in the basin and pays no second wage',()=>{
  const old=journey(book).s
  for(const key of ['done','regions','stored','zone'])delete old[key]
  Object.assign(old,{version:1,x:22,y:15,step:1,credits:35,flags:{wages:true}})
  const s=restore(JSON.stringify(old),book)
  assert.equal(s.version,2)
  assert.equal(s.zone,'world')
  assert.deepEqual(s.done,[0])
  assert.equal(s.credits,35)
  assert.equal(restore(JSON.stringify({...s,zone:'missing'}),book),null)
})

test('The original opening score spans every shot and stays below clipping',()=>{
  const pcm=compose('opening')
  assert.equal(pcm.length/sampleRate,shotLength*prologue.length/1000)
  const peak=pcm.reduce((v,x)=>Math.max(v,Math.abs(x)),0)
  assert(peak>.1&&peak<1)
})
