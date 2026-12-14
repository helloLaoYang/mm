import {place,cache,encounter} from '../story.mjs'
export default {
title:'Best of Three|三局两胜',region:'Audrey · Port Slum|奥黛丽 · 海港',ground:'sand',start:[7,25],
  patches:[['water',47,20,11,18],['water',32,32,15,6],['grass',14,9,12,7],['trees',8,5,6,4],['rock',3,17,6,5],['rock',24,17,5,3],['grass',32,12,6,8]],
  sites:{
    depot:place(13,22,'garage','garage-assistant','Coastal Factory|海岸工厂'),
    line:place(15,13,'gate','postwoman','Mail convoy|邮车队'),
    bar:place(25,8,'inn','soldier-south','Audrey · Post box|奥黛丽邮筒'),
    desk:place(30,10,null,'red-wolf','Counter|吧台'),
    lot:place(34,21,'garage','dealer','Port Slum|海港旧车场')
  },
  decorate:(c,t,box)=>{
    for(let i=0;i<7;i++){
      box(c,35*t+i*19,21*t,18,38,'#674835')
      box(c,35*t+i*19,21*t,17,35,'#c29159')
      box(c,35*t+i*19+2,21*t+3,2,2,'#553323')
    }
    box(c,26*t,8*t,11,18,'#692d2a');box(c,26*t,8*t,10,13,'#ca4b30');box(c,26*t+2,8*t+3,6,2,'#231f20')
  },
  extras:[encounter('bee',22,25,'patrol-bee',35,8),cache('bell',39,5,'A scratched postcard. A girl has drawn gulls on the back.|一张刮花的明信片，背面画着几只海鸥。')],
  steps:[
    {at:'depot',needs:['recovered'],goal:'Exchange the rental at the factory|在海岸工厂还掉租车',
      talk:[['garage-assistant','Rental returned. You hauled the buggy out yourselves, so keep it.|租车收到了。越野车是你们自己拖出来的，归你们。'],
        ['mechanic','I can eat a peach with both hands in this one.|坐这辆车，我可以腾出两只手吃桃子。']],
      give:['buggy'],record:'Two vehicles · Mosquito and the buggy|两辆车 · 蚊式和越野车'},
    {at:'line',needs:['recovered'],drive:true,goal:'Take the mail route north|随邮车队北上',
      talk:[['postwoman','Seven vehicles. One tin of mail. You two stay in line this time.|七辆车，一盒信。你们俩这次跟紧了。']],
      options:[{label:'Try the old road alone|独自走上次的路',retry:'Kit taps the tow receipt folded in his pocket.|基特拍了拍口袋里那张折好的拖车收据。'},
        {label:'Ride with the post|随车队护送邮件'}],
      enemy:['cannon-hopper',74,11],give:['convoy'],record:'Seven vehicles made the last collection.|七辆车赶上了最后一班收信。'},
    {at:'bar',needs:['recovered'],walk:true,goal:'Get out by the post box|下车走到邮筒旁',
      talk:[['soldier','Caesar can keep the letter box. I only want the hole.|凯撒要邮筒，给他就是。我只要上面那道缝。'],
        ['hunter','I got between Kit and three pairs of boots. I woke under the table. Wolf was in the doorway.|我挡在基特和三双靴子之间。再睁眼时我在桌下，红狼站在门口。']]},
    {at:'desk',prior:2,goal:'Witness the wager|见证吧台边的赌约',
      talk:[['soldier','One round. Beat me and I’ll buy you dinner.|扳一局手腕。赢了我请你吃饭。'],['','By the time the cook came back with the salt, her knuckles were against the counter.|厨师拿着盐回来的时候，她的手背已经贴在了吧台上。'],
        ['soldier','Best of three! Wait, the mail!|三局两胜！等等，我的信！'],['','The letter went out. So did Wolf. The bill stayed.|信寄走了，红狼也走了，饭钱倒是留下了。'],
        ['soldier','Jo. That was my last week’s pay for my brother’s bees. I’m coming with you. I still want another round.|我叫乔，信里是给弟弟养蜂的工钱。我跟你们走。还欠我一局呢。']],
      team:3,give:['wager','honey'],record:'Jo joined · one arm-wrestling match unfinished|乔加入 · 一场没比完的腕力赛'},
    {at:'lot',needs:['wager'],goal:'Visit the dealer at Port Slum|去海港的旧车场',
      talk:[['dealer','You like the one with the brass bell? A man just paid for it in rolls of coins.|喜欢挂铜铃的那辆？刚有个人拿一卷卷硬币把它买走了。']],
      question:'What is pinned over the wanted poster?|通缉令上盖着什么？',
      options:[{label:'Lift the laundry bill|揭开洗衣单',after:[['hunter','Gomez. You hid his face?|戈麦斯。你故意把他的脸盖住了？'],['dealer','Last year he took my brother’s vehicle. My brother still needs a stick. Today he paid.|去年他抢走我弟弟的车。弟弟到现在还得拄拐。今天他付钱了。']]},
        {label:'Listen at the gate|到门口听一听',retry:'A polite little ting. The bill on the wall flaps in the same breeze.|轻轻一声叮。墙上那张单子也被风吹了起来。'}],
      give:['bell','buyer'],record:'Gomez bought the vehicle with the brass bell.|戈麦斯买走了挂铜铃的车。'}
  ],
  coda:'I woke twice to the little bell that night. Both times it was a cup knocking against the buggy.|那晚我被铃声惊醒了两次。两次都是杯子在敲越野车的侧板。'
}
