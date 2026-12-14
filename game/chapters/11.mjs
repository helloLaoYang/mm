import {place,cache,encounter} from '../story.mjs'
export default {
title:'The Way Back|回家的路',region:'Ferry · School · Home|渡口 · 学校 · 家',start:[33,7],
  patches:[['water',29,7,20,3],['bridge',31,7,3,4],['rock',10,6,7,5],['sand',26,22,12,9],['field',14,16,3,2],['trees',42,26,6,5],['trees',5,16,4,3]],
  sites:{
    boat:place(33,7,'ferry','ferryman','Ferry board|渡口告示牌'),
    bus:place(32,12,'van','soldier-south','Coach for Eden|伊甸班车'),
    school:place(30,19,'farm','pip','Pobre Ople School|波布学校'),
    estate:place(25,25,'inn','mechanic-south','Uriu estate|乌留宅邸'),
    bend:place(15,22,null,null,'Last hill|最后的山丘'),
    garage:place(9,26,'garage','father','Rado Garage|拉多修理铺'),
    board:place(13,27,null,'sister','Freight board|回程货板'),
    post:place(16,13,'gate','postwoman','Mail pickup|邮件取件处')
  },
  decorate:(c,t,box,f)=>{
    const start=5*t
    box(c,start,26*t,4*t,1,'#3b494f')
    for(let i=0;i<4;i++){
      box(c,start+i*24,26*t+1,17,18,'#b6cbc5')
      box(c,start+i*24,26*t+1,16,15,'#fffae1')
    }
    if(f.installed)for(const i of [0,1]){
      box(c,8*t+8+i*46,24*t+6,10,12,'#224e6d')
      box(c,8*t+9+i*46,24*t+7,8,9,'#8fdded')
    }
  },
  extras:[cache('plum',37,18,'Someone has left a plum on the statue’s boot.|有人把一颗梅子放在雕像的靴尖上。'),encounter('return',18,12,'patrol-bee',66,12)],
  detour:[
    {at:'post',drive:true,goal:'One more run · collect the mail|再跑一趟 · 开车取邮件',
      talk:[['postwoman','A light load. Take this parcel to the school.|这趟轻松。给学校捎个包裹。']],give:['mailbag']},
    {at:'school',needs:['mailbag'],goal:'Deliver the parcel to Pip|把包裹交给皮普',
      talk:[['pip','Chalk! We used up the last piece on your river.|粉笔！最后一根用来画你的河了。']],
      take:['mailbag'],give:['lastJob'],gold:60,record:'A last delivery to the school · 60 G|又给学校送了一趟货 · 60 G'}
  ],
  steps:[
    {at:'boat',needs:['posted','pumps'],prop:'comb',goal:'Read the pencil reply at the ferry|看渡口的铅笔留言',
      talk:[['','“A woman in a pear-print dress was taking in washing. Try the house with the yellow steps.” Beneath it, a familiar “Thank you.”|「穿梨花纹裙子的女人曾在东岸接洗衣的活。去找黄台阶的房子。」下方是熟悉的字迹：「谢谢。」'],
        ['hunter','Someone drew a gap between the ferry mascot’s two front teeth.|有人在渡船公司那张太阳笑脸的门牙之间，画了个缺口。']],
      give:['reply'],record:'A possible lead at the yellow steps. No confirmed reunion.|黄台阶旁有线索，尚无团圆的确证。'},
    {at:'bus',needs:['meterCargo','cinema','edenFirst'],goal:'See Jo off to Eden|送乔上回伊甸的班车',
      talk:[['soldier','Nell found somebody to mend the projector. Five women from the shelter are coming to the show.|内尔找到了能修放映机的人。那边有五位姑娘要来看首场。'],
        ['hunter','Which way will you run it?|正着放还是倒着放？'],['soldier','Twice.|放两遍。'],
        ['','Kit was looking under the bench for his meter when the ferry left with him still aboard.|船开回去时，基特还在长椅底下找那块水表。']],
      team:1,give:['joShow'],record:'Jo heads to Eden. Kit travels home with the meter.|乔去了伊甸。基特带着水表回家。'},
    {at:'school',walk:true,needs:['receipt'],prop:'mapPaper',goal:'Settle Pip’s question at the school|下车，回答皮普当年的问题',
      talk:[['','A statue stood in the schoolyard. I recognized my ears before I recognized my face.|学校门前立了座雕像。我先认出了自己的耳朵，才认出自己的脸。'],['pip','You’re late. Two drivers, one hill, opposite banks. Where do I draw it?|你迟到了。两位司机，一座山，河的两边。到底画在哪儿？']],
      options:[{label:'Erase one driver’s account|擦掉一位司机的记录',retry:'Pip grips the chalk. “One of them is my dad.”|皮普攥着粉笔。「其中一个人是我爸爸。」'},
        {label:'Draw the bend in the river|画出河道拐弯的地方',after:[['pip','Both of them told the truth! Take this copy of my map.|两个人说的都是真的！这份地图送你。']]}],
      give:['hillMap'],record:'The river bends around the hill. Both drivers were right.|河道绕过山丘，两位司机都没说错。'},
    {at:'estate',needs:['joShow','missingFeet','meterCargo'],prop:'paw',goal:'Meet Kit at the Uriu house|到乌留家见基特',
      talk:[['mechanic','The meter and the bills are on the table. I asked Dad to give me the part of the business that loses money. The whole valley.|水表和账单都摆上桌了。我跟父亲要了最赔钱的生意。整条河谷。'],
        ['mechanic','Four brass lion feet for your sister. How are you fixed for Thursdays?|给你姐姐，四只黄铜狮爪脚。你每周四有空吗？']],
      take:['meterCargo'],give:['feetFound','feetCargo','thursdays'],record:'Kit kept the meter. Four brass feet for home.|基特留下了水表。我带回四只黄铜脚。'},
    {at:'bend',drive:true,needs:['glassCargo','feetCargo'],prop:'panes',goal:'Check the cargo on the hill above Rado|开车到拉多镇外的山坡，检查货物',
      talk:[['hunter','Two good panes of blue glass. One good offer of work. Enough money to turn around. The garage doors were open.|两片完好的蓝玻璃。一份不错的工作邀约。钱够我随时掉头。山下的车库大门开着。']],
      give:['homeHill']},
    {at:'garage',walk:true,needs:['homeHill'],goal:'Talk to Dad at the garage|下车，和车库里的父亲谈谈',
      talk:[['father','Still pulls left?|还往左偏吗？'],['hunter','Other one.|偏的是另一辆。'],['father','Ah. I’ll put more rice on.|哦。那我去多煮点饭。']],
      question:'What do you want to tell him?|你想对父亲说什么？',
      options:[{label:'I’m done hunting. I want to come home.|我不当猎人了。我想回家。'},
        {label:'I’ll take one more delivery first.|我想先再跑一趟货。',job:true}],
      after:[['father','You once said you’d sooner die out there. Did you mean it?|你说过宁愿死在外头。那是真心话吗？'],['hunter','For about a minute, I think I did.|我想，大概有一分钟是真的。'],
        ['father','Long minute.|好长的一分钟。'],['','We fitted the blue panes above the stairs. For one hour each morning you could look down into the sea.|我们给楼梯上的两扇窗装了蓝玻璃。每天早晨有一个小时，站在那里就能俯瞰大海。']],
      take:['glassCargo','feetCargo'],give:['retired','installed'],record:'Home by choice. The blue panes went upstairs.|自己选择回家。蓝玻璃装在楼梯上方。'},
    {at:'board',needs:['retired','thursdays'],goal:'Take the Thursday passenger card|去取周四的乘车单',
      talk:[['','“One passenger. Uriu house to Rado, Thursday evening. Knows the way. Can pay half the fare.”|「乘客一人。周四傍晚，乌留宅到拉多镇。认路。可付一半车费。」'],
        ['sister','Dad’s taking the coach there this afternoon. Far as I can tell, he just wants a ride home with you.|爸今天下午自己先坐班车过去。我看啊，他就是想坐你的车回来。'],
        ['hunter','On the back, where we put the price, he’d drawn two bowls of noodles.|单子背面，写运费的地方，他画了两碗面。']],
      options:[{label:'Borrow Sis’s pencil. Draw a third.|借姐姐的铅笔，再添一碗。'}],
      after:[['','Three bowls. One for each of us.|三碗面。一人一碗。']],give:['bowls'],record:'Thursday evening · three bowls|周四傍晚 · 三碗面'}
  ],
  coda:'Dad rode home with me on Thursday. There was a blank card on the board the next morning.|星期四傍晚，父亲坐我的车回了家。第二天早上，货板上又有了一张空白卡片。'
}
