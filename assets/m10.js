/* 皮皮學習樂園：數學第十單元「統計圖」的題庫、統計圖、互動關和重點整理（課本 p.131～145）。
   題目和 數學\數學四上-第十單元-題庫.md 一致（那個檔用 node design/tools/math-bank-md.js 10 從這裡產生）。
   統計圖全部用 SVG 畫（chart()），資料照課本印的數字；課本沒印數字、只能估讀的圖，題目只問看得出來的，並列在 review。
   載入順序：pikmin.js → core.js → drill.js → math.js → mathunit.js → m10.js，然後在頁面呼叫 M10.lesson('10-1') 或 M10.practicePage()。 */
const M10=(()=>{
  const {one,pic,fill,tf,order,num}=MATHUNIT;
  const ART=DRILL.ART;

  /* ================= 小工具：文字、波浪（≈）、統計圖 ================= */
  const INK='#1E2A45',GRID='#E3E9F1',GRID2='#AEBCCD';
  const FONT='font-family:var(--f-body,sans-serif);font-weight:700';
  const r1=v=>Math.round(v*10)/10;
  const escT=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const T=(x,y,s,fs=12,a='middle',c=INK,ex='')=>`<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}" style="${FONT};font-size:${fs}px" fill="${c}"${ex}>${escT(s)}</text>`;
  const TL=(x,y,s,fs=12,a='middle',c=INK)=>String(s).split('\n').map((l,i)=>T(x,y+i*fs*1.15,l,fs,a,c)).join('');
  const nf=v=>String(+(+v).toFixed(2));
  const waveH=(x0,x1,y,a=3)=>{let d=`M${r1(x0)},${r1(y)}`;for(let x=x0;x<x1-1;x+=8)d+=` q2,${-a} 4,0 q2,${a} 4,0`;return d;};
  const waveV=(y0,y1,x,a=3)=>{let d=`M${r1(x)},${r1(y0)}`;for(let y=y0;y<y1-1;y+=8)d+=` q${-a},2 0,4 q${a},2 0,4`;return d;};

  /* chart(o,B)：o={type:'bar'|'hbar'|'line', cats, series:[{name,v,c(顏色或每類顏色),mk:'tri'}], lo, hi, major, minor, brk(≈省略), stack,
                  yl(直的軸名), xl(橫的軸名), nums(true 或 [[j,i,dx,dy]…]), legend, hide:[第幾組不畫]}
     B={x0,y0,x1,y1 畫圖區, fs 刻度字, cfs 類別字, nfs 數字字, lw 線寬, mr 點半徑}；回傳 {svg, V(值→位置), C(第幾類→位置), slot} */
  function chart(o,B){
    const {x0,y0,x1,y1}=B,fs=B.fs||12,cfs=B.cfs||fs,nfs=B.nfs||fs-1,hz=o.type==='hbar',isLine=o.type==='line';
    const lo=o.lo||0,hi=o.hi,cats=o.cats,n=cats.length,S=o.series,hide=o.hide||[];
    const gap=o.brk?(B.gap||fs*1.8):0;
    const vb=hz?x0+gap:y1-gap,ve=hz?x1:y0;
    const V=v=>vb+(v-lo)/(hi-lo)*(ve-vb);
    const slot=(hz?(y1-y0):(x1-x0))/n;
    const C=i=>(hz?y0:x0)+slot*(i+.5);
    let s=`<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" fill="#FFFFFF"/>`;
    const minor=o.minor||o.major,steps=Math.round((hi-lo)/minor);
    for(let k=0;k<=steps;k++){
      const v=lo+k*minor,p=r1(V(v)),maj=Math.abs(v/o.major-Math.round(v/o.major))<1e-6;
      s+=hz?`<path d="M${p},${y0}V${y1}" stroke="${maj?GRID2:GRID}" stroke-width="${maj?1.2:.8}"/>`
           :`<path d="M${x0},${p}H${x1}" stroke="${maj?GRID2:GRID}" stroke-width="${maj?1.2:.8}"/>`;
      if(maj)s+=hz?T(p,y1+fs+3,nf(v),fs):T(x0-5,p+fs*.36,nf(v),fs,'end');
    }
    if(o.brk)s+=hz?T(x0,y1+fs+3,'0',fs):T(x0-5,y1+fs*.36,'0',fs,'end');
    if(isLine)cats.forEach((_,i)=>{s+=`<path d="M${r1(C(i))},${y0}V${y1}" stroke="${GRID}" stroke-width="1"/>`;});
    /* ≈ 省略 */
    let brkSvg='';
    if(o.brk){
      if(hz){const a=x0+gap*.3,b=x0+gap*.7;brkSvg=`<rect x="${r1(a)}" y="${y0-2}" width="${r1(b-a)}" height="${y1-y0+4}" fill="#FFFFFF"/><path d="${waveV(y0-2,y1+2,a)}" stroke="${INK}" stroke-width="1.4" fill="none"/><path d="${waveV(y0-2,y1+2,b)}" stroke="${INK}" stroke-width="1.4" fill="none"/>`;}
      else{const a=y1-gap*.7,b=y1-gap*.3;brkSvg=`<rect x="${x0-2}" y="${r1(a)}" width="${x1-x0+4}" height="${r1(b-a)}" fill="#FFFFFF"/><path d="${waveH(x0-2,x1+2,a)}" stroke="${INK}" stroke-width="1.4" fill="none"/><path d="${waveH(x0-2,x1+2,b)}" stroke="${INK}" stroke-width="1.4" fill="none"/>`;}
    }
    s+=`<path d="M${x0},${y0}V${y1}H${x1}" stroke="${INK}" stroke-width="1.8" fill="none"/>`;
    /* 類別名稱 */
    cats.forEach((c,i)=>{
      const L=String(c).split('\n').length;
      s+=hz?TL(x0-6,C(i)-(L-1)*cfs*1.15/2+cfs*.36,c,cfs,'end'):TL(C(i),y1+cfs+(B.cdy||4),c,cfs);
    });
    const numOn=(j,i)=>o.nums===true?[0,0]:Array.isArray(o.nums)?(o.nums.find(a=>a[0]===j&&a[1]===i)||[]).slice(2):null;
    const want=(j,i)=>{const z=numOn(j,i);return z&&z.length?z:(o.nums===true?[0,0]:null);};
    /* 長條 */
    if(!isLine){
      const m=S.length,grouped=m>1&&!o.stack,bw=grouped?slot*.76/m:slot*(o.bw||.52);
      cats.forEach((_,i)=>{
        let base=lo;
        S.forEach((se,j)=>{
          const v=se.v[i];if(v==null)return;
          const a=o.stack?base:lo,b=o.stack?base+v:v;base=b;
          if(hide.includes(j))return;
          const col=Array.isArray(se.c)?se.c[i]:se.c,off=grouped?-slot*.38+j*bw:-bw/2;
          const start=a===lo?(hz?x0:y1):V(a),end=V(b);
          if(hz)s+=`<rect class="bar" data-i="${i}" data-j="${j}" x="${r1(start)}" y="${r1(C(i)+off)}" width="${r1(Math.max(0,end-start))}" height="${r1(bw)}" fill="${col}" stroke="rgba(30,42,69,.35)" stroke-width=".8"/>`;
          else s+=`<rect class="bar" data-i="${i}" data-j="${j}" x="${r1(C(i)+off)}" y="${r1(end)}" width="${r1(bw)}" height="${r1(Math.max(0,start-end))}" fill="${col}" stroke="rgba(30,42,69,.35)" stroke-width=".8"/>`;
          const w=want(j,i);
          if(w){
            if(o.stack)s+=T(C(i)+off+bw/2,(start+end)/2+nfs*.36,nf(v),nfs);
            else if(hz)s+=T(end+4+w[0],C(i)+off+bw/2+nfs*.36+w[1],nf(v),nfs,'start');
            else s+=T(C(i)+off+bw/2+w[0],end-4+w[1],nf(v),nfs);
          }
        });
      });
    }else{
      /* 折線 */
      S.forEach((se,j)=>{
        if(hide.includes(j))return;
        const P=se.v.map((v,i)=>[r1(C(i)),r1(V(v))]);
        s+=`<polyline points="${P.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${se.c}" stroke-width="${B.lw||2.2}" stroke-linejoin="round"/>`;
        const mr=B.mr||3;
        P.forEach(([x,y],i)=>{
          s+=se.mk==='tri'?`<path class="pt" data-i="${i}" data-j="${j}" d="M${x},${r1(y-mr*1.4)} L${r1(x+mr*1.3)},${r1(y+mr)} L${r1(x-mr*1.3)},${r1(y+mr)}Z" fill="${se.c}" stroke="${INK}" stroke-width=".6"/>`
                         :`<circle class="pt" data-i="${i}" data-j="${j}" cx="${x}" cy="${y}" r="${mr}" fill="${se.mc||se.c}" stroke="${INK}" stroke-width=".6"/>`;
          const w=want(j,i);if(w)s+=T(x+w[0],y-6+w[1],nf(se.v[i]),nfs);
        });
      });
    }
    if(brkSvg)s+=brkSvg+`<path d="M${x0},${y0}V${y1}H${x1}" stroke="${INK}" stroke-width="1.8" fill="none"/>`;
    /* 軸名、圖例 */
    if(o.yl)s+=T(B.ylx!=null?B.ylx:x0-(B.ylo||28),y0-(B.yly||8),o.yl,fs,'start');
    if(o.xl){const L=hz?1:Math.max(...cats.map(c=>String(c).split('\n').length));
      s+=hz?T(x1,y1+fs*2.5+4,o.xl,fs,'end'):T(x1+5,y1+cfs+(B.cdy||4),o.xl,B.xfs||fs-1,'start');}
    if(o.legend){
      let lx=B.lx!=null?B.lx:x1;const ly=B.ly!=null?B.ly:y0-8,lfs=B.lfs||fs;
      for(let j=S.length-1;j>=0;j--){
        const se=S[j],w=lfs*String(se.name).length+lfs*1.6;lx-=w;
        const sw=isLine?`<path d="M${r1(lx)},${r1(ly-lfs*.35)}h${r1(lfs*1.2)}" stroke="${se.c}" stroke-width="2.4"/>`+(se.mk==='tri'?`<path d="M${r1(lx+lfs*.6)},${r1(ly-lfs*.75)} l${r1(lfs*.35)},${r1(lfs*.6)} h${r1(-lfs*.7)}Z" fill="${se.c}"/>`:`<circle cx="${r1(lx+lfs*.6)}" cy="${r1(ly-lfs*.35)}" r="${r1(lfs*.22)}" fill="${se.mc||se.c}"/>`)
                       :`<rect x="${r1(lx)}" y="${r1(ly-lfs*.8)}" width="${r1(lfs*.9)}" height="${r1(lfs*.9)}" fill="${se.c}" stroke="rgba(30,42,69,.35)"/>`;
        s+=`<g class="lg" data-j="${j}" opacity="${hide.includes(j)?.35:1}">${sw}${T(lx+lfs*1.35,ly,se.name,lfs,'start')}</g>`;
        lx-=lfs*.6;
      }
    }
    return {svg:s,V,C,slot};
  }

  /* 表格：rows=[[…],[…]]，第一欄、第一列是標題 */
  function table(rows,{x,y,w0,cw,rh,fs=12,title}){
    let s='',yy=y;
    const W=w0+cw*(rows[0].length-1);
    if(title){s+=T(x+W/2,yy+fs,title,fs);yy+=fs+8;}
    rows.forEach((row,ri)=>{
      row.forEach((c,ci)=>{
        const cx=ci?x+w0+cw*(ci-1):x,cwid=ci?cw:w0;
        s+=`<rect x="${r1(cx)}" y="${r1(yy)}" width="${cwid}" height="${rh}" fill="${ci===0||ri===0?'#FFF3C4':'#FFFFFF'}" stroke="#C9A64A" stroke-width="1.2"/>`;
        s+=TL(cx+cwid/2,yy+rh/2+fs*.36-(String(c).split('\n').length-1)*fs*.58,c,fs);
      });
      yy+=rh;
    });
    return s;
  }

  /* 畫記「正」：n 票，每 5 票一個字，往下排 */
  function tally(n,cx,top,sz,col=INK){
    let s='';
    for(let g=0;g*5<n;g++){
      const k=Math.min(5,n-g*5),cy=top+sz/2+g*sz*1.2,h=sz/2;
      const st=[`M${cx-h*.8},${cy-h*.9}H${cx+h*.8}`,`M${cx},${cy-h*.9}V${cy+h*.9}`,`M${cx},${cy}H${cx+h*.6}`,`M${cx-h*.5},${cy-h*.05}V${cy+h*.9}`,`M${cx-h*.9},${cy+h*.9}H${cx+h*.9}`];
      s+=st.slice(0,k).map(d=>`<path d="${d}" stroke="${col}" stroke-width="${r1(sz*.11)}" stroke-linecap="round" fill="none"/>`).join('');
    }
    return s;
  }

  /* ================= 看圖題的圖（約 300×200，中心 0,0） ================= */
  const AB={x0:-110,y0:-66,x1:112,y1:56,fs:12};
  const box=(o,b)=>chart(o,Object.assign({},AB,b||{})).svg;
  const car=(x,y,s,c)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-17,5 v-6 q0,-4 4,-5 l5,-7 q2,-2 5,-2 h7 q3,0 5,2 l5,7 q4,1 4,5 v6z" fill="${c}" stroke="#56627C" stroke-width="1.3"/><path d="M-8,-6 l4,-5 h4 v5z M2,-6 v-5 h3 l4,5z" fill="#DCEBFA" stroke="#56627C" stroke-width=".8"/><circle cx="-9" cy="5" r="3.6" fill="#3B4050"/><circle cx="9" cy="5" r="3.6" fill="#3B4050"/></g>`;
  const milk=(x,y,s,c)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-7,-7 L0,-13 L7,-7 V12 H-7Z" fill="#FFFFFF" stroke="#8A94A6" stroke-width="1.2"/><rect x="-5" y="0" width="10" height="6" rx="2" fill="${c}"/></g>`;
  const cup=(x,y,big)=>big?`<g transform="translate(${x},${y})"><path d="M2,-18 L7,-26" stroke="#8A94A6" stroke-width="2"/><path d="M-10,-15 H10 L8,14 H-8Z" fill="#E8A867" stroke="#A86B2D" stroke-width="1.2"/><path d="M-10,-15 H10 L9.5,-9 H-9.5Z" fill="#FFF3DE"/></g>`
                          :`<g transform="translate(${x},${y+5})"><path d="M1,-10 L4,-15" stroke="#8A94A6" stroke-width="1.6"/><path d="M-6,-8 H6 L5,8 H-5Z" fill="#4FA3A5" stroke="#2E6E70" stroke-width="1"/></g>`;

  const VOTE=[4,7,5,8],VOTER=['奇奇','妙妙','妮妮','豆豆'];
  ART['m10-vote']=()=>{
    let s=T(0,-84,'最佳「一日店長」票選',14);
    const x=-140,w0=44,cw=59,y=-74;
    s+=`<rect x="${x}" y="${y}" width="${w0+cw*4}" height="150" fill="#FFFFFF" stroke="#8FB3D9" stroke-width="1.4"/>`;
    s+=`<path d="M${x},${y+28}H${x+w0+cw*4} M${x+w0},${y}V${y+150}" stroke="#8FB3D9" stroke-width="1.2"/>`;
    s+=T(x+w0/2,y+19,'候選人',11)+T(x+w0/2,y+95,'畫記',12);
    VOTER.forEach((nm,i)=>{const cx=x+w0+cw*(i+.5);
      if(i)s+=`<path d="M${x+w0+cw*i},${y}V${y+150}" stroke="#8FB3D9" stroke-width="1"/>`;
      s+=T(cx,y+19,nm,13)+tally(VOTE[i],cx,y+40,46);});
    return s;
  };
  const CARS=[['白色',5,0,'#FFFFFF'],['黑色',4,1,'#3B3F48'],['黃色',2,1,'#F2C230'],['藍色',2,0,'#3F86E6'],['紅色',2,0,'#E2483D']];
  ART['m10-car']=()=>{
    let s=`<rect x="-148" y="-96" width="296" height="168" rx="10" fill="#F3FAEA" stroke="#9CCB6B" stroke-width="1.4"/>`;
    CARS.forEach(([nm,b,sm,c],i)=>{const cx=-118+i*52;let y=58;
      for(let k=0;k<b;k++){s+=car(cx,y,1.15,c);y-=27;}
      for(let k=0;k<sm;k++){s+=car(cx,y+5,.72,c);y-=20;}
      s+=T(cx,90,nm,13);});
    s+=`<rect x="32" y="-90" width="110" height="58" rx="8" fill="#DCEBFA"/>`+car(52,-72,1.15,'#FFFFFF')+T(78,-68,'表示 1000 輛',11,'start')+car(52,-44,.72,'#FFFFFF')+T(78,-41,'表示 500 輛',11,'start');
    return s;
  };
  const MILKS=[['原味',2,1,'#C9B48E'],['草莓',1,5,'#F28AA0'],['麥芽',1,2,'#B7863F']];
  ART['m10-milk']=()=>{
    let s=`<rect x="-102" y="-92" width="250" height="170" rx="10" fill="#EEF2F7" stroke="#B5C1D1" stroke-width="1.4"/>`+T(-148,-80,'口味',12,'start');
    MILKS.forEach(([nm,b,sm,c],i)=>{const y=-50+i*50;let x=-84;
      s+=T(-110,y+5,nm,14,'end');
      for(let k=0;k<b;k++){s+=milk(x,y,1.6,c);x+=27;}
      for(let k=0;k<sm;k++){s+=milk(x,y+6,.95,c);x+=18;}});
    s+=`<rect x="58" y="-84" width="84" height="80" rx="8" fill="#FFFFFF" stroke="#B5C1D1"/>`+milk(74,-62,1.6,'#DDE3EA')+T(90,-57,'表示 100 瓶',10,'start')+milk(74,-24,.95,'#DDE3EA')+T(90,-21,'表示 10 瓶',10,'start');
    return s;
  };
  const FRUIT={type:'bar',cats:['蘋果','葡萄','西瓜','香蕉'],series:[{v:[3,9,7,7],c:['#F4A6A0','#B48AD6','#6BBE5A','#EED64A']}],hi:10,major:1,yl:'人數(人)',xl:'種類'};
  ART['m10-fruit']=()=>box(FRUIT,{x1:126});
  ART['m10-rain']=()=>box({type:'bar',cats:['1','2','3','4','5','6','7','8','9','10','11','12'],series:[{v:[30,38,65,120,340,110,48,180,160,625,480,560],c:'#6FA8DC'}],hi:700,major:100,yl:'降雨量(毫米)',xl:'月分(月)',bw:.6},{x0:-108,cfs:11,ylo:36});
  ART['m10-snack']=()=>box({type:'hbar',cats:['烤玉米','香酥雞','竹筒飯','割包','蔥油餅','東山鴨頭'],series:[{v:[45,52,45,29,26,36],c:['#F2C94C','#C9DD4A','#4FA45C','#6FA8DC','#C9A24A','#E27A93']}],hi:60,major:10,minor:2,yl:'種類',xl:'人數(人)',bw:.55},{x0:-84,y0:-74,x1:136,y1:50,ylo:40});
  const COMMUTE=['大眾運輸','走路','騎腳踏車','家人接送'];
  ART['m10-ctab']=()=>table([['上學方式',...COMMUTE],['人數(人)','4','8','2','10']],{x:-146,y:-50,w0:64,cw:57,rh:38,fs:13,title:'開心國小四年甲班學生上學方式統計表'});
  ART['m10-cbar']=()=>box({type:'bar',cats:COMMUTE,series:[{v:[4,8,2,10],c:'#E3A33B'}],hi:10,major:1,yl:'人數(人)',xl:'上學方式'},{x1:104,cfs:11});
  ART['m10-ice']=()=>box({type:'bar',cats:['巧克力','草莓','香草','芒果','抹茶'],series:[{v:[8,6,3,7,2],c:['#8B5A3C','#F28AA0','#F3E3A6','#F2B33D','#7DB46C']}],hi:10,major:1,yl:'人數(人)',xl:'口味'},{x1:126,cfs:11});
  const TEMP={type:'line',cats:['7','8','9','10','11','12','13','14','15','16'],series:[{v:[10,12,16,16,20,23,24,20,18,16],c:'#C0392B'}],hi:25,major:5,minor:1,yl:'氣溫(°C)',xl:'時刻(時)'};
  ART['m10-temp']=()=>box(TEMP);
  const HV=[115,120,127,133,137,139],AGES=['5','6','7','8','9','10'];
  const HBRK={type:'line',cats:AGES,series:[{v:HV,c:'#7CB342',mc:INK}],lo:115,hi:145,brk:true,major:5,minor:1,yl:'身高(公分)',xl:'年齡(歲)'};
  const HFULL={type:'line',cats:AGES,series:[{v:HV,c:'#7CB342',mc:INK}],hi:150,major:10,minor:5,yl:'身高(公分)',xl:'年齡(歲)'};
  ART['m10-hbrk']=()=>box(HBRK,{y0:-72,y1:62,mr:2.6});
  ART['m10-baby']=()=>box({type:'line',cats:['102','103','104','105','106','107','108','109'],series:[{v:[199,210,214,208,194,181,177,165],c:'#C0392B'}],lo:165,hi:215,brk:true,major:10,minor:1,yl:'人數(千人)',xl:'年度(年)'},{y0:-72,y1:62,cfs:11});
  const PH={type:'bar',cats:['澎湖\n遊客中心','西嶼\n西臺','小門地質\n展示中心','七美\n遊客中心','北寮\n奎壁山\n地質公園'],
    series:[{name:'民國 108 年',v:[11,5,40,37,53],c:'#F2C94C'},{name:'民國 109 年',v:[8,4,33,33,52],c:'#6FA8DC'}],hi:60,major:10,yl:'人次(萬人次)',legend:true,nums:true};
  ART['m10-penghu']=()=>box(PH,{x0:-112,y0:-66,x1:140,y1:34,cfs:11,nfs:10,ylo:34,ly:-88,lfs:11});
  const ZOO={type:'bar',cats:['1','2','3','4','5'],series:[{name:'半票',v:[11,12,5,5,3],c:'#E3A33B'},{name:'全票',v:[29,23,16,17,14],c:'#5DAE4B'}],stack:true,hi:40,major:5,yl:'人次(千人次)',xl:'月分(月)',legend:true,nums:true};
  ART['m10-zoo']=()=>box(ZOO,{ylo:34,ly:-88});
  const TW={type:'line',cats:['1','2','3','4','5','6','7','8','9','10','11','12'],
    series:[{name:'淡水',v:[16.8,17.3,19.6,20.1,25.9,29.1,29.9,29.2,26.6,24,22.6,17.4],c:'#8BC34A'},{name:'恆春',v:[21.9,21.9,24,24.7,28,29.6,29.8,28.5,28.6,26.9,25.3,22.6],c:'#D9534F'}],
    lo:16,hi:30,brk:true,major:2,minor:1,yl:'氣溫(°C)',xl:'月分(月)',legend:true,nums:[[0,0,6,-4],[0,11,16,12]]};
  ART['m10-tw']=()=>box(TW,{y0:-70,y1:58,cfs:11,nfs:11,mr:2.4,ly:-88})+`<g transform="translate(18,10)"><rect x="-54" y="-13" width="108" height="38" rx="7" fill="#FFFFFF" stroke="#B5C1D1"/>${T(0,1,'7 月　淡水 29.9',11,'middle','#5C8A1E')}${T(0,18,'7 月　恆春 29.8',11,'middle','#B23A36')}</g>`;
  const ATT={type:'line',cats:['一','二','三','四','五'],series:[{name:'甲班',v:[20,26,22,28,26],c:'#3F86E6'},{name:'乙班',v:[22,22,26,28,20],c:'#E3873B',mk:'tri'}],lo:18,hi:30,brk:true,major:2,yl:'人數(人)',xl:'星期',legend:true};
  ART['m10-att']=()=>box(ATT,{x1:126,y0:-70,y1:58,mr:3.4,ly:-88});
  const SPOT={type:'hbar',cats:['三峽老街','高美濕地','田尾公路花園','安平小鎮'],series:[{name:'民國 108 年',v:[202,145,161,142],c:'#F2C94C'},{name:'民國 109 年',v:[162,108,129,102],c:'#6FA8DC'}],lo:100,hi:220,brk:true,major:20,minor:10,yl:'觀光景點',xl:'人次(萬人次)',legend:true,nums:true};
  ART['m10-spot']=()=>box(SPOT,{x0:-66,y0:-66,x1:126,y1:52,fs:11,cfs:11,nfs:10,ylo:66,ly:-88,lfs:11});
  ART['m10-tea']=()=>{
    const R=[['檸檬紅茶',5,1],['黑糖奶茶',3,1],['梅子綠茶',1,0],['水果茶',-1,0]];
    let s=`<rect x="-86" y="-96" width="234" height="186" rx="10" fill="#E6EEF8" stroke="#B5C1D1" stroke-width="1.4"/>`;
    R.forEach(([nm,b,sm],i)=>{const y=-62+i*44;let x=-66;
      s+=T(-92,y+5,nm,13,'end');
      if(b<0){s+=T(x,y+8,'？',22,'middle','#E2483D');return;}
      for(let k=0;k<b;k++){s+=cup(x,y,true);x+=26;}
      for(let k=0;k<sm;k++){s+=cup(x,y,false);x+=20;}});
    s+=`<rect x="34" y="16" width="108" height="68" rx="8" fill="#FFFFFF" stroke="#B5C1D1"/>`+cup(52,40,true)+T(66,44,'代表 100 杯',11,'start')+cup(52,66,false)+T(66,72,'代表 50 杯',11,'start');
    return s;
  };
  ART['m10-save']=()=>table([['星期','一','二','三','四','五'],['存錢金額\n(元)','15','23','50','30','29']],{x:-146,y:-50,w0:72,cw:44,rh:42,fs:14,title:'倫欣星期一至星期五存錢金額統計表'});

  /* ================= 題庫 ================= */
  const D={
    vote:'最佳「一日店長」票選畫記表：奇奇 4 畫、妙妙 7 畫、妮妮 5 畫、豆豆 8 畫（一個「正」是 5）',
    car:'快樂汽車公司去年汽車顏色銷售數量統計圖（大汽車表示 1000 輛、小汽車表示 500 輛）：白色 5 大；黑色 4 大 1 小；黃色 2 大 1 小；藍色 2 大；紅色 2 大',
    milk:'上個月牛奶口味銷售數量統計圖（大瓶表示 100 瓶、小瓶表示 10 瓶）：原味 2 大 1 小；草莓 1 大 5 小；麥芽 1 大 2 小',
    fruit:'四年 5 班最喜歡水果的人數長條圖（縱軸一格 1 人）：蘋果 3、葡萄 9、西瓜 7、香蕉 7',
    rain:'民國 109 年宜蘭各月分降雨量長條圖（縱軸一格 100 毫米）：10 月最高（600 多），12 月、11 月也多於 400，1 月最低',
    snack:'花蓮東大門夜市最喜歡吃的夜市小吃人數長條圖（橫的長條圖，橫軸一小格 2 人）：香酥雞最長；烤玉米和竹筒飯一樣長（45 人）；東山鴨頭、割包、蔥油餅比較短',
    ctab:'開心國小四年甲班學生上學方式統計表：大眾運輸 4 人、走路 8 人、騎腳踏車 2 人、家人接送 10 人',
    cbar:'開心國小四年甲班學生上學方式長條圖（縱軸一格 1 人）：大眾運輸 4、走路 8、騎腳踏車 2、家人接送 10',
    ice:'（自己設計的資料）喜歡的冰淇淋口味人數長條圖：巧克力 8、草莓 6、香草 3、芒果 7、抹茶 2',
    temp:'1 月 5 日 7 時～16 時氣溫折線圖（縱軸一小格 1°C）：7 時 10、8 時 12、9 時 16、10 時 16、11 時 20、12 時 23、13 時 24、14 時 20、15 時 18、16 時 16',
    hbrk:'承恩每年身高折線圖（用≈省略，縱軸從 115 公分開始，一小格 1 公分）：5 歲 115、6 歲 120、7 歲 127、8 歲 133、9 歲 137、10 歲 139',
    baby:'民國 102 年到 109 年臺灣新生兒人數折線圖（縱軸單位千人，用≈省略，一小格 1 千人）：102 年到 104 年上升，104 年到 109 年下降，109 年最少',
    ph:'民國 108 年和 109 年澎湖部分景點觀光人次長條圖（萬人次，黃色 108 年、藍色 109 年）：澎湖遊客中心 11／8、西嶼西臺 5／4、小門地質展示中心 40／33、七美遊客中心 37／33、北寮奎壁山地質公園 53／52',
    zoo:'民國 109 年 1～5 月壽山動物園購票人次長條圖（千人次，綠色全票疊在橘色半票上面，縱軸一格 5 千人次）：1 月 全 29 半 11；2 月 全 23 半 12；3 月 全 16 半 5；4 月 全 17 半 5；5 月 全 14 半 3',
    tw:'淡水和恆春民國 109 年的月平均氣溫折線圖（°C，用≈省略，綠線淡水、紅線恆春）：淡水 1 月 16.8 最低、12 月 17.4；7 月淡水 29.9、恆春 29.8；1、2、12 月淡水的線比恆春低',
    tea:'上個月手搖杯銷售數量統計圖（大杯代表 100 杯、小杯代表 50 杯）：檸檬紅茶 5 大 1 小；黑糖奶茶 3 大 1 小；梅子綠茶 1 大；水果茶「？」',
    spot:'臺灣著名觀光景點民國 108 年和 109 年參觀人次長條圖（橫的長條圖，萬人次，用≈省略，橫軸一小格 10 萬人次；黃色 108 年、藍色 109 年）：三峽老街 202／162、高美濕地 145／108、田尾公路花園 161／129、安平小鎮 142／102',
    save:'倫欣星期一至星期五存錢金額統計表：一 15 元、二 23 元、三 50 元、四 30 元、五 29 元',
    att:'克朗國小四年甲班和乙班上週學生出席人數折線圖（用≈省略，縱軸一格 2 人；藍線圓點甲班、橘線三角形乙班）：甲班 20、26、22、28、26；乙班 22、22、26、28、20'
  };
  const G=(art,x)=>Object.assign({art,desc:D[art.replace('m10-','').replace('penghu','ph')]},x||{});
  const P=(art)=>({desc:D[art.replace('m10-','').replace('penghu','ph')]});

  const GROUPS=[
    {g:'A',name:'圖像統計圖',pages:'131～132',items:[
      pic('A1','m10-vote','誰是最佳「一日店長」？',['豆豆','妙妙','妮妮','奇奇'],'131','數一數畫記，一個「正」是 5 票',P('m10-vote')),
      num('A2','妮妮得到幾票？',[{a:'5',u:'票'}],'131','一個完整的「正」是 5 票',G('m10-vote',{w:['4 票','6 票','1 票']})),
      num('A3','豆豆得到幾票？',[{a:'8',u:'票'}],'131','一個「正」是 5 票，再加上下面的畫記',G('m10-vote',{w:['7 票','5 票','3 票']})),
      pic('A4','m10-car','一個大汽車圖示表示幾輛？',['1000 輛','500 輛','100 輛','1 輛'],'132','看右上角的說明',P('m10-car')),
      pic('A5','m10-car','哪一種顏色的汽車賣出的數量最多？',['白色','黑色','黃色','紅色'],'132','數一數每種顏色有幾個大汽車、幾個小汽車',P('m10-car')),
      num('A6','白色汽車賣出幾輛？',[{a:'5000',u:'輛'}],'132','一個大汽車表示 1000 輛',G('m10-car',{w:['5 輛','4500 輛','500 輛']})),
      num('A7','黑色汽車比紅色汽車多賣出幾輛？',[{a:'2500',u:'輛'}],'132','黑色是 4 個大汽車和 1 個小汽車',G('m10-car',{pre:{o:['4500－2000','4500＋2000','5000－2000','4500－2500'],tip:'「多賣出幾輛」用減法：黑色減紅色'},w:['2000 輛','6500 輛','3000 輛']})),
      num('A8','去年總共賣了幾輛汽車？',[{a:'16000',u:'輛'}],'132','把五種顏色的數量加起來',G('m10-car',{pre:{o:['5000＋4500＋2500＋2000＋2000','5000＋4500＋2500＋2000','5000－2000','5000＋2000'],tip:'五種顏色都要加'},w:['15000 輛','14000 輛','16500 輛']})),
      num('A9','草莓牛奶銷售數量有幾瓶？',[{a:'150',u:'瓶'}],'132','大瓶表示 100 瓶，小瓶表示 10 瓶',G('m10-milk',{w:['6 瓶','105 瓶','600 瓶']})),
      pic('A10','m10-milk','哪一種口味的牛奶銷售數量最多？',['原味','草莓','麥芽'],'132','瓶子最多的不一定最多，要看大瓶、小瓶各表示多少',P('m10-milk'))
    ]},
    {g:'B',name:'報讀長條圖',pages:'133～135',items:[
      pic('B1','m10-fruit','像這種用長條表示數量的統計圖，叫做什麼？',['長條圖','折線圖','圖像統計圖'],'133','看粉紅色框裡的句子',P('m10-fruit')),
      pic('B2','m10-fruit','這張長條圖的縱軸表示什麼？',['人數','水果種類','統計圖的標題'],'133','看左邊直的那條軸，上面寫什麼',P('m10-fruit')),
      pic('B3','m10-fruit','哪一種水果最多人喜歡？',['葡萄','西瓜','香蕉','蘋果'],'133','找最高的長條',P('m10-fruit')),
      num('B4','最少人喜歡的水果有幾人？',[{a:'3',u:'人'}],'133','找最矮的長條，對齊左邊的縱軸',G('m10-fruit',{w:['2 人','4 人','9 人']})),
      pic('B5','m10-fruit','哪兩種水果喜歡的人數一樣多？',['西瓜和香蕉','蘋果和葡萄','葡萄和西瓜','蘋果和香蕉'],'133','找兩條一樣高的長條',P('m10-fruit')),
      num('B6','一人投 1 票，全班共有多少人？',[{a:'26',u:'人'}],'133','把四種水果的人數加起來',G('m10-fruit',{pre:{o:['3＋9＋7＋7','3＋9＋7','9＋7＋7','9－3'],tip:'四種水果都要加'},w:['25 人','19 人','23 人']})),
      pic('B7','m10-rain','降雨量最多的是幾月？',['10 月','12 月','11 月','5 月'],'134','找最高的長條',P('m10-rain')),
      pic('B8','m10-rain','降雨量最少的是幾月？',['1 月','2 月','7 月','3 月'],'134','找最矮的長條',P('m10-rain')),
      pic('B9','m10-rain','哪幾個月的降雨量多於 400 毫米？',['10、11、12 月','10、12 月','5、10、12 月','11、12 月'],'134','從縱軸的 400 往右看，哪些長條比它高',P('m10-rain')),
      pic('B10','m10-snack','橫軸的每一小格表示幾人？',['2 人','1 人','5 人','10 人'],'135','0 到 10 之間分成幾小格？',P('m10-snack')),
      pic('B11','m10-snack','最多人喜歡的夜市小吃是哪一種？',['香酥雞','竹筒飯','烤玉米','東山鴨頭'],'135','找最長的長條',P('m10-snack')),
      pic('B12','m10-snack','哪兩種小吃喜歡的人數一樣多？',['烤玉米和竹筒飯','割包和蔥油餅','香酥雞和竹筒飯','烤玉米和香酥雞'],'135','找兩條一樣長的長條',P('m10-snack')),
      pic('B13','m10-snack','喜歡的人數多於 40 人的小吃有哪些？',['烤玉米、香酥雞、竹筒飯','香酥雞、竹筒飯','烤玉米、香酥雞','香酥雞'],'135','從橫軸的 40 往上看，哪些長條超過它',P('m10-snack'))
    ]},
    {g:'C',name:'繪製長條圖',pages:'136～137',items:[
      order('C1','把統計表畫成長條圖，照順序排',['寫上長條圖的標題','寫上橫軸表示什麼及各種類名稱','寫上縱軸表示什麼及單位','縱軸標示刻度代表的數量','依據統計的項目和數量，畫出長條'],'136','看課本 1～5 的步驟'),
      num('C2','騎腳踏車上學的有幾人？',[{a:'2',u:'人'}],'136','看統計表「騎腳踏車」下面的數',G('m10-ctab',{w:['4 人','8 人','10 人']})),
      pic('C3','m10-ctab','畫成長條圖後，哪一種上學方式的長條最長？',['家人接送','走路','大眾運輸','騎腳踏車'],'136','人數最多的，長條最長',P('m10-ctab')),
      num('C4','走路上學的比騎腳踏車的多幾人？',[{a:'6',u:'人'}],'136','看走路和騎腳踏車的長條',G('m10-cbar',{pre:{o:['8－2','8＋2','10－2','8－4'],tip:'「多幾人」用減法'},w:['10 人','4 人','2 人']})),
      num('C5','四年甲班一共有幾人？',[{a:'24',u:'人'}],'136','把四種上學方式的人數加起來',G('m10-cbar',{pre:{o:['4＋8＋2＋10','4＋8＋2','10－2','4＋8＋10'],tip:'四種都要加'},w:['14 人','22 人','20 人']})),
      pic('C6','m10-cbar','長條圖的縱軸，一格表示幾人？',['1 人','2 人','5 人','10 人'],'136','數一數 0 到 1 之間有幾格',P('m10-cbar')),
      tf('C7','畫長條圖時，縱軸要寫上表示什麼和單位。',true,'136','看第 3 步'),
      tf('C8','畫長條圖時，不用寫標題。',false,'136','看第 1 步','第 1 步就是寫上長條圖的標題。'),
      fill('C9','長條可以畫成實心的，也可以畫（　）喔！',['斜線','曲線','圓點'],'137','看右邊的黃色框'),
      pic('C10','m10-ice','投票後畫成長條圖，哪一種口味最多人喜歡？',['巧克力','芒果','草莓','香草'],'137','找最高的長條',P('m10-ice')),
      pic('C11','m10-ice','哪一種口味最少人喜歡？',['抹茶','香草','草莓','巧克力'],'137','找最矮的長條',P('m10-ice'))
    ]},
    {g:'D',name:'報讀折線圖',pages:'138～140',items:[
      pic('D1','m10-temp','像這樣的統計圖，叫做什麼？',['折線圖','長條圖','圖像統計圖'],'138','看黃色框裡的話',P('m10-temp')),
      pic('D2','m10-temp','縱軸的每一小格表示多少？',['1°C','5°C','2°C','10°C'],'138','0 到 5 之間分成幾小格？',P('m10-temp')),
      num('D3','上午 9 時的氣溫是幾°C？',[{a:'16',u:'°C'}],'138','從橫軸的 9 往上找到點，再往左看縱軸',G('m10-temp',{w:['15 °C','17 °C','12 °C']})),
      num('D4','下午 3 時的氣溫是幾°C？',[{a:'18',u:'°C'}],'138','下午 3 時就是 15 時',G('m10-temp',{w:['20 °C','16 °C','3 °C']})),
      pic('D5','m10-temp','哪個時刻的氣溫最高？',['13 時','12 時','14 時','16 時'],'138','找最高的點',P('m10-temp')),
      pic('D6','m10-temp','9 時到 10 時的連線是平的，表示什麼？',['溫度不變','溫度上升','溫度下降'],'138','看下面三個框框',P('m10-temp')),
      pic('D7','m10-temp','15 時到 16 時的連線往下，表示什麼？',['溫度下降','溫度上升','溫度不變'],'138','看下面三個框框',P('m10-temp')),
      tf('D8','折線圖呈現的資料有時間的先後順序，比較容易看出變化。',true,'138','看黃色框裡的話'),
      pic('D9','m10-hbrk','圖中的「≈」表示什麼意思？',['把不必要的部分省略','身高變矮了','數字寫錯了'],'139','看黃色框裡的話',P('m10-hbrk')),
      pic('D10','m10-hbrk','縱軸每一小格表示幾公分？',['1 公分','5 公分','10 公分'],'139','115 到 120 之間分成幾小格？',P('m10-hbrk')),
      num('D11','承恩 8 歲時，身高是幾公分？',[{a:'133',u:'公分'}],'139','從橫軸的 8 往上找到點，再往左看',G('m10-hbrk',{w:['135 公分','127 公分','137 公分']})),
      num('D12','從 5 歲到 10 歲，承恩的身高增加幾公分？',[{a:'24',u:'公分'}],'139','10 歲的身高減 5 歲的身高',G('m10-hbrk',{pre:{o:['139－115','139＋115','145－115','139－120'],tip:'「增加幾公分」用減法：10 歲減 5 歲'},w:['30 公分','19 公分','254 公分']})),
      pic('D13','m10-baby','縱軸每一小格表示多少人？',['1000 人','1 人','5000 人','100 人'],'140','縱軸的單位是「千人」',P('m10-baby')),
      pic('D14','m10-baby','民國 109 年的新生兒人數，比 108 年多還是少？',['少','多','一樣多'],'140','看 108 到 109 的連線往上還是往下',P('m10-baby')),
      pic('D15','m10-baby','新生兒人數從民國幾年到幾年逐年上升？',['102 年到 104 年','104 年到 109 年','102 年到 109 年'],'140','找連線一直往上的那一段',P('m10-baby'))
    ]},
    {g:'E',name:'報讀複雜的統計圖',pages:'141～143',items:[
      pic('E1','m10-penghu','縱軸每一格表示多少人次？',['10 萬人次','1 萬人次','5 萬人次','10 人次'],'141','縱軸的單位是「萬人次」',P('m10-penghu')),
      pic('E2','m10-penghu','黃色的長條表示哪一年？',['民國 108 年','民國 109 年'],'141','看上面的圖例',P('m10-penghu')),
      pic('E3','m10-penghu','這兩年哪一個景點的觀光人次最多？',['北寮奎壁山地質公園','小門地質展示中心','七美遊客中心','澎湖遊客中心'],'141','找最高的長條',P('m10-penghu')),
      pic('E4','m10-penghu','這兩年哪一個景點的觀光人次差距最大？',['小門地質展示中心','七美遊客中心','北寮奎壁山地質公園','澎湖遊客中心'],'141','每個景點用 108 年減 109 年，比一比',P('m10-penghu')),
      num('E5','小門地質展示中心兩年相差多少萬人次？',[{a:'7',u:'萬人次'}],'141','看長條上面的數字',G('m10-penghu',{pre:{o:['40－33','40＋33','37－33','53－40'],tip:'找小門地質展示中心的兩個數字相減'},w:['4 萬人次','73 萬人次','3 萬人次']})),
      pic('E6','m10-penghu','民國 109 年這五個景點的觀光總人次，比 108 年多還是少？',['少','多','一樣多'],'141','每個景點 109 年的長條都比較矮',P('m10-penghu')),
      pic('E7','m10-zoo','縱軸每一格表示多少人次？',['5000 人次','5 人次','1000 人次','10000 人次'],'142','縱軸的單位是「千人次」，一格是 5',P('m10-zoo')),
      num('E8','3 月的購票人次總共有多少千人次？',[{a:'21',u:'千人次'}],'142','全票和半票加起來',G('m10-zoo',{pre:{o:['16＋5','16－5','16＋5＋17','29＋11'],tip:'3 月的全票加半票'},w:['16 千人次','11 千人次','22 千人次']})),
      pic('E9','m10-zoo','哪一個月的購票總人次最少？',['5 月','3 月','4 月','2 月'],'142','比一比整條長條的高度',P('m10-zoo')),
      num('E10','購票總人次最多的月分，總共有多少千人次？',[{a:'40',u:'千人次'}],'142','最高的是 1 月，全票加半票',G('m10-zoo',{w:['29 千人次','35 千人次','18 千人次']})),
      num('E11','4 月和 5 月購買全票的人次，一共是多少千人次？',[{a:'31',u:'千人次'}],'142','綠色的部分才是全票',G('m10-zoo',{pre:{o:['17＋14','5＋3','17＋5','17－14'],tip:'4 月全票加 5 月全票'},w:['8 千人次','39 千人次','3 千人次']})),
      pic('E12','m10-tw','這一年淡水哪一個月的月平均氣溫最低？',['1 月','12 月','2 月','7 月'],'143','看綠色的線，找最低的點',P('m10-tw')),
      num('E13','淡水和恆春 7 月的月平均氣溫相差幾°C？',[{a:'0.1',u:'°C'}],'143','看 7 月兩個點旁邊的數字',G('m10-tw',{pre:{o:['29.9－29.8','29.9＋29.8','29.9－29.1','29.8－28.5'],tip:'7 月的兩個數字相減'},w:['1 °C','0.2 °C','59.7 °C']})),
      pic('E14','m10-tw','冬天時，淡水和恆春哪一個地方比較冷？',['淡水','恆春'],'143','比一比 1、2、12 月哪一條線比較低',P('m10-tw'))
    ]},
    {g:'F',name:'練習百分百（十）',pages:'144～145',items:[
      num('F1','檸檬紅茶的銷售數量有幾杯？',[{a:'550',u:'杯'}],'144','大杯代表 100 杯，小杯代表 50 杯',G('m10-tea',{w:['6 杯','510 杯','600 杯']})),
      num('F2','黑糖奶茶的銷售數量有幾杯？',[{a:'350',u:'杯'}],'144','大杯代表 100 杯，小杯代表 50 杯',G('m10-tea',{w:['4 杯','310 杯','400 杯']})),
      pic('F3','m10-tea','水果茶賣了 150 杯，要畫成哪一個？',['1 個大杯、1 個小杯','2 個小杯','2 個大杯','2 個大杯、1 個小杯'],'144','150 杯是 100 杯加 50 杯',P('m10-tea')),
      pic('F4','m10-spot','橫軸每一小格表示多少人次？',['10 萬人次','20 萬人次','1 萬人次','100 萬人次'],'144','100 到 120 之間分成幾小格？',P('m10-spot')),
      pic('F5','m10-spot','民國 108 年哪一個景點的參觀人次最多？',['三峽老街','田尾公路花園','高美濕地','安平小鎮'],'144','看黃色的長條',P('m10-spot')),
      pic('F6','m10-spot','民國 109 年哪一個景點的參觀人次最少？',['安平小鎮','高美濕地','田尾公路花園','三峽老街'],'144','看藍色的長條',P('m10-spot')),
      pic('F7','m10-spot','這兩年哪一個景點的參觀人次相差最少？',['田尾公路花園','高美濕地','三峽老街','安平小鎮'],'144','每個景點用 108 年減 109 年，比一比',P('m10-spot')),
      pic('F8','m10-save','倫欣存錢金額最多的是星期幾？',['星期三','星期四','星期五','星期二'],'145','看統計表，找最大的數',P('m10-save')),
      pic('F9','m10-save','倫欣存錢金額最少的是星期幾？',['星期一','星期二','星期五','星期四'],'145','看統計表，找最小的數',P('m10-save')),
      num('F10','這五天倫欣一共存了多少元？',[{a:'147',u:'元'}],'145','五天的金額加起來',G('m10-save',{pre:{o:['15＋23＋50＋30＋29','15＋23＋50＋30','50－15','50＋29'],tip:'五天都要加'},w:['250 元','118 元','137 元']})),
      pic('F11','m10-att','甲班出席人數最多的是星期幾？',['星期四','星期二','星期五','星期三'],'145','看藍色圓點的線，找最高的點',P('m10-att')),
      pic('F12','m10-att','乙班出席人數最多的是星期幾？',['星期四','星期三','星期一','星期五'],'145','看橘色三角形的線，找最高的點',P('m10-att')),
      pic('F13','m10-att','甲班和乙班出席人數都少於 24 人的是星期幾？',['星期一','星期三','星期五','星期二'],'145','兩個點都要在 24 的下面',P('m10-att'))
    ]}
  ];

  const review=[
    'A1～A3：p.131 是單元開頭的情境頁（不是活動），畫記是我看照片數的（奇奇 4、妙妙 7、妮妮 5、豆豆 8，豆豆是最佳一日店長）。',
    'B7～B9 降雨量長條圖：課本長條沒有印數字，圖是我照課本估讀的數字畫的（1～12 月：30、38、65、120、340、110、48、180、160、625、480、560 毫米）；題目只問最多、最少、多於 400 毫米。',
    'B10～B13 夜市小吃長條圖：課本長條沒有印數字，我照課本估讀畫成 烤玉米 45、香酥雞 52、竹筒飯 45、割包 29、蔥油餅 26、東山鴨頭 36 人；題目只問一小格、最多、一樣多（課本小朋友說 45 人）、多於 40 人（課本「少於 30 人」割包剛好在 30 附近，沒有出）。',
    'C6、C10、C11：C6 是我依 p.136 長條圖多出的題目；p.137 是全班自己投票（課本沒有資料），C10、C11 的冰淇淋口味人數是我自己設計的（巧克力 8、草莓 6、香草 3、芒果 7、抹茶 2）。',
    'D3、D4 和氣溫圖：p.138 氣溫折線圖的點沒有印數字，我照格線讀成 7～16 時 10、12、16、16、20、23、24、20、18、16°C（9 時 16°C、15 時 18°C）。D6、D7 的答案照 p.138 下面的框框（持平＝不變、下降）。',
    'D11、D12 和身高圖：p.139 身高折線圖沒有印數字，我照格線讀成 5～10 歲 115、120、127、133、137、139 公分（8 歲 133、增加 24 公分）。',
    'D13～D15 新生兒折線圖：課本沒有印數字，圖是我估讀畫的（102～109 年 199、210、214、208、194、181、177、165 千人）；題目只問一小格、多或少、哪幾年上升，沒有問「相差多少人」。',
    'E13：p.143 7 月兩個數字 29.9 和 29.8 印得很近，我判斷淡水 29.9、恆春 29.8（答案相差 0.1°C 不受影響）。',
    'F11～F13 出席人數折線圖：p.145 沒有印數字，圖是我估讀畫的（甲班 20、26、22、28、26；乙班 22、22、26、28、20）；題目只問最多的星期、都少於 24 人的星期。',
    'F8～F10：p.145 第 3 題原本要孩子自己畫長條圖，改成看統計表回答（最多、最少、一共存了多少元）。',
    '互動關「投票做統計」（10-1）的 12 張票是我自己設計的（巧克力 5、草莓 3、香草 1、芒果 3）。'
  ];

  /* ================= 互動關 ================= */
  const bubble=(x,y,t,c='#E2483D',fs=20)=>{const w=t.length*fs*.62+22;return `<g><rect x="${r1(x-w/2)}" y="${r1(y-fs)}" width="${r1(w)}" height="${fs+14}" rx="${(fs+14)/2}" fill="#FFFFFF" stroke="${c}" stroke-width="2.5"/>${T(x,y+4,t,fs,'middle',c)}</g>`;};
  const head=t=>T(400,86,t,22);
  const paper=()=>MATH.paper();
  const pill=p=>DRILL.bookPill(p);
  const panel=t=>{controls.innerHTML=`<div class="controls qbox"><p class="q-prompt">${t}</p></div>`;};

  /* 10-1 關 2：點長條讀數值（p.133） */
  function playReadBars(api){
    const B={x0:190,y0:122,x1:620,y1:378,fs:18,cfs:20,ylo:56,yly:14};
    const v=FRUIT.series[0].v,names=FRUIT.cats;
    const tasks=['點最多人喜歡的水果','點最少人喜歡的水果','哪兩種水果一樣多？點兩條長條'];
    let k=0;const seen=new Set(),two=new Set();
    const draw=()=>{
      const g=chart(FRUIT,B);
      let s=paper()+head('四年 5 班最喜歡水果的人數長條圖')+g.svg;
      seen.forEach(i=>{const x=g.C(i),y=g.V(v[i]);s+=`<path d="M${B.x0},${r1(y)}H${r1(x)}" stroke="#E2483D" stroke-width="2.5" stroke-dasharray="7 5"/>`+bubble(x,y-16,v[i]+' 人');});
      s+=`<g transform="translate(700,250)"><rect x="-70" y="-60" width="140" height="120" rx="16" fill="#FFF3C4" stroke="#E6C55A" stroke-width="2"/>${T(0,-24,'縱軸一格',18)}${T(0,8,'表示 1 人',22,'middle','#C03221')}${T(0,40,'一人投 1 票',16)}</g>`;
      s+=names.map((_,i)=>`<rect class="hit" data-i="${i}" x="${r1(g.C(i)-g.slot/2)}" y="${B.y0}" width="${r1(g.slot)}" height="${B.y1-B.y0+44}" fill="transparent" style="cursor:pointer"/>`).join('');
      stage.innerHTML=s+pill(api.p);
    };
    const prog=()=>DRILL.setProg(tasks[Math.min(k,2)],`${k}/3`);
    stage.onclick=e=>{
      const h=e.target.closest('.hit');if(!h||k>=3)return;
      const i=+h.dataset.i;seen.add(i);
      if(k===0){if(i===1){k++;tell('yellow','答對了！葡萄的長條最高，有 9 人。');}else tell('red',`${names[i]}是 ${v[i]} 人。找最高的那一條長條。`);}
      else if(k===1){if(i===0){k++;tell('yellow','答對了！蘋果的長條最矮，只有 3 人。');}else tell('red',`${names[i]}是 ${v[i]} 人。找最矮的那一條長條。`);}
      else{
        if(i===2||i===3){two.add(i);if(two.size===2){k++;draw();prog();tell('yellow','答對了！西瓜和香蕉都是 7 人，一樣多。');api.done('會讀長條圖了！按「下一步」繼續。');return;}tell('ice','再點一條和它一樣高的長條。');}
        else tell('red',`${names[i]}是 ${v[i]} 人，沒有和別人一樣高。找頂端在同一條格線上的兩條。`);
      }
      draw();prog();
    };
    draw();prog();panel('點舞台上的長條。長條的頂端對齊左邊的縱軸，就知道是幾人。');
    tell('ice','點一點長條，看它表示幾人！');
  }

  /* 10-1 關 4：拖拉長條，照統計表畫長條圖（p.136） */
  function playDrawBars(api){
    const ans=[4,8,2,10],h=[0,0,0,0],cols=['#E3A33B','#6BBE5A','#6FA8DC','#E27A93'],HI=12;
    const B={x0:150,y0:126,x1:540,y1:360,fs:16,cfs:17,ylo:46,yly:14,cdy:22};
    let bad=-1,drag=-1,fin=false;
    const o=()=>({type:'bar',cats:COMMUTE,series:[{v:h,c:cols}],hi:HI,major:1,yl:'人數(人)',xl:'上學方式'});
    const draw=()=>{
      const g=chart(o(),B);
      let s=paper()+T(345,86,'開心國小四年甲班學生上學方式長條圖',20)+g.svg;
      COMMUTE.forEach((_,i)=>{const x=g.C(i),y=g.V(h[i]);
        if(bad===i)s+=`<rect x="${r1(x-g.slot*.3)}" y="${r1(y-4)}" width="${r1(g.slot*.6)}" height="${r1(B.y1-y+4)}" fill="none" stroke="#E2483D" stroke-width="4" stroke-dasharray="8 5"/>`;
        s+=`<g pointer-events="none"><circle cx="${r1(x)}" cy="${r1(y)}" r="15" fill="#FFFFFF" stroke="${cols[i]}" stroke-width="4"/><path d="M${r1(x)},${r1(y-8)} l-5,6 h10z M${r1(x)},${r1(y+8)} l-5,-6 h10z" fill="${INK}"/></g>`;
        s+=T(x,y-22,h[i]?h[i]+' 人':'',17,'middle','#C03221');});
      s+=table([['上學方式','人數(人)'],...COMMUTE.map((c,i)=>[c,String(ans[i])])],{x:600,y:150,w0:105,cw:80,rh:40,fs:18,title:'統計表'});
      s+=COMMUTE.map((_,i)=>`<rect class="col" data-i="${i}" x="${r1(g.C(i)-g.slot/2)}" y="${B.y0-30}" width="${r1(g.slot)}" height="${B.y1-B.y0+50}" fill="transparent" style="cursor:ns-resize"/>`).join('');
      stage.innerHTML=s+pill(api.p);
    };
    const prog=()=>DRILL.setProg('照統計表，拖拉長條的高度',`${h.filter(x=>x>0).length}/4`);
    const unit=(B.y1-B.y0)/HI;
    const setV=e=>{const p=svgPt(e),nv=Math.max(0,Math.min(HI,Math.round((B.y1-p.y)/unit)));if(nv!==h[drag]){h[drag]=nv;bad=-1;draw();prog();}};
    stage.style.touchAction='none';
    stage.onpointerdown=e=>{if(fin)return;const c=e.target.closest('.col');if(!c)return;drag=+c.dataset.i;try{stage.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();setV(e);};
    stage.onpointermove=e=>{if(drag>=0)setV(e);};
    stage.onpointerup=stage.onpointercancel=()=>{drag=-1;};
    controls.innerHTML=`<div class="controls qbox"><p class="q-prompt">手指按住長條往上拉、往下拉，放在統計表的人數。</p><button class="primary-btn wide" id="m10Chk">畫好了，檢查</button></div>`;
    $('#m10Chk').onclick=()=>{
      if(fin)return;
      const w=h.findIndex((x,i)=>x!==ans[i]);
      if(w<0){fin=true;draw();tell('yellow','答對了！四條長條都和統計表一樣。');api.done('長條圖畫好了！按「下一步」繼續。');return;}
      bad=w;draw();tell('red',`「${COMMUTE[w]}」的長條不對，再看一次右邊的統計表。`);
    };
    draw();prog();tell('ice','照右邊的統計表，把四條長條拉到對的高度！');
  }

  /* 10-1 關 5：投票做統計表和長條圖（p.137，票是自己設計的） */
  function playVote(api){
    const FL=['巧克力','草莓','香草','芒果'],FC=['#8B5A3C','#F28AA0','#E8D38A','#F2B33D'];
    const SEQ=[0,1,0,3,2,0,1,3,0,1,3,0];
    const cnt=[0,0,0,0];let n=0,phase='tally';
    const TX=296,CW=98,TY=110;
    const draw=(flash)=>{
      let s=paper();
      if(phase==='tally'){
        s+=head('四年甲班喜歡的冰淇淋口味：開票囉！');
        /* 投票箱和這一張票 */
        s+=`<g transform="translate(165,300)"><rect x="-80" y="-10" width="160" height="110" rx="10" fill="#F4E3C4" stroke="#A86B2D" stroke-width="3"/><rect x="-46" y="-10" width="92" height="12" fill="#5B3A1A"/>${T(0,60,'投票箱',22,'middle','#A86B2D')}</g>`;
        if(n<SEQ.length)s+=`<g transform="translate(165,200)"><rect x="-82" y="-62" width="164" height="112" rx="10" fill="#FFFFFF" stroke="#3F86E6" stroke-width="3"/>${T(0,-30,`第 ${n+1} 張票`,18,'middle','#56627C')}${T(0,20,FL[SEQ[n]],38,'middle',FC[SEQ[n]]==='#E8D38A'?'#B08A1E':FC[SEQ[n]])}</g>`;
      }else s+=head('四年甲班喜歡的冰淇淋口味人數統計表');
      /* 統計表 */
      s+=`<rect x="${TX}" y="${TY}" width="${90+CW*4}" height="${phase==='tally'?250:110}" fill="#FFFFFF" stroke="#C9A64A" stroke-width="1.6"/>`;
      const rh0=50,rh1=phase==='tally'?150:0;
      s+=`<rect x="${TX}" y="${TY}" width="${90+CW*4}" height="${rh0}" fill="#FFF3C4" stroke="#C9A64A" stroke-width="1.2"/><rect x="${TX}" y="${TY}" width="90" height="${phase==='tally'?250:110}" fill="#FFF3C4" stroke="#C9A64A" stroke-width="1.2"/>`;
      s+=T(TX+45,TY+33,'口味',19);
      if(phase==='tally')s+=T(TX+45,TY+rh0+rh1/2+7,'畫記',19);
      s+=T(TX+45,TY+rh0+rh1+(phase==='tally'?33:38),'票數(人)',17);
      s+=`<path d="M${TX},${TY+rh0+rh1}H${TX+90+CW*4}" stroke="#C9A64A" stroke-width="1.2"/>`;
      FL.forEach((f,i)=>{const cx=TX+90+CW*(i+.5);
        s+=`<path d="M${TX+90+CW*i},${TY}V${TY+(phase==='tally'?250:110)}" stroke="#C9A64A" stroke-width="1.2"/>`;
        s+=T(cx,TY+33,f,21,'middle',flash===i?'#E2483D':INK);
        if(phase==='tally')s+=tally(cnt[i],cx,TY+rh0+14,52);
        s+=T(cx,TY+rh0+rh1+(phase==='tally'?33:40),phase==='tally'?'？':String(cnt[i]),22,'middle',phase==='tally'?'#9AA6B8':'#C03221');
        if(phase==='tally')s+=`<rect class="fl" data-i="${i}" x="${TX+90+CW*i}" y="${TY}" width="${CW}" height="250" fill="${flash===i?'rgba(226,72,61,.12)':'transparent'}" style="cursor:pointer"/>`;});
      if(phase!=='tally'){
        const g=chart({type:'bar',cats:FL,series:[{v:cnt,c:FC}],hi:6,major:1,yl:'人數(人)',xl:'口味'},{x0:250,y0:262,x1:620,y1:398,fs:16,cfs:19,ylo:46});
        s+=T(445,250,'畫成長條圖',17)+g.svg;
      }
      stage.innerHTML=s+pill(api.p);
    };
    const prog=()=>DRILL.setProg(phase==='tally'?'看票上的口味，點統計表的那一欄畫記':'看長條圖回答',phase==='tally'?`${n}/${SEQ.length}`:'');
    const btns=()=>{
      controls.innerHTML=`<div class="controls qbox"><p class="q-prompt">這張票投給誰？點舞台上統計表的那一欄，或點下面的按鈕。</p><div class="answers two">${FL.map((f,i)=>`<button class="ans" data-i="${i}">${f}</button>`).join('')}</div></div>`;
      controls.querySelectorAll('.ans').forEach(b=>b.onclick=()=>hit(+b.dataset.i));
    };
    const finish=()=>{
      phase='chart';stage.onclick=null;draw();prog();
      tell('yellow','開完票了！數一數畫記，填好票數，再畫成長條圖。');
      controls.innerHTML='';
      askQ('哪一種口味最多人喜歡？',FL,0,()=>{
        tell('yellow','答對了！巧克力有 5 人，長條最高。');
        askQ('哪一種口味最少人喜歡？',FL,2,()=>{tell('yellow','答對了！香草只有 1 人。');api.done('會做統計表和長條圖了！按「下一步」繼續。');},{hint:'找最矮的長條。',cls:'two'});
      },{hint:'找最高的長條，也可以比一比票數。',cls:'two'});
    };
    function hit(i){
      if(phase!=='tally')return;
      const want=SEQ[n];
      if(i!==want){tell('red',`這張票寫的是「${FL[want]}」，再看一次。`);draw(i);return;}
      cnt[i]++;n++;
      if(n>=SEQ.length){finish();return;}
      if(cnt[i]===5)tell('yellow',`${FL[i]}已經 5 票，寫成一個「正」字！`);else tell('ice',`第 ${n+1} 張票！`);
      draw();prog();
    }
    stage.onclick=e=>{const c=e.target.closest('.fl');if(c)hit(+c.dataset.i);};
    draw();prog();btns();tell('ice','一張一張開票，在統計表上畫「正」字記錄。');
  }

  /* 10-2 關 1：點折線圖上的點（p.138） */
  function playReadLine(api){
    const B={x0:120,y0:122,x1:690,y1:380,fs:17,cfs:18,lw:3.5,mr:7,ylo:44,yly:14};
    const v=TEMP.series[0].v,hrs=TEMP.cats;
    const tasks=['點 9 時的點，讀出氣溫','點氣溫最高的點','點氣溫最低的點','點一段「氣溫不變」的連線'];
    let k=0;const seen=new Set();let seg=-1;
    const draw=()=>{
      const g=chart(TEMP,B);
      let s=paper()+head('1 月 5 日 7 時～16 時氣溫紀錄統計圖')+g.svg;
      if(seg>=0)s+=`<path d="M${r1(g.C(seg))},${r1(g.V(v[seg]))}L${r1(g.C(seg+1))},${r1(g.V(v[seg+1]))}" stroke="#FFC93C" stroke-width="10" stroke-linecap="round" opacity=".8"/>`;
      seen.forEach(i=>{const x=g.C(i),y=g.V(v[i]);s+=`<path d="M${B.x0},${r1(y)}H${r1(x)}V${B.y1}" stroke="#3F86E6" stroke-width="2.2" stroke-dasharray="6 5" fill="none"/><circle cx="${r1(x)}" cy="${r1(y)}" r="10" fill="none" stroke="#3F86E6" stroke-width="3"/>`+bubble(x,y-20,v[i]+'°C','#3F86E6',18);});
      for(let i=0;i<v.length-1;i++)s+=`<path class="seg" data-s="${i}" d="M${r1(g.C(i))},${r1(g.V(v[i]))}L${r1(g.C(i+1))},${r1(g.V(v[i+1]))}" stroke="transparent" stroke-width="26" style="cursor:pointer"/>`;
      v.forEach((_,i)=>{s+=`<circle class="pth" data-i="${i}" cx="${r1(g.C(i))}" cy="${r1(g.V(v[i]))}" r="20" fill="transparent" style="cursor:pointer"/>`;});
      s+=`<g transform="translate(735,250)"><rect x="-55" y="-50" width="110" height="100" rx="14" fill="#E2F5FD" stroke="#9FD3EA" stroke-width="2"/>${T(0,-16,'一小格',17)}${T(0,18,'1°C',26,'middle','#2C6F93')}</g>`;
      stage.innerHTML=s+pill(api.p);
    };
    const prog=()=>DRILL.setProg(tasks[Math.min(k,3)],`${k}/4`);
    stage.onclick=e=>{
      if(k>=4)return;
      const pt=e.target.closest('.pth'),sg=e.target.closest('.seg');
      if(pt&&k<3){
        const i=+pt.dataset.i;seen.add(i);
        if(k===0){if(i===2){k++;tell('yellow','答對了！9 時的點對到縱軸的 16，是 16°C。');}else tell('red',`這是 ${hrs[i]} 時。從橫軸的 9 往上找。`);}
        else if(k===1){if(i===6){k++;tell('yellow','答對了！13 時最高，是 24°C。');}else tell('red',`${hrs[i]} 時是 ${v[i]}°C。找最高的點。`);}
        else{if(i===0){k++;tell('yellow','答對了！7 時最低，是 10°C。');}else tell('red',`${hrs[i]} 時是 ${v[i]}°C。找最低的點。`);}
      }else if(sg&&k===3){
        const i=+sg.dataset.s;seg=i;
        if(v[i]===v[i+1]){k++;draw();prog();tell('yellow','答對了！9 時到 10 時的連線是平的，表示溫度不變。');api.done('會讀折線圖了！按「下一步」繼續。');return;}
        tell('red',`${hrs[i]} 時到 ${hrs[i+1]} 時的連線${v[i+1]>v[i]?'往上，表示溫度上升':'往下，表示溫度下降'}。找平平的那一段。`);
      }else if(pt&&k===3){tell('ice','這一步要點「連線」，不是點。');}
      else return;
      draw();prog();
    };
    draw();prog();panel('點折線圖上的點，虛線會幫你對到縱軸和橫軸。');
    tell('ice','折線圖上的每一個點，都是一個時刻的氣溫。點點看！');
  }

  /* 10-2 關 3：≈ 省略符號，前後比較（p.139） */
  function playBreak(api){
    const B={x0:150,y0:118,x1:560,y1:390,fs:16,cfs:18,lw:3.5,mr:7,ylo:50};
    let brk=false,k=0,pick=-1;
    const draw=()=>{
      const g=chart(brk?HBRK:HFULL,B);
      let s=paper()+T(355,86,'承恩每年身高折線圖',22)+g.svg;
      if(brk)s+=`<ellipse cx="${(B.x0+B.x1)/2}" cy="${B.y1-14}" rx="${(B.x1-B.x0)/2+14}" ry="22" fill="none" stroke="#E2483D" stroke-width="3" stroke-dasharray="8 6"/>`;
      if(pick>=0){const x=g.C(pick),y=g.V(HV[pick]);s+=`<path d="M${B.x0},${r1(y)}H${r1(x)}" stroke="#3F86E6" stroke-width="2.2" stroke-dasharray="6 5"/>`+bubble(x,y-20,HV[pick]+' 公分','#3F86E6',18);}
      HV.forEach((_,i)=>{s+=`<circle class="pth" data-i="${i}" cx="${r1(g.C(i))}" cy="${r1(g.V(HV[i]))}" r="20" fill="transparent" style="cursor:pointer"/>`;});
      s+=`<g transform="translate(680,250)"><rect x="-92" y="-80" width="184" height="160" rx="16" fill="${brk?'#DFF3E3':'#FFF3C4'}" stroke="${brk?'#2F9E44':'#E6C55A'}" stroke-width="2"/>${T(0,-46,brk?'用 ≈ 省略':'從 0 開始畫',20)}${T(0,-10,'縱軸一小格',17)}${T(0,24,brk?'1 公分':'5 公分',26,'middle','#C03221')}${T(0,58,brk?'變化看得清楚':'線擠在上面',17,'middle','#56627C')}</g>`;
      stage.innerHTML=s+pill(api.p);
    };
    const tasks=['按「用 ≈ 省略」，把圖換一張','點 7 歲的點，讀出身高','哪一張圖比較容易看出變化？'];
    const prog=()=>DRILL.setProg(tasks[Math.min(k,2)],`${k}/3`);
    const ctl=()=>{
      controls.innerHTML=`<div class="controls qbox"><p class="q-prompt">兩張圖換來換去，比一比。</p><div class="answers two"><button class="ans" id="m10Full">從 0 開始</button><button class="ans" id="m10Brk">用 ≈ 省略</button></div></div>`;
      $('#m10Full').classList.toggle('right',!brk);$('#m10Brk').classList.toggle('right',brk);
      $('#m10Full').onclick=()=>{brk=false;pick=-1;draw();ctl();tell('ice','從 0 開始畫，身高的線擠在上面，變化看不清楚。');};
      $('#m10Brk').onclick=()=>{brk=true;pick=-1;draw();ctl();
        if(k===0){k++;prog();tell('yellow','把不必要的部分用 ≈ 省略，縱軸從 115 開始，變化看得清楚多了！');}
        else tell('ice','這是用 ≈ 省略的圖。');};
      if(k===2)ask2();
    };
    const ask2=()=>askQ('哪一張圖比較容易看出身高的變化？',['用 ≈ 省略的圖','從 0 開始畫的圖'],0,()=>{k++;prog();tell('yellow','答對了！用 ≈ 省略後，縱軸一小格變成 1 公分，比較容易閱讀。');api.done('認識 ≈ 省略符號了！按「下一步」繼續。');},{hint:'看哪一張圖的線比較斜、變化比較清楚。'});
    stage.onclick=e=>{
      const pt=e.target.closest('.pth');if(!pt)return;if(k===0){tell('ice','先按右邊的「用 ≈ 省略」。');return;}if(k!==1)return;
      if(!brk){tell('ice','先按「用 ≈ 省略」，比較好讀。');return;}
      const i=+pt.dataset.i;pick=i;draw();
      if(i===2){k++;prog();ctl();tell('yellow','答對了！7 歲時身高是 127 公分。');}
      else tell('red',`這是 ${AGES[i]} 歲。從橫軸的 7 往上找。`);
    };
    draw();prog();ctl();tell('ice','左邊的身高圖，變化看得清楚嗎？');
  }

  /* 10-2 關 4：複數長條圖，點圖例切換（p.141） */
  function playLegend(api){
    const B={x0:110,y0:128,x1:610,y1:340,fs:16,cfs:16,nfs:16,ylo:40,yly:12};
    const cats=['澎湖遊客中心','西嶼西臺','小門地質\n展示中心','七美遊客中心','北寮奎壁山\n地質公園'];
    const names=['澎湖遊客中心','西嶼西臺','小門地質展示中心','七美遊客中心','北寮奎壁山地質公園'];
    const a=PH.series[0].v,b=PH.series[1].v;
    let hide=[],k=0,mark=-1;
    const draw=()=>{
      const o=Object.assign({},PH,{cats,hide,legend:false});
      const g=chart(o,B);
      let s=paper()+T(400,86,'民國 108 年和 109 年澎湖部分景點觀光人次長條圖',20)+g.svg+T(705,148,'圖例（點一下）',16,'middle','#56627C');
      /* 圖例按鈕（大一點，好點） */
      [0,1].forEach(j=>{const x=628,y=j?256:162,on=!hide.includes(j);
        s+=`<g class="lgb" data-j="${j}" style="cursor:pointer"><rect x="${x}" y="${y}" width="156" height="48" rx="24" fill="${on?'#FFFFFF':'#EEF0F6'}" stroke="${on?(j?'#3F86E6':'#D9A400'):'#B5C1D1'}" stroke-width="3"/><rect x="${x+14}" y="${y+14}" width="20" height="20" fill="${on?PH.series[j].c:'#D5DAE2'}"/>${T(x+42,y+31,PH.series[j].name,18,'start',on?INK:'#9AA6B8')}${on?'':T(x+78,y+68,'藏起來了',15,'middle','#9AA6B8')}</g>`;});
      if(mark>=0)s+=`<rect x="${r1(g.C(mark)-g.slot/2+4)}" y="${B.y0}" width="${r1(g.slot-8)}" height="${B.y1-B.y0}" fill="none" stroke="#E2483D" stroke-width="3" stroke-dasharray="8 5"/>`;
      s+=cats.map((_,i)=>`<rect class="hit" data-i="${i}" x="${r1(g.C(i)-g.slot/2)}" y="${B.y0}" width="${r1(g.slot)}" height="${B.y1-B.y0+50}" fill="transparent" style="cursor:pointer"/>`).join('');
      stage.innerHTML=s+pill(api.p);
    };
    const tasks=['點圖例「民國 108 年」，把 108 年藏起來','只看 109 年：點觀光人次最多的景點','打開 108 年，點兩年差距最大的景點'];
    const prog=()=>DRILL.setProg(tasks[Math.min(k,2)],`${k}/3`);
    const toggle=j=>{
      hide=hide.includes(j)?hide.filter(x=>x!==j):hide.concat(j);mark=-1;
      if(k===0){if(hide.includes(0)&&!hide.includes(1)){k++;tell('yellow','只剩藍色的 109 年了！圖例告訴我們每個顏色表示什麼。');}else if(j===1)tell('red','藍色是 109 年。要藏起來的是黃色的 108 年。');}
      else if(k===2&&!hide.length)tell('ice','兩年都打開了，比一比每個景點的黃色和藍色。');
      draw();prog();
    };
    stage.onclick=e=>{
      const lg=e.target.closest('.lgb');if(lg){toggle(+lg.dataset.j);return;}
      const h=e.target.closest('.hit');if(!h)return;
      const i=+h.dataset.i;
      if(k===0){tell('ice','先點右邊的圖例「民國 108 年」。');return;}
      if(k===1){
        if(hide.includes(1)){tell('ice','109 年藏起來了，先點圖例把它打開。');return;}
        mark=i;
        if(i===4){k++;tell('yellow','答對了！北寮奎壁山地質公園 109 年有 52 萬人次，最多。');}
        else tell('red',`${names[i]} 109 年是 ${b[i]} 萬人次，還有更高的藍色長條。`);
      }else if(k===2){
        if(hide.length){tell('ice','先點圖例，把兩年都打開。');return;}
        mark=i;
        if(i===2){k++;draw();prog();tell('yellow','答對了！小門地質展示中心 40－33＝7，相差 7 萬人次，差距最大。');api.done('會看複數長條圖了！按「下一步」繼續。');return;}
        tell('red',`${names[i]}相差 ${a[i]-b[i]} 萬人次，還有差更多的。`);
      }
      draw();prog();
    };
    draw();prog();panel('點舞台右邊的圖例，可以藏起來或打開那一年的長條。');
    tell('ice','黃色和藍色各表示哪一年？看圖例！');
  }

  /* ================= 關卡、重點整理 ================= */
  const LESSONS={
    '10-1':{title:'圖像統計圖與長條圖',master:'長條圖',pages:'131～137',who:'yellow',
      hello:'我是黃皮敏敏！誰是最佳「一日店長」？一起來數票、看統計圖。',
      levels:[
        {label:'圖像統計圖',g:'A',n:5,p:'131～132',intro:'先看一個圖示表示多少，再數一數。'},
        {label:'讀長條圖',p:'133',play:playReadBars},
        {label:'報讀長條圖',g:'B',n:6,p:'133～135',intro:'看標題、橫軸、縱軸，一格表示多少。'},
        {label:'畫長條圖',p:'136',play:playDrawBars},
        {label:'投票做統計',p:'137',play:playVote},
        {label:'畫圖的步驟',g:'C',n:5,p:'136～137',intro:'畫長條圖有 5 個步驟。'}
      ],
      notes:[
        ['day','圖像統計圖（p.132）',['先看清楚一個圖示表示多少。','例如大汽車表示 1000 輛、小汽車表示 500 輛，數一數就知道數量。']],
        ['ice','長條圖（p.133）',['像這種以長條狀圖形表示數量的統計圖，稱為長條圖。','報讀長條圖要看：標題、橫軸表示什麼、縱軸表示什麼、每一格表示多少。']],
        ['night','橫的長條圖（p.135）',['長條也可以橫著畫：縱軸是種類，橫軸是人數。','長條停在兩條格線中間，就取中間的數，例如 44 和 46 中間是 45。']],
        ['body','畫長條圖的步驟（p.136）',['1 寫上長條圖的標題。','2 寫上橫軸表示什麼及各種類名稱。','3 寫上縱軸表示什麼及單位。','4 縱軸標示刻度代表的數量。','5 依據統計的項目和數量，畫出長條。']]
      ]},
    '10-2':{title:'折線圖與複雜的統計圖',master:'折線圖',pages:'138～145',who:'blue',
      hello:'我是藍皮敏敏！氣溫、身高怎麼變化？兩年的人數怎麼比？一起看折線圖和複雜的統計圖。',
      levels:[
        {label:'讀折線圖',p:'138',play:playReadLine},
        {label:'報讀折線圖',g:'D',n:6,p:'138～140',intro:'折線往上、往下、平平的，各表示什麼？'},
        {label:'≈ 省略符號',p:'139',play:playBreak},
        {label:'複數長條圖',p:'141',play:playLegend},
        {label:'複雜的統計圖',g:'E',n:6,p:'141～143',intro:'先看圖例，再讀數字。'},
        {label:'練習百分百',g:'F',n:6,p:'144～145',intro:'課本練習百分百（十）。'}
      ],
      notes:[
        ['day','折線圖（p.138）',['像這樣的統計圖稱為「折線圖」，它呈現的資料有時間的先後順序。','折線圖比較容易看出資料是怎麼變化的。']],
        ['ice','連線的意思（p.138）',['連線上升：表示增加，例如溫度上升。','連線平平的：表示不變。','連線下降：表示減少，例如溫度下降。']],
        ['body','≈ 省略符號（p.139）',['變化看不清楚時，可以把不必要的部分用「≈」省略。','省略後縱軸一小格表示的數量變小，比較容易閱讀。']],
        ['night','複雜的統計圖（p.141～143）',['先看圖例：哪一個顏色、哪一種線表示什麼。','兩種顏色的長條並排，可以比一比兩年的數量。','全票和半票疊在一起的長條，總共的人次是兩段加起來。']]
      ]}
  };

  /* ---------- 背景 ---------- */
  const deco=(c1,c2)=>`<g opacity=".55"><rect x="640" y="330" width="26" height="80" fill="${c1}"/><rect x="676" y="290" width="26" height="120" fill="${c2}"/><rect x="712" y="350" width="26" height="60" fill="${c1}"/><path d="M60,380 L120,340 L180,360 L240,300" stroke="${c2}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
  const BG={
    '10-1':()=>`<rect width="800" height="450" fill="#FFF3D6"/>${deco('#F2C94C','#E3A33B')}<rect y="410" width="800" height="40" fill="#F5C98A"/>`,
    '10-2':()=>`<rect width="800" height="450" fill="#DDF0FF"/>${deco('#6FA8DC','#D9534F')}<rect y="410" width="800" height="40" fill="#A9D08A"/>`,
    all:()=>`<rect width="800" height="450" fill="#EDE3FA"/>${deco('#B48AD6','#6FA8DC')}<rect y="410" width="800" height="40" fill="#C9B3E8"/>`
  };

  return MATHUNIT.make({no:'十',name:'統計圖',pages:'131～145',GROUPS,LESSONS,BG,review});
})();
