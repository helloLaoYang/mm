export const columns=48, rows=32
export const roles=['hunter','mechanic','soldier']
export const names={
  pip:'Pip|皮普', maria:'Miss Maria|玛丽亚老师', postwoman:'Mail driver|邮车领队', dealer:'Dealer|旧车商人',
  nell:'Nell|内尔', witness:'Traveler|旅人', caretaker:'Caretaker|管水员', millhand:'Crewman|水厂工人',
  hunter:'Hunter|猎人', mechanic:'Kit|基特', soldier:'Jo|乔', mosquito:'Mosquito|蚊式',
  'r-wolf':'R-Wolf|红狼号', 'wild-buggy':'Buggy|越野车', van:'Mail van|邮车',
  father:'Dad|父亲', sister:'Sis|姐姐', 'red-wolf':'Red Wolf|红狼', 'checkpoint-guard':'Guard|关卡守卫',
  'hunter-office-agent':'Clerk|事务所职员', 'garage-assistant':'Grease|修理工', 'dr-minch':'Dr. Minch|明奇博士',
  'produce-merchant':'Grower|农妇', farmer:'Farmer|农夫', 'records-clerk':'Clerk|书记员', innkeeper:'Innkeeper|旅店老板',
  ferryman:'Ferryman|船夫', nina:'Nina|妮娜', nana:'Nana|娜娜', tsumaku:'Tsumaku|茨马克', morina:'Morina|莫莉娜',
  gomez:'Gomez|戈麦斯', 'bad-valdes':'Valdes|瓦尔德斯', noah:'Noah|诺亚',
  'bionic-pochi':'Bionic Pochi|生化波奇', 'wandering-can':'Walking can|游荡油桶', 'patrol-bee':'Patrol bee|巡逻蜂',
  'cannon-hopper':'Hopper|机械蝗虫', 'gold-ant':'Gold ant|金蚁', 'salmonella-gang':'Salmonella Gang|水怪一家',
  'dos-piranias':'Dos Piranias|巨型食人鱼', 'bio-snail':'Bio snail|生化蜗牛', 'mammoth-tank':'Mammoth|猛犸战车',
  'wardrobe-beast':'Wardrobe beast|衣柜怪', 'dust-franken':'Scrap giant|废铁巨人', 'mutant-alligator':'Mutant|变异鳄鱼',
  octotank:'Octotank|章鱼战车',frogman:'Frogman|蛙人','hippo-gun':'Hippo|河马怪'
}
export const textAt = (line, lang) => line.split('|')[lang ? 1 : 0]
export const distance = (a,b) => Math.abs(a.x-b.x)+Math.abs(a.y-b.y)
export const maxHp = (s,i) => [46,40,54][i]+4*s.rank
export const maxSp = s => (s.car==='r-wolf'?64:40)+s.rank*4
export const directions = {up:[0,-1,'north'], down:[0,1,'south'], left:[-1,0,'west'], right:[1,0,'east']}
export const travel = (s, kind) => !['water','rock','wall'].includes(kind) && !(s.riding && ['trees','stairs'].includes(kind))

// Each patch is a center and two radii. Later patches can cut a crossing through water.
export function landscape(chapter,flags) {
  const grid=Array.from({length:rows},()=>Array(columns).fill(chapter.ground||'grass'))
  for(const [kind,x,y,rx,ry,requires] of chapter.patches){
    if(requires && !flags[requires]) continue
    for(let j=0;j<rows;j++)for(let i=0;i<columns;i++){
      const a=(i-x)/(rx||0.1), b=(j-y)/(ry||0.1)
      if((kind==='bridge'||kind==='stairs'||kind==='field') ? Math.abs(a)<=1&&Math.abs(b)<=1 : a*a+b*b<=1)grid[j][i]=kind
    }
  }
  for (const site of Object.values(chapter.sites)) {
    if(site.art && !(site.until && flags[site.until])) {
      for(let n=-1;n<=1;n++)for(let k=1;k<=2;k++)grid[site.y-k][site.x+n]='wall'
    }
    grid[site.y][site.x]='yard'
  }
  return grid
}

export function newRun() {
  return {version:1,chapter:0,step:0,face:'south',hp:[46],sp:0,rank:0,credits:0,packs:3,
    car:null,riding:false,park:null,flags:{},cleared:[],journal:[],finished:false}
}
export function restore(raw,book) {
  try {
    const s=JSON.parse(raw), c=book[s.chapter]
    if(s.version===1 && c?.steps[s.step] && (s.side===undefined||c.detour?.[s.side]) && Number.isInteger(s.x) && Number.isInteger(s.y) &&
      s.x>=0 && s.y>=0 && s.x<columns && s.y<rows &&
      Array.isArray(s.hp) && s.hp.length>=1 && s.hp.length<=3 && s.hp.every(Number.isFinite) &&
      s.flags && Array.isArray(s.cleared) && Array.isArray(s.journal) &&
      (!s.car || names[s.car] && (s.riding || s.park))){
      if(s.finished && book[s.chapter+1]){
        s.finished=false
        s.boundary=true
      }
      return s
    }
  }catch{ /* A truncated local save must not prevent startup. */ }
  return null
}

export function journey(book, saved, save=()=>{}) {
  const s=saved || newRun()
  const ui={mode:'field',cursor:0,note:'',pages:[],round:null,trail:[],delta:0}
  let grid
  const chapter=()=>book[s.chapter]
  const step=()=>s.side===undefined?chapter().steps[s.step]:chapter().detour[s.side]
  const remaining=()=>step().collect?.filter(id=>!s.flags[id]) || []
  const target=()=>chapter().sites[remaining()[0]||step().at]
  const ground=(x,y)=>grid[y]?.[x] || 'wall'
  const pending=()=>chapter().extras.filter(p=>!s.cleared.includes(p.id))
  const adjacent=p=>distance(s,p)<=1
  const siteHere=()=>[target(),...pending(),...Object.values(chapter().sites)].find(adjacent)
  const canBoard=()=>s.park && adjacent(s.park)
  const moveable=(x,y)=>travel(s,ground(x,y))
  function notice(message){ui.note=message;ui.delta++}
  function screen(mode){ui.mode=mode;ui.cursor=0;notice('')}
  function rest(){
    s.hp=s.hp.map((_,i)=>maxHp(s,i))
    if(s.car)s.sp=maxSp(s)
  }
  function spawn(x,y){
    s.x=x;s.y=y;s.face='south';ui.trail=[]
    if(s.car&&!s.riding)s.park={x,y}
  }
  function arrive(){
    s.step=0;s.cleared=[]
    grid=landscape(chapter(),s.flags)
    spawn(...chapter().start)
    rest()
    screen('field')
  }
  if(saved){
    grid=landscape(chapter(),s.flags)
    if(s.finished)screen('ending')
    else if(s.boundary)screen('chapter')
  }else arrive()
  function dialogue(pages,then){
    if(!pages?.length)return then()
    ui.pages=pages.slice()
    ui.next=then
    screen('talk')
  }
  function apply(effect={}) {
    s.credits+=effect.gold||0
    s.packs+=effect.packs||0
    for(const flag of effect.take||[]) delete s.flags[flag]
    for(const flag of effect.give||[]) s.flags[flag]=true
    if(effect.team) {
      s.hp=Array.from({length:effect.team},(_,i)=>s.hp[i]??maxHp(s,i))
    }
    if(effect.car!==undefined){
      s.driver=0;s.car=effect.car;s.riding=!!effect.car;s.park=null;s.sp=s.car?maxSp(s):0
    }
    if(effect.driver!==undefined)s.driver=effect.driver
    if(effect.rest)rest()
    if(effect.warp)spawn(...effect.warp)
    if(effect.record)s.journal.push(effect.record)
    grid=landscape(chapter(),s.flags)
  }
  function conclude(stop,answer){
    apply(answer)
    apply(stop)
    if(s.side!==undefined){
      if(++s.side===chapter().detour.length)delete s.side
      screen('field')
    } else if(s.step+1<chapter().steps.length){
      s.step++
      screen('field')
    } else if(s.chapter+1<book.length){
      s.boundary=true
      screen('chapter')
    } else {
      s.finished=true
      screen('ending')
    }
    save(s)
  }
  function playStop(stop,answer) {
    if(answer?.job){
      s.side=0;screen('field');save(s)
      return
    }
    if (answer?.retry) return dialogue([['',answer.retry]],()=>screen('choice'))
    if(answer?.explore){
      screen('field')
      return notice(answer.explore)
    }
    if(s.credits+(stop.gold||0)+(answer?.gold||0)<0){
      screen('field')
      return notice('Not enough gold. Check the freight crates.|金币不足，找找附近的货箱。')
    }
    const finish=()=>dialogue([...(answer?.after||[]),...(stop.after||[])],()=>conclude(stop,answer))
    if(stop.enemy)fight(stop.enemy,finish)
    else finish()
  }
  function interact(){
    const p=siteHere()
    if(!p)return notice('Move beside a person or a marked door.|请靠近人物或标记的入口。')
    const terminal=remaining().find(id=>chapter().sites[id]===p)
    if(terminal){
      return dialogue([['',p.hint]],()=>{
        s.flags[terminal]=true
        if(!remaining().length)return playStop(step())
        screen('field')
        const progress=step().collect.length-remaining().length
        notice('Terminals '+progress+' / '+step().collect.length+'|已找到终端 '+progress+' / '+step().collect.length)
        save(s)
      })
    }
    if(p===target()){
      const stop=step()
      if(stop.drive && !s.riding)return notice('Bring your vehicle. Press Board beside it.|先回到车旁上车，再来这里。')
      if(stop.walk && s.riding)return notice('Leave the vehicle here and continue on foot.|请停车，步行交谈。')
      if(stop.needs?.some(key=>!s.flags[key]))return notice('Check the log for a missing delivery.|请核对行车记录中的物品。')
      return dialogue(stop.talk,()=>stop.options?screen('choice'):playStop(stop))
    }
    if(p.id) {
      const collect=()=>{
        s.cleared.push(p.id)
        apply(p)
        screen('field')
        notice(p.reward)
        save(s)
      }
      if(p.enemy)return fight(p.enemy,collect)
      return dialogue(p.talk,collect)
    }
    dialogue([[p.actor||'',p.hint||p.name]],()=>screen('field'))
  }
  function board(){
    if(!s.car)return notice('No vehicle yet.|还没有战车。')
    if(s.riding){
      s.riding=false;s.park={x:s.x,y:s.y}
      notice('Parked. Your vehicle is marked on the map.|已停车，地图上可查看车辆位置。')
    }else{
      if(!canBoard())return notice('Go back to the parked vehicle or call a tow from the menu.|回到停车点或在菜单中呼叫拖车。')
      s.x=s.park.x;s.y=s.park.y;s.park=null;s.riding=true
      notice(names[s.car])
    }
    ui.trail=[]
    save(s)
  }
  function move(dir){
    const [dx,dy,face]=directions[dir]
    s.face=face
    if(!moveable(s.x+dx,s.y+dy)){
      const t=ground(s.x+dx,s.y+dy)
      if(t==='trees'||t==='stairs')notice('Only on foot.|这里需要下车步行。')
      return
    }
    if(distance(s,target())===0)ui.note=''
    ui.trail.unshift({x:s.x,y:s.y,face})
    ui.trail.length=Math.min(ui.trail.length,4)
    s.x+=dx;s.y+=dy
    if(ui.trail.length===4 && (s.x+s.y)%6===0)save(s)
  }

  // A turn is committed only after every active crew member has an order.
  function fight(enemy,after){
    const [id,hp,power,hold=0]=enemy
    ui.round={id,hp,max:hp,power,hold,turn:1,orders:[],log:[],after}
    screen('battle')
  }
  const active=()=>s.hp.map((h,i)=>h>0?i:-1).filter(i=>i>=0)
  function order(command){
    const r=ui.round
    const living=active()
    if(command===3 && r.orders.filter(c=>c===3).length>=s.packs)return notice('No supplies left.|补给不足。')
    r.orders.push(command);ui.cursor=0;notice('')
    if(r.orders.length<living.length)return
    let damage=0, guard=false, rally=false
    for(const [j,c] of r.orders.entries()){
      const actor=living[j]
      const strike=9+2*s.rank+(actor===2?5:0)+(actor===(s.driver||0)&&s.riding&&s.sp>0?6:0)
      if(c===0)damage+=strike
      if(c===1)guard=true
      if(c===2){
        if(actor===0){damage+=Math.floor(strike/2);r.marked=true}
        if(actor===1){
          if(s.riding)s.sp=Math.min(maxSp(s),s.sp+15)
          else s.hp=s.hp.map((h,i)=>h?Math.min(maxHp(s,i),h+7):h)
        }
        if(actor===2){rally=true;damage+=8}
      }
      if(c===3){
        s.packs--
        s.hp=s.hp.map((h,i)=>Math.min(maxHp(s,i),h+24))
      }
    }
    if(r.marked)damage=Math.round(damage*1.35)
    if(rally)damage+=living.length*4
    r.hp=Math.max(r.hold?1:0,r.hp-damage)
    let incoming=r.hp ? r.power*(r.turn%3===0?2:1) : 0
    if(guard)incoming=Math.ceil(incoming/3)
    const victim=living[(r.turn-1)%living.length]
    const absorbed=s.riding?Math.min(s.sp,incoming):0
    s.sp-=absorbed
    s.hp[victim]=Math.max(0,s.hp[victim]-incoming+absorbed)
    r.log=[damage,victim,incoming-absorbed,absorbed]
    r.orders=[]
    if(!active().length)return screen('defeat')
    if(!r.hp || r.hold && r.turn>=r.hold)return screen('victory')
    r.turn++
  }
  function advance(){
    if(s.chapter+1>=book.length)return
    delete s.boundary
    s.chapter++;arrive();save(s)
  }
  function menu(){
    if(ui.cursor===0)screen('field')
    else if(ui.cursor===1){
      if(!s.packs)return notice('No supplies left.|没有补给了。')
      s.packs--;rest();screen('field');notice('Crew and hull restored.|全员与装甲已恢复。');save(s)
    }else if(ui.cursor===2){
      if(!s.car || s.riding || !travel({riding:true},ground(s.x,s.y)))return notice('Stand on open ground away from your vehicle.|请下车并站到开阔地带。')
      s.park={x:s.x,y:s.y};screen('field');notice('Tow complete.|拖车已送达。');save(s)
    }else if(ui.cursor===3){
      if(s.credits-(s.flags.schoolFund?530:0)<30)return notice(s.flags.schoolFund?'Keep 530 G for the school.|要给学校留下 530 G。':'You need 30 G.|需要 30 G。')
      s.credits-=30;s.packs++;save(s);notice('Supplies +1|补给 +1')
    }else if(ui.cursor===4){screen('field'); save(s);notice('Checkpoint set.|已记录当前位置。')}
    else if(ui.cursor===5)screen('restart')
  }
  function act(key){
    const mode=ui.mode
    if(mode==='field'){
      if(directions[key])move(key)
      if(key==='ok')interact()
      if(key==='ride')board()
      if(key==='menu'||key==='back')screen('menu')
      if(key==='map')screen('map')
      return
    }
    if(mode==='map'){
      if(['back','menu','map','ok'].includes(key))screen(s.finished?'ending':'field')
      return
    }
    if(mode==='talk'){
      if(key==='ok' && (ui.pages.shift(),ui.pages.length===0))ui.next()
      return
    }
    if(mode==='victory' && key==='ok'){
      const won=ui.round
      ui.round=null
      if(!won.hold){s.rank++;s.credits+=20;s.hp=s.hp.map((h,i)=>Math.min(maxHp(s,i),h+10))}
      won.after()
      return
    }
    if(mode==='defeat'&&key==='ok'){
      rest();ui.round=null;screen('field');notice('Back at the encounter. Try guarding the heavy turns.|已回到当前遭遇点。强攻回合试试防御。')
      save(s)
      return
    }
    if(mode==='chapter'&&key==='ok')return advance()
    if(mode==='ending'){
      if(key==='map')screen('map')
      if(key==='menu'||key==='ok')screen('restart')
      return
    }
    const count={choice:step().options?.length,menu:6,restart:2,battle:4}[mode]
    if(!count)return
    if(directions[key]){
      ui.cursor=(ui.cursor+(['left','up'].includes(key)?count-1:1))%count
      notice('')
    }else if(key==='back'||key==='menu'){
      if(mode==='battle'){ui.round.orders.pop();ui.cursor=0}
      else screen(s.finished?'ending':'field')
    }else if(key==='ok'){
      if(mode==='menu')menu()
      if(mode==='choice')playStop(step(),step().options[ui.cursor])
      if(mode==='battle')order(ui.cursor)
      if(mode==='restart'){
        if(ui.cursor===1){
          for(const key of Object.keys(s))delete s[key]
          Object.assign(s,newRun());arrive();save(s)
        }else screen(s.finished?'ending':'field')
      }
    }
  }
  return {s,ui,chapter,step,target,ground,siteHere,pending,canBoard,moveable,active,act,remaining}
}
