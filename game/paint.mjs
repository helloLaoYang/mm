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
      if(room){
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
  function person(c,id,x,y,height,flip=false){
    const floating=['patrol-bee','octotank'].includes(id)
    shadow(c,x,y,height*.3,3)
    sprite(c,id,x,y-(floating?7:0),height,flip)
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
      if(p.art||p.to||p.service||p===game.area().sites.transfer){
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
    const ox=Math.round(Math.max(0,Math.min(Fw-W,ax-W/2)))
    const oy=Math.round(Math.max(0,Math.min(Fh-H,ay-H*.56)))
    ctx.drawImage(floor,-ox,-oy,Fw,Fh)
    for(const [x,y] of tiles)box(ctx,x-ox,y-oy,3+Math.round(2*Math.sin(now/620+y)),1,'#b7e0cbab')
    const tx=x=>Math.round((x+.5)*T-ox),ty=y=>Math.round((y+.8)*T-oy)
    if(ui.round)return battle(now)
    const unit=T===32?48:38
    const draw=[]
    const actor=(id,x,y,h,flip=false)=>draw.push({id,x,y,h,flip})
    if(s.park?.zone===s.zone)actor(s.car,tx(s.park.x)-9,ty(s.park.y),unit+4)
    if(s.zone==='hollow'&&!s.flags.rescued)actor('mosquito',tx(16),ty(4)-9,62)
    for(const q of [...game.sites(),...game.pending()]){
      const x=tx(q.x),y=ty(q.y)
      if(!q.actor||x<-35||x>W+35||y<-10||y>H+56)continue
      if(q.actor==='crate'){
        box(ctx,x-8,y-12,16,13,'#473330');box(ctx,x-7,y-11,14,10,'#c88539')
        box(ctx,x-7,y-9,14,2,'#fbc467');box(ctx,x-2,y-10,4,7,'#68412b');box(ctx,x-1,y-8,2,3,'#ffe7a8')
      }else actor(q.actor,x+(q.art?16:0),y,q.id?32:q.actor==='pip'?30:unit-2)
    }
    if(!s.riding)for(let i=s.hp.length-1;i>=1;i--){
      const f=ui.trail[i-1]
      if(f)actor(roles[i]+'-'+f.face,tx(f.x),ty(f.y),unit-3)
    }
    const px=Math.round(ax-ox),py=Math.round(ay-oy)
    const hero=s.riding?s.car:'hunter-'+s.face
    actor(hero,px,py-Math.round(Math.sin(Math.PI*p)*(s.riding?1:2)),unit+(s.riding?6:0),s.riding&&s.face==='east')
    draw.sort((a,b)=>a.y-b.y)
    for(const a of draw){
      person(ctx,a.id,a.x,a.y,a.h,a.flip)
      // Restore the near edge over anyone walking behind the breakfast table.
      if(s.zone==='loft'&&a.y<167&&a.x>218&&a.x<420){
        ctx.drawImage(floor,532,315,236,125,266,157.5,118,62.5)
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
      if(a)person(ctx,roles.includes(a)?a+'-south':a,88,258,104)
    }
  }
  function battle(now){
    const r=ui.round
    box(ctx,0,0,W,H,'#1018249c')
    const shadowBand=ctx.createLinearGradient(0,132,0,266)
    shadowBand.addColorStop(0,'#18213200');shadowBand.addColorStop(.72,'#1c171691');shadowBand.addColorStop(1,'#0c1926e2')
    ctx.fillStyle=shadowBand;ctx.fillRect(0,132,W,160)
    const breath=Math.round(Math.sin(now/360)*1.5)
    person(ctx,r.id,154,224,Math.min(128,82+r.max/3)+breath)
    if(s.riding)person(ctx,s.car,408,234,84)
    const turn=game.active()[r.orders.length]
    s.hp.forEach((hp,i)=>{
      const x=482+i*48,y=212+(i%2)*19
      if(hp)person(ctx,roles[i]+'-west',x,y,65)
      if(turn===i&&ui.mode==='battle')box(ctx,x-12,y+6,24,2,'#f7d378')
    })
  }
  return {field,sprite}
}
