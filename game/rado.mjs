// Each rectangle describes inclusive walkable cells on the illustrated floor.
const door=(x,y,name,to,at,span=[x,x])=>({x,y,name,to,at,span})
const person=(x,y,actor,name,hint,service)=>({x,y,actor,name,hint,service})
const desk=(x,y,name,service)=>({x,y,name,service})
const street=(x,y)=>door(10,9,'Rado · street|拉多街道','town',[x,y],[9,10])
const aisle=[[1,4,18,8],[9,9,10,9]]
function room(region,sheet,panel,sites,walk=aisle,vehicles=false){
  return {region,sheet,panel,sites,walk,vehicles,width:20,height:11,extras:[]}
}
export const zones={
  town:{
    region:'Rado|拉多镇',sheet:'streets',vehicles:true,
    walk:[[3,9,43,9],[4,10,43,10],[6,8,44,8],[7,6,10,8],[7,4,10,6],[20,5,21,8],[29,5,30,8],[37,6,38,8],
      [13,11,15,22],[26,11,37,21],[28,11,39,13],[5,16,12,17],[1,18,5,18],[5,18,5,23],
      [4,23,40,26],[6,27,39,27],[15,28,26,29],[17,22,26,22],[27,22,38,22]],
    solid:[[13,8,14,8],[22,8,22,8],[26,15,26,21],[34,26,34,27],[12,26,12,27],[6,10,7,10]],
    sites:{
      garage:door(20,22,'Garage|修理铺','dock',[10,8],[18,22]),
      board:person(25,22,'sister','Return loads|回程货板','I left a nail free. Put up a card of your own, sometime.|我留了颗空钉子。哪天也挂张你自己的单子吧。'),
      supplies:door(9,16,'Outfitters|装备道具店','store',[10,8]),
      office:door(9,23,'Hunter Office|猎人事务所','office',[10,8]),
      pub:door(16,8,'Bar|酒馆','pub',[10,8]),
      inn:door(26,8,'Inn|旅馆','inn',[10,8]),
      transfer:person(34,8,'checkpoint-guard','Transit station|时空隧道','Arrivals only. Last man through came out with both boots on one foot.|这里只许出。上个传过来的家伙，两只靴子都穿在一只脚上。'),
      lab:door(42,8,'Minch Laboratory|明奇研究所','lab',[10,8]),
      grower:person(5,16,'produce-merchant','Market gardener|菜农','I sold two buns to a boy going south. He came back with blue fur on his trousers.|往南走的小伙子买了俩肉包。回来时裤子上粘满了蓝毛。'),
      child:person(36,16,'pip','Pond boy|池边的孩子','You can see two suns from this bank. Throw a pebble and there are hundreds.|这儿有两个太阳。扔颗石子，就有几百个。'),
      driver:person(14,25,'postwoman','Mail driver|邮车领队','We take passengers on the freight runs. The road map has all the stops.|跑货运也捎人。行车地图上印着各站的名字。'),
      traveler:person(21,10,'witness','Old traveler|老旅人','West of the workshop, you can leave a record of your travels. They still have mine.|修理铺西边能存行车记录。我那份还在呢。'),
      road:door(20,29,'Southern basin|南部盆地','world',[22,15],[15,26])
    },extras:[]
  },
  loft:room('Garage · home upstairs|修理铺 · 二楼的家','rooms',0,{
    stairs:door(4,8,'Downstairs|下楼','dock',[3,7]),
    sis:person(15,5,'sister','Sis|姐姐','Your pillow is still here. I washed the cover.|枕头还在。枕套我刚洗过。','sleep'),
    cabinet:person(17,4,null,'Wardrobe|衣柜','Three clean shirts. Dad has mended the cuffs with blue thread.|三件洗净的衬衫。父亲用蓝线缝好了袖口。'),
    table:{x:10,y:7,name:'Family table|饭桌',scene:{
      talk:[['','The tea has gone cold. Nobody has put the third bowl away.|茶凉了。第三只碗还留在原处。']],
      question:'A key hangs under the table.|桌底下挂着一把钥匙。',
      options:[{label:'Leave the key on its hook|把钥匙留在钩子上',explore:'The door downstairs is open.|楼下的门开着。'},
        {label:'Take the morning shift. Stay in Rado.|接下早班，留在拉多。',homecoming:true,
          after:[['hunter','I could open up tomorrow.|明早我来开门吧。'],['father','Six sharp.|六点整。'],
            ['sister','Five to six. He likes the kettle boiling when he gets here.|五点五十五。他来的时候，喜欢听见水开。']]}]
    }}
  },[[1,4,6,6],[7,4,12,4],[13,4,18,6],[4,7,18,9]]),
  dock:room('Garage · service bay|修理铺 · 一楼','bay',0,{
    upstairs:door(2,7,'Home · upstairs|家 · 二楼','loft',[5,8]),
    home:person(6,5,'father','Dad|父亲','Run it up the ramp. You’re blocking the light.|开上来吧。你挡着光了。','repair'),
    pump:person(13,4,'garage-assistant','Full service|补给柜台','The gauge tells you what you need.|看表就知道缺多少。','service'),
    trunk:desk(15,4,'Storage|寄存箱','stash'),
    check:desk(7,4,'Level checker|等级检测器','level'),
    annex:door(18,6,'Parking shed|东侧停车库','parking',[10,8]),
    street:door(10,9,'Rado · street|拉多街道','town',[20,23],[7,12])
  },[[3,4,18,8],[2,7,2,8],[7,9,12,9]],true),
  parking:room('Parking shed|停车库','depths',0,{
    return:door(10,9,'Service bay|修理铺','dock',[17,6],[8,11]),
    rental:person(9,3,'dealer','Rental clerk|租车员','The relief fleet is for stranded drivers. These bays are numbered in pairs.|救援车只借给抛锚的司机。车位一排两个。','rental')
  },[[2,3,17,8],[8,9,11,9]],true),
  store:room('Outfitters|装备道具店','rooms',2,{
    gear:person(5,4,'dealer','Work clothes|个人装备','Double seams. Try the pockets.|双线缝的。试试口袋。','gear'),
    goods:person(14,4,'produce-merchant','Provisions|道具柜台','I buy back sealed packs too.|没拆封的补给我也收。','goods'),
    shopper:person(3,7,'farmer','Shopper|顾客','A bun on the way down, a bun on the way back. That used to be enough.|去时一个包子，回时一个。以前这样就够了。'),
    street:street(9,17)
  }),
  office:room('Hunter Office|猎人事务所','rooms',3,{
    memory:desk(3,4,'Memory Center|记录中心','save'),
    counter:person(10,4,'hunter-office-agent','Bounty desk|赏金柜台','The Salmonella Gang left prints near North Cave. Six hundred gold for the lot. The southern flags belong to a different story.|水怪一家在北洞附近留了脚印，一家子共六百金。南洞的白旗是另一回事。'),
    vending:desk(17,4,'Vending machine|自动售货机','kiosk'),
    rookie:{...person(6,7,'witness','Rookie|新人','The man on that poster? He’s upstairs in the rankings and halfway through an egg at the bar.|画像上那人？榜上第一。现在大概还在酒馆剥鸡蛋。'),
      afterFlag:'rescued',later:'The man from the poster left. The cook kept his glass.|画里那人走了。厨师留下了他的杯子。'},
    street:street(9,24)
  }),
  pub:room('Rado · bar|拉多酒馆','annex',0,{
    inn:{...person(6,4,'red-wolf','Traveler in red|红衣旅人','The glass wins. The egg’s all yours.|杯子赢了。鸡蛋归你。'),until:'rescued'},
    host:person(2,4,'innkeeper','Bartender|酒保','A man goes into South Cave with a white shirt, out with no sleeves. Ask me how I know.|有人穿白衬衫进南洞，出来没了袖子。你猜我是怎么知道的。'),
    regular:person(16,4,'millhand','Regular|常客','Hear the plates rattle? The doctor across the road just switched on his machine.|听见盘子响了？街那头的博士又开机器了。'),
    street:street(16,9)
  },[...aisle,[10,3,14,3]]),
  inn:room('Rado · inn|拉多旅馆','annex',1,{
    desk:person(4,4,'innkeeper','Rooms|住宿','Breakfast is at six. The bath is always hot.|六点早饭。热水随时都有。','lodge'),
    massage:person(16,5,'caretaker','Massage|按摩','Take a seat. Put your feet up.|坐吧，把腿抬起来。','massage'),
    guest:person(12,7,'farmer','Guest|房客','I paid for a window. My room looks out on somebody else’s window.|我加钱要了扇窗。窗外是别人的窗。'),
    street:street(26,9)
  }),
  lab:room('Minch Laboratory|明奇研究所','annex',2,{
    doc:person(12,5,'dr-minch','Dr. Minch|明奇博士','You walked in here? How inconvenient. Sit down while I count your heartbeats.|自己走进来的？真不巧。坐下，我数数你的心跳。','clinic'),
    log:person(5,4,null,'Register|登记簿','Every page begins with the same question. Who brought you home?|每页开头都问着同一个问题。谁把你送回来的？'),
    street:street(42,9)
  }),
  cave:room('South Cave · white flags|南洞 · 白旗坡','annex',3,{
    lip:door(10,4,'Old incline|旧坡道','hollow',[10,9],[9,10]),
    cloth:person(6,5,null,'White flag|小白旗','A shirt cuff, tied in a careful square knot. The next scrap is farther in.|一截衬衫袖口，结打得方方正正。往里还有一片。'),
    out:door(10,9,'Daylight|洞口','world',[27,27],[9,10])
  },[[2,5,17,8],[9,4,10,4],[9,9,10,9]],true),
  hollow:room('South Cave · lower gallery|南洞 · 下层','depths',1,{
    south:{...person(14,4,'bionic-pochi','Yellow fender|黄色挡泥板','Only a hollow in the dust remains.|尘土里只剩下一道印子。'),until:'rescued'},
    ramp:door(10,10,'White flags|白旗坡','cave',[10,5],[9,10])
  },[[13,3,17,3],[11,4,18,6],[3,4,5,4],[2,5,4,6],[3,7,15,7],[4,8,12,8],[8,9,10,9],[9,10,10,10]],true)
}
// Feet stop at the near edge of furniture. The tile in front remains available for talking.
zones.loft.solid=[[1,4,2,4],[4,4,6,4],[4,7,4,7]]
zones.dock.solid=[[16,4,16,4]]
zones.inn.solid=[[1,4,5,4],[17,4,18,4],[18,5,18,7]]
zones.pub.solid=[[2,4,8,4],[1,7,1,8]]
zones.lab.solid=[[17,4,18,4]]
zones.town.sites.child.stroll=[-1,-1,-1,1,1,1]
zones.town.sites.driver.stroll=[1,1,-1,-1]
zones.town.sites.traveler.stroll=[-1,-1,1,1]
zones.store.sites.shopper.stroll=[1,1,1,-1,-1,-1]
zones.office.sites.rookie.stroll=[1,1,-1,-1]
zones.inn.sites.guest.stroll=[1,1,-1,-1]
zones.cave.wild=[['gold-ant',16,5],['bio-snail',22,6]]
zones.hollow.wild=[['bio-snail',21,6],['cannon-hopper',25,7]]
zones.loft.extras.push({x:3,y:4,id:'savings',name:'Wooden box|木箱',gold:7,
  talk:[['','Seven coins under a folded work shirt. My first week’s pay.|叠好的工装下面有七枚硬币。是我头一星期的工钱。']],reward:'+7 G|获得 7 G'})
zones.hollow.extras.push({x:3,y:5,actor:'crate',id:'flask',name:'Old lunch tin|旧饭盒',packs:1,
  talk:[['','A canteen wrapped in a clean sleeve.|一只水壶，用干净的衣袖裹着。']],reward:'Supply +1|补给 +1'})
