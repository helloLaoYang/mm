export const prologue=[
  ['Rado   /   6 AM|拉多镇   /   清晨六点','I had a speech ready. I’d earn enough to fix the roof above Dad’s bed.|我想好了要怎么说。等我挣到赏金，就能补上父亲床头漏雨的屋顶。'],
  ['Hunter|猎人','“I’d sooner die out there than spend another year under somebody else’s truck.”|「我宁愿死在外面，也不想再钻到别人的车底下干一年。」'],
  ['Dad|父亲','“Then pack your things.”|「……那就收拾东西吧。」'],
  ['Sis|姐姐','“You forgot your goggles.”  She’d already cleaned both lenses.|「护目镜忘了。」姐姐把两片镜片都擦干净了。']
]
export const shotLength=6000
export function frontDesk(book,restore,journey,storage,language){
  const key='empty-truck.route.v1'
  const prefs={lang:language?.startsWith('zh')?1:0,music:6,effects:5,muted:false}
  const state={mode:'title',cursor:0,disk:true,elapsed:0,message:'',prefs}
  const memory=new Map()
  function get(id){
    if(memory.has(id))return memory.get(id)
    try{return storage.getItem(key+id)}catch{state.disk=false;return null}
  }
  function set(id,value){
    memory.set(id,value)
    try{storage.setItem(key+id,value)}catch{state.disk=false}
  }
  for(const k of ['music','effects','lang','muted']){
    const value=get('.'+k)
    if(value===null)continue
    const n=Number(value)
    if(k==='muted')prefs.muted=value==='true'
    else if(Number.isInteger(n)&&n>=0&&n<=(k==='lang'?1:10))prefs[k]=n
  }
  const suffix=i=>i?'.slot'+i:''
  const slots=[0,1,2,3].map(i=>restore(get(suffix(i)),book))
  const write=(n,s)=>{
    const raw=JSON.stringify({...s,savedAt:Date.now()})
    slots[n]=JSON.parse(raw)
    set(suffix(n),raw)
  }
  const auto=s=>write(0,s)
  let game,previous,accept,replay=false
  const tr=pair=>pair.split('|')[prefs.lang]
  function show(mode,cursor=0){
    state.mode=mode;state.cursor=cursor;state.message=''
  }
  function open(mode){
    if(mode==='title')game=null
    show(mode)
  }
  function launch(saved){
    game=journey(book,saved&&structuredClone(saved),auto,open)
    auto(game.s);show('play')
  }
  function movie(again){
    replay=again;state.elapsed=0;show('opening')
  }
  function endMovie(){if(replay)show('title',titleRows().length-1);else launch(null)}
  function tick(delta){
    if(state.mode==='play')return game.tick(delta)
    if(state.mode!=='opening')return
    state.elapsed+=delta
    if(state.elapsed>=prologue.length*shotLength)endMovie()
  }
  function ask(message,then){
    previous=[state.mode,state.cursor];accept=then;show('confirm');state.message=message
  }
  const titleRows=()=>[
    ...(slots[0]?[['continue','Continue|继续游戏']]:[]),
    ['new','New game|新游戏'],['load','Load record|载入记录'],['settings','Settings|设置'],['replay','Opening film|开场影像']
  ]
  const settings=['lang','music','effects','muted','back']
  function change(k,dir=1){
    if(k==='lang')prefs.lang=1-prefs.lang
    else if(k==='muted')prefs.muted=!prefs.muted
    else prefs[k]=Math.min(10,Math.max(0,prefs[k]+dir))
    set('.'+k,String(prefs[k]))
  }
  const close=()=>{
    if(state.mode==='confirm')return show(...previous)
    if(game)show('play')
    else show('title',Math.max(0,titleRows().findIndex(([id])=>id===state.mode)))
  }
  function action(key){
    const {mode,cursor}=state
    if(key==='language')return change('lang')
    if(key==='sound')return change('muted')
    if(mode==='play')return game.act(key)
    if(mode==='opening'){
      if(key==='back'||key==='menu')endMovie()
      else if(key==='ok')tick(shotLength-state.elapsed%shotLength)
      return
    }
    if(key==='back'||key==='menu'){
      if(mode!=='title')close()
      return
    }
    const count={settings:5,load:4,save:3,confirm:2,title:titleRows().length}[mode]
    if(mode==='settings'&&cursor<4&&(key==='left'||key==='right'))return change(settings[cursor],key==='left'?-1:1)
    if(key==='up'||key==='down'){
      state.cursor=(cursor+(key==='up'?count-1:1))%count;state.message=mode==='confirm'?state.message:''
      return
    }
    if(key!=='ok')return
    if(mode==='confirm')return cursor?accept():close()
    if(mode==='settings')return cursor===4?close():change(settings[cursor],prefs[settings[cursor]]===10?-10:1)
    if(mode==='title'){
      const id=titleRows()[cursor][0]
      if(id==='continue')return launch(slots[0])
      if(id==='new')return slots[0]?ask('A new game replaces the autosave. Manual records stay safe.|新游戏会覆盖自动记录。手动记录会保留。',()=>movie(false)):movie(false)
      if(id==='replay')return movie(true)
      return show(id)
    }
    if(mode==='save'){
      const store=()=>{
        write(cursor+1,game.s)
        if(game.ui.mode==='menu')game.act('back')
        show('play')
        state.message=state.disk?'Record saved.|记录已保存。':'Saved for this session only.|仅在本次打开期间保留。'
      }
      return slots[cursor+1]?ask('Replace this record?|覆盖这份记录？',store):store()
    }
    if(mode==='load'){
      if(!slots[cursor]){state.message='Empty slot|空记录';return}
      const load=()=>launch(slots[cursor])
      return cursor&&slots[0]?ask('Load this record and replace the autosave?|载入这份记录并覆盖自动记录？',load):load()
    }
  }
  function track(){
    if(state.mode==='opening')return 'opening'
    if(!game)return 'title'
    const {s,ui}=game
    if(ui.mode==='victory'||ui.mode==='chapter'||ui.mode==='ending')return 'clear'
    if(ui.round)return 'battle'
    if(s.zone==='cave'||s.zone==='hollow')return 'cave'
    if(s.zone==='pub'||s.zone==='store')return 'bar'
    return s.zone==='world'?'road':'town'
  }
  return {state,slots,game:()=>game,tr,titleRows,action,tick,track,save:()=>{if(game?.ui.mode==='field')auto(game.s)}}
}
