// The same cells feed painting, the paper map and movement.
export function painter(canvas,game,atlas,images,translate) {
  const {s,ui}=game
  const ctx=canvas.getContext('2d')
  const W=canvas.width,H=canvas.height,T=26
  const floor=document.createElement('canvas')
  floor.width=columns*T;floor.height=rows*T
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
    const ch=game.chapter()
    let seed=4711+s.chapter*317
    const roll=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
    const grass=ch.ground||'grass'
    tiles=[];objects=[]
    for(let y=0;y<rows;y++)for(let x=0;x<columns;x++){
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
      if(['garage','inn','farm','train','lab'].includes(p.art)){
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
    if(ch.decorate) ch.decorate(bg,T,box,s.flags)
  }
  function label(c,x,y,message,focus){
    c.font='bold 10px system-ui,sans-serif'
    const width=Math.ceil(c.measureText(message).width)+14
    x=Math.max(width/2+3,Math.min(W-width/2-3,x))
    box(c,x-width/2,y-12,width,17,focus?'#f6c46a':'#162831e8')
    box(c,x-3,y+5,6,2,focus?'#f6c46a':'#162831')
    c.fillStyle=focus?'#262127':'#fff5da';c.textAlign='center';c.fillText(message,x,y)
  }
  function person(c,id,x,y,height,flip=false){
    const floating=['patrol-bee','octotank'].includes(id)
    shadow(c,x,y,height*.3,3)
    sprite(c,id,x,y-(floating?7:0),height,flip)
  }
  function showMap(){
    const x=15,y=25,k=9.5
    box(ctx,0,0,W,H,'#101f29')
    ctx.drawImage(floor,x,y,columns*k,rows*k)
    const dot=(p,color,r)=>{
      const a=x+(p.x+.5)*k,b=y+(p.y+.5)*k
      box(ctx,a-r-1,b-r-1,r*2+2,r*2+2,'#192936')
      box(ctx,a-r,b-r,r*2,r*2,color)
    }
    for(const p of Object.values(game.chapter().sites))dot(p,'#fff1d6',2)
    for(const p of game.pending())dot(p,p.enemy?'#f28c6e':'#c5e888',2)
    dot(game.target(),'#ffc046',4)
    if(s.park)dot(s.park,'#b293ee',3)
    dot(s,'#50efea',2.5)
    const keepsakes=[['potatoes'],['ruby'],['mapPaper','hillMap'],['bell'],['comb','posted'],
      ['reel','cinema'],['sealed','letterFound'],['diary'],['panes','glassFound'],['meter','meterFound'],['paw','feetFound'],['bowls']]
    keepsakes.forEach(([id,key=id],i)=>{
      const x=31+i*38
      box(ctx,x-12,332,25,25,'#1d343c')
      if(s.flags[key]){
        const frame=atlas[id].frame
        const h=Math.min(21,23*frame.h/frame.w)
        sprite(ctx,id,x+(atlas[id].anchor.x-frame.w/2)*h/frame.h,345+h/2,h)
      }
    })
  }
  function field(now) {
    const key=s.chapter+'-'+s.step
    if(key!==previous){
      previous=key;build();lastX=s.x;lastY=s.y;since=0
    }
    ctx.imageSmoothingEnabled=false
    if(ui.mode==='map')return showMap()
    if(lastX!==s.x||lastY!==s.y){
      since=Math.abs(lastX-s.x)+Math.abs(lastY-s.y)===1 ? now : 0
      fromX=lastX;fromY=lastY;lastX=s.x;lastY=s.y
    }
    const p=since?Math.min(1,(now-since)/(s.riding?76:104)):1
    const ax=((fromX??s.x)*(1-p)+p*s.x+.5)*T, ay=((fromY??s.y)*(1-p)+p*s.y+.8)*T
    const ox=Math.round(Math.max(0,Math.min(floor.width-W,ax-W/2)))
    const oy=Math.round(Math.max(0,Math.min(floor.height-H,ay-H*.56)))
    ctx.drawImage(floor,ox,oy,W,H,0,0,W,H)
    for (const [x,y] of tiles)box(ctx,x-ox,y-oy,3+Math.round(2*Math.sin(now/620+y)),1,'#b7e0cbab')
    const tx=x=>Math.round((x+.5)*T-ox), ty=y=>Math.round((y+.8)*T-oy)
    if(s.park)person(ctx,s.car,tx(s.park.x)-9,ty(s.park.y),35)
    const story=game.target()
    const near=game.siteHere()
    for(const q of [...Object.values(game.chapter().sites),...game.pending()]){
      const x=tx(q.x),y=ty(q.y)
      if(x<-10||x>W+10||y<-10||y>H+40)continue
      const focus=q===story||game.remaining().some(id=>game.chapter().sites[id]===q)
      if(q.actor==='crate'){
        box(ctx,x-8,y-12,16,13,'#473330');box(ctx,x-7,y-11,14,10,'#c88539')
        box(ctx,x-7,y-9,14,2,'#fbc467');box(ctx,x-2,y-10,4,7,'#68412b');box(ctx,x-1,y-8,2,3,'#ffe7a8')
      } else if(q.actor&&!(q.until&&s.flags[q.until]))person(ctx,q.actor,x+(q.id?0:16),y,q.id?28:q.actor==='pip'?25:33)
      if(!q.id&&(focus||q===near||q.art)){
        label(ctx,x,Math.max(21,y-(q.art?86:44)),translate(q.name),focus)
      }
      if(focus){
        const top=y-37+Math.round(2*Math.sin(now/330))
        for(let n=0;n<5;n++)box(ctx,x-5+n,top+n,11-n*2,1,'#ffdc71')
      }
    }
    if(!s.riding){
      for(let i=s.hp.length-1;i>=1;i--){
        const follower=ui.trail[i-1]
        if(follower)person(ctx,roles[i]+'-'+follower.face,tx(follower.x),ty(follower.y),33)
      }
    }
    const h=s.riding?39:37
    const hero=s.riding?s.car:'hunter-'+s.face
    const px=Math.round(ax-ox),py=Math.round(ay-oy)
    shadow(ctx,px,py,14,4)
    sprite(ctx,hero,px,py-Math.round(Math.sin(Math.PI*p)*2),h,s.riding&&s.face==='east')
    const glow=ctx.createLinearGradient(0,0,W,H)
    glow.addColorStop(0,game.chapter().mood==='night'?'#2a325977':'#ffdf8f33')
    glow.addColorStop(1,game.chapter().mood==='night'?'#16143988':'#70312d12')
    ctx.fillStyle=glow;ctx.fillRect(0,0,W,H)
    const rim=ctx.createRadialGradient(W/2,H*.5,H*.32,W/2,H*.5,W*.64)
    rim.addColorStop(0,'#0a142200');rim.addColorStop(1,'#070d22a8');ctx.fillStyle=rim;ctx.fillRect(0,0,W,H)
    if(ui.round)return battle(now)
    if(ui.mode==='talk' && game.step().prop) {
      sprite(ctx,game.step().prop,524,212,68)
    }
    if(ui.mode==='field' && (Math.abs(tx(story.x)-W/2)>W/2-15||ty(story.y)<25||ty(story.y)>H-20)){
      const angle=Math.atan2(story.y-s.y,story.x-s.x)
      const d=Math.min((W/2-22)/Math.abs(Math.cos(angle)),(H/2-31)/Math.abs(Math.sin(angle)))
      ctx.save();ctx.translate(W/2+Math.cos(angle)*d,H/2+Math.sin(angle)*d);ctx.rotate(angle)
      ctx.beginPath();ctx.moveTo(9,0);ctx.lineTo(-5,-6);ctx.lineTo(-2,0);ctx.lineTo(-5,6);ctx.closePath()
      ctx.lineWidth=2;ctx.strokeStyle='#382826';ctx.stroke();ctx.fillStyle='#ffdc71';ctx.fill();ctx.restore()
    }
    if(ui.mode==='talk'){
      box(ctx,0,0,W,H,'#08172339')
      const actor=ui.pages[0][0]
      if(actor)person(ctx,actor==='hunter'||roles.includes(actor)?actor+'-south':actor,94,233,104)
    }
  }
  function battle(now) {
    const r=ui.round
    box(ctx,0,0,W,H,'#101d29c9')
    const strip=ctx.createLinearGradient(0,110,0,260)
    strip.addColorStop(0,'#392e3344');strip.addColorStop(.6,'#bc8d5ae6');strip.addColorStop(1,'#4f392ff0')
    ctx.fillStyle=strip;ctx.fillRect(0,74,W,191)
    person(ctx,r.id,162,228,Math.min(132,78+r.max/3))
    if(s.riding)person(ctx,s.car,431,228,78)
    const turn=game.active()[r.orders.length]
    s.hp.forEach((hp,i)=>{
      const x=483+i*49,y=209+(i%2)*19
      if(hp)person(ctx,roles[i]+'-west',x,y,55)
      if(turn===i&&ui.mode==='battle')box(ctx,x-12,y+6,24,2,'#f7d378')
    })
  }
  return {field,sprite}
}
