// The same cells feed painting, the paper map and movement.
export function painter(canvas,game,atlas,images,translate) {
  const {s,ui}=game
  const ctx=canvas.getContext('2d')
  const W=640,H=360
  let T=26,Fw,Fh
  const floor=document.createElement('canvas')
  const bg=floor.getContext('2d')
  let previous,tiles=[],objects=[],lastX,lastY,fromX,fromY,since=0
  const colors={grass:'#a0ac65',sand:'#ddad6b',water:'#367c87',trees:'#697d46',rock:'#ac794d',field:'#aa7a46',ice:'#c3d9ce',stairs:'#9c9793',ash:'#847362',road:'#c79560',bridge:'#8f5d3c',stone:'#827b72'}
  const shade={grass:['#838d4e','#c0c478','#687646'],sand:['#cf9455','#f6d28d','#aa7c4c'],water:['#286473','#7bb7ac','#285d6a'],ice:['#9fbfc0','#eaf2db','#76a1a5'],ash:['#675948','#b3a18c','#463930'],stone:['#6f6c68','#a09988','#514e4f']}
  function sprite(c,id,x,y,h,flip=false){
    if(!id)return
    const item=atlas[id]
    if(!item)return
    const f=item.frame,scale=h/f.h
    c.save()
    c.translate(Math.round(x),Math.round(y))
    if(flip)c.scale(-1,1)
    c.imageSmoothingEnabled=false
    c.drawImage(images[item.sheet],f.x,f.y,f.w,f.h,-Math.round(item.anchor.x*scale),-Math.round(item.anchor.y*scale),Math.round(f.w*scale),h)
    c.restore()
  }
  function shadow(c,x,y,w,h){
    c.fillStyle='#34233066'
    c.beginPath();c.ellipse(x+3,y,w,h,-0.08,0,Math.PI*2);c.fill()
  }
  function box(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),w,h)}
  function build(){
    const ch=game.area()
    const room=ch.panel!==undefined
    T=room?32:26
    Fw=room?W:columns*T;Fh=room?H:rows*T
    const ratio=ch.sheet?2:1
    floor.width=Fw*ratio;floor.height=Fh*ratio
    bg.scale(ratio,ratio)
    if(ch.sheet){
      const img=images[ch.sheet]
      if(room&&ch.sheet!=='bay'){
        const w=img.width/(ch.sheet==='depths'?1:2),h=Math.floor(img.height/2)
        const x=ch.sheet==='depths'?0:ch.panel%2*w
        const y=ch.sheet==='depths'?ch.panel*h:Math.floor(ch.panel/2)*h
        bg.drawImage(img,x+1,y+1,w-2,h-2,0,0,W,H)
      }else bg.drawImage(img,0,0,Fw,Fh)
    }
    let seed=4711+s.chapter*317
    const roll=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
    const grass=ch.ground||'grass'
    tiles=[];objects=[]
    if(!ch.sheet)for(let y=0;y<rows;y++)for(let x=0;x<columns;x++){
      const cell=game.ground(x,y), k=['wall','yard'].includes(cell)?grass:cell
      const l=x*T,t=y*T
      const pal=shade[k]||shade.sand
      box(bg,l,t,T,T,colors[k])
      if(k==='bridge'||k==='stairs'||k==='field'){
        const field=k==='field'
        for(let j=1;j<T;j+=field?9:6){
          box(bg,l,t+j,T,2,k==='stairs'?'#696265':'#61432d')
          box(bg,l,t+j+2,T,1,k==='stairs'?'#d4cdc3':'#d59f60')
          if(field)for(let i=2;i<T;i+=7){
            box(bg,l+i,t+j-1,5,3,'#54632e');box(bg,l+i,t+j-3,3,3,'#9cab4c')
          }
        }
      }else{
        for(let j=0;j<14;j++){
          const a=roll(24), b=roll(24)
          box(bg,l+a,t+b,Math.min(26-a,2+roll(10)),1+roll(2),pal[j%2]+(k==='water'?'44':'66'))
        }
        if(k==='grass' || k==='sand' || k==='ash'){
          for(let n=0;n<3;n++){
            const i=l+2+roll(21),j=t+4+roll(20)
            box(bg,i-2,j,5,1,pal[0])
            box(bg,i-1,j-1,1,2,pal[2]);box(bg,i+1,j-2,1,2,pal[0]);box(bg,i,j-2,1,2,pal[1])
          }
          if(!roll(11)){box(bg,l+9,t+12,3,2,'#875d40');box(bg,l+8,t+10,3,2,'#ffe189')}
        }
        if(k==='stone'){
          box(bg,l,t,T,1,'#5b5760');box(bg,l,t,1,T,'#6d645c')
          box(bg,l+2,t+1,T-2,1,'#b0a994')
        }
      }
      if(k==='water'){
        for (const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
          const neighbor=game.ground(x+dx,y+dy)
          if(neighbor==='water'||neighbor==='bridge')continue
          const a=l+(dx===1?T-4:0),b=t+(dy===1?T-4:0)
          box(bg,a,b,dx?4:T,dy?4:T,'#67ac9c')
          box(bg,a+(dx===1?2:0),b+(dy===1?2:0),dx?2:T,dy?2:T,'#cbe1ad')
        }
        if(!roll(2))tiles.push([l+roll(15),t+roll(22)])
      }
      if(k==='rock'||k==='trees'){
        const art=k==='rock'?'mesa':grass==='ash'?'ash':'grove'
        objects.push({art,x:l+12+roll(5),y:t+22+roll(4),h:30+roll(9)})
      }
    }
    for(const p of Object.values(ch.sites)){
      if(!p.art||p.until&&s.flags[p.until])continue
      const x=(p.x+.5)*T,y=(p.y+.31)*T
      const h=({tower:94,train:62,gate:58,ferry:61,cave:73})[p.art]||69
      objects.push({art:p.art,x,y,h})
      if(!ch.sheet&&['garage','inn','farm','train','lab'].includes(p.art)){
        for(let j=0;j<36;j++){
          box(bg,x-43+roll(85),y-6+roll(21),2+roll(8),2,j%2?'#d3a063':'#b78550')
        }
      }
    }
    objects.sort((a,b)=>a.y-b.y)
    for (const o of objects) {
      shadow(bg,o.x,o.y,o.h*.55,Math.ceil(o.h/9))
      sprite(bg,o.art,o.x,o.y,o.h)
    }
    if(s.zone==='parking'){
      bg.fillStyle='#f4d99999';bg.textAlign='center';bg.font='bold 20px monospace'
      for(let i=0;i<8;i++)bg.fillText(String(i+1),i%2?482:157,119+Math.floor(i/2)*54)
    }
    if(ch.decorate) ch.decorate(bg,T,box,s.flags)
  }

  function label(x,y,text){
    ctx.font='bold 9px "PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif'
    const w=Math.ceil(ctx.measureText(text).width)+10
    x=Math.max(w/2+4,Math.min(453-w/2,x))
    box(ctx,x-w/2,y-9,w,13,'#101b22ed')
    ctx.fillStyle='#fff0cf';ctx.textAlign='center';ctx.fillText(text,x,y)
  }
  function person(c,id,x,y,height,flip=false,now=0,pose={}){
    const floating=['patrol-bee','octotank'].includes(id)
    const human=['party','locals','roadfolk','cast'].includes(atlas[id]?.sheet)
    shadow(c,x,y+(pose.jump||0),height*(human?.25:.38),Math.max(2,height*.067))
    if(id==='bionic-pochi'&&now)return houndModel(c,images,atlas[id],x,y,height,now,0,0)
    if(human&&now)return characterModel(c,images,atlas,id,x,y,height,now,pose)
    sprite(c,id,x,y-(floating?9+4*Math.sin(now*.011):0),height,flip)
  }
  function showMap(){
    const x=12,w=439,h=w*Fh/Fw,y=(H-h)/2-5,k=w*T/Fw
    box(ctx,0,0,W,H,'#0e171c')
    ctx.imageSmoothingEnabled=true
    ctx.drawImage(floor,x,y,w,h)
    const dot=(p,color,r)=>{
      const a=x+(p.x+.5)*k,b=y+(p.y+.75)*k
      ctx.beginPath();ctx.arc(a,b,r,0,Math.PI*2)
      ctx.fillStyle=color;ctx.fill();ctx.lineWidth=1.6;ctx.strokeStyle='#101b22';ctx.stroke()
    }
    for(const p of game.sites()){
      if(p.art||p.landmark||p.to||p.service||p===game.area().sites.transfer){
        label(x+(p.x+.5)*k,y+(p.y-(p.art||s.zone==='town'?1:0))*k,translate(p.name))
      }
    }
    if(s.park?.zone===s.zone)dot(s.park,'#d1b3ff',4)
    dot(s,'#70fbd7',3.5)
    const keepsakes=[['potatoes'],['ruby'],['mapPaper','hillMap'],['bell'],['comb','posted'],
      ['reel','cinema'],['sealed','letterFound'],['diary'],['panes','glassFound'],['meter','meterFound'],['paw','feetFound'],['bowls']]
    keepsakes.filter(([id,key=id])=>s.flags[key]).forEach(([id],i)=>{
      const x=31+i*38
      box(ctx,x-12,332,25,25,'#1d343c')
      const frame=atlas[id].frame
      const h=Math.min(21,23*frame.h/frame.w)
      sprite(ctx,id,x+(atlas[id].anchor.x-frame.w/2)*h/frame.h,345+h/2,h)
    })
  }

  function atmosphere(now,ox,oy){
    if(s.zone==='town'){
      for(let i=0;i<38;i++){
        const x=(i%2?40:1152)+Math.sin(i*313)*38-ox,y=344+i*6-oy
        const alpha=Math.sin(now*.003+i*11)
        if(alpha>.5)box(ctx,x,y,2+alpha*3,1,'#fffcdbaf')
      }
    }
    if(game.area().sheet){
      for(let i=0;i<32;i++){
        const rise=(i*97+now*.011)%385
        const x=( (i*193+14-ox*.35)%670+670)%670+Math.sin(now*.001+i)*4
        const y=365-rise-oy*.03
        box(ctx,x,y,i%3===0?1.5:1,1,i%2?'#ffffd89a':'#ffcd7382')
      }
    }
  }
  function field(now){
    const key=[s.chapter,s.zone,s.flags.crossed,s.flags.overflow,s.flags.drained,s.flags.installed].join('-')
    if(key!==previous){
      previous=key;build();lastX=s.x;lastY=s.y;since=0;fromX=s.x;fromY=s.y
    }
    ctx.imageSmoothingEnabled=!!game.area().sheet
    if(ui.mode==='map')return showMap()
    if(lastX!==s.x||lastY!==s.y){
      since=Math.abs(lastX-s.x)+Math.abs(lastY-s.y)===1?now:0
      fromX=lastX;fromY=lastY;lastX=s.x;lastY=s.y
    }
    const p=since?Math.min(1,(now-since)/(s.riding?76:104)):1
    const ax=(fromX*(1-p)+p*s.x+.5)*T,ay=(fromY*(1-p)+p*s.y+.8)*T
    const ox=Math.round(Math.max(0,Math.min(Fw-W,ax-W/2-(s.riding&&!s.chapter?T/2:0))))
    const oy=Math.round(Math.max(0,Math.min(Fh-H,ay-H*.56)))
    ctx.drawImage(floor,-ox,-oy,Fw,Fh)
    for(const [x,y] of tiles)box(ctx,x-ox,y-oy,3+Math.round(2*Math.sin(now/620+y)),1,'#b7e0cbab')
    const tx=x=>Math.round((x+.5)*T-ox),ty=y=>Math.round((y+.8)*T-oy)
    const cut=ui.fx?.kind
    if(ui.round&&!(cut==='enter'&&ui.fx.elapsed<ui.fx.duration/2||cut==='exit'&&ui.fx.elapsed>=ui.fx.duration/2))return battle(now)
    const unit=T===32?51:42
    const draw=[]
    const actor=(id,x,y,h,pose={},flip=false)=>draw.push({id,x,y,h,pose,flip})
    const carShift=s.chapter?0:T/2
    const body=atlas[s.car]?.frame
    const carHeight=body&&!s.chapter?Math.round(Math.min(T*1.45,T*1.96*body.h/body.w)):unit+4
    if(s.park?.zone===s.zone)actor(s.car,tx(s.park.x)-carShift,ty(s.park.y),carHeight)
    if(s.zone==='hollow'&&!s.flags.rescued)actor('mosquito',tx(16)-T/2,ty(4),48)
    for(const q of [...game.sites(),...game.pending()]){
      const walk=(q.walking||0)/360
      const x=tx(q.x+(walk?(q.from-q.x)*walk:0)),y=ty(q.y)
      if(!q.actor||x<-35||x>W+35||y<-10||y>H+56)continue
      if(q.actor==='crate'){
        box(ctx,x-8,y-12,16,13,'#473330');box(ctx,x-7,y-11,14,10,'#c88539')
        box(ctx,x-7,y-9,14,2,'#fbc467');box(ctx,x-2,y-10,4,7,'#68412b');box(ctx,x-1,y-8,2,3,'#ffe7a8')
      }else actor(q.actor,x+(q.art&&s.chapter?16:0),y,q.id?32:q.actor==='pip'?33:unit-2,{
        stride:Math.sin(walk*Math.PI)*(q.step%2?1:-1),talk:q===ui.speaker,
        facing:q===ui.speaker?Math.sign(s.x-q.x):walk?q.x-q.from:Math.sin(now*.00062+q.x)>.72?-1:1
      })
    }
    const stride=Math.sin(Math.PI*p)*(ui.stride%2?1:-1)
    if(!s.riding)for(let i=s.hp.length-1;i>=1;i--){
      const f=ui.trail[i-1],a=ui.trail[i]||f
      if(f&&distance(s,f)!==0)actor(roles[i]+'-'+f.face,tx(a.x+(f.x-a.x)*p),ty(a.y+(f.y-a.y)*p),unit-3,{stride})
    }
    const px=Math.round(ax-ox),py=Math.round(ay-oy)
    if(s.riding)actor(s.car,px-carShift,py-Math.round(Math.abs(stride)),carHeight,{},s.face==='east')
    else actor('hunter-'+s.face,px,py,unit,{stride,talk:ui.pages[0]?.[0]==='hunter'})
    draw.sort((a,b)=>a.y-b.y)
    for(const a of draw){
      person(ctx,a.id,a.x,a.y,a.h,a.flip,now,a.pose)
      if(s.zone==='loft'&&a.y<167&&a.x>218&&a.x<420){
        ctx.drawImage(floor,476,315,347,125,238,157.5,173.5,62.5)
      }
    }
    atmosphere(now,ox,oy)
    if(!game.area().sheet&&game.chapter().mood==='night')box(ctx,0,0,W,H,'#22326366')
    const rim=ctx.createRadialGradient(W/2,H*.5,H*.35,W/2,H*.5,W*.64)
    rim.addColorStop(0,'#0a142200');rim.addColorStop(1,'#070d2290')
    ctx.fillStyle=rim;ctx.fillRect(0,0,W,H)
    if(ui.mode==='talk'){
      box(ctx,0,0,W,H,'#08172339')
      const a=ui.pages[0][0]
      if(a)person(ctx,roles.includes(a)?a+'-south':a,88,258,104,false,now,{talk:true})
    }
  }
  function streak(x,y,x2,y2,width,color){
    ctx.strokeStyle=color;ctx.lineWidth=width
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke()
  }
  function transition(){
    const fx=ui.fx
    const t=fx.elapsed/fx.duration,dir=fx.kind==='enter'?1:-1
    const close=1-Math.abs(2*t-1)
    ctx.save()
    if(dir<0){ctx.translate(W,0);ctx.scale(-1,1)}
    for(let i=0;i<16;i++){
      const y=i*23
      const amount=Math.min(1,close*(1.28+(i%4)*.09))
      const x=t<.5?0:W*(1-amount)
      box(ctx,x,y,W*amount+1,24,'#0d1922')
      if(amount<1){
        const edge=t<.5?W*amount:x
        box(ctx,edge-3,y,6,24,'#ffcd73')
        streak(edge-100,y+14,edge+60,y+10,1,'#fff7dc')
      }
    }
    ctx.restore()
  }
  function battle(now){
    const r=ui.round,fx=ui.fx||{}
    const t=fx.elapsed/fx.duration||0,kind=fx.kind
    const counter=kind==='counter',rush=['slash','mark','rally'].includes(kind)
    const kick=Math.sin(Math.PI*t)
    const contact=Math.max(0,1-Math.abs(t-.54)*4)
    const hit=fx.hurt||fx.damage
    const target=fx.victim||0
    const step=Math.sin(Math.PI*Math.max(0,Math.min(1,(t-.08)/.83)))**2
    ctx.save()
    if(hit)ctx.translate(Math.round(contact*Math.sin(t*61)*4),Math.round(contact*2))
    if(!s.chapter){
      const stage=images.stages,h=Math.floor(stage.height/2),cave=s.zone!=='world'
      ctx.imageSmoothingEnabled=true
      ctx.drawImage(stage,1,(cave?h:0)+1,stage.width-2,h-2,-6,-7,652,367)
    }else box(ctx,0,0,W,H,'#101824a6')
    const shade=ctx.createLinearGradient(0,0,0,H)
    shade.addColorStop(0,'#0715248f');shade.addColorStop(.38,'#14244300')
    shade.addColorStop(.64,'#170f160d');shade.addColorStop(1,'#101828e0')
    ctx.fillStyle=shade;ctx.fillRect(-6,-6,652,372)
    atmosphere(now,0,0)
    const enemyX=155+(counter?step*(s.riding?146:242+target*51):0)-(fx.damage?contact*16:0)
    const leap=counter?Math.sin(t*Math.PI*2)**2*24:0
    const enemyY=224-leap+Math.sin(now/370)*1.7
    const size=Math.min(132,83+r.max*.42)
    ctx.save()
    if(!r.hp&&!kind)ctx.globalAlpha=.3
    if(r.id==='bionic-pochi'){
      shadow(ctx,enemyX,224,49,8)
      houndModel(ctx,images,atlas[r.id],enemyX,enemyY,size,now,counter?t:0,fx.damage?contact:0)
    }else person(ctx,r.id,enemyX,enemyY,size,false,now,{jump:leap})
    ctx.restore()
    if(r.marked){
      for(let i=0;i<4;i++){
        const a=i*Math.PI/2+now*.002
        streak(enemyX+Math.cos(a)*22,enemyY-54+Math.sin(a)*22,enemyX+Math.cos(a)*31,enemyY-54+Math.sin(a)*31,2,'#ffe5a5')
      }
    }
    const vehicleX=389+(kind==='pulse'?contact*11:fx.absorbed?contact*7:0)
    if(s.riding)person(ctx,s.car,vehicleX,233,87,false,now)
    const turn=game.active()[r.orders.length]
    const place=i=>[477+i*51,215+(i%2)*20]
    s.hp.forEach((hp,i)=>{
      if(!hp&&fx.victim!==i)return
      const [home,y]=place(i)
      const act=fx.actor===i,slash=act&&rush
      const advance=slash?step*(home-254):0
      const x=home-advance+(counter&&target===i?contact*9:0)
      const swing=Math.min(1,Math.max(0,(t-.22)*2.55))
      const guard=act&&kind==='guard'||counter&&fx.guard
      const pose={lean:slash?kick*(.21-.59*swing):counter&&target===i?contact*.23:0,
        stride:slash?-Math.sin(t*Math.PI*3)*.88:0,
        arm:slash?kick*(2.67-swing*2):guard?kick*1.95:act?kick*2:0,
        blade:slash?-.12-swing*2.41:0,crouch:guard?kick*6:0}
      person(ctx,roles[i]+'-west',x,y,76,false,now,pose)
      if(!kind&&turn===i&&ui.mode==='battle')box(ctx,x-13,y+6,26,2,'#ffe19a')
      if(guard){
        ctx.strokeStyle='#b7ffff';ctx.lineWidth=2.5;ctx.beginPath()
        ctx.arc(x,y-34,47,2.18,4.06);ctx.stroke()
      }
      if(['mend','supply','rally'].includes(kind)){
        for(let n=0;n<5;n++){
          const a=x+Math.sin(n*7+t*2)*21,b=y-(n*17+t*66)%77
          box(ctx,a-3,b-1,7,2,'#aaffda');box(ctx,a-1,b-3,2,7,'#e4ffe0')
        }
      }
    })
    if(rush&&t>.26&&t<.75){
      const a=Math.PI*.54+(t-.26)*4
      for(let n=0;n<9;n++){
        ctx.beginPath();ctx.arc(249,162,55+n*.77,a-.58,a+.85)
        ctx.strokeStyle=n<4?'#63e9f6aa':'#fff6c4';ctx.lineWidth=1.8;ctx.stroke()
      }
    }
    if(kind==='pulse'&&t>.15&&t<.58){
      const a=346-186*Math.min(1,(t-.15)/.35)
      streak(348,177,a,168,10,'#ff8932a3');streak(348,177,a,168,4,'#fffad4')
      box(ctx,a-6,162,13,13,'#fffbd5')
    }
    if(hit){
      const x=counter?(s.riding?360:place(target)[0]-17):enemyX+21,y=177
      for(let i=0;i<19;i++){
        const angle=i*2.39,len=(t-.5)*(150+i%5*34),dx=Math.cos(angle),dy=Math.sin(angle)
        streak(x+len*dx*.57,y+len*dy*.57,x+len*dx,y+len*dy,contact*3+.16,i%2?'#fffcca':'#ff9336')
      }
      if(contact>.55)box(ctx,-8,-8,W+16,H+16,'#fff7cf2b')
      const label=String(hit)
      ctx.font='bold 24px Menlo,monospace';ctx.textAlign='center'
      ctx.lineWidth=4;ctx.strokeStyle='#311929';ctx.fillStyle=counter?'#ffaf78':'#ffeda5'
      const at=119-23*Math.sin((t-.5)*Math.PI*2)
      ctx.strokeText(label,x,at);ctx.fillText(label,x,at)
    }
    ctx.restore()
  }
  return {field,sprite,transition}
}
