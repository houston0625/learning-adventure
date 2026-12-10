/* 皮皮學習樂園：練習引擎（題庫隨機出題、11 種題型、答錯就翻課本）。
   載入順序：pikmin.js → core.js → drill.js → 這個單元的題庫（例如 sci2.js）。樣式：core.css + drill.css。
   原則（自然第 2 單元起，使用者 2026-10-18 決定）：說明少、練習多；每次打開題目都隨機；
   答錯不給答案，紅皮敏敏說「翻到課本第 N 頁，＋一句方向」；題目不自動朗讀，按喇叭才念。

   題目格式（一題一個物件）：
     共同：id、k（題型）、q（題目）、p（頁碼，例如 '44' 或 '44～45'；兩本書都用時寫 '課98'、'習70'）、tip（答錯時的方向）、ex（測驗解說，可省略）
     one  單選      o:[正確, 錯, 錯…]
     pic  看圖選    o 同上，art:'圖的名字'（DRILL.ART 裡的函式）
     fill 填空      o 同上，q 裡用（　）表示空格
     odd  找不同    o 同上（o[0] 是不一樣的那一個）
     tf   是非      a:true/false
     multi 複選     o:[正確…]，x:[錯…]
     order 排序     o:[照順序]
     match 配對     pairs:[[左,右]…]
     sort  分類     item:'名稱'，b:'正確的籃子'，bs:[所有籃子]
     tap   點圖     fig:'圖的名字'，part:'部位代號'，name:'部位名稱'
     place 放位置   fig:'圖的名字'，item:'植物代號'，name:'植物名稱'，zone:'區域代號'
     num  數字鍵盤  f:[{l:'標籤',a:'答案',u:'單位'}…]（a 可以是 '2.9'、'11/4'、'2 3/4'；分數會出現分子、分母〔和整數〕格子；
                    小數比數值，0.10 和 0.1 一樣；分數要照答案的寫法〔假分數或帶分數〕）；
                    pre:{q:'選出正確的算式',o:[正確,錯…],tip}（先選算式，再填答案）；art 同看圖選；
                    w:[錯的答案…]（小測驗改成單選題用；沒有 w 的不出在小測驗）
     write 生字手寫 c:'要寫的字'，zy:'注音'，full:'完整句子'（q 是把字換成（注音）的句子）；寫完按「對答案」看課本的字，自己按「寫對了」或「再寫一次」（2026-11-29 使用者決定：不自動判斷筆順）
   分數（數學）：題目、選項裡寫 [3/4]、[2 3/4]，會顯示成上下排的分數（分子在上、分母在下）。
   閱讀題：任何題型加上 read:'文章代號'，題目上方會出現「看文章」按鈕；文章放在 DRILL.READ[代號]={title, parts:[{h:'小標題', p:['段落'…]}]} */

const DRILL=(()=>{
  const KIND={one:'單選',pic:'看圖選',fill:'填空',odd:'找不同',tf:'是非',multi:'複選',order:'排序',match:'配對',sort:'分類',tap:'點圖',place:'放位置',write:'寫國字',num:'填答案'};
  const HOW={one:'選一個答案',pic:'看圖，選一個答案',fill:'選出空格裡的詞',odd:'找出不一樣的那一個',tf:'這句話對不對？',multi:'選出所有對的，再按「好了」',order:'依照順序一個一個點',match:'先點上面的名字，再點下面的說明',sort:'放進正確的籃子（點下面或舞台上的籃子）',tap:'點舞台上的圖',place:'點水池裡的位置',write:'看注音，在格子裡寫出國字',num:'用紙筆算一算，再用數字鍵盤填答案'};
  const ART={},FIG={},READ={};          /* 單元自己的圖：ART 看圖題（約 300×200，中心 0,0）；FIG 點圖、放位置用的整個舞台 */
  let BG=()=>'<rect width="800" height="450" fill="#CBEAFF"/>';
  let onProg=null;              /* 練習場：點右上角題號時打開「選題」 */
  document.addEventListener('click',e=>{if(onProg&&e.target.closest&&e.target.closest('.dq-progpill')){e.stopPropagation();onProg();}},true);
  let BOOK='課本';              /* 答錯時要翻的書：預設「課本」，國語習作練習用 setBook('習作') */

  /* ---------- 小工具 ---------- */
  const ICON_BOOK='<path d="M2 5.5C5 4.2 8 4.4 11 6.4V19C8 17.2 5 17 2 18.2Z" fill="#FFE2B8" stroke="#A35A12" stroke-width="1.8" stroke-linejoin="round"/><path d="M20 5.5C17 4.2 14 4.4 11 6.4V19C14 17.2 17 17 20 18.2Z" fill="#FFF6E6" stroke="#A35A12" stroke-width="1.8" stroke-linejoin="round"/>';
  const tw=(s,px)=>[...String(s)].reduce((w,c)=>w+(c.charCodeAt(0)>255?px:px*.58),0);
  const NOHEAD='，。、？！；：）」』》…';
  /* 依寬度把一句話切成好幾行（標點不放在行首） */
  function wrap(text,maxW,px){
    const out=[];let line='',w=0;
    for(const c of [...String(text)]){
      if(!line&&out.length&&NOHEAD.includes(c)){out[out.length-1]+=c;continue}   /* 連續兩個標點（例如「。」」）時，第二個也黏在上一行 */
      const cw=tw(c,px);
      if(w+cw>maxW&&line){
        if(NOHEAD.includes(c)){line+=c;out.push(line);line='';w=0;continue}
        out.push(line);line='';w=0;
      }
      line+=c;w+=cw;
    }
    if(line)out.push(line);
    return out;
  }
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function textBlock(text,x,y,maxW,px,cls='dq-t',anchor='middle',lh=1.35){
    const L=wrap(text,maxW,px);
    return {h:L.length*px*lh,svg:`<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}" style="font-size:${px}px">${L.map((l,i)=>`<tspan x="${x}" dy="${i?px*lh:px}">${esc(l)}</tspan>`).join('')}</text>`};
  }
  /* ---------- 分數：[3/4]、[2 3/4] 顯示成上下排 ---------- */
  const FR=/\[(?:(\d+) )?(\d+)\/(\d+)\]/g;
  const hasFr=t=>/\[(?:\d+ )?\d+\/\d+\]/.test(String(t));
  /* HTML（按鈕、清單）：先 esc 再換分數 */
  const fh=t=>hasFr(t)?`<span class="frl">${esc(t).replace(FR,(_,w,n,d)=>`<span class="frac">${w?`<b>${w}</b>`:''}<span class="fr"><i>${n}</i><i>${d}</i></span></span>`)}</span>`:esc(t);
  /* 純文字（朗讀、清單裡的簡短顯示）：[2 3/4] → 2又4分之3 */
  const frSay=t=>String(t).replace(FR,(_,w,n,d)=>`${w?w+'又':''}${d}分之${n}`);
  /* SVG：有分數的句子，一個字一個字排，分數佔一格；會自動換行 */
  function richBlock(text,x,y,maxW,px,anchor='middle'){
    const toks=[];let m,last=0,str=String(text);FR.lastIndex=0;
    while((m=FR.exec(str))){[...str.slice(last,m.index)].forEach(c=>toks.push({c,w:tw(c,px)}));
      const fp=px*.82,fw=Math.max(tw(m[2],fp),tw(m[3],fp))+8,ww=m[1]?tw(m[1],px)+2:0;toks.push({f:[m[1],m[2],m[3]],w:ww+fw,ww,fw,fp});last=FR.lastIndex;}
    [...str.slice(last)].forEach(c=>toks.push({c,w:tw(c,px)}));
    const lines=[];let line=[],w=0;
    toks.forEach(t=>{if(t.c==='\n'){lines.push(line);line=[];w=0;return;}
      if(w+t.w>maxW&&line.length){if(t.c&&NOHEAD.includes(t.c)){line.push(t);lines.push(line);line=[];w=0;return;}lines.push(line);line=[];w=0;}
      line.push(t);w+=t.w;});
    if(line.length)lines.push(line);
    let svg='',yy=y;
    lines.forEach(L=>{
      const lw=L.reduce((a,t)=>a+t.w,0),hasF=L.some(t=>t.f),lh=hasF?px*2.25:px*1.35,base=yy+(hasF?px*1.45:px);
      let xx=anchor==='middle'?x-lw/2:x,run='',rx=xx;
      const flush=()=>{if(run)svg+=`<text class="dq-t" x="${rx.toFixed(1)}" y="${base.toFixed(1)}" style="font-size:${px}px">${esc(run)}</text>`;run='';};
      L.forEach(t=>{
        if(t.f){flush();const [wn,n,d]=t.f;
          if(wn)svg+=`<text class="dq-t" x="${xx.toFixed(1)}" y="${base.toFixed(1)}" style="font-size:${px}px">${wn}</text>`;
          const cx=xx+t.ww+t.fw/2;
          svg+=`<text class="dq-t" x="${cx.toFixed(1)}" y="${(base-px*.5).toFixed(1)}" text-anchor="middle" style="font-size:${t.fp}px">${n}</text><path d="M${(cx-t.fw/2+2).toFixed(1)},${(base-px*.32).toFixed(1)} H${(cx+t.fw/2-2).toFixed(1)}" stroke="#1E2A45" stroke-width="${Math.max(2,px/12).toFixed(1)}" stroke-linecap="round"/><text class="dq-t" x="${cx.toFixed(1)}" y="${(base+px*.5).toFixed(1)}" text-anchor="middle" style="font-size:${t.fp}px">${d}</text>`;
          xx+=t.w;rx=xx;}
        else{if(!run)rx=xx;run+=t.c;xx+=t.w;}
      });
      flush();yy+=lh;
    });
    return {h:yy-y,svg};
  }
  const qBlock=(text,x,y,maxW,px,cls,anchor)=>hasFr(text)?richBlock(text,x,y,maxW,px,anchor):textBlock(text,x,y,maxW,px,cls,anchor);
  /* 頁碼可以帶書名：'課98' → 課本、'習70' → 習作（同一個單元兩本書都用時）；沒帶就用 BOOK */
  const whichBook=p=>{const m=String(p).match(/^(課|習)(.+)$/);return m?[m[1]==='課'?'課本':'習作',m[2]]:[BOOK,String(p)];};
  function bookPill(pages,x=12,y=12){
    const [bk,pg]=whichBook(pages),t=`${bk} p.${pg}`,w=Math.round(tw(t,16)+50);
    return `<g transform="translate(${x},${y})"><rect width="${w}" height="38" rx="19" fill="#FFFFFF" fill-opacity=".95" stroke="#E8B77A" stroke-width="2"/><g transform="translate(11,7)">${ICON_BOOK}</g><text x="38" y="25" class="dq-pill">${t}</text></g>`;
  }
  function progPill(t){
    if(!t)return '';
    const w=Math.round(tw(t,18)+30);
    return `<g class="dq-progpill${onProg?' hit':''}" transform="translate(${788-w},12)"><rect width="${w}" height="38" rx="19" fill="#FFFFFF" fill-opacity=".95" stroke="#9FD3EA" stroke-width="2"/><text x="${w/2}" y="26" text-anchor="middle" class="dq-prog">${esc(t)}</text></g>`;
  }
  const bookTip=(p,tip)=>{const [bk,pg]=whichBook(p);return `翻到${bk}第 ${pg} 頁，${tip}。`;};
  const CHEER=['答對了！','好厲害！','沒錯！','答對了，很棒！','完全正確！'];
  const CREWS=['yellow','blue','purple','white','rock','wing','ice'];
  function cheer(ex){const t=pick(CHEER)+(ex?' '+ex:'');const w=pick(CREWS);setDialog(w,t);say(t);}
  function wrongSay(it,extra){const t=(extra?extra+' ':'')+bookTip(it.p,it.tip);const speaker=guide.practiceArt && {name:'欣梅爾',image:guide.practiceArt+'himmel-face.jpg'};setDialog('red',t,false,speaker);say(t);}

  /* ---------- 不重複抽題（同一次打開網頁） ---------- */
  const seen=new Set();
  function draw(pool,n){
    let fresh=pool.filter(q=>!seen.has(q.id));
    if(fresh.length<n){pool.forEach(q=>seen.delete(q.id));fresh=pool.slice();}
    /* 題型輪流抽，同一批題目的題型盡量不一樣 */
    const by={};shuffle(fresh.slice()).forEach(q=>(by[q.k]=by[q.k]||[]).push(q));
    const kinds=shuffle(Object.keys(by)),out=[];
    for(let r=0;out.length<n;r++){const k=kinds[r%kinds.length];if(by[k].length)out.push(by[k].pop());if(!kinds.some(x=>by[x].length))break;}
    out.forEach(q=>seen.add(q.id));
    return shuffle(out);
  }

  /* ---------- 舞台：題目板 ---------- */
  function board(it,{pill,prog,artSvg,body}={}){
    let s=BG()+`<rect x="24" y="60" width="752" height="374" rx="26" class="dq-board"/>`;
    let y=84;
    const big=!artSvg&&!body;
    const tb=qBlock(it.q+(it.k==='multi'?'（複選）':''),400,y,big?640:700,big?36:28);
    if(big){const ty=60+(374-tb.h)/2-10;s+=qBlock(it.q+(it.k==='multi'?'（複選）':''),400,ty,640,36).svg;}
    else s+=tb.svg;
    y+=tb.h+10;
    if(artSvg){
      const bh=420-y,sc=Math.min(bh/210,700/310,1.5);
      s+=`<g transform="translate(400,${(y+bh/2).toFixed(1)}) scale(${sc.toFixed(3)})">${artSvg}</g>`;
    }
    if(body)s+=body(y);
    s+=bookPill(pill||it.p)+progPill(prog);
    return s;
  }
  /* 點圖、放位置：整個舞台是圖，上面一條題目 */
  function banner(text){
    const L=wrap(text,640,24),w=Math.min(720,Math.max(...L.map(l=>tw(l,24)))+48),h=L.length*32+20;
    return `<g transform="translate(${400-w/2},58)"><rect width="${w}" height="${h}" rx="20" fill="#FFFFFF" fill-opacity=".95" stroke="#9FD3EA" stroke-width="3"/>${L.map((l,i)=>`<text x="${w/2}" y="${40+i*32}" text-anchor="middle" class="dq-t" style="font-size:24px">${esc(l)}</text>`).join('')}</g>`;
  }

  /* ---------- 面板 ---------- */
  function panelHead(it){
    return `<div class="dq-head"><span class="dq-kind">${KIND[it.k]}</span><span class="dq-how">${HOW[it.k]}</span>${it.read&&READ[it.read]?`<button class="dq-read" data-read="${it.read}">看文章</button>`:''}<button class="icon-btn dq-say" aria-label="聽題目">${ICON_SPK}</button></div>`;
  }
  function sayText(it,opts){
    if(it.k==='write')return it.full;
    let t=it.q;
    if(it.k==='tf')t+='。對，還是不對？';
    else if(opts&&opts.length)t+='。'+opts.join('，');
    return frSay(t).replace(/（　）/g,'，空格，');
  }

  /* ---------- 看文章：閱讀題的文章，跳出來看，看完關掉繼續作答 ---------- */
  function openRead(key){
    const a=READ[key];if(!a)return;
    let el=document.getElementById('dqReader');
    if(!el){el=document.createElement('div');el.id='dqReader';el.className='dq-reader';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');document.body.appendChild(el);
      el.addEventListener('click',e=>{if(e.target===el||e.target.closest('.dq-rclose')){el.hidden=true;stopSay();}});
      document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!el.hidden){el.hidden=true;stopSay();}});}
    el.innerHTML=`<div class="dq-rcard"><div class="dq-rtop"><h2>${esc(a.title)}</h2><button class="dq-rclose" aria-label="關閉">看完了</button></div><div class="dq-rbody">${a.parts.map(pt=>(pt.h?`<h3>${esc(pt.h)}</h3>`:'')+(pt.p||[]).map(x=>`<p>${esc(x)}</p>`).join('')+(pt.li?`<ol>${pt.li.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:'')).join('')}</div></div>`;
    el.hidden=false;el.querySelector('.dq-rbody').scrollTop=0;el.querySelector('.dq-rclose').focus();
  }
  document.addEventListener('click',e=>{const b=e.target.closest('.dq-read');if(b){unlockAudio();sfx.click&&sfx.click();openRead(b.dataset.read);}});

  /* ---------- 出一題 ----------
     o.onRight(firstTry) 答對後呼叫；o.prog 右上角進度；o.state 同一關共用的狀態（分類的籃子） */
  let current=null;
  function ask(it,o={}){
    current=it;
    let first=true;
    const st=o.state||{};
    controls.innerHTML='';
    const box=document.createElement('div');box.className='controls qbox dq';
    controls.appendChild(box);
    stage.onclick=null;
    const finish=(extra)=>{
      box.querySelectorAll('button:not(.dq-say):not(.dq-read)').forEach(b=>b.disabled=true);
      stage.onclick=null;
      sfx.good();
      cheer(extra||'');
      o.onRight&&o.onRight(first);
    };
    const miss=(btn,extra)=>{first=false;sfx.bad();if(btn){btn.classList.add('wrong');restart(btn,'wrong');}wrongSay(it,extra);};
    let opts=null;
    const bindSay=()=>{box.querySelector('.dq-say').onclick=()=>{unlockAudio();say(sayText(it,opts))}};

    if(['one','pic','fill','odd'].includes(it.k)){
      opts=shuffle(it.o.slice());
      stage.innerHTML=board(it,{prog:o.prog,artSvg:it.art&&ART[it.art]?ART[it.art]():''});
      box.innerHTML=panelHead(it)+`<div class="answers stack${opts.every(t=>String(t).length<=12)?' dq-short':''}">${opts.map(t=>`<button class="ans" data-t="${esc(t)}">${fh(t)}</button>`).join('')}</div>`;
      box.querySelectorAll('.ans').forEach(b=>b.onclick=()=>{
        if(b.dataset.t===it.o[0]){b.classList.add('right');finish();}
        else{b.disabled=true;miss(b);}
      });
    }
    else if(it.k==='tf'){
      stage.innerHTML=board(it,{prog:o.prog});
      box.innerHTML=panelHead(it)+`<div class="answers two dq-tf"><button class="ans" data-v="1"><span class="dq-o">○</span>對</button><button class="ans" data-v="0"><span class="dq-x">✕</span>不對</button></div>`;
      box.querySelectorAll('.ans').forEach(b=>b.onclick=()=>{
        if((b.dataset.v==='1')===it.a){b.classList.add('right');finish(it.ex);}
        else{b.disabled=true;miss(b);}
      });
    }
    else if(it.k==='multi'){
      /* 選項全部是一位數（例如「□ 裡可以填哪些數字」）：照 0～9 排成五欄，比較好找 */
      const digits=it.o.concat(it.x).every(t=>/^\d$/.test(String(t)));
      opts=digits?it.o.concat(it.x).sort((a,b)=>a-b):shuffle(it.o.concat(it.x));
      stage.innerHTML=board(it,{prog:o.prog});
      box.innerHTML=panelHead(it)+`<div class="answers ${digits?'dq-digits':'two'}">${opts.map(t=>`<button class="ans tog" data-t="${esc(t)}"><span class="dq-box"></span>${fh(t)}</button>`).join('')}</div><button class="primary-btn wide dq-ok">好了</button>`;
      box.querySelectorAll('.tog').forEach(b=>b.onclick=()=>{b.classList.toggle('on');sfx.pop();});
      box.querySelector('.dq-ok').onclick=()=>{
        const on=[...box.querySelectorAll('.tog.on')];
        const bad=on.filter(b=>!it.o.includes(b.dataset.t));
        const lack=it.o.length-on.filter(b=>it.o.includes(b.dataset.t)).length;
        if(!bad.length&&!lack){on.forEach(b=>b.classList.add('right'));finish();return;}
        bad.forEach(b=>{b.classList.remove('on');b.classList.add('wrong');restart(b,'wrong');b.disabled=true;});
        miss(null,bad.length?`有 ${bad.length} 個選錯了。`:`還少了 ${lack} 個。`);
      };
    }
    else if(it.k==='order'){
      const got=[];
      const drawO=()=>{stage.innerHTML=board(it,{prog:o.prog,body:y=>{
        let s='',yy=y+4;
        it.o.forEach((t,i)=>{
          const tb=textBlock(got[i]?t:'？',112,yy+4,600,22,'dq-t','start');
          const hh=Math.max(48,tb.h+18);
          s+=`<rect x="56" y="${yy}" width="688" height="${hh}" rx="16" fill="${got[i]?'#DFF3E3':'#F4F7FB'}" stroke="${got[i]?'#2F9E44':'#C9D6E6'}" stroke-width="2" ${got[i]?'':'stroke-dasharray="7 5"'}/><circle cx="84" cy="${yy+hh/2}" r="16" fill="${got[i]?'#2F9E44':'#C9D6E6'}"/><text x="84" y="${yy+hh/2+6}" text-anchor="middle" class="dq-n">${i+1}</text>`;
          s+=textBlock(got[i]?t:'？',112,yy+(hh-tb.h)/2-2,600,22,'dq-t','start').svg;
          yy+=hh+8;
        });
        return s;}});};
      drawO();
      opts=shuffle(it.o.slice());
      box.innerHTML=panelHead(it)+`<div class="answers stack">${opts.map(t=>`<button class="ans dq-left" data-t="${esc(t)}">${fh(t)}</button>`).join('')}</div>`;
      box.querySelectorAll('.ans').forEach(b=>b.onclick=()=>{
        if(b.dataset.t===it.o[got.length]){got.push(b.dataset.t);b.disabled=true;b.classList.add('right');b.insertAdjacentHTML('afterbegin',`<span class="dq-badge">${got.length}</span>`);drawO();
          if(got.length===it.o.length)finish();else sfx.click();}
        else{miss(b,`第 ${got.length+1} 步不是這個。`);}
      });
    }
    else if(it.k==='match'){
      const pairs=it.pairs.slice(0,4),got=[];
      let sel=null;
      const drawM=()=>{stage.innerHTML=board(it,{prog:o.prog,body:y=>{
        let s='',yy=y+2;const hEach=Math.min(78,(420-y)/pairs.length-6);
        pairs.forEach(([l,r])=>{
          const ok=got.includes(l);
          s+=`<rect x="44" y="${yy}" width="190" height="${hEach}" rx="16" fill="${ok?'#DFF3E3':'#FFF3C4'}" stroke="${ok?'#2F9E44':'#E6C55A'}" stroke-width="2"/>`;
          s+=textBlock(l,139,yy+(hEach-wrap(l,170,20).length*27)/2-2,170,20).svg;
          s+=`<path d="M240,${yy+hEach/2} H272" stroke="${ok?'#2F9E44':'#C9D6E6'}" stroke-width="4" stroke-dasharray="${ok?'0':'6 5'}"/>`;
          s+=`<rect x="276" y="${yy}" width="480" height="${hEach}" rx="16" fill="${ok?'#FFFFFF':'#F4F7FB'}" stroke="${ok?'#2F9E44':'#C9D6E6'}" stroke-width="2"/>`;
          if(ok){const L=wrap(r,450,18).slice(0,3);s+=`<text class="dq-t" style="font-size:18px">${L.map((l,i)=>`<tspan x="292" y="${yy+(hEach-L.length*24)/2+18+i*24}">${esc(l)}</tspan>`).join('')}</text>`;}
          else s+=`<text x="516" y="${yy+hEach/2+8}" text-anchor="middle" class="dq-t" style="font-size:22px;fill:#9AA6B8">？</text>`;
          yy+=hEach+6;
        });
        return s;}});};
      drawM();
      const L=shuffle(pairs.map(p=>p[0])),R=shuffle(pairs.map(p=>p[1]));
      box.innerHTML=panelHead(it)+`<div class="dq-chips">${L.map(t=>`<button class="dq-chip" data-l="${esc(t)}">${esc(t)}</button>`).join('')}</div><div class="answers stack">${R.map(t=>`<button class="ans dq-left dq-r" data-r="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
      const chips=[...box.querySelectorAll('.dq-chip')];
      chips.forEach(c=>c.onclick=()=>{sel=c.dataset.l;chips.forEach(x=>x.classList.toggle('on',x===c));sfx.click();});
      box.querySelectorAll('.dq-r').forEach(b=>b.onclick=()=>{
        if(!sel){setDialog('ice','先點上面的名字，再點說明。');say('先點上面的名字，再點說明。');restart(box.querySelector('.dq-chips'),'flash');return;}
        const pr=pairs.find(p=>p[0]===sel);
        if(pr[1]===b.dataset.r){
          got.push(sel);b.classList.add('right');b.disabled=true;
          const c=chips.find(x=>x.dataset.l===sel);c.classList.remove('on');c.classList.add('right');c.disabled=true;sel=null;drawM();
          if(got.length===pairs.length)finish();else{sfx.good();}
        }else miss(b);
      });
    }
    else if(it.k==='sort'){
      st.sorted=st.sorted||[];
      const bs=it.bs,n=bs.length,bw=Math.min(170,(712-(n-1)*14)/n),x0=400-(n*bw+(n-1)*14)/2;
      const drawS=(hi)=>{stage.innerHTML=board(it,{prog:o.prog,body:y=>{
        let s=`<g transform="translate(400,${y+34})"><rect x="${-tw(it.item,30)/2-34}" y="-30" width="${tw(it.item,30)+68}" height="60" rx="30" fill="#FFF3C4" stroke="#E6C55A" stroke-width="3" class="${hi?'':'pop'}"/><text y="11" text-anchor="middle" class="dq-t" style="font-size:30px">${esc(it.item)}</text></g>`;
        const top=y+86;
        bs.forEach((b,i)=>{
          const x=x0+i*(bw+14),items=st.sorted.filter(z=>z.b===b).map(z=>z.item);
          s+=`<g class="hit dq-bin" data-b="${esc(b)}"><path d="M${x},${top+34} L${x+bw},${top+34} L${x+bw-12},420 L${x+12},420Z" fill="${hi===b?'#DFF3E3':'#FFE8C2'}" stroke="#C08A50" stroke-width="3" stroke-linejoin="round"/><rect x="${x-4}" y="${top}" width="${bw+8}" height="38" rx="12" fill="#C08A50"/><text x="${x+bw/2}" y="${top+26}" text-anchor="middle" class="dq-bin-t" style="font-size:${Math.min(20,bw/(b.length+.5))}px">${esc(b)}</text>`;
          items.slice(-4).forEach((t,j)=>{s+=`<text x="${x+bw/2}" y="${top+70+j*28}" text-anchor="middle" class="dq-t" style="font-size:${Math.min(22,(bw-16)/t.length)}px">${esc(t)}</text>`;});
          s+=`</g>`;
        });
        return s;}});};
      drawS();
      opts=bs;
      box.innerHTML=panelHead(it)+`<div class="answers ${n>2?'two':'two'}">${bs.map(b=>`<button class="ans" data-b="${esc(b)}">${esc(b)}</button>`).join('')}</div>`;
      const pickB=(b,btn)=>{
        if(b===it.b){st.sorted.push({item:it.item,b});drawS(b);if(btn)btn.classList.add('right');finish();}
        else{if(btn)btn.disabled=true;miss(btn);}
      };
      box.querySelectorAll('.ans').forEach(btn=>btn.onclick=()=>pickB(btn.dataset.b,btn));
      stage.onclick=e=>{const g=e.target.closest('.dq-bin');if(!g)return;const b=g.dataset.b;pickB(b,box.querySelector(`.ans[data-b="${CSS.escape(b)}"]`));};
    }
    else if(it.k==='write'){
      /* 生字手寫：舞台上是句子和一個田字格（對答案後出現課本的字），面板是寫字板 */
      let shown=false;
      const drawW=()=>{stage.innerHTML=board(it,{prog:o.prog,body:y=>{
        const sz=Math.min(230,420-y-8),x=400-sz/2,yy=y+(420-y-sz)/2;
        let g=`<rect x="${x}" y="${yy}" width="${sz}" height="${sz}" rx="10" fill="#FFFFFF" stroke="#E2A8A0" stroke-width="4"/><path d="M${x+sz/2},${yy} V${yy+sz} M${x},${yy+sz/2} H${x+sz}" stroke="#F0C9C4" stroke-width="2" stroke-dasharray="8 6"/>`;
        g+=shown?`<text x="400" y="${yy+sz*.8}" text-anchor="middle" class="dq-kai" style="font-size:${sz*.82}px">${esc(it.c)}</text><text x="${x+sz+14}" y="${yy+30}" class="dq-t" style="font-size:22px;fill:#C03221">${esc(it.zy)}</text>`
                :`<text x="400" y="${yy+sz/2+24}" text-anchor="middle" class="dq-t" style="font-size:64px;fill:#C9D6E6">？</text>`;
        return g;}});};
      box.innerHTML=panelHead(it)+`<div class="dq-pad"><canvas width="600" height="600" aria-label="寫字格"></canvas></div><div class="dq-wbar"></div>`;
      const cv=box.querySelector('canvas'),g=cv.getContext('2d'),bar=box.querySelector('.dq-wbar');
      const guide=()=>{g.clearRect(0,0,600,600);g.strokeStyle='#f0c4be';g.lineWidth=3;g.setLineDash([14,12]);g.beginPath();g.moveTo(300,0);g.lineTo(300,600);g.moveTo(0,300);g.lineTo(600,300);g.stroke();g.setLineDash([]);};
      let drawing=false,last=null;
      const pt=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*600/r.height];};
      cv.onpointerdown=e=>{if(shown)return;drawing=true;last=pt(e);cv.setPointerCapture(e.pointerId);};
      cv.onpointermove=e=>{if(!drawing)return;const p=pt(e);g.strokeStyle='#1e2a45';g.lineWidth=24;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(...last);g.lineTo(...p);g.stroke();last=p;};
      cv.onpointerup=cv.onpointercancel=()=>{drawing=false;};
      const writing=()=>{
        shown=false;drawW();guide();
        bar.innerHTML=`<button class="ghost-btn dq-clr">擦掉</button><button class="primary-btn dq-chk">對答案</button>`;
        bar.querySelector('.dq-clr').onclick=()=>{sfx.click();guide();};
        bar.querySelector('.dq-chk').onclick=()=>{
          unlockAudio();shown=true;drawW();sfx.pop();
          const t=`和課本的「${it.c}」比一比，筆畫都寫對了嗎？`;setDialog('purple',t);say(t);
          bar.innerHTML=`<button class="ghost-btn dq-again">再寫一次</button><button class="primary-btn dq-right">寫對了</button>`;
          bar.querySelector('.dq-right').onclick=()=>{bar.querySelectorAll('button').forEach(b=>b.disabled=true);finish();};
          bar.querySelector('.dq-again').onclick=()=>{miss(null,'沒關係，看清楚再寫一次！');writing();};
        };
      };
      writing();
    }
    else if(it.k==='num'){
      /* 數字鍵盤：每個答案拆成格子（分數 → 整數、分子、分母），點格子換位置 */
      const slots=[],groups=it.f.map(f=>{
        const a=String(f.a).trim(),m=a.match(/^(?:(\d+)\s+)?(\d+)\/(\d+)$/);
        const g={f,frac:!!m,ids:[]};
        const add=(a2,kind)=>{g.ids.push(slots.length);slots.push({a:a2,kind,v:'',st:''});};
        if(m){if(m[1]!=null)add(m[1],'w');add(m[2],'n');add(m[3],'d');}else add(a,'x');
        return g;});
      let at=0,phase=it.pre?'pre':'num';
      stage.innerHTML=board(it,{prog:o.prog,artSvg:it.art&&ART[it.art]?ART[it.art]():''});
      const same=(v,a)=>{if(v==='')return false;if(/^\d*\.?\d+$/.test(a)&&/^\d*\.?\d+$/.test(v))return Math.abs(parseFloat(v)-parseFloat(a))<1e-9;return v===a;};
      const slotBtn=k=>{const x=slots[k];return `<button class="dq-slot ${x.kind} ${k===at&&phase==='num'?'on':''} ${x.st}" data-s="${k}">${esc(x.v)||'&nbsp;'}</button>`;};
      const drawN=()=>{
        const pre=it.pre?`<p class="picked"><span class="ok-dot"></span>${fh(it.pre.o[0])}</p>`:'';
        box.innerHTML=panelHead(it)+pre+`<div class="dq-flds">${groups.map(g=>`<div class="dq-fld">${g.f.l?`<span class="fl">${esc(g.f.l)}</span>`:''}${g.frac?`${g.ids.length===3?slotBtn(g.ids[0]):''}<span class="dq-frac">${slotBtn(g.ids[g.ids.length-2])}<i></i>${slotBtn(g.ids[g.ids.length-1])}</span>`:slotBtn(g.ids[0])}${g.f.u?`<span class="fu">${esc(g.f.u)}</span>`:''}</div>`).join('')}</div>`
          +(phase==='done'?'':`<div class="pad">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button class="key" data-n="${n}">${n}</button>`).join('')}<button class="key" data-n="." aria-label="小數點">.</button><button class="key del" data-n="del" aria-label="刪除">⌫</button><button class="key go" data-n="go">對答案</button></div>`);
        bindSay();
      };
      const drawPre=()=>{
        opts=shuffle(it.pre.o.slice());
        box.innerHTML=panelHead(it)+`<p class="q-prompt">${esc(it.pre.q||'選出正確的算式')}</p><div class="answers exprs">${opts.map(t=>`<button class="ans" data-t="${esc(t)}">${fh(t)}</button>`).join('')}</div>`;
        bindSay();
        box.querySelectorAll('.ans').forEach(b=>b.onclick=()=>{
          if(b.dataset.t===it.pre.o[0]){b.classList.add('right');sfx.good();phase='num';const t='算式對了！用紙筆算一算，再填答案。';setDialog('yellow',t);say(t);setTimeout(drawN,450);}
          else{b.disabled=true;first=false;sfx.bad();b.classList.add('wrong');restart(b,'wrong');const t=bookTip(it.p,it.pre.tip||it.tip);setDialog('red',t);say(t);}
        });
      };
      box.onclick=e=>{
        if(phase!=='num')return;
        const b=e.target.closest('button');if(!b||b.disabled)return;
        if(b.dataset.s!=null){at=+b.dataset.s;sfx.click();drawN();return;}
        const n=b.dataset.n;if(n==null)return;
        const x=slots[at];
        if(n==='del'){x.v=x.v.slice(0,-1);x.st='';drawN();return;}
        if(n==='go'){
          const empty=slots.findIndex(z=>z.v==='');
          if(empty>=0){at=empty;drawN();const t='還有格子沒有填喔！';setDialog('ice',t);say(t);return;}
          const bad=slots.map(z=>!same(z.v,z.a));
          slots.forEach((z,k)=>z.st=bad[k]?'bad':'good');
          if(!bad.includes(true)){phase='done';drawN();finish(it.ex);return;}
          at=bad.indexOf(true);drawN();miss(null);return;
        }
        if(n==='.'&&(x.kind!=='x'||x.v.includes('.')))return;
        if(x.v.length>=8)return;
        x.v=(x.v==='0'&&n!=='.'?'':x.v)+(n==='.'&&x.v===''?'0':'')+n;x.st='';
        drawN();
      };
      if(phase==='pre')drawPre();else drawN();
    }
    else if(it.k==='tap'){
      const fig=FIG[it.fig];
      stage.innerHTML=BG()+fig.svg()+banner(it.q)+bookPill(it.p)+progPill(o.prog);
      box.innerHTML=panelHead(it)+`<p class="dq-big">${esc(it.q)}</p>`;
      stage.onclick=e=>{
        const g=e.target.closest('.hs');if(!g)return;
        if(g.dataset.part===it.part){g.classList.add('hs-ok');finish();}
        else{g.classList.add('hs-bad');setTimeout(()=>g.classList.remove('hs-bad'),700);miss(null);}
      };
    }
    else if(it.k==='place'){
      const fig=FIG[it.fig];st.placed=st.placed||[];
      const drawP=()=>{stage.innerHTML=BG()+fig.svg(st.placed)+banner(it.q)+bookPill(it.p)+progPill(o.prog);};
      drawP();
      box.innerHTML=panelHead(it)+`<div class="dq-hold"><svg viewBox="-80 -90 160 180" aria-hidden="true">${fig.item(it.item)}</svg><b>${esc(it.name)}</b></div>`;
      stage.onclick=e=>{
        const g=e.target.closest('.zone');if(!g)return;
        if(g.dataset.zone===it.zone){st.placed=st.placed.filter(z=>z.zone!==it.zone);st.placed.push({zone:it.zone,item:it.item});drawP();finish();}
        else{g.classList.add('hs-bad');setTimeout(()=>g.classList.remove('hs-bad'),700);miss(null);}
      };
    }
    bindSay();
  }

  /* ---------- 一關：從題庫抽 n 題，一題一題做 ---------- */
  function setProg(text,p){
    taskEl.className='task'+(done[cur]?' done':'');
    taskEl.innerHTML=`<b>${done[cur]?'完成':'任務'}</b><span>${text}</span>${p?`<em>${p}</em>`:''}`;
  }
  function level(cfg){
    const qs=draw(cfg.items,Math.min(cfg.n||6,cfg.items.length));
    const st={};let i=0,ok=0;
    const task=cfg.task||'答對每一題';
    const step=()=>{
      setProg(task,`${i}/${qs.length}`);
      ask(qs[i],{prog:`${i+1} / ${qs.length}`,state:st,onRight:first=>{
        if(first)ok++;
        i++;
        setProg(task,`${i}/${qs.length}`);
        const last=i>=qs.length;
        const b=document.createElement('button');b.className='more wide dq-next';b.innerHTML=(last?'完成這一關':'下一題')+ICON_NEXT;
        b.onclick=()=>{unlockAudio();if(last)end();else step();};
        controls.appendChild(b);
        b.scrollIntoView({block:'nearest',behavior:'smooth'});
      }});
    };
    const end=()=>{
      stage.innerHTML=BG()+`<rect x="150" y="70" width="500" height="250" rx="30" class="dq-board"/><text x="400" y="150" text-anchor="middle" class="dq-t" style="font-size:32px">這一關完成了！</text><text x="400" y="220" text-anchor="middle" class="dq-big-n">${ok} / ${qs.length}</text><text x="400" y="270" text-anchor="middle" class="dq-t" style="font-size:20px;fill:#56627C">第一次就答對的題數</text>`+crewRow(120,680,446,.4)+bookPill(cfg.p);
      controls.innerHTML='';
      const again=document.createElement('button');again.className='ghost-btn wide';again.innerHTML=ICON_CCW+'換一批題目，再練一次';
      again.onclick=()=>{unlockAudio();goTo(cur);};
      controls.appendChild(again);
      if(cfg.notes){const nb=document.createElement('button');nb.className='ghost-btn wide';nb.innerHTML=ICON_SPK+'打開重點整理';nb.onclick=openNotes;controls.appendChild(nb);}
      taskDone(cfg.doneText||'完成了！按「下一步」繼續。');
      cfg.onDone&&cfg.onDone(ok,qs.length);
    };
    if(cfg.intro){const t=cfg.intro;setDialog(cfg.who||'ice',t);say(t);}
    step();
  }

  /* ---------- 小測驗：把題目換成 core.js 測驗的格式 ---------- */
  function figMini(it){
    const f=FIG[it.fig];
    return f&&f.mini?`<div class="qpic dq-qpic"><svg viewBox="${f.mini.vb}" aria-hidden="true">${f.mini.svg(it.part)}</svg></div>`:'';
  }
  function toQuiz(it){
    const q0=toQuiz0(it);
    if(q0&&hasFr(JSON.stringify([it.q,it.o||'',it.f||'',it.w||'']))){q0.q=fh(q0.q);if(q0.opts)q0.opts=q0.opts.map(fh);}
    return q0;
  }
  function toQuiz0(it){
    const ex=it.ex||`${it.tip}。`,page=it.p;
    const base={ex,page};
    const pic=it.art&&ART[it.art]?`<div class="qpic dq-qpic"><svg viewBox="-160 -105 320 210" aria-hidden="true">${ART[it.art]()}</svg></div>`:'';
    switch(it.k){
      case 'one':case 'pic':case 'fill':case 'odd':return {...base,type:'single',q:it.q,opts:it.o.slice(),a:0,pic};
      case 'tf':return {...base,type:'tf',q:it.q,a:it.a};
      case 'multi':{const opts=it.o.concat(it.x);return {...base,type:'multi',q:it.q,opts,a:it.o.map((_,i)=>i)};}
      case 'order':{const tiles={},right=[];it.o.forEach((t,i)=>{const k='s'+i;tiles[k]={h:esc(t),t};right.push(k)});return {...base,type:'order',q:it.q,text:true,cols:1,tiles,right};}
      case 'match':{const pr=pick(it.pairs),others=shuffle(it.pairs.filter(p=>p!==pr).map(p=>p[1])).slice(0,3);return {...base,type:'single',q:`${it.q}：「${pr[0]}」配哪一個？`,opts:[pr[1],...others],a:0};}
      case 'sort':return {...base,type:'single',q:it.q,opts:[it.b,...it.bs.filter(b=>b!==it.b)],a:0};
      case 'tap':{const f=FIG[it.fig],others=shuffle(f.parts.filter(p=>p.k!==it.part).map(p=>p.n)).slice(0,3);return {...base,type:'single',q:f.quizQ||'圖中圈起來的是哪一個部位？',opts:[it.name,...others],a:0,pic:figMini(it)};}
      case 'num':{if(!it.w)return null;const ans=it.f.map(f=>(f.l?f.l+' ':'')+(/\//.test(f.a)?`[${f.a}]`:f.a)+(f.u?' '+f.u:'')).join('，');return {...base,type:'single',q:it.q,opts:[ans,...it.w],a:0,pic};}
      case 'place':{const f=FIG[it.fig],z=f.zones.find(z=>z.k===it.zone),others=f.zones.filter(x=>x.k!==it.zone).map(x=>x.d);return {...base,type:'single',q:`${it.name}長在水池的哪裡？`,opts:[z.d,...others],a:0};}
    }
  }
  /* 從每一關輪流抽，湊滿 n 題 */
  function quiz(groups,n=10){
    const pools=shuffle(groups.map(g=>shuffle(g.filter(it=>it.k!=='num'||it.w))));
    const out=[];let k=0;
    while(out.length<n&&pools.some(p=>p.length)){const p=pools[k%pools.length];if(p.length)out.push(p.pop());k++;}
    return shuffle(out).map(toQuiz);
  }

  /* ---------- 練習場：選範圍 → 一輪 n 題 → 看成績、錯的再練 ---------- */
  function practice({sets,n=15,title='練習場',bgArt}){
    let range=null,round=[],i=0;
    const crew=()=>crewRow(120,680,446,.42);
    const practiceArt=guide.practiceArt;
    function illustratedPanel(file, heading, detail, scoreLine){
      return `<rect width="800" height="450" fill="#f7f6eb"/>
        <image href="${practiceArt}${file}.jpg" x="462" width="338" height="450"/>
        <g fill="#345442" text-anchor="middle"><text x="230" y="178" font-size="34" font-weight="700">${esc(heading)}</text>
        <text x="230" y="240" font-size="22">${esc(detail)}</text>
        <text x="230" y="307" font-size="28" font-weight="700">${esc(scoreLine || "")}</text></g>`;
    }
    const startScreen=()=>{
      stage.onclick=null;
      stage.innerHTML=practiceArt ? illustratedPanel("departure",title,"選好範圍，就出發吧！") : (bgArt||BG)()+`<rect x="120" y="80" width="560" height="200" rx="30" class="dq-board"/><text x="400" y="160" text-anchor="middle" class="dq-t" style="font-size:40px">${esc(title)}</text><text x="400" y="220" text-anchor="middle" class="dq-t" style="font-size:22px;fill:#56627C">每一輪 ${n} 題，題目每次都不一樣</text>`+crew();
      onProg=null;
      setProg('選一個範圍，按「開始」');
      setDialog('yellow',`選要練習的範圍，按「開始」！答錯了，${practiceArt?'欣梅爾':'紅皮敏敏'}會告訴你翻到${BOOK}第幾頁。`);
      controls.innerHTML=`<div class="controls qbox"><p class="q-prompt">要練習哪裡？</p><div class="answers stack dq-range">${sets.map((s,k)=>`<button class="ans${range===k?' right':''}" data-k="${k}"><b>${esc(s.name)}</b><small>${esc(s.sub||'')}</small></button>`).join('')}</div><button class="primary-btn wide" id="dqStart" ${range==null?'disabled':''}>隨機出題（${n} 題）</button><button class="primary-btn wide" id="dqAll" ${range==null?'disabled':''}>全部題目${range==null?'':`（${sets[range].items.length} 題）`}，照題號順序</button><button class="ghost-btn wide" id="dqList">看題目清單</button></div>`;
      /* 全部題目：照題庫的固定順序（題號 W1、A1…），可以上一題、下一題、點題號跳到任何一題（使用者 2026-11-29 要求） */
      $('#dqAll').onclick=()=>{unlockAudio();begin(sets[range].items.slice(),'all');};
      controls.querySelectorAll('.dq-range .ans').forEach(b=>b.onclick=()=>{range=+b.dataset.k;sfx.click();startScreen();});
      const sb=$('#dqStart');if(sb)sb.onclick=()=>{unlockAudio();begin(draw(sets[range].items,Math.min(n,sets[range].items.length)));};
      $('#dqList').onclick=()=>{unlockAudio();sfx.click();listScreen();};
    };
    /* 看所有題目：照題庫順序列出範圍內的每一題（沒選範圍就列全部），點一題就從那一題開始照順序練；方便回報、找特定題目 */
    const listScreen=()=>{
      const set=sets[range==null?0:range],all=set.items;
      stage.onclick=null;
      stage.innerHTML=(bgArt||BG)()+`<rect x="120" y="80" width="560" height="200" rx="30" class="dq-board"/><text x="400" y="160" text-anchor="middle" class="dq-t" style="font-size:34px">所有題目</text><text x="400" y="215" text-anchor="middle" class="dq-t" style="font-size:22px;fill:#56627C">${esc(set.name)}・共 ${all.length} 題，照順序</text>`+crew();
      onProg=null;
      setProg('點一題，從那一題開始');
      setDialog('blue','這裡照順序列出每一題。點一題，就從那一題開始照順序練；題號（例如 A3）可以用來回報問題。');
      controls.innerHTML=`<div class="controls qbox"><p class="q-prompt">${esc(set.name)}（${all.length} 題）</p><ol class="dq-all">${all.map((it,k)=>`<li><button class="dq-pick" data-k="${k}"><b>${esc(it.id)}</b><span class="t">${fh(it.q)}</span><small>${esc(KIND[it.k])}・${esc(whichBook(it.p).join(' p.'))}</small></button></li>`).join('')}</ol></div><div class="dq-actions"><button class="ghost-btn wide" id="dqBack">回到選範圍</button></div>`;
      controls.querySelectorAll('.dq-pick').forEach(b=>b.onclick=()=>{unlockAudio();begin(all.slice(),true,+b.dataset.k);});
      $('#dqBack').onclick=()=>{unlockAudio();startScreen();};
    };
    let inOrder=false,stat=[];
    /* stat[i]：'ok' 答對（最後一次作答第一次就對）、'bad' 有答錯過、undefined 還沒做 */
    const begin=(list,ord=false,at=0)=>{inOrder=ord;round=list;i=at;stat=[];const t=pick([`開始囉！${BOOK}放在旁邊。`,`加油！答錯了就翻${BOOK}找一找。`]);setDialog(pick(['yellow','blue','ice']),t);say(t);step();};
    const okN=()=>stat.filter(x=>x==='ok').length;
    const prog=()=>setProg(`第 ${i+1} 題，共 ${round.length} 題`,`答對 ${okN()}`);
    const go=k=>{unlockAudio();sfx.click&&sfx.click();i=k;step();};
    /* 題目下面的導覽列：上一題、選題、下一題（答完才是綠色的「下一題」，沒答也可以先跳過） */
    const nav=answered=>{
      controls.querySelector('.dq-nav')?.remove();
      const last=i>=round.length-1;
      const row=document.createElement('div');row.className='dq-nav';
      row.innerHTML=`<button class="ghost-btn dq-prev" ${i?'':'disabled'}>上一題</button><button class="ghost-btn dq-jumpbtn">選題 ${i+1}/${round.length}</button>`
        +(answered?`<button class="more dq-next">${last?'看成績':'下一題'}${ICON_NEXT}</button>`:`<button class="ghost-btn dq-skip">${last?'看成績':'跳過'}</button>`);
      controls.appendChild(row);
      row.querySelector('.dq-prev').onclick=()=>go(i-1);
      row.querySelector('.dq-jumpbtn').onclick=()=>{unlockAudio();jump();};
      const nx=row.querySelector('.dq-next,.dq-skip');nx.onclick=()=>{unlockAudio();last?result():go(i+1);};
      if(answered)nx.scrollIntoView({block:'nearest',behavior:'smooth'});
    };
    /* 選題：所有題號排成格子，綠＝答對、紅＝答錯過、白＝還沒做；點一下就跳到那一題 */
    const jump=()=>{
      const old=controls.querySelector('.dq-jump');if(old){old.remove();return;}
      const box=document.createElement('div');box.className='controls qbox dq-jump';
      box.innerHTML=`<p class="q-prompt">點題號，直接到那一題（綠：答對、紅：答錯過）</p><div class="dq-jgrid">${round.map((it,k)=>`<button class="dq-j ${stat[k]||''}${k===i?' on':''}" data-k="${k}">${esc(it.id)}</button>`).join('')}</div><button class="ghost-btn wide dq-jres">先練到這裡，看成績（做了 ${stat.filter(Boolean).length} 題）</button>`;
      controls.prepend(box);
      box.querySelectorAll('.dq-j').forEach(b=>b.onclick=()=>go(+b.dataset.k));
      box.querySelector('.dq-jres').onclick=()=>{unlockAudio();result();};
      box.scrollIntoView({block:'nearest',behavior:'smooth'});
    };
    const step=()=>{
      prog();onProg=jump;
      ask(round[i],{prog:`${round[i].id}・${i+1} / ${round.length}`,state:{},onRight:f=>{
        stat[i]=f?'ok':'bad';
        if(practiceArt && f && i>0 && stat[i-1]==='ok'){
          setDialog('yellow',$('#line').dataset.say,false,{name:'芙麗蓮',image:practiceArt+'frieren-magic.jpg'});
        }
        prog();nav(true);
      }});
      nav(false);
    };
    const result=()=>{
      onProg=null;
      const ok=okN(),tot=Math.max(1,stat.filter(Boolean).length),s=Math.round(ok*100/tot);
      const wrongs=round.filter((_,k)=>stat[k]==='bad');
      const msg=s===100?'全部第一次就答對！太厲害了！':s>=80?'好厲害！把錯的再練一次就全對了！':s>=60?`不錯喔！翻翻${BOOK}，再練一次！`:`沒關係！翻${BOOK}看一看，再練一次！`;
      stage.onclick=null;
      stage.innerHTML=practiceArt ? illustratedPanel("flower-crown","練習完成","第一次就答對的題數",ok+" / "+tot) : (bgArt||BG)()+`<rect x="120" y="54" width="560" height="250" rx="30" class="dq-board"/><text x="400" y="118" text-anchor="middle" class="dq-t" style="font-size:28px">第一次就答對（做了 ${stat.filter(Boolean).length} 題）</text><text x="400" y="200" text-anchor="middle" class="dq-big-n">${ok} / ${tot}</text><text x="400" y="260" text-anchor="middle" class="dq-t" style="font-size:22px;fill:#56627C">${esc(msg)}</text>`+crewRow(120,680,446,.42,CREW).replace(/class="pik /g,'class="pik talking ');
      setDialog('yellow',msg);say(`第一次就答對 ${ok} 題。${msg}`);sfx.win();
      setProg(`練完一輪了！`,`${ok}/${tot}`);
      const W=[...new Map(wrongs.map(w=>[w.id,w])).values()];
      controls.innerHTML=`${W.length?`<div class="controls qbox"><p class="q-prompt">要再看一次的題目</p><ul class="dq-wlist">${W.map(w=>`<li><span class="book-pg">${esc(w.id)}・${esc(whichBook(w.p).join(' p.'))}</span>${fh(w.q)}</li>`).join('')}</ul></div>`:''}
        <div class="dq-actions">${W.length?`<button class="primary-btn wide" id="dqRedo">錯的再練一次（${W.length} 題）</button>`:''}<button class="${W.length?'ghost-btn':'primary-btn'} wide" id="dqAgain">${inOrder==='all'?'回到選範圍':inOrder?'回到題目清單':'再玩一輪'}</button><button class="ghost-btn wide" id="dqRange">換範圍</button></div>`;
      const rd=$('#dqRedo');if(rd)rd.onclick=()=>{unlockAudio();begin(shuffle(W.slice()));};
      $('#dqAgain').onclick=()=>{unlockAudio();inOrder==='all'?startScreen():inOrder?listScreen():begin(draw(sets[range].items,Math.min(n,sets[range].items.length)));};
      $('#dqRange').onclick=()=>{unlockAudio();startScreen();};
    };
    startScreen();
  }

  return {get current(){return current},ART,FIG,READ,openRead,KIND,setBG:f=>{BG=f},setBook:b=>{BOOK=b},bg:()=>BG(),wrap,tw,esc,textBlock,richBlock,qBlock,fh,frSay,hasFr,bookPill,bookTip,draw,ask,level,toQuiz,quiz,practice,setProg};
})();
