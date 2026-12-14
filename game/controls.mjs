// Map both devices to the same edge-triggered actions. Only directions repeat.
export const keys = {
  KeyW:'up', ArrowUp:'up', KeyA:'left', ArrowLeft:'left',
  KeyS:'down', ArrowDown:'down', KeyD:'right', ArrowRight:'right',
  KeyZ:'ok', Enter:'ok', Space:'ok', KeyE:'ok',
  KeyX:'back', Backspace:'back', Escape:'menu', KeyC:'ride',
  KeyR:'routes', KeyM:'map', KeyL:'language', KeyV:'sound'
}
export const vectors = {up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}

export function padActions(pad) {
  if (!pad || pad.connected === false || pad.mapping !== 'standard') return []
  const pressed = i => pad.buttons[i]?.pressed
  const actions = []
  const [x=0,y=0] = pad.axes
  const hat = ['up','down','left','right'].find((_,i)=>pressed(12+i))
  if (hat) actions.push(hat)
  else if (Math.max(Math.abs(x),Math.abs(y)) > 0.45) {
    actions.push(Math.abs(x)>Math.abs(y) ? (x<0?'left':'right') : (y<0?'up':'down'))
  }
  for (const [i,action] of [[5,'routes'],[9,'menu'],[8,'language'],[1,'back'],[3,'map'],[2,'ride'],[0,'ok']]) {
    if (pressed(i)) actions.push(action)
  }
  return actions
}

export function controller(dispatch) {
  const held = new Set()
  let previous = new Set(), next = 0, direction
  return {
    down(code) { if (keys[code]) held.add(code) },
    up(code) { held.delete(code) },
    clear() { held.clear(); previous.clear(); direction = null },
    poll(time, pad, interval) {
      const buttons = padActions(pad)
      const actions = new Set([...Array.from(held,code=>keys[code]),...buttons])
      const dir = Array.from(actions).reverse().find(k=>vectors[k])
      const edge = Array.from(actions).find(k=>!vectors[k] && !previous.has(k))
      const moved = dir && (dir!==direction || time>=next)
      if (edge || moved) {
        const action=edge || dir
        dispatch(action,buttons.includes(action)?'pad':'keys')
        next=time+(edge || direction!==dir ? Math.max(200,interval) : interval)
      }
      previous=actions
      direction=dir
    }
  }
}
