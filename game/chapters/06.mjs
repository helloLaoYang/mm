import {place,cache,encounter} from '../story.mjs'
export default {
title:'The Long Haul|漫长的归途',region:'Santa Poco · Rado|圣波科 · 拉多',start:[9,9],mood:'night',ground:'sand',
  patches:[['grass',30,24,17,11],['trees',22,29,5,3],['water',37,0,11,8],['rock',4,16,5,4],['rock',23,11,5,6]],
  sites:{
    freight:place(12,7,'inn','postwoman','Santa Poco · Freight|圣波科货运站'),
    stop:place(19,20,'gate','checkpoint-guard','Overnight stop|夜间中转站'),
    clinic:place(29,19,'farm','dr-minch','Minch’s clinic|明奇诊所'),
    home:place(36,24,'garage','father','Rado Garage|拉多修理铺'),
    office:place(32,12,'inn','hunter-office-agent','Hunter Office|猎人事务所'),
    coach:place(39,16,null,'witness','Coach stop|长途车站')
  },
  decorate:(c,t,box)=>{
    for(const [x,y] of [[10,8],[18,20],[27,19],[34,24],[37,16]]){
      const cx=x*t,cy=y*t
      box(c,cx,cy-32,3,34,'#41354b')
      for(let r=5;r>0;r--)box(c,cx-r*3,cy-27-r*3,6*r,6*r,'#ffd36d21')
      box(c,cx-1,cy-31,6,7,'#ffed8b')
    }
  },
  extras:[cache('tin',4,26,'An empty biscuit tin, warm from the engine.|一只空饼干盒，还带着引擎的余温。'),encounter('hopper',35,9,'cannon-hopper',60,10)],
  steps:[
    {at:'freight',drive:true,needs:['wolfLost','owner','buggy'],goal:'Arrange the convoy in Santa Poco|在圣波科安排返程',
      talk:[['postwoman','I’ll send Mosquito west with the next freight crew. Which one of you can drive the red one?|蚊式交给下一班西行货车。红车你们谁开？']],
      options:[{label:'Trust Kit with the red vehicle|让基特驾驶红车',after:[['hunter','He was the only one whose hands held still. Jo stayed with Wolf. I took the buggy.|只有他的手没有发抖。乔守着红狼。我开越野车。']]},
        {label:'Hand the dealer the keys|把钥匙交给车商',retry:'Wolf gave it to me. Whoever drives it, the keys come back with us.|红狼把它交给了我。无论谁开，钥匙都得跟我们回家。'}],
      driver:1,give:['kitDrove'],record:'I own the red vehicle. Kit drives it home.|红车由我保管，基特负责开回家。'},
    {at:'stop',needs:['wolfLost'],drive:true,goal:'Leave a notice with the drivers|给过往司机留下寻人启事',
      talk:[['hunter','Nina. Traveling projectionist. Taken on the Santa Poco road. Send word to our garage in Rado.|妮娜，巡回放映员。在圣波科公路上失踪。有消息请寄到拉多镇修理铺。']],
      give:['notice']},
    {at:'clinic',needs:['wolfLost'],walk:true,goal:'Take Wolf to Dr. Minch|步行去找明奇博士',
      talk:[['','The first time he sent for his glasses. The second time he stood with them in his hand.|头一回他叫人去取眼镜。第二回，他把眼镜攥在手里，站了很久。'],
        ['hunter','You brought Kit back. And me. Why not him?|你救活了基特，也救活过我。为什么他不行？'],
        ['dr-minch','I wish you knew how often I ask myself that.|要是你知道我问过自己多少次就好了。']],
      give:['minchTried'],driver:0,record:'Minch tried twice. Wolf is gone.|明奇试了两次。红狼没能回来。'},
    {at:'home',needs:['cabClue'],prop:'sealed',goal:'Open the stuck cab door with Dad|和父亲打开卡住的车门',
      talk:[['father','Lift, then pull. There’s a pocket beside the seat.|先抬起来，再拉。座位旁边有个袋子。'],['','A blue envelope. “Nina, care of the picture house, Eden.” On a scrap he tried three spellings of projectionist.|一封蓝信，写着「伊甸放映室，妮娜收」。旁边的纸片上，他试着拼了三遍“放映员”。']],
      take:['cabClue'],give:['letterFound','sealed'],record:'Blue envelope recovered · seal intact|蓝信封已找到 · 封口完好'},
    {at:'office',needs:['gallery','minchTried'],goal:'Correct the newspaper report|更正猎人事务所的报道',
      talk:[['hunter-office-agent','The new hunter won the red vehicle in a duel. What’s wrong with that headline?|「新人猎手决斗赢得红车」。标题哪里不对？']],
      question:'What did you hear at the falls?|瀑布那里，你亲耳听到了什么？',
      options:[{label:'The woman called herself Nina.|那女人自称妮娜。',retry:'I struck that line out. I never heard her speak.|我划掉了这行字。我没听见她开口。'},
        {label:'Wolf called out Nina’s name.|是红狼喊了妮娜的名字。',after:[['hunter','He left me the vehicle. Print every word. I’ll wait.|车是他托付给我的。一字不漏地印出来。我就在这儿等。']]}],
      give:['corrected'],record:'Witness report corrected. The stranger remains unnamed.|更正了证词，陌生人身份仍然不明。'},
    {at:'coach',prior:2,needs:['notice','promise','sealed'],goal:'Meet the traveler from the west|去车站见西边来的旅人',
      talk:[['soldier','I wrote to Nell after we buried him. I kept my promise.|安葬了他之后，我给内尔写了信。我答应过她。'],
        ['witness','I escaped from beyond Hell Gate. A woman there makes pictures move on the wall with her hands. I can draw you the road.|我从地狱门那头逃出来。那儿有个女人，用双手就能让墙上的影子动起来。我可以画张路图。']],
      give:['escapeMap','nellNotified'],record:'A survivor drew the road beyond Hell Gate.|幸存者画出了地狱门以北的路。'}
  ],
  coda:'Dad washed the red vehicle. In the morning light it looked exactly like the picture on the office wall.|父亲洗干净了红车。晨光里，它和事务所墙上的画一模一样。'
}
