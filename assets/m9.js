/* 皮皮學習樂園：數學第九單元「分數」的題庫、看圖題的圖、互動關和重點整理（課本 p.115～130）。
   題目和 數學\數學四上-第九單元-題庫.md 一致（那個檔用 node design/tools/math-bank-md.js 9 從這裡產生）。
   載入順序：pikmin.js → core.js → drill.js → math.js → mathunit.js → m9.js，然後在頁面呼叫 M9.lesson('9-1')、M9.lesson('9-2') 或 M9.practicePage()。
   分數寫成 [3/4]、[2 3/4]；數字鍵盤的答案寫 '2 3/4' 或 '11/4'（照課本要求的寫法）。 */
const M9=(()=>{
  const {one,pic,fill,tf,multi,order,sort,num}=MATHUNIT;
  const HAS=typeof DRILL!=='undefined'&&!!DRILL.fh;          /* 產生題庫文件時（node）沒有 DRILL.fh */
  const fh=t=>HAS?DRILL.fh(t):t;
  const RB=(t,x,y,maxW,px,anchor='middle')=>DRILL.richBlock(t,x,y,maxW,px,anchor);   /* 有分數的文字（SVG）：y 是上緣 */
  const KINDS=['真分數','假分數','帶分數'];
  const CMP=['＞','＜','＝'];
  const cmp=c=>[c,...CMP.filter(x=>x!==c)];
  const CALC='（假分數要換成帶分數或整數）';

  /* ---------- 小測驗：數字鍵盤題的正確答案也用上下排的分數（drill.js 的 toQuiz 只把 w 換成分數，正確答案沒換） ---------- */
  if(HAS&&DRILL.quiz&&!DRILL.quiz.m9){
    const br=a=>/^(\d+ )?\d+\/\d+$/.test(String(a).trim())?`[${String(a).trim()}]`:String(a);
    const _quiz=DRILL.quiz;
    DRILL.quiz=(groups,n)=>_quiz(groups.map(g=>g.map(it=>it.k==='num'&&it.w?{...it,k:'one',o:[it.f.map(f=>(f.l?f.l+' ':'')+br(f.a)+(f.u?' '+f.u:'')).join('，'),...it.w]}:it)),n);
    DRILL.quiz.m9=true;
  }

  /* ================= 看圖題的圖（約 300×200，中心 0,0） ================= */
  const A=DRILL.ART;
  const STK='#7B9AB8';
  /* 量杯：左上角 (x,y)，平分成 d 格，裝了 f 格 */
  const cup=(x,y,w,h,d,f,top)=>{
    const sh=h/d;let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#FFFFFF" stroke="${STK}" stroke-width="2.5"/>`;
    if(f>0)s+=`<rect x="${x+2.5}" y="${(y+h-sh*f).toFixed(1)}" width="${w-5}" height="${(sh*f-2.5).toFixed(1)}" fill="#8CC8F0"/>`;
    for(let i=1;i<d;i++)s+=`<path d="M${x},${(y+i*sh).toFixed(1)} h${(w*.32).toFixed(1)}" stroke="${STK}" stroke-width="2"/>`;
    if(top)s+=`<text x="${x+w*.42}" y="${y+16}" class="dq-t" style="font-size:15px">${top}</text>`;
    return s;
  };
  /* 圓形切成 d 份，塗 f 份 */
  const wedge=(r,a0,a1)=>{const p=a=>[(r*Math.cos(a*Math.PI/180)).toFixed(1),(r*Math.sin(a*Math.PI/180)).toFixed(1)];const [x0,y0]=p(a0),[x1,y1]=p(a1);return `M0,0 L${x0},${y0} A${r},${r} 0 ${a1-a0>180?1:0} 1 ${x1},${y1}Z`;};
  const pie=(cx,cy,r,d,f,col='#F4C25B',edge='#B9832B')=>{
    let s=`<g transform="translate(${cx},${cy})"><circle r="${r}" fill="#FFFFFF" stroke="${edge}" stroke-width="2.5"/>`;
    for(let i=0;i<d;i++){const a0=-90+i*360/d;s+=`<path d="${wedge(r,a0,a0+360/d)}" fill="${i<f?col:'#FFFFFF'}" stroke="${edge}" stroke-width="2"/>`;}
    return s+'</g>';
  };
  A['m9-milk3']=()=>[0,1,2].map(i=>cup(-112+i*80,-80,56,160,4,1,'')).join('')+`<text x="0" y="104" text-anchor="middle" class="dq-t" style="font-size:16px">每杯都是 1 杯平分成 4 格</text>`;
  A['m9-milk4']=()=>[0,1,2,3].map(i=>cup(-140+i*72,-80,52,160,4,1,'')).join('')+`<text x="0" y="104" text-anchor="middle" class="dq-t" style="font-size:16px">每杯都是 1 杯平分成 4 格</text>`;
  /* 蛋糕切片（側面）：海綿蛋糕＋上面一層奶油 */
  A['m9-cake10']=()=>{let s='';for(let i=0;i<10;i++){const x=-120+(i%5)*60,y=i<5?-38:48;s+=`<g transform="translate(${x},${y})"><path d="M-24,22 L24,22 L24,-2 L-24,-20Z" fill="#FFD58A" stroke="#C98A2E" stroke-width="2.5" stroke-linejoin="round"/><path d="M-24,-20 L24,-2" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/><path d="M-24,4 L24,12" stroke="#F7A6CF" stroke-width="3"/></g>`;}return s;};
  A['m9-egg']=()=>{
    const box=(x,n)=>{let s=`<rect x="${x}" y="-52" width="138" height="104" rx="12" fill="#F3E3C3" stroke="#A35A12" stroke-width="2.5"/>`;
      for(let i=0;i<10;i++){const ex=x+17+(i%5)*26,ey=i<5?-26:24;s+=i<n?`<ellipse cx="${ex}" cy="${ey}" rx="11" ry="14" fill="#F2C9A0" stroke="#B57A45" stroke-width="2"/>`:`<circle cx="${ex}" cy="${ey}" r="9" fill="#E6D3B0" stroke="#C9B48E" stroke-width="1.5" stroke-dasharray="3 3"/>`;}
      return s;};
    return box(-148,10)+box(10,3);
  };
  A['m9-strip']=()=>{let s='';[3,3,2].forEach((f,i)=>{const x=-140+i*100;for(let j=0;j<3;j++)s+=`<rect x="${x+j*26.7}" y="-60" width="26.7" height="120" fill="${j<f?'#E0B86A':'#FFFFFF'}" stroke="#8A6A3A" stroke-width="${j?1.5:0}" stroke-dasharray="${j?'5 4':'0'}"/>`;s+=`<rect x="${x}" y="-60" width="80" height="120" fill="none" stroke="#8A6A3A" stroke-width="2.5"/>`;});return s;};
  A['m9-dump']=()=>{
    const d=(x,y)=>`<path d="M${x-13},${y+5} C${x-13},${y-12} ${x+13},${y-12} ${x+13},${y+5}Z" fill="#F2C9A0" stroke="#B57A45" stroke-width="2"/>`;
    const P1=[[-36,-34],[0,-36],[36,-34],[-40,4],[-6,2],[30,4],[-20,40],[20,40]],P2=[[0,-30],[2,6],[0,42]];
    return `<circle cx="-78" cy="0" r="72" fill="#FFFFFF" stroke="#B9A88A" stroke-width="3"/><circle cx="78" cy="0" r="72" fill="#FFFFFF" stroke="#B9A88A" stroke-width="3"/>`+P1.map(([x,y])=>d(x-78,y)).join('')+P2.map(([x,y])=>d(x+78,y)).join('');
  };
  A['m9-pie2']=()=>pie(-80,0,72,4,4)+pie(80,0,72,4,4);
  A['m9-pie12']=()=>{let s='';for(let i=0;i<12;i++){const x=-105+(i%4)*70,y=-38+Math.floor(i/4)*64;s+=`<g transform="translate(${x},${y+18}) rotate(-135)"><path d="${wedge(40,0,90)}" fill="#F4C25B" stroke="#B9832B" stroke-width="2"/></g>`;}return s;};
  A['m9-pizza']=()=>pie(-80,-10,72,8,5,'#F08A5D','#A8452A')+pie(80,-10,72,8,6,'#F08A5D','#A8452A')+RB('[5/8] 個',-80,66,140,18).svg+RB('[6/8] 個',80,66,140,18).svg;
  A['m9-cheese']=()=>{let s='';for(let i=0;i<12;i++){const used=i<3;s+=`<rect x="-50" y="${-90+i*15}" width="100" height="15" fill="${used?'#EEF0F6':'#FFE08A'}" stroke="#B9902B" stroke-width="1.5"/>`;}
    return s+`<path d="M60,-90 h12 v45 h-12" fill="none" stroke="#56627C" stroke-width="2"/><text x="78" y="-60" class="dq-t" style="font-size:16px">用掉</text><path d="M-60,-90 h-12 v180 h12" fill="none" stroke="#56627C" stroke-width="2"/><text x="-112" y="6" class="dq-t" style="font-size:16px">1 包</text>`;};
  A['m9-pizza6']=()=>[0,1,2,3,4].map(i=>pie(-128+i*64,0,28,6,1,'#F08A5D','#A8452A')).join('');
  A['m9-cup2']=()=>cup(-120,-90,90,180,10,10,'1L')+cup(30,-90,90,180,10,6,'1L');
  A['m9-meter']=()=>{let s=`<path d="M-140,-72 Q-140,-86 -120,-86 H120 Q140,-86 140,-72" fill="none" stroke="#56627C" stroke-width="2"/><text x="0" y="-92" text-anchor="middle" class="dq-t" style="font-size:16px">1 公尺</text>`;
    [10,10,7].forEach((f,r)=>{for(let j=0;j<10;j++)s+=`<rect x="${-140+j*28}" y="${-62+r*44}" width="28" height="30" fill="${j<f?'#8CC8F0':'#FFFFFF'}" stroke="#3F7FAE" stroke-width="1.8"/>`;});return s;};
  /* 分數金字塔（動動腦）：每格 cells:[x,y,文字,底色] */
  const pyr=cells=>cells.map(([x,y,t,bg])=>{const b=RB(t,x+36,y,70,22);return `<rect x="${x}" y="${y}" width="72" height="60" fill="${bg||'#FFFFFF'}" stroke="#56627C" stroke-width="2"/>`+(/\[/.test(t)?RB(t,x+36,y+(60-b.h)/2,70,22).svg:`<text x="${x+36}" y="${y+39}" text-anchor="middle" class="dq-t" style="font-size:24px">${t}</text>`);}).join('');
  A['m9-pyr1']=()=>pyr([[-36,-96,'乙','#FFF3C4'],[-72,-36,'甲','#FFF3C4'],[0,-36,'[7/9]'],[-108,24,'[2/9]'],[-36,24,'[3/9]'],[36,24,'[4/9]']]);
  A['m9-pyr2']=()=>pyr([[-36,-96,'3'],[-72,-36,'[1 5/8]'],[0,-36,'[1 3/8]'],[-108,24,'丙','#FFF3C4'],[-36,24,'丁','#FFF3C4'],[36,24,'[5/8]']]);
  A['m9-berry']=()=>{
    const X=[-150,-90,10,70,150],H=[-96,-62,0,62],C=[['','上午','下午','總共'],['女生','[2 7/16]','？','[5 3/16]'],['男生','[1 9/16]','3','[4 9/16]']];
    const cx=[-120,-40,40,110];const W=[[-150,-90],[-90,10],[10,70],[70,150]];
    let s=`<rect x="-150" y="-96" width="300" height="158" fill="#FFFFFF" stroke="#56627C" stroke-width="2"/>`;
    [-62,0].forEach(y=>s+=`<path d="M-150,${y} H150" stroke="#56627C" stroke-width="1.5"/>`);[-90,10,70].forEach(x=>s+=`<path d="M${x},-96 V62" stroke="#56627C" stroke-width="1.5"/>`);
    C.forEach((row,r)=>row.forEach((t,c)=>{const y0=H[r],y1=H[r+1],mid=(W[c][0]+W[c][1])/2;
      if(/\[/.test(t)){const b=RB(t,mid,0,96,20);s+=RB(t,mid,(y0+y1)/2-b.h/2,96,20).svg;}
      else if(t)s+=`<text x="${mid}" y="${(y0+y1)/2+7}" text-anchor="middle" class="dq-t" style="font-size:18px">${t}${r&&c&&t!=='？'?'':''}</text>`;}));
    return s+`<text x="0" y="88" text-anchor="middle" class="dq-t" style="font-size:16px">單位：公斤</text>`;
  };
  const BERRY='表格：女生上午 2 7/16 公斤、下午 ? 公斤、總共 5 3/16 公斤；男生上午 1 9/16 公斤、下午 3 公斤、總共 4 9/16 公斤';

  /* ================= 題庫（題號固定，GROUPS 的順序就是「全部題目」的順序） ================= */
  const GROUPS=[
    {g:'A',name:'比 1 大的分數',pages:'116～117',items:[
      num('A1','做 1 個蛋糕要 [1/4] 杯牛奶。做 3 個蛋糕要幾杯牛奶？用分數表示。',[{a:'3/4',u:'杯'}],'116','看第①題，數一數有幾個 1/4 杯',{art:'m9-milk3',desc:'3 個杯子，每杯都平分成 4 格，裝了 1 格牛奶（1/4 杯）',w:['[3/12] 杯','[1/3] 杯','[4/3] 杯']}),
      num('A2','做 4 個蛋糕要幾杯牛奶？用分數表示。（做 1 個蛋糕要 [1/4] 杯）',[{a:'4/4',u:'杯'}],'116','看第②題，數一數有幾個 1/4 杯',{art:'m9-milk4',desc:'4 個杯子，每杯都平分成 4 格，裝了 1 格牛奶（1/4 杯）',w:['[4/16] 杯','[1/4] 杯','[3/4] 杯']}),
      tf('A3','[4/4] 杯和 1 杯一樣多。',true,'116','看第②題右邊，4 個 1/4 杯合起來是多少','4 個 1/4 杯合起來是 1 杯。'),
      num('A4','做 5 個蛋糕要 [5/4] 杯牛奶。[5/4] 杯可以記作帶分數幾杯？',[{a:'1 1/4',u:'杯'}],'117','看粉紅色框，5 個 1/4 杯是 1 杯又 1/4 杯',{w:['[1 4/5] 杯','[5 1/4] 杯','[1 5/4] 杯']}),
      num('A5','老師把每個蛋糕平分成 8 塊，第一組拿了 10 塊。合起來是幾個蛋糕？用分數表示（分母是 8）。',[{a:'10/8',u:'個'}],'117','看第④題，1 塊是 1/8 個蛋糕，10 塊是幾個 1/8',{art:'m9-cake10',desc:'10 塊蛋糕，每塊是 1/8 個蛋糕',w:['[8/10] 個','[1/10] 個','[18/8] 個']}),
      num('A6','每個蛋糕平分成 8 塊，第一組拿了 10 塊，是幾個蛋糕？用帶分數表示。',[{a:'1 2/8',u:'個'}],'117','看第④題右邊，8 塊合起來是 1 個蛋糕',{art:'m9-cake10',desc:'10 塊蛋糕，每塊是 1/8 個蛋糕',w:['[1 10/8] 個','[2 1/8] 個','[1 8/10] 個']}),
      tf('A7','[10/8] 個和 [1 2/8] 個一樣多。',true,'117','看第④題的「想想看」，兩個都是幾個 1/8','都是 10 個 1/8 個。'),
      num('A8','一盒雞蛋有 10 個。圖中一共有多少盒雞蛋？用帶分數和假分數表示。',[{l:'帶分數',a:'1 3/10',u:'盒'},{l:'假分數',a:'13/10',u:'盒'}],'117','看第 2 題，1 盒是 10 個，再數一數第二盒有幾個',{art:'m9-egg',desc:'1 盒裝滿 10 個雞蛋，另一盒只有 3 個雞蛋'})
    ]},
    {g:'B',name:'真分數、假分數和帶分數',pages:'118',items:[
      fill('B1','像 [1/2]、[2/3]、[5/8] 這樣，分子比分母小的分數，叫做（　）。',['真分數','假分數','帶分數'],'118','看粉紅色框第一點'),
      sort('B2','[7/8] 是哪一種分數？','8分之7','真分數',KINDS,'118','比一比分子和分母，誰比較大'),
      sort('B3','[20/12] 是哪一種分數？','12分之20','假分數',KINDS,'118','比一比分子和分母，誰比較大'),
      sort('B4','[3 2/3] 是哪一種分數？','3又3分之2','帶分數',KINDS,'118','看它是不是整數和真分數合在一起'),
      sort('B5','[6/6] 是哪一種分數？','6分之6','假分數',KINDS,'118','看粉紅色框第二點，分子和分母一樣大的是哪一種'),
      multi('B6','哪些是假分數？',['[11/4]','[6/6]','[20/12]'],['[7/8]','[2 5/10]','[3/7]'],'118','分子比分母大、或分子和分母一樣大的是假分數'),
      tf('B7','真分數一定比 1 小；帶分數一定比 1 大。',true,'118','看「想想看」，想一想分子和分母的大小','真分數的分子比分母小，所以比 1 小；帶分數有整數，所以比 1 大。'),
      num('B8','每張紙都平分成 3 份，塗色部分是幾張紙？',[{l:'帶分數',a:'2 2/3',u:'張'},{l:'假分數',a:'8/3',u:'張'}],'118','看「做做看」①，2 張塗滿了，第 3 張塗了幾份',{art:'m9-strip',desc:'3 張紙都平分成 3 份，前 2 張塗滿，第 3 張塗了 2 份'}),
      num('B9','一籠蒸餃有 8 個，下圖有幾籠？',[{l:'帶分數',a:'1 3/8',u:'籠'},{l:'假分數',a:'11/8',u:'籠'}],'118','看「做做看」②，第一籠有 8 個，數一數第二籠有幾個',{art:'m9-dump',desc:'一籠有 8 個蒸餃，另一籠有 3 個蒸餃'})
    ]},
    {g:'C',name:'假分數和帶分數的互換',pages:'119～120',items:[
      num('C1','每張蔥油餅平分成 4 份。2 張蔥油餅是幾個 [1/4] 張？也就是「四分之幾」張？',[{a:'8/4',u:'張'}],'119','看第①題，1 張是 4 個 1/4 張',{art:'m9-pie2',desc:'2 張蔥油餅，每張都平分成 4 份',w:['[2/4] 張','[6/4] 張','[4/8] 張']}),
      num('C2','[2 3/4] 張蔥油餅是「四分之幾」張？',[{a:'11/4',u:'張'}],'119','看第②題，2 張是 8 個 1/4 張，再加 3 個',{pre:{q:'分子怎麼算？',o:['4×2＋3','4＋2＋3','4×3＋2','2×3＋4'],tip:'2 張是 4×2 個 1/4 張，再加上 3 個'},w:['[9/4] 張','[14/4] 張','[10/4] 張']}),
      num('C3','[1 2/3] 用假分數怎麼表示？',[{a:'5/3'}],'119','看第 2 題「做做看」，1 是 3 個 1/3',{w:['[3/3]','[6/3]','[2/3]']}),
      num('C4','把整數換成假分數：6＝？（分母是 4）',[{a:'24/4'}],'119','看下面的「做做看」①，1 是 4 個 1/4',{w:['[6/4]','[10/4]','[64/4]']}),
      num('C5','把 [3 4/7] 換成假分數。',[{a:'25/7'}],'119','看「做做看」②，分母 × 整數 ＋ 分子',{w:['[14/7]','[19/7]','[28/7]']}),
      num('C6','把 [2 5/13] 換成假分數。',[{a:'31/13'}],'119','看「做做看」③，分母 × 整數 ＋ 分子',{w:['[20/13]','[25/13]','[18/13]']}),
      num('C7','[12/4] 張蔥油餅，也可以說是幾張蔥油餅？',[{a:'3',u:'張'}],'120','看第③題，每 4 個 1/4 張合起來是 1 張',{art:'m9-pie12',desc:'12 塊蔥油餅，每塊是 1/4 張',w:['4 張','12 張','8 張']}),
      num('C8','[11/4] 張蔥油餅，用帶分數怎麼表示？',[{a:'2 3/4',u:'張'}],'120','看第③題②，11÷4，商是整數部分，餘數是分子',{pre:{q:'先算什麼？',o:['11÷4＝2…3','11×4＝44','11－4＝7','4×2＝8'],tip:'看 11 個 1/4 張可以合成幾張，用除法'},w:['[3 2/4] 張','[2 4/3] 張','[7 1/4] 張']}),
      order('C9','把 [11/4] 換成帶分數，照順序排。',['用分子 11 除以分母 4','算出 11÷4＝2…3','商 2 是整數部分','餘數 3 是分子，分母還是 4'],'120','看第③題②下面的算式'),
      num('C10','把 [60/12] 換成整數或帶分數。',[{a:'5'}],'120','看「做做看」①，60÷12，看有沒有餘數',{w:['6','48','[5 1/12]']}),
      num('C11','把 [56/9] 換成整數或帶分數。',[{a:'6 2/9'}],'120','看「做做看」②，56÷9，商是整數部分，餘數是分子',{w:['[6 9/2]','[7 2/9]','[2 6/9]']}),
      num('C12','把 [47/8] 換成整數或帶分數。',[{a:'5 7/8'}],'120','看「做做看」③，47÷8，商是整數部分，餘數是分子',{w:['[6 1/8]','[5 8/7]','[7 5/8]']})
    ]},
    {g:'D',name:'分數比大小',pages:'121',items:[
      one('D1','一盒粉蠟筆有 12 枝。哥哥有 [1 11/12] 盒，妹妹有 [2 1/12] 盒，誰的粉蠟筆比較多？',['妹妹','哥哥','一樣多'],'121','看第④題，先比較整盒的，2 盒比 1 盒多'),
      tf('D2','比較兩個帶分數，先比整數部分，整數大的就比較大。',true,'121','看第④題男生說的話','2 盒比 1 盒多，所以 2 1/12 比 1 11/12 大。'),
      num('D3','紅繩長 [2 5/8] 公尺。把它換成假分數，是幾公尺？',[{a:'21/8',u:'公尺'}],'121','看第⑤題男生的說法，分母 × 整數 ＋ 分子',{w:['[13/8] 公尺','[10/8] 公尺','[25/8] 公尺']}),
      one('D4','紅繩長 [2 5/8] 公尺，藍繩長 [19/8] 公尺，哪一條比較短？',['藍繩','紅繩','一樣長'],'121','看第⑤題，把帶分數換成假分數再比較'),
      one('D5','[21/11] ○ [15/11]，○ 裡填什麼？',cmp('＞'),'121','看「做做看」①，分母一樣，比分子'),
      one('D6','[3 2/5] ○ [4 1/5]，○ 裡填什麼？',cmp('＜'),'121','看「做做看」②，帶分數先比整數部分'),
      one('D7','[15/3] ○ 3，○ 裡填什麼？',cmp('＞'),'121','看「做做看」③，把 15/3 換成整數再比'),
      one('D8','[5 2/3] ○ [17/3]，○ 裡填什麼？',cmp('＝'),'121','看「做做看」④，把帶分數換成假分數再比')
    ]},
    {g:'E',name:'同分母分數的加法',pages:'122～123',items:[
      num('E1','[5/8] 個披薩和 [6/8] 個披薩合起來是幾個披薩？用帶分數表示。',[{a:'1 3/8',u:'個'}],'122','看第 1 題，合起來是幾個 1/8，8 個 1/8 是 1 個',{art:'m9-pizza',desc:'兩個披薩都平分成 8 片，一個有 5 片、一個有 6 片',pre:{o:['[5/8]＋[6/8]','[6/8]－[5/8]','[5/8]＋6'],tip:'合起來用加法'},w:['[11/16] 個','[1 1/8] 個','[1 5/8] 個']}),
      num('E2','每盒雞塊有 6 個。妹妹吃了 [7/6] 盒，爸爸吃的雞塊比妹妹多 [11/6] 盒，爸爸吃了幾盒雞塊？',[{a:'3',u:'盒'}],'122','看第 2 題，分母不變，分子相加，再換成整數',{pre:{o:['[7/6]＋[11/6]','[11/6]－[7/6]','[7/6]＋6','[11/6]＋6'],tip:'爸爸吃的比妹妹「多」，用加法；每盒 6 個是用不到的數字'},w:['[4/6] 盒','[18/12] 盒','2 盒']}),
      num('E3','[7/13]＋[11/13]＝？'+CALC,[{a:'1 5/13'}],'122','看「做做看」①，分母不變，分子相加',{w:['[18/26]','[1 4/13]','[2 5/13]']}),
      num('E4','[13/14]＋[15/14]＝？'+CALC,[{a:'2'}],'122','看「做做看」②，分母不變，分子相加',{w:['[28/28]','1','[2 1/14]']}),
      num('E5','[16/9]＋[10/9]＝？'+CALC,[{a:'2 8/9'}],'122','看「做做看」③，分母不變，分子相加',{w:['[26/18]','[2 6/9]','[1 8/9]']}),
      num('E6','把 [1 4/5] 杯的鮮奶和 [2 3/5] 杯的紅茶混合成鮮奶茶，鮮奶茶有幾杯？用帶分數表示。',[{a:'4 2/5',u:'杯'}],'123','看第 3 題，整數和整數加、分數和分數加，7/5 杯要再換成 1 杯又 2/5 杯',{pre:{o:['[1 4/5]＋[2 3/5]','[2 3/5]－[1 4/5]','[1 4/5]＋2'],tip:'混合在一起，用加法'},w:['[3 2/5] 杯','[4 7/10] 杯','[3 7/10] 杯']}),
      one('E7','算 [1 4/5]＋[2 3/5]，算到 [3 7/5] 杯時，用帶分數回答要記成哪一個？',['[4 2/5] 杯','[3 2/5] 杯','[10 5/5] 杯','[4 7/5] 杯'],'123','看第 3 題最後一行，7/5 是 1 又 2/5'),
      num('E8','爸爸買了一些優酪乳，全家總共喝掉 [2 3/10] 公升後，還剩下 [14/10] 公升。爸爸買了幾公升的優酪乳？用帶分數表示。',[{a:'3 7/10',u:'公升'}],'123','看第 4 題，換成假分數或帶分數再相加',{pre:{o:['[2 3/10]＋[14/10]','[2 3/10]－[14/10]','[14/10]－[2 3/10]'],tip:'喝掉的和剩下的合起來，就是原來買的'},w:['[9/10] 公升','[3 3/10] 公升','[4 7/10] 公升']}),
      num('E9','[1 5/6]＋[1 1/6]＝？'+CALC,[{a:'3'}],'123','看「做做看」①，整數和整數加、分數和分數加',{w:['2','4','[3 1/6]']}),
      num('E10','[24/7]＋[2 3/7]＝？'+CALC,[{a:'5 6/7'}],'123','看「做做看」②，換成同一種分數再相加',{w:['[4 6/7]','[6 6/7]','[5 3/7]']}),
      num('E11','[3 9/11]＋8＝？'+CALC,[{a:'11 9/11'}],'123','看「做做看」③，整數和整數相加，分數部分不變',{w:['[3 17/11]','[11 1/11]','[3 9/19]']})
    ]},
    {g:'F',name:'同分母分數的減法',pages:'124～125',items:[
      num('F1','一包起司有 12 片。媽媽拿出 1 包做三明治，總共用掉 [3/12] 包，還剩下幾包起司？',[{a:'9/12',u:'包'}],'124','看第 5 題，把 1 換成 12/12 再減',{art:'m9-cheese',desc:'1 包起司平分成 12 片，用掉 3 片',pre:{o:['1－[3/12]','1＋[3/12]','12－[3/12]','[3/12]－1'],tip:'還剩下多少，用減法；1 包是全部'},w:['[3/12] 包','[11/12] 包','[2/12] 包']}),
      num('F2','有一個法國號放在盒子裡，共重 4 公斤，盒子重 [1 5/6] 公斤，法國號重多少公斤？',[{a:'2 1/6',u:'公斤'}],'124','看第 6 題，把 4 寫成 3 6/6 再減',{pre:{o:['4－[1 5/6]','4＋[1 5/6]','[1 5/6]×4'],tip:'全部的重量減掉盒子的重量'},w:['[3 1/6] 公斤','[2 5/6] 公斤','[5 5/6] 公斤']}),
      one('F3','算 4－[1 5/6] 時，4 可以寫成哪一個帶分數，再相減？',['[3 6/6]','[4 6/6]','[3 5/6]','[3 1/6]'],'124','看第 6 題右邊，從 4 拿 1 換成 6/6'),
      num('F4','3－[7/9]＝？'+CALC,[{a:'2 2/9'}],'124','看「做做看」①，把 3 寫成 2 9/9 再減',{w:['[3 7/9]','[2 7/9]','[1 2/9]']}),
      num('F5','2－[11/12]＝？'+CALC,[{a:'1 1/12'}],'124','看「做做看」②，把 2 寫成 1 12/12 再減',{w:['[1 11/12]','[2 1/12]','[9/12]']}),
      num('F6','5－[3 1/6]＝？'+CALC,[{a:'1 5/6'}],'124','看「做做看」③，把 5 寫成 4 6/6 再減',{w:['[2 1/6]','[2 5/6]','[1 1/6]']}),
      num('F7','四年甲班到觀光果園採草莓。女生上午採了 [2 7/16] 公斤，一天總共採了 [5 3/16] 公斤。女生下午採了幾公斤？',[{a:'2 12/16',u:'公斤'}],'125','看第 7 題，3/16 不夠減 7/16，從整數拿 1 換成 16/16',{art:'m9-berry',desc:BERRY,pre:{o:['[5 3/16]－[2 7/16]','[5 3/16]＋[2 7/16]','[2 7/16]－[5 3/16]'],tip:'總共減掉上午的，就是下午的'},w:['[3 4/16] 公斤','[2 4/16] 公斤','[7 10/16] 公斤']}),
      one('F8','算 [5 3/16]－[2 7/16] 時，[5 3/16] 可以寫成哪一個帶分數，分數部分才夠減？',['[4 19/16]','[5 19/16]','[4 3/16]','[4 13/16]'],'125','看第 7 題右邊，從整數 5 拿 1 換成 16/16'),
      pic('F9','m9-berry','看表格，一天下來，男生採的多還是女生採的多？',['女生','男生','一樣多'],'125','看第 7 題②，比較兩個「總共」，先比整數',{desc:BERRY}),
      num('F10','看表格，一天下來，女生採的比男生多幾公斤？',[{a:'10/16',u:'公斤'}],'125','看第 7 題②，用女生的總共減掉男生的總共',{art:'m9-berry',desc:BERRY,w:['[1 10/16] 公斤','[6/16] 公斤','[1 6/16] 公斤']})
    ]},
    {g:'G',name:'分數的整數倍',pages:'126～128',items:[
      num('G1','每人分 [1/6] 個披薩，第一組有 5 人，共分到多少個披薩？',[{a:'5/6',u:'個'}],'126','看第 1 題①，5 個 1/6 是多少',{art:'m9-pizza6',desc:'5 個披薩圖，每個都塗了 1/6',pre:{o:['[1/6]×5','[1/6]＋5','5－[1/6]'],tip:'5 個人每人都分一樣多，用乘法'},w:['[5/30] 個','[6/5] 個','[1/30] 個']}),
      num('G2','一杯果汁 [2/10] 公升，每人拿 1 杯，第二組有 4 人，共分到幾公升？',[{a:'8/10',u:'公升'}],'126','看第 1 題②，4 杯是 2×4 個 1/10 公升',{pre:{o:['[2/10]×4','[2/10]＋4','[2/10]×1'],tip:'4 個人每人 1 杯，一樣多，用乘法'},w:['[8/40] 公升','[6/10] 公升','[2/40] 公升']}),
      num('G3','[1/7]×4＝？',[{a:'4/7'}],'126','看「做做看」①，分子 × 整數，分母不變',{w:['[4/28]','[1/28]','[5/7]']}),
      num('G4','[5/12]×2＝？',[{a:'10/12'}],'126','看「做做看」②，分子 × 整數，分母不變',{w:['[10/24]','[7/12]','[5/24]']}),
      num('G5','[2/15]×4＝？',[{a:'8/15'}],'126','看「做做看」③，分子 × 整數，分母不變',{w:['[8/60]','[6/15]','[2/60]']}),
      num('G6','上課時，老師分給每組 [7/5] 包紙卡做卡片，6 組一共需要多少包紙卡？用假分數表示。',[{a:'42/5',u:'包'}],'127','看第 2 題①，7/5 是 7 個 1/5，它的 6 倍是 7×6 個 1/5',{pre:{o:['[7/5]×6','[7/5]＋6','[7/5]－6'],tip:'6 組每組一樣多，用乘法'},w:['[42/30] 包','[13/5] 包','[7/30] 包']}),
      one('G7','[42/5] 換成帶分數是多少？',['[8 2/5]','[8 5/2]','[42 1/5]','[7 2/5]'],'127','看第 2 題「說說看」，42÷5，商是整數部分，餘數是分子'),
      tf('G8','在做分數 × 整數的計算時，只要將分子 × 整數，分母不變，就可以算出答案。',true,'127','看粉紅色框'),
      tf('G9','[2/10]×4 時，分母也要乘 4，答案是 [8/40]。',false,'127','看粉紅色框，分母要不要變','分母不變，2/10×4＝8/10。'),
      num('G10','一捆緞帶長 [8/3] 公尺，老師做緞帶花用掉了 4 捆，共用了多少公尺的緞帶？用帶分數表示。',[{a:'10 2/3',u:'公尺'}],'127','看第 2 題②，分子 × 整數，再換成帶分數',{pre:{o:['[8/3]×4','[8/3]＋4','[8/12]×4'],tip:'4 捆一樣長，用乘法'},w:['[32/12] 公尺','[6 2/3] 公尺','[10 1/3] 公尺']}),
      num('G11','[9/8]×7＝？（用帶分數表示）',[{a:'7 7/8'}],'127','看「做做看」①，分子 × 整數，再換成帶分數',{w:['[63/56]','[7 1/8]','[8 7/8]']}),
      num('G12','[10/9]×8＝？（用帶分數表示）',[{a:'8 8/9'}],'127','看「做做看」②，分子 × 整數，再換成帶分數',{w:['[80/72]','[8 1/9]','[9 8/9]']}),
      num('G13','[5/4]×5＝？（用帶分數表示）',[{a:'6 1/4'}],'127','看「做做看」③，分子 × 整數，再換成帶分數',{w:['[25/20]','[5 1/4]','[6 3/4]']}),
      num('G14','一桶蔬果汁要用 [1 1/5] 杯番茄汁，3 桶蔬果汁要用幾杯番茄汁？',[{a:'3 3/5',u:'杯'}],'128','看第 3 題，可以換成 6/5 再乘，也可以 1×3 加 1/5×3',{pre:{o:['[1 1/5]×3','[1 1/5]＋3','[1 1/5]×5'],tip:'3 桶每桶一樣多，用乘法'},w:['[3 1/5] 杯','[1 3/5] 杯','[4 1/5] 杯']}),
      num('G15','一捆繩子長 [4 3/8] 公尺，綁箱子用掉 5 捆繩子，是用掉幾公尺長的繩子？用帶分數表示。',[{a:'21 7/8',u:'公尺'}],'128','看第 4 題，先換成假分數 35/8，再乘 5',{pre:{o:['[4 3/8]×5','[4 3/8]＋5','[4 3/8]×8'],tip:'5 捆一樣長，用乘法'},w:['[20 3/8] 公尺','[21 3/8] 公尺','[4 15/8] 公尺']})
    ]},
    {g:'H',name:'練習百分百：表示和比大小',pages:'129',items:[
      num('H1','鋪色部分是多少公升？',[{l:'帶分數',a:'1 6/10',u:'公升'},{l:'假分數',a:'16/10',u:'公升'}],'129','看第 1 題①，1 公升平分成 10 格，數一數第二杯有幾格',{art:'m9-cup2',desc:'兩個 1 公升的量杯，平分成 10 格；第一杯裝滿，第二杯裝到第 6 格'}),
      num('H2','鋪色部分是多少公尺？',[{l:'帶分數',a:'2 7/10',u:'公尺'},{l:'假分數',a:'27/10',u:'公尺'}],'129','看第 1 題②，1 公尺平分成 10 格，數一數第 3 條塗了幾格',{art:'m9-meter',desc:'3 條 1 公尺的紙條，都平分成 10 格，前 2 條塗滿，第 3 條塗了 7 格'}),
      one('H3','[4 3/5] ○ [22/5]，○ 裡填什麼？',cmp('＞'),'129','看第 2 題①，把帶分數換成假分數再比'),
      one('H4','[45/7] ○ [6 2/7]，○ 裡填什麼？',cmp('＞'),'129','看第 2 題②，把帶分數換成假分數再比'),
      tf('H5','[4 5/11] 和 [49/11] 一樣大。',true,'129','看第 2 題③，把帶分數換成假分數再比','4 5/11＝49/11。'),
      one('H6','[7 5/9] ○ [68/9]，○ 裡填什麼？',cmp('＝'),'129','看第 2 題④，把帶分數換成假分數再比'),
      one('H7','[63/12] ○ [5 1/12]，○ 裡填什麼？',cmp('＞'),'129','看第 2 題⑤，把帶分數換成假分數再比'),
      tf('H8','[3 6/15] 比 [52/15] 大。',false,'129','看第 2 題⑥，把帶分數換成假分數再比','3 6/15＝51/15，比 52/15 小。')
    ]},
    {g:'I',name:'練習百分百：計算和應用',pages:'129～130',items:[
      num('I1','[11/4]＋[7/4]＝？'+CALC,[{a:'4 2/4'}],'129','看第 3 題①，分母不變，分子相加，再換成帶分數或整數',{w:['[18/8]','[4 1/4]','[3 2/4]']}),
      num('I2','[16/5]－[2 1/5]＝？'+CALC,[{a:'1'}],'129','看第 3 題②，把 2 1/5 換成假分數再減',{w:['[1 1/5]','[14/5]','2']}),
      num('I3','[4 2/11]－[32/11]＝？'+CALC,[{a:'1 3/11'}],'129','看第 3 題③，把 4 2/11 換成假分數再減',{w:['[2 3/11]','[1 8/11]','[14/22]']}),
      num('I4','[9/14]×7＝？'+CALC,[{a:'4 7/14'}],'129','看第 3 題④，分子 × 整數，分母不變',{w:['[63/98]','[4 1/14]','[5 7/14]']}),
      num('I5','[13/7]×6＝？'+CALC,[{a:'11 1/7'}],'129','看第 3 題⑤，分子 × 整數，分母不變',{w:['[78/42]','[11 6/7]','[10 1/7]']}),
      num('I6','[4 1/9]×5＝？'+CALC,[{a:'20 5/9'}],'129','看第 3 題⑥，先換成假分數 37/9 再乘',{w:['[20 1/9]','[4 5/9]','[21 5/9]']}),
      num('I7','水桶裡原來有一些水，用掉 [2 7/9] 公升，還剩下 [16/9] 公升，水桶裡原來有幾公升的水？用帶分數表示。',[{a:'4 5/9',u:'公升'}],'130','看第 4 題①，用掉的和剩下的合起來',{pre:{o:['[2 7/9]＋[16/9]','[2 7/9]－[16/9]','[16/9]－[2 7/9]'],tip:'用掉的和剩下的合起來，就是原來的'},w:['1 公升','[3 5/9] 公升','[4 2/9] 公升']}),
      num('I8','有一把大提琴放在盒子裡，共重 6 公斤，大提琴的重量是 [2 7/8] 公斤，盒子重幾公斤？',[{a:'3 1/8',u:'公斤'}],'130','看第 4 題②，把 6 寫成 5 8/8 再減',{pre:{o:['6－[2 7/8]','6＋[2 7/8]','[2 7/8]×6'],tip:'全部的重量減掉大提琴的重量'},w:['[4 1/8] 公斤','[3 7/8] 公斤','[8 7/8] 公斤']}),
      num('I9','一條吐司平分成 10 片。早餐店做三明治用掉 [2 6/10] 條，烤吐司用掉 [13/10] 條，一共用了多少條吐司？用帶分數表示。',[{a:'3 9/10',u:'條'}],'130','看第 4 題③，兩個用掉的合起來',{pre:{o:['[2 6/10]＋[13/10]','[2 6/10]－[13/10]','[13/10]＋10'],tip:'一共用了多少，用加法；10 片是用不到的數字'},w:['[1 3/10] 條','[3 1/10] 條','[4 9/10] 條']}),
      num('I10','一瓶綜合果汁有 [1 3/5] 公升，全班同學喝掉 4 瓶，是喝掉多少公升？用帶分數表示。',[{a:'6 2/5',u:'公升'}],'130','看第 4 題④，先換成假分數 8/5 再乘 4',{pre:{o:['[1 3/5]×4','[1 3/5]＋4','[1 3/5]×5'],tip:'4 瓶一樣多，用乘法'},w:['[4 12/20] 公升','[5 3/5] 公升','[6 3/5] 公升']})
    ]},
    {g:'Z',name:'動動腦和素養題',pages:'125、128',bonus:true,items:[
      num('Z1','動動腦：每一格是下面兩格的和。甲是多少？',[{a:'5/9'}],'125','看動動腦①，甲在 2/9 和 3/9 的上面',{art:'m9-pyr1',desc:'分數金字塔：最下面一排 2/9、3/9、4/9，中間一排是甲和 7/9，最上面是乙'}),
      num('Z2','動動腦：每一格是下面兩格的和。乙是多少？用帶分數表示。',[{a:'1 3/9'}],'125','看動動腦①，乙是甲和 7/9 的和',{art:'m9-pyr1',desc:'分數金字塔：最下面一排 2/9、3/9、4/9，中間一排是甲和 7/9，最上面是乙'}),
      num('Z3','動動腦：每一格是下面兩格的和。丁是多少？',[{a:'6/8'}],'125','看動動腦②，丁和 5/8 合起來是 1 3/8，用減法',{art:'m9-pyr2',desc:'分數金字塔：最上面 3，中間一排 1 5/8、1 3/8，最下面一排是丙、丁、5/8'}),
      num('Z4','動動腦：每一格是下面兩格的和。丙是多少？',[{a:'7/8'}],'125','看動動腦②，丙和丁合起來是 1 5/8',{art:'m9-pyr2',desc:'分數金字塔：最上面 3，中間一排 1 5/8、1 3/8，最下面一排是丙、丁、5/8'}),
      num('Z5','素養題：小罐裡面果醬重 [3/12] 公斤。7 個小罐的果醬一共重幾公斤？用帶分數表示。',[{a:'1 9/12',u:'公斤'}],'128','看素養吧，3/12 × 7'),
      num('Z6','素養題：大罐裡面果醬重 [1 5/12] 公斤。2 個大罐的果醬一共重幾公斤？用帶分數表示。',[{a:'2 10/12',u:'公斤'}],'128','看素養吧，1 5/12 × 2'),
      one('Z7','素養題：買 7 個小罐和買 2 個大罐花的錢一樣多。要買大罐還是小罐，才可以買到比較多的果醬？',['大罐','小罐','一樣多'],'128','算出 7 個小罐和 2 個大罐各重幾公斤，再比一比')
    ]}
  ];

  /* ================= 互動關的小工具 ================= */
  const BG={};
  const warm=(c1,c2)=>()=>{let g='';for(let x=0;x<=800;x+=50)g+=`<path d="M${x},0 V450" stroke="${c2}" stroke-width="1.2"/>`;for(let y=0;y<=450;y+=50)g+=`<path d="M0,${y} H800" stroke="${c2}" stroke-width="1.2"/>`;return `<rect width="800" height="450" fill="${c1}"/>${g}`;};
  BG.all=warm('#FFF7EA','#F5E6CC');BG['9-1']=BG.all;BG['9-2']=warm('#F2F8FF','#DCE9F7');
  const top=(t,px=24)=>RB(t,400,58,740,px).svg;
  const say=(who,t)=>tell(who,fh(t));
  /* 面板上的一題（opts[0] 是對的）；答錯紅皮敏敏提示方向 */
  function askP(prompt,opts,onRight,hint){
    const list=shuffle(opts.slice()),box=document.createElement('div');box.className='controls qbox';
    box.innerHTML=`<p class="q-prompt">${fh(prompt)}</p><div class="answers stack dq-short">${list.map(o=>`<button class="ans" data-t="${DRILL.esc(o)}"><span>${fh(o)}</span></button>`).join('')}</div>`;
    controls.appendChild(box);
    box.querySelectorAll('.ans').forEach(b=>b.onclick=()=>{
      if(b.dataset.t===opts[0]){b.classList.add('right');box.querySelectorAll('.ans').forEach(x=>x.disabled=true);sfx.good();onRight();}
      else{b.classList.add('wrong');b.disabled=true;sfx.bad();say('red',hint);}
    });
    box.scrollIntoView({block:'nearest',behavior:'smooth'});
  }
  /* 一關裡有好幾回合：draw(回合, 第幾回, 完成) */
  function rounds(api,task,R,draw){
    let k=0;
    const go=()=>{controls.innerHTML='';stage.onclick=null;stage.onpointerdown=stage.onpointermove=stage.onpointerup=stage.onpointercancel=null;
      DRILL.setProg(task,`${k}/${R.length}`);
      draw(R[k],k,()=>{k++;DRILL.setProg(task,`${k}/${R.length}`);
        if(k>=R.length)api.done();
        else{const b=MATH.btn('下一題'+ICON_NEXT,'more wide',()=>go());b.scrollIntoView({block:'nearest',behavior:'smooth'});}});};
    go();
  }
  const F1=x=>(+x).toFixed(1);

  /* ---------- 9-1 互動 1：塗一塗（p.116～117） ---------- */
  const paint=api=>rounds(api,'點格子塗出題目的分數',[
    {sh:'cup',d:4,c:2,n:3,u:'杯',q:'做 1 個蛋糕要 [1/4] 杯牛奶。做 3 個蛋糕呢？塗出 3 個 [1/4] 杯！',ask:['3 個 [1/4] 杯是幾杯？',['[3/4] 杯','[3/12] 杯','[1/3] 杯']],hint:'3 個 1/4 杯：分母是 4，分子是 3。',res:'3 個 [1/4] 杯 ＝ [3/4] 杯'},
    {sh:'cup',d:4,c:2,n:5,u:'杯',q:'做 5 個蛋糕要幾杯牛奶？塗出 5 個 [1/4] 杯！',ask:['[5/4] 杯也可以記作幾杯？',['[1 1/4] 杯','[5 1/4] 杯','[1 4/5] 杯']],hint:'4 個 1/4 杯是 1 杯，還多 1 個 1/4 杯。',res:'[5/4] 杯 ＝ 1 杯又 [1/4] 杯 ＝ [1 1/4] 杯'},
    {sh:'cake',d:8,c:2,n:10,u:'個',q:'每個蛋糕平分成 8 塊，第一組拿了 10 塊。塗出 10 塊！',ask:['10 塊是幾個蛋糕？',['[1 2/8] 個','[2 1/8] 個','[1 8/10] 個']],hint:'8 塊是 1 個蛋糕，還多 2 塊。',res:'[10/8] 個 ＝ [1 2/8] 個'}
  ],(r,k,fin)=>{
    const on=new Set();let locked=false,res='';
    const shapes=()=>{
      let s='';
      if(r.sh==='cup'){
        const w=120,h=176,gap=90,x0=400-(r.c*w+(r.c-1)*gap)/2,y0=172,sh=h/r.d;
        for(let c=0;c<r.c;c++){const x=x0+c*(w+gap);
          s+=`<rect x="${x-4}" y="${y0-4}" width="${w+8}" height="${h+8}" rx="10" fill="#FFFFFF" stroke="${STK}" stroke-width="3"/>`;
          for(let j=0;j<r.d;j++){const id=`${c}-${j}`,y=y0+h-(j+1)*sh;s+=`<rect class="hit" data-s="${id}" x="${x}" y="${F1(y)}" width="${w}" height="${F1(sh)}" fill="${on.has(id)?'#8CC8F0':'#FFFFFF'}" stroke="#B9CCE0" stroke-width="2"/>`;}
          if(!res)s+=`<text x="${x+w/2}" y="${y0+h+34}" text-anchor="middle" class="dq-t" style="font-size:20px;fill:#56627C">1 杯</text>`;}
      }else{
        const R=98,gap=60,x0=400-(r.c*2*R+(r.c-1)*gap)/2+R;
        for(let c=0;c<r.c;c++){const cx=x0+c*(2*R+gap);s+=`<g transform="translate(${cx},272)"><circle r="${R+5}" fill="#FFFFFF" stroke="#C98A2E" stroke-width="3"/>`;
          for(let j=0;j<r.d;j++){const id=`${c}-${j}`,a0=-90+j*360/r.d;s+=`<path class="hit" data-s="${id}" d="${wedge(R,a0,a0+360/r.d)}" fill="${on.has(id)?'#FFC067':'#FFFFFF'}" stroke="#C98A2E" stroke-width="2.5"/>`;}
          s+='</g>';}
      }
      return s;
    };
    const draw=()=>{
      stage.innerHTML=BG['9-1']()+top(r.q)+shapes()+(res?RB(res,400,388,740,24).svg:`<text x="400" y="432" text-anchor="middle" class="dq-t" style="font-size:24px">塗了 ${on.size} 格</text>`)+DRILL.bookPill('116～117');
    };
    stage.onclick=e=>{if(locked)return;const g=e.target.closest('[data-s]');if(!g)return;const id=g.dataset.s;on.has(id)?on.delete(id):on.add(id);sfx.pop();draw();};
    const ok=MATH.btn('塗好了','primary-btn wide',()=>{
      if(locked)return;
      if(on.size!==r.n){sfx.bad();say('red',on.size<r.n?`還不夠喔！題目要 ${r.n} 個 [1/${r.d}]，再數一數。`:`塗太多了！題目要 ${r.n} 個 [1/${r.d}]，點一下可以擦掉。`);return;}
      locked=true;ok.remove();sfx.good();say('yellow',`塗對了！一共 ${r.n} 個 [1/${r.d}] ${r.u}。`);
      askP(r.ask[0],r.ask[1],()=>{res=r.res;draw();say('yellow','答對了！'+r.res+'。');fin();},r.hint);
    });
    draw();say('ice',k?'再塗一次，塗好按「塗好了」。':'點格子塗顏色，再點一下可以擦掉。塗好按「塗好了」。');
  });

  /* ---------- 9-1 互動 2：分數卡分類（p.118，拖拉或點選） ---------- */
  const CARDS=['[2 5/10]','[7/8]','[6/6]','[1 4/5]','[8/9]','[11/4]','[3 2/3]','[20/12]','[3/7]'];
  const typeOf=t=>{const m=t.match(/\[(?:(\d+) )?(\d+)\/(\d+)\]/);return m[1]?'帶分數':(+m[2]<+m[3]?'真分數':'假分數');};
  const sortCards=api=>{
    const placed=CARDS.map(()=>null),BX=[16,276,536],BW=248,BY=196,COL={'真分數':'#E2F5FD','假分數':'#E9F7DF','帶分數':'#FFF3C4'};
    let sel=null,drag=null;const cw=78,ch=96,cx=k=>25+k*(cw+6),cy=64;
    const card=(k,x,y,s=1)=>`<g class="hit" data-c="${k}" transform="translate(${F1(x)},${F1(y)}) scale(${s})"><rect width="${cw}" height="${ch}" rx="12" fill="${sel===k?'#FFE9A8':'#FFFFFF'}" stroke="${sel===k?'#E6A700':'#8A5CC9'}" stroke-width="${sel===k?4:2.5}"/>${RB(CARDS[k],cw/2,(ch-(/ /.test(CARDS[k])?66:66))/2,cw,28).svg}</g>`;
    const nDone=()=>placed.filter(b=>b!=null).length;
    const render=()=>{
      let s=BG['9-1']()+`<text x="470" y="40" text-anchor="middle" class="dq-t" style="font-size:22px">把分數卡拖到正確的區域（也可以先點卡、再點區域）</text>`;
      KINDS.forEach((b,i)=>{s+=`<g data-b="${i}" class="hit"><rect x="${BX[i]}" y="${BY}" width="${BW}" height="${440-BY}" rx="18" fill="${COL[b]}" stroke="#B9A88A" stroke-width="2.5"/><text x="${BX[i]+BW/2}" y="${BY+34}" text-anchor="middle" class="dq-t" style="font-size:26px">${b}</text></g>`;});
      CARDS.forEach((_,k)=>{const b=placed[k];if(b==null)return;const j=CARDS.filter((_,q)=>q<k&&placed[q]===b).length;s+=card(k,BX[b]+10+j*79,BY+58,.92);});
      CARDS.forEach((_,k)=>{if(placed[k]==null)s+=card(k,cx(k),cy);});
      stage.innerHTML=s+DRILL.bookPill('118');
      DRILL.setProg('把 9 張分數卡放進正確的區域',`${nDone()}/9`);
    };
    const binAt=p=>p.y>=BY?BX.findIndex(x=>p.x>=x&&p.x<=x+BW):-1;
    const tryPlace=(k,b)=>{
      const t=typeOf(CARDS[k]);sel=null;
      if(KINDS[b]===t){placed[k]=b;sfx.good();render();
        say('yellow',{真分數:`對了！${CARDS[k]} 的分子比分母小，是真分數。`,假分數:`對了！${CARDS[k]} 的分子比分母大或一樣大，是假分數。`,帶分數:`對了！${CARDS[k]} 是整數和真分數合在一起，是帶分數。`}[t]);
        if(nDone()===CARDS.length)api.done('9 張分數卡都放對了！按「下一步」繼續。');}
      else{sfx.bad();render();say('red',t==='帶分數'?'這張卡前面有整數喔！是整數和真分數合在一起的。':'比一比分子和分母：分子比分母小是真分數；分子比分母大或一樣大是假分數。');}
    };
    stage.style.touchAction='none';
    stage.onpointerdown=e=>{
      const p=svgPt(e),c=e.target.closest('[data-c]');
      if(c&&placed[+c.dataset.c]==null){const k=+c.dataset.c;drag={k,sx:p.x,sy:p.y,moved:false,g:c};c.parentNode.appendChild(c);try{stage.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();return;}
      const b=binAt(p);if(b>=0&&sel!=null)tryPlace(sel,b);
    };
    stage.onpointermove=e=>{if(!drag)return;const p=svgPt(e),dx=p.x-drag.sx,dy=p.y-drag.sy;if(Math.hypot(dx,dy)>8)drag.moved=true;drag.g.setAttribute('transform',`translate(${F1(cx(drag.k)+dx)},${F1(cy+dy)})`);};
    stage.onpointerup=stage.onpointercancel=e=>{
      if(!drag)return;const d=drag;drag=null;
      if(!d.moved){sel=sel===d.k?null:d.k;sfx.click();render();if(sel!=null)say('ice',`${CARDS[d.k]} 要放哪裡？點下面的區域。`);return;}
      const b=binAt(svgPt(e));if(b<0){render();return;}tryPlace(d.k,b);
    };
    render();say('ice','把每張分數卡放進「真分數」「假分數」「帶分數」三個區域。');
  };

  /* ---------- 9-1 互動 3：湊成 1 張（p.119～120，蔥油餅塊） ---------- */
  const compose=api=>rounds(api,'湊一湊、切一切蔥油餅',[
    {mode:'make',n:11,q:'點左邊的蔥油餅塊，每 4 塊湊成 1 張！',say:'[11/4] 張蔥油餅是幾張？每 4 個 [1/4] 張可以湊成 1 張，點左邊的蔥油餅塊。',ask:['[11/4] 張用帶分數怎麼表示？',['[2 3/4] 張','[3 2/4] 張','[2 4/3] 張']],hint:'湊好了 2 張，還剩幾個 1/4 張？',res:'11÷4＝2…3，[11/4] 張 ＝ [2 3/4] 張'},
    {mode:'make',n:12,q:'點左邊的蔥油餅塊，每 4 塊湊成 1 張！',say:'[12/4] 張蔥油餅是幾張？點左邊的蔥油餅塊。',ask:['[12/4] 張是幾張？',['3 張','4 張','12 張']],hint:'每 4 塊湊成 1 張，數一數湊成了幾張。',res:'12÷4＝3，[12/4] 張 ＝ 3 張'},
    {mode:'cut',w:2,r:3,q:'點整張的蔥油餅，把它切成 4 塊！',say:'[2 3/4] 張是「四分之幾」張？把整張的蔥油餅切開，數一數有幾個 [1/4] 張。',ask:['[2 3/4] 張是「四分之幾」張？',['[11/4] 張','[9/4] 張','[14/4] 張']],hint:'2 張是 8 個 1/4 張，再加 3 個。',res:'4×2＋3＝11，[2 3/4] 張 ＝ [11/4] 張'}
  ],(r,k,fin)=>{
    const R=52,d=4,PL=[[476,192],[646,192],[476,344],[646,344]];
    let P=[],plates=0,cut=[false,false],locked=false,res='',busy=false;
    const pileAt=i=>({x:72+(i%4)*80,y:178+Math.floor(i/4)*90,rot:-135});
    if(r.mode==='make')P=Array.from({length:r.n},(_,i)=>({...pileAt(i),home:true,ex:0}));
    else{for(let w=0;w<r.w;w++)for(let j=0;j<d;j++)P.push({x:PL[w][0],y:PL[w][1],rot:-90+j*90,ex:0,plate:w});for(let j=0;j<r.r;j++)P.push({x:PL[2][0],y:PL[2][1],rot:-90+j*90,ex:0,plate:2});}
    const piece=(p,i)=>{const b=(p.rot+45)*Math.PI/180;return `<g id="pc${i}" transform="translate(${F1(p.x+p.ex*Math.cos(b))},${F1(p.y+p.ex*Math.sin(b))}) rotate(${F1(p.rot)})"><path d="${wedge(R,0,90)}" fill="#F4C25B" stroke="#B9832B" stroke-width="2.5"/><circle cx="${R*.42}" cy="${R*.25}" r="3" fill="#7CB342"/><circle cx="${R*.25}" cy="${R*.5}" r="3" fill="#7CB342"/></g>`;};
    const status=()=>{
      if(r.mode==='make'){const left=P.filter(p=>p.home).length,full=Math.floor((r.n-left)/d);return !plates?`一共 ${r.n} 塊，每塊是 1/4 張`:left?`湊成了 ${full} 張，左邊還有 ${left} 塊`:`湊成了 ${full} 張${r.n%d?`，還多 ${r.n%d} 塊`:''}`;}
      const n=cut.filter(Boolean).length*d+r.r;return `已經切開的：一共 ${n} 個 1/4 張`;
    };
    const draw=()=>{
      let s=BG['9-1']()+top(r.q);
      if(r.mode==='make')s+=`<rect x="24" y="112" width="330" height="290" rx="22" fill="#FFFFFF" fill-opacity=".7" stroke="#E0C9A6" stroke-width="2.5" stroke-dasharray="8 6"/><rect class="hit" id="pile" x="24" y="112" width="330" height="290" fill="transparent"/>`;
      PL.forEach(([x,y],i)=>{if(r.mode==='make'||i<3)s+=`<circle cx="${x}" cy="${y}" r="${R+12}" fill="#FFFFFF" stroke="#D9C7A8" stroke-width="3"/>`;});
      if(r.mode==='cut')[0,1].forEach(w=>{if(!cut[w])s+=`<g class="hit" data-w="${w}"><circle cx="${PL[w][0]}" cy="${PL[w][1]}" r="${R}" fill="#F4C25B" stroke="#B9832B" stroke-width="2.5"/><circle cx="${PL[w][0]-14}" cy="${PL[w][1]-10}" r="3" fill="#7CB342"/><circle cx="${PL[w][0]+16}" cy="${PL[w][1]+14}" r="3" fill="#7CB342"/><text x="${PL[w][0]}" y="${PL[w][1]+R+40}" text-anchor="middle" class="dq-t" style="font-size:18px;fill:#56627C">點我切開</text></g>`;});
      P.forEach((p,i)=>{if(r.mode==='cut'&&p.plate<2&&!cut[p.plate])return;s+=piece(p,i);});
      if(res)s+=`<rect x="34" y="200" width="310" height="130" rx="18" fill="#FFFFFF" stroke="#2F9E44" stroke-width="3"/>`+RB(res,189,214,290,24).svg;
      s+=`<text x="400" y="438" text-anchor="middle" class="dq-t" style="font-size:22px">${status()}</text>`;
      stage.innerHTML=s+DRILL.bookPill('119～120');
    };
    const finishAsk=()=>{locked=true;askP(r.ask[0],r.ask[1],()=>{res=r.res;draw();say('yellow','答對了！'+r.res+'。');fin();},r.hint);};
    stage.onclick=e=>{
      if(locked||busy)return;
      if(r.mode==='make'){
        const pg=e.target.closest('[id^="pc"]');if(!(e.target.closest('#pile')||(pg&&P[+pg.id.slice(2)].home)))return;
        const home=P.map((p,i)=>p.home?i:-1).filter(i=>i>=0);if(!home.length)return;
        const grp=home.slice(0,d),pl=PL[plates],from=grp.map(i=>({...P[i]}));plates++;busy=true;sfx.pop();
        grp.forEach((i,j)=>{P[i].home=false;});
        MATH.anim(520,t=>{grp.forEach((i,j)=>{const f=from[j],tr=-90+j*90;P[i].x=f.x+(pl[0]-f.x)*t;P[i].y=f.y+(pl[1]-f.y)*t;P[i].rot=f.rot+(tr-f.rot)*t;const g=document.getElementById('pc'+i);if(g)g.setAttribute('transform',`translate(${F1(P[i].x)},${F1(P[i].y)}) rotate(${F1(P[i].rot)})`);});},()=>{
          busy=false;draw();
          const left=P.filter(p=>p.home).length;
          if(grp.length===d)say('yellow',`4 個 [1/4] 張湊成 1 張！${left?'再點左邊的蔥油餅塊。':''}`);
          else say('yellow',`剩下 ${grp.length} 塊，湊不成 1 張了，是 [${grp.length}/4] 張。`);
          if(!left)finishAsk();
        });
      }else{
        const g=e.target.closest('[data-w]');if(!g)return;const w=+g.dataset.w;cut[w]=true;sfx.pop();busy=true;draw();
        const ids=P.map((p,i)=>p.plate===w?i:-1).filter(i=>i>=0);
        MATH.anim(400,t=>{ids.forEach(i=>{P[i].ex=10*t;});draw();},()=>{busy=false;draw();
          say('yellow',`1 張切成 4 個 [1/4] 張。`);
          if(cut.every(Boolean))finishAsk();});
      }
    };
    draw();say('ice',r.say);
  });

  /* ---------- 9-2 互動 1：分數條拼一拼（p.122～123，拖拉） ---------- */
  const addBars=api=>rounds(api,'把分數條拼起來',[
    {a:5,b:6,d:8,la:'[5/8] 個披薩',lb:'[6/8] 個披薩',ask:['合起來是幾個披薩？',['[1 3/8] 個','[11/16] 個','[1 1/8] 個']],hint:'合起來是 11 個 1/8，8 個 1/8 是 1 個。',res:'[5/8]＋[6/8]＝[11/8]＝[1 3/8]'},
    {a:7,b:11,d:6,la:'妹妹吃了 [7/6] 盒',lb:'爸爸比妹妹多 [11/6] 盒',ask:['爸爸吃了幾盒？（[7/6]＋[11/6]）',['3 盒','[18/12] 盒','[2 4/6] 盒']],hint:'合起來是 18 個 1/6，每 6 個是 1 盒。',res:'[7/6]＋[11/6]＝[18/6]＝3'},
    {a:9,b:13,d:5,la:'鮮奶 [1 4/5] 杯',lb:'紅茶 [2 3/5] 杯',ask:['鮮奶茶有幾杯？',['[4 2/5] 杯','[3 2/5] 杯','[3 7/10] 杯']],hint:'1 杯和 2 杯是 3 杯，4/5 杯和 3/5 杯合起來是 7/5 杯，7/5 杯又是 1 杯多。',res:'[1 4/5]＋[2 3/5]＝3＋[7/5]＝[4 2/5]'}
  ],(r,k,fin)=>{
    const units=Math.ceil((r.a+r.b)/r.d),U=Math.min(240,680/units),seg=U/r.d,X0=400-units*U/2,YA=170,H=52,TY=352;
    const tx=X0+r.a*seg;let bx=X0,by=TY,snapped=false,drag=null,res='';
    const bar=(n,c1,c2)=>{let s='';for(let i=0;i<n;i++)s+=`<rect x="${F1(i*seg)}" y="0" width="${F1(seg)}" height="${H}" fill="${Math.floor(i/r.d)%2?c2:c1}" stroke="#1E2A45" stroke-width="1.6"/>`;return s;};
    const draw=()=>{
      let s=BG['9-2']()+top(snapped?'拼好了！數一數有幾個 1 整條。':'把下面的分數條拖到上面那一條的後面！',22);
      for(let i=0;i<units;i++)s+=`<rect x="${F1(X0+i*U)}" y="${YA-6}" width="${F1(U)}" height="${H+12}" rx="6" fill="none" stroke="#9AA6B8" stroke-width="2" stroke-dasharray="7 5"/>`;
      for(let i=0;i<=units;i++)s+=`<path d="M${F1(X0+i*U)},${YA+H+10} v14" stroke="#56627C" stroke-width="2.5"/><text x="${F1(X0+i*U)}" y="${YA+H+46}" text-anchor="middle" class="dq-t" style="font-size:20px">${i}</text>`;
      s+=RB(r.la,X0,100,600,22,'start').svg;
      s+=`<g transform="translate(${F1(X0)},${YA})">${bar(r.a,'#FFC067','#FFD99A')}</g>`;
      if(!snapped){s+=RB(r.lb,X0,288,600,22,'start').svg;if(Math.abs(bx-X0)<1&&Math.abs(by-TY)<1)s+=`<rect x="${F1(tx)}" y="${YA}" width="${F1(r.b*seg)}" height="${H}" fill="#E2F5FD" fill-opacity=".6" stroke="#3F9CC8" stroke-width="2" stroke-dasharray="6 5"/>`;}
      s+=`<g id="barB" class="hit" transform="translate(${F1(bx)},${F1(by)})"><rect x="-10" y="-14" width="${F1(r.b*seg+20)}" height="${H+28}" fill="transparent"/>${bar(r.b,'#8CC8F0','#BFE2F7')}</g>`;
      if(res)s+=RB(res,400,300,740,26).svg;
      stage.innerHTML=s+DRILL.bookPill('122～123');
    };
    const snap=()=>{const fx=bx,fy=by;snapped=true;stage.style.touchAction='';MATH.anim(320,t=>{bx=fx+(tx-fx)*t;by=fy+(YA-fy)*t;const g=document.getElementById('barB');if(g)g.setAttribute('transform',`translate(${F1(bx)},${F1(by)})`);},()=>{
      draw();sfx.good();const tot=r.a+r.b;say('yellow',`拼好了！一共 ${tot} 個 [1/${r.d}]，每 ${r.d} 個是 1 整條。`);
      askP(r.ask[0],r.ask[1],()=>{res=r.res;draw();say('yellow','答對了！'+r.res+'。');fin();},r.hint);});};
    stage.style.touchAction='none';
    stage.onpointerdown=e=>{if(snapped)return;const g=e.target.closest('#barB');if(!g)return;const p=svgPt(e);drag={ox:bx-p.x,oy:by-p.y,sx:p.x,sy:p.y,moved:false};try{stage.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();};
    stage.onpointermove=e=>{if(!drag)return;const p=svgPt(e);if(Math.hypot(p.x-drag.sx,p.y-drag.sy)>8)drag.moved=true;bx=p.x+drag.ox;by=p.y+drag.oy;const g=document.getElementById('barB');if(g)g.setAttribute('transform',`translate(${F1(bx)},${F1(by)})`);};
    stage.onpointerup=stage.onpointercancel=()=>{
      if(!drag)return;const d=drag;drag=null;
      if(!d.moved||(Math.abs(bx-tx)<50&&Math.abs(by-YA)<60)){snap();return;}
      sfx.bad();say('red','要接在上面那一條的「後面」，從它結束的地方開始拼。');
      const fx=bx,fy=by;MATH.anim(300,t=>{bx=fx+(X0-fx)*t;by=fy+(TY-fy)*t;const g=document.getElementById('barB');if(g)g.setAttribute('transform',`translate(${F1(bx)},${F1(by)})`);},draw);
    };
    draw();say('ice',k?'再拼一次：把藍色的分數條拖到橘色那一條的後面。':`每一格是 [1/${r.d}]。把藍色的分數條拖到橘色那一條的後面（點一下也可以）。`);
  });

  /* ---------- 9-2 互動 2：拿走幾份（p.124～125，點格子） ---------- */
  const takeAway=api=>rounds(api,'點格子拿走，看看還剩多少',[
    {w:1,d:12,t:3,q:'一包起司有 12 片，用掉 [3/12] 包。點格子拿走！',ask:['還剩下幾包？（1－[3/12]）',['[9/12] 包','[3/12] 包','[11/12] 包']],hint:'1 包是 12/12 包，拿走 3 片，還剩幾片？',bad:'用掉 3/12 包，就是拿走 3 片。',res:'1－[3/12]＝[12/12]－[3/12]＝[9/12]'},
    {w:3,d:9,t:7,q:'算 3－[7/9]：每條是 1，點格子拿走 [7/9]！',ask:['3－[7/9] 是多少？',['[2 2/9]','[2 7/9]','[1 2/9]']],hint:'把 1 換成 9/9，3 就是 2 9/9，再減 7/9。',bad:'7/9 是 7 個 1/9，要拿走 7 格。',res:'3－[7/9]＝[2 9/9]－[7/9]＝[2 2/9]'},
    {w:4,d:6,t:11,q:'法國號連盒子共 4 公斤，盒子重 [1 5/6] 公斤。點格子拿走盒子的重量！',ask:['法國號重幾公斤？（4－[1 5/6]）',['[2 1/6] 公斤','[3 1/6] 公斤','[2 5/6] 公斤']],hint:'4 可以寫成 3 6/6，再減 1 5/6。',bad:'1 5/6 是 1 整條又 5 格，數一數一共要拿走幾格。',res:'4－[1 5/6]＝[3 6/6]－[1 5/6]＝[2 1/6]'}
  ],(r,k,fin)=>{
    const off=new Set(),W=560,X=140,cw=W/r.d,bh=r.w>2?48:58,gap=14,tot=r.w*bh+(r.w-1)*gap,Y0=128+(240-tot)/2;let locked=false,res='';
    const draw=()=>{
      let s=BG['9-2']()+top(r.q,22);
      for(let b=0;b<r.w;b++){const y=Y0+b*(bh+gap);s+=`<text x="${X-16}" y="${F1(y+bh/2+8)}" text-anchor="end" class="dq-t" style="font-size:22px">1</text>`;
        for(let j=0;j<r.d;j++){const id=`${b}-${j}`,x=X+j*cw,o=off.has(id);s+=`<g class="hit" data-k="${id}"><rect x="${F1(x)}" y="${F1(y)}" width="${F1(cw)}" height="${bh}" fill="${o?'#EEF0F6':'#FFE08A'}" stroke="#B9902B" stroke-width="2"/>${o?`<path d="M${F1(x+cw*.25)},${F1(y+bh*.25)} L${F1(x+cw*.75)},${F1(y+bh*.75)} M${F1(x+cw*.75)},${F1(y+bh*.25)} L${F1(x+cw*.25)},${F1(y+bh*.75)}" stroke="#E2483D" stroke-width="3"/>`:''}</g>`;}
        s+=`<rect x="${X}" y="${F1(y)}" width="${W}" height="${bh}" fill="none" stroke="#7A5A12" stroke-width="3"/>`;}
      s+=res?RB(res,400,384,740,24).svg:`<text x="400" y="430" text-anchor="middle" class="dq-t" style="font-size:24px">拿走了 ${off.size} 格（每格是 1/${r.d}）</text>`;
      stage.innerHTML=s+DRILL.bookPill('124～125');
    };
    stage.onclick=e=>{if(locked)return;const g=e.target.closest('[data-k]');if(!g)return;const id=g.dataset.k;off.has(id)?off.delete(id):off.add(id);sfx.pop();draw();};
    const ok=MATH.btn('拿好了','primary-btn wide',()=>{
      if(locked)return;
      if(off.size!==r.t){sfx.bad();say('red',r.bad);return;}
      locked=true;ok.remove();sfx.good();say('yellow',`拿對了！拿走 ${r.t} 個 [1/${r.d}]。`);
      askP(r.ask[0],r.ask[1],()=>{res=r.res;draw();say('yellow','答對了！'+r.res+'。');fin();},r.hint);
    });
    draw();say('ice',k?'點格子拿走，再點一下可以放回去。拿好按「拿好了」。':'每一條是 1。點格子拿走，再點一下可以放回去；拿好按「拿好了」。');
  });

  /* ---------- 9-2 互動 3：重複的分數條（p.126～128，點一下放 1 份） ---------- */
  const repeat=api=>rounds(api,'點上面的分數條，放好每一份',[
    {n:2,d:10,k:4,lab:'一杯果汁 [2/10] 公升',q:'每人拿 1 杯，第二組有 4 人。點上面的果汁條，放 4 杯！',ask:['4 杯一共幾公升？（[2/10]×4）',['[8/10] 公升','[8/40] 公升','[6/10] 公升']],hint:'2/10 是 2 個 1/10，4 杯是 2×4 個 1/10，分母不變。',res:'[2/10]×4＝[8/10]'},
    {n:7,d:5,k:6,lab:'每組 [7/5] 包紙卡',q:'6 組一共要幾包？點上面的紙卡條，放 6 組！',ask:['[7/5]×6＝[42/5]，換成帶分數是幾包？',['[8 2/5] 包','[7 2/5] 包','[6 2/5] 包']],hint:'每 5 個 1/5 是 1 包，42÷5＝8…2。',res:'[7/5]×6＝[42/5]＝[8 2/5]'},
    {n:6,d:5,k:3,lab:'一桶要 [1 1/5] 杯番茄汁',q:'3 桶要幾杯？點上面的番茄汁條，放 3 桶！',ask:['[1 1/5]×3 是幾杯？',['[3 3/5] 杯','[3 1/5] 杯','[1 3/5] 杯']],hint:'1×3＝3，1/5×3＝3/5，合起來呢？',res:'[1 1/5]×3＝[6/5]×3＝[18/5]＝[3 3/5]'}
  ],(r,kk,fin)=>{
    const units=Math.ceil(r.n*r.k/r.d),U=Math.min(300,(640-(r.k-1)*10)/(r.n*r.k/r.d)),seg=U/r.d,GAP=10,RY=258,H=50;
    const cwid=r.n*seg,tot0=r.k*cwid+(r.k-1)*GAP,X0=400-tot0/2;
    let placed=0,gap=GAP,merged=false,locked=false,busy=false,res='';
    const pos=j=>X0+j*(cwid+gap);
    const bar=(j)=>{let s='';for(let i=0;i<r.n;i++)s+=`<rect x="${F1(i*seg)}" y="0" width="${F1(seg)}" height="${H}" fill="${j%2?'#F7A6A0':'#FFC9A8'}" stroke="#1E2A45" stroke-width="1.5"/>`;return s;};
    const SX=400-cwid/2,SY=150;
    const draw=()=>{
      let s=BG['9-2']()+top(r.q,22);
      s+=`<g class="hit" id="src"><rect x="${F1(Math.min(SX-30,250))}" y="92" width="${F1(Math.max(cwid+60,300))}" height="${H+86}" rx="18" fill="#FFFFFF" stroke="#E6A0A0" stroke-width="3"/>${RB(r.lab,400,98,600,20).svg}<g transform="translate(${F1(SX)},${SY})">${bar(0)}</g></g>`;
      if(merged){for(let i=0;i<units;i++)s+=`<rect x="${F1(X0+i*U)}" y="${RY-6}" width="${F1(U)}" height="${H+12}" rx="6" fill="none" stroke="#3F7FAE" stroke-width="2.5" stroke-dasharray="7 5"/>`;
        for(let i=0;i<=units;i++)s+=`<path d="M${F1(X0+i*U)},${RY+H+8} v12" stroke="#56627C" stroke-width="2.5"/><text x="${F1(X0+i*U)}" y="${RY+H+40}" text-anchor="middle" class="dq-t" style="font-size:${U<60?16:20}px">${i}</text>`;}
      for(let j=0;j<placed;j++)s+=`<g id="cp${j}" transform="translate(${F1(pos(j))},${RY})">${bar(j)}</g>`;
      s+=res?RB(res,400,368,740,24).svg:`<text x="400" y="420" text-anchor="middle" class="dq-t" style="font-size:24px">放了 ${placed} 份${merged?`，一共 ${r.n*r.k} 個 1/${r.d}`:''}</text>`;
      stage.innerHTML=s+DRILL.bookPill('126～128');
    };
    stage.onclick=e=>{
      if(locked||busy||!e.target.closest('#src'))return;
      if(placed>=r.k)return;
      const j=placed++;busy=true;sfx.pop();draw();
      const g=document.getElementById('cp'+j),tx=pos(j);
      MATH.anim(380,t=>{if(g)g.setAttribute('transform',`translate(${F1(SX+(tx-SX)*t)},${F1(SY+(RY-SY)*t)})`);},()=>{
        busy=false;
        if(placed<r.k){draw();return;}
        locked=true;MATH.anim(450,t=>{gap=GAP*(1-t);for(let q=0;q<r.k;q++){const c=document.getElementById('cp'+q);if(c)c.setAttribute('transform',`translate(${F1(pos(q))},${RY})`);}},()=>{
          gap=0;merged=true;draw();sfx.good();say('yellow',`放好 ${r.k} 份了！一共 ${r.n}×${r.k}＝${r.n*r.k} 個 [1/${r.d}]。`);
          askP(r.ask[0],r.ask[1],()=>{res=r.res;draw();say('yellow','答對了！'+r.res+'。');fin();},r.hint);});
      });
    };
    draw();say('ice',kk?'再點上面的分數條，一份一份放下去。':'點上面的分數條，一次放 1 份。放好了，看看一共有幾個 1 整條。');
  });

  /* ================= 兩課的關卡和重點整理 ================= */
  const F=s=>fh(s);
  const LESSONS={
    '9-1':{title:'認識與互換分數',master:'分數',pages:'116～121',who:'yellow',
      hello:'分數也可以比 1 大喔！一起來塗一塗、分一分、湊一湊！',
      levels:[
        {label:'塗一塗',p:'116～117',play:paint},
        {label:'分數卡分類',p:'118',play:sortCards},
        {label:'認識分數練習',g:['A','B'],n:6,p:'116～118',intro:'答錯了就翻課本找一找！'},
        {label:'湊成 1 張',p:'119～120',play:compose},
        {label:'互換練習',g:'C',n:6,p:'119～120',intro:'帶分數換假分數：分母 × 整數 ＋ 分子。'},
        {label:'比大小',g:['D','H'],n:6,p:'121、129',intro:'先換成同一種分數再比！'}
      ],
      notes:[
        ['day','比 1 大的分數',[F('[5/4] 杯和 1 杯又 [1/4] 杯一樣多，都是 5 個 [1/4] 杯。'),F('1 杯又 [1/4] 杯記作 [1 1/4] 杯，讀作「一又四分之一」杯。')]],
        ['ice','三種分數',[F('真分數：分子比分母小，例如 [2/3]、[5/8]。'),F('假分數：分子比分母大，或分子和分母一樣大，例如 [9/2]、[4/4]。'),F('帶分數：用整數和真分數合在一起，例如 [1 2/3]、[3 1/5]。')]],
        ['body','假分數和帶分數互換',[F('帶分數換假分數：分母 × 整數 ＋ 分子，例如 4×2＋3＝11，[2 3/4]＝[11/4]。'),F('假分數換帶分數：分子 ÷ 分母，商是整數部分，餘數是分子，例如 11÷4＝2…3，[11/4]＝[2 3/4]。')]],
        ['night','分數比大小',['分母一樣的分數，分子大的比較大。','帶分數先比整數部分；也可以都換成假分數，或都換成帶分數再比。']]
      ]},
    '9-2':{title:'分數的加減與整數倍',master:'分數計算',pages:'122～128',who:'purple',
      hello:'分數也可以加、減、乘！拿出分數條，一起拼一拼！',
      levels:[
        {label:'分數條拼一拼',p:'122～123',play:addBars},
        {label:'加法練習',g:'E',n:6,p:'122～123',intro:'分母不變，分子相加！'},
        {label:'拿走幾份',p:'124～125',play:takeAway},
        {label:'減法練習',g:'F',n:6,p:'124～125',intro:'分數不夠減，從整數拿 1 來換！'},
        {label:'重複的分數條',p:'126～128',play:repeat},
        {label:'整數倍練習',g:['G','I'],n:8,p:'126～130',intro:'分子 × 整數，分母不變！'},
        {label:'加分：動動腦',g:'Z',n:7,p:'125、128',bonus:true,intro:'加分關卡！岩皮敏敏的挑戰題。'}
      ],
      notes:[
        ['day','同分母分數的加減',['分母不變，分子相加或相減。',F('答案是假分數時，可以換成帶分數或整數，例如 [11/8]＝[1 3/8]。')]],
        ['ice','帶分數的加減',[F('整數和整數、分數和分數分別算：[1 4/5]＋[2 3/5]＝3＋[7/5]＝[4 2/5]。'),F('分數不夠減時，從整數拿 1 換成分數：4＝[3 6/6]，[5 3/16]＝[4 19/16]。'),'也可以都換成假分數再算。']],
        ['body','分數的整數倍',['在做分數 × 整數的計算時，只要將分子 × 整數，分母不變，就可以算出答案。',F('例如 [2/10]×4＝[8/10]，[7/5]×6＝[42/5]。')]],
        ['night','帶分數 × 整數',[F('先換成假分數再乘：[1 1/5]×3＝[6/5]×3＝[18/5]＝[3 3/5]。'),F('也可以分開乘：1×3＋[1/5]×3＝3＋[3/5]＝[3 3/5]。')]]
      ]}
  };

  const review=[
    '分數的答案寫法（帶分數、假分數或整數）：課本「做做看」沒有寫要用哪一種的題目（E3～E5、E9～E11、F4～F6、G11～G13），我照 p.129 第 3 題「答案是假分數時要換成帶分數或整數」出題，題目上有寫；G6 照課本答案用假分數（42/5）。',
    '應用題的答案寫法：E8、G10、G15、I7～I10、Z2、Z5、Z6 課本沒有印答案，我在題目寫「用帶分數表示」。',
    'A3、A7、B7、D2、G9：依課本「想想看」「粉紅色框」改寫的是非題，答案是我判斷的（B7 把「真分數一定比 1 小」「帶分數一定比 1 大」合成一題）。',
    'C9（換成帶分數的步驟排序）、D3（紅繩換成假分數）、E7（3 7/5 要記成 4 2/5）、F3（4 寫成 3 6/6）、F8（5 3/16 寫成 4 19/16）、G7（42/5 換成帶分數）：依課本做法多出的題目。',
    'F9、F10：p.125 第 7 題②（男生採的多還是女生採的多？多幾公斤？），答案女生多 10/16 公斤（課本沒有要求約分，四年級還沒學約分）。',
    'Z1～Z4：p.125 動動腦的分數金字塔，我把空格標成甲、乙、丙、丁；答案甲 5/9、乙 1 3/9、丙 7/8、丁 6/8。',
    'Z5～Z7：p.128 素養吧（7 個小罐 1 9/12 公斤、2 個大罐 2 10/12 公斤，大罐比較多），拆成三題，做成加分題。',
    'p.115 單元開頭的烤吐司（誰的吐司和妙妙的 1 塊一樣大）沒有出題（要看圖形的面積，畫不準容易誤會）。'
  ];

  return MATHUNIT.make({no:'九',name:'分數',pages:'115～130',GROUPS,LESSONS,BG,review});
})();
