import {place,cache,encounter} from '../story.mjs'
export default {
title:'Morina’s Letter|莫莉娜的信',region:'Freeza · Yuge ferry|弗里扎 · 由格渡口',start:[35,23],
  ground:'ice',patches:[['water',23,15,3,130],['water',1,31,13,6],['grass',10,17,11,14],['rock',44,4,5,5],['trees',8,11,4,3],['bridge',23,10,3,1,'crossed']],
  sites:{
    freeza:place(38,19,'inn','records-clerk','Freeza|弗里扎'),
    lift:place(34,11,null,'morina','Service lift|货梯'),
    corona:{...place(28,10,'tower','tsumaku','Corona Building|科罗纳大楼'),until:'crossed'},
    hall:place(14,6,'inn','nana','Il Migra · Music hall|伊尔镇歌厅'),
    yuge:place(10,17,'farm','witness','Yuge|由格'),
    ferry:place(8,25,'ferry','ferryman','Ferry landing|渡口')
  },
  decorate:(c,t,box,f)=>{
    if(f.crossed){
      for(let i=0;i<8;i++){
        const x=(20+i)*t
        box(c,x,9*t,t-2,t*3,'#696664')
        box(c,x+2,9*t+2,t-6,t*3-4,'#61868a')
        box(c,x+4,9*t+4,4,t*3-9,'#aac8bc')
        box(c,x,10*t+3,t,4,'#342f35')
      }
    }
    for(let i=0;i<5;i++)box(c,5*t+i*12,26*t,11,24,'#b68856')
  },
  extras:[cache('comb',17,26,'A ferry timetable with a green star penciled in.|船期表上画着一颗绿星。'),encounter('mammoth',42,13,'mammoth-tank',102,15)],
  steps:[
    {at:'freeza',goal:'Ask for news in Freeza|去弗里扎打听消息',
      talk:[['records-clerk','Tsumaku’s wife ran off with a circus. Three gold to see the empty lot!|茨马克的妻子跟马戏团跑了。想参观空地？三个金币！'],['soldier','Did anybody actually see her? Let’s try the service lift.|有人亲眼见过她吗？先去找货梯。']]},
    {at:'lift',goal:'Gain the girl’s trust|让货梯里的女孩相信你',
      talk:[['morina','Are you here to take back the things Dad borrowed?|你们来拿回爸爸借的东西吗？']],
      options:[{label:'Demand her father’s address|追问她父亲的下落',retry:'The grille shuts. Kit is still examining the lift.|栅门关上了。基特还在研究那部电梯。'},
        {label:'Ask how she got the lift working|请教她如何启动货梯',after:[['morina','You hold this down. See? Can you get Dad off the roof? He’s remembered about heights.|一直按着这里。看见没？能把爸爸从楼顶接下来吗？他刚想起来自己恐高。']]}],
      give:['trust']},
    {at:'corona',needs:['trust'],goal:'Help Tsumaku down from the roof|接茨马克下楼',
      talk:[['soldier','Eggs, toast, three kinds of jam. All waiting downstairs. Keep looking at me.|煎蛋、面包、三种果酱。都在楼下等你呢。眼睛看着我。'],
        ['','From a safe distance we watched the tower bow across the gap. Morina stepped from window to window over the sky.|我们远远看着大楼向对岸鞠了一躬。莫莉娜踩着窗户，在天空上蹦蹦跳跳。']],
      give:['crossed'],record:'The fallen tower spans the gorge.|倒下的大楼接通了两岸。'},
    {at:'lift',needs:['crossed'],goal:'Write six copies with Morina|和莫莉娜抄六封信',
      talk:[['morina','Mum, we got across. I lost the blue comb. Now you’ll know it’s me. Leave word at the ferry.|妈妈，我们过来啦。我弄丢了蓝梳子。这样你就知道是我了。在渡口给我们留个信吧。'],
        ['tsumaku','Leave the last line for me. “I’ve got your comb.”|最后一行让我写。「你的梳子在我这里。」']],
      give:['copies'],record:'Six letters · last copy for the ferry|六封寻人信 · 最后一封留给渡口'},
    {at:'hall',needs:['copies'],goal:'Cross the fallen tower to Il Migra|过倒楼，去伊尔镇贴信',
      talk:[['nana','What’s her name?|她叫什么？'],['hunter','We’d written six copies. None of us knew her name.|我们抄了六份。竟不知道她的名字。'],
        ['nana','A man asked if I could pass for a woman from Eden. I can tell you who took the ferry. They’re holding the family in Yuge.|有人问我能不能装成伊甸的女人。我知道谁占了渡船。他们把船夫一家关在由格。']],
      give:['rumor'],record:'Nana knows about Yuge. The stranger is unidentified.|娜娜知道由格的事。陌生女子身份不明。'},
    {at:'yuge',goal:'Rally the families at Yuge|召集由格的街坊',
      talk:[['witness','Ring once for one family. Twice for everybody.|敲一下，只叫一家人。敲两下，让所有人都来。']],
      options:[{label:'Ring twice|敲两下',after:[['soldier','Listen. A hundred doors opening.|听听。一百扇门都开了。']]},{label:'Ring once|敲一下',retry:'One frightened family waits for the rest.|一家人恐惧地望着街上，等其他人出来。'}],
      give:['freeFerry']},
    {at:'ferry',drive:true,needs:['copies','freeFerry'],goal:'Post the final copy and board|在渡口贴上最后一封信，开车上船',
      talk:[['ferryman','Pin it under the fare board. I’ll tie a pencil alongside.|钉在票价牌下面吧。我在旁边系支铅笔。'],['','A man carrying canaries stopped to read as we drew away.|船离岸时，一个拎着金丝雀笼子的人停下来读信。']],
      give:['posted'],take:['copies'],record:'Morina’s letter posted at the ferry.|莫莉娜的信已留在渡口。'}
  ],
  coda:'One sheet stayed on the bank, with a pencil on a string. We would see it again in the frost.|一张纸，一支系着绳子的铅笔。下次见它时，船舷已经结霜。'
}
