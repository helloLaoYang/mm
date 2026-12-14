// Eight bars per loop. Each lead entry lasts an eighth note, zero leaves room to breathe.
// The four-note refrain moves from the garage into the open road.
const theme=[69,72,76,74,72,0,69,0,67,69,72,0,64,0,0,0]
const tunes={
  title:[80,[45,41,48,43,45,41,38,40],theme,[72,76,79,0,76,74,72,0,67,0,71,72,74,0,0,0]],
  opening:[80,[48,43,45,41,38,45,41,43],[64,0,67,0,72,0,0,0,71,0,69,67,0,0,0,0],theme],
  town:[96,[48,41,43,48,45,41,43,48],[67,0,64,67,72,0,76,0,77,76,72,69,0,67,0,0],[71,0,67,0,69,71,74,0,72,0,67,64,60,0,0,0]],
  bar:[108,[41,43,40,45,38,43,48,48],[69,0,72,0,0,76,74,72,71,0,67,0,0,62,64,67],[67,0,71,72,76,0,79,0,76,0,72,0,69,67,64,0]],
  road:[116,[45,48,43,41,45,43,41,40],theme,[76,0,72,76,79,0,76,72,74,0,71,67,71,72,74,0]],
  cave:[64,[38,38,41,40,38,45,46,45],[62,0,0,0,0,64,65,0,0,0,0,0,69,0,0,0],[65,0,0,0,64,0,0,0,0,62,0,0,61,0,0,0]],
  battle:[144,[45,45,41,43,45,38,41,40],[69,69,0,76,72,0,69,67,69,69,0,76,79,76,72,0],[77,0,76,74,72,0,69,0,71,72,74,0,76,0,0,0]],
  clear:[120,[48,43,41,48,48,43,41,48],[60,64,67,72,76,0,0,0,74,71,0,67,0,0,0,0],[69,72,77,0,76,74,72,0,72,0,0,0,0,0,0,0]]
}
export const sampleRate=24000
export function compose(id){
  const [tempo,bass,a,b]=tunes[id]
  const step=sampleRate*30/tempo
  const samples=new Float32Array(Math.round(step*64))
  const lead=[...a,...b,...a,...b]
  const tau=Math.PI*2
  function note(at,pitch,length,volume,kind){
    const start=Math.round(at*step),n=Math.round(length*step)
    const omega=tau*440*2**((pitch-69)/12)/sampleRate
    const attack=kind==='flute'?1000:145
    for(let i=0;i<n;i++){
      const u=i/n,phase=i*omega+(kind==='flute'?.036*Math.sin(i*.00135):0)
      const env=Math.min(1,i/attack,(1-u)*8)*Math.exp(-u*(kind==='pluck'?4:1.3))
      const sample=Math.sin(phase)+.22*Math.sin(phase*2)+ (kind==='pluck'?.17*Math.sin(phase*3):0)
      samples[(start+i)%samples.length]+=volume*env*sample
    }
  }
  const drums=['road','bar','battle','town'].includes(id)
  for(let bar=0;bar<8;bar++){
    const root=bass[bar],third=[38,40,45].includes(root)&&!(root===40&&bar===7)?3:4
    const chord=[0,7,12+third,7,12,12+third,19,7]
    note(bar*8,root-12,7.8,.136,'bass')
    for(let beat=0;beat<8;beat++){
      const j=bar*8+beat
      if(id!=='cave'||beat%2===0)note(j,root+12+chord[beat],2.7,.066,'pluck')
      if(lead[j])note(j,lead[j]+(bar===6?12:0),lead[j+1]?1.04:2.6,.12,drums?'pluck':'flute')
      if(drums&&beat%2===0){
        const off=Math.round(j*step)
        for(let t=0;t<2900;t++){
          const pulse=Math.sin(.017*t+6*(1-Math.exp(-t/160)))
          const snap=Math.sin(t*143.13)*Math.sin(t*t*.23)
          samples[off+t]+=(beat%4===0?.115*pulse:.053*snap)*Math.exp(-t/640)
        }
      }
    }
  }
  const dry=samples.slice(),delay=Math.round(step*1.5)
  for(let i=0;i<dry.length;i++)samples[(i+delay)%dry.length]+=dry[i]*.18
  return samples
}

// A short pitch sweep with a percussive noise layer for each battle cue.
const cues={
  enter:[110,990,.36,.25],exit:[710,135,.34,.22],hit:[150,39,.18,.64],
  slash:[810,195,.23,.72],pulse:[1300,95,.29,.24],counter:[228,65,.21,.54],
  guard:[344,544,.17,.15],mark:[775,1420,.22,.12],rally:[247,494,.32,.08],
  supply:[392,785,.26,.03],mend:[440,880,.26,.03]
}
export function effectSamples(id){
  const [a,b,duration,noise]=cues[id]
  const pcm=new Float32Array(Math.round(sampleRate*duration))
  let phase=0
  for(let i=0;i<pcm.length;i++){
    const t=i/pcm.length
    phase+=2*Math.PI*a*(b/a)**t/sampleRate
    const amplitude=Math.min(1,t*22)*(1-t)**1.8
    pcm[i]=.52*amplitude*((1-noise)*Math.sin(phase)+noise*Math.sin(i*i*.1427)*Math.sin(i*.47))
  }
  return pcm
}
export function soundtrack(){
  let context,music,effects,playing,current
  const buffers=new Map()
  function unlock(){
    if(!window.AudioContext)return
    if(!context){
      context=new window.AudioContext()
      music=context.createGain();effects=context.createGain()
      music.connect(context.destination);effects.connect(context.destination)
    }
    if(context.state==='suspended')context.resume().catch(()=>{})
  }
  function update(id,prefs,action){
    if(!context)return
    const t=context.currentTime
    music.gain.setTargetAtTime(prefs.muted?0:prefs.music*.064,t,.04)
    effects.gain.setTargetAtTime(prefs.muted?0:prefs.effects*.065,t,.02)
    if(current!==id){
      if(playing){
        playing.gain.gain.cancelScheduledValues(t)
        playing.gain.gain.setTargetAtTime(0,t,.11)
        playing.source.stop(t+.6)
      }
      if(!buffers.has(id)){
        const samples=compose(id)
        const buf=context.createBuffer(1,samples.length,sampleRate)
        buf.copyToChannel(samples,0);buffers.set(id,buf)
      }
      const source=context.createBufferSource(),gain=context.createGain()
      source.buffer=buffers.get(id);source.loop=true
      gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(1,t+.35)
      source.connect(gain).connect(music);source.start()
      playing={source,gain};current=id
    }
    if(cues[action]){
      const pcm=effectSamples(action),buf=context.createBuffer(1,pcm.length,sampleRate)
      buf.copyToChannel(pcm,0)
      const sound=context.createBufferSource()
      sound.buffer=buf;sound.connect(effects);sound.start()
    }else if(action&&!['up','down','left','right'].includes(action)){
      const osc=context.createOscillator(),gain=context.createGain()
      osc.type='triangle'
      osc.frequency.value=action==='back'?330:action==='ride'?165:659
      gain.gain.setValueAtTime(.11,t);gain.gain.exponentialRampToValueAtTime(.001,t+.15)
      osc.connect(gain).connect(effects);osc.start();osc.stop(t+.16)
    }
  }
  return {unlock,update,pause:()=>context?.suspend().catch(()=>{})}
}
