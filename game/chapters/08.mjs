import {place,cache,encounter} from '../story.mjs'
export default {
title:'A Room with Hot Water|有热水的房间',region:'Devil’s Tower · 18F / 19F|恶魔塔 · 18 / 19 楼',ground:'stone',start:[9,25],
  patches:[['water',47,17,7,43],['rock',19,16,43,2],['stairs',11,16,1,2],['stairs',32,16,1,2],['ice',4,5,4,5]],
  sites:{
    lobby:place(12,26,'tower','mechanic-south','18F · Lift|18 楼 · 电梯'),
    desk:place(16,9,'inn','records-clerk','19F · Front desk|19 楼 · 前台'),
    diary:place(25,22,null,'diary','18F · Desk diary|18 楼 · 值班日记'),
    view:place(36,24,null,null,'18F · East window|18 楼 · 东窗'),
    room:place(32,7,null,'soldier-south','19F · Hotel room|19 楼 · 客房'),
    table:place(24,11,null,'innkeeper','19F · Restaurant|19 楼 · 餐厅')
  },
  decorate:(c,t,box)=>{
    for(const y of [4,18]){
      for(let i=0;i<5;i++){
        const x=(7+i*6)*t
        box(c,x,y*t,49,21,'#3e4347');box(c,x+2,y*t+1,45,16,'#afcecd')
        box(c,x+24,y*t,2,17,'#484e56');box(c,x-1,y*t+17,51,4,'#dec898')
      }
    }
    box(c,19*t,8*t,9*t,2*t,'#893e40')
    for(let x=19;x<28;x++)box(c,x*t+8,8*t+9,4,4,'#d6b373')
    box(c,35*t,24*t,10,10,'#8ecbd2')
  },
  extras:[cache('soap',5,10,'A box of little hotel soaps. One smells like oranges.|一盒旅馆的小香皂，有一块是橘子味。'),encounter('wardrobe',33,28,'wardrobe-beast',66,11)],
  steps:[
    {at:'lobby',needs:['edenFirst'],walk:true,goal:'Leave the car and take the lift|停车后进入塔内电梯',
      talk:[['soldier','I’m taking the last group to Eden. I’ll catch you at the hotel.|我陪最后一批人回伊甸。晚点去旅馆找你们。'],
        ['mechanic','The lift gets us to eighteen. There’s a flight of stairs on either side.|电梯只能到十八楼。两边各有一道楼梯。']],
      team:2,car:null,give:['joAway'],record:'Jo escorts the last group. Kit and I stay in the tower.|乔送大家回去。我和基特留在塔里。'},
    {at:'desk',prior:0,goal:'Use the stairs to reach the 19th floor|走楼梯，到 19 楼前台',
      talk:[['records-clerk','Your room has a sea view. As for hot water, we’re still looking for it.|您房里看得见海。至于热水，我们也正在找。'],
        ['mechanic','Come down a floor. I found a book wrapped in a towel.|下一层来。我找到一本用毛巾裹着的本子。']]},
    {at:'diary',prior:0,prop:'diary',goal:'Read the desk diary on 18F|阅读 18 楼值班日记',
      talk:[['','Tuesday. Room 1806 has a trout in the bath. A guest caught it in the river. Delighted our brochure was right.|周二。1806 房浴缸里有条鳟鱼，客人在河里钓的。欣慰，宣传册竟然没骗人。'],
        ['','Wednesday. The river smells again. The water office sent figures to a new machine at the Earth Rescue Center.|周三。河水又臭了。水务局把数据送给了地球救济中心的新机器。'],
        ['','Thursday. The phones went dead. Cars turning circles in the fields. A man from the Center says it was the machine.|周四。电话断了。田里的车在绕圈。中心来的人说，是那台机器。'],
        ['','Friday. We carry water from the baths. There’s enough flour for… The page sticks to Saturday.|周五。我们从浴缸里提水。面粉还够……这页和周六粘在一起。']],
      give:['diary'],record:'18F · a witness wrote down someone else’s account.|18 楼 · 值班员记下了别人的说法。'},
    {at:'view',needs:['diary'],goal:'Compare the diary with the east window|从东窗核对日记中的见闻',
      talk:[['mechanic','Those brown dots below the ridge are cars, not vines. What can we be sure of?|山脊下的褐色小点是汽车。我还当是葡萄藤呢。现在能确认什么？']],
      options:[{label:'We know who caused the disaster.|我们已经知道灾难的元凶。',retry:'A witness saw the cars. A visitor supplied the explanation. Keep the two separate.|值班员看见了车，解释却来自访客。两件事得分开。'},
        {label:'We can verify the cars in the field.|可以确认田里确实停着车。'}],give:['carsSeen']},
    {at:'room',prior:0,prop:'panes',goal:'Meet Jo upstairs|回楼上接乔',
      talk:[['soldier','Two panes of blue glass. Nell knows a glazier. Wolf used to pay for the film twice.|两块蓝玻璃。内尔认识个玻璃匠。红狼以前看电影总付两次钱。'],
        ['soldier','Once to see it. Once to sit by Nina and get in her way.|一次是看电影，另一次是坐在妮娜旁边捣乱。']],
      team:3,take:['joAway'],give:['glassFound','glassCargo'],record:'Jo returned with two panes wrapped in felt.|乔带回两块裹着毡布的蓝玻璃。'},
    {at:'table',needs:['glassFound'],goal:'Check the company mark at dinner|晚饭时辨认餐盘底下的商标',
      talk:[['mechanic','I’ve eaten off these plates since I was six. That’s the mark from Dad’s baths.|这盘子我从六岁就用。是我家浴场的商标。'],
        ['innkeeper','Your company owns the pipe. The caretaker’s letters keep coming back unopened. His son went upstream and never came home.|水管归你们公司。管水员的信都被原封退回。他儿子去了上游，一直没回家。'],
        ['','On the valley map the only road to the Center went back past the Dog Hole.|山谷图上，通往中心的唯一道路又要经过犬之穴。']],
      give:['valleyMap','uriuMark'],car:'r-wolf',record:'The caretaker needs an answer from upstream.|管水员在等上游的消息。'}
  ],
  coda:'Neither of us wanted to go back. Kit went to pack anyway.|谁都不想回到那地方。基特还是去收拾了行李。'
}
