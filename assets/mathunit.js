/* 皮皮學習樂園：數學「題庫＋練習頁＋互動課程」單元的共用程式（第六單元起，2026-11-29）。
   載入順序：pikmin.js → core.js → drill.js → math.js → mathunit.js → 單元檔（例如 m6.js）。樣式：core.css + drill.css + math.css。
   規則：練習頁照規範 §11-1（題號固定、全部題目照題號順序、答錯翻課本），題目是固定數字（使用者 2026-11-29 決定）。

   單元檔呼叫 MATHUNIT.make({no, name, pages, GROUPS, LESSONS, BG}) 拿到 lesson('6-1')、practicePage()、items()：
     GROUPS=[{g:'A', name:'認識三角形', pages:'72', items:[題目…], bonus:false}…]   ← 題庫（題號照這個順序）
       習作的組別加 book:'習'，題目頁碼寫 '習70'（答錯說「翻到習作第 70 頁」）；cfg.wbPages:'69～80' 是這個單元的習作頁碼
     LESSONS['6-1']={title, master, pages, who, hello, levels:[…], notes:[[顏色, 標題, [重點…]]…]}
       levels 的兩種寫法：
         題庫關 {label, g:'A' 或 ['A','B'], n:6, p:'72', intro:'一句話'}           ← 從題庫組別抽 n 題
         互動關 {label, p:'72', play:api=>{…}}                                   ← 自己畫舞台、做互動，做完呼叫 api.done('完成的話')
     BG={'6-1':()=>svg…, all:()=>svg…}
   題目格式見 drill.js 開頭（數學多了 num 數字鍵盤題）。 */
const MATHUNIT=(()=>{
  /* 寫題目的小幫手（和自然的一樣，多了 num） */
  const H={
    one:(id,q,o,p,tip,x)=>({id,k:'one',q,o,p,tip,...x}),
    pic:(id,art,q,o,p,tip,x)=>({id,k:'pic',art,q,o,p,tip,...x}),
    fill:(id,q,o,p,tip,x)=>({id,k:'fill',q,o,p,tip,...x}),
    tf:(id,q,a,p,tip,ex)=>({id,k:'tf',q,a,p,tip,ex}),
    multi:(id,q,o,x,p,tip)=>({id,k:'multi',q,o,x,p,tip}),
    order:(id,q,o,p,tip)=>({id,k:'order',q,o,p,tip}),
    sort:(id,q,item,b,bs,p,tip)=>({id,k:'sort',q,item,b,bs,p,tip}),
    match:(id,q,pairs,p,tip)=>({id,k:'match',q,pairs,p,tip}),
    /* num(題號, 題目, 答案格[{l,a,u}] 或 單一答案字串, 頁碼, 提示, {art, pre, w, ex}) */
    num:(id,q,f,p,tip,x)=>({id,k:'num',q,f:typeof f==='string'||typeof f==='number'?[{a:String(f)}]:f,p,tip,...x})
  };

  function make(cfg){
    const {no,name,GROUPS,LESSONS,BG}=cfg;
    const secs=Object.keys(LESSONS);
    const byG={};GROUPS.forEach(G=>{byG[G.g]=G;G.items.forEach(it=>{it.grp=G.g;if(G.bonus)it.bonus=true;});});
    const items=()=>GROUPS.flatMap(G=>G.items);
    /* 題號不能重複 */
    const ids=new Set();items().forEach(it=>{if(ids.has(it.id))console.error('題號重複',it.id);ids.add(it.id);});
    const pool=g=>[].concat(g).flatMap(k=>byG[k]?byG[k].items:[]);
    const notesHTML=L=>L.notes.map(([c,h,li])=>`<section class="note ${c}"><h3><i></i>${h}</h3><ul>${li.map(x=>`<li>${x}</li>`).join('')}</ul></section>`).join('');

    function lesson(sec){
      const L=LESSONS[sec];
      DRILL.setBG(BG[sec]||BG.all);
      QUIZ_TITLE=`小測驗：${L.title}`;MASTER=L.master;
      document.querySelector('#notes h2').textContent=`重點整理：${L.title}`;
      document.querySelector('#notes .notes-grid').innerHTML=notesHTML(L);
      const lastMain=L.levels.map(l=>!l.bonus).lastIndexOf(true);
      let notesShown=false;
      const talk=[{who:L.who||'yellow',t:L.hello},{who:'red',t:'答錯了，我會告訴你翻到課本第幾頁。課本和紙筆放旁邊喔！'}];
      const intro=()=>{
        stage.innerHTML=(BG[sec]||BG.all)()+`<text x="400" y="190" text-anchor="middle" class="ttl">${L.title}</text><text x="400" y="236" text-anchor="middle" class="lbl">數學・第${no}單元 ${sec}</text>`+crewRow(110,690,446,.42)+DRILL.bookPill(L.pages);
        setDialog(L.who||'yellow','按「開始冒險」！先動手玩，再練習題目。');
        introStart(talk,'準備好了！按「下一步」開始。');
      };
      const after=(lv,i)=>{if(i===lastMain&&!notesShown){notesShown=true;setTimeout(()=>{if(SCENES[cur]&&SCENES[cur].label===lv.label)openNotes()},900)}};
      const runLevel=(lv,i)=>{
        const nextName=i+1<L.levels.length?L.levels[i+1].label:'小測驗';
        const doneText=`完成了！按「下一步」去「${nextName}」。`;
        if(lv.play){
          stage.onclick=null;controls.innerHTML='';
          DRILL.setProg(lv.task||'動手玩一玩');
          lv.play({p:lv.p,next:nextName,done:t=>{taskDone(t||doneText);after(lv,i);}});
          return;
        }
        DRILL.level({items:pool(lv.g),n:lv.n||6,p:lv.p,intro:lv.intro,who:pick(['blue','yellow','purple','white','wing','ice','rock']),notes:true,
          task:lv.bonus?'加分關卡：答對每一題':'答對每一題',doneText,onDone:()=>after(lv,i)});
      };
      SCENES=[{label:'開場',build:intro}].concat(L.levels.map((lv,i)=>({label:lv.label,build:()=>runLevel(lv,i)})),[{label:'小測驗',quiz:true}]);
      done=SCENES.map(()=>false);
      /* 小測驗：從這一課的題庫組別抽（數字鍵盤題有 w 才會出，改成單選） */
      const gs=[...new Set(L.levels.filter(l=>!l.bonus).flatMap(l=>l.g?[].concat(l.g):(l.quizG?[].concat(l.quizG):[])))];
      const pools=gs.map(g=>pool(g).filter(it=>!it.bonus));
      makeQuiz=()=>DRILL.quiz(pools,10);   /* math.js 的 buildQuiz 每次開始都會重新呼叫 makeQuiz */
      QUIZ=makeQuiz();
      goTo(0);
    }

    function practicePage(){
      DRILL.setBG(BG.all);
      const main=GROUPS.filter(G=>!G.bonus),bonus=GROUPS.filter(G=>G.bonus);
      /* 習作的組別寫 book:'習'（題目頁碼寫 '習70'），範圍說明會寫「習作 p.」；有習作組時另外多一個「全部習作題」 */
      const bk=G=>G.book==='習'?'習作':'課本';
      const wb=main.filter(G=>G.book==='習');
      const sets=[{name:'全部題目',sub:`整個單元・課本 p.${cfg.pages}${cfg.wbPages?`、習作 p.${cfg.wbPages}`:''}`,items:main.flatMap(G=>G.items)}]
        .concat(wb.length?[{name:'全部習作題',sub:`習作 p.${cfg.wbPages||''}・${wb.reduce((a,G)=>a+G.items.length,0)} 題`,items:wb.flatMap(G=>G.items)}]:[])
        .concat(main.map(G=>({name:`${G.g} ${G.name}`,sub:`${bk(G)} p.${G.pages}・${G.items.length} 題`,items:G.items})))
        .concat(bonus.map(G=>({name:`加分題：${G.name}`,sub:`${bk(G)} p.${G.pages}・${G.items.length} 題`,items:G.items})));
      SCENES=[{label:'練習場',build:()=>DRILL.practice({title:`第${no}單元 練習場`,n:15,sets})}];
      done=[false];
      goTo(0);
    }

    return {cfg,GROUPS,LESSONS,lesson,practicePage,items,pool};
  }
  return {make,...H};
})();
var makeQuiz;
