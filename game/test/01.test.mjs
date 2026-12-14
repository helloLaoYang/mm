import test from 'node:test'
import assert from 'node:assert/strict'
import {book} from '../content.mjs'
import {journey,restore,newRun,directions} from '../engine.mjs'
import {controller,padActions} from '../controls.mjs'
import {checkChapter,step,reach,choose,visit,fight,toArea,read,settle} from './route.mjs'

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
  g.act('down');g.act('ok');settle(g)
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
  g.act('down');g.act('down');g.act('ok')
  assert.equal(g.ui.mode,'purchase');assert.equal(g.s.packs,3)
  g.act('back');assert.equal(g.s.credits,7)
  g.act('ok');g.act('ok');assert.equal(g.s.packs,2)
  assert.equal(g.s.credits,12)
  g.act('up');g.act('up');g.act('ok');g.act('ok');g.act('back')
  assert.equal(g.s.packs,3);assert.equal(g.s.credits,2)
  toArea(g,'dock');use(g,'home');use(g,'trunk')
  g.act('ok');g.act('back');assert.equal(g.s.stored,1)
  toArea(g,'parking');use(g,'rental');assert(!g.s.car)
  toArea(g,'store');use(g,'gear');g.act('ok');g.act('ok')
  assert(g.s.flags.gloves);assert.equal(g.s.credits,22)
  toArea(g,'office');use(g,'memory');assert.equal(opened,'save')
  toArea(g,'inn');g.s.hp[0]=5;use(g,'desk');g.act('ok');g.act('ok')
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

test('Rado · thresholds take a step, never an A press or a held return step',()=>{
  const g=journey(book)
  g.act('ok')
  assert.equal(g.ui.mode,'commands')
  g.act('back');g.act('up')
  assert.equal(g.s.zone,'dock')
  g.act('down')
  assert.equal(g.s.zone,'town')
  for(const [zone,map] of Object.entries({world:book[0],...book[0].zones})){
    for(const door of Object.values(map.sites).filter(p=>p.to)){
      for(const x of door.span){
        const y=door.y
        const dir=Object.entries(directions).find(([, [dx,dy]])=>{
          const game=journey(book,{...newRun(),zone,x:x-dx,y:y-dy})
          return game.s.x===x-dx&&game.s.y===y-dy
        })
        assert(dir,door.name)
        const [key,[dx,dy]]=dir
        const game=journey(book,{...newRun(),zone,x:x-dx,y:y-dy})
        game.act(key)
        assert.equal(game.s.zone,door.to,zone+' '+door.name)
        assert.deepEqual([game.s.x,game.s.y],door.at,zone+' '+door.name)
      }
    }
  }
  const stairs=journey(book,{...newRun(),zone:'dock',x:3,y:7})
  const c=controller(key=>{
    const zone=stairs.s.zone
    stairs.act(key)
    return zone!==stairs.s.zone
  })
  c.down('ArrowLeft');c.poll(0,null,100);c.poll(600,null,100)
  assert.equal(stairs.s.zone,'loft')
  c.up('ArrowLeft');c.poll(630,null,100);c.down('ArrowLeft');c.poll(660,null,100)
  assert.equal(stairs.s.zone,'dock')
})

test('Rado · furniture, lake, ridge, parked hull and moving pedestrians occupy real cells',()=>{
  const old={...newRun(),zone:'loft',x:10,y:6}
  const upstairs=journey(book,restore(JSON.stringify(old),book))
  assert(!upstairs.moveable(10,6)&&upstairs.moveable(upstairs.s.x,upstairs.s.y))
  assert(!upstairs.moveable(4,4))
  const g=journey(book)
  assert(!g.moveable(3,19)&&!g.moveable(40,18)&&!g.moveable(26,18))
  assert(g.moveable(3,18))
  g.tick(1400)
  const walker=g.sites().find(p=>p.walking)
  assert(walker)
  assert(!g.moveable(walker.x,walker.y)&&!g.moveable(walker.from,walker.y))
  g.tick(360)
  assert(g.moveable(walker.from,walker.y))
  assert(!g.moveable(walker.x,walker.y))
  const car=journey(book,{...newRun(),x:22,y:15,car:'mosquito',riding:true,sp:40})
  assert(!car.moveable(32,25)&&!car.moveable(24,6)&&!car.moveable(45,30))
  toArea(car,'dock');toArea(car,'parking');toArea(car,'town')
  car.act('ride')
  assert(car.canBoard()&&!car.moveable(car.s.park.x,car.s.park.y)&&!car.moveable(car.s.park.x-1,car.s.park.y))
  assert(car.moveable(car.s.x,car.s.y))
  car.act('ride');toArea(car,'hollow')
  assert(!car.moveable(16,4))
})

test('Rado · quiet steps, hidden encounters, timed hits and escape never advance the story',()=>{
  let saved
  const g=journey(book,null,s=>saved=JSON.stringify(s),undefined,()=>0)
  toArea(g,'world')
  for(let i=0;i<8;i++)g.act('right')
  assert.equal(g.ui.mode,'field')
  g.act('right')
  assert.equal(g.ui.fx.kind,'enter')
  assert.equal(g.ui.round.id,'wandering-can')
  g.act('ok');assert.deepEqual(g.ui.round.orders,[])
  g.tick(580)
  g.act('right');g.act('down');g.act('ok')
  assert.equal(g.ui.inspect,true)
  g.act('back');g.act('down');g.act('ok')
  assert.equal(g.ui.fx.kind,'exit')
  const x=g.s.x
  g.act('right');g.tick(500)
  assert.equal(g.s.x,x)
  assert.equal(g.s.credits,0)
  const again=journey(book,restore(saved,book),undefined,undefined,()=>0)
  for(let i=0;i<9;i++)again.act('left')
  assert.equal(again.ui.mode,'field')
  again.act('right');settle(again)
  assert(again.ui.round.wild)
  again.act('ok');again.tick(274)
  assert.equal(again.ui.round.hp,15)
  again.act('ok');again.tick(1)
  assert.equal(again.ui.round.hp,6)
  again.tick(275);assert.equal(again.ui.fx.kind,'counter')
  again.tick(590);assert.equal(again.s.hp[0],42)
  again.act('ok');settle(again)
  assert.equal(again.ui.mode,'victory')
  again.act('ok');again.act('ok')
  assert.equal(again.s.credits,0)
  settle(again)
  assert.equal(again.s.credits,6)
  assert.equal(again.s.rank,0)
  assert.deepEqual(again.s.done,[])
  assert.deepEqual(again.s.cleared,[])
})

test('Rado · cave patrols, vehicle strikes and supply actions use the same turn clock',()=>{
  for(const zone of ['cave','hollow']){
    const g=journey(book,{...newRun(),x:10,y:8,zone,quiet:0,car:'mosquito',riding:true,sp:40},undefined,undefined,()=>0)
    g.act('up');settle(g)
    assert.equal(g.ui.round.id,zone==='cave'?'gold-ant':'bio-snail')
    g.act('right');g.act('ok')
    assert.equal(g.ui.fx.kind,'supply')
    settle(g)
    assert.equal(g.s.packs,2)
    assert(g.s.sp<40)
    g.act('ok')
    assert.equal(g.ui.fx.kind,'pulse')
    settle(g)
    assert.equal(g.ui.round.hp,g.ui.round.max-15)
  }
})

test('Rado · field commands use two columns and equipment changes the actual attack',()=>{
  const g=journey(book,{...newRun(),zone:'town',x:20,y:23,flags:{gloves:true}})
  const buttons=[]
  buttons[4]={pressed:true}
  const [open]=padActions({buttons,axes:[],mapping:'standard'})
  assert.equal(open,'commands')
  g.act(open);g.act('right');g.act('down');g.act('ok')
  assert.equal(g.ui.mode,'gear')
  assert.equal(g.attack(0),11)
  g.act('ok');assert.equal(g.attack(0),9)
  g.act('back');assert.equal(g.ui.cursor,5)
  g.act('ok');g.act('ok');assert.equal(g.attack(0),11)
})
