import test from 'node:test'
import assert from 'node:assert/strict'
import {book} from '../content.mjs'
import {journey,restore,newRun,directions} from '../engine.mjs'
import {controller,padActions} from '../controls.mjs'
import {checkChapter,step,reach,choose,visit,fight,toArea,read} from './route.mjs'

test('01 · pay, errand, rescue, parked vehicle and guarded exit',()=>{
  checkChapter(1)
  let saved
  const g=journey(book,null,s=>saved=JSON.stringify(s))
  step(g)
  assert.equal(g.s.credits,35)
  assert.deepEqual(restore(saved,book).done,[0])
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
  toArea(g,parked.zone);visit(g,parked);g.act('ride')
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
  toArea(g,'world')
  const can=g.pending().find(p=>p.id==='can')
  visit(g,can);g.act('ok');fight(g)
  const resumed=journey(book,restore(saved,book))
  assert.equal(resumed.s.credits,20)
  assert(!resumed.pending().some(p=>p.id==='can'))
  assert.equal(restore('{broken',book),null)
})

function use(g,id){
  const p=g.area().sites[id]||g.pending().find(item=>item.id===id)
  assert(p,id)
  visit(g,p)
  assert.equal(g.siteHere(),p)
  g.act('ok');read(g)
}
function region(g,i){
  g.act('routes')
  for(let j=0;j<book.length&&g.ui.cursor!==i;j++)g.act('down')
  g.act('ok')
  assert.equal(g.s.chapter,i)
}

test('Rado · visit the cave first, take the road without a card and collect wages later',()=>{
  let raw
  const save=s=>{raw=JSON.stringify(s)}
  const g=journey(book,null,save)
  toArea(g,'hollow');use(g,'south');fight(g)
  assert(g.s.riding&&g.s.flags.film&&!g.s.flags.wages&&!g.s.flags.potatoCard)
  toArea(g,'world');use(g,'gate');assert(g.s.boundary)
  g.act('back')
  region(g,1)
  use(g,'cave');fight(g)
  assert(g.s.flags.schoolFund&&!g.s.flags.potatoCard)
  region(g,0)
  toArea(g,'dock')
  g.act('ride')
  use(g,'home')
  assert.equal(g.s.credits,655)
  toArea(g,'pub')
  const resumed=journey(book,restore(raw,book),save)
  assert(!resumed.sites().some(p=>p.actor==='red-wolf'))
  assert(!resumed.canBoard())
  toArea(resumed,'dock')
  use(resumed,'home')
  assert.equal(resumed.s.credits,655)
  assert(resumed.s.flags.rescued)
})

test('Rado · upstairs money, shop balances, storage, lodging and the memory counter',()=>{
  let opened
  const g=journey(book,null,()=>{},p=>opened=p)
  toArea(g,'loft');use(g,'savings')
  assert.equal(g.s.credits,7)
  g.s.hp[0]=1;use(g,'sis');assert.equal(g.s.hp[0],46)
  toArea(g,'store');use(g,'goods')
  g.act('ok');assert.equal(g.s.credits,7)
  g.act('down');g.act('down');g.act('ok');assert.equal(g.s.packs,2)
  assert.equal(g.s.credits,12)
  g.act('up');g.act('up');g.act('ok');g.act('back')
  assert.equal(g.s.packs,3);assert.equal(g.s.credits,2)
  toArea(g,'dock');use(g,'home');use(g,'trunk')
  g.act('ok');g.act('back');assert.equal(g.s.stored,1)
  toArea(g,'parking');use(g,'rental');assert(!g.s.car)
  toArea(g,'store');use(g,'gear');g.act('ok')
  assert(g.s.flags.gloves);assert.equal(g.s.credits,22)
  toArea(g,'office');use(g,'memory');assert.equal(opened,'save')
  toArea(g,'inn');g.s.hp[0]=5;use(g,'desk');g.act('ok')
  assert.equal(g.s.hp[0],46);assert.equal(g.s.credits,18)
  toArea(g,'lab');use(g,'doc')
  toArea(g,'town');use(g,'transfer');assert.equal(g.s.zone,'town')
  toArea(g,'loft');assert.equal(g.pending().length,0)
})

test('Roads · leave without a task, help Morina first, return and resume at the same bridge',()=>{
  const g=journey(book)
  region(g,3)
  use(g,'lift');choose(g,1);use(g,'corona')
  assert(g.s.flags.crossed&&!g.s.flags.wages&&!g.s.flags.wager)
  region(g,0);toArea(g,'town');use(g,'board');choose(g,1)
  assert(g.s.flags.potatoCard&&!g.s.flags.wages)
  region(g,3)
  assert.equal(g.ground(23,10),'bridge')
  use(g,'lift');assert(g.s.flags.copies)
})

test('Rado · decline the card and choose a local ending with no required events',()=>{
  let raw
  const g=journey(book,null,s=>{raw=JSON.stringify(s)})
  use(g,'board');choose(g,2)
  assert(!g.s.flags.potatoCard)
  toArea(g,'loft');use(g,'table');choose(g,1)
  const resumed=journey(book,restore(raw,book))
  assert.equal(resumed.ui.mode,'ending')
  assert(resumed.s.homecoming)
  assert.deepEqual(resumed.s.done,[])
  resumed.act('back')
  assert(!resumed.s.finished&&!resumed.s.homecoming)
  toArea(resumed,'town');use(resumed,'board');choose(resumed,1)
  assert(resumed.s.flags.potatoCard)
})

test('Rado · every door lands on open ground and every counter is in reach',()=>{
  const chapter=book[0]
  const maps={world:chapter,...chapter.zones}
  const doors=Object.values(maps).flatMap(area=>Object.values(area.sites)).filter(p=>p.to)
  for(const [id,area] of Object.entries(maps)){
    const arrivals=doors.filter(p=>p.to===id)
    assert(arrivals.length,id)
    const start=arrivals[0].at
    const g=journey(book,{...newRun(),zone:id,x:start[0],y:start[1]})
    const queue=[start],seen=new Set()
    for(const [x,y] of queue){
      if(seen.has(x+','+y)||!g.moveable(x,y))continue
      seen.add(x+','+y)
      for(const [dx,dy] of Object.values(directions))queue.push([x+dx,y+dy])
    }
    for(const door of arrivals)assert(seen.has(door.at.join(',')),door.name)
    for(const p of [...Object.values(area.sites),...area.extras]){
      assert(queue.some(([x,y])=>x===p.x&&y===p.y),id+' · '+p.name)
      if(p.to)assert(maps[p.to],p.name)
    }
  }
})
