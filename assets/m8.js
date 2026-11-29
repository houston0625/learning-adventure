/* 皮皮學習樂園：數學四上第八單元「整數四則計算」的題庫、互動關和重點整理（課本 p.99～114）。
   題目和 數學\數學四上-第八單元-題庫.md 一致（那個檔用 node design/tools/math-bank-md.js 8 從這裡產生）。
   重點：把問題用一個算式記下來（併式），有括號先算括號、沒有括號由左而右、先乘除後加減。
   載入順序：pikmin.js → core.js → drill.js → math.js → mathunit.js → m8.js，頁面呼叫 M8.lesson('8-1') 或 M8.practicePage()。 */
const M8=(()=>{
  const {one,pic,fill,tf,multi,sort,num}=MATHUNIT;

  /* 一步一步算：先算（中間結果）＋答案兩格；w 給 [[先算,答案]…] 三組錯的 */
  const st=(id,e,a1,a2,p,tip,w)=>num(id,`一步一步算：${e}`,[{l:'先算',a:String(a1)},{l:'答案',a:String(a2)}],p,tip,{w:w.map(([x,y])=>`先算 ${x}，答案 ${y}`),expr:e});
  /* 算算看：只填答案 */
  const ca=(id,e,a,p,tip,w)=>num(id,`算算看：${e}＝？`,String(a),p,tip,{w:w.map(String),expr:e});
  /* 應用題：先選併式，再填答案（o[0] 是對的算式） */
  const ap=(id,q,o,a,u,p,tip,w,x)=>num(id,q,[{a:String(a),u}],p,tip,{pre:{o,tip:x&&x.ptip||tip},w:w.map(v=>`${v} ${u}`),...(x||{})});
  /* 答案一樣嗎 */
  const same=(id,e1,e2,a,p,ex)=>tf(id,`「${e1}」和「${e2}」的答案一樣。`,a,p,a?'兩個都算算看，看看括號有沒有改變先算的部分':'兩個都算算看，括號改變了先算的部分',ex);

  /* ================= 看圖題的圖（約 300×200，中心 0,0） ================= */
  const T=(x,y,t,px,c='#1E2A45',w=700)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="${w}" font-size="${px}" fill="${c}">${t}</text>`;
  DRILL.ART['m8-menu']=()=>{
    const S=[['脆皮蚵仔煎','65'],['鼎邊趖','59'],['蚵仔麵線','49'],['烤玉米','80'],['割包','55'],['臭豆腐','60']];
    return S.map(([n,v],i)=>{const x=-100+(i%3)*100,y=-48+Math.floor(i/3)*96;
      return `<g transform="translate(${x},${y})"><rect x="-46" y="-38" width="92" height="76" rx="10" fill="#FFF6E0" stroke="#C08A50" stroke-width="3"/><rect x="-46" y="-38" width="92" height="16" rx="6" fill="#E2483D"/>${T(0,4,n,n.length>4?14:16)}${T(0,30,v+' 元',20,'#B72A22')}</g>`;}).join('');
  };
  DRILL.ART['m8-stationery']=()=>{
    const tag=(x,t)=>`<g transform="translate(${x},62)"><rect x="-34" y="-16" width="68" height="32" rx="8" fill="#E2F5FD" stroke="#3F9CC8" stroke-width="2"/>${T(0,8,t,18,'#2C6F93')}</g>`;
    return `<rect x="-150" y="-95" width="300" height="190" rx="16" fill="#FFF0F5"/>
      <g transform="translate(-112,0) rotate(-20)"><rect x="-34" y="-9" width="68" height="18" fill="#BFE8D2" stroke="#3F8A2C" stroke-width="2"/>${[...Array(9)].map((_,k)=>`<path d="M${-30+k*7},-9 v${k%2?5:8}" stroke="#3F8A2C" stroke-width="1.4"/>`).join('')}</g>
      <g transform="translate(-37,0)"><rect x="-20" y="-14" width="40" height="28" rx="4" fill="#FFFFFF" stroke="#7C8594" stroke-width="2"/><rect x="0" y="-14" width="20" height="28" fill="#9BD37A"/></g>
      <g transform="translate(38,0) rotate(-25)"><rect x="-36" y="-4" width="64" height="8" fill="#7CCB4E" stroke="#3F8A2C" stroke-width="1.5"/><path d="M28,-4 L38,0 L28,4Z" fill="#E9C98A"/></g>
      <g transform="translate(112,0) rotate(-30)"><rect x="-30" y="-9" width="50" height="18" rx="4" fill="#9BD37A" stroke="#3F8A2C" stroke-width="2"/><path d="M20,-7 L38,-3 L38,3 L20,7Z" fill="#C9D2DC" stroke="#7C8594" stroke-width="1.5"/></g>
      ${T(-112,-52,'尺',18)}${T(-37,-52,'橡皮擦',18)}${T(38,-52,'筆',18)}${T(112,-52,'美工刀',18)}
      ${tag(-112,'10 元')}${tag(-37,'12 元')}${tag(38,'14 元')}${tag(112,'25 元')}`;
  };
  DRILL.ART['m8-bao']=()=>`<rect x="-140" y="-92" width="280" height="184" rx="14" fill="#F3E2C2" stroke="#8A5A2B" stroke-width="4"/>
    ${T(0,-52,'山東包子店',28,'#8A5A2B')}
    <path d="M-120,-36 H120" stroke="#8A5A2B" stroke-width="2"/>
    ${T(0,-2,'肉包 一顆 18 元',24)}${T(0,36,'菜包 一顆 12 元',24)}
    <rect x="-70" y="54" width="140" height="30" rx="8" fill="#FFFFFF" stroke="#8A5A2B" stroke-width="2"/>${T(0,76,'一盒 8 顆',20,'#B72A22')}`;
  DRILL.ART['m8-ticket']=()=>{
    const tk=(x,n,v,c)=>`<g transform="translate(${x},0)"><rect x="-62" y="-70" width="124" height="140" rx="12" fill="${c}" stroke="#8A6400" stroke-width="3"/><path d="M-62,20 H62" stroke="#8A6400" stroke-width="2" stroke-dasharray="6 5"/>${T(0,-34,'動物園',20)}${T(0,0,n,24)}${T(0,54,v+' 元',26,'#B72A22')}</g>`;
    return tk(-75,'學生票','30','#FFF3C4')+tk(75,'成人票','60','#FFE0B8');
  };

  /* ================= 題庫 ================= */
  const GROUPS=[
    {g:'A',name:'加減兩步驟的併式',pages:'99～103',items:[
      pic('A1','m8-menu','奇奇吃了兩種小吃，共 115 元。他吃了哪兩種？',['臭豆腐和割包','脆皮蚵仔煎和鼎邊趖','烤玉米和蚵仔麵線'],'99','把兩種小吃的價錢加起來，個位要是 5',{desc:'美食展價目：脆皮蚵仔煎 65 元、鼎邊趖 59 元、蚵仔麵線 49 元、烤玉米 80 元、割包 55 元、臭豆腐 60 元'}),
      ap('A2','妙妙在美食展買了脆皮蚵仔煎、烤玉米和割包，分別花了 65 元、80 元和 55 元。妙妙共花了幾元？',['65＋80＋55','65＋80－55','65＋80','80＋55－65'],200,'元','100','三樣都買了，三個價錢都要加起來',[145,90,135]),
      ap('A3','雅文逛書店買了一把尺、一個橡皮擦和一枝筆，共花了幾元？',['10＋12＋14','10＋12＋14＋25','10＋12＋25','12＋14＋25'],36,'元','100','只買了尺、橡皮擦和筆，美工刀沒有買',[61,47,51],{art:'m8-stationery',desc:'尺 10 元、橡皮擦 12 元、筆 14 元、美工刀 25 元'}),
      ap('A4','公車上原來有 32 人，到站後有 11 人下車，又有 8 人上車。現在公車上有幾人？',['32－11＋8','32＋11－8','32－11－8','32＋11＋8'],29,'人','101','下車要減，上車要加',[35,13,51]),
      st('A5','32－11＋8','21','29','101','沒有括號，由左而右，先算 32－11',[[19,27],[21,13],[43,51]]),
      ap('A6','思妤有 50 元，媽媽再給她 25 元，她買了一個 36 元的徽章後，還剩下多少元？',['50＋25－36','50－25＋36','50＋25＋36','50－25－36'],39,'元','101','媽媽給的錢要加，買徽章的錢要減',[61,111,11]),
      st('A7','72＋13＋41','85','126','101','由左而右，先算 72＋13',[[54,126],[85,116],[85,136]]),
      st('A8','86＋27－17','113','96','101','由左而右，先算 86＋27',[[10,96],[113,130],[103,86]]),
      st('A9','46－8＋45','38','83','101','由左而右，先算 46－8',[[53,83],[38,73],[54,99]]),
      ap('A10','品睿身上有 80 元，買了一瓶 27 元的礦泉水，和一枝 33 元的熱狗後，他還剩下多少元？',['80－(27＋33)','80－27＋33','80＋27＋33','80－(33－27)'],20,'元','102','礦泉水和熱狗的錢都要減掉，先算的部分用括號',[86,74,140]),
      fill('A11','在加減混合的算式中，如果有括號時，就先算（　）的部分；如果沒有括號，就由左而右一步一步算。',['括號','加法','減法'],'102','讀粉紅色框的句子'),
      ap('A12','超市原價一盒 72 元的壽司，特價每盒便宜 15 元。媽媽買一盒壽司，付一張 100 元鈔票後，會找回多少元？',['100－(72－15)','100－(72＋15)','100－72','100－15'],43,'元','103','先想一想，一盒特價壽司是多少元',[13,28,57]),
      ap('A13','幸福國小合唱團女生有 37 人，男生的人數比女生少 14 人。合唱團共有多少人？',['37＋(37－14)','37＋(37＋14)','37－14','37＋14'],60,'人','103','先想一想，合唱團男生有多少人，再加上女生',[23,51,88]),
      same('A14','30－18＋7','30－(18＋7)',false,'103','30－18＋7＝19，30－(18＋7)＝5，答案不一樣。'),
      same('A15','90－35－15','90－(35－15)',false,'103','90－35－15＝40，90－(35－15)＝70，答案不一樣。')
    ]},
    {g:'B',name:'乘除兩步驟的併式',pages:'104～107',items:[
      ap('B1','山東包子店：爸爸買了 3 盒肉包，共花了多少元？',['(18×8)×3','18×3','18×8÷3','(12×8)×3'],432,'元','104','先算 1 盒肉包的價錢，一盒有 8 顆',[54,288,144],{art:'m8-bao',desc:'山東包子店：肉包一顆 18 元、菜包一顆 12 元，一盒 8 顆'}),
      st('B2','18×(8×3)','24','432','104','有括號，先算 8×3，就是 3 盒有幾顆',[[144,432],[24,42],[11,198]]),
      tf('B3','(18×8)×3 和沒有括號時的計算順序一樣，所以可以直接寫成 18×8×3。',true,'104','看藍皮敏敏說的話','乘除混合沒有括號時由左而右，也是先算 18×8。'),
      ap('B4','山東包子店：王奶奶買了 4 盒菜包，共花了多少元？',['12×8×4','12×4','18×8×4','12×8＋4'],384,'元','104','菜包一顆 12 元，先算 1 盒菜包的價錢',[48,576,100],{art:'m8-bao',desc:'山東包子店：肉包一顆 18 元、菜包一顆 12 元，一盒 8 顆'}),
      ap('B5','詠安和同學們共 6 人，逛園遊會時買了 3 袋雞蛋糕，每袋 40 元。每人出的錢一樣多，一人要付多少元？',['40×3÷6','40×6÷3','40×3×6','40×3'],20,'元','105','先算 3 袋雞蛋糕共要多少元，再平分給 6 人',[80,720,120]),
      ap('B6','四年甲班賣烤丸子，把一包 72 顆的丸子串成 24 串，賣出 8 串，共賣出幾顆丸子？',['72÷24×8','72÷8×24','72÷24＋8','72÷(24×8)'],24,'顆','105','先算一串有幾顆，再算 8 串',[216,11,3]),
      ap('B7','5 枝棉花糖的價錢和 3 枝麥芽糖的價錢一樣，一枝麥芽糖賣 25 元。一枝棉花糖賣多少元？',['25×3÷5','25×5÷3','25×3×5','25×3'],15,'元','105','先算 3 枝麥芽糖是多少元，就是 5 枝棉花糖的價錢',[75,125,375]),
      ap('B8','一打鉛筆有 12 枝，姐姐買了 2 打，共付了 144 元。一枝鉛筆要多少元？',['144÷(12×2)','144÷12×2','144÷(12÷2)','144×2÷12'],6,'元','106','先算 2 打共有幾枝鉛筆',[24,72,12]),
      st('B9','144÷2÷12','72','6','106','沒有括號，由左而右，先算 144÷2',[[24,6],[72,8],[12,6]]),
      fill('B10','在乘除混合的算式中，如果有括號時，就先算括號的部分；如果沒有括號，就（　）一步一步算。',['由左而右','由右而左','先算除法'],'106','讀粉紅色框的句子'),
      ap('B11','老師準備 90 張色紙，平分給班上 6 組學生，每組有 5 人，每人分到的色紙一樣多。一人分到幾張色紙？',['90÷(6×5)','90÷6×5','90÷(6＋5)','90÷6'],3,'張','106','先算全班共有幾人',[75,15,30]),
      ap('B12','有 48 個小朋友參加創客營，每 6 個小朋友編成一組。老師準備 240 顆電池，平分給每一組，每組可以分到幾顆電池？',['240÷(48÷6)','240÷6','240÷48','240÷(48×6)'],30,'顆','107','先算可以編成幾組',[40,5,8]),
      ap('B13','老闆把 150 顆番茄，每 5 顆串成一串，做成糖葫蘆，每串賣 35 元。全部賣完，共賣得多少元？',['150÷5×35','150÷35×5','150×35','150÷5＋35'],1050,'元','107','先想一想，全部可以串成幾串',[65,5250,30]),
      same('B14','480÷24÷2','480÷(24÷2)',false,'107','480÷24÷2＝10，480÷(24÷2)＝40，答案不一樣。'),
      same('B15','960÷(12×4)','960÷12×4',false,'107','960÷(12×4)＝20，960÷12×4＝320，答案不一樣。')
    ]},
    {g:'C',name:'加減與乘的併式',pages:'108～109',items:[
      ap('C1','品妍和爸爸、媽媽去動物園。爸爸買了 1 張學生票和 2 張成人票，共要付多少元？',['30＋(60×2)','(30＋60)×2','30×2＋60','30＋60'],150,'元','108','先算 2 張成人票的錢，再加上 1 張學生票',[180,120,90],{art:'m8-ticket',desc:'動物園門票：學生票 30 元、成人票 60 元'}),
      fill('C2','當算式中同時有加、減和乘時，要先算（　）的部分，再算加、減。',['乘','加','減'],'108','讀粉紅色框的句子'),
      tf('C3','30＋(60×2) 不用加括號，可以寫成 30＋60×2，算出的答案一樣。',true,'108','看藍皮敏敏說的話','乘法要先算，所以括號可以省略。'),
      st('C4','30＋60×2','120','150','108','先乘除後加減，先算 60×2',[[90,180],[120,240],[60,90]]),
      ap('C5','爸爸給品妍一張 500 元鈔票，買了 3 個冰淇淋後，會找回多少元？（一個冰淇淋 65 元）',['500－65×3','(500－65)×3','500－65','500＋65×3'],305,'元','108','先算 3 個冰淇淋共多少元，再從 500 元扣掉',[435,195,1305]),
      ap('C6','每件紀念 T 恤 249 元，媽媽買了 3 件，付了一張 1000 元鈔票後，可以找回幾元？',['1000－249×3','(1000－249)×3','1000－249','1000＋249×3'],253,'元','108','先算 3 件 T 恤共多少元',[751,747,2253]),
      ap('C7','媽媽買了 3 個相同的鮭魚便當和 3 瓶相同的果汁，一共花了多少元？（便當一個 85 元，果汁一瓶 30 元）',['(85＋30)×3','85＋30×3','85×3＋30','85＋30'],345,'元','109','可以先算 1 個便當和 1 瓶果汁的錢，再算 3 份',[175,285,115]),
      tf('C8','(85×3)＋(30×3) 的括號可以省略，寫成 85×3＋30×3，答案一樣。',true,'109','先乘除後加減，看看括號裡是不是本來就先算','兩個括號裡都是乘法，本來就要先算，所以可以省略。'),
      tf('C9','(85＋30)×3 的括號可以省略，寫成 85＋30×3，答案一樣。',false,'109','拿掉括號後，先算的部分會變成哪一個？','(85＋30)×3＝345，85＋30×3＝175，括號不能省略。'),
      ap('C10','今天鑰匙圈特價，一個 54 元，原價一個 69 元。品妍買了 4 個，今天買比用原價買省了多少元？',['(69－54)×4','69－54×4','69×4－54','(69＋54)×4'],60,'元','109','先算買一個省了多少元',[15,222,492]),
      same('C11','(20＋3)×5','20＋3×5',false,'109','(20＋3)×5＝115，20＋3×5＝35，答案不一樣。'),
      same('C12','100－2×42','100－(2×42)',true,'109','兩個都是先算 2×42，答案都是 16。'),
      same('C13','(50－18)×2','50－18×2',false,'109','(50－18)×2＝64，50－18×2＝14，答案不一樣。')
    ]},
    {g:'D',name:'加減與除的併式',pages:'110～111',items:[
      ap('D1','王伯伯採收哈密瓜，每 8 個裝成一箱。昨天採收了 36 箱，今天採收了 400 個，兩天共採收了幾箱哈密瓜？',['36＋(400÷8)','(36＋400)÷8','36×8＋400','400÷8'],86,'箱','110','先算今天的 400 個可以裝成幾箱',[50,436,54]),
      fill('D2','當算式中同時有加、減和除時，要先算（　）的部分，再算加、減。',['除','加','減'],'110','讀粉紅色框的句子'),
      st('D3','36＋400÷8','50','86','110','先乘除後加減，先算 400÷8',[[436,54],[50,436],[50,96]]),
      ap('D4','宇翔有 500 元，和姐姐合買一個 360 元的生日蛋糕，兩人出的錢一樣多。宇翔還剩下多少元？',['500－(360÷2)','(500－360)÷2','500－360','500＋360÷2'],320,'元','110','先想一想，一人要出多少元買蛋糕',[70,140,680]),
      ap('D5','84 個小餐包新鮮出爐，每 6 個裝成一袋，賣出 11 袋後，還剩下幾袋？',['84÷6－11','84－6×11','84÷6＋11','84÷(6＋11)'],3,'袋','110','先算 84 個可以裝成幾袋',[14,25,18]),
      ap('D6','四年級甲、乙兩班共要摺 300 個聖誕老公公，甲班有 24 人，乙班有 26 人，每人都要摺一樣多。每人要摺幾個？',['300÷(24＋26)','300÷24＋26','300÷24','300÷26'],6,'個','111','先算兩班共有幾人',[50,12,30]),
      ap('D7','一箱雞蛋有 170 顆，搬運時不小心打破 8 顆，剩下的每 6 顆裝成一盒。一共可以裝成幾盒？',['(170－8)÷6','170－8÷6','(170＋8)÷6','170÷6－8'],27,'盒','111','先算剩下幾顆雞蛋',[162,29,20]),
      st('D8','(170－8)÷6','162','27','111','有括號，先算 170－8',[[178,29],[162,26],[8,27]]),
      same('D9','60＋(120÷4)','60＋120÷4',true,'111','兩個都是先算 120÷4，答案都是 90。'),
      same('D10','48÷(3＋5)','48÷3＋5',false,'111','48÷(3＋5)＝6，48÷3＋5＝21，答案不一樣。'),
      same('D11','(52－16)÷4','52－16÷4',false,'111','(52－16)÷4＝9，52－16÷4＝48，答案不一樣。')
    ]},
    {g:'E',name:'四則混合',pages:'112',items:[
      sort('E1','這個算式要怎麼算？','41－13＋7','由左而右',['先算括號內','由左而右','先乘除後加減'],'112','看重點整理：沒有括號，只有加減'),
      sort('E2','這個算式要怎麼算？','90＋12×7','先乘除後加減',['先算括號內','由左而右','先乘除後加減'],'112','看重點整理：沒有括號，加減乘除混合'),
      sort('E3','這個算式要怎麼算？','(65＋21)×3','先算括號內',['先算括號內','由左而右','先乘除後加減'],'112','看重點整理：有括號的算式'),
      sort('E4','這個算式要怎麼算？','180÷3×15','由左而右',['先算括號內','由左而右','先乘除後加減'],'112','看重點整理：沒有括號，只有乘除'),
      fill('E5','四則混合計算的約定：沒有括號，只有加減或只有乘除的算式，要（　）計算。',['由左而右','先乘除後加減','由右而左'],'112','看重點整理的圖'),
      one('E6','「82－60÷10」要先算哪一部分？',['60÷10','82－60'],'112','先乘除後加減'),
      one('E7','「200÷(3＋5)」要先算哪一部分？',['3＋5','200÷3'],'112','有括號，先算括號內'),
      st('E8','41－13＋7','28','35','112','只有加減，由左而右，先算 41－13',[[20,21],[28,21],[54,61]]),
      st('E9','90＋12×7','84','174','112','先乘除後加減，先算 12×7',[[102,714],[84,164],[108,756]]),
      st('E10','(65＋21)×3','86','258','112','有括號，先算 65＋21',[[63,128],[86,268],[86,248]]),
      st('E11','200÷(3＋5)','8','25','112','有括號，先算 3＋5',[[66,71],[8,40],[8,24]]),
      st('E12','82－60÷10','6','76','112','先乘除後加減，先算 60÷10',[[22,2],[6,88],[6,74]]),
      st('E13','180÷3×15','60','900','112','只有乘除，由左而右，先算 180÷3',[[45,4],[60,600],[60,9000]])
    ]},
    {g:'F',name:'練習百分百（八）',pages:'113～114',items:[
      ca('F1','99－(29＋62)',8,'113','有括號，先算 29＋62',[132,18,70]),
      ca('F2','54－(24－17)',47,'113','有括號，先算 24－17',[13,37,57]),
      ca('F3','72÷12÷3',2,'113','只有乘除，由左而右，先算 72÷12',[18,6,24]),
      ca('F4','65÷13×4',20,'113','只有乘除，由左而右，先算 65÷13',[5,52,260]),
      ca('F5','150－16×8',22,'113','先乘除後加減，先算 16×8',[1072,128,134]),
      ca('F6','45÷5＋90',99,'113','先乘除後加減，先算 45÷5',[9,135,81]),
      same('F7','6×(99＋11)','6×99＋11',false,'113','6×(99＋11)＝660，6×99＋11＝605，答案不一樣。'),
      same('F8','100－(64÷4)','100－64÷4',true,'113','兩個都是先算 64÷4，答案都是 84。'),
      same('F9','240÷(12＋8)','240÷12＋8',false,'113','240÷(12＋8)＝12，240÷12＋8＝28，答案不一樣。'),
      same('F10','31＋21×11','(31＋21)×11',false,'113','31＋21×11＝262，(31＋21)×11＝572，答案不一樣。'),
      ap('F11','一枝棒棒糖原價 29 元，糖果店特價每枝便宜 5 元。品睿共付了 288 元，是買了幾枝棒棒糖？',['288÷(29－5)','288÷29－5','288÷(29＋5)','288－29×5'],12,'枝','114','先算特價一枝是多少元',[24,29,8]),
      ap('F12','品睿和家人的午餐費共 592 元，爸爸用一張 100 元折價券和一張 500 元鈔票付錢，會找回多少元？',['(100＋500)－592','592－500','592－100','500－100'],8,'元','114','折價券和鈔票都可以付錢，先算一共付了多少元',[92,492,108]),
      ap('F13','一桶果凍有 35 個，姐姐買了 4 桶，要平分給 20 位同學，全部分完。每位同學分到幾個果凍？',['35×4÷20','35×20÷4','35×4×20','35÷4×20'],7,'個','114','先算 4 桶共有幾個果凍',[140,175,28]),
      ap('F14','一包豬肉乾 130 元，一包牛肉乾 170 元。媽媽各買 5 包，共花了多少元？',['(130＋170)×5','130＋170×5','130×5＋170','130＋170'],1500,'元','114','可以先算各買 1 包要多少元，再算 5 份',[980,820,300])
    ]},
    {g:'G',name:'動動腦',pages:'112',bonus:true,items:[
      one('G1','在 3、2、1 中間填入符號，讓答案是 0。哪一個算式對？',['3－2－1','3＋2－1','3－2×1','3×2－1'],'112','每個算式都算算看，記得先乘除後加減'),
      one('G2','在 3、2、1 中間填入符號，讓答案是 1。哪一個算式對？',['3－2×1','3－2＋1','3＋2－1','3×2－1'],'112','每個算式都算算看，記得先乘除後加減'),
      one('G3','在 3、2、1 中間填入符號，讓答案是 2。哪一個算式對？',['3－2＋1','3－2－1','3－2×1','3×2－1'],'112','每個算式都算算看，沒有括號由左而右'),
      one('G4','在 3、2、1 中間填入符號，讓答案是 3。哪一個算式對？',['3×(2－1)','3×2－1','3－2＋1','3＋2－1'],'112','有括號先算括號，再算算看'),
      multi('G5','哪些算式的答案是 0？',['3－2－1','3－(2＋1)'],['3－(2－1)','3×2－1'],'112','有括號先算括號；沒有括號由左而右'),
      multi('G6','哪些算式的答案是 1？',['3－2×1','3－2÷1'],['3－2＋1','3＋2－1'],'112','先乘除後加減'),
      multi('G7','哪些算式的答案是 2？',['3－2＋1','3－(2－1)'],['3－2－1','3×2÷1'],'112','有括號先算括號；沒有括號看先乘除後加減'),
      multi('G8','哪些算式的答案是 3？',['3×(2－1)','3÷(2－1)'],['3×2－1','3＋2－1'],'112','有括號先算括號')
    ]}
  ];

  const review=[
    'A1 p.99 開頭情境圖（奇奇吃了哪兩種小吃共 115 元）改成看圖選，答案「臭豆腐和割包」是我算的',
    'A3 p.100 第 2 題的第四樣文具我看成「美工刀 25 元」（課本只有圖，沒寫名稱），請確認',
    'B3、C3 依藍皮敏敏的話改成是非題；C8、C9 是 p.109「兩人算式中的括號可以省略嗎？」的答案（我判斷：(85×3)＋(30×3) 可以省略、(85＋30)×3 不行）',
    'C5、C7 課本的價錢在圖上（冰淇淋 65 元、便當 85 元、果汁 30 元），我寫進題目括號裡',
    'E1～E7 依 p.112 重點整理（四則混合計算的約定）自己出的分類和單選題',
    'F12 p.114 第 3-② 題也可以寫成 500－(592－100)，網頁只把 (100＋500)－592 當正確選項，另外三個錯誤選項不會出現 500－(592－100)',
    'G1～G8 動動腦（加分題）：課本是自己填符號，網頁改成選算式；正確答案是我算的（例如答案 1：3－2×1、3－2÷1）',
    '所有「先選算式」題的錯誤算式、和數字鍵盤題給小測驗用的錯誤答案，都是我依常見錯誤（少括號、順序對調、加減或乘除用錯、用到多餘數字）設計的'
  ];

  /* ================= 算式小工具（互動關用） ================= */
  const tok=s=>{const t=[],re=/(\d+)|([＋－×÷])|([()])/g;let m;while((m=re.exec(s)))t.push(m[1]?{t:'n',v:+m[1]}:m[2]?{t:'o',v:m[2]}:{t:m[3]});return t;};
  const calc=(a,o,b)=>o==='＋'?a+b:o==='－'?a-b:o==='×'?a*b:a/b;
  /* 下一個要算的運算符號：最裡面的括號 → 先乘除 → 由左而右 */
  function nextOp(T){
    let l=0,r=T.length-1;const c=T.findIndex(x=>x.t===')');
    if(c>=0){r=c-1;for(l=c-1;T[l].t!=='(';l--);l++;}
    let k=-1;for(let i=l;i<=r;i++)if(T[i].t==='o'&&'×÷'.includes(T[i].v)){k=i;break;}
    if(k<0)for(let i=l;i<=r;i++)if(T[i].t==='o'){k=i;break;}
    return {k,paren:c>=0,l,r};
  }
  function applyOp(T,k){
    const N=T.slice(0,k-1).concat([{t:'n',v:calc(T[k-1].v,T[k].v,T[k+1].v)}],T.slice(k+2)),j=k-1;
    if(N[j-1]&&N[j-1].t==='('&&N[j+1]&&N[j+1].t===')')N.splice(j-1,3,N[j]);
    return N;
  }
  const evalE=s=>{let T=tok(s);while(T.length>1){const {k}=nextOp(T);if(k<0)break;T=applyOp(T,k);}return T.length===1?T[0].v:NaN;};
  const tTxt=t=>t.t==='n'?String(t.v):t.t==='o'?t.v:t.t;
  const tW=(t,px)=>t.t==='n'?String(t.v).length*px*.62+px*.16:t.t==='o'||t.t==='eq'?px*1.4:px*.5;
  const pnl=html=>{controls.innerHTML=`<div class="controls qbox">${html}</div>`;return controls.querySelector('.qbox');};
  const board=(y=60,h=374)=>`<rect x="24" y="${y}" width="752" height="${h}" rx="26" class="dq-board"/>`;
  const nextBtn=(label,fn)=>{const b=document.createElement('button');b.className='more wide dq-next';b.innerHTML=label+ICON_NEXT;b.onclick=()=>{unlockAudio();fn();};controls.appendChild(b);b.scrollIntoView({block:'nearest',behavior:'smooth'});};

  /* 一條算式畫在舞台上：hi=要變黃的範圍 [a,b]；tap=運算符號可以點 */
  function lineSVG(T,cx,y,px,{tap=false,hi=null,eq=false,col=0,dim=false}={}){
    const L=(eq?[{t:'eq'}]:[]).concat(T),off=eq?1:0;
    const ws=L.map(t=>tW(t,px)),tot=ws.reduce((a,b)=>a+b,0);
    let x=cx-tot/2-(eq?ws[0]/2:0);const xs=ws.map(w=>{const v=x;x+=w;return v;});
    let s='';
    if(hi){const a=hi[0]+off,b=hi[1]+off,x0=xs[a]-6,x1=xs[b]+ws[b]+6;s+=`<rect x="${x0.toFixed(1)}" y="${(y-px*.92).toFixed(1)}" width="${(x1-x0).toFixed(1)}" height="${(px*1.26).toFixed(1)}" rx="12" fill="#FFE27A" stroke="#E6B800" stroke-width="2"/>`;}
    L.forEach((t,i)=>{
      const mx=(xs[i]+ws[i]/2).toFixed(1),txt=t.t==='eq'?'＝':tTxt(t);
      const fill=dim?'#8A93A6':'#1E2A45';
      if(tap&&t.t==='o')s+=`<g class="m8-op" data-i="${i-off}" data-c="${col}" style="cursor:pointer"><circle cx="${mx}" cy="${(y-px*.32).toFixed(1)}" r="${(px*.62).toFixed(1)}" fill="#E2F5FD" stroke="#3F9CC8" stroke-width="2.5" stroke-dasharray="6 5"/><text x="${mx}" y="${y}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="${px}" fill="#1E2A45">${txt}</text></g>`;
      else s+=`<text x="${mx}" y="${y}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="${px}" fill="${fill}">${txt}</text>`;
    });
    return s;
  }
  /* 答錯的方向（點錯運算符號時） */
  function whyWrong(T,k){
    const n=nextOp(T);
    if(n.paren)return k<n.l||k>n.r?'有括號，要先算括號裡面的部分。':'括號裡面也要照順序，再看一看。';
    if('×÷'.includes(T[n.k].v)&&'＋－'.includes(T[k].v))return '先乘除，後加減。先找乘號或除號！';
    return '沒有括號，只有加減（或只有乘除），要由左而右，先算左邊。';
  }
  /* 中間結果的選項：正確、加減或乘除用反、差 10 */
  function valOpts(a,o,b){
    const v=calc(a,o,b),sw={'＋':'－','－':'＋','×':'÷','÷':'×'}[o],c=[calc(a,sw,b),v+10,v-10,v+1,v*10].filter(x=>Number.isInteger(x)&&x>=0&&x!==v);
    return [v,...[...new Set(c)].slice(0,2)];
  }

  /* ---------- 互動關引擎：點出先算的部分，算式一步一步縮短 ----------
     C={task, who, rounds:[{text, labels:[…], exprs:[…], pick:{o:[對,錯…],tip}, ask:{q,o:[對,錯…],ok,no}, end:'答對的話'}]} */
  function steps(api,C){
    const N=C.rounds.length;let r=0,R;
    const prog=()=>DRILL.setProg(C.task,`${r}/${N}`);
    const start=()=>{
      const S=C.rounds[r];R={S,ci:0,phase:S.pick?'pick':'tap',cols:(S.pick?[]:S.exprs).map(e=>({lines:[tok(e)],hi:null,done:false})),
        maxL:Math.max(...(S.pick?[S.pick.o[0]]:S.exprs).map(e=>tok(e).filter(t=>t.t==='o').length+1))};
      prog();draw();
      if(R.phase==='pick'){tell('ice',S.say||'讀一讀題目，選出正確的算式。');pickPanel();}
      else {tell('ice',S.say||(R.cols.length>1?'兩個算式都算算看！先點要先算的符號。':'點一點：要先算哪一個符號？'));tapPanel();}
    };
    const draw=()=>{
      const S=R.S,n=Math.max(1,R.cols.length);
      let s=api.bg()+board();
      let y=96;
      if(S.text){const tb=DRILL.textBlock(S.text,400,y-10,700,24,'dq-t');s+=tb.svg;y+=tb.h+8;}
      const px=n>1?36:50,cx=n>1?[215,585]:[400];
      if(n>1)s+=`<path d="M400,${y+10} V420" stroke="#D6E6F5" stroke-width="3" stroke-dasharray="8 8"/>`;
      if(S.labels)S.labels.forEach((l,i)=>{s+=`<text x="${cx[i]}" y="${y+22}" text-anchor="middle" class="dq-t" style="font-size:20px;fill:#56627C">${l}</text>`;});
      const top=y+(S.labels?40:20)+px,gap=Math.min(px*1.6,(422-top)/Math.max(1,R.maxL-1));
      if(!R.cols.length)s+=`<text x="400" y="${top+20}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="44" fill="#B9CCE0">？</text>`;
      R.cols.forEach((c,ci)=>{
        c.lines.forEach((T,li)=>{
          const last=li===c.lines.length-1,active=ci===R.ci&&last&&!c.done;
          s+=lineSVG(T,cx[ci],top+li*gap,px,{eq:li>0,tap:active&&R.phase==='tap',hi:last&&c.hi?c.hi:null,col:ci,dim:!last});
        });
        if(c.done){const T=c.lines[c.lines.length-1];s+=`<text x="${cx[ci]+tW(T[0],px)/2+px*.5}" y="${top+(c.lines.length-1)*gap}" font-family="Fredoka,sans-serif" font-weight="700" font-size="${px*.8}" fill="#3F8A2C">✓</text>`;}
      });
      s+=DRILL.bookPill(S.p||api.p);
      stage.innerHTML=s;
    };
    const pickPanel=()=>{
      const S=R.S,box=pnl(`<p class="q-prompt">選出正確的算式</p><div class="answers exprs">${shuffle(S.pick.o.slice()).map(t=>`<button class="ans" data-t="${t}">${t}</button>`).join('')}</div>`);
      box.querySelectorAll('.ans').forEach(b=>b.onclick=()=>{
        if(b.dataset.t===S.pick.o[0]){b.classList.add('right');sfx.good();R.cols=[{lines:[tok(S.pick.o[0])],hi:null,done:false}];R.phase='tap';draw();tell('yellow','算式對了！現在點一點：要先算哪一個符號？');setTimeout(tapPanel,500);}
        else{b.classList.add('wrong');b.disabled=true;sfx.bad();tell('red',S.pick.tip||'再讀一次題目，想一想要先算什麼。');}
      });
    };
    const tapPanel=()=>{
      const c=R.cols[R.ci];
      pnl(`<p class="q-prompt">點舞台上的符號（藍色虛線圈），選出要先算的部分。</p>`);
      stage.onclick=e=>{
        if(R.phase!=='tap')return;
        const g=e.target.closest('.m8-op');if(!g||+g.dataset.c!==R.ci)return;
        const T=c.lines[c.lines.length-1],k=+g.dataset.i,n=nextOp(T);
        if(k===n.k){sfx.good();c.hi=[k-1,k+1];R.phase='val';draw();valPanel(T,k);}
        else{sfx.bad();g.querySelector('circle').setAttribute('fill','#FFE0DC');tell('red',whyWrong(T,k));}
      };
    };
    const valPanel=(T,k)=>{
      const a=T[k-1].v,o=T[k].v,b=T[k+1].v,v=calc(a,o,b);
      tell('yellow',`對！先算 ${a}${o}${b}。是多少？`);
      const box=pnl(`<p class="q-prompt">${a} ${o} ${b} ＝ ？</p><div class="answers exprs">${shuffle(valOpts(a,o,b)).map(x=>`<button class="ans" data-v="${x}">${x}</button>`).join('')}</div>`);
      box.querySelectorAll('.ans').forEach(btn=>btn.onclick=()=>{
        if(+btn.dataset.v===v){
          btn.classList.add('right');sfx.good();
          const c=R.cols[R.ci];c.hi=null;c.lines.push(applyOp(T,k));
          const L=c.lines[c.lines.length-1];
          if(L.length===1){c.done=true;R.ci++;}
          R.phase='tap';
          if(R.ci>=R.cols.length){draw();roundEnd();return;}
          draw();
          if(c.done)tell('blue',`這一邊算完了，答案是 ${L[0].v}。換右邊的算式！`);
          else tell('ice','算式變短了！下一步要算哪一個符號？');
          tapPanel();
        }else{btn.classList.add('wrong');btn.disabled=true;sfx.bad();tell('red',`再用紙筆算一次 ${a}${o}${b}。`);}
      });
    };
    const roundEnd=()=>{
      stage.onclick=null;const S=R.S;
      const ans=R.cols.map(c=>c.lines[c.lines.length-1][0].v);
      if(S.ask){
        R.phase='ask';
        const box=pnl(`<p class="q-prompt">${S.ask.q}</p><div class="answers two">${shuffle(S.ask.o.slice()).map(t=>`<button class="ans" data-t="${t}">${t}</button>`).join('')}</div>`);
        tell('ice',S.ask.say||`算好了！${S.ask.q}`);
        box.querySelectorAll('.ans').forEach(b=>b.onclick=()=>{
          if(b.dataset.t===S.ask.o[0]){b.classList.add('right');sfx.good();finish(S.ask.ok);}
          else{b.classList.add('wrong');b.disabled=true;sfx.bad();tell('red',S.ask.no||'看看兩邊算出來的答案。');}
        });
      }else finish(S.end||`答對了！答案是 ${ans[0]}${S.u?' '+S.u:''}。`);
    };
    const finish=t=>{
      r++;prog();tell('yellow',t);
      if(r>=N){controls.querySelectorAll('button').forEach(b=>b.disabled=true);api.done();return;}
      nextBtn('下一題',start);
    };
    start();
  }

  /* ---------- 8-1 第 1 關：兩個算式合成一個算式（拖拉或點數字卡） ---------- */
  function joinLevel(api){
    const RS=[
      {text:'妙妙買蚵仔煎、烤玉米和割包，分別花了 65 元、80 元和 55 元。',s:['先算','65＋80＝145','再算','145＋55＝200'],res:200,nums:[65,80,55],tiles:['65','80','55','145','＋','＋','－'],p:'100'},
      {text:'公車上原來有 32 人，11 人下車，又有 8 人上車。',s:['先算','32－11＝21','再算','21＋8＝29'],res:29,nums:[32,11,8],tiles:['32','11','8','21','＋','－','－'],p:'101'},
      {text:'思妤有 50 元，媽媽再給她 25 元，她買了 36 元的徽章。',s:['先算','50＋25＝75','再算','75－36＝39'],res:39,nums:[50,25,36],tiles:['50','25','36','75','＋','－','×'],p:'101'}
    ];
    const N=RS.length;let r=0,S,slots,tiles,drag=null,ok=false;
    const SW=[92,70,92,70,92],SG=10,RY=268,TY=372,TW=80,TG=14;
    const sx=()=>{const tot=SW.reduce((a,b)=>a+b,0)+SG*4+150;let x=400-tot/2;return SW.map(w=>{const v=x;x+=w+SG;return v;});};
    const isN=t=>/\d/.test(t);
    const start=()=>{
      S=RS[r];ok=false;slots=[null,null,null,null,null];
      const order=shuffle(S.tiles.map((t,i)=>i));
      const x0=400-(S.tiles.length*TW+(S.tiles.length-1)*TG)/2;
      tiles=S.tiles.map((t,i)=>({t,hx:x0+order.indexOf(i)*(TW+TG)+TW/2,hy:TY,at:-1}));
      DRILL.setProg('把兩個算式合成一個算式',`${r}/${N}`);
      tell('ice','先算、再算兩個算式，合成一個算式！把數字卡和符號卡拖到（或點到）長條格子裡。');
      draw();pnl(`<p class="q-prompt">拖動或點下面的卡片，排出一個算式。點格子裡的卡片可以拿回來。</p>`);
    };
    const tilePos=k=>{const T=tiles[k];if(T.at>=0){const X=sx();return {x:X[T.at]+SW[T.at]/2,y:RY};}return {x:T.hx,y:T.hy};};
    const tileSVG=(k,x,y)=>{const t=tiles[k].t,n=isN(t);return `<g class="m8-tile" data-k="${k}" transform="translate(${x.toFixed(1)},${y.toFixed(1)})" style="cursor:grab"><rect x="${-TW/2}" y="-32" width="${TW}" height="64" rx="14" fill="${n?'#FFF3C4':'#E2F5FD'}" stroke="${n?'#E6B800':'#3F9CC8'}" stroke-width="3"/><text y="13" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#1E2A45">${t}</text></g>`;};
    const draw=()=>{
      let s=api.bg()+board();
      s+=DRILL.textBlock(S.text,400,82,700,24,'dq-t').svg;
      [[0,220],[1,580]].forEach(([i,x])=>{s+=`<g transform="translate(${x},176)"><rect x="-150" y="-26" width="300" height="52" rx="16" fill="#F4F7FB" stroke="#B9CCE0" stroke-width="2"/><text x="-104" y="9" text-anchor="middle" class="dq-t" style="font-size:20px;fill:#56627C">${S.s[i*2]}</text><text x="36" y="11" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#1E2A45">${S.s[i*2+1]}</text></g>`;});
      const X=sx();
      X.forEach((x,i)=>{s+=`<rect class="m8-slot" data-s="${i}" x="${x}" y="${RY-38}" width="${SW[i]}" height="76" rx="14" fill="${ok?'#DFF3E3':'#FFFFFF'}" stroke="${ok?'#3F8A2C':'#9AA6B8'}" stroke-width="3" stroke-dasharray="${slots[i]==null?'8 6':'0'}"/>`;});
      const ex=X[4]+SW[4]+SG+8;
      s+=`<text x="${ex}" y="${RY+13}" font-family="Fredoka,sans-serif" font-weight="700" font-size="36" fill="#1E2A45">＝ ${ok?S.res:'？'}</text>`;
      tiles.forEach((T,k)=>{if(drag&&drag.k===k)return;const p=tilePos(k);s+=tileSVG(k,p.x,p.y);});
      if(drag){s+=tileSVG(drag.k,drag.x,drag.y).replace('class="m8-tile"','class="m8-tile drag" opacity=".9"');}
      s+=DRILL.bookPill(S.p);
      stage.innerHTML=s;
    };
    const place=(k,slot)=>{
      const T=tiles[k];if(T.at>=0)slots[T.at]=null;
      if(slot==null){const want=isN(T.t);slot=slots.findIndex((z,i)=>z==null&&(i%2===0)===want);}
      if(slot<0||slot==null){T.at=-1;draw();tell('red',isN(T.t)?'數字的格子都放滿了，點格子裡的卡片可以拿回來。':'符號的格子都放滿了，點格子裡的卡片可以拿回來。');return;}
      if(slots[slot]!=null)tiles[slots[slot]].at=-1;
      slots[slot]=k;T.at=slot;sfx.click();draw();
      if(slots.every(z=>z!=null))check();
    };
    const check=()=>{
      const t=slots.map(k=>tiles[k].t);
      const used=[t[0],t[2],t[4]].map(Number);
      if([...used].sort((a,b)=>a-b).join()!==[...S.nums].sort((a,b)=>a-b).join()){
        tell('red',used.some(v=>!S.nums.includes(v))?`${used.find(v=>!S.nums.includes(v))} 是先算出來的答案，一個算式要用題目裡的數字。`:'題目裡的三個數字都要用到喔！');return;}
      const v=calc(calc(used[0],t[1],used[1]),t[3],used[2]);
      if(v!==S.res){tell('red','算算看，答案不是 '+S.res+'。想一想：哪裡要加、哪裡要減？');return;}
      ok=true;draw();sfx.good();r++;DRILL.setProg('把兩個算式合成一個算式',`${r}/${N}`);
      tell('yellow',`答對了！${t.join('')}＝${S.res}，兩個步驟用一個算式就記下來了。`);
      if(r>=N){controls.innerHTML='';api.done('會把問題用一個算式記下來了！按「下一步」學「由左而右」。');return;}
      controls.innerHTML='';nextBtn('下一題',start);
    };
    stage.style.touchAction='none';
    stage.onpointerdown=e=>{
      if(ok)return;
      const g=e.target.closest('.m8-tile');
      if(!g)return;
      const k=+g.dataset.k,p=svgPt(e),q=tilePos(k);
      drag={k,x:q.x,y:q.y,ox:q.x-p.x,oy:q.y-p.y,sx:p.x,sy:p.y,moved:false};
      try{stage.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();
    };
    stage.onpointermove=e=>{
      if(!drag)return;const p=svgPt(e);
      if(Math.hypot(p.x-drag.sx,p.y-drag.sy)>8)drag.moved=true;
      if(!drag.moved)return;
      drag.x=p.x+drag.ox;drag.y=p.y+drag.oy;
      const g=stage.querySelector('.m8-tile.drag');
      if(g)g.setAttribute('transform',`translate(${drag.x.toFixed(1)},${drag.y.toFixed(1)})`);else draw();
    };
    stage.onpointerup=stage.onpointercancel=e=>{
      if(!drag)return;const d=drag;drag=null;
      const T=tiles[d.k];
      if(!d.moved){ /* 點一下：在格子裡就拿回來，不在就放進第一個空格 */
        if(T.at>=0){slots[T.at]=null;T.at=-1;sfx.click();draw();}else place(d.k);return;}
      if(Math.abs(d.y-RY)<70){
        const X=sx(),want=isN(T.t);
        let best=-1,bd=1e9;X.forEach((x,i)=>{if((i%2===0)!==want)return;const dd=Math.abs(x+SW[i]/2-d.x);if(dd<bd){bd=dd;best=i;}});
        place(d.k,best);
      }else{if(T.at>=0){slots[T.at]=null;T.at=-1;}draw();}
    };
    start();
  }

  /* ---------- 8-2 第 3 關：四則混合計算的約定（點流程圖） ---------- */
  function flowLevel(api){
    const EX=['41－13＋7','90＋12×7','(65＋21)×3','200÷(3＋5)','82－60÷10','180÷3×15'];
    const B={root:{x:40,y:236,w:150,t:['四則混合','計算的約定']},
      yes:{x:220,y:150,w:170,t:['有括號的算式']},no:{x:220,y:322,w:170,t:['沒有括號的算式']},
      paren:{x:430,y:150,w:330,t:['先算括號內的算式'],leaf:1},
      one:{x:430,y:270,w:170,t:['只有加減或','只有乘除']},mix:{x:430,y:374,w:170,t:['加減乘除混合']},
      lr:{x:625,y:270,w:135,t:['由左而右','計算'],leaf:1},md:{x:625,y:374,w:135,t:['先乘除','後加減'],leaf:1}};
    const LINKS=[['root','yes'],['root','no'],['yes','paren'],['no','one'],['no','mix'],['one','lr'],['mix','md']];
    let i=0,path,hl;
    const kind=e=>e.includes('(')?['yes','paren']:/[＋－]/.test(e)&&/[×÷]/.test(e)?['no','mix','md']:['no','one','lr'];
    const draw=()=>{
      const e=EX[i];let s=api.bg()+board();
      s+=`<text x="400" y="112" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="44" fill="#1E2A45">${e}</text>`;
      const c=k=>{const b=B[k];return [b.x+b.w/2,b.y];};
      LINKS.forEach(([a,b])=>{const A=B[a],Bb=B[b];const x1=A.x+A.w,y1=A.y,x2=Bb.x,y2=Bb.y,mx=(x1+x2)/2;
        s+=`<path d="M${x1},${y1} H${mx} V${y2} H${x2}" fill="none" stroke="${path.includes(b)&&(a==='root'||path.includes(a))?'#E6B800':'#B9CCE0'}" stroke-width="${path.includes(b)?5:3}"/>`;});
      Object.entries(B).forEach(([k,b])=>{
        const on=k==='root'||path.includes(k),h=b.t.length>1?62:50;
        s+=`<g class="m8-node" data-k="${k}" style="cursor:pointer"><rect x="${b.x}" y="${b.y-h/2}" width="${b.w}" height="${h}" rx="14" fill="${on?(b.leaf?'#FFE27A':'#DFF3E3'):(b.leaf?'#FFF6E6':'#FFFFFF')}" stroke="${on?(b.leaf?'#E6B800':'#3F8A2C'):(b.leaf?'#E2483D':'#7B9AB8')}" stroke-width="3"/>${b.t.map((t,j)=>`<text x="${b.x+b.w/2}" y="${b.y+(b.t.length>1?(j?22:-4):7)}" text-anchor="middle" class="dq-t" style="font-size:19px">${t}</text>`).join('')}</g>`;
      });
      s+=DRILL.bookPill('112');
      stage.innerHTML=s;
    };
    const start=()=>{
      path=[];DRILL.setProg('照流程圖找出怎麼算',`${i}/${EX.length}`);
      draw();tell('ice',`「${EX[i]}」要怎麼算？從左邊開始，點流程圖的方框，一步一步走到答案。`);
      pnl(`<p class="q-prompt">先看算式有沒有括號，點對的方框。</p>`);
      stage.onclick=e=>{
        const g=e.target.closest('.m8-node');if(!g)return;
        const k=g.dataset.k,want=kind(EX[i]),need=want[path.length];
        if(!need||k==='root'||path.includes(k))return;
        if(k===need){
          sfx.good();path.push(k);
          const nx=want[path.length];
          if(nx&&B[nx].leaf)path.push(nx);
          draw();
          if(path.length===want.length){
            stage.onclick=null;i++;DRILL.setProg('照流程圖找出怎麼算',`${i}/${EX.length}`);
            const leaf=B[path[path.length-1]].t.join('');
            tell('yellow',`答對了！「${EX[i-1]}」要${leaf.replace('的算式','')}。`);
            if(i>=EX.length){controls.innerHTML='';api.done('會用四則混合計算的約定了！按「下一步」去「計算挑戰」。');return;}
            controls.innerHTML='';nextBtn('下一個算式',start);
          }else{tell('ice','對了！再往右走一步：這個算式只有加減或只有乘除，還是加減乘除混合？');pnl(`<p class="q-prompt">看看算式裡有哪些符號。</p>`);}
        }else{
          sfx.bad();
          const tip={yes:'這個算式沒有括號喔！',no:'看清楚，這個算式有括號！',one:'這個算式裡有加減，也有乘除。',mix:'這個算式只有加減，或只有乘除。'}[k]||'先從左邊的方框開始走。';
          tell('red',tip);
        }
      };
    };
    start();
  }

  /* ---------- 8-2 加分關：動動腦 3□2□1（p.112） ---------- */
  function brainLevel(api){
    const TG=[0,1,2,3],SY=['＋','－','×','÷'];let r=0,a,b,par;
    const build=()=>{const x=`${SY[a]}`,y=`${SY[b]}`;return par===1?`(3${x}2)${y}1`:par===2?`3${x}(2${y}1)`:`3${x}2${y}1`;};
    const draw=(ok)=>{
      let s=api.bg()+board();
      s+=`<text x="400" y="118" text-anchor="middle" class="dq-t" style="font-size:24px">點方框換符號，讓算式的答案是 ${TG[r]}</text>`;
      const y=250,X=[150,260,370,480,590];
      s+=`<text x="${X[0]}" y="${y+22}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="64">3</text><text x="${X[2]}" y="${y+22}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="64">2</text><text x="${X[4]}" y="${y+22}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="64">1</text>`;
      if(par===1)s+=`<text x="${X[0]-48}" y="${y+22}" font-family="Fredoka,sans-serif" font-size="70" fill="#E2483D">(</text><text x="${X[2]+26}" y="${y+22}" font-family="Fredoka,sans-serif" font-size="70" fill="#E2483D">)</text>`;
      if(par===2)s+=`<text x="${X[2]-50}" y="${y+22}" font-family="Fredoka,sans-serif" font-size="70" fill="#E2483D">(</text><text x="${X[4]+22}" y="${y+22}" font-family="Fredoka,sans-serif" font-size="70" fill="#E2483D">)</text>`;
      [[1,a],[3,b]].forEach(([p,v],j)=>{s+=`<g class="m8-box" data-j="${j}" style="cursor:pointer"><rect x="${X[p]-44}" y="${y-50}" width="88" height="88" rx="16" fill="${ok?'#DFF3E3':'#FFF3C4'}" stroke="${ok?'#3F8A2C':'#E6B800'}" stroke-width="4"/><text x="${X[p]}" y="${y+18}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="54" fill="#1E2A45">${SY[v]}</text></g>`;});
      s+=`<text x="706" y="${y+22}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="60">＝ ${TG[r]}</text>`;
      s+=DRILL.bookPill('112');
      stage.innerHTML=s;
    };
    const start=()=>{
      a=0;b=0;par=0;DRILL.setProg('加分關卡：填符號讓算式成立',`${r}/${TG.length}`);
      draw();tell('rock',`挑戰題！點方框換成 ＋、－、×、÷，也可以加括號，讓答案是 ${TG[r]}。`);
      const box=pnl(`<p class="q-prompt">括號要加在哪裡？</p><div class="answers m8-par" style="grid-template-columns:repeat(3,minmax(0,1fr))"><button class="ans right" data-p="0">不加括號</button><button class="ans" data-p="1">(3 □ 2)</button><button class="ans" data-p="2">(2 □ 1)</button></div><button class="primary-btn wide" id="m8chk">算算看</button>`);
      box.querySelectorAll('.m8-par .ans').forEach(btn=>btn.onclick=()=>{par=+btn.dataset.p;box.querySelectorAll('.m8-par .ans').forEach(x=>x.classList.toggle('right',x===btn));sfx.click();draw();});
      $('#m8chk').onclick=()=>{
        const e=build(),v=evalE(e);
        if(Math.abs(v-TG[r])<1e-9){
          draw(true);sfx.good();stage.onclick=null;r++;DRILL.setProg('加分關卡：填符號讓算式成立',`${r}/${TG.length}`);
          tell('yellow',`答對了！${e}＝${TG[r-1]}。`);
          if(r>=TG.length){controls.innerHTML='';api.done('動動腦全部過關！你是四則計算高手！');return;}
          controls.innerHTML='';nextBtn('下一題',start);
        }else{sfx.bad();tell('red',Number.isInteger(v)?`${e} 算出來是 ${v}，不是 ${TG[r]}。記得先算括號、先乘除後加減。`:`${e} 除不盡喔！換別的符號試試看。`);}
      };
      stage.onclick=e=>{const g=e.target.closest('.m8-box');if(!g)return;if(g.dataset.j==='0')a=(a+1)%4;else b=(b+1)%4;sfx.click();draw();};
    };
    start();
  }

  /* ================= 背景 ================= */
  const awning=(c1,c2)=>{let s='';for(let i=0;i<16;i++)s+=`<rect x="${i*50}" y="0" width="50" height="34" fill="${i%2?c2:c1}"/><path d="M${i*50},34 a25,16 0 0 0 50,0Z" fill="${i%2?c2:c1}"/>`;return s;};
  const BG={
    '8-1':()=>`<rect width="800" height="450" fill="#FFF6E0"/>${awning('#E2483D','#FFFFFF')}<rect y="400" width="800" height="50" fill="#E9C98A"/><path d="M0,400 H800" stroke="#C08A50" stroke-width="3"/>`,
    '8-2':()=>`<rect width="800" height="450" fill="#E8F6EE"/>${awning('#3F9CC8','#FFFFFF')}<rect y="400" width="800" height="50" fill="#BFE3CC"/><path d="M0,400 H800" stroke="#5FAE49" stroke-width="3"/>`
  };
  BG.all=BG['8-1'];

  /* ================= 互動課程 ================= */
  const lv=(label,p,quizG,fn,x)=>({label,p,quizG,play:api=>fn({...api,bg:()=>DRILL.bg()}),...(x||{})});
  const LESSONS={
    '8-1':{title:'兩步驟的併式',master:'併式高手',pages:'100～107',who:'yellow',
      hello:'我是黃皮敏敏！兩個步驟的問題，可以用「一個算式」記下來。一起去美食展看看！',
      levels:[
        lv('變成一個算式','100～101','A',joinLevel),
        lv('由左而右','100～101','A',api=>steps(api,{task:'點出先算的部分，一步一步算',rounds:[
          {text:'妙妙買小吃：65＋80＋55',exprs:['65＋80＋55'],u:'元',p:'100'},
          {text:'公車上的人數：32－11＋8',exprs:['32－11＋8'],u:'人',p:'101'},
          {text:'做做看：72＋13＋41',exprs:['72＋13＋41'],p:'101'},
          {text:'做做看：46－8＋45',exprs:['46－8＋45'],p:'101'}]})),
        lv('括號先算','102～103','A',api=>steps(api,{task:'有括號，先算括號',rounds:[
          {text:'品睿有 80 元，買了 27 元的礦泉水和 33 元的熱狗。兩種做法比一比！',labels:['豆豆的做法','妮妮的做法'],exprs:['80－27－33','80－(27＋33)'],p:'102',
            ask:{q:'兩種做法的答案一樣嗎？',o:['一樣，都是 20 元','不一樣'],ok:'答對了！都是 20 元。妮妮先算的部分用括號包起來。',no:'看看兩邊最後的答案。'}},
          {text:'壽司原價 72 元，特價便宜 15 元。付 100 元，會找回多少元？',pick:{o:['100－(72－15)','100－(72＋15)','100－72－15','100－15'],tip:'先算一盒特價壽司是多少元，要用括號包起來。'},u:'元',p:'103'},
          {text:'合唱團女生 37 人，男生比女生少 14 人。合唱團共有多少人？',pick:{o:['37＋(37－14)','37＋(37＋14)','37－14','37＋14'],tip:'先算男生有多少人：比女生少，要用減的。'},u:'人',p:'103'}]})),
        lv('乘除兩步驟','104～107','B',api=>steps(api,{task:'選出併式，再一步一步算',rounds:[
          {text:'山東包子店：肉包一顆 18 元，一盒 8 顆。爸爸買了 3 盒肉包，共花了多少元？',pick:{o:['(18×8)×3','18×3','18×8÷3','(12×8)×3'],tip:'先算 1 盒肉包的價錢：一盒有 8 顆。'},u:'元',p:'104'},
          {text:'6 人買了 3 袋雞蛋糕，每袋 40 元，每人出的錢一樣多。一人要付多少元？',pick:{o:['40×3÷6','40×6÷3','40×3×6','40÷3×6'],tip:'先算 3 袋雞蛋糕共多少元，再平分給 6 人。'},u:'元',p:'105'},
          {text:'72 顆丸子串成 24 串，賣出 8 串，共賣出幾顆丸子？',pick:{o:['72÷24×8','72÷8×24','72÷24＋8','72×24÷8'],tip:'先算一串有幾顆。'},u:'顆',p:'105'},
          {text:'一打鉛筆 12 枝，買了 2 打共 144 元。一枝鉛筆多少元？',pick:{o:['144÷(12×2)','144÷12×2','144÷(12÷2)','144×2÷12'],tip:'先算 2 打共有幾枝，要用括號包起來。'},u:'元',p:'106'}]})),
        lv('答案一樣嗎','103、107',['A','B'],api=>steps(api,{task:'兩個算式都算算看，答案一樣嗎？',rounds:[
          {text:'答案一樣嗎？',exprs:['30－18＋7','30－(18＋7)'],p:'103',ask:{q:'兩個算式的答案一樣嗎？',o:['不一樣','一樣'],ok:'答對了！19 和 5 不一樣，括號改變了先算的部分。',no:'看看兩邊最後的答案：19 和 5。'}},
          {text:'答案一樣嗎？',exprs:['(18×8)×3','18×8×3'],p:'104',ask:{q:'兩個算式的答案一樣嗎？',o:['一樣','不一樣'],ok:'答對了！都是 432。沒有括號時也是先算 18×8，所以括號可以不寫。',no:'看看兩邊最後的答案。'}},
          {text:'答案一樣嗎？',exprs:['480÷24÷2','480÷(24÷2)'],p:'107',ask:{q:'兩個算式的答案一樣嗎？',o:['不一樣','一樣'],ok:'答對了！10 和 40 不一樣。',no:'看看兩邊最後的答案：10 和 40。'}}]})),
        {label:'併式練習',g:['A','B'],n:6,p:'100～107',intro:'選出算式，再用紙筆算一算！'}
      ],
      notes:[
        ['day','把問題用一個算式記下來（p.100）',['兩個步驟的問題，可以用一個算式記下來，再算算看。','例：65＋80＝145、145＋55＝200 → 65＋80＋55＝200。']],
        ['ice','加減混合（p.102）',['在加減混合的算式中，如果有括號時，就先算括號的部分；','如果沒有括號，就由左而右一步一步算。','我們用 ( ) 表示先算的部分：80－(27＋33)＝80－60＝20。']],
        ['body','乘除混合（p.106）',['在乘除混合的算式中，如果有括號時，就先算括號的部分；','如果沒有括號，就由左而右一步一步算。','(18×8)×3 和沒有括號時的計算順序一樣，可以直接寫成 18×8×3。']],
        ['night','答案一樣嗎？（p.103、107）',['括號會改變先算的部分，答案可能不一樣。','30－18＋7＝19，30－(18＋7)＝5。','480÷24÷2＝10，480÷(24÷2)＝40。']]
      ]},
    '8-2':{title:'併式與四則混合',master:'四則計算高手',pages:'108～114',who:'yellow',
      hello:'這一課加減乘除混在一起！記住口訣：有括號先算括號，再來先乘除、後加減。',
      levels:[
        lv('先乘除後加減','108～109','C',api=>steps(api,{task:'選出併式，再一步一步算',rounds:[
          {text:'動物園學生票 30 元，成人票 60 元。買 1 張學生票和 2 張成人票，共要付多少元？',pick:{o:['30＋(60×2)','(30＋60)×2','30×2＋60','30＋60'],tip:'先算 2 張成人票的錢。'},u:'元',p:'108',
            ask:{q:'30＋(60×2) 的括號可以省略，寫成 30＋60×2 嗎？',o:['可以，因為乘法要先算','不可以'],ok:'答對了！先乘除後加減，括號可以省略。',no:'沒有括號時，30＋60×2 也是先算 60×2 喔！'}},
          {text:'一張 500 元鈔票，買了 3 個冰淇淋，一個 65 元，會找回多少元？',pick:{o:['500－65×3','(500－65)×3','500－65','500＋65×3'],tip:'先算 3 個冰淇淋共多少元，再從 500 元扣掉。'},u:'元',p:'108'},
          {text:'買 3 個便當和 3 瓶果汁，便當一個 85 元，果汁一瓶 30 元，共花多少元？',pick:{o:['(85＋30)×3','85＋30×3','85×3＋30','85＋30'],tip:'先算 1 個便當和 1 瓶果汁共多少元，再算 3 份。'},u:'元',p:'109',
            ask:{q:'(85＋30)×3 的括號可以省略嗎？',o:['不可以，省略後會先算 30×3','可以，答案一樣'],ok:'答對了！拿掉括號會先算乘法，答案就變了。',no:'拿掉括號，85＋30×3 要先算哪一部分？'}},
          {text:'鑰匙圈原價 69 元，今天特價 54 元。買 4 個，比原價省了多少元？',pick:{o:['(69－54)×4','69－54×4','69×4－54','(69＋54)×4'],tip:'先算買一個省了多少元。'},u:'元',p:'109'}]})),
        lv('加減與除','110～111','D',api=>steps(api,{task:'選出併式，再一步一步算',rounds:[
          {text:'每 8 個哈密瓜裝一箱。昨天採收 36 箱，今天採收 400 個，兩天共幾箱？',pick:{o:['36＋(400÷8)','(36＋400)÷8','36×8＋400','400÷8'],tip:'先算今天的 400 個可以裝成幾箱。'},u:'箱',p:'110'},
          {text:'宇翔有 500 元，和姐姐合買 360 元的蛋糕，兩人出的錢一樣多，宇翔還剩多少元？',pick:{o:['500－(360÷2)','(500－360)÷2','500－360','500＋360÷2'],tip:'先算一人要出多少元。'},u:'元',p:'110'},
          {text:'甲班 24 人、乙班 26 人，共要摺 300 個聖誕老公公，每人摺一樣多。每人摺幾個？',pick:{o:['300÷(24＋26)','300÷24＋26','300÷24','300÷26'],tip:'先算兩班共有幾人，要用括號包起來。'},u:'個',p:'111'},
          {text:'170 顆雞蛋打破 8 顆，剩下的每 6 顆裝一盒，可以裝成幾盒？',pick:{o:['(170－8)÷6','170－8÷6','(170＋8)÷6','170÷6－8'],tip:'先算剩下幾顆，要用括號包起來。'},u:'盒',p:'111'}]})),
        lv('四則混合約定','112','E',flowLevel),
        lv('計算挑戰','112','E',api=>steps(api,{task:'點出先算的部分，一步一步算到答案',rounds:['41－13＋7','90＋12×7','(65＋21)×3','200÷(3＋5)','82－60÷10','180÷3×15'].map(e=>({text:'算算看：'+e,exprs:[e],p:'112'}))})),
        {label:'四則練習',g:['C','D','E','F'],n:6,p:'108～114',intro:'先想一想要先算哪裡，再用紙筆算！'},
        lv('加分：動動腦','112',null,brainLevel,{bonus:true})
      ],
      notes:[
        ['day','先乘除後加減（p.108、110）',['當算式中同時有加、減和乘時，要先算乘的部分，再算加、減。','當算式中同時有加、減和除時，要先算除的部分，再算加、減。']],
        ['ice','括號可以省略嗎？（p.108～111）',['30＋(60×2) 可以寫成 30＋60×2，答案一樣。','(20＋3)×5＝115，20＋3×5＝35，括號不能省略。']],
        ['body','四則混合計算的約定（p.112）',['有括號的算式：先算括號內的算式。','沒有括號，只有加減或只有乘除：由左而右計算。','沒有括號，加減乘除混合：先乘除後加減。']]
      ]}
  };

  return MATHUNIT.make({no:'八',name:'整數四則計算',pages:'99～114',GROUPS,LESSONS,BG,review,
    _test:{tok,nextOp,applyOp,evalE}});
})();
