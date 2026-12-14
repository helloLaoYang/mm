// Feet are the model origin. Limb lengths use a standing height of 100.
export function characterModel(c,images,atlas,id,x,y,h,now,pose){
  const {sheet,frame:f}=atlas[id]
  const party=sheet==='party',side=/-(west|east)$/.test(id)
  const facing=side?(id.endsWith('east')?1:-1):pose.facing||1
  const back=id.endsWith('north'),hunter=id.startsWith('hunter-')
  const phase=now*.0034+f.x*.071
  const stride=pose.stride||0,step=Math.abs(stride)
  const lean=pose.lean||0,arm=pose.arm||0
  const nod=pose.talk?Math.sin(now*.014):Math.sin(phase)
  const gesture=party?0:Math.max(0,Math.sin(phase*.65))**4
  const lift=1.35*nod-2.8*step+(pose.crouch||0)
  const width=100*f.w/f.h
  function patch(t,b,l=0,r=1){
    c.drawImage(images[sheet],f.x+f.w*l,f.y+f.h*t,f.w*(r-l),f.h*(b-t),
      width*(l-.5),100*(t-1),width*(r-l),100*(b-t))
  }
  function joint(t,b,l,r,x,y,angle,w,h,origin){
    c.save();c.translate(x,y);c.rotate(angle)
    c.drawImage(images[sheet],f.x+f.w*l,f.y+f.h*t,f.w*(r-l),f.h*(b-t),-w*.5,-origin,w,h)
    c.restore()
  }
  function pivot(x,y,r,draw){
    c.save();c.translate(x,y);c.rotate(r);c.translate(-x,-y);draw();c.restore()
  }
  function limb(a,b,w,color,light){
    c.lineCap='round'
    for(const [size,col,offset] of [[w+3,'#28191e',0],[w,color,0],[w*.42,light,-w*.18]]){
      c.strokeStyle=col;c.lineWidth=size
      c.beginPath();c.moveTo(a[0]+offset,a[1]);c.lineTo(b[0]+offset,b[1]);c.stroke()
    }
  }
  c.save()
  c.imageSmoothingEnabled=false
  c.translate(Math.round(x),Math.round(y));c.scale(h/100,h/100)
  if(!party&&facing===-1)c.scale(-1,1)
  if(!party){
    const hem=['sister','innkeeper','witness','postwoman','pip','dr-minch'].includes(id)?.84:.69
    // The two shoes stay planted during a glance. On a walk the leading knee rises.
    for(const d of [-1,1]){
      c.save()
      c.translate(d*stride*8,-Math.max(0,d*stride)*7)
      pivot(d*9,100*(hem-1),-d*stride*.24,()=>patch(hem-.03,1,d<0?0:.5,d<0?.5:1))
      c.restore()
    }
    c.translate(0,lift)
    const collar=id==='pip'?.48:.4
    pivot(0,-28,-.07*stride+.055*gesture,()=>{
      if(['garage-assistant','farmer','millhand','checkpoint-guard'].includes(id)){
        const wave=pose.talk?1:gesture
        patch(collar-.025,hem+.015,0,.79)
        pivot(width*.28,-56,-wave*1.58,()=>patch(collar-.025,hem+.03,.775,1))
      }else if(['pip','dealer','witness','postwoman'].includes(id)){
        patch(.65,hem+.02)
        c.translate(0,-3*gesture)
        pivot(0,-46,.09*gesture,()=>patch(collar-.025,.68))
      }else patch(collar-.025,hem+.015)
      c.translate(0,-gesture*2)
      pivot(0,-59,nod*(pose.talk?.105:.055),()=>patch(0,collar+.01))
    })
    c.restore()
    return
  }
  const leg=d=>{
    const sweep=d*stride
    const raised=Math.max(0,sweep)*(side?8:10)
    const hip=[side?d*3:d*8,-31+lift*.6]
    const foot=[side?facing*(sweep*17+d*3):d*(10+step*1.5),-6-raised+(side?0:-sweep*3)]
    const knee=[(hip[0]+foot[0])/2+(side?facing*raised*.86:0),-19-raised*.6+lift*.45]
    const tilt=Math.atan2(hip[0]-knee[0],knee[1]-hip[1])
    const shin=Math.atan2(knee[0]-foot[0],foot[1]-knee[1])
    const left=side?.27:d<0?.15:.5,right=side?.71:d<0?.5:.85
    joint(.71,.865,left,right,...hip,tilt,side?19:17,20,3)
    joint(.835,.935,left,right,...knee,shin,side?18:16,15,3)
    joint(.84,1,side?.2:d<0?.07:.5,side?.78:d<0?.5:.93,foot[0]+(side?facing*2:0),foot[1],.16*sweep,side?26:20,16,10)
  }
  leg(-1);leg(1)
  c.translate(0,lift)
  pivot(0,-32,lean,()=>{
    function sleeve(d){
      const swing=d*stride
      const shoulder=[side?d*3:d*14,-48]
      const reach=d===1?arm:0
      const tilt=side?facing*(swing*.96+reach):d*(.29+swing*.24)
      const elbow=[shoulder[0]+Math.sin(tilt)*11,-48+Math.cos(tilt)*11]
      const bend=tilt+(side?facing*.44:d*-.2)
      const fist=[elbow[0]+Math.sin(bend)*11,elbow[1]+Math.cos(bend)*11]
      const left=side?facing>0?.29:.41:d<0?.035:.74
      const right=side?left+.25:left+.22
      joint(.488,.622,left,right,...shoulder,-tilt,14,15,3)
      joint(.565,.698,left,right,...elbow,-bend,14,14,4)
      joint(.68,.762,left,right,...fist,-bend,11,9,3)
      if(d===1&&pose.blade){
        // A faceted light ribbon follows the wrist through its swing.
        c.save();c.translate(...fist);c.rotate(pose.blade)
        limb([0,-5],[0,6],3,'#744034','#ffce71')
        c.beginPath();c.moveTo(-4,-6);c.lineTo(-3,-45);c.lineTo(0,-58);c.lineTo(4,-43);c.lineTo(4,-6)
        c.fillStyle='#76e9f2';c.fill()
        c.fillStyle='#fffbd8';c.fillRect(-2,-48,3,43)
        c.fillStyle='#ffb344';c.fillRect(-8,-8,16,3)
        c.restore()
      }
    }
    sleeve(-1)
    if(hunter){
      const tail=back?-1:side?-facing:1
      c.fillStyle='#892038'
      c.beginPath();c.moveTo(tail*4,-56)
      c.lineTo(tail*(20+12*step),-50+Math.sin(phase*2)*2)
      c.lineTo(tail*(26+13*step),-39-step*7)
      c.lineTo(tail*10,-48);c.fill()
    }
    patch(.44,.715,side?.26:.24,side?.73:.76)
    if(!side)sleeve(1)
    pivot(0,-57,nod*.028+stride*.036,()=>patch(0,.502))
    if(side)sleeve(1)
  })
  c.restore()
}

// Rigid parts share the original illustration's coordinates. The rear pair lands first.
export function houndModel(c,images,item,x,y,height,now,attack,hit){
  const f=item.frame,scale=height/f.h
  const stride=attack?Math.sin(attack*2*Math.PI):0
  const reach=attack?Math.sin(attack*Math.PI):0
  const breath=Math.sin(now*.004)
  c.save()
  c.imageSmoothingEnabled=false
  c.translate(x,y);c.scale(scale,scale);c.translate(-item.anchor.x,-item.anchor.y)
  function part(x,y,angle,outline){
    c.save()
    c.translate(x,y);c.rotate(angle);c.translate(-x,-y)
    c.beginPath()
    for(let i=0;i<outline.length;i+=2)c.lineTo(outline[i],outline[i+1])
    c.closePath();c.clip()
    c.drawImage(images[item.sheet],f.x,f.y,f.w,f.h,0,0,f.w,f.h)
    c.restore()
  }
  part(127,276,.1*breath+.42*reach,[0,267,156,218,129,298,80,402,35,457,0,453])
  part(205,339,.37*stride,[153,330,234,334,230,430,247,470,145,470])
  part(382,340,-.48*reach-.35*stride,[343,322,426,298,508,448,508,505,377,496,345,396])
  part(0,0,0,[85,334,138,219,249,180,306,153,450,232,458,313,418,357,349,369,
    283,388,221,366,184,347,141,382,84,377])
  part(110,371,.5*stride+.15*reach,[88,346,145,350,119,427,153,497,41,505,53,436])
  part(253,367,-.78*reach+.18*stride,[226,351,294,357,318,448,367,483,365,511,249,511,244,402])
  part(361,207,breath*.035+.19*reach-.17*hit,[236,197,315,96,353,0,508,0,508,222,448,239,329,228])
  c.restore()
}
