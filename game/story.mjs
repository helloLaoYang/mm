export const place=(x,y,art,actor,name,hint)=>({x,y,art,actor,name,hint})
export const encounter=(id,x,y,actor,hp,power)=>({
  id,x,y,actor,enemy:[actor,hp,power],name:'Encounter|遭遇',reward:'Road clear · Rank up · 20 G|道路已清 · 等级提升 · 20 G'
})
export const cache=(id,x,y,caption,gold=30)=>({
  id,x,y,actor:'crate',name:'Lost freight|遗落货箱',talk:[['',caption]],
  packs:1,gold,reward:`+1 supply  ·  ${gold} G|补给 +1  ·  ${gold} G`
})
