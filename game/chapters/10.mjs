import {place,cache,encounter} from '../story.mjs'
export default {
title:'Monday|星期一',region:'Audrey · Lower river|奥黛丽 · 下游村落',start:[9,20],
  patches:[['sand',8,18,13,12],['rock',8,5,8,4],['water',24,16,3,62],['bridge',24,11,4,1],
    ['trees',41,29,5,4],['water',36,19,5,3,'overflow'],['sand',36,19,5,3,'drained']],
  sites:{
    mail:place(11,19,'van','postwoman','Mail van|邮车'),
    quarry:place(16,11,'mesa','millhand','Quarry relay|采石场中继站'),
    pipe:place(34,15,'farm','caretaker','Village pipe|村口水管'),
    hall:place(42,20,'inn','witness','Meeting hall|议事厅'),
    pump:place(31,25,'lab','mechanic-south','Pump house|泵房'),
    piano:place(39,24,null,'soldier-south','Piano|钢琴')
  },
  decorate:(c,t,box,f)=>{
    for(let n=0;n<6;n++){
      box(c,(37+n)*t,25*t,10,6,'#46312c')
      box(c,(37+n)*t,25*t+1,8,4,'#fbebc5')
    }
    box(c,30*t,17*t,12*t,6,'#425656')
    box(c,30*t,17*t,12*t,2,'#b0bbaa')
    if(f.drained)box(c,40*t,18*t,2*t,9,'#ad5241')
  },
  extras:[cache('honey',15,24,'A crate smells of beeswax. The address is Jo’s.|一只散着蜂蜡气味的箱子，收件人是乔。'),encounter('frog',38,9,'frogman',86,13)],
  steps:[
    {at:'mail',needs:['noahDown'],goal:'Try the mail van radio|借邮车的电台联络村子',
      talk:[['postwoman','Two miles on a good day. Try twice. Somebody at the quarry can pass it on.|天气好能传两英里。试两次，采石场有人能帮忙转达。']],
      question:'Which station can hear us first?|先联系哪一站？',
      options:[{label:'Call the tower directly|直接呼叫塔顶旅馆',retry:'Static. The hotel is far outside our range.|只有杂音。旅馆太远了。'},{label:'Call the quarry|呼叫采石场'}],
      give:['signal']},
    {at:'quarry',needs:['signal'],goal:'Wait for the answer from Audrey|到中继站等奥黛丽的回话',
      talk:[['millhand','Audrey woke the night clerk at the tower. The whole village is in the road.|奥黛丽把塔里的夜班前台叫醒了。整个村子的人都站在路上。','Relay|中继员'],
        ['hunter','Why?|为什么？'],['millhand','The tap won’t shut off!|水龙头关不上了！','Relay|中继员']],
      give:['overflow'],record:'Monday · water still running|星期一 · 水还在流'},
    {at:'pipe',needs:['sevenSafe','overflow'],prop:'meter',goal:'Cross the bridge to check on the village|过桥查看村子的情况',
      talk:[['caretaker','Thirty hours of water. My boy got back just in time to see me take a bath in the street.|水流了三十小时。我儿子正赶上看我在街上洗澡。'],
        ['mechanic','Give me the old meter and the bill. I’ll ask my father why it kept charging you all night.|水表和账单给我。我去问问父亲，凭什么收了你们一整夜的钱。']],
      give:['meterFound','meterCargo','drained'],record:'Meter and bill entrusted to Kit.|旧水表和账单交给了基特。'},
    {at:'hall',needs:['drained'],goal:'Hear both sides at the meeting|去议事厅听听两方的意见',
      talk:[['millhand','Reopen the mill and we can afford a new pump.|工厂复工，我们就买得起新水泵。','Laundryman|洗衣店主'],
        ['witness','I spent nineteen years in that mill. Look at the sediment in this jar.|我在那儿干了十九年。看看这罐河底的沉积物。','His mother|店主的母亲'],
        ['caretaker','We’ll try a roster for eight weeks. Tuesdays, the laundry goes first. Here’s the rest of your fee.|先试八周轮值，周二让洗衣店优先。给，这是尾款。']],
      gold:90,give:['roster'],record:'The village will revisit the agreement in eight weeks.|村民将在八周后重新议定用水规则。'},
    {at:'pump',needs:['roster','owner'],goal:'Choose a job during the six-week stay|选一份六周留驻期间的工作',
      talk:[['mechanic','They found the red vehicle in a pasture. Full of wet paper. We’re still waiting for a quote on the buggy.|红车在牧场里找到了，塞满湿纸。拖越野车的报价还没来。']],
      options:[{label:'Deliver pump parts · 60 G|送水泵零件 · 60 G',gold:60,give:['partsRun']},
        {label:'Deliver soap · 3 supplies|运送肥皂 · 补给三份',packs:3,give:['soapRun']}],
      after:[['','Two mill hands and a soap seller got the pumps going again. We spent six weeks carrying freight.|两名老工人和一位卖肥皂的姑娘让泵站恢复了运转。我们在河谷跑了六周货运。']],
      car:'r-wolf',give:['pumps'],record:'Pump house reopened · red vehicle recovered|泵房重开 · 找回红狼号'},
    {at:'piano',prior:4,needs:['pumps','honey'],goal:'Meet Jo at the piano|到钢琴旁找乔',
      talk:[['sister','Three cases of honey in Audrey. And the bath arrived. No feet.|奥黛丽有三箱蜂蜜。浴缸到了。没脚。','Card from Sis|姐姐的明信片'],
        ['soldier','I’ve got the first bars of Nell’s tune. One round?|我学会了内尔那首曲子的开头。来一局？'],['hunter','Best of three.|三局两胜。']],
      give:['missingFeet'],record:'The bath made it home without its feet.|浴缸运到了家，还差四只脚。'}
  ],
  coda:'The water ran. Tomorrow someone would still have to clear the ponds.|水又流起来了。明天，还是得有人去清理沉淀池。'
}
