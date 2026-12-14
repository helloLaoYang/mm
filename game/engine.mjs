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
  if(chapter.walk){
    const grid=Array.from({length:chapter.height||rows},()=>Array(chapter.width||columns).fill('wall'))
    for(const [left,top,right,bottom] of chapter.walk){
      for(let y=top;y<=bottom;y++)grid[y].fill('floor',left,right+1)
    }
    return grid
  }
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


export function newRun(){
  return {version:2,chapter:0,zone:'world',face:'south',hp:[46],sp:0,rank:0,credits:0,packs:3,
    car:null,riding:false,park:null,flags:{},cleared:[],done:[],regions:{},journal:[],finished:false,stored:0}
}
export const locationOf=(c,zone)=>zone==='world'?c:c?.zones?.[zone]
export function restore(raw,book){
  try{
    const s=JSON.parse(raw),c=book[s.chapter]
    if(!c||(s.version===1&&!c.steps[s.step])||(s.side!==undefined&&!c.detour?.[s.side]))return null
    if(s.version===1){
      // A legacy save had a single ordered route. Preserve completed events when opening the roads.
      s.version=2;s.zone='world';s.regions={};s.stored=0
      for(let i=0;i<s.chapter;i++)s.regions[i]={done:book[i].steps.map((_,j)=>j),cleared:book[i].extras.map(e=>e.id)}
      s.done=c.steps.map((_,j)=>j).slice(0,s.step+(s.boundary||s.finished?1:0))
      delete s.step
      if(s.park)s.park.zone='world'
      if(!s.chapter&&!travel(s,landscape(c,s.flags)[s.y]?.[s.x]))[s.x,s.y]=c.start
    }
    if(!Object.values(directions).some(d=>d[2]===s.face))return null
    const area=locationOf(c,s.zone)
    const inside=(a,p)=>a && Number.isInteger(p.x)&&Number.isInteger(p.y)&&p.x>=0&&p.y>=0&&p.x<(a.width||columns)&&p.y<(a.height||rows)
    const progress=(d,r)=>r&&Array.isArray(r.done)&&r.done.every(i=>Number.isInteger(i)&&d?.steps[i])&&Array.isArray(r.cleared)
    if(s.version!==2||!inside(area,s)||s.homecoming&&!c.homecoming||!progress(c,s)||!s.regions||!Object.entries(s.regions).every(([i,r])=>book[i]&&progress(book[i],r))||
       !Array.isArray(s.hp)||!s.hp.length||s.hp.length>3||!s.hp.every(Number.isFinite)||
       ![s.rank,s.packs,s.credits,s.sp,s.stored].every(v=>Number.isInteger(v)&&v>=0)||!s.flags||typeof s.flags!=='object'||
       !Array.isArray(s.journal)||!s.journal.every(line=>typeof line==='string'&&line.includes('|'))||
       s.car&&(!Object.hasOwn(names,s.car)||!s.riding&&!inside(locationOf(c,s.park?.zone),s.park)))return null
    if(s.finished&&!s.homecoming&&book[s.chapter+1]){s.finished=false;s.boundary=true}
    return s
  }catch{return null}
}

export function journey(book,saved,save=()=>{},panel){
  const s=saved||newRun()
  const ui={mode:'field',cursor:0,note:'',pages:[],round:null,trail:[],delta:0}
  let grid
  const chapter=()=>book[s.chapter]
  const area=()=>locationOf(chapter(),s.zone)
  const remaining=stop=>stop.collect.filter(id=>!s.flags[id])
  const ground=(x,y)=>grid[y]?.[x]||'wall'
  const pending=()=>area().extras.filter(p=>!s.cleared.includes(p.id))
  const visible=p=>!p.until||!s.flags[p.until]
  const sites=()=>Object.values(area().sites).filter(visible)
  const canBoard=()=>s.park?.zone===s.zone&&distance(s,s.park)<=1
  const moveable=(x,y)=>travel(s,ground(x,y))&&!(area().walk&&sites().some(p=>p.actor&&p.x===x&&p.y===y))
  function siteHere(){
    const [dx,dy]=Object.values(directions).find(d=>d[2]===s.face)
    const nearby=[...pending(),...sites()].filter(p=>distance(s,p)<=1)
    return nearby.find(p=>p.x===s.x+dx&&p.y===s.y+dy)||nearby.find(p=>!distance(s,p))||nearby[0]
  }
  function notice(message){ui.note=message;ui.delta++}
  function screen(mode){ui.mode=mode;ui.cursor=0;notice('');if(mode==='field')delete ui.event}
  function heal(){s.hp=s.hp.map((_,i)=>maxHp(s,i))}
  function rest(){heal();if(s.car)s.sp=maxSp(s)}
  function spawn(x,y){
    s.x=x;s.y=y;s.face='south';ui.trail=[]
    if(s.car&&!s.riding)s.park={x,y,zone:s.zone}
  }
  function enter(zone,x,y){
    const dest=locationOf(chapter(),zone)
    if(s.riding&&dest.vehicles===false)return notice('Leave the vehicle outside.|车辆需停在外面。')
    s.zone=zone;s.x=x;s.y=y;ui.trail=[]
    grid=landscape(area(),s.flags)
    screen('field')
    save(s)
  }
  function travelTo(index){
    if(index===s.chapter)return screen('field')
    s.regions[s.chapter]={done:s.done,cleared:s.cleared}
    if(s.side!==undefined)s.regions[s.chapter].side=s.side
    delete s.side;delete s.boundary
    s.chapter=index;s.zone='world'
    const past=s.regions[index]
    s.done=past?.done||[];s.cleared=past?.cleared||[]
    if(past?.side!==undefined)s.side=past.side
    delete s.regions[index]
    grid=landscape(area(),s.flags)
    spawn(...chapter().start)
    screen('field');save(s)
  }
  function start(){
    const [zone,x,y]=chapter().opening||['world',...chapter().start]
    s.zone=zone;spawn(x,y);grid=landscape(area(),s.flags);screen('field')
    s.journal.push('Six in the morning. Sis handed me my goggles, both lenses clean.|清晨六点。姐姐把护目镜递给我，两块镜片都擦过了。')
  }
  if(saved){
    grid=landscape(area(),s.flags)
    if(s.finished)screen('ending')
    else if(s.boundary)screen('chapter')
  }else start()
  function dialogue(pages,then){
    if(!pages?.length)return then()
    ui.pages=pages.filter(page=>!page[3]||!s.flags[page[3]])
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
    grid=landscape(area(),s.flags)
  }

  function conclude(stop,answer){
    apply(answer);apply(stop)
    screen('field')
    if(answer?.homecoming){
      s.finished=true;s.homecoming=true;screen('ending')
    }else if(s.side!==undefined){
      if(++s.side===chapter().detour.length)delete s.side
    }else{
      const index=chapter().steps.indexOf(stop)
      s.done.push(index)
      if(index===chapter().steps.length-1){
        if(book[s.chapter+1]){s.boundary=true;screen('chapter')}
        else{s.finished=true;screen('ending')}
      }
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

  function offer(p){
    const rows=[]
    const add=(label,cost,accept)=>rows.push({label,cost,accept})
    const buy=(label,cost,count)=>add(label,cost,()=>{s.packs+=count;return 'Packed.|已装入背包。'})
    const store=p.service
    if(store==='save')return panel?.('save')
    if(store==='level')return notice('Rank '+(s.rank+1)+' · HP '+s.hp[0]+'/'+maxHp(s,0)+'|等级 '+(s.rank+1)+' · 生命 '+s.hp[0]+'/'+maxHp(s,0))
    if(store==='sleep'||store==='clinic')return dialogue([[p.actor,p.hint]],()=>{heal();screen('field');save(s);notice('Health restored.|体力已恢复。')})
    const inBay=s.car&&(s.riding||s.park?.zone==='dock')
    if(store==='repair'){
      if(!inBay)return dialogue([['father','The ramp’s clear if you ever need it. No charge.|工位给你空着。来了不用付钱。']],()=>screen('field'))
      return dialogue([['father','This once. And wipe your boots before you go upstairs.|就这一次。上楼前把靴子擦干净。']],()=>{s.sp=maxSp(s);screen('field');save(s);notice('Armor restored.|装甲已补满。')})
    }
    if(store==='rental'){
      if(!s.flags.stranded||s.car)return dialogue([[p.actor,p.hint]],()=>screen('field'))
      add('Relief loan · return on recovery|代步车 · 找回原车时归还',0,()=>{apply({car:'wild-buggy'});return 'Loan recorded.|已登记借用。'})
    }
    if(store==='goods'||store==='kiosk'){
      buy('Buy one supply|购买一份补给',10,1)
      if(store==='goods'){
        buy('Trail bundle · three supplies|旅行包 · 三份补给',25,3)
        add('Sell one supply|卖出一份补给',-5,()=>{if(!s.packs)return false;s.packs--;return 'Sold.|已售出。'})
      }
    }
    if(store==='gear'){
      for(const [flag,label,cost] of [['gloves','Work gloves · +2 attack on foot|帆布手套 · 步行攻击 +2',15],['boots','Boots · −2 incoming on foot|工装靴 · 步行受伤 −2',20]]){
        if(!s.flags[flag])add(label,cost,()=>{s.flags[flag]=true;return 'Equipped.|已穿戴。'})
        else add(flag==='gloves'?'Sell gloves|卖出手套':'Sell boots|卖出工装靴',-Math.floor(cost/2),()=>{delete s.flags[flag];return 'Sold.|已售出。'})
      }
    }
    if(store==='stash'){
      add('Deposit one supply|存入一份补给',0,()=>{if(!s.packs)return false;s.packs--;s.stored++})
      add('Withdraw one supply|取出一份补给',0,()=>{if(!s.stored)return false;s.stored--;s.packs++})
    }
    if(store==='service'){
      if(!inBay)return notice('The bay is empty.|工位上没有车。')
      if(s.sp<maxSp(s))add('Refill armor|补满装甲',5,()=>{s.sp=maxSp(s);return 'Full.|已补满。'})
      buy('Road supply|路上补给',10,1)
    }
    const sleep=()=>{heal();return 'Rested.|休息好了。'}
    if(store==='lodge'){
      add('Bunk · full HP|通铺 · 体力全满',4,sleep)
      add('Single · full HP and a lunch|单间 · 满体力和一份便当',10,()=>{s.packs++;return sleep()})
      add('Suite · full HP and two lunches|套房 · 满体力和两份便当',16,()=>{s.packs+=2;return sleep()})
    }
    if(store==='massage')add('Massage · restore 12 HP|按摩 · 恢复 12 体力',2,()=>{s.hp[0]=Math.min(maxHp(s,0),s.hp[0]+12);return 'Much better.|舒服多了。'})
    ui.shop={p,rows};screen('shop')
  }
  function trade(){
    const {p,rows}=ui.shop
    const row=rows[ui.cursor]
    if(!row)return screen('field')
    if(row.cost>0&&s.credits-row.cost<(s.flags.schoolFund?530:0))return notice(s.flags.schoolFund?'530 G is reserved for school.|学校的 530 G 已留出。':'Not enough gold.|金币不足。')
    const result=row.accept()
    if(result===false)return notice('Nothing to transfer.|没有可用的物品。')
    s.credits-=row.cost
    const cursor=ui.cursor
    if(['rental','lodge','massage','gear'].includes(p.service))screen('field')
    else{offer(p);ui.cursor=Math.min(cursor,ui.shop.rows.length-1)}
    notice(result||'Stored ×'+s.stored+'|已寄存 ×'+s.stored)
    save(s)
  }
  // The place the player chooses determines the event. Only actual story dependencies apply.
  function interact(){
    const p=siteHere()
    if(!p)return notice('No one in reach.|附近没有可以交谈的人。')
    if(p.to)return enter(p.to,...p.at)
    if(p.scene){
      ui.event=p.scene
      return dialogue(p.scene.talk,()=>screen('choice'))
    }
    const matches=event=>(event.zone||'world')===s.zone&&
      (area().sites[event.at]===p&&!event.collect||event.collect?.some(id=>area().sites[id]===p&&!s.flags[id]))
    const event=chapter().steps.find((event,i)=>!s.done.includes(i)&&matches(event)&&visible(event)&&
      (event.prior===undefined||s.done.includes(event.prior))&&!event.needs?.some(key=>!s.flags[key]))
    const stop=s.side===undefined?event:chapter().detour[s.side]
    if(stop&&matches(stop)){
      if(stop.drive&&!s.riding)return notice('Vehicles only.|这里只允许车辆通行。')
      if(stop.walk&&s.riding)return notice('On foot only.|这里需要步行。')
      if(stop.collect){
        const id=remaining(stop).find(key=>area().sites[key]===p)
        return dialogue([['',p.hint]],()=>{
          s.flags[id]=true
          if(!remaining(stop).length)return playStop(stop)
          screen('field');save(s)
        })
      }
      if(stop.options)ui.event=stop
      return dialogue(stop.talk,()=>stop.options?screen('choice'):playStop(stop))
    }
    if(p.service)return offer(p)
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
    const hint=p.afterFlag&&s.flags[p.afterFlag]?p.later:p.hint
    dialogue([[p.actor||'',hint||p.name]],()=>screen('field'))
  }
  function board(){
    if(!s.car)return notice('No vehicle yet.|还没有战车。')
    if(s.riding){
      s.riding=false;s.park={x:s.x,y:s.y,zone:s.zone}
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
    ui.note=''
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
      const strike=9+2*s.rank+(!s.riding&&s.flags.gloves&&actor===0?2:0)+(actor===2?5:0)+(actor===(s.driver||0)&&s.riding&&s.sp>0?6:0)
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
    if(!s.riding&&s.flags.boots&&victim===0)incoming=Math.max(0,incoming-2)
    const absorbed=s.riding?Math.min(s.sp,incoming):0
    s.sp-=absorbed
    s.hp[victim]=Math.max(0,s.hp[victim]-incoming+absorbed)
    r.log=[damage,victim,incoming-absorbed,absorbed]
    r.orders=[]
    if(!active().length)return screen('defeat')
    if(!r.hp || r.hold && r.turn>=r.hold)return screen('victory')
    r.turn++
  }

  const menuItems=()=>[
    ['resume','Resume|继续游戏'],['heal','Use one supply · HP & SP|使用补给 · 恢复体力和装甲'],
    ['tow','Call a tow|呼叫拖车'],...(s.chapter?[['buy','Buy a supply · 30 G|购买补给 · 30 G']]:[]),
    ['routes','Road map|行车地图'],['save','Save record|保存记录'],['load','Load record|载入记录'],
    ['settings','Settings|设置'],['title','Title screen|返回标题']
  ]
  function menu(){
    const key=menuItems()[ui.cursor][0]
    if(key==='resume')screen('field')
    else if(key==='heal'){
      if(!s.packs)return notice('No supplies left.|没有补给了。')
      s.packs--;rest();screen('field');notice('Crew and hull restored.|全员与装甲已恢复。');save(s)
    }else if(key==='tow'){
      if(!s.car||s.riding||area().vehicles===false||!travel({riding:true},ground(s.x,s.y)))return notice('A tow needs open ground and a parked vehicle.|拖车需要空地和停放的车辆。')
      s.park={x:s.x,y:s.y,zone:s.zone};screen('field');notice('Tow complete.|拖车已送达。');save(s)
    }else if(key==='buy'){
      if(s.credits-(s.flags.schoolFund?530:0)<30)return notice(s.flags.schoolFund?'Keep 530 G for the school.|要给学校留下 530 G。':'You need 30 G.|需要 30 G。')
      s.credits-=30;s.packs++;save(s);notice('Supplies +1|补给 +1')
    }else if(key==='routes'){screen('routes');ui.cursor=s.chapter}
    else{save(s);panel?.(key)}
  }
  function act(key){
    const mode=ui.mode
    if(mode==='field'){
      if(directions[key])move(key)
      if(key==='ok')interact()
      if(key==='ride')board()
      if(key==='menu'||key==='back')screen('menu')
      if(key==='map')screen('map')
      if(key==='routes'){screen('routes');ui.cursor=s.chapter}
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

    if(mode==='chapter'||mode==='ending'){
      if(key==='back'){delete s.boundary;delete s.homecoming;s.finished=false;screen('field');save(s)}
      else if(mode==='chapter'&&(key==='ok'||key==='routes')){
        delete s.boundary
        screen('routes');ui.cursor=s.chapter;save(s)
      }
      else if(mode==='ending'&&key==='map')screen('map')
      else if(key==='menu'||key==='ok'){if(panel)panel('title');else screen('restart')}
      return
    }
    const count={choice:ui.event?.options.length,menu:menuItems().length,restart:2,battle:4,shop:ui.shop?.rows.length+1,routes:book.length}[mode]
    if(!count)return
    if(directions[key]){
      ui.cursor=(ui.cursor+(['left','up'].includes(key)?count-1:1))%count
      notice('')
    }else if(key==='back'||key==='menu'||mode==='routes'&&key==='routes'){
      if(mode==='battle'){ui.round.orders.pop();ui.cursor=0}
      else screen(s.finished?'ending':'field')
    }else if(key==='ok'){
      if(mode==='menu')menu()
      if(mode==='routes')travelTo(ui.cursor)
      if(mode==='shop')trade()
      if(mode==='choice')playStop(ui.event,ui.event.options[ui.cursor])
      if(mode==='battle')order(ui.cursor)
      if(mode==='restart'){
        if(ui.cursor===1){
          for(const key of Object.keys(s))delete s[key]
          Object.assign(s,newRun());start();save(s)
        }else screen(s.finished?'ending':'field')
      }
    }
  }
  return {s,ui,chapter,area,sites,ground,siteHere,pending,canBoard,moveable,active,act,menuItems}
}
