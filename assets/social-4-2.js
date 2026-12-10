(() => {
  const {mount, question:q, match} = SocialLesson;
  const festivals = [
    {name:'除夕',day:'農曆十二月最後一天',page:82,activity:'圍爐與家人團圓',meaning:'和家人團聚'},
    {name:'春節',day:'農曆正月初一',page:82,activity:'向親友拜年',meaning:'迎接新年、祝福親友'},
    {name:'元宵節',day:'農曆正月十五',page:83,activity:'看燈會、猜燈謎',meaning:'迎來春節慶祝活動的尾聲'},
    {name:'清明節',day:'國曆 4 月 4～6 日',page:83,activity:'到先人的墓地掃墓',meaning:'祭祖、追思親人'},
    {name:'端午節',day:'農曆五月初五',page:83,activity:'佩戴香包、在門口插艾草',meaning:'祈求健康平安'},
    {name:'中元節',day:'農曆七月十五',page:84,activity:'普度和放水燈',meaning:'傳達博愛的精神'},
    {name:'中秋節',day:'農曆八月十五',page:84,activity:'賞月、吃月餅和柚子',meaning:'與家人團圓'}
  ];
  const indigenous = [
    ['邵族','播種祭','祈求作物順利成長、豐收',80],
    ['阿美族','豐年祭','感謝上天的恩賜與作物豐收',80],
    ['太魯閣族','感恩祭','感謝祖先庇佑，並祈求來年豐收',81],
    ['卑南族','大獵祭','傳承狩獵技巧',81]
  ];
  const cardTip = '看節慶照片上方的時間標籤。';
  const activityTip = '看看正文與照片下方的活動圖說。';
  const festivalTip = '比較祭典四欄的名稱和圖說。';
  const quiz = [
    q(80,'課本用邵族播種祭說明哪一種心意？','祈求作物順利成長、豐收',['慶祝春節的尾聲','歡迎遊客採買','向參與的人送閱讀卡'],'播種祭在春天舉行，有祈求作物順利成長的意義。',festivalTip,'field'),
    q(81,'課本用哪一個族群的例子介紹以感恩祭感謝祖先庇佑？','太魯閣族',['邵族','阿美族','卑南族'],'太魯閣族感謝祖先庇佑，也祈求明年作物豐收。',festivalTip),
    q(81,'課本中的卑南族大獵祭有哪個意義？','傳承狩獵技巧',['表揚老師的付出','希望街屋保留得更完整','宣傳閱讀活動'],'大獵祭的例子包含長老帶領族人進行狩獵考驗。',festivalTip),
    q(82,'除夕在農曆的哪一天？','十二月最後一天',['正月初一','正月十五','八月十五'],'除夕是農曆十二月最後一天，課本標示三十日或二十九日。',cardTip),
    q(83,'哪個節慶的課本日期標示用國曆？','清明節',['端午節','元宵節','春節'],'課本標示清明節在國曆四月四、五或六日。',cardTip),
    q(83,'因天氣炎熱、蚊蟲多，課本用佩戴香包說明哪個節慶的習俗？','端午節',['元宵節','中秋節','中元節'],'端午節的香包、艾草和祈求健康平安有關。',activityTip),
    q(84,'課本舉出基隆放水燈，是哪個節慶的例子？','中元節',['中秋節','端午節','清明節'],'課本藉基隆放水燈介紹中元節的普度習俗。',activityTip,'lantern'),
    q(84,'賞月、吃月餅和柚子，對應哪一種節慶心意？','與家人團圓',['祈求狩獵順利','紀念老師的教導','祈求播種順利'],'中秋節是家人團圓的節日。',activityTip,'moon'),
    q(85,'賽夏族祖靈祭與漢人祭祖，課本指出兩者都有什麼心意？','敬祖、感恩和祈福',['都使用完全相同的供品','都必須在同一個地方舉行','都為了慶祝稻田收成'],'祭拜方式、場所與供品可不同，心意仍有共通處。','比較兩組照片和右下角對話。'),
    q(80,'參觀課本所說的阿美族豐年祭，想加入祭典歌舞時，應該怎麼做？','先詢問並遵守受邀和參加規則',['想跳就自行加入','要求所有人改成自己熟悉的跳法','把其他人的做法當作笑話'],'課本例子指出，外人要受邀才能參加祭典歌舞。','看看豐年祭欄位下方的對話。')
  ];
  const calendar = ['農曆','國曆'].map(label => ({
    label,
    rows:festivals.filter(({day}) => day.startsWith(label)).map(({name,day}) => ({name,date:day.slice(2).trim()})),
    note:label==='農曆' ? '找找看：哪三個節慶都在十五？它們各是哪一個月？' : '課本標示：清明節通常是 4 月 5 日，也可能是 4 日或 6 日。'
  }));
  const activityCards = [
    {...q(82,'圖中的圍爐吃年夜飯，是哪個節慶的活動？','除夕',['春節','中秋節'],'除夕夜，家人會一起圍爐吃年夜飯。',activityTip),
      picture:{icon:'hotpot',clue:'桌上擺著火鍋，家人坐在一起吃年夜飯。'}},
    {...q(84,'圖中是哪個節慶的活動？','中元節',['元宵節','中秋節'],'課本用基隆放水燈介紹中元節的習俗。',activityTip),
      picture:{icon:'waterLantern',clue:'有一盞水燈漂在水面上。'}},
    {...q(84,'圖中是哪個節慶的活動？','中秋節',['元宵節','端午節'],'中秋節會和家人一起賞月、吃月餅。',activityTip),
      picture:{icon:'moonCake',clue:'天上有一輪圓月，桌上有月餅。'}}
  ].map(card => ({...card,stageTitle:'先看圖，猜猜是哪個節慶'}));
  const calendarPractice = [
    q(82,'查農曆。先圍爐，隔天拜年，這兩天照順序是？','十二月最後一天 → 正月初一',
      ['正月初一 → 正月十五','正月十五 → 五月初五'],'除夕是舊年的最後一天，春節是新年的第一天。',cardTip),
    q('83～84','從正月十五、七月十五到八月十五，三個節慶的順序是？','元宵節 → 中元節 → 中秋節',
      ['中元節 → 元宵節 → 中秋節','元宵節 → 中秋節 → 中元節'],'三個節慶都在農曆十五，月份分別是正月、七月和八月。','比較元宵、中元和中秋的日期標籤。'),
    q(83,'三張節慶卡都貼在農曆區，哪一張要移到國曆？','清明節',['端午節','元宵節'],'清明用國曆，端午和元宵用農曆。',cardTip)
  ].map(question => ({...question,calendar,stageTitle:'用月曆解開容易混淆的題目'}));
  mount({
    unit:4,title:'傳統的節慶',master:'傳統節慶',gameIcons:['lantern','moon','field'],
    intro:{prompt:"節慶準備箱裡有兩條線索。你想先打開哪一個？",choices:[
      ["lantern","有燈謎的信封","看燈會、猜燈謎，是元宵節的線索。到月曆裡找找農曆正月十五。","節慶月曆",83],
      ["moon","裝著柚子的袋子","柚子和賞月讓人想到中秋節。來幫其他節慶也找齊用品。","節慶準備箱",84]
    ]},
    games:[
      {label:'祭典來信',page:'80～81',task:'找出祭典是哪一族的，以及它要表達的心意。',icons:['field','letter'],rounds:[
        match('80～81','把祭典來信送給對應的族群',indigenous.map(([people]) => people),
          indigenous.map(([people,name,meaning,page]) => [name,people,people+'的例子是'+meaning+'。',page]),festivalTip),
        match('80～81','把祭典配到課本說的目的',indigenous.map(([, ,meaning]) => meaning),
          indigenous.map(([,name,meaning,page]) => [name,meaning,'這就是課本中'+name+'的主要心意。',page]),festivalTip)
      ]},
      {label:'節慶月曆',page:'82～84',task:'先看圖認活動，再翻月曆查日期。',icons:['calendar'],rounds:[
        ...activityCards,
        {kind:'calendar',page:'82～84',prompt:'翻翻國曆和農曆，找出節慶日期',groups:calendar},
        ...calendarPractice
      ]},
      {label:'節慶準備箱',page:'82～84',task:'找到活動所屬的節慶，再想想它有什麼意義。',icons:['lantern','moon'],rounds:[
        match('83～84','把活動送到正確的節慶',festivals.slice(2).map(item => item.name),
          festivals.slice(2).map(({name,page,activity}) => [activity,name,'這是課本提到的'+name+'活動。',page]),activityTip),
        ...[3,4,5,6].map(i => {
          const festival = festivals[i];
          return q(festival.page,festival.activity+'，是為了表達什麼？',festival.meaning,
            [festivals[(i+2)%7].meaning,festivals[(i+3)%7].meaning],'這是課本介紹的'+festival.name+'心意。',activityTip);
        })
      ]},
      {label:'兩種方式，同一份心意',page:85,task:'把供品、場景與心意的線索分成各自的做法和共同之處。',icons:['field','letter'],rounds:[
        match(85,'比較兩個祭祖場景',['賽夏族祖靈祭圖例','漢人祭祖圖例','共同的心意'],[
          ['課本圖中可見竹籤豬肉與裝有酒的竹杯','賽夏族祖靈祭圖例','圖例標出了這兩項供品。'],
          ['課本圖中在人家的祖先牌位前祭拜','漢人祭祖圖例','圖中人們在室內的牌位前祭拜。'],
          ['敬祖、感恩、祈福','共同的心意','方式可不同，兩者都可以表達這些心意。']
        ],'比較兩張照片的場所、供品和右方的對話。')
      ]},
      {label:'參加前先問一問',page:80,task:'想參加祭典活動，先想想怎麼尊重主人的規範。',icons:['letter','lantern'],rounds:[quiz[9]]}
    ],
    notes:[
      ['祭典與族群','80～81',['課本例子有祈求農漁順利、感謝豐收及傳承技能等目的。','參觀阿美族豐年祭時，須遵守受邀歌舞等規範。']],
      ['過年到端午','82～83',['除夕圍爐，春節拜年，元宵有燈會和燈謎。','清明掃墓祭祖，端午有香包、粽子和龍舟等習俗。']],
      ['中元到中秋','84',['中元節可見普度與放水燈。','中秋與家人團圓，常一起賞月、吃月餅與柚子。']],
      ['理解不同的做法','85',['祭拜方式、場所與供品可能不同。','敬祖、感恩和祈福是課本圖例的共同心意。']]
    ],quiz
  });
})();
