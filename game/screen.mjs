// Positions use the field's 640 by 360 coordinate space. Text is drawn at display resolution.
export function interfacePainter(canvas,front,images,atlas,book,painter){
  const c=canvas.getContext('2d')
  const {state,tr}=front
  const ivory='#fff2d8',gold='#ffd289',teal='#9ce5cd',muted='#bfc8c0',ink='#101b20'
  const serif='"Iowan Old Style","Songti SC","STSong",Georgia,serif'
  const face='"Avenir Next","PingFang SC","Hiragino Sans GB","Microsoft YaHei","Apple Symbols",system-ui,sans-serif'
  const mono='Menlo,monospace'
  const ctxScale=canvas.width/640
  let game,view,ui,s,time,pad,buttons=[],words=[]
  function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function gradient(x,y,w,h,colors,vertical=false){
    const g=c.createLinearGradient(x,y,x+(vertical?0:w),y+(vertical?h:0))
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
    rect(x,y,w,h,g)
  }
  function font(size,bold,type=face){c.font=(bold?'bold ':'')+size+'px '+type}
  function text(str,x,y,size,color=ivory,align='left',bold=false,type=face,max=620){
    if(!str)return
    words.push(str)
    if(type===face&&/[^\x00-\x7f]/.test(str))type='"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Apple Symbols",sans-serif'
    font(size,bold,type)
    c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(str,x,y,max)
  }
  function lines(str,x,y,w,size,leading,color=ivory,align='left'){
    font(size,false)
    let line=''
    for(const part of str.match(/[A-Za-z0-9’'.,?!–-]+|./gu)){
      if(line&&c.measureText(line+part).width>w){
        text(line,x,y,size,color,align);line='';y+=leading
      }
      line+=(line?part:part.trimStart())
    }
    text(line,x,y,size,color,align)
    return y
  }
  function frame(x,y,w,h){
    rect(x+2,y+4,w,h,'#060e1666')
    gradient(x,y,w,h,['#19292ffb','#0b161dfc'],true)
    c.strokeStyle='#b69a68';c.lineWidth=.7;c.strokeRect(x+.4,y+.4,w-.8,h-.8)
    c.strokeStyle='#665942';c.lineWidth=.5;c.strokeRect(x+3,y+3,w-6,h-6)
    for(const a of [x+4,x+w-4])for(const b of [y+4,y+h-4]){
      c.save();c.translate(a,b);c.rotate(Math.PI/4);rect(-1.4,-1.4,2.8,2.8,gold);c.restore()
    }
  }
  const control=key=>({ok:pad?'A':'Z',back:pad?'B':'X',menu:pad?'Menu':'Esc',map:pad?'Y':'M',ride:pad?'X':'C',
    commands:pad?'LB':'Q',routes:pad?'RB':'R',language:pad?'View':'L',sound:'V',move:pad?'LS':'WASD'})[key]
  function hit(x,y,w,h,label,key,index){buttons.push({x,y,w,h,label,key,index})}
  function keycap(key,title,x,y,color=ivory){
    const cap=control(key),w=cap.length>1?9+cap.length*5.5:14
    rect(x,y-7,w,14,'#ffefd81c')
    c.strokeStyle='#fff0d96e';c.lineWidth=.6;c.strokeRect(x+.3,y-6.7,w-.6,13.4)
    text(cap,x+w/2,y+.3,8.6,color,'center',true,face)
    text(title,x+w+5,y,9.2,color)
    const total=w+9+c.measureText(title).width
    if(key!=='move')hit(x-2,y-11,total+3,22,title,key)
    return x+total+9
  }
  function select(x,y,w,h,i,cursor,title,right='',size=12){
    const chosen=i===cursor
    if(chosen){
      gradient(x,y,w,h,['#e8ad61','#ffdda0','#eab26c'])
      rect(x+2,y+2,1,h-4,'#563b25')
    }
    const color=chosen?'#241f1a':ivory
    if(chosen)text('◆',x+11,y+h/2,7,color,'center')
    font(size-1,false)
    const reserve=right?c.measureText(right).width+14:0
    text(title,x+22,y+h/2+.6,size,color,'left',chosen,face,w-34-reserve)
    if(right)text(right,x+w-10,y+h/2+.5,size-1,chosen?ink:gold,'right')
    hit(x,y,w,h,title+(right?' '+right:''),'ok',i)
  }
  function title(){
    gradient(0,0,408,360,['#06111c8c','#0b162151','#09101600'])
    gradient(0,291,640,69,['#06131b00','#06131ba1'],true)
    const zh=state.prefs.lang
    const x=52
    rect(x,46,18,1,gold)
    text(zh?'荒  野  行  记':'T H E    R A D O    S T O R I E S',x+25,46,8.5,gold,'left',true,face)
    c.save();c.shadowColor='#041019cc';c.shadowBlur=9;c.shadowOffsetY=3
    if(zh){
      text('空车回程？',x-3,94,52,ivory,'left',true,serif,262)
      text('C O M I N G   B A C K   E M P T Y ?',x+2,135,9.5,'#eed1a5','left',false,face)
    }else{
      text('Coming Back',x-2,83,39,ivory,'left',true,serif,240)
      text('Empty?',x-3,128,52,gold,'left',true,serif)
    }
    c.restore()
    const rows=front.titleRows()
    const y=rows.length===5?164:177
    rows.forEach(([,line],i)=>{
      const top=y+i*27,active=i===state.cursor
      if(active){
        gradient(x-6,top,171,24,['#ffe5aa38','#ffe5aa21','#ffe5aa00'])
        rect(x-6,top+1,1.5,22,gold)
        text('◆',x+5+Math.sin(time/300)*1.1,top+12,8,gold,'center')
      }
      text(tr(line),x+21,top+12.5,active?14.7:13.5,active?gold:ivory,'left',active)
      hit(x-6,top,168,25,tr(line),'ok',i)
    })
    const end=keycap('move',tr('Choose|选择'),x,333,muted)
    keycap('ok',tr('Confirm|确认'),end,333,ivory)
    keycap('language',tr('简体中文|English'),503,333)
    keycap('sound',state.prefs.muted?tr('Muted|静音'):tr('Audio|声音'),571,333)
  }
  function movie(interactive){
    const i=Math.min(3,Math.floor(state.elapsed/shotLength)),frameTime=state.elapsed%shotLength
    const img=images.prologue,w=img.width/2,h=Math.floor(img.height/2)
    c.imageSmoothingEnabled=true
    c.drawImage(img,(i%2)*w+1,Math.floor(i/2)*h+1,w-2,h-2,0,0,640,360)
    // Each shot holds its original framing. Sunlit dust moves independently of the drawings.
    for(let j=0;j<33;j++){
      const x=50+(j*139)%530+Math.sin(j+time/2090)*5
      const y=(j*61+time*.006)%345
      rect(x,y,1.2,1.2,'#fff2b596')
    }
    if(i===1){
      for(let j=0;j<5;j++){
        const t=(frameTime/2500+j/5)%1
        const x=308+Math.sin(5*t+j)*5,y=254-61*t
        const mist=c.createRadialGradient(x,y,0,x,y,8+9*t)
        mist.addColorStop(0,'#ffecc7');mist.addColorStop(1,'#ffecc700')
        c.globalAlpha=Math.sin(t*Math.PI)*.21
        rect(x-18,y-18,36,36,mist)
      }
      c.globalAlpha=1
    }
    gradient(0,226,640,134,['#080f1900','#070e18b8','#050d13fa'],true)
    rect(0,0,640,11,'#070f16');rect(0,349,640,11,'#070f16')
    text(tr(prologue[i][0]),320,278,11,gold,'center',true)
    lines(tr(prologue[i][1]),320,304,531,14,19,ivory,'center')
    if(interactive)keycap('back',tr('Skip|跳过'),578,29)
    hit(0,44,640,302,tr('Next shot|下一镜'),'ok')
    c.globalAlpha=Math.max(0,1-Math.min(frameTime,shotLength-frameTime)/430)
    rect(0,0,640,360,'#09131a');c.globalAlpha=1
  }
  function list(title,items,cursor,caption='',width=337,height=26){
    const h=items.length*height+65+(caption?18:0)
    const left=(640-width)/2,top=(360-h)/2
    rect(0,0,640,360,'#0610198b');frame(left,top,width,h)
    text(title,left+20,top+23,16,gold,'left',true,serif,width-44)
    if(caption)text(caption,left+20,top+44,10.3,muted,'left',false,face,width-40)
    const base=top+(caption?57:39)
    items.forEach((pair,i)=>select(left+12,base+i*height,width-24,height-1,i,cursor,...pair))
    keycap('back',tr('Back|返回'),left+width-67,top+h-14,muted)
  }
  function options(){
    const {mode,cursor,prefs}=state
    if(mode==='settings'){
      const meter=n=>'‹   '+('━'.repeat(n)+'·'.repeat(10))+'   '+n+'   ›'
      return list(tr('Settings|设置'),[
        [tr('Language|语言'),prefs.lang?'‹  简体中文  ›':'‹  English  ›'],
        [tr('Music|音乐'),meter(prefs.music)],[tr('Effects|音效'),meter(prefs.effects)],
        [tr('Mute|静音'),prefs.muted?tr('On|开'):tr('Off|关')],[tr('Done|完成')]
      ],cursor,tr('Use left and right to adjust. Changes are saved immediately.|左右调整，修改即时保存。'))
    }
    if(mode==='confirm')return list(tr('Confirm|确认'),[[tr('Cancel|取消')],[tr('Confirm|确定')]],cursor,tr(state.message),380)
    const saving=mode==='save'
    const items=front.slots.map((slot,i)=>{
      const tag=i?'0'+i:tr('Auto|自动')
      if(!slot)return [tag+'      '+tr('Empty|空记录')]
      const location=slot.zone==='world'?book[slot.chapter]:book[slot.chapter].zones[slot.zone]
      const stamp=slot.savedAt?new Date(slot.savedAt).toLocaleString(prefs.lang?'zh-CN':'en-GB',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}):''
      return [tag+'     '+tr(location.region)+'    ·    '+slot.credits+' G',stamp]
    })
    return list(tr(saving?'Save record|保存记录':'Load record|载入记录'),items.slice(saving?1:0),cursor,
      tr(state.message||(saving?'Choose a manual slot.|选择一个手动记录位置。':'Records on this device|本机记录')),422,38)
  }
  function fieldHud(){
    gradient(0,0,640,50,['#06111baa','#06111b00'],true)
    gradient(0,310,640,50,['#06111b00','#06111be8'],true)
    const name=tr(game.area().region)
    font(12,true)
    const width=c.measureText(name).width+33
    gradient(0,10,width+20,24,['#111c24e8','#101e26cb','#0d161b00'])
    rect(12,16,1.5,12,gold)
    text(name,20,22.5,12,ivory,'left',true)
    gradient(397,10,243,24,['#101e2600','#101e26bd','#101e26b0'])
    const left=keycap('commands',tr('Commands|指令'),417,21)
    const right=keycap('map',tr('Map|地图'),left,21)
    keycap('menu',tr('System|系统'),right,21)
    const p=game.siteHere()
    if(p){
      const title=tr(p.name)
      font(11,true)
      const w=Math.max(76,c.measureText(title).width+40)
      const y=(game.area().width?s.y>=8:s.y>=28)?212:305
      frame(320-w/2,y-13,w,26)
      text(control('ok'),320-w/2+15,y+.5,10,gold,'center',true,mono)
      text(title,320-w/2+29,y+.5,11,ivory,'left',true)
      hit(320-w/2,y-13,w,26,title,'ok')
    }
    const x=keycap('move',tr('Move|移动'),14,341)
    const end=keycap('ok',tr(p?game.canTalk(p)?'Talk|交谈':'Inspect|调查':'Commands|指令'),x,341)
    const car=s.car?keycap('ride',tr(s.riding?'Exit|下车':'Board|上车'),end,341):end
    keycap('routes',tr('Roads|行车地图'),car,341)
    const stat='HP '+s.hp.join(' · ')+(s.car?(s.riding?'   SP '+s.sp:'   '+tr('Parked|停车')):'')
    text(stat,523,341,10.8,teal,'right',true,face,200)
    text(s.credits+' G',626,341,12,gold,'right',true,mono,90)
  }
  function dialog(){
    const [actor,line,alias]=ui.pages[0]
    frame(23,251,594,95)
    text(tr(alias||names[actor]||'Road notes|旅途手记'),43,270,12,gold,'left',true)
    lines(tr(line),43,292,523,13.1,17)
    text(control('ok')+'  ›',594,328,10,gold,'right',true)
    hit(0,0,640,360,tr('Continue|继续'),'ok')
  }
  function journal(){
    text(tr(game.area().region),465,33,12,gold,'left',true,serif,162)
    text('●  '+tr('You|当前位置'),465,55,9.7,teal)
    if(s.park?.zone===s.zone)text('●  '+tr('Parked|停车点'),530,55,9.7,'#d1b3ff')
    text(tr('Journal|旅途手记'),465,88,12,gold,'left',true)
    let y=110
    for(const line of s.journal.slice(-3).reverse()){
      if(y>268)break
      y=lines(tr(line),465,y,158,10,13)+23
    }
    keycap('back',tr('Close|关闭'),465,331)
  }
  function gauge(x,y,w,value,max,color){
    rect(x,y,w,4,'#050e14');rect(x,y,w*Math.min(1,value/max),4,color)
    rect(x,y,w*Math.min(1,value/max),1,'#ffefc970')
  }
  function crew(){
    const h=62+s.hp.length*49+(s.car?53:0)
    frame(35,51,235,h)
    text(tr('Party|队伍'),53,71,13,gold,'left',true)
    text(s.credits+' G',252,71,12,gold,'right',true,mono)
    s.hp.forEach((hp,i)=>{
      const y=96+i*49
      view.sprite(c,roles[i]+'-south',67,y+30,39)
      text(tr(names[roles[i]]),90,y,12,ivory,'left',true)
      text('Lv '+(s.rank+1),248,y,10,muted,'right',true,mono)
      text('HP   '+hp+' / '+maxHp(s,i),90,y+15,10,teal,'left',true,mono)
      text('ATK '+game.attack(i),248,y+15,10,ivory,'right',false,mono)
      gauge(90,y+25,158,hp,maxHp(s,i),teal)
    })
    if(s.car){
      const y=96+49*s.hp.length
      view.sprite(c,s.car,65,y+24,26)
      text(tr(names[s.car]),90,y,12,ivory,'left',true)
      text(tr(s.riding?'Aboard|乘车中':'Parked|停放中'),248,y,10,muted,'right')
      text('SP   '+s.sp+' / '+maxSp(s),90,y+15,10,gold,'left',true,mono)
      gauge(90,y+25,158,s.sp,maxSp(s),gold)
    }
  }
  function commands(){
    rect(0,0,640,360,'#06101973')
    crew()
    frame(282,51,322,174)
    text(tr('Field commands|行动指令'),301,72,14,gold,'left',true)
    text(tr(game.area().region),586,72,10,muted,'right',false,face,150)
    const selected=ui.mode==='commands'?ui.cursor:ui.commandCursor
    game.commandItems().forEach((line,i)=>select(296+147*Math.floor(i/4),89+i%4*27,144,25,i,selected,tr(line)))
    keycap('ok',tr('Choose|选择'),304,209)
    keycap('back',tr('Close|关闭'),529,209)
    if(ui.mode==='commands')return
    buttons=[]
    const title=tr(game.commandItems()[ui.commandCursor])
    let rows=[],caption=''
    if(ui.mode==='gear'){
      rows=game.gear.map(([id,line])=>[tr(line),tr(!s.flags[id]?'Missing|未持有':game.equipped(id)?'On|已装备':'Bag|背包')])
      caption=tr(game.gear[ui.cursor][2])+'   ·   '+tr('Equip or remove|穿戴或卸下')
    }
    if(ui.mode==='items'){
      caption=tr('One pack restores everyone and the hull.|一份补给可恢复全队体力和战车装甲。')
      rows=[[tr('Use supply|使用补给'),'× '+s.packs],[tr('Journal & keepsakes|手记与纪念品')]]
    }
    if(ui.mode==='vehicle'){
      caption=s.car?tr(names[s.car])+'   ·   '+tr('Driver|驾驶员')+'  '+tr(names[roles[s.driver||0]]):tr('No vehicle yet.|还没有战车。')
      rows=[[tr(game.commandItems()[2])],[tr('Call a tow|呼叫拖车')]]
    }
    if(ui.mode==='status'){
      caption=tr('Hunter on foot|猎人步行时')+'   ·   '+tr('Gear bonuses|装备加成')
    }
    const y=139
    frame(304,y,312,139)
    text(title,322,y+21,13,gold,'left',true)
    text(caption,322,y+41,10.5,muted,'left',false,face,273)
    if(ui.mode==='status'){
      game.gear.forEach(([id,line,bonus],i)=>{
        text(tr(line),322,y+68+i*24,11,ivory)
        text(game.equipped(id)?tr(bonus):tr('Unequipped|未装备'),596,y+68+i*24,10,game.equipped(id)?teal:muted,'right')
      })
    }
    rows.forEach((r,i)=>select(317,y+54+i*28,286,26,i,ui.cursor,...r))
    keycap('back',tr('Back|返回'),545,y+121)
  }
  function battle(){
    const r=ui.round
    const fx=ui.fx
    if(fx&&['enter','exit'].includes(fx.kind))return view.transition()
    frame(16,13,219,51)
    text(tr(names[r.id]),31,31,13,ivory,'left',true,face,115)
    text(r.hp+' / '+r.max,219,31,10.4,ivory,'right',true,mono)
    gauge(31,46,188,r.hp,r.max,'#e37b54')
    frame(479,13,145,51)
    const round=r.hold?tr('Hold out|坚持')+'  '+r.turn+' / '+r.hold:tr('Turn|回合')+'  '+r.turn
    text(round,606,30,12,gold,'right',true)
    text(tr(r.turn%3===0?'Heavy turn|强攻回合':r.wild?'Wild encounter|野外遭遇':r.marked?'Marked|已标记':'Encounter|遭遇'),606,47,10,r.turn%3===0?'#ff926f':muted,'right')
    if(ui.mode!=='battle'){
      frame(110,259,420,80)
      const line=ui.mode==='defeat'?'Regroup|重整队伍':r.hold?'A red light fills the cave.|红光照亮了洞窟。':r.wild?'Victory|胜利':'Victory   ·   +1 rank   ·   20 G|胜利   ·   等级 +1   ·   20 G'
      text(tr(line)+(ui.mode==='victory'&&r.wild?'   ·   +'+(r.power+2)+' G':''),320,284,15,gold,'center',true)
      keycap('ok',tr('Continue|继续'),285,316)
      return
    }
    const active=fx?.actor??game.active()[r.orders.length]
    const actions=[game.driving(active)?'Pulse|脉冲':'Attack|攻击','Guard|防御',
      ['Mark|标记',s.riding?'Repair|修复':'Tend|照料','Rally|鼓舞'][active],'Supply|补给','Examine|观察','Flee|逃跑']
    const tips=[game.driving(active)?'Hull pulse|战车脉冲':'Arc strike|弧光斩','Reduce party damage|全队减伤',
      ['Mark for +35% damage|标记后伤害提升 35%',s.riding?'Restore 15 SP|恢复 15 SP':'Restore 7 HP|恢复 7 HP','Boost party damage|提高全队攻击'][active],
      'Party HP +24|全员体力 +24','Study this opponent|观察敌人','Leave without a reward|脱离战斗，无奖励']
    frame(16,251,206,97)
    s.hp.forEach((hp,i)=>{
      const y=269+i*18
      text(tr(names[roles[i]]),31,y,11,active===i?gold:ivory,'left',true)
      text('HP '+hp+'/'+maxHp(s,i),126,y,10,hp?teal:'#ff996c','right',false,mono)
      gauge(135,y-2,70,hp,maxHp(s,i),teal)
    })
    if(s.riding){
      text(tr(names[s.car]),31,327,10.5,gold)
      text('SP '+s.sp+'/'+maxSp(s),126,327,10,gold,'right',false,mono)
      gauge(135,325,70,s.sp,maxSp(s),gold)
    }
    if(fx){
      const lines={slash:'Arc strike|弧光斩',guard:'Guard|防御',supply:'Supply|补给',pulse:'Hull pulse|战车脉冲',mark:'Mark|标记',rally:'Rally|鼓舞',mend:s.riding?'Repair|修复':'Tend|照料',counter:'Counterattack|反击'}
      frame(230,251,394,97)
      text(tr(names[fx.kind==='counter'?r.id:roles[active]]),255,278,12,gold,'left',true)
      text(tr(lines[fx.kind]),255,310,17,ivory,'left',true)
      if(fx.hurt||fx.damage)text('−'+(fx.hurt||fx.damage),598,310,20,'#ffd189','right',true,mono)
      return
    }
    frame(230,251,231,97)
    actions.forEach((line,i)=>select(241+105*Math.floor(i/3),261+i%3*26,104,25,i,ui.cursor,
      tr(line)+(i===3?' ×'+s.packs:''),'',11.4))
    frame(469,251,155,97)
    text(tr(tips[ui.cursor]),481,270,10.8,gold,'left',true,face,130)
    if(r.log.length){
      const [hit,victim,hurt,armor]=r.log
      text(tr('Dealt|造成')+' '+hit+'  ·  '+tr(names[roles[victim]]),481,291,9.8,ivory,'left',false,face,128)
      text('−'+hurt+' HP    −'+armor+' SP',481,305,9.8,muted)
    }
    if(r.orders.length)keycap('back',tr('Undo order|撤销指令'),481,330)
    else keycap('ok',tr('Confirm|确认'),481,330)
    if(ui.inspect){
      buttons=[]
      frame(185,92,270,122)
      text(tr(names[r.id]),204,114,14,gold,'left',true)
      text(tr('Power|威力')+' '+r.power+'     '+tr('Heavy|强攻')+' '+2*r.power,204,138,11.5)
      text(tr(r.hold?'Survive until help arrives.|坚持到援助抵达。':'Heavy hit every third turn.|每三回合一次强攻。'),204,158,11.5)
      keycap('back',tr('Close|关闭'),204,190)
    }
  }
  function play(){
    view.field(time)
    const region=game.area().region
    switch(ui.mode){
      case 'field':return fieldHud()
      case 'map':return journal()
      case 'talk':return dialog()
      case 'routes':return list(tr('Road map|行车地图'),book.map((ch,i)=>[tr(ch.region),s.chapter===i?tr('Here|当前地区'):'',10.6]),
        ui.cursor,tr('Ride with the freight caravan. Your vehicle travels with you.|搭乘货运车队，车辆随行。'),359,21)
      case 'menu':{
        const stats=s.hp.map((v,i)=>tr(names[roles[i]])+' '+v+'/'+maxHp(s,i)).join('   ')
        return list(tr(region),game.menuItems().map(([,v])=>[tr(v)]),ui.cursor,
          stats+(s.car?'   '+tr(names[s.car])+' '+s.sp+'/'+maxSp(s):'')+'   ·   '+s.credits+' G  ·  '+tr('Supply|补给')+' ×'+s.packs,370,26)
      }
      case 'commands':case 'items':case 'gear':case 'status':case 'vehicle':return commands()
      case 'purchase':{
        const row=ui.shop.rows[ui.shop.index]
        const cost=(row.cost<0?'+':'−')+Math.abs(row.cost)+' G'
        return list(tr(ui.shop.p.name),[[tr(row.cost<0?'Sell|确认卖出':'Confirm|确认交易'),cost],[tr('Cancel|取消')]],ui.cursor,
          tr(row.label)+'     '+s.credits+' G   →   '+(s.credits-row.cost)+' G',391,31)
      }
      case 'choice':return list(tr(ui.event.question||'Your answer|你的回答'),ui.event.options.map(o=>[tr(o.label)]),ui.cursor,'',407,32)
      case 'shop':{
        const {p,rows}=ui.shop
        return list(tr(p.name),[...rows.map(o=>[tr(o.label),o.cost?(o.cost<0?'+':'−')+Math.abs(o.cost)+' G':'']),[tr('Leave|离开')]],
          ui.cursor,s.credits+' G   ·   '+tr('Supply|补给')+' ×'+s.packs+(p.service==='stash'?'   ·   '+tr('Stored|寄存')+' ×'+s.stored:''),355,33)
      }
      case 'ending':
      case 'chapter':{
        const ending=ui.mode==='ending'
        const closing=s.homecoming?game.chapter().homecoming:game.chapter()
        rect(0,0,640,360,'#071421a8');frame(87,98,466,164)
        text(tr(closing.title),114,129,18,gold,'left',true,serif)
        lines(tr(closing.coda),114,161,412,13,18)
        keycap('ok',tr(ending?'Title screen|返回标题':'Road map|行车地图'),114,235)
        keycap('back',tr(ending?'Keep playing|继续玩':'Stay|留下'),455,235)
        return
      }
      default:return battle()
    }
  }
  function draw(now,device,notice){
    time=now;pad=device==='pad';buttons=[];words=[]
    c.save();c.scale(ctxScale,ctxScale);c.textBaseline='middle'
    if(game!==front.game()){
      game=front.game()
      if(game){s=game.s;ui=game.ui;view=painter(canvas,game,atlas,images,tr)}
    }
    if(state.mode==='opening')movie(device)
    else if(state.mode==='play')play()
    else{
      c.imageSmoothingEnabled=true;c.drawImage(images.horizon,0,0,640,360)
      if(state.mode==='title')title()
      else options()
    }
    if(!state.disk)text(tr('Session only|仅本次有效'),320,12,10,gold,'center',true)
    if(notice){
      font(11,true)
      const label=tr(notice),w=Math.min(620,c.measureText(label).width+28)
      frame(320-w/2,36,w,26)
      text(label,320,49,11,gold,'center',true,face,w-20)
    }
    c.restore()
    return {buttons,description:words.join(' ')}
  }
  return {draw}
}
