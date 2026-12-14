import {place,cache,encounter} from '../story.mjs'
export default {
title:'The River|河流',region:'Lower river · Rescue Center|河谷下游 · 地球救济中心',ground:'grass',start:[9,27],
  patches:[['water',22,16,3,80],['bridge',22,23,4,1],['stone',36,10,13,10],['rock',9,4,8,5],['trees',15,13,3,4],['sand',29,27,7,4]],
  sites:{
    pipe:place(11,24,'farm','caretaker','Village pipe|村口水管'),
    entry:place(31,20,'lab','soldier-south','Rescue Center|地球救济中心'),
    westKey:place(27,13,null,null,'West terminal|西侧终端','A strip of paper. West terminal · 3.|一条打印纸。西侧终端 · 3。'),
    northKey:place(33,5,null,null,'North terminal|北侧终端','A dot of green beside the north terminal · 7.|北侧终端亮起绿灯 · 7。'),
    eastKey:place(43,9,null,null,'East terminal|东侧终端','Jo reaches through the serving hatch. East terminal · 2.|乔从送餐口伸手过去。东侧终端 · 2。'),
    southKey:place(39,17,null,null,'South terminal|南侧终端','The last digit on this roll is legible. South terminal · 9.|纸卷末端还能看清。南侧终端 · 9。'),
    kitchen:place(43,15,null,'millhand','Staff kitchen|员工厨房'),
    records:place(29,7,null,'diary','3F · Archive|三楼档案室'),
    lift:place(35,13,'gate',null,'Freight lift|货运电梯','Four lights above the doors.|门上有四盏指示灯。'),
    core:place(40,4,null,'noah','Central chamber|中央机房')
  },
  decorate:(c,t,box,f)=>{
    for(const [i,x,y,id] of [[0,27,13,'westKey'],[1,33,5,'northKey'],[2,43,9,'eastKey'],[3,39,17,'southKey']]){
      const col=f[id]?'#93edb9':'#ffc351'
      box(c,x*t+3,y*t-10,20,23,'#29343d');box(c,x*t+5,y*t-8,16,9,col)
      box(c,x*t+7,y*t+5,12,4,'#6e8484');box(c,(34+i*.6)*t,11*t,8,5,col)
    }
  },
  extras:[cache('paper',7,16,'A payment slip. The meter turns even when the tap is closed.|收费单上写着，关水以后，表还在走。'),encounter('gator',31,27,'mutant-alligator',102,16)],
  steps:[
    {at:'pipe',needs:['uriuMark','valleyMap'],prop:'meter',goal:'Check the pipe with Kit|和基特检查村口水表',
      talk:[['mechanic','One coin per can. Yet the meter keeps turning between customers. Dad’s company owns it.|一桶一枚硬币。没人接水的时候水表也在转。这是我爸公司的表。'],
        ['caretaker','Three crews went upstream. Only one came back. They brought a printout with our village next to Monday’s date.|三队人去了上游，只回来一队。他们带回一张纸，村名旁边写着星期一的日期。'],
        ['caretaker','Tell us what happens on Monday. And look out for my son. A little trout sewn on his cap.|帮我们问问星期一会怎样。再留意一下我儿子，他帽子上缝了条小鳟鱼。']],
      give:['mondayJob'],record:'Two tasks · find the crews and ask about Monday.|两件委托 · 寻找失联队员，查明周一的预告。'},
    {at:'entry',needs:['valleyMap'],goal:'Cross the river to the Center|过河，进入救济中心',
      talk:[['soldier','Four terminals feed the freight lift. I’ll look near the kitchens. Take whichever wing you like.|四个终端接到货梯。我去厨房那边。你们从哪侧查起都行。']]},
    {at:'lift',prior:1,goal:'Check four terminals in any order|调查四处终端，次序不限',collect:['westKey','northKey','eastKey','southKey'],
      after:[['','Four green lights. Someone is knocking from the kitchen.|四盏灯全绿了。有人在厨房里敲门。']],give:['liftReady'],record:'Four terminal numbers logged.|四个终端编号已记录。'},
    {at:'kitchen',needs:['liftReady'],goal:'Get the crews out of the staff kitchen|从厨房接出失联队员',
      talk:[['millhand','There are seven of us. The channel flooded. Is my father still waiting at the pipe?|我们七个人都在。来时的通道被淹了。我爸还守着那根水管吗？'],
        ['hunter','He is. Take the service exit. Tell him we’ll be late.|在。走员工通道，告诉他我们会晚些回去。']],
      give:['sevenSafe'],record:'Seven people left safely, including the boy with the trout cap.|七人脱险，包括戴鳟鱼帽的年轻人。'},
    {at:'records',walk:true,needs:['diary','carsSeen'],prop:'diary',goal:'Get out and read the third-floor notebook|下车，阅读三楼的研究记录',
      talk:[['','Noah, seventeen people posed for a photograph with one live trout. Run the figures again with the mills open.|诺亚，十七个人举着一条活鳟鱼合影。请按工厂复产的情况再算一遍。'],
        ['','You’ve left the towns out again. What measures will ensure the survival of life on Earth?|你又一次把城镇排除在外了。怎样才能保证地球上的生命存续？'],
        ['mechanic','A witness downstairs at the hotel. Now a researcher. I want the machine’s own answer.|旅馆有目击者，这里有研究员的记录。我还要听机器自己怎么说。']],
      give:['notebook'],record:'3F · Noah’s model omits the towns.|三楼 · 诺亚的模型漏掉了城镇。'},
    {at:'lift',drive:true,needs:['sevenSafe','notebook'],goal:'Board R-Wolf and descend|驾驶红狼号进入货梯',
      talk:[['','Two shapes wake as the lift opens. The buggy stops against the wall. We go on together in the red vehicle.|电梯门开了，两道身影醒来。越野车撞停在墙边。我们一起乘红车继续。']],
      enemy:['dust-franken',100,15],give:['buggyLost'],take:['buggy'],rest:true},
    {at:'core',prior:5,needs:['mondayJob','notebook'],goal:'Ask Noah about Monday|向诺亚追问星期一的预告',
      talk:[['hunter','What happens to the lower river village on Monday?|星期一，下游村子会怎样？'],
        ['noah','The pumps will close until the river is fit to drink. Eighty-six years.|泵站会关闭，直到河水能饮用。八十六年。'],
        ['soldier','The fish come back in your pictures. Where do the children go?|你的图里鱼回来了。孩子们去哪儿了？'],
        ['','The cars below the hotel begin circling again on the screen.|屏幕上，旅馆下面的汽车又开始打转。'],
        ['mechanic','That was you?|那是你做的？'],['noah','Yes. Even if the mills close today, in thirty-one years the village will need work.|是的。即便今天关停工厂，三十一年后，村民们仍然需要工作。']],
      give:['admission','forecast'],record:'Noah confirmed responsibility. The projection closes the pumps for 86 years.|诺亚承认责任。预测中的泵站停运期为 86 年。'},
    {at:'core',drive:true,needs:['admission','forecast'],goal:'Choose whether to return to the lift|决定是否先回电梯',
      question:'The lift is still open.|电梯门还开着。',
      options:[{label:'Stay with the crew and face Noah|留下来，一起面对诺亚'},
        {label:'Step back and resupply|暂退，整理补给',explore:'Look around. Return to the chamber when ready.|可以继续探索。准备好再回机房。'}],
      enemy:['noah',218,18],after:[['','The eye goes dark. Warm water carries scraps of paper around our ankles. The last photograph shows a rolled-up cuff.|红眼熄灭。温水卷着碎纸漫过脚踝。最后一张照片里露出一截卷起的袖口。'],
        ['postwoman','You’re on the Audrey road. It’s Monday. Are you expecting a parcel?|这里是奥黛丽公路。今天星期一。你在等包裹吗？']],
      car:null,give:['noahDown'],record:'Monday · alive on the Audrey road. Check the village.|星期一 · 醒在奥黛丽公路。得去确认村子的情况。'}
  ],
  coda:'We had stopped the forecast. We still had no idea if water was coming out of the pipe.|我们阻止了那份预告，却还不知道，水管里有没有水。'
}
