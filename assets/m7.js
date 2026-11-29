/* 皮皮學習樂園：數學四上 第七單元 小數（課本 p.85～98）。
   題庫（GROUPS，題號固定、固定數字）、看圖題的圖（DRILL.ART）、互動關、重點整理、背景都在這個檔。
   題目只改這裡，改完在 E:\Sophia\國小教材 執行 node design/tools/math-bank-md.js 7 → 數學/數學四上-第七單元-題庫.md。
   百格板、定位板、公尺尺、直式都由程式畫。 */
const M7=(()=>{
  const {one,pic,fill,tf,multi,order,match,num}=MATHUNIT;
  const ART=DRILL.ART;
  const BLUE='#6AAEE6',LINE='#9AA6BC',INK='#1E2A45',RED='#E2483D';

  /* ---------- 畫圖小工具 ---------- */
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const T=(x,y,t,px=24,fillc='',anchor='middle',extra='')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" class="dq-t" style="font-size:${px}px${fillc?';fill:'+fillc:''}" ${extra}>${t}</text>`;
  const N=(x,y,t,px=40,fillc='',extra='')=>`<text x="${x}" y="${y}" text-anchor="middle" style="font:700 ${px}px Fredoka,sans-serif;fill:${fillc||INK};font-variant-numeric:tabular-nums" ${extra}>${t}</text>`;
  const board=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" class="dq-board"/>`;
  const d2=h=>(h/100).toFixed(2);                 /* 幾個 0.01 → '0.43' */
  const sh=h=>String(+(h/100).toFixed(2));        /* 末位的 0 省略 → '0.4' */
  const vtext=(x,y,s,px)=>[...s].map((c,i)=>T(x,y+i*px*1.05,c,px)).join('');
  /* SVG 分數（中心 x，分數線在 y） */
  const frS=(x,y,n,d,px=30)=>`${N(x,y-px*.22,n,px)}<path d="M${x-px*.95},${y} H${x+px*.95}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>${N(x,y+px*.95,d,px)}`;
  const frH=(n,d)=>`<span class="frac"><span class="fr"><i>${n}</i><i>${d}</i></span></span>`;

  /* 百格板：左上 (x,y)、邊長 s；col(i) 是第 i 格的顏色（i＝直行×10＋橫列，從左邊一直行一直行、由上往下數，和課本一樣） */
  function grid100(x,y,s,col,id=''){
    const c=s/10;let g='';
    for(let i=0;i<100;i++){
      const cx=x+Math.floor(i/10)*c,cy=y+(i%10)*c;
      g+=`<rect ${id?`id="${id}${i}" data-i="${i}"`:''} x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" width="${c.toFixed(1)}" height="${c.toFixed(1)}" fill="${col(i)||'#FFFFFF'}" stroke="${LINE}" stroke-width="1"/>`;
    }
    return g+`<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="none" stroke="#56627C" stroke-width="3" pointer-events="none"/>`;
  }
  /* 看圖題：百格板塗了 n 格 */
  [2,5,8,32,36,67].forEach(n=>{ART['m7-g'+n]=()=>grid100(-95,-95,190,i=>i<n?BLUE:'');});

  /* 王爺爺的菜園（課本 p.88）：辣椒 1、茄子 9、洋蔥 10、高麗菜 25、菠菜 55 格 */
  const VEG={c:'#F4B6A8',e:'#D3C0EC',o:'#F6DFA0',k:'#DCEFAE',s:'#A9D8B4'};
  const vegOf=i=>{const col=Math.floor(i/10),row=i%10;if(col===0)return row===0?'c':'e';if(col===1)return 'o';if(col<4||(col===4&&row<5))return 'k';return 's';};
  ART['m7-plot']=()=>grid100(-95,-80,180,i=>VEG[vegOf(i)])
    +`<path d="M-86,-96 V-84" stroke="${INK}" stroke-width="1.6"/><path d="M-90,-88 L-86,-82 L-82,-88" fill="none" stroke="${INK}" stroke-width="1.6"/>`+T(-60,-92,'辣椒',14)
    +vtext(-86,-30,'茄子',14)+vtext(-68,-50,'洋蔥',14)+T(-41,-20,'高麗',14)+T(-41,-3,'菜',14)+T(40,30,'菠菜',16);

  /* 圖卡：1（一大片）、0.1（一長條）、0.01（一小塊） */
  const FLAT=(x,y,s=60)=>`<g transform="translate(${x},${y})"><rect width="${s}" height="${s}" fill="#8FB8F0" stroke="#3F6FB0" stroke-width="2"/>${Array.from({length:9},(_,k)=>{const q=(s/10*(k+1)).toFixed(1);return `<path d="M${q},0V${s}M0,${q}H${s}" stroke="#3F6FB0" stroke-width=".7"/>`}).join('')}</g>`;
  const STICK=(x,y,h=60,w=8)=>`<g transform="translate(${x},${y})"><rect width="${w}" height="${h}" fill="#F5B27A" stroke="#B5652A" stroke-width="1.5"/>${Array.from({length:9},(_,k)=>`<path d="M0,${(h/10*(k+1)).toFixed(1)}H${w}" stroke="#B5652A" stroke-width=".7"/>`).join('')}</g>`;
  const CUBE=(x,y,s=8)=>`<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#FFF6E6" stroke="#B5652A" stroke-width="1.5"/>`;
  function tiles(a,b,c){
    const wa=a*68,wb=b*13,wc=Math.min(c,5)*12,gap=24;
    const W=wa+(a&&b?gap:0)+wb+((a||b)&&c?gap:0)+wc;let x=-W/2,s='';
    for(let i=0;i<a;i++)s+=FLAT(x+i*68,-30);x+=wa+(a&&b?gap:0);
    for(let i=0;i<b;i++)s+=STICK(x+i*13,-30);x+=wb+((a||b)&&c?gap:0);
    for(let i=0;i<c;i++)s+=CUBE(x+(i%5)*12,-30+Math.floor(i/5)*12);
    return s;
  }
  ART['m7-t043']=()=>tiles(0,4,3);
  ART['m7-t257']=()=>tiles(2,5,7);
  ART['m7-t134']=()=>tiles(1,2,14);

  /* ---------- 題庫（GROUPS 的順序就是「全部題目」的順序） ---------- */
  const GROUPS=[
    {g:'A',name:'認識二位小數',pages:'86～89',items:[
      one('A1','一張正方形色紙平分成 10 份，其中 1 份是多少張？',['0.1 張','0.01 張','1 張','10 張'],'86','1 張平分成 10 份，1 份是十分之一張'),
      one('A2','把這張色紙繼續平分成 100 份，其中 1 份是多少張？',['0.01 張','0.1 張','0.001 張','100 張'],'86','100 份裡的 1 份，看小數怎麼記'),
      num('A3','一張色紙平分成 100 份，塗色部分是多少張？',[{a:'0.02',u:'張'}],'86','一格是 0.01 張，數一數塗了幾格',{art:'m7-g2',desc:'百格板，塗了 2 格',w:['0.2 張','2 張','0.002 張']}),
      num('A4','一張色紙平分成 100 份，塗色部分是多少張？',[{a:'0.05',u:'張'}],'86','一格是 0.01 張，數一數塗了幾格',{art:'m7-g5',desc:'百格板，塗了 5 格',w:['0.5 張','5 張','0.15 張']}),
      num('A5','一張色紙平分成 100 份，塗色部分是多少張？',[{a:'0.08',u:'張'}],'86','一格是 0.01 張，數一數塗了幾格',{art:'m7-g8',desc:'百格板，塗了 8 格',w:['0.8 張','8 張','0.18 張']}),
      tf('A6','0.10 和 0.1 一樣大。',true,'87','看小數點後末位的 0 可不可以省略','0.10 和 0.1 一樣大，小數點後末位的 0 可以省略。'),
      num('A7','一張色紙平分成 100 份，塗色部分是多少張？',[{a:'0.32',u:'張'}],'88','一整排 10 格是 0.1，先數有幾排，再數剩下幾格',{art:'m7-g32',desc:'百格板，塗了 3 整排又 2 格（32 格）',w:['3.2 張','0.23 張','32 張']}),
      tf('A8','1.00 可以記成 1。',true,'88','看 100 個 0.01 合起來是多少','1.00 和 1 一樣大，小數點後的 0 可以省略。'),
      num('A9','王爺爺的地平分成 100 等分，高麗菜種了多少塊地？',[{a:'0.25',u:'塊'}],'88','數一數高麗菜有幾格，一格是 0.01 塊',{art:'m7-plot',desc:'王爺爺的菜園百格圖：辣椒 1 格、茄子 9 格、洋蔥 1 整排（10 格）、高麗菜 2 整排又 5 格（25 格）、菠菜 55 格',w:['2.5 塊','0.52 塊','25 塊']}),
      num('A10','王爺爺的地平分成 100 等分，菠菜種了多少塊地？',[{a:'0.55',u:'塊'}],'88','數一數菠菜有幾格，一格是 0.01 塊',{art:'m7-plot',desc:'王爺爺的菜園百格圖（同 A9）',w:['5.5 塊','0.45 塊','55 塊']}),
      num('A11','玫瑰花圃平分成 100 格：0.25 塊種灰玫瑰、0.5 塊種紅玫瑰、0.05 塊種藍玫瑰，剩下的種白玫瑰。白玫瑰種多少塊？',[{a:'0.2',u:'塊'}],'89','0.25 是 25 格、0.5 是 50 格、0.05 是 5 格，100 格減掉塗色的格子',{w:['0.25 塊','0.02 塊','0.8 塊']}),
      pic('A12','m7-g36','1 張紙平分成 100 份，塗色部分是多少張？',['0.36 張','3.6 張','0.63 張','36 張'],'89','一整排 10 格是 0.1，先數有幾排，再數剩下幾格',{desc:'百格板，塗了 3 整排又 6 格（36 格）'}),
      num('A13','1 張紙平分成 100 份，塗色部分是多少張？',[{a:'0.67',u:'張'}],'89','一整排 10 格是 0.1，先數有幾排，再數剩下幾格',{art:'m7-g67',desc:'百格板，塗了 6 整排又 7 格（67 格）',w:['6.7 張','0.76 張','0.57 張']}),
      num('A14','照順序填填看：0.94 → 0.95 →（甲）→ 0.97 →（乙）→ 0.99 →（丙）',[{l:'甲',a:'0.96'},{l:'乙',a:'0.98'},{l:'丙',a:'1'}],'89','每次多 1 個 0.01；0.99 再多 1 個 0.01 就是 100 個 0.01',{w:['甲 0.96，乙 0.98，丙 0.100','甲 0.96，乙 0.98，丙 0.910','甲 0.69，乙 0.89，丙 1']})
    ]},
    {g:'B',name:'定位板和讀法',pages:'87～90、97',items:[
      num('B1','9 個 0.01 合起來是多少張色紙？',[{a:'0.09',u:'張'}],'87','0.01 記在百分位，9 個就在百分位記 9',{w:['0.9 張','9 張','0.009 張']}),
      num('B2','10 個 0.01 合起來是多少張色紙？',[{a:'0.1',u:'張'}],'87','10 個 0.01 合起來，要向十分位進 1',{w:['0.01 張','1 張','0.11 張']}),
      num('B3','11 個 0.01 合起來是多少張色紙？',[{a:'0.11',u:'張'}],'87','10 個 0.01 是 0.1，再多 1 個 0.01',{w:['1.1 張','0.011 張','0.12 張']}),
      multi('B4','下面哪些和 0.1 一樣大？',['0.10','10 個 0.01'],['0.01','100 個 0.01'],'87','10 個 0.01 是 0.10，末位的 0 可以省略'),
      one('B5','0.11 怎麼讀？',['零點一一','零點十一','十一點零','零點零一一'],'87','小數點後面的數字一個一個讀'),
      match('B6','定位板上的位置',[['個位','記有幾個 1'],['十分位','記有幾個 0.1'],['百分位','記有幾個 0.01']],'87','看定位板旁邊的說明'),
      num('B7','4 個 0.1 和 3 個 0.01 合起來是多少？','0.43','90','0.1 記在十分位，0.01 記在百分位',{art:'m7-t043',desc:'圖卡：4 條 0.1、3 塊 0.01',w:['0.34','4.3','0.403']}),
      num('B8','2 個 1、5 個 0.1 和 7 個 0.01 合起來是多少？','2.57','90','1 記在個位、0.1 記在十分位、0.01 記在百分位',{art:'m7-t257',desc:'圖卡：2 片 1、5 條 0.1、7 塊 0.01',w:['25.7','2.75','0.257']}),
      one('B9','2.57 怎麼讀？',['二點五七','二點五十七','二十五點七','二點五七零'],'90','小數點後面的數字一個一個讀'),
      num('B10','1 個 1、2 個 0.1 和 14 個 0.01 合起來是多少？','1.34','90','14 個 0.01 是 1 個 0.1 和 4 個 0.01',{art:'m7-t134',desc:'圖卡：1 片 1、2 條 0.1、14 塊 0.01',w:['1.24','2.34','1.214']}),
      num('B11','5.69 是幾個 1、幾個 0.1 和幾個 0.01 合起來的？',[{a:'5',u:'個 1'},{a:'6',u:'個 0.1'},{a:'9',u:'個 0.01'}],'90','個位是幾個 1，十分位是幾個 0.1，百分位是幾個 0.01',{w:['9 個 1，6 個 0.1，5 個 0.01','5 個 1，9 個 0.1，6 個 0.01','56 個 1，0 個 0.1，9 個 0.01']}),
      num('B12','4 個 1、7 個 0.1 和 16 個 0.01 合起來是多少？','4.86','90','16 個 0.01 是 1 個 0.1 和 6 個 0.01',{w:['4.716','4.76','5.76']}),
      num('B13','9.04 是幾個 1、幾個 0.1 和幾個 0.01 合起來的？',[{a:'9',u:'個 1'},{a:'0',u:'個 0.1'},{a:'4',u:'個 0.01'}],'90','十分位是 0，表示沒有 0.1',{w:['9 個 1，4 個 0.1，0 個 0.01','4 個 1，0 個 0.1，9 個 0.01','9 個 1，0 個 0.1，0 個 0.01']}),
      one('B14','「37.24」的讀法，哪一個是正確的？',['三十七點二四','三七點二四','三十七點二十四'],'90','小數點左邊照整數讀，右邊的數字一個一個讀'),
      num('B15','32.45 的十分位數字是幾？十位數字是幾？',[{l:'十分位',a:'4'},{l:'十位',a:'3'}],'97','小數點右邊第一位是十分位，左邊第二位是十位',{w:['十分位 3，十位 4','十分位 5，十位 2','十分位 2，十位 3']})
    ]},
    {g:'C',name:'長度與小數',pages:'91',items:[
      fill('C1','1 公分＝（　）公尺',['0.01','0.1','1','100'],'91','1 公尺平分成 100 等分，1 等分是 1 公分'),
      num('C2','3 公分是幾公尺？',[{a:'0.03',u:'公尺'}],'91','1 公分是 0.01 公尺',{w:['0.3 公尺','3 公尺','0.003 公尺']}),
      num('C3','10 公分是幾公尺？',[{a:'0.1',u:'公尺'}],'91','10 公分是 10 個 0.01 公尺',{w:['0.01 公尺','1 公尺','10 公尺']}),
      num('C4','11 公分是幾公尺？',[{a:'0.11',u:'公尺'}],'91','11 公分是 11 個 0.01 公尺',{w:['1.1 公尺','0.011 公尺','11 公尺']}),
      num('C5','60 公分是幾公尺？',[{a:'0.6',u:'公尺'}],'91','60 公分是 60 個 0.01 公尺',{w:['0.06 公尺','6 公尺','60 公尺']}),
      num('C6','奇奇立定跳遠跳了 1 公尺 9 公分，是幾公尺？',[{a:'1.09',u:'公尺'}],'91','9 公分是 0.09 公尺',{w:['1.9 公尺','19 公尺','1.009 公尺']}),
      num('C7','妙妙立定跳遠跳了 120 公分，是幾公尺？',[{a:'1.2',u:'公尺'}],'91','120 公分是 1 公尺 20 公分',{w:['12 公尺','1.02 公尺','0.12 公尺']}),
      num('C8','豆豆立定跳遠跳了 1 公尺 30 公分，是幾公尺？',[{a:'1.3',u:'公尺'}],'91','30 公分是 0.3 公尺',{w:['1.03 公尺','13 公尺','130 公尺']}),
      num('C9','妮妮立定跳遠跳了 1.28 公尺，是幾公尺幾公分？',[{a:'1',u:'公尺'},{a:'28',u:'公分'}],'91','0.28 公尺是 28 個 0.01 公尺',{w:['1 公尺，2 公分','12 公尺，8 公分','1 公尺，280 公分']})
    ]},
    {g:'D',name:'小數比大小',pages:'92、98',items:[
      one('D1','跳高選手的身高：甲 1.5 公尺、乙 1.47 公尺、丙 1.52 公尺。誰最高？',['丙','甲','乙'],'92','先比個位，再比十分位，最後比百分位；1.5＝1.50'),
      one('D2','跳高選手的身高：甲 1.5 公尺、乙 1.47 公尺、丙 1.52 公尺。誰最矮？',['乙','甲','丙'],'92','個位都相同，再比十分位'),
      order('D3','把甲、乙、丙的身高，從最高排到最矮',['丙 1.52 公尺','甲 1.5 公尺','乙 1.47 公尺'],'92','1.5 可以看成 1.50，再一位一位比'),
      tf('D4','比較兩個小數的大小，要從最高位開始比。',true,'92','看課本先比哪一位','先比最高位，相同再比下一位。'),
      fill('D5','2.1（　）1.92',['＞','＜','＝'],'92','先比個位：2 和 1'),
      fill('D6','二點零五（　）1.5',['＞','＜','＝'],'92','二點零五寫成 2.05，先比個位'),
      fill('D7','3.46（　）3.6',['＜','＞','＝'],'92','個位一樣，再比十分位'),
      fill('D8','四點八二（　）4.82',['＝','＞','＜'],'92','四點八二寫成小數是多少'),
      fill('D9','0.59（　）0.6',['＜','＞','＝'],'98','個位一樣，再比十分位：5 和 6'),
      fill('D10','80.7（　）8.07',['＞','＜','＝'],'98','先比整數部分：80 和 8'),
      fill('D11','10.1（　）9.52',['＞','＜','＝'],'98','先比整數部分：10 和 9'),
      fill('D12','14.3（　）14.31',['＜','＞','＝'],'98','14.3＝14.30，再比百分位')
    ]},
    {g:'E',name:'小數加減計算',pages:'93～97',items:[
      num('E1','4.25＋2.64＝？','6.89','93','小數點對齊，從百分位開始一位一位加',{w:['6.79','6.98','68.9']}),
      num('E2','1.2＋1.25＝？','2.45','93','小數點要對齊：1.2 的 2 要對齊 1.25 的 2',{w:['1.37','2.55','13.7']}),
      tf('E3','做小數加法直式計算時，小數點要對齊。',true,'93','看小數加法直式怎麼寫','小數點對齊，相同的位才能相加。'),
      num('E4','2.02＋0.88＝？','2.9','94','百分位 2＋8＝10，要向十分位進 1',{w:['2.8','2.09','3.9']}),
      fill('E5','2.02＋0.88 算出 2.90，2.90 也可以寫成（　）',['2.9','2.09','29','0.29'],'94','小數點後末位的 0 可以省略'),
      num('E6','8.3＋12.75＝？','21.05','94','小數點要對齊：8.3 的 3 對齊 12.75 的 7',{w:['13.58','20.05','21.5']}),
      num('E7','2.38－2.13＝？','0.25','95','小數點對齊，從百分位開始一位一位減',{w:['0.35','2.25','0.15']}),
      num('E8','2.34－1.75＝？','0.59','95','4 個 0.01 減 5 個 0.01 不夠減，向十分位借 1',{w:['1.41','0.69','0.49']}),
      one('E9','算 2.34－1.75 時，百分位 4 減 5 不夠減，向十分位借 1，換成什麼再減？',['10 個 0.01','10 個 0.1','1 個 0.01','100 個 0.01'],'95','看直式旁邊的說明：借 1 個 0.1'),
      num('E10','5.29－0.99＝？','4.3','95','百分位 9－9＝0，末位的 0 可以省略',{w:['4.2','5.3','4.39']}),
      num('E11','18.24－7.76＝？','10.48','95','不夠減就向前一位借 1',{w:['11.52','10.58','11.48']}),
      num('E12','19－7.56＝？','11.44','96','19 可以想成 19.00，再一位一位減',{w:['12.56','11.54','12.44']}),
      num('E13','3.5＋1.72＝？','5.22','97','小數點要對齊：3.5 的 5 對齊 1.72 的 7',{w:['5.12','2.07','4.22']}),
      num('E14','11－7.25＝？','3.75','97','11 可以想成 11.00，再一位一位減',{w:['4.25','3.85','4.75']})
    ]},
    {g:'F',name:'小數應用題',pages:'93～98',items:[
      num('F1','媽媽包肉粽用了 4.25 公斤的糯米，包甜粽用了 2.64 公斤的糯米。兩種粽子共用了幾公斤的糯米？',[{a:'6.89',u:'公斤'}],'93','小數點對齊，從百分位開始加',{pre:{o:['4.25＋2.64','4.25－2.64'],tip:'兩種粽子的糯米合起來，用加法'},w:['6.79 公斤','1.61 公斤','68.9 公斤']}),
      num('F2','店員用 2.02 公升的綠茶和 0.88 公升的鳳梨汁調成鳳梨綠茶，調成的鳳梨綠茶是多少公升？',[{a:'2.9',u:'公升'}],'94','百分位 2＋8＝10，要進位',{pre:{o:['2.02＋0.88','2.02－0.88'],tip:'綠茶和鳳梨汁合起來，用加法'},w:['2.8 公升','1.14 公升','2.09 公升']}),
      num('F3','店員用 8.3 公升的鮮奶和 12.75 公升的紅茶調成鮮奶茶，調成的鮮奶茶是多少公升？',[{a:'21.05',u:'公升'}],'94','8.3 的 3 對齊 12.75 的 7',{pre:{o:['8.3＋12.75','12.75－8.3'],tip:'鮮奶和紅茶合起來，用加法'},w:['13.58 公升','4.45 公升','20.05 公升']}),
      num('F4','大貓熊圓仔的妹妹圓寶，出生第 43 日重 2.38 公斤，同一時期的圓仔只有 2.13 公斤。出生第 43 日圓寶的體重比當時的圓仔重幾公斤？',[{a:'0.25',u:'公斤'}],'95','小數點對齊，從百分位開始減',{pre:{o:['2.38－2.13','2.38＋2.13','43－2.38'],tip:'比較誰重多少，用減法；43 是第幾天，不是體重'},w:['4.51 公斤','0.35 公斤','0.15 公斤']}),
      num('F5','有一條緞帶長 2.34 公尺，用去 1.75 公尺後，還剩下幾公尺？',[{a:'0.59',u:'公尺'}],'95','百分位不夠減，向十分位借 1',{pre:{o:['2.34－1.75','2.34＋1.75'],tip:'用去以後還剩下多少，用減法'},w:['4.09 公尺','1.41 公尺','0.69 公尺']}),
      num('F6','小宣剛出生時體重是 3.24 公斤，三個月後體重是 5.2 公斤。比出生時增加了幾公斤？',[{a:'1.96',u:'公斤'}],'96','5.2 可以想成 5.20，再一位一位減',{pre:{o:['5.2－3.24','5.2＋3.24'],tip:'增加了多少，用現在的體重減出生時的體重'},w:['2.96 公斤','8.44 公斤','2.04 公斤']}),
      num('F7','小宣剛出生時體重是 3.24 公斤，三個月後是 5.2 公斤，入學檢查時是 14 公斤。入學時比出生時增加了幾公斤？',[{a:'10.76',u:'公斤'}],'96','14 可以想成 14.00，再一位一位減',{pre:{o:['14－3.24','14－5.2','14＋3.24'],tip:'比出生時增加多少，要減出生時的體重 3.24'},w:['11.24 公斤','8.8 公斤','11.76 公斤']}),
      num('F8','一條紅色彩帶剪掉 2.14 公尺後，還剩下 1.26 公尺。這條紅色彩帶原來長幾公尺？',[{a:'3.4',u:'公尺'}],'98','原來的長度＝剪掉的＋剩下的',{pre:{o:['2.14＋1.26','2.14－1.26'],tip:'原來的長度＝剪掉的＋剩下的'},w:['0.88 公尺','3.3 公尺','3.04 公尺']}),
      num('F9','跳遠比賽，巧巧跳了 3.04 公尺，小凱跳了 1.98 公尺。兩人跳遠的長度相差幾公尺？',[{a:'1.06',u:'公尺'}],'98','十分位是 0，要再向個位借',{pre:{o:['3.04－1.98','3.04＋1.98'],tip:'相差多少，用大的減小的'},w:['5.02 公尺','1.16 公尺','2.06 公尺']}),
      num('F10','臺中捷運綠線含有高架段和地面段，高架段約長 15.94 公里，地面段約長 0.77 公里。捷運綠線全長約有幾公里？',[{a:'16.71',u:'公里'}],'98','小數點對齊，百分位、十分位都要進位',{pre:{o:['15.94＋0.77','15.94－0.77'],tip:'兩段合起來是全長，用加法'},w:['15.17 公里','16.61 公里','23.64 公里']})
    ]},
    {g:'G',name:'動動腦',pages:'94',bonus:true,items:[
      one('G1','0.61＋0.1 是多少？',['0.71','0.62'],'94','0.1 是 1 個 0.1，要加在十分位'),
      one('G2','三位小朋友用直式算 0.34＋16，誰算對了？',['妮妮算出 16.34','奇奇算出 0.50','妙妙算出 1.94'],'94','小數點要對齊，16 的 6 要對齊 0.34 的個位'),
      tf('G3','算 0.34＋16 時，可以把 16 想成 16.00，再和 0.34 的小數點對齊。',true,'94','整數的小數點在個位的右邊','16＝16.00，小數點對齊以後再加。'),
      tf('G4','奇奇把 16 寫在 0.34 的 3 和 4 下面，算出 0.50，這樣是對的。',false,'94','16 的 1 是十位、6 是個位','16 的 6 是 6 個 1，要對齊個位，不能放到小數點後面。')
    ]}
  ];

  /* ---------- 背景 ---------- */
  const dots=c=>{let g='';for(let y=40;y<450;y+=60)for(let x=(y/60%2)*30+20;x<800;x+=60)g+=`<circle cx="${x}" cy="${y}" r="3" fill="${c}"/>`;return g;};
  const BG={
    all:()=>`<rect width="800" height="450" fill="#E6F4FB"/>${dots('#C6E3F2')}`,
    '7-1':()=>`<rect width="800" height="450" fill="#EAF3FF"/>${dots('#CADCF6')}`,
    '7-2':()=>`<rect width="800" height="450" fill="#EEF8E8"/>${dots('#CFE7C2')}`
  };

  /* ---------- 互動關的小工具 ---------- */
  const pill=p=>DRILL.bookPill(p);
  function tools(html,on,cls='tools'){
    const d=document.createElement('div');d.className=cls;d.innerHTML=html;
    d.onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)on(b);};
    controls.appendChild(d);return d;
  }
  function prompt(html){const p=document.createElement('p');p.className='q-prompt m7-goal';p.innerHTML=html;controls.appendChild(p);return p;}
  /* 面板上的選擇題：opts[0] 是正確答案（會打亂） */
  function ask(q,opts,onRight,hint,cls='stack'){
    const right=opts[0],o=shuffle(opts.slice());
    const box=document.createElement('div');box.className='controls qbox';
    box.innerHTML=`<p class="q-prompt">${q}</p><div class="answers ${cls}">${o.map(t=>`<button class="ans" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
    controls.appendChild(box);
    box.onclick=e=>{
      const b=e.target.closest('.ans');if(!b||b.disabled)return;
      if(b.dataset.t===right){b.classList.add('right');box.querySelectorAll('.ans').forEach(x=>x.disabled=true);sfx.good();onRight();}
      else{b.classList.add('wrong');b.disabled=true;sfx.bad();tell('red',typeof hint==='function'?hint(b.dataset.t):hint);}
    };
    box.scrollIntoView&&box.scrollIntoView({block:'nearest',behavior:'smooth'});
    return box;
  }
  const goBtn=(label,on)=>{const b=document.createElement('button');b.className='more wide';b.innerHTML=label+ICON_NEXT;b.onclick=on;controls.appendChild(b);b.scrollIntoView&&b.scrollIntoView({block:'nearest',behavior:'smooth'});return b;};
  const PADH='<div class="pad m7-pad">'+[1,2,3,4,5,6,7,8,9,0].map(n=>`<button class="key" data-n="${n}">${n}</button>`).join('')+'</div>';
  /* 定位板：左上 (x,y)，digits=[個位, 十分位, 百分位] */
  function pvBoard(x,y,digits,{cw=84,hl=-1,flash=-1}={}){
    const heads=['個位','十分位','百分位'],H=52,R=84;let s=`<rect x="${x}" y="${y}" width="${cw*3}" height="${H+R}" rx="10" fill="#FFFFFF" stroke="#56627C" stroke-width="3"/>`;
    heads.forEach((h,i)=>{
      const cx=x+cw*i;
      if(i===hl)s+=`<rect x="${cx}" y="${y}" width="${cw}" height="${H+R}" fill="#FFF3C4"/>`;
      if(i===flash)s+=`<rect class="m7-flash" x="${cx}" y="${y}" width="${cw}" height="${H+R}" fill="#FFD43B"/>`;
      s+=T(cx+cw/2,y+34,h,20,'#56627C');
      if(i)s+=`<path d="M${cx},${y} V${y+H+R}" stroke="#56627C" stroke-width="2"/>`;
      s+=N(cx+cw/2,y+H+62,digits[i],52);
    });
    s+=`<path d="M${x},${y+H} H${x+cw*3}" stroke="#56627C" stroke-width="2"/><circle cx="${x+cw}" cy="${y+H+R-16}" r="6" fill="${INK}"/>`;
    return s;
  }
  const dig3=h=>[String(Math.floor(h/100)),String(Math.floor(h/10)%10),String(h%10)];

  /* ===== 7-1 第 1 關：切成 100 份（p.86） ===== */
  function playCut(api){
    const TG=[7,32,100],LB=['0.07','0.32','1'];
    let phase=0,n=0,k=0;
    const GX=70,GY=80,GS=320;
    const draw=()=>{
      let s=BG['7-1']()+board(40,62,720,370);
      if(phase===0){
        s+=`<rect x="${GX}" y="${GY}" width="${GS}" height="${GS}" fill="${BLUE}" stroke="#56627C" stroke-width="3"/>`+T(580,200,'1 張正方形色紙',30)+N(580,280,'1',72);
      }else if(phase===1){
        for(let i=0;i<10;i++)s+=`<rect x="${GX+i*GS/10}" y="${GY}" width="${GS/10}" height="${GS}" fill="${i?'#FFFFFF':BLUE}" stroke="#56627C" stroke-width="2"/>`;
        s+=T(580,150,'平分成 10 份，1 份是',26)+frS(540,222,1,10,34)+N(610,240,'張',30)+N(580,330,'＝ 0.1 張',44);
      }else{
        s+=grid100(GX,GY,GS,i=>i<n?BLUE:'','m7c');
        s+=T(580,140,`塗了 ${n} 格`,30)+frS(530,215,n,100,34)+N(625,233,'張',30)+N(580,320,`＝ ${d2(n)} 張`,46);
        if(n&&(n%10===0))s+=T(580,370,`${d2(n)} 可以記成 ${sh(n)}`,22,'#2C6F93');
      }
      stage.innerHTML=s+pill(api.p);
    };
    const panel=()=>{
      controls.innerHTML='';
      if(phase===0){prompt('先把 1 張色紙平分成 10 份。');tools('<button class="tool primary wide2" data-a="10">平分成 10 份</button>',()=>{phase=1;draw();panel();tell('blue','1 張平分成 10 份，1 份是十分之一張，也就是 0.1 張。');});}
      else if(phase===1){prompt('再把它平分成 100 份。');tools('<button class="tool primary wide2" data-a="100">再平分成 100 份</button>',()=>{phase=2;draw();panel();tell('blue','平分成 100 份，1 份是百分之一張，記成 0.01，讀作「零點零一」。');});}
      else{
        prompt(`點格子塗色，塗出 <b class="m7-big">${LB[k]}</b> 張`);
        tools('<button class="tool" data-a="clr">全部擦掉</button><button class="tool primary" data-a="ok">好了</button>',b=>{
          if(b.dataset.a==='clr'){n=0;draw();return;}
          if(n===TG[k]){
            k++;sfx.good();DRILL.setProg('塗出指定的張數',`${k}/3`);
            const msg=['答對了！7 個 0.01 是 0.07 張。','對了！3 整排是 0.3，再加 2 格，32 個 0.01 是 0.32 張。','全部塗滿！100 個 0.01 是 1.00 張，1.00 可以記成 1。'][k-1];
            if(k===3){tell('yellow',msg);api.done();controls.innerHTML='';prompt('100 個 0.01 是 1 張。按「下一步」繼續。');}
            else{tell('yellow',msg);panel();}
          }else{sfx.bad();tell('red',`${LB[k]} 張是 ${TG[k]} 個 0.01。一整排 10 格是 0.1，數一數你塗了幾排、幾格。`);}
        });
      }
    };
    stage.onclick=e=>{
      if(phase<2||k>=3)return;
      const r=e.target.closest('[data-i]');if(!r)return;
      const i=+r.dataset.i;n=(i===n-1)?i:i+1;sfx.click();draw();
    };
    DRILL.setProg('把色紙平分，再塗出指定的張數','0/3');
    tell('yellow','一張色紙要怎麼表示更小的一份呢？跟著按按看！');
    draw();panel();
  }

  /* ===== 7-1 第 2 關：定位板（p.87～88） ===== */
  function playPV(api){
    const TG=[
      {v:10,t:'一直按「＋0.01」，做出 10 個 0.01',ok:'10 個 0.01 合起來是 0.10，讀作「零點一零」。0.10 和 0.1 一樣大！'},
      {v:100,t:'做出 1（100 個 0.01）',ok:'100 個 0.01 是 1.00，1.00 和 1 一樣大！'},
      {v:257,t:'做出 2.57：2 個 1、5 個 0.1、7 個 0.01',ok:'對了！2.57 讀作「二點五七」。'}];
    let h=0,k=0,flash=null;
    const GW=140,GY=110;
    const draw=()=>{
      const u=Math.floor(h/100),r=h%100;
      let s=BG['7-1']()+board(24,62,752,370);
      for(let g=0;g<3;g++){
        const x=46+g*158;
        if(g<u)s+=grid100(x,GY,GW,()=>BLUE);
        else if(g===u)s+=grid100(x,GY,GW,i=>i<r?BLUE:'');
        else s+=`<rect x="${x}" y="${GY}" width="${GW}" height="${GW}" fill="none" stroke="#C9D3E3" stroke-width="2" stroke-dasharray="8 6"/>`;
        if(flash&&flash.g===g){
          if(flash.col!=null)s+=`<rect class="m7-flash" x="${x+flash.col*GW/10}" y="${GY}" width="${GW/10}" height="${GW}" fill="#FFD43B"/>`;
          else s+=`<rect class="m7-flash" x="${x}" y="${GY}" width="${GW}" height="${GW}" fill="#FFD43B"/>`;
        }
      }
      s+=N(250,330,`${d2(h)}`,56)+T(250,372,`有 ${h} 個 0.01`,22,'#56627C');
      s+=pvBoard(520,110,dig3(h),{flash:flash?flash.pv:-1});
      s+=T(646,300,`讀作「${readDec(d2(h))}」`,22);
      stage.innerHTML=s+pill(api.p);
    };
    const goal=()=>{controls.querySelector('.m7-goal').innerHTML=k<3?`任務：${TG[k].t}`:'完成了！';};
    controls.innerHTML='';
    prompt('');
    tools('<button class="tool" data-d="100">＋1</button><button class="tool" data-d="10">＋0.1</button><button class="tool" data-d="1">＋0.01</button><button class="tool" data-d="-1">－0.01</button><button class="tool wide2" data-d="0">清除，從 0 開始</button>',b=>{
      const d=+b.dataset.d,prev=h;flash=null;
      if(d===0){h=0;draw();return;}
      h=h+d;
      if(h>299){h=prev;sfx.bad();tell('red','這一關最多做到 2.99 喔！先按「清除」。');return;}
      if(h<0){h=prev;return;}
      sfx.click();
      let carry='';
      if(d===1&&h%10===0){
        if(h%100===0){flash={g:h/100-1,pv:0};carry='100 個 0.01 合起來是 1！';}
        else{flash={g:Math.floor(h/100),col:(h%100)/10-1,pv:1};carry='10 個 0.01 合起來是 0.1，要向十分位進 1！';}
      }else if(d===10&&h%100<10&&prev%100>=90){flash={g:Math.floor(h/100)-1,pv:0};carry='10 個 0.1 合起來是 1，要向個位進 1！';}
      draw();
      if(k<3&&h===TG[k].v){
        tell('yellow',TG[k].ok);k++;DRILL.setProg('用按鈕做出指定的數',`${k}/3`);goal();
        if(k===3)api.done();
      }else if(carry)tell('blue',carry);
    });
    DRILL.setProg('用按鈕做出指定的數','0/3');
    tell('yellow','按按鈕加 1、0.1、0.01，看百格板和定位板一起變！');
    draw();goal();
  }
  /* 小數讀法：整數部分照整數讀，小數點後一個一個讀 */
  const ZH='零一二三四五六七八九';
  function readInt(n){n=+n;if(n<10)return ZH[n];if(n<20)return '十'+(n%10?ZH[n%10]:'');return ZH[Math.floor(n/10)]+'十'+(n%10?ZH[n%10]:'');}
  function readDec(s){const [i,f]=String(s).split('.');return readInt(i)+(f?'點'+[...f].map(c=>ZH[+c]).join(''):'');}

  /* ===== 7-1 第 3 關：玫瑰花圃（p.89） ===== */
  function playRose(api){
    const C={g:{n:'灰玫瑰',c:'#A3A8B0',t:25,lb:'0.25'},r:{n:'紅玫瑰',c:'#EF5B8A',t:50,lb:'0.5'},b:{n:'藍玫瑰',c:'#4F8FE6',t:5,lb:'0.05'}};
    const cell=new Array(100).fill('');let pen='g',down=false,asked=false;const warned={};
    const GX=50,GY=78,GS=340,CW=GS/10;
    const rose=(x,y,c)=>`<g transform="translate(${x},${y})">${[0,72,144,216,288].map(a=>`<circle cx="${(9*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(9*Math.sin(a*Math.PI/180)).toFixed(1)}" r="8" fill="${c}" stroke="#56627C" stroke-width="1"/>`).join('')}<circle r="6" fill="#FFF3C4" stroke="#56627C" stroke-width="1"/></g>`;
    const cnt=k=>cell.filter(x=>x===k).length;
    const draw=()=>{
      let s=BG['7-1']()+board(24,62,752,370)+grid100(GX,GY,GS,i=>cell[i]?C[cell[i]].c:'','m7r');
      [['g',130],['r',200],['b',270]].forEach(([k,y])=>{
        s+=rose(440,y-8,C[k].c)+T(470,y,`${C[k].lb} 塊種${C[k].n}`,24,'','start')+`<text id="m7n-${k}" x="470" y="${y+30}" class="dq-t" style="font-size:20px;fill:#56627C">已塗 ${cnt(k)} 格</text>`;
      });
      s+=rose(440,332,'#FFFFFF')+T(470,340,'剩下的種白玫瑰',24,'','start');
      stage.innerHTML=s+pill(api.p);
    };
    const upd=i=>{const r=document.getElementById('m7r'+i);if(r)r.setAttribute('fill',cell[i]?C[cell[i]].c:'#FFFFFF');['g','r','b'].forEach(k=>{const t=document.getElementById('m7n-'+k);if(t)t.textContent=`已塗 ${cnt(k)} 格`;});};
    const hit=e=>{const p=svgPt(e),col=Math.floor((p.x-GX)/CW),row=Math.floor((p.y-GY)/CW);return col>=0&&col<10&&row>=0&&row<10?col*10+row:-1;};
    const paint=i=>{if(i<0||asked)return;const v=pen==='e'?'':pen;if(cell[i]===v)return;cell[i]=v;upd(i);};
    const check=()=>{
      if(asked)return;
      const ok=['g','r','b'].filter(k=>cnt(k)===C[k].t).length;
      DRILL.setProg('照指令在百格板塗顏色',`${ok}/3`);
      const over=['g','r','b'].find(k=>cnt(k)>C[k].t&&!warned[k]);
      if(over){warned[over]=true;tell('red',`${C[over].n}塗太多了！${C[over].lb} 塊是幾個 0.01？用「擦掉」擦掉幾格。`);}
      if(ok===3){
        asked=true;tell('purple','三種玫瑰都塗好了！看看還剩下幾格白色的。');
        controls.innerHTML='';
        ask('剩下的白玫瑰種多少塊？',['0.2 塊','0.02 塊','0.8 塊','0.25 塊'],()=>{tell('yellow','答對了！剩下 20 格，是 0.20 塊，也就是 0.2 塊。');api.done();},'數一數白色的格子有幾格，一格是 0.01 塊。','two');
      }
    };
    stage.style.touchAction='none';
    stage.onpointerdown=e=>{const i=hit(e);if(i<0||asked)return;down=true;try{stage.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();paint(i);};
    stage.onpointermove=e=>{if(down)paint(hit(e));};
    stage.onpointerup=stage.onpointercancel=()=>{if(!down)return;down=false;check();};
    controls.innerHTML='';
    prompt('先選顏色，再用手指在格子上點或滑過去塗色。');
    const pens=tools(['g','r','b'].map(k=>`<button class="tool m7-pen${k===pen?' on':''}" data-p="${k}"><i class="m7-sw" style="background:${C[k].c}"></i>${C[k].n.slice(0,1)}</button>`).join('')+'<button class="tool m7-pen" data-p="e"><i class="m7-sw" style="background:#FFFFFF"></i>擦掉</button>',b=>{
      pen=b.dataset.p;sfx.click();pens.querySelectorAll('.m7-pen').forEach(x=>x.classList.toggle('on',x===b));
    });
    DRILL.setProg('照指令在百格板塗顏色','0/3');
    tell('yellow','玫瑰花圃平分成 100 格。0.25 塊要塗幾格呢？');
    draw();
  }

  /* ===== 7-1 第 5 關：拼出小數（p.90） ===== */
  function playTiles(api){
    const TG=[{v:43,o:['零點四三','零點四十三','四十三點零']},{v:257,o:['二點五七','二點五十七','二十五點七']},{v:569,o:['五點六九','五點六十九','五十六點九']}];
    let k=0,a=0,b=0,c=0,busy=false;
    const val=()=>a*100+b*10+c;
    const draw=()=>{
      let s=BG['7-1']()+board(24,62,752,370);
      s+=`<rect x="40" y="76" width="460" height="44" rx="22" fill="#FFF3C4" stroke="#FFC93C" stroke-width="2"/>`+T(270,107,k<3?`用圖卡拼出 ${d2(TG[k].v)}`:'三個數都拼好了！',24);
      s+=T(56,170,'1',20,'#56627C','start')+T(56,248,'0.1',20,'#56627C','start')+T(56,330,'0.01',20,'#56627C','start');
      for(let i=0;i<a;i++)s+=FLAT(100+i*66,134,58);
      for(let i=0;i<b;i++)s+=STICK(100+i*19,212,58,12);
      for(let i=0;i<c;i++)s+=CUBE(100+(i%10)*19,298+Math.floor(i/10)*19,13);
      s+=pvBoard(520,120,dig3(val()))+N(646,340,d2(val()),44);
      stage.innerHTML=s+pill(api.p);
    };
    const build=()=>{
      controls.innerHTML='';busy=false;
      prompt('按「＋」放圖卡，按「－」拿走。');
      tools('<button class="tool" data-t="a" data-d="1">＋1</button><button class="tool" data-t="b" data-d="1">＋0.1</button><button class="tool" data-t="c" data-d="1">＋0.01</button><button class="tool" data-t="a" data-d="-1">－1</button><button class="tool" data-t="b" data-d="-1">－0.1</button><button class="tool" data-t="c" data-d="-1">－0.01</button><button class="tool primary wide3" data-t="ok">拼好了</button>',btn=>{
        if(busy||k>=3)return;
        const t=btn.dataset.t;
        if(t==='ok'){
          if(val()!==TG[k].v){sfx.bad();tell('red',`看定位板：個位、十分位、百分位要和 ${d2(TG[k].v)} 一樣。`);return;}
          busy=true;sfx.good();
          controls.innerHTML='';
          tell(c>=10||b>=10?'blue':'yellow',c>=10?`${c} 個 0.01 是 ${Math.floor(c/10)} 個 0.1 和 ${c%10} 個 0.01，拼對了！`:'拼對了！');
          ask(`${d2(TG[k].v)} 怎麼讀？`,TG[k].o,()=>{
            k++;DRILL.setProg('用圖卡拼出小數，再選讀法',`${k}/3`);
            tell('yellow',`對！小數點後面的數字一個一個讀：${TG[k-1].o[0]}。`);
            if(k===3){draw();api.done();}
            else{controls.innerHTML='';goBtn('下一個數',()=>{a=b=c=0;draw();build();});}
          },'小數點後面的數字要一個一個讀。');
          return;
        }
        const d=+btn.dataset.d,max={a:6,b:19,c:19}[t];
        const v={a,b,c}[t]+d;if(v<0||v>max){sfx.bad();return;}
        if(t==='a')a=v;else if(t==='b')b=v;else c=v;
        sfx.click();draw();
      },'tools m7-3');
    };
    DRILL.setProg('用圖卡拼出小數，再選讀法','0/3');
    tell('yellow','一大片是 1、一長條是 0.1、一小塊是 0.01。拼拼看！');
    draw();build();
  }

  /* ===== 7-2 第 1 關：公尺尺（p.91） ===== */
  function playRuler(api){
    const TG=[1,10,60],X0=60,PX=6.8,RY=200;
    let cm=0,k=0,drag=false,asked=false;
    const draw=()=>{
      let s=BG['7-2']()+board(24,62,752,370);
      s+=T(400,100,'1 公尺＝100 公分',24,'#2C6F93');
      s+=`<rect x="${X0-22}" y="${RY}" width="${680+44}" height="70" rx="8" fill="#FBE3A8" stroke="#B5852A" stroke-width="2"/>`;
      if(cm>0)s+=`<rect x="${X0}" y="${RY-26}" width="${(cm*PX).toFixed(1)}" height="16" rx="4" fill="#F28A3B"/>`;
      for(let i=0;i<=100;i++){const x=(X0+i*PX).toFixed(1),L=i%10===0?28:i%5===0?20:12;s+=`<path d="M${x},${RY} V${RY+L}" stroke="#6B4A12" stroke-width="${i%10?1.2:2}"/>`;if(i%10===0)s+=T(+x,RY+52,String(i),18,'#6B4A12');}
      const hx=X0+cm*PX;
      s+=`<g><path d="M${hx},${RY-6} L${hx-14},${RY-34} L${hx+14},${RY-34}Z" fill="${RED}"/><path d="M${hx},${RY} V${RY+70}" stroke="${RED}" stroke-width="3"/><circle cx="${hx}" cy="${RY-56}" r="22" fill="#FFFFFF" stroke="${RED}" stroke-width="4"/><path d="M${hx-8},${RY-56} H${hx+8}" stroke="${RED}" stroke-width="3"/></g>`;
      s+=N(400,350,`${cm} 公分 ＝ ${d2(cm)} 公尺`,40);
      if(cm%10===0&&cm>0&&cm<100)s+=T(400,395,`${d2(cm)} 公尺可以記成 ${sh(cm)} 公尺`,22,'#2C6F93');
      if(cm===100)s+=T(400,395,'100 公分＝1 公尺',22,'#2C6F93');
      stage.innerHTML=s+pill(api.p);
    };
    const check=()=>{
      if(k>=3||cm!==TG[k])return;
      sfx.good();tell('blue',`對了！${TG[k]} 公分＝${d2(TG[k])} 公尺${TG[k]%10===0?`，也就是 ${sh(TG[k])} 公尺`:''}。`);
      k++;DRILL.setProg('把箭頭拉到指定的長度',`${k}/4`);
      if(k<3)goal();else{
        controls.innerHTML='';asked=true;
        ask('奇奇跳了 1 公尺 9 公分，是幾公尺？',['1.09 公尺','1.9 公尺','10.9 公尺'],()=>{DRILL.setProg('把箭頭拉到指定的長度','4/4');tell('yellow','答對了！9 公分是 0.09 公尺，所以 1 公尺 9 公分是 1.09 公尺。');api.done();},'9 公分是 9 個 0.01 公尺。','m7-row');
      }
    };
    const setX=e=>{const p=svgPt(e);cm=Math.max(0,Math.min(100,Math.round((p.x-X0)/PX)));draw();};
    stage.style.touchAction='none';
    stage.onpointerdown=e=>{const p=svgPt(e);if(asked||p.y<110||p.y>290)return;drag=true;try{stage.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();setX(e);};
    stage.onpointermove=e=>{if(drag)setX(e);};
    stage.onpointerup=stage.onpointercancel=()=>{if(!drag)return;drag=false;check();};
    const goal=()=>{controls.innerHTML='';prompt(`把紅色箭頭拉到 <b class="m7-big">${TG[k]}</b> 公分`);tools('<button class="tool" data-d="-1">◀ 少 1 公分</button><button class="tool" data-d="1">多 1 公分 ▶</button>',b=>{if(asked)return;cm=Math.max(0,Math.min(100,cm+ +b.dataset.d));sfx.click();draw();check();});};
    DRILL.setProg('把箭頭拉到指定的長度','0/4');
    tell('yellow','1 公尺平分成 100 等分，1 等分是 1 公分。拉拉看紅色箭頭！');
    draw();goal();
  }

  /* ===== 7-2 第 2 關：誰跳得高（p.92） ===== */
  function playCompare(api){
    const RD=[
      {rows:[['甲','1.5'],['乙','1.47'],['丙','1.52']],need:3,
       msg:['個位都是 1，一樣大。再比十分位。','十分位：5、4、5，乙的 4 最小，乙最矮！甲和丙一樣，再比百分位。','1.5＝1.50，百分位 0 比 2 小，所以丙最高！'],
       q:'這三位選手，誰最高？',o:['丙','甲','乙'],hint:'看最後比百分位的結果：1.5＝1.50。',ok:'丙最高，乙最矮！'},
      {rows:[['','3.46'],['','3.6']],need:2,
       msg:['個位都是 3，一樣大。再比十分位。','十分位：4 比 6 小，所以 3.46 比較小！'],
       q:'3.46（　）3.6，要填哪一個？',o:['＜','＞','＝'],hint:'十分位 4 比 6 小，3.46 比較小。',ok:'3.46＜3.6，答對了！'}];
    let r=0,step=0,phase='cmp';
    const CX=[340,440,540],CW=100,Y0=110;
    const draw=()=>{
      const R=RD[r];let s=BG['7-2']()+board(24,62,752,370);
      const H=60+R.rows.length*78;
      for(let c=0;c<3;c++){
        const x=CX[c]-CW/2;
        s+=`<g class="m7-colhit" data-c="${c}"><rect x="${x}" y="${Y0}" width="${CW}" height="${H}" fill="${c<step?(c===step-1?'#FFE58A':'#FFF6CF'):'#FFFFFF'}" stroke="#56627C" stroke-width="2"/>`;
        s+=T(CX[c],Y0+38,['個位','十分位','百分位'][c],22,'#56627C')+'</g>';
      }
      s+=`<path d="M${CX[0]-CW/2},${Y0+58} H${CX[2]+CW/2}" stroke="#56627C" stroke-width="2"/>`;
      R.rows.forEach(([nm,v],i)=>{
        const y=Y0+60+i*78+56,[ip,fp='']=v.split('.'),dd=[ip,fp[0]||'',fp[1]||''];
        const lose=r===0&&step>=2&&nm==='乙',win=r===0&&step>=3&&nm==='丙';
        s+=T(200,y-8,(nm?nm+'　':'')+v+(r===0?' m':''),26,lose?'#9AA6BC':'','middle');
        if(lose)s+=T(200,y+22,'最矮',20,'#2C6F93');
        if(win)s+=T(200,y+22,'最高',20,RED);
        dd.forEach((d,c)=>{
          if(d)s+=N(CX[c],y,d,48,lose?'#9AA6BC':'',`pointer-events="none"`);
          else if(step>=3&&c===2)s+=`<g class="m7-pop">${N(CX[c],y,'0',48,'#2C6F93','pointer-events="none"')}</g>`;
        });
        s+=`<circle cx="${CX[0]+CW/2}" cy="${y+4}" r="5" fill="${INK}" pointer-events="none"/>`;
      });
      stage.innerHTML=s+pill(api.p);
    };
    const start=()=>{
      step=0;phase='cmp';draw();controls.innerHTML='';
      prompt(r===0?'從最高位開始，點定位板的直行，一位一位比。':'3.46 和 3.6 哪一個大？點直行，一位一位比。');
    };
    stage.onclick=e=>{
      if(phase!=='cmp')return;
      const g=e.target.closest('.m7-colhit');if(!g)return;
      const c=+g.dataset.c,R=RD[r];
      if(c!==step){sfx.bad();tell('red',c>step?'先從最高位比：最左邊的個位開始，一位一位往右比。':'這一位已經比過了，換下一位。');return;}
      step++;sfx.click();draw();tell('white',R.msg[step-1]);
      if(step===R.need){
        phase='q';
        ask(R.q,R.o,()=>{
          r++;DRILL.setProg('一位一位比大小',`${r}/2`);tell('yellow',R.ok);
          if(r===2)api.done();else{controls.innerHTML='';goBtn('再比一題',start);}
        },R.hint,'m7-row');
      }
    };
    DRILL.setProg('一位一位比大小','0/2');
    tell('yellow','三位跳高選手，誰最高？把身高放進定位板比一比！');
    start();
  }

  /* ---------- 直式（7-2 第 3、4 關）：位置 0 十位、1 個位、2 十分位、3 百分位 ---------- */
  const COLX=c=>300+c*80,DOTX=COLX(1)+40;
  const PLACE=['十位','個位','十分位','百分位'],UNIT=['10','1','0.1','0.01'];
  const digitsOf=s=>{const [i,f='']=String(s).split('.');const ii=i.padStart(2,' ');return [ii[0].trim(),ii[1],f[0]||'',f[1]||''];};
  const nv=d=>+d||0;
  const colHeads=()=>PLACE.map((p,c)=>T(COLX(c),112,p,18,'#56627C')).join('');

  /* ===== 7-2 第 3 關：直式加法（p.93～94） ===== */
  function playAdd(api){
    const P=[{a:'1.2',b:'1.25',s0:-1,end:'1.2＋1.25＝2.45。小數點對齊，才是相同的位相加！'},{a:'2.02',b:'0.88',s0:1,end:'2.02＋0.88＝2.90。2.90 和 2.9 一樣大，所以 0 可以省略不寫。'}];
    let r=0,s,phase,top,bot,exp,ans,carry,cur,minC,dx=0,drag=null;
    const Y1=192,Y2=262,YA=348;
    const setup=()=>{
      const p=P[r];top=digitsOf(p.a);bot=digitsOf(p.b);s=p.s0;dx=0;phase='align';
      exp=digitsOf((Math.round(parseFloat(p.a)*100+parseFloat(p.b)*100)/100).toFixed(2));
      ans=['','','',''];carry=['','','',''];
      minC=[0,1,2,3].find(c=>top[c]||bot[c]);
      cur=3;
    };
    const draw=()=>{
      const p=P[r];let g=BG['7-2']()+board(24,62,752,370)+T(130,110,`${p.a}＋${p.b}`,28)+colHeads();
      if(phase==='fill')g+=`<rect x="${COLX(cur)-32}" y="${YA-50}" width="64" height="64" rx="10" fill="#FFE58A" stroke="#FFC93C" stroke-width="3"/>`;
      top.forEach((d,c)=>{if(d)g+=N(COLX(c),Y1,d,52);});
      g+=`<circle cx="${DOTX}" cy="${Y1-4}" r="6" fill="${INK}"/>`;
      carry.forEach((d,c)=>{if(d)g+=N(COLX(c)+20,Y1-50,d,24,RED);});
      const off=s*80+dx;
      g+=`<g id="m7bot" transform="translate(${off.toFixed(1)},0)"><rect class="m7-drag" x="${COLX(0)-40}" y="${Y2-52}" width="${80*4}" height="66" rx="14" fill="${phase==='align'?'#E2F5FD':'none'}" stroke="${phase==='align'?'#3F86E6':'none'}" stroke-width="3" stroke-dasharray="${phase==='align'?'10 6':'0'}"/>`;
      bot.forEach((d,c)=>{if(d)g+=N(COLX(c),Y2,d,52,'','pointer-events="none"');});
      g+=`<circle cx="${DOTX}" cy="${Y2-4}" r="6" fill="${phase==='align'?'#3F86E6':INK}" pointer-events="none"/></g>`;
      g+=N(COLX(0)-150,Y2,'＋',46)+`<path d="M${COLX(0)-175},${Y2+22} H${COLX(3)+40}" stroke="${INK}" stroke-width="4"/>`;
      if(phase!=='align'){g+=`<circle cx="${DOTX}" cy="${YA-4}" r="6" fill="${INK}"/>`;ans.forEach((d,c)=>{if(d)g+=N(COLX(c),YA,d,52,'#2B8A3E');});}
      if(phase==='align')g+=T(600,410,'拖動藍色框裡的數',20,'#2C6F93');
      stage.innerHTML=g+pill(api.p);
    };
    const aligned=()=>{
      phase='fill';sfx.good();draw();
      tell('yellow','小數點對齊了！從最右邊的百分位開始，一位一位加。');
      controls.innerHTML='';prompt(`填${PLACE[cur]}的數字`);
      tools(PADH,b=>key(b.dataset.n),'m7-padw');
    };
    const tryAlign=()=>{
      if(s===0)aligned();
      else{draw();sfx.bad();tell('red','小數點沒有對齊！把下面的數拖到兩個小數點上下對齊。');}
    };
    const key=n=>{
      if(phase!=='fill'||n==null)return;
      if(n===exp[cur]){
        const sum=nv(top[cur])+nv(bot[cur])+nv(carry[cur]);
        ans[cur]=n;if(sum>=10&&cur>0)carry[cur-1]='1';
        sfx.click();
        if(sum>=10)tell('blue',`${PLACE[cur]}：${sum} 滿 10，向${PLACE[cur-1]}進 1。`);
        cur--;
        if(cur<minC){
          phase='done';draw();r++;DRILL.setProg('對齊小數點，再一位一位加',`${r}/2`);
          tell('yellow',P[r-1].end);controls.innerHTML='';
          if(r===2)api.done();else goBtn('下一題',()=>{setup();draw();alignPanel();});
          return;
        }
        draw();controls.querySelector('.m7-goal').textContent=`填${PLACE[cur]}的數字`;
      }else{
        sfx.bad();
        tell('red',`${PLACE[cur]}：${nv(top[cur])}＋${nv(bot[cur])}${carry[cur]?'＋進位的 1':''}＝？只寫個位數，滿 10 要進位。`);
      }
    };
    const alignPanel=()=>{
      controls.innerHTML='';
      prompt('先把下面的數左右拖動，讓小數點對齊。');
      tools('<button class="tool" data-m="-1">◀ 往左</button><button class="tool" data-m="1">往右 ▶</button>',b=>{if(phase!=='align')return;s=Math.max(-1,Math.min(1,s+ +b.dataset.m));sfx.click();tryAlign();});
      tell('yellow',r===0?'1.2＋1.25 要怎麼寫直式？先把小數點對齊！':'這次的數放歪了，先把小數點對齊！');
    };
    stage.style.touchAction='none';
    stage.onpointerdown=e=>{
      if(phase!=='align')return;
      const p=svgPt(e);if(p.y<Y2-60||p.y>Y2+20)return;
      drag={x:p.x,s:s};try{stage.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();
    };
    stage.onpointermove=e=>{if(!drag)return;const p=svgPt(e);dx=p.x-drag.x;const g=document.getElementById('m7bot');if(g)g.setAttribute('transform',`translate(${(s*80+dx).toFixed(1)},0)`);};
    stage.onpointerup=stage.onpointercancel=()=>{if(!drag)return;s=Math.max(-1,Math.min(1,Math.round(drag.s+dx/80)));dx=0;drag=null;tryAlign();};
    DRILL.setProg('對齊小數點，再一位一位加','0/2');
    setup();draw();alignPanel();
  }

  /* ===== 7-2 第 4 關：直式減法（p.95～96） ===== */
  function playSub(api){
    const P=[{a:'2.34',b:'1.75',end:'2.34－1.75＝0.59。不夠減，就向前一位借 1。'},{a:'14',b:'3.24',end:'14－3.24＝10.76。14 想成 14.00，再一位一位減。'}];
    let r=0,phase,top,org,bot,exp,ans,cur,minC,topDot;
    const Y1=202,Y2=272,YA=352;
    const setup=()=>{
      const p=P[r];org=digitsOf(p.a);top=org.slice();bot=digitsOf(p.b);topDot=p.a.includes('.');
      exp=digitsOf((Math.round(parseFloat(p.a)*100-parseFloat(p.b)*100)/100).toFixed(2));
      ans=['','','',''];cur=3;minC=[0,1,2,3].find(c=>org[c]);
      phase=[2,3].some(c=>bot[c]&&!org[c])?'pad':'fill';
    };
    const draw=()=>{
      const p=P[r];let g=BG['7-2']()+board(24,62,752,370)+T(130,110,`${p.a}－${p.b}`,28)+colHeads();
      if(phase==='fill')g+=`<rect x="${COLX(cur)-32}" y="${YA-50}" width="64" height="64" rx="10" fill="#FFE58A" stroke="#FFC93C" stroke-width="3"/>`;
      top.forEach((d,c)=>{
        const x=COLX(c);
        g+=`<g class="m7-top" data-c="${c}"><rect x="${x-36}" y="${Y1-84}" width="72" height="104" fill="#FFFFFF" fill-opacity=".01"/>`;
        if(!org[c]&&bot[c]&&phase==='pad')g+=`<rect x="${x-26}" y="${Y1-48}" width="52" height="58" rx="8" fill="#E2F5FD" stroke="#3F86E6" stroke-width="3" stroke-dasharray="8 5"/>`;
        else if(org[c]){
          const changed=String(top[c])!==String(org[c]);
          g+=N(x,Y1,org[c],52,changed?'#9AA6BC':(r===1&&c>=2?'#2C6F93':''),'pointer-events="none"');
          if(changed)g+=`<path d="M${x-20},${Y1-10} L${x+20},${Y1-30}" stroke="${RED}" stroke-width="4" pointer-events="none"/>`+N(x,Y1-56,String(top[c]),26,RED,'pointer-events="none"');
        }
        g+='</g>';
      });
      if(topDot)g+=`<circle cx="${DOTX}" cy="${Y1-4}" r="6" fill="${INK}"/>`;
      bot.forEach((d,c)=>{if(d)g+=N(COLX(c),Y2,d,52);});
      g+=`<circle cx="${DOTX}" cy="${Y2-4}" r="6" fill="${INK}"/>`;
      g+=N(COLX(0)-110,Y2,'－',46)+`<path d="M${COLX(0)-135},${Y2+22} H${COLX(3)+40}" stroke="${INK}" stroke-width="4"/>`;
      if(phase!=='pad'){g+=`<circle cx="${DOTX}" cy="${YA-4}" r="6" fill="${INK}"/>`;ans.forEach((d,c)=>{if(d)g+=N(COLX(c),YA,d,52,'#2B8A3E');});}
      stage.innerHTML=g+pill(api.p);
    };
    const padDone=()=>{
      topDot=true;phase='fill';draw();sfx.good();
      tell('blue','14 可以想成 14.00，補了 0 就能一位一位減！');
      fillPanel();
    };
    const fillPanel=()=>{
      controls.innerHTML='';prompt('');tools(PADH,b=>key(b.dataset.n),'m7-padw');goal();
    };
    const lack=()=>nv(top[cur])<nv(bot[cur]);
    const goal=()=>{const g=controls.querySelector('.m7-goal');if(g)g.textContent=lack()?`${PLACE[cur]}：${nv(top[cur])} 減 ${nv(bot[cur])} 不夠減！點上面左邊的數字借 1。`:`填${PLACE[cur]}的數字`;};
    const key=n=>{
      if(phase!=='fill'||n==null)return;
      if(lack()){sfx.bad();tell('red','不夠減！先點上面左邊的數字，借 1 過來。');return;}
      if(n===exp[cur]){
        ans[cur]=n;sfx.click();cur--;
        if(cur<minC){
          phase='done';draw();r++;DRILL.setProg('一位一位減，不夠減就借位',`${r}/2`);
          tell('yellow',P[r-1].end);controls.innerHTML='';
          if(r===2)api.done();else goBtn('下一題',()=>{setup();draw();startPanel();});
          return;
        }
        draw();goal();
      }else{sfx.bad();tell('red',`${PLACE[cur]}：${nv(top[cur])}－${nv(bot[cur])}＝？`);}
    };
    stage.onclick=e=>{
      const g=e.target.closest('.m7-top');if(!g)return;
      const j=+g.dataset.c;
      if(phase==='pad'){
        if(!org[j]&&bot[j]){org[j]='0';top[j]='0';sfx.click();draw();if([2,3].every(c=>!bot[c]||org[c]))padDone();}
        return;
      }
      if(phase!=='fill'||!org[j])return;
      if(!lack()){sfx.bad();tell('red','這一位夠減，不用借，直接減。');return;}
      if(j>=cur){sfx.bad();tell('red','要向左邊的位借 1。');return;}
      let nz=-1;for(let q=cur-1;q>=0;q--)if(nv(top[q])>0){nz=q;break;}
      if(j!==nz){sfx.bad();tell('red',nv(top[j])===0?'這一位是 0，不能借，再往左邊一位借。':'向最靠近、不是 0 的那一位借。');return;}
      top[j]=nv(top[j])-1;for(let q=j+1;q<cur;q++)top[q]=nv(top[q])+9;top[cur]=nv(top[cur])+10;
      sfx.good();draw();
      tell('blue',cur-j===1?`向${PLACE[j]}借 1，換成 10 個 ${UNIT[cur]}，現在是 ${top[cur]} 個 ${UNIT[cur]}。`:`${PLACE[j]}借出 1，${PLACE[j+1]}是 0，換成 10 個再借出 1 剩 9；${PLACE[cur]}變成 ${top[cur]}。`);
      goal();
    };
    const startPanel=()=>{
      if(phase==='pad'){
        controls.innerHTML='';
        prompt('14 的小數點後面沒有數字。點藍色虛線格補 0，或按「補 0」。');
        tools('<button class="tool primary wide2">補 0</button>',()=>{[2,3].forEach(c=>{if(bot[c]&&!org[c]){org[c]='0';top[c]='0';}});padDone();});
        tell('yellow','14－3.24：小數點對齊以後，14 的十分位和百分位是空的。');
      }else{fillPanel();tell('yellow','2.34－1.75：從百分位開始減。4 減 5 夠不夠減？');}
    };
    DRILL.setProg('一位一位減，不夠減就借位','0/2');
    setup();draw();startPanel();
  }

  /* ===== 7-2 加分：誰算對了（p.94 動動腦） ===== */
  function playWho(api){
    const K=[
      {n:'奇奇',b:[2,3],a:'0.50',bad:'奇奇把 16 寫到小數點後面了。16 是 16 個 1，6 要對齊個位。'},
      {n:'妙妙',b:[1,2],a:'1.94',bad:'妙妙把 16 的 6 對到十分位了。16 的 6 是個位，小數點要對齊！'},
      {n:'妮妮',b:[0,1],a:'16.34',ok:true}];
    let step=0,found=false;
    const card=(k,i)=>{
      const x0=50+i*240,cx=c=>x0+66+c*38,y=150;let s=`<g class="m7-card" data-i="${i}"><rect x="${x0}" y="96" width="220" height="250" rx="20" fill="${found&&k.ok?'#E3F6DF':'#FFFFFF'}" stroke="${found&&k.ok?'#2B8A3E':'#9FD3EA'}" stroke-width="4"/>`;
      s+=N(cx(1),y+10,'0',34)+N(cx(2),y+10,'3',34)+N(cx(3),y+10,'4',34)+`<circle cx="${cx(1)+19}" cy="${y+8}" r="4" fill="${INK}"/>`;
      s+=N(x0+24,y+64,'＋',30)+N(cx(k.b[0]),y+64,'1',34)+N(cx(k.b[1]),y+64,'6',34);
      s+=`<path d="M${x0+14},${y+80} H${x0+206}" stroke="${INK}" stroke-width="3"/>`;
      const [ip,fp]=k.a.split('.');const ii=ip.padStart(2,' ');
      [ii[0].trim(),ii[1],fp[0],fp[1]].forEach((d,c)=>{if(d)s+=N(cx(c),y+130,d,34);});
      s+=`<circle cx="${cx(1)+19}" cy="${y+128}" r="4" fill="${INK}"/>`;
      s+=T(x0+110,330,k.n,26)+'</g>';
      return s;
    };
    const draw=()=>{stage.innerHTML=BG['7-2']()+T(400,86,'0.34＋16，誰的直式是對的？',26)+K.map(card).join('')+pill(api.p);};
    stage.onclick=e=>{
      if(step!==0)return;
      const g=e.target.closest('.m7-card');if(!g)return;
      const k=K[+g.dataset.i];
      if(k.ok){found=true;step=1;sfx.good();draw();tell('yellow','妮妮對了！16 的 6 對齊個位，小數點對齊：0.34＋16＝16.34。');DRILL.setProg('找出算對的直式','1/2');
        controls.innerHTML='';ask('0.61＋0.1 是多少？',['0.71','0.62'],()=>{DRILL.setProg('找出算對的直式','2/2');tell('yellow','答對了！0.1 加在十分位：0.61＋0.1＝0.71。');api.done('加分關卡完成了！');},'0.1 是 1 個 0.1，要加在十分位，不是百分位。','two');}
      else{sfx.bad();tell('red',k.bad);}
    };
    controls.innerHTML='';prompt('點一點，找出算對的那一個。');
    DRILL.setProg('找出算對的直式','0/2');
    tell('rock','加分挑戰！三位小朋友算 0.34＋16，答案都不一樣。');
    draw();
  }

  /* ---------- 兩課 ---------- */
  const LESSONS={
    '7-1':{title:'認識二位小數',master:'小數',pages:'86～90',who:'yellow',
      hello:'一張色紙平分成 100 份，1 份是多少張？一起來認識二位小數！',
      levels:[
        {label:'切成 100 份',p:'86',play:playCut},
        {label:'定位板',p:'87～88',play:playPV},
        {label:'玫瑰花圃',p:'89',play:playRose},
        {label:'百格板練習',g:'A',n:6,p:'86～89',intro:'看百格板，一格是 0.01，數一數是多少。'},
        {label:'拼出小數',p:'90',play:playTiles},
        {label:'定位板練習',g:'B',n:6,p:'87～90',intro:'想一想定位板：個位、十分位、百分位。'}],
      notes:[
        ['yellow','0.01',[`1 張色紙平分成 100 份，1 份是 ${frH(1,100)} 張`,`${frH(1,100)} 用小數記成 0.01，讀作「零點零一」`,'32 個 0.01 是 0.32']],
        ['blue','定位板',['記有幾個 1 的位置，叫做個位','記有幾個 0.1 的位置，叫做十分位','記有幾個 0.01 的位置，叫做百分位']],
        ['purple','末位的 0',['10 個 0.01 合起來是 0.10','0.10 和 0.1 一樣大，小數點後末位的 0 可以省略','1.00 和 1 一樣大，1.00 可以記成 1']],
        ['ice','讀法',['2.57 讀作「二點五七」','37.24 讀作「三十七點二四」','小數點後面的數字一個一個讀']]]},
    '7-2':{title:'長度、比大小與小數加減',master:'小數加減',pages:'91～98',who:'yellow',
      hello:'1 公分是幾公尺？小數怎麼比大小、怎麼加減？一起來試試看！',
      levels:[
        {label:'公尺尺',p:'91',play:playRuler},
        {label:'誰跳得高',p:'92',play:playCompare},
        {label:'長度與比大小',g:['C','D'],n:6,p:'91～92',intro:'1 公分＝0.01 公尺；比大小從最高位開始比。'},
        {label:'直式加法',p:'93～94',play:playAdd},
        {label:'直式減法',p:'95～96',play:playSub},
        {label:'加減應用題',g:['E','F'],n:6,p:'93～98',intro:'準備紙筆，小數點對齊再算。'},
        {label:'誰算對了',p:'94',bonus:true,play:playWho}],
      notes:[
        ['yellow','長度與小數',['1 公分＝0.01 公尺','10 公分＝0.1 公尺','1 公尺 28 公分＝1.28 公尺']],
        ['blue','比大小',['先比最高位，相同再比十分位，最後比百分位','1.5＝1.50，1.52 比 1.5 大']],
        ['purple','直式加減',['做小數加減直式計算時，小數點要對齊','滿 10 要進位；不夠減，向前一位借 1，換成 10 個','2.90 和 2.9 一樣大，0 可以省略不寫']],
        ['ice','整數也有小數點',['14－3.24：14 可以想成 14.00','0.34＋16：16 的 6 要對齊個位']]]}
  };

  const review=[
    'A3～A5：p.86 ② 三個百格板的塗色格數（2、5、8 格）是看照片數的，請對照課本。',
    'A9、A10：p.88 王爺爺菜園的格數是看照片數的（辣椒 1、茄子 9、洋蔥 10、高麗菜 25、菠菜 55 格），請對照課本。',
    'A12、A13：p.89 做做看 ① 的塗色格數是看照片數的（36、67 格）。',
    'A11：p.89 玫瑰花圃課本直接寫「剩下的 0.20 塊」，我改成問句。',
    'B15：出自 p.97 練習百分百 2 ③，放在定位板組。',
    'B4 複選（哪些和 0.1 一樣大）是我依 p.87 的說明多出的題目。',
    'D3 排序、D4 是非、E5 填空、E9 單選：我依課本的說明多出的題目。',
    'G 組（p.94 動動腦）照開發說明做成加分題，不算在一般範圍；G3、G4 是我依動動腦多出的是非題。',
    'F 組「選算式」的錯誤選項是我設計的（加減相反；F4 用到多餘的 43；F7 用 14－5.2）。',
    '所有填答案題的錯誤答案（小測驗用）是我依常見錯誤設計的，例如小數點沒對齊、忘了進位。'
  ];

  return MATHUNIT.make({no:'七',name:'小數',pages:'85～98',GROUPS,LESSONS,BG,review});
})();
