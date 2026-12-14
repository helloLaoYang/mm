import {place,cache,encounter} from '../story.mjs'
export default {
title:'The Projectionist|放映员',region:'Canabel · Hell Gate|卡纳贝尔 · 地狱门',start:[10,26],ground:'ash',
  patches:[['trees',7,21,6,3],['trees',18,28,4,3],['sand',19,11,15,7],['rock',31,18,14,3],['rock',1,14,8,4],['ice',31,3,23,5],['water',45,27,6,7]],
  sites:{
    village:place(15,23,'farm','witness','Canabel|卡纳贝尔'),
    well:place(8,27,null,'farmer','West well|西井'),
    gate:place(20,14,'gate','checkpoint-guard','Hell Gate|地狱门'),
    cut:place(14,6,'cave',null,'Dog Hole|犬之穴'),
    hall:{...place(21,5,null,'bad-valdes','Shadow show|灯影戏'),until:'doorsOpen'},
    slope:{...place(10,9,null,'nina','Chalk slope|白垩坡'),until:'delivered'},
    coach:place(28,11,'van','postwoman','Eden coach|伊甸班车')
  },
  decorate:(c,t,box,f)=>{
    for(let i=0;i<110;i++)box(c,(i*113)%1100,(i*59)%250+19*t,3,2,'#d1c7af')
    if(f.savedFamilies){
      box(c,8*t-9,27*t+5,3,12,'#456839')
      box(c,8*t-13,27*t+4,5,5,'#a6d475')
      box(c,8*t-6,27*t+2,5,6,'#a6d475')
    }
    if(!f.doorsOpen){
      c.fillStyle='#ffe6a1';c.beginPath();c.arc(21*t+8,4*t+2,15,0,7);c.fill()
      box(c,21*t,4*t-2,12,9,'#3f3234');box(c,21*t,4*t-10,3,9,'#3f3234');box(c,21*t+5,4*t-10,3,9,'#3f3234')
    }
  },
  extras:[cache('blankets',27,27,'Fresh bedding under a tarpaulin.|篷布下是干净的被褥。'),encounter('machine',36,9,'dust-franken',122,17)],
  steps:[
    {at:'village',drive:true,needs:['escapeMap'],goal:'Pick up the last family in Canabel|开车接卡纳贝尔最后一家人',
      talk:[['witness','Could you take us as far as the well? We can wait for the others there.|能送我们到井边吗？我们可以在那里等其他人。']],give:['passengers']},
    {at:'well',drive:true,needs:['passengers'],goal:'Get everyone to the west well|把大家送到西井',
      talk:[['farmer','A week of ash. And a green shoot this morning. Help me put chairs around it so nobody drives over it.|飘了一周的灰。今早长了棵新芽。帮我用椅子围起来吧，免得车轧着。']],
      take:['passengers'],give:['savedFamilies'],record:'Last family safe · a shoot beside the well|最后一家人已脱险 · 井边长出新芽'},
    {at:'gate',needs:['escapeMap'],drive:true,goal:'Take the survivor’s map to Hell Gate|按幸存者的路图前往地狱门',
      talk:[['mechanic','There’s a chalk cutting to the northwest. I’ll leave the buggy high enough to turn it back around.|西北有道白垩岩切口。越野车就留在能掉头的坡上。']]},
    {at:'cut',prior:2,drive:true,needs:['owner','sealed'],goal:'Drive R-Wolf down the chalk slope|驾驶红狼号下白垩坡',
      talk:[['hunter','I wiped a little patch of red clean. The paint was nearly pink under the dust.|灰尘把车漆盖成了粉色。我用袖子擦出一小块红。']],
      give:['redBelow'],record:'The red vehicle reached the lower slope before Valdes.|见瓦尔德斯前，红车已到坡下。'},
    {at:'hall',walk:true,needs:['redBelow'],goal:'Get out and follow the lamplight|下车，循灯影找到人群',
      talk:[['','A rabbit eats the moon. Two hands, one lamp. The women in the room laugh until they can’t breathe.|兔子正吃掉月亮。两只手，一盏灯。屋里的人笑得喘不过气。'],
        ['bad-valdes','Where did you get the red one?|那辆红车，你们从哪儿弄来的？'],['nina','Outside. Everybody.|出去。大家都出去。'],['soldier','I’ll hold the door for them.|我来把门扶住。']],
      enemy:['bad-valdes',112,13],give:['doorsOpen'],after:[['','The women were already outside when the lamp went out. Valdes did not get up.|灯熄灭时，大家已经到了外面。瓦尔德斯再没站起来。']]},
    {at:'slope',walk:true,needs:['sealed','doorsOpen','wolfLost'],prop:'sealed',goal:'Give Nina the unopened letter|把未拆的信交给妮娜',
      talk:[['nina','Where is he?|他人呢？'],['soldier','He died at the falls. I was with him.|他在瀑布去世了。当时我陪着他。'],
        ['','I gave Nina the envelope. She ran a thumb along the seal, then put it away.|我把信递给妮娜。她沿着封口摸了一遍，把它收好。'],
        ['nina','Berthe can’t read. I drew a duck by her name so she can check she’s on the coach list.|贝尔特不识字。我在她的名字旁画了只鸭子，这样她就知道自己在乘车名单上。']],
      take:['sealed'],give:['delivered'],record:'Nina received the letter. I never read it.|信交到了妮娜手里。我始终没读过它。'},
    {at:'coach',needs:['delivered'],goal:'Send word to Eden first|先给伊甸送信',
      question:'The next passage mentions suicide and loss.|下一段涉及自杀与丧亲。',
      options:[{label:'Read the passage|阅读这段叙述',after:[['','Nina died by suicide that night. The woman who found her asked us to tell Nell first.|那天夜里妮娜自杀离世。发现她的那位女士请我们先通知内尔。'],
        ['soldier','I thought I’d have a whole evening to ask Wolf my questions. I might have liked her too.|我以为能有一整晚问红狼那些问题。说不定我也会喜欢她。']]},
        {label:'Skip to the morning coach|跳到次日班车',after:[['','After losing Nina, we sent the news to her friends in Eden.|妮娜离世后，我们把消息告诉了她在伊甸的朋友。']]}],
      after:[['postwoman','The message for Nell leaves first. We have a place on the coach for everyone.|给内尔的信先走。班车能坐下所有人。']],
      give:['edenFirst','ninaLost'],record:'Eden was notified before the office.|先告知伊甸，再报告事务所。'}
  ],
  coda:'On the slope, a small light moved over the ground. Two women were looking for a missing shoe.|坡上有一小圈灯光在移动。两个女人正在找一只丢失的鞋。'
}
