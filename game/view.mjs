const el=id=>document.getElementById(id)
const front=frontDesk(book,restore,journey,{
  getItem:key=>localStorage.getItem(key),setItem:(key,value)=>localStorage.setItem(key,value)
},navigator.language)
const music=soundtrack()
const images={}
let device='keys',noteUntil=0,paused=false,clock=0,gamepad=true,previousButtons='',previousWords=''
const caption=el('caption')
try{
  await Promise.all(Object.entries(textures).map(async ([id,src])=>{
    const img=new Image()
    img.src=src;await img.decode();images[id]=img
  }))
  const screen=interfacePainter(el('scene'),front,images,atlas,book,painter)
  const controls=controller(dispatch)
  let last=-1,lastDraw=-100,changed=true
  function audio(key){
    const ui=front.game()?.ui
    music.update(front.track(),front.state.prefs,ui?.cue||key)
    if(ui)delete ui.cue
  }
  function dispatch(key,source){
    device=source
    music.unlock()
    const before=front.game()?.ui.delta,zone=front.game()?.s.zone,mode=front.game()?.ui.mode
    front.state.message=front.state.mode==='play'?'':front.state.message
    front.action(key)
    if(before!==front.game()?.ui.delta||front.state.message)noteUntil=clock+2800
    audio(key)
    changed=true
    return zone!==front.game()?.s.zone||mode!==front.game()?.ui.mode
  }
  function accessible({buttons,description}){
    const id=JSON.stringify(buttons)
    if(id!==previousButtons){
      previousButtons=id
      el('buttons').replaceChildren(...buttons.map(({x,y,w,h,label,key,index})=>{
        const node=document.createElement('button')
        node.setAttribute('aria-label',label)
        node.style.cssText='left:'+x/6.4+'%;top:'+y/3.6+'%;width:'+w/6.4+'%;height:'+h/3.6+'%'
        node.onclick=()=>{
          if(front.game()?.ui.fx)return
          if(index!==undefined){
            const cursor=front.state.mode==='play'?front.game().ui:front.state
            cursor.cursor=index
          }
          node.blur()
          dispatch(key,'keys')
        }
        return node
      }))
    }
    if(previousWords!==description){
      previousWords=description;caption.textContent=description
      document.documentElement.lang=front.state.prefs.lang?'zh-Hans':'en'
      document.title=front.tr('Coming Back Empty?|空车回程？')
    }
  }
  function poll(now){
    let pad
    if(gamepad){
      try{pad=Array.from(navigator.getGamepads?.()||[]).find(p=>p?.connected&&p.mapping==='standard')}
      catch{gamepad=false}
    }
    const game=front.game()
    controls.poll(now,pad,front.state.mode==='play'&&game.ui.mode==='field'?(game.s.riding?82:114):176)
  }
  function frame(now){
    if(!paused){
      const delta=last<0?0:now-last
      clock+=delta;last=now
      const track=front.track(),revision=front.game()?.ui.delta
      front.tick(delta)
      if(front.track()!==track||front.game()?.ui.cue)audio()
      if(revision!==front.game()?.ui.delta)noteUntil=clock+2800
      poll(now)
      if(changed||now-lastDraw>=32){
        const note=clock<noteUntil&&front.state.mode==='play'?(front.state.message||front.game().ui.note):''
        accessible(screen.draw(clock,device,note))
        changed=false;lastDraw=now
      }
    }
    requestAnimationFrame(frame)
  }
  addEventListener('keydown',e=>{
    if(!keys[e.code]||e.metaKey||e.ctrlKey||e.altKey)return
    if(['Enter','Space'].includes(e.code)&&e.target.tagName==='BUTTON')return
    e.preventDefault()
    if(!e.repeat){controls.down(e.code);poll(performance.now())}
  })
  addEventListener('keyup',e=>{controls.up(e.code);poll(performance.now())})
  addEventListener('pointerdown',()=>{music.unlock();music.update(front.track(),front.state.prefs)})
  addEventListener('blur',()=>{paused=true;controls.clear();music.pause()})
  addEventListener('focus',()=>{paused=false;last=-1;music.unlock()})
  addEventListener('pagehide',front.save)
  caption.className='ready'
  requestAnimationFrame(frame)
}catch(error){
  caption.className=''
  caption.textContent=front.tr('The art could not load. Reopen the complete file.|图集加载失败，请重新打开完整文件。')
  console.error(error)
}
