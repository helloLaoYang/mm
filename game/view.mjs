const el = id => document.getElementById(id)
const saveKey='empty-truck.route.v1'
let lang=navigator.language.toLowerCase().startsWith('zh')?1:0, disk=true, data
try{
  const pref=localStorage.getItem(saveKey+'.lang')
  if(pref!==null)lang=pref==='1'?1:0
  data=restore(localStorage.getItem(saveKey),book)
}catch{disk=false}
function storeRun(s){
  try{localStorage.setItem(saveKey,JSON.stringify(s))}catch{disk=false}
}
const game=journey(book,data,storeRun)
const {s,ui}=game
const tr=line=>textAt(line,lang)
const escapeText=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const t=line=>escapeText(tr(line))
const name=id=>t(names[id]||'Road notes|旅途手记')
const inputHints={
  keys:{ok:'Z',back:'X',ride:'C',map:'M',menu:'Esc',language:'L',sound:'V',move:'WASD'},
  pad:{ok:'A',back:'B',ride:'X',map:'Y',menu:'☰',language:'⧉',sound:'V',move:'LS / ✛'}
}
let device='keys',noteUntil=0,muted=true,audio
const hint=key=>'<kbd>'+inputHints[device][key]+'</kbd>'
const button=(key,label)=>`<button data-key="${key}">${hint(key)}${t(label)}</button>`
const advanceButton=()=>button('ok','Continue|继续')
const choose=items=>items.map((item,i)=>`<button data-index="${i}" class="${ui.cursor===i?'selected':''}">${ui.cursor===i?'▸ ':''}${t(item)}</button>`).join('')
const modal=(title,body,tag='Field log|行车日志')=>`<div class="scrim"></div><div class="box"><div class="heading">${t(tag)}</div><h2>${t(title)}</h2>${body}</div>`
function showBattle(){
  const r=ui.round
  const active=game.active()[r.orders.length]||0
  const [hit,victim,hurt,armor]=r.log
  const history=r.log.length?`${t('Dealt|造成')} ${hit} · ${name(roles[victim])} −${hurt} HP · −${armor} SP`:''
  const message=r.hold?tr('Hold out|坚持')+' '+r.turn+' / '+r.hold:
    (r.turn%3===0?tr('Heavy turn · Guard!|强攻预警 · 注意防御'):tr('Turn|回合')+' '+r.turn)
  let content
  if(ui.mode==='victory')content=`<div class="split"><b class="heading">${t(r.hold?'Rescue arrived|救援抵达':'Clear · Rank +1 · 20 G|战斗胜利 · 等级 +1 · 20 G')}</b>${advanceButton()}</div>`
  else if(ui.mode==='defeat')content=`<div class="split"><b>${t('Crew down. Regroup outside.|全员倒下，返回遭遇地点。')}</b>${advanceButton()}</div>`
  else{
    const actions=[active===(s.driver||0)&&s.riding&&s.sp?'Drive|冲击':'Attack|攻击','Guard|防御',
      ['Scout|标记',s.riding?'Repair|修复':'Tend|照料','Rally|鼓舞'][active],'Supply ×'+s.packs+'|补给 ×'+s.packs]
    const guide=['Strike once|普通攻击','Reduce incoming harm for the crew|本回合全队减伤',
      ['Mark the foe for +35% damage|标记后全队伤害提升 35%',s.riding?'Restore 15 SP|恢复 15 SP':'Restore 7 HP|全员恢复 7 HP','Bolster the team’s attack|提高本回合全队伤害'][active],
      'Restore 24 HP to all|全员恢复 24 HP'][ui.cursor]
    content=`<div class="split"><b class="heading">${name(roles[active])} · ${t(guide)}</b><span class="subtle">${hint('back')} ${t('Undo order|撤销指令')}</span></div><div class="choices">${choose(actions)}</div>`
  }
  return `<div class="fight top"><div class="split"><b>${name(r.id)} · ${r.hp} / ${r.max} HP</b><span class="heading">${message}</span></div><span class="subtle">${history}</span></div><div class="fight bottom">${content}</div>`
}
function windowContent(){
  const c=game.chapter(),step=game.step()
  switch(ui.mode){
    case 'field':{
      const p=game.siteHere()
      if(!p)return ''
      const label=p===game.target()&&step.walk&&s.riding ? button('ride','Get out|下车') : button('ok',p.name)
      return `<div class="point">${label}</div>`
    }
    case 'talk':{
      const [id,line,who]=ui.pages[0]
      return `<div class="dialog" data-key="ok"><div class="split"><b>${who?t(who):name(id)}</b><span class="subtle">${ui.pages.length>1?'••• ':''}${hint('ok')} ▸</span></div><p>${t(line)}</p></div>`
    }
    case 'choice':return modal(step.question||step.goal,choose(step.options.map(o=>o.label)),'Choose|选择')
    case 'menu':return modal(c.region,choose(['Resume|返回旅程','Use a supply · restore HP and SP|使用补给 · 恢复生命与装甲','Tow parked vehicle here|把停放的战车拖到这里','Buy a supply · 30 G|购买补给 · 30 G','Save here|在此存档','New journey|重新开始']))
    case 'restart':return modal('Start over?|重新开始？',`<p>${t('This replaces your current journey.|这将替换当前旅程的存档。')}</p>`+choose(['Keep journey|保留当前进度','Start in Rado|从拉多镇重新开始']))
    case 'map':return `<div class="journal" data-key="map"><b class="heading">${t(c.region)}</b><p>${t('Gold · destination|金色 · 目的地')}<br>${t('Aqua · party|青色 · 小队')}<br>${t('Violet · parked|紫色 · 停车点')}<br>${t('Green · crate|绿色 · 货箱')}<br>${t('Coral · encounter|红色 · 怪物')}</p><b>${t(game.target().name)} · ${distance(s,game.target())}</b><p>${t(step.goal)}</p><b class="heading">${t('Last entries|近期记录')}</b>${s.journal.slice(-3).reverse().map(j=>' <p>'+t(j)+'</p>').join('')}${hint('back')} ${t('Close|关闭')}</div>`
    case 'chapter':return modal(c.title,`<p>${t(c.coda)}</p>${button('ok',book[s.chapter+1].title)}`,'Route complete|本章结束')
    case 'ending':return modal(c.title,`<p>${t(c.coda)}</p>${button('menu','New journey|新的旅程')}`,'End of the road|旅程终点')
    default:return showBattle()
  }
}
function refresh(){
  document.documentElement.lang=lang?'zh-Hans':'en'
  document.title=tr('Coming Back Empty?|空车回程？')
  el('brand').textContent=document.title
  el('tools').innerHTML=button('map','Map|地图')+button('menu','Menu|菜单')+
    button('sound',muted?'Sound off|静音':'Sound on|有声')+button('language','简体中文|English')
  const ch=game.chapter()
  const total=game.step().collect?.length
  const progress=total?' · '+(total-game.remaining().length)+'/'+total:''
  el('chapter').innerHTML=`<div class="line"><span class="num">${String(s.chapter+1).padStart(2,'0')} / ${String(book.length).padStart(2,'0')}</span><span>${t(ch.title)}</span></div><div class="goal">${t(s.finished||s.boundary?ch.region:game.step().goal)}${progress}</div>`
  const stat=(id,value,max,label)=>`<div class="vital"><b>${name(id)}</b><div class="bar"><i style="width:${Math.round(value/max*100)}%"></i></div><span class="num">${value}/${max} ${label}</span></div>`
  el('crew').innerHTML=s.hp.map((v,i)=>stat(roles[i],v,maxHp(s,i),'HP')).join('')+
    (s.car?stat(s.car,s.sp,maxSp(s),s.riding?'SP · '+name(roles[s.driver||0]):tr('Parked|停车')):'')+
    `<div class="money num">${s.credits} G · ${t('Supply|补给')} ×${s.packs}</div>`
  el('controls').innerHTML=`<span>${hint('move')} ${t('Move|移动')}</span>`+button('ok','Confirm|确认')+button('back','Back|返回')+
    button('ride',s.riding?'Exit|下车':'Board|上车')
  el('layer').innerHTML=windowContent()
  el('storage').textContent=(device==='pad'?'Xbox · ':'')+tr(disk?'Autosave|自动存档':'Session only|仅本次有效')
  el('notice').textContent=ui.note&&performance.now()<noteUntil?tr(ui.note):''
}
function chime(key){
  if(muted||!audio||directions[key])return
  const osc=audio.createOscillator(),gain=audio.createGain()
  osc.type='triangle'
  osc.frequency.value=key==='back'?260:ui.mode==='victory'?784:key==='ride'?185:523
  gain.gain.setValueAtTime(.075,audio.currentTime)
  gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.11)
  osc.connect(gain).connect(audio.destination);osc.start();osc.stop(audio.currentTime+.12)
}
function dispatch(action,source){
  device=source
  const prev=ui.delta
  if(action==='language'){
    lang=1-lang
    try{localStorage.setItem(saveKey+'.lang',String(lang))}catch{disk=false}
  }else if(action==='sound'){
    if(!audio && window.AudioContext)audio=new AudioContext()
    audio?.resume();muted=!muted
  }else game.act(action)
  if(prev!==ui.delta)noteUntil=performance.now()+2800
  chime(action)
  refresh()
}
const controls=controller(dispatch)
const images={}
try{
  await Promise.all(Object.entries(textures).map(async ([id,src])=>{
    const img=new Image()
    img.src=src
    await img.decode()
    images[id]=img
  }))
  const draw=painter(el('scene'),game,atlas,images,tr)
  let gamepad=true,lastFrame=-100,paused=false
  function poll(now){
    let pad
    if(gamepad){
      try{pad=Array.from(navigator.getGamepads?.()||[]).find(p=>p?.connected&&p.mapping==='standard')}
      catch{gamepad=false}
    }
    controls.poll(now,pad,ui.mode==='field'?(s.riding?82:114):176)
  }
  function frame(now){
    if(!paused){
      poll(now)
      if(now-lastFrame>24){draw.field(now);lastFrame=now}
      if(now>noteUntil&&el('notice').textContent)el('notice').textContent=''
    }
    requestAnimationFrame(frame)
  }
  addEventListener('keydown',e=>{
    if(!keys[e.code]||e.metaKey||e.ctrlKey||e.altKey)return
    if(e.code==='Enter'&&e.target.tagName==='BUTTON')return
    e.preventDefault()
    if(!e.repeat){controls.down(e.code);poll(performance.now())}
  })
  addEventListener('keyup',e=>{controls.up(e.code);poll(performance.now())})
  addEventListener('blur',()=>{paused=true;controls.clear()})
  addEventListener('focus',()=>{paused=false})
  addEventListener('pagehide',()=>{if(ui.mode==='field')storeRun(s)})
  el('game').addEventListener('click',e=>{
    const target=e.target.closest('[data-key],[data-index]')
    if(!target)return
    if(target.hasAttribute('data-index'))ui.cursor=Number(target.dataset.index)
    dispatch(target.dataset.key||'ok','keys')
  })
  refresh()
  requestAnimationFrame(frame)
}catch(error){
  el('storage').textContent=tr('The art could not load. Reopen the complete file.|图集加载失败，请重新打开完整文件。')
  console.error(error)
}
