import {place,cache,encounter} from '../story.mjs'
export default {
title:'The Last Show in Eden|伊甸最后一场电影',region:'Eden · Waterfall|伊甸 · 瀑布',start:[37,12],
  patches:[['rock',25,4,8,5],['water',20,17,3,35],['bridge',20,17,4,1],['trees',42,24,6,6],['sand',10,23,9,7],['rock',1,14,5,8]],
  sites:{
    booth:place(33,8,'train','nell','Eden cinema|伊甸影院'),
    fig:place(40,8,'grove','mechanic-south','Fig carriage|无花果车厢'),
    yard:place(12,22,'cave','gomez','Waterfall hideout|瀑布据点'),
    wolf:place(7,24,null,'red-wolf','Fallen gallery|倒塌的回廊')
  },
  decorate:(c,t,box)=>{
    for(let i=0;i<22;i++)box(c,26*t+i*t,9*t,5,13,'#6c5042')
    for(const j of [1,10])box(c,26*t,9*t+j,22*t,2,'#403f43')
    for(let i=0;i<13;i++){
      box(c,18*t+i*9,21*t+(i%3)*6,6,38,'#8ac5c9')
      box(c,18*t+i*9,22*t+15+(i%3)*3,8,5,'#e2e8d7')
    }
  },
  extras:[cache('ticket',28,22,'A torn ticket with one laugh penciled on it.|票根上用铅笔记着一声笑。'),encounter('snail',15,8,'bio-snail',55,12)],
  steps:[
    {at:'booth',walk:true,needs:['film','wager'],prop:'reel',goal:'Visit Eden’s shuttered cinema on foot|下车，参观停业的列车影院',
      talk:[['nell','Three tickets? Our projectionist Nina was taken on the Santa Poco road. The ticket money pays for the search.|三张票？我们的放映员妮娜在去圣波科的路上被掳走了。票款都用来找她。'],
        ['','A man takes a door to the beach. A hand appears from outside the picture and knocks. Jo laughs.|一个男人扛着门走到海边。画面外伸进一只手，敲响了门。乔笑了。'],
        ['nell','Forty-two! Nina counts laughs. When she ran it backwards she nearly doubled them.|四十二！妮娜记录的是笑声。她倒着放过一回，笑声差点翻倍。']],
      give:['cinema'],record:'Nina ran the projector. Nell played the piano.|妮娜放电影，内尔弹琴。'},
    {at:'fig',needs:['cinema'],goal:'Find a lead in the second carriage|去第二节车厢询问线索',
      talk:[['mechanic','The spindle broke. I traced it on my ticket in case somebody can make one.|转轴断了。我在票根上描了个轮廓，看看有没有人能做。'],
        ['soldier','A boy saw a red vehicle heading for the falls. Nell, I’ll write either way.|有个孩子看见一辆红车去了瀑布。不管结果如何，内尔，我都会写信来。']],
      give:['promise'],record:'Jo promised Nell news. The projector needs a spindle.|乔答应给内尔写信。放映机缺一根转轴。'},
    {at:'yard',prior:0,drive:true,needs:['buyer','bell'],prop:'bell',goal:'Drive over the bridge to the falls|开车过桥，前往瀑布',
      talk:[['','Wolf’s vehicle stands empty. A woman holds a loop of film. A bell rings once in the next room.|红车里空无一人。一个女人手上挂着一圈胶片。隔壁响了一声铃。']],
      question:'Who bought the vehicle with that bell?|挂着铜铃的车卖给了谁？',
      options:[{label:'Red Wolf|红狼',retry:'Wolf was already outside his red vehicle. Think back to Port Slum.|红狼已在红车外。想想海港车场的那一幕。'},
        {label:'Gomez|戈麦斯',after:[['hunter','Gomez. I remember him patiently waiting for a receipt.|戈麦斯。我记得他耐心等收据的样子。']]}],
      give:['recognized']},
    {at:'yard',needs:['recognized'],goal:'Confront Gomez in the gallery|在回廊迎战戈麦斯',
      talk:[['red-wolf','Nina? |妮娜？'],['','The woman steps back. A shutter slams down. Jo runs to Wolf.|女人退后，卷帘猛地合上。乔奔向红狼。']],
      enemy:['gomez',149,18],after:[['mechanic','The gallery came down. Gomez is dead. The woman’s gone.|回廊塌了。戈麦斯死了。那个女人不见了。']],
      give:['gallery'],record:'Only Wolf spoke a name. We lost sight of the woman.|只听到红狼喊了名字。女子下落不明。'},
    {at:'wolf',walk:true,needs:['gallery'],goal:'Leave Mosquito and go to Wolf|下车，到红狼身边',
      talk:[['soldier','You owe me another round.|你还欠我一局。'],['red-wolf','Dinner again? You know how to drive now, kid? Good. Take mine.|还赌一顿饭吗？小子，你会开车了吧？好，我那辆归你。'],
        ['red-wolf','Did she get my letter? No. Never sent it. It’s in the cab. Tell her… I liked it better forwards.|她收到信了吗？没有。我没寄。信在驾驶室里。告诉她……我更喜欢正着放。'],
        ['','We stayed until the spray had soaked us to the skin.|我们一直待到瀑布的水雾浸透全身。']],
      car:'r-wolf',give:['owner','wolfLost','cabClue'],record:'Wolf entrusted me with his red vehicle. The letter is still inside.|红狼把车托付给我。信还在驾驶室。'}
  ],
  coda:'The bell was silent. For days I found white feathers in my clothes.|铃声停了。后来好几天，我还能从衣服里找出白羽毛。'
}
