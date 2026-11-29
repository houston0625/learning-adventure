/* 皮皮學習樂園：數學第六單元「三角形」的題庫、看圖題的圖、互動關和重點整理（課本 p.71～84）。
   題目和 數學\數學四上-第六單元-題庫.md 一致（那個檔用 node design/tools/math-bank-md.js 6 從這裡產生）。
   規劃：數學\數學四上-第六七八單元-練習規劃.md（組別 A～F；6-1 認識與分類三角形 p.72～77、6-2 畫三角形與全等 p.78～84）。
   三角形的圖都由程式照角度、邊長算出來畫（40° 看起來就是 40°）；圖上標出邊長或角度，不用孩子在螢幕上量。
   載入順序：pikmin.js → core.js → drill.js → math.js → mathunit.js → m6.js，頁面呼叫 M6.lesson('6-1') 或 M6.practicePage()。 */
const M6=(()=>{
  const {one,pic,fill,tf,multi,order,match,sort,num}=MATHUNIT;
  const ART=DRILL.ART;
  const INK='#1E2A45',RED='#C03221',BLUE='#2156A8',PUR='#8A5CC9';

  /* ================= 幾何小工具（座標 y 向下） ================= */
  const RAD=Math.PI/180,f1=v=>(+v).toFixed(1);
  const tw=(s,px)=>[...String(s)].reduce((w,c)=>w+(c.charCodeAt(0)>255?px:px*.58),0);
  const cen=P=>[(P[0][0]+P[1][0]+P[2][0])/3,(P[0][1]+P[1][1]+P[2][1])/3];
  const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],len=v=>Math.hypot(v[0],v[1]),dist=(a,b)=>len(sub(a,b));
  const unit=v=>{const l=len(v)||1;return [v[0]/l,v[1]/l];};
  const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  const angAt=(P,i)=>{const a=P[i],u=unit(sub(P[(i+1)%3],a)),v=unit(sub(P[(i+2)%3],a));return Math.acos(Math.max(-1,Math.min(1,u[0]*v[0]+u[1]*v[1])))/RAD;};
  const bis=(P,i)=>{const a=P[i],u=unit(sub(P[(i+1)%3],a)),v=unit(sub(P[(i+2)%3],a));return unit([u[0]+v[0],u[1]+v[1]]);};
  /* 第 i 條邊（P[i]→P[i+1]）的中點和朝外的法向量 */
  const sideNorm=(P,i)=>{const a=P[i],b=P[(i+1)%3],m=mid(a,b),u=unit(sub(b,a)),c=cen(P);let n=[-u[1],u[0]];if((m[0]-c[0])*n[0]+(m[1]-c[1])*n[1]<0)n=[-n[0],-n[1]];return [m,n];};
  /* 底邊在下：左底角 l、右底角 r → [左, 右, 頂]（底邊長 1） */
  const byAng=(l,r)=>{const s=Math.sin(r*RAD)/Math.sin((180-l-r)*RAD);return [[0,0],[1,0],[s*Math.cos(l*RAD),-s*Math.sin(l*RAD)]];};
  /* 三邊：P0P1＝c（底邊）、P0P2＝b、P1P2＝a */
  const bySide=(c,b,a)=>{const x=(b*b+c*c-a*a)/(2*c);return [[0,0],[c,0],[x,-Math.sqrt(Math.max(0,b*b-x*x))]];};
  /* 以重心為中心縮放、翻面（左右）、旋轉（度，順時針） */
  const xf=(P,{rot=0,flip=false,s=1}={})=>{const c=cen(P),co=Math.cos(rot*RAD),si=Math.sin(rot*RAD);return P.map(p=>{let x=(p[0]-c[0])*s,y=(p[1]-c[1])*s;if(flip)x=-x;return [x*co-y*si,x*si+y*co];});};
  /* 放進中心 (cx,cy)、w×h 的框；給 s 就用固定比例 */
  const fit=(P,cx,cy,w,h,s)=>{const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
    const k=s||Math.min(w/((x1-x0)||1),h/((y1-y0)||1));return P.map(p=>[cx+(p[0]-(x0+x1)/2)*k,cy+(p[1]-(y0+y1)/2)*k]);};
  const T=(t,x,y,fs,fillC,anchor='middle')=>`<text x="${f1(x)}" y="${f1(y+fs*.36)}" text-anchor="${anchor}" class="dq-t" style="font-size:${fs}px${fillC?';fill:'+fillC:''}">${t}</text>`;
  const line=(a,b,col,w,dash)=>`<path d="M${f1(a[0])},${f1(a[1])} L${f1(b[0])},${f1(b[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash?` stroke-dasharray="${dash}"`:''} fill="none"/>`;
  const poly=(P,fillC,stroke=INK,sw=2.5,extra='')=>`<path d="M${P.map(p=>f1(p[0])+','+f1(p[1])).join(' L')}Z" fill="${fillC}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${extra}/>`;
  /* 角的弧線 */
  const arcAt=(P,i,r,col,w=2.5)=>{const a=P[i],u=unit(sub(P[(i+1)%3],a)),v=unit(sub(P[(i+2)%3],a)),sw=u[0]*v[1]-u[1]*v[0]>0?1:0;
    return `<path d="M${f1(a[0]+u[0]*r)},${f1(a[1]+u[1]*r)} A${r},${r} 0 0 ${sw} ${f1(a[0]+v[0]*r)},${f1(a[1]+v[1]*r)}" fill="none" stroke="${col}" stroke-width="${w}"/>`;};
  const rightMark=(P,i,k,col=INK)=>{const a=P[i],u=unit(sub(P[(i+1)%3],a)),v=unit(sub(P[(i+2)%3],a));
    return `<path d="M${f1(a[0]+u[0]*k)},${f1(a[1]+u[1]*k)} L${f1(a[0]+(u[0]+v[0])*k)},${f1(a[1]+(u[1]+v[1])*k)} L${f1(a[0]+v[0]*k)},${f1(a[1]+v[1]*k)}" fill="none" stroke="${col}" stroke-width="2"/>`;};
  /* 畫一個三角形：names 頂點名、ang 角度字、sides 邊長字（第 i 條是 P[i]→P[i+1]）、right 直角記號、ticks 一樣長的記號、label 中間的字 */
  function tri(P,o={}){
    const fs=o.fs||14,c=cen(P);
    let s=poly(P,o.fill||'#FFE89A',o.stroke||INK,o.sw||2.5,o.dash?' stroke-dasharray="8 6"':'');
    [].concat(o.right==null?[]:o.right).forEach(i=>{s+=rightMark(P,i,o.rk||fs*.8);});
    (o.ticks||[]).forEach((n,i)=>{if(!n)return;const a=P[i],b=P[(i+1)%3],m=mid(a,b),u=unit(sub(b,a)),nn=[-u[1],u[0]],h=fs*.45;
      for(let k=0;k<n;k++){const d=(k-(n-1)/2)*5,q=[m[0]+u[0]*d,m[1]+u[1]*d];s+=line([q[0]-nn[0]*h,q[1]-nn[1]*h],[q[0]+nn[0]*h,q[1]+nn[1]*h],INK,2);}});
    (o.ang||[]).forEach((t,i)=>{if(t==null||t==='')return;const a=P[i],b=bis(P,i),A=angAt(P,i),half=A/2*RAD,afs=fs*(o.angFs||1);
      if(o.arcs!==false&&Math.abs(A-90)>.6)s+=arcAt(P,i,o.arc||afs*1.05,o.arcC||RED,2);
      const near=Math.min(dist(a,P[(i+1)%3]),dist(a,P[(i+2)%3])),d=Math.min(Math.max(afs*1.9,(afs*.75)/Math.sin(half)+afs*.55),Math.max(afs*1.9,near*.62));
      s+=T(t,a[0]+b[0]*d,a[1]+b[1]*d,afs,o.angC||RED);});
    (o.sides||[]).forEach((t,i)=>{if(t==null||t==='')return;const [m,n]=sideNorm(P,i),w=tw(t,fs),off=fs*.6+Math.abs(n[0])*w/2+Math.abs(n[1])*fs*.45;
      s+=T(t,m[0]+n[0]*off,m[1]+n[1]*off,fs,o.sideC||BLUE);});
    (o.names||[]).forEach((t,i)=>{if(!t)return;const a=P[i],d=unit(sub(a,c)),k=o.nameOff||fs*.95;s+=T(t,a[0]+d[0]*k,a[1]+d[1]*k,fs,o.nameC||INK);});
    if(o.label)s+=T(o.label,c[0]+(o.labelDx||0),c[1]+(o.labelDy||0),o.labelFs||fs,o.labelC);
    return s;
  }
  /* 箭頭：從圓圈標籤 (lx,ly) 指到 (tx,ty) */
  const ptr=(tx,ty,lx,ly,t,fs=14,col=PUR)=>{const u=unit([tx-lx,ty-ly]),r=fs*.95,n=[-u[1],u[0]],h=6,hx=tx,hy=ty,bx=hx-u[0]*h*1.8,by=hy-u[1]*h*1.8;
    return line([lx+u[0]*r,ly+u[1]*r],[bx,by],col,3)+`<path d="M${f1(hx)},${f1(hy)} L${f1(bx+n[0]*h)},${f1(by+n[1]*h)} L${f1(bx-n[0]*h)},${f1(by-n[1]*h)}Z" fill="${col}"/><circle cx="${f1(lx)}" cy="${f1(ly)}" r="${f1(r)}" fill="#FFFFFF" stroke="${col}" stroke-width="2.5"/>`+T(t,lx,ly,fs,col);};
  const DOT=['#E2483D','#3F86E6','#2F9E44'];
  const dots=(P,r=5)=>P.map((p,i)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${DOT[i]}" stroke="#FFFFFF" stroke-width="1.5"/>`).join('');

  /* ================= 看圖題的圖（約 300×200，中心 0,0） ================= */
  /* A：頂點、邊、角 */
  const PARTS=()=>fit(byAng(58,66),0,14,230,150);
  const partArt=k=>()=>{const P=PARTS();let s=tri(P,{fill:'#FFE89A'});
    if(k==='v')s+=`<circle cx="${f1(P[2][0])}" cy="${f1(P[2][1])}" r="6" fill="${PUR}"/>`+ptr(P[2][0]-8,P[2][1]+2,P[2][0]-92,P[2][1]+10,'？');
    if(k==='s'){const m=mid(P[1],P[2]);s+=line(P[1],P[2],PUR,6)+ptr(m[0]+7,m[1]-3,m[0]+68,m[1]-34,'？');}
    if(k==='a'){const b=bis(P,0),q=[P[0][0]+b[0]*20,P[0][1]+b[1]*20];s+=arcAt(P,0,26,PUR,5)+ptr(q[0],q[1],P[0][0]-22,P[0][1]-78,'？');}
    return s;};
  ART['m6-part-v']=partArt('v');ART['m6-part-s']=partArt('s');ART['m6-part-a']=partArt('a');
  /* A：草地上的花和點 */
  ART['m6-flower']=()=>{const D=[[-92,-38],[18,-62],[96,-22],[86,48],[-18,64],[-104,40]];
    return `<ellipse cx="0" cy="2" rx="145" ry="92" fill="#B7DC8F" stroke="#6E9E43" stroke-width="3"/>`
      +[0,72,144,216,288].map(a=>`<circle cx="${f1(10*Math.sin(a*RAD))}" cy="${f1(-10*Math.cos(a*RAD))}" r="9" fill="#FFFFFF" stroke="#C9B48E" stroke-width="1.5"/>`).join('')+`<circle r="6" fill="#FFC93C"/>`
      +D.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="${INK}"/>`).join('');};
  /* B：標出三邊長 */
  const sideArt=(c,b,a,col)=>()=>tri(fit(bySide(c,b,a),0,8,240,150),{fill:col,fs:15,sides:[`${c} 公分`,`${a} 公分`,`${b} 公分`]});
  ART['m6-s555']=sideArt(5,5,5,'#FFE89A');ART['m6-s466']=sideArt(4,6,6,'#9FD3EA');ART['m6-s534']=sideArt(5,3,4,'#F7C6D9');
  /* B、F：等腰三角形的腰、底邊、底角、頂角（ob＝鈍角的等腰三角形） */
  const isoP=ob=>fit(ob?byAng(28,28):byAng(68,68),0,ob?-8:-12,ob?250:200,ob?100:148);
  const isoArt=(k,ob)=>()=>{const P=isoP(ob);let s=tri(P,{fill:ob?'#8FD3C8':'#9FD3EA',ticks:[0,1,1]});
    if(k==='yao'){const m=mid(P[2],P[0]);s+=line(P[2],P[0],PUR,6)+ptr(m[0]-6,m[1]-3,m[0]-62,m[1]-36,'？');}
    if(k==='di'){const m=mid(P[0],P[1]);s+=line(P[0],P[1],PUR,6)+ptr(m[0]+3,m[1]+4,m[0]+46,Math.min(m[1]+28,88),'？');}
    if(k==='dj'){const b=bis(P,1),q=[P[1][0]+b[0]*18,P[1][1]+b[1]*18];s+=arcAt(P,1,24,PUR,5)+ptr(q[0],q[1],Math.min(P[1][0]+34,138),Math.min(P[1][1]+24,88),'？');}
    if(k==='dd'){const b=bis(P,2),q=[P[2][0]+b[0]*(ob?14:24),P[2][1]+b[1]*(ob?14:24)];s+=arcAt(P,2,ob?20:30,PUR,5)+ptr(q[0],q[1],P[2][0]+58,P[2][1]-(ob?24:4),'？');}
    return s;};
  ART['m6-iso-yao']=isoArt('yao');ART['m6-iso-di']=isoArt('di');ART['m6-iso-dj']=isoArt('dj');ART['m6-iso-dd']=isoArt('dd');
  ART['m6-iso2-dd']=isoArt('dd',true);ART['m6-iso2-di']=isoArt('di',true);
  /* B：p.75 做做看（六個三角形，標出邊長，單位公分） */
  const P75=[['ㄅ',[6,3,4],0,'#FFE08A'],['ㄆ',[2,4,4],0,'#F5B48A'],['ㄇ',[4,4,4],180,'#FFD08A'],['ㄈ',[5,4,4],0,'#FFE08A'],['ㄉ',[7,5,5],0,'#FFE08A'],['ㄊ',[3,3,3],15,'#F5B48A']];
  ART['m6-p75']=()=>{let s='';P75.forEach(([n,[c,b,a],rot,col],i)=>{const cx=-104+(i%3)*104,cy=i<3?-50:46;
      const P=fit(xf(bySide(c,b,a),{rot}),cx,cy+6,0,0,14);
      s+=tri(P,{fill:col,fs:13,sides:[c,a,b].map(String),sideC:BLUE})+T(n,cx-46,cy-34,16,PUR);});
    return s+T('（單位：公分）',150,96,11,'#56627C','end');};
  /* C：p.77 做做看①（甲乙丙丁） */
  ART['m6-p77']=()=>{const L=[['甲',byAng(70,70),0,{ticks:[0,1,1],ang:[null,null,'40°']}],['乙',byAng(30,30),0,{ticks:[0,1,1],ang:[null,null,'120°']}],['丙',byAng(45,45),180,{ticks:[0,1,1],right:2}],['丁',byAng(60,60),0,{ticks:[1,1,1]}]];
    let s='';L.forEach(([n,P0,rot,o],i)=>{const cx=i%2?80:-80,cy=i<2?-52:50;const P=fit(xf(P0,{rot}),cx,cy+4,124,88);
      s+=tri(P,{fill:'#FFE08A',fs:14,...o})+T(n,cx-68,cy-38,16,PUR);});return s;};
  /* C：p.77 做做看②（5 個三角形拼成正方形；標出每個三角形最大的角，直角畫直角記號） */
  const SQ=()=>{const k=44,o=-88,p=([x,y])=>[o+x*k,o+y*k];
    const TL=[0,0],TR=[4,0],BR=[4,4],BL=[0,4],Pp=[0,2],B=[2,4],X=[1.8,1.1];
    return [[[TL,X,Pp],'①','#B9A5E6'],[[TL,TR,X],'②','#6DC2B8'],[[Pp,BL,B],'③','#F2A9C0'],[[Pp,TR,B],'④','#EE8B86'],[[TR,BR,B],'⑤','#F7C77E']].map(([V,n,col])=>({P:V.map(p),n,col}));};
  ART['m6-sq']=()=>{let s='';SQ().forEach(({P,n,col})=>{const A=[0,1,2].map(i=>angAt(P,i)),mx=Math.max(...A);
      s+=poly(P,col,INK,2);
      A.forEach((a,i)=>{if(Math.abs(a-90)<.5)s+=rightMark(P,i,11);else if(a>mx-.5){const b=bis(P,i),d=a>90?22:n==='①'?33:30;s+=arcAt(P,i,11,RED,2)+T(`${Math.round(a)}°`,P[i][0]+b[0]*d,P[i][1]+b[1]*d,13,RED);}});
      if(n==='③')s+=[0,1].map(i=>{const m=mid(P[i],P[(i+1)%3]),u=unit(sub(P[(i+1)%3],P[i]));return line([m[0]-u[1]*5,m[1]+u[0]*5],[m[0]+u[1]*5,m[1]-u[0]*5],INK,2);}).join('');
      const c=cen(P),dc=n==='①'?[-8,-18]:n==='②'?[10,-8]:[0,0];s+=`<circle cx="${f1(c[0]+dc[0])}" cy="${f1(c[1]+dc[1])}" r="11" fill="#FFFFFF" fill-opacity=".85"/>`+T(n,c[0]+dc[0],c[1]+dc[1],15,INK);});
    return s;};
  /* E：哪一個和甲全等（標出邊長，單位公分） */
  ART['m6-cong']=()=>{const L=[['甲',bySide(4,3,5),0,'#FFE08A'],['乙',bySide(4,3,5),100,'#9FD3EA'],['丙',bySide(6,4.5,7.5),0,'#F7C6D9'],['丁',bySide(4,3,6),0,'#B7DC8F']];
    let s='';L.forEach(([n,P0,rot,col],i)=>{const cx=i%2?80:-72,cy=i<2?-48:50;const P=fit(xf(P0,{rot}),cx,cy+6,0,0,14);
      const c=P0[1][0],b=dist(P0[0],P0[2]),a=dist(P0[1],P0[2]);
      s+=tri(P,{fill:col,fs:12,sides:[c,a,b].map(v=>String(+v.toFixed(1)))})+T(n,cx-70,cy-34,15,PUR);});
    return s+T('（單位：公分）',150,98,11,'#56627C','end');};
  /* E：拼圖的空白處 */
  ART['m6-puz']=()=>{const W=150,H=76,x0=-75,y0=-98,C=[0,y0+H/2],TL=[x0,y0],TR=[x0+W,y0],BR=[x0+W,y0+H],BL=[x0,y0+H];
    let s=poly([TL,TR,C],'#9FD3EA')+poly([TR,BR,C],'#F7C6D9')+poly([BR,BL,C],'#B7DC8F')+poly([BL,TL,C],'#FFFFFF',INK,2.5,' stroke-dasharray="6 5"')+T('？',x0+24,C[1],18,'#9AA6B8');
    const hole=[BL,TL,C],pc=[['A',xf(hole,{rot:90}),-100],['B',xf(hole,{rot:90,s:1.28}),0],['C',xf([[0,0],[76,0],[38,-48]]),100]];
    pc.forEach(([n,P,cx])=>{const Q=fit(P,cx,50,0,0,1);s+=poly(Q,'#FFE08A')+T(n,cen(Q)[0],cen(Q)[1]+6,16,PUR);});
    return s;};
  /* E：丁固定不動，甲、乙、丙要怎麼做才能疊上丁（頂點的顏色點幫忙對齊） */
  const MV=(rot,flip,n)=>()=>{const Q=byAng(42,72),D=fit(Q,82,10,0,0,112),M=fit(xf(Q,{rot,flip}),-82,10,0,0,112);
    return tri(M,{fill:'#FFE08A',label:n,fs:16})+dots(M)+tri(D,{fill:'#F5B48A',label:'丁',fs:16})+dots(D)+`<path d="M-14,-62 H10" stroke="#9AA6B8" stroke-width="4"/><path d="M10,-69 L22,-62 L10,-55Z" fill="#9AA6B8"/>`;};
  ART['m6-mv-a']=MV(0,false,'甲');ART['m6-mv-b']=MV(0,true,'乙');ART['m6-mv-c']=MV(-115,false,'丙');
  /* E：p.82 第 4 題，甲 ABC 和乙 DEF 能完全疊合 */
  ART['m6-82a']=()=>{const Q=byAng(24,38);return tri(fit(Q,-86,4,104,90),{fill:'#9FD3EA',names:['B','C','A'],label:'甲',labelDy:8,fs:16,nameOff:14})+tri(fit(Q,86,4,104,90),{fill:'#F7C6D9',names:['E','F','D'],label:'乙',labelDy:8,fs:16,nameOff:14});};
  /* E：p.82 第 5 題，丙 ABC 和丁 DEF 是全等三角形 */
  const P82=()=>({A:fit([[0,-6],[0,0],[8,0]],-90,4,0,0,12.5),B:fit([[10,0],[6.4,-4.8],[0,0]],70,10,0,0,12.5)});
  ART['m6-82b']=()=>{const {A,B}=P82();return tri(A,{fill:'#FFE08A',names:['A','B','C'],ang:['53°',null,'37°'],right:1,label:'丙',labelDx:-6,labelDy:8,fs:14})
    +tri(B,{fill:'#B7DC8F',names:['D','E','F'],sides:['6cm','8cm','10cm'],label:'丁',labelDy:6,fs:14});};
  /* F：p.83 第 1 題（五個三角形，標出角度） */
  ART['m6-83']=()=>{const L=[['①',byAng(60,60),0,{ang:['60°','60°','60°']},-100,-48],['②',byAng(90,30),0,{ang:[null,'30°','60°'],right:0},0,-48],['③',byAng(45,45),180,{ang:['45°','45°',null],right:2,ticks:[0,1,1]},100,-48],
      ['④',byAng(30,30),0,{ang:['30°','30°','120°']},-55,48],['⑤',byAng(65,65),-90,{ang:['65°','65°','50°']},65,48]];
    let s='';L.forEach(([n,P0,rot,o,cx,cy])=>{const P=fit(xf(P0,{rot}),cx,cy+6,n==='④'?130:92,n==='④'?62:80);s+=tri(P,{fill:'#E8DDFB',fs:11,...o})+T(n,cx-(n==='④'?72:48),cy-36,15,PUR);});
    return s;};
  /* F：p.84 第 5 題（甲 ABC、乙 DEF 全等；單位公分） */
  ART['m6-84']=()=>{const A=fit(byAng(40,35),-72,14,0,0,120),
      E=[12*Math.cos(45*RAD),-12*Math.sin(45*RAD)],D=[8*Math.cos(10*RAD),-8*Math.sin(10*RAD)],B=fit([[0,0],D,E],86,4,0,0,11);
    return tri(A,{fill:'#7FB2EA',names:['B','C','A'],ang:['40°',null,null],sides:['12','8',null],label:'甲',labelDy:4,fs:14})
      +tri(B,{fill:'#6DC2B8',names:['F','D','E'],ang:['35°',null,null],sides:[null,'7',null],label:'乙',labelDx:8,fs:14})+T('（單位：公分）',150,96,11,'#56627C','end');};
  /* 加分：長方形紙對摺，沿虛線剪下 */
  ART['m6-fold']=()=>`<rect x="-40" y="-70" width="80" height="130" fill="#F5B48A" stroke="${INK}" stroke-width="2.5"/><path d="M-40,-70 V60" stroke="${INK}" stroke-width="5"/>`
    +line([-40,-70],[40,60],INK,2.5,'7 5')+T('對摺的邊',-50,0,13,'#56627C','end')+T('沿著虛線剪',52,62,13,'#56627C','start')
    +`<g transform="translate(46,68) rotate(-30)"><circle cx="-6" cy="8" r="5" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="6" cy="8" r="5" fill="none" stroke="${INK}" stroke-width="2"/><path d="M-4,4 L4,-14 M4,4 L-4,-14" stroke="${INK}" stroke-width="2"/></g>`;

  /* ================= 題庫（題號固定，GROUPS 的順序就是「全部題目」的順序） ================= */
  const SIDE3=['正三角形','等腰三角形','三條邊都不一樣長的三角形'];
  const PARTS4=['腰','底邊','底角','頂角'];
  const ANG3=['銳角三角形','直角三角形','鈍角三角形'];
  const CN=['①','②','③','④','⑤'];
  const deg=a=>[{a:String(a),u:'度'}];
  const GROUPS=[
    {g:'A',name:'認識三角形',pages:'72',items:[
      num('A1','三角形有幾個頂點？',[{a:'3',u:'個'}],'72','看三角形圖上寫「頂點」的地方，數一數',{w:['2 個','4 個','6 個']}),
      num('A2','三角形有幾條邊？',[{a:'3',u:'條'}],'72','看三角形圖上寫「邊」的地方，數一數',{w:['2 條','4 條','6 條']}),
      num('A3','三角形有幾個角？',[{a:'3',u:'個'}],'72','看三角形圖上寫「角」的地方，數一數',{w:['2 個','4 個','1 個']}),
      pic('A4','m6-part-v','箭頭指的地方叫做什麼？',['頂點','邊','角'],'72','看三角形的圖，尖尖的點叫做什麼',{desc:'三角形，箭頭指著最上面的尖點'}),
      pic('A5','m6-part-s','箭頭指的這條線叫做什麼？',['邊','頂點','角'],'72','看三角形的圖，連接兩個頂點的線叫做什麼',{desc:'三角形，箭頭指著右邊那條線'}),
      pic('A6','m6-part-a','箭頭指的、畫了弧線的地方叫做什麼？',['角','邊','頂點'],'72','看三角形的圖，兩條邊夾住的地方叫做什麼',{desc:'三角形，左下角畫了弧線，箭頭指著弧線'}),
      multi('A7','課本舉例，生活中哪些東西應用了三角形的設計？',['盪鞦韆的架子','三明治','三角警示標誌'],['圓形的時鐘','正方形的窗戶'],'72','看第 1 題的三張照片'),
      num('A8','草地上有一朵花，用直線把點和點連接，把花圍起來，最少要用幾條直線？',[{a:'3',u:'條'}],'72','圍起來的形狀最少要有幾條邊',{art:'m6-flower',desc:'草地上有一朵花，花的四周有 6 個點',w:['2 條','4 條','6 條']})
    ]},
    {g:'B',name:'以邊分類',pages:'73～75',items:[
      num('B1','三角形最多有幾條邊一樣長？',[{a:'3',u:'條'}],'73','看第 1 題男生說的話',{w:['2 條','4 條','1 條']}),
      fill('B2','我們把 3 條邊都一樣長的三角形，叫做等邊三角形，也叫做（　）。',['正三角形','等腰三角形','直角三角形'],'73','讀粉紅色框的句子'),
      num('B3','正三角形的 3 個角各是幾度？',deg(60),'73','看男生說的話和下面粉紅色框',{w:['90 度','45 度','30 度']}),
      num('B4','老師用 12 公尺長的繩子，圍出一個正三角形的遊戲區，這個正三角形的每一條邊有多長？',[{a:'4',u:'公尺'}],'73','正三角形有 3 條一樣長的邊，12 公尺要平分成 3 份',
        {pre:{o:['12÷3','12×3','12－3','12÷4'],tip:'正三角形有 3 條一樣長的邊，把 12 公尺平分'},w:['36 公尺','9 公尺','3 公尺']}),
      pic('B5','m6-s555','這個三角形是哪一種？',SIDE3,'73','比一比三條邊的長度，3 條都一樣長嗎',{desc:'三角形，三條邊都是 5 公分'}),
      one('B6','有 2 條邊一樣長的三角形，叫做什麼？',['等腰三角形','正三角形','直角三角形'],'74','讀上面粉紅色框的句子'),
      pic('B7','m6-s466','這個三角形是哪一種？',[SIDE3[1],SIDE3[0],SIDE3[2]],'74','比一比三條邊的長度，有幾條一樣長',{desc:'三角形，三條邊是 4 公分、6 公分、6 公分'}),
      pic('B8','m6-s534','這個三角形是哪一種？',[SIDE3[2],SIDE3[0],SIDE3[1]],'74','比一比三條邊的長度，有沒有一樣長的邊',{desc:'三角形，三條邊是 3 公分、4 公分、5 公分'}),
      pic('B9','m6-iso-yao','這是等腰三角形，箭頭指的邊叫做什麼？',PARTS4,'74','看下面粉紅色框：兩條一樣長的邊叫做什麼',{desc:'等腰三角形（兩條一樣長的邊有小記號），箭頭指著左邊有記號的邊'}),
      pic('B10','m6-iso-di','這是等腰三角形，箭頭指的邊叫做什麼？',[PARTS4[1],PARTS4[0],PARTS4[2],PARTS4[3]],'74','看下面粉紅色框：另一條邊叫做什麼',{desc:'等腰三角形，箭頭指著下面沒有記號的邊'}),
      pic('B11','m6-iso-dj','這是等腰三角形，箭頭指的角叫做什麼？',[PARTS4[2],PARTS4[3],PARTS4[0],PARTS4[1]],'74','看下面粉紅色框：兩個一樣大的角叫做什麼',{desc:'等腰三角形，箭頭指著底邊右端的角'}),
      pic('B12','m6-iso-dd','這是等腰三角形，箭頭指的角叫做什麼？',[PARTS4[3],PARTS4[2],PARTS4[0],PARTS4[1]],'74','看下面粉紅色框：另一個角叫做什麼',{desc:'等腰三角形，箭頭指著最上面、兩條腰夾住的角'}),
      tf('B13','等腰三角形的兩個底角一樣大。',true,'74','看兩位小朋友用量角器和摺紙比的結果'),
      pic('B14','m6-p75','豆豆說：「只有ㄇ是正三角形。」他說得對嗎？',['不對','對'],'75','看每個三角形的三條邊，是不是只有ㄇ三條邊一樣長',{desc:'六個三角形：ㄅ 6、3、4；ㄆ 2、4、4；ㄇ 4、4、4；ㄈ 5、4、4；ㄉ 7、5、5；ㄊ 3、3、3（公分）',ex:'ㄊ的三條邊也一樣長，也是正三角形。'}),
      pic('B15','m6-p75','妮妮說：「ㄆ和ㄈ都是等腰三角形。」她說得對嗎？',['對','不對'],'75','看ㄆ和ㄈ，是不是都有 2 條邊一樣長',{desc:'同 B14 的六個三角形',ex:'ㄆ有兩條 4 公分、ㄈ有兩條 4 公分的邊，都是等腰三角形。'}),
      pic('B16','m6-p75','妙妙說：「ㄅ和ㄉ都是三條邊不一樣長的三角形。」她說得對嗎？',['不對','對'],'75','看ㄉ的三條邊，有沒有一樣長的',{desc:'同 B14 的六個三角形',ex:'ㄉ有兩條 5 公分的邊，是等腰三角形。'})
    ]},
    {g:'C',name:'以角分類',pages:'76～77',items:[
      one('C1','3 個角都是銳角的三角形，稱為什麼？',ANG3,'76','讀粉紅色框的句子'),
      fill('C2','有 1 個直角的三角形，稱為（　）。',[ANG3[1],ANG3[0],ANG3[2]],'76','讀粉紅色框的句子'),
      sort('C3','三角形的 3 個角是 70°、60°、50°，它是哪一種三角形？','70°、60°、50°',ANG3[0],ANG3,'76','看最大的角，比 90° 大、等於 90° 還是比 90° 小'),
      sort('C4','三角形的 3 個角是 90°、35°、55°，它是哪一種三角形？','90°、35°、55°',ANG3[1],ANG3,'76','有沒有一個角剛好是 90°'),
      sort('C5','三角形的 3 個角是 120°、35°、25°，它是哪一種三角形？','120°、35°、25°',ANG3[2],ANG3,'76','有沒有一個角比 90° 大'),
      sort('C6','三角形的 3 個角是 45°、45°、90°，它是哪一種三角形？','45°、45°、90°',ANG3[1],ANG3,'76','有沒有一個角剛好是 90°'),
      sort('C7','三角形的 3 個角是 100°、40°、40°，它是哪一種三角形？','100°、40°、40°',ANG3[2],ANG3,'76','有沒有一個角比 90° 大'),
      one('C8','正三角形是哪一種三角形？',ANG3,'76','正三角形的 3 個角都是 60 度，60 度是什麼角'),
      fill('C9','又是等腰三角形、又是直角三角形，我們稱它為（　）。',['等腰直角三角形','正三角形','鈍角三角形'],'77','讀粉紅色框的句子'),
      pic('C10','m6-p77','下面的三角形中，哪一個是等腰直角三角形？',['丙','甲','乙','丁'],'77','找有直角、又有 2 條邊一樣長的三角形',{desc:'甲：等腰三角形，頂角 40°；乙：等腰三角形，頂角 120°；丙：等腰三角形，有直角記號；丁：三條邊都一樣長'}),
      num('C11','下圖的正方形由 5 個三角形組成，銳角三角形有幾個？',[{a:'2',u:'個'}],'77','圖上標出每個三角形最大的角，比 90° 小的就是銳角三角形',{art:'m6-sq',desc:'正方形分成 ①～⑤：① 最大的角 63°、② 最大的角 122°、③ 有直角（兩股一樣長）、④ 最大的角 72°、⑤ 有直角',w:['1 個','3 個','4 個']}),
      num('C12','下圖的正方形由 5 個三角形組成，直角三角形有幾個？',[{a:'2',u:'個'}],'77','找有直角記號的三角形',{art:'m6-sq',desc:'同 C11',w:['1 個','3 個','0 個']}),
      pic('C13','m6-sq','下圖的正方形由 5 個三角形組成，哪一個是鈍角三角形？',['②',CN[0],CN[2],CN[3],CN[4]],'77','找最大的角比 90° 大的三角形',{desc:'同 C11'}),
      pic('C14','m6-sq','下圖的正方形由 5 個三角形組成，哪一個是等腰直角三角形？',['③',CN[0],CN[1],CN[3],CN[4]],'77','找有直角、兩條邊又一樣長（有小記號）的三角形',{desc:'同 C11'})
    ]},
    {g:'D',name:'繪製三角形',pages:'78～79',items:[
      order('D1','怎麼畫出一個直角三角形？照順序排',['用直尺畫出一條邊','把直尺的刻度和直角的一邊重疊後，畫出另一條邊','用直尺連接成直角三角形，再做上直角記號'],'78','看第 1 題的三張圖'),
      num('D2','畫直角三角形，也可以用量角器先畫出直角。要量出幾度？',deg(90),'78','直角是幾度',{w:['60 度','180 度','45 度']}),
      order('D3','怎麼畫出腰是 7 公分的等腰三角形？照順序排',['畫出一條長 7 公分的邊','從一個頂點再畫出一條長 7 公分的邊','用直尺連接成等腰三角形'],'78','看第 2 題的三張圖'),
      one('D4','畫腰是 7 公分的等腰三角形，畫好第一條 7 公分的邊後，第二條邊要畫多長？',['7 公分','3.5 公分','14 公分'],'78','等腰三角形的兩條腰一樣長'),
      order('D5','怎麼畫出邊長是 6 公分的正三角形？照順序排',['畫出一條長 6 公分的邊','用量角器量出 60° 的角','用直尺將 60° 角的另一邊畫出一條長 6 公分的邊','用直尺連接成正三角形'],'79','看第 3 題的四張圖'),
      num('D6','畫邊長 6 公分的正三角形，用量角器要量出幾度的角？',deg(60),'79','看第 3 題的第 2 張圖',{w:['90 度','30 度','45 度']}),
      one('D7','畫「邊長是 2 公分」的正三角形，3 條邊各要畫多長？',['2 公分','6 公分','3 公分'],'79','看「做做看」，正三角形的 3 條邊一樣長'),
      tf('D8','畫好正三角形以後，可以用直尺或量角器檢查畫的是不是正三角形。',true,'79','讀第 3 題最下面那一句')
    ]},
    {g:'E',name:'全等圖形與全等三角形',pages:'80～82',items:[
      fill('E1','當兩個圖形能完全疊合時，它們的（　）和大小都相同，我們說這兩個圖形是全等圖形。',['形狀','顏色','位置'],'80','讀粉紅色框的句子'),
      tf('E2','兩個三角形形狀相同、大小不一樣，它們是全等三角形。',false,'80','讀粉紅色框：形狀和大小都要相同','全等圖形的形狀和大小都相同。'),
      pic('E3','m6-cong','哪一個三角形和甲全等？',['乙','丙','丁'],'80','比一比三條邊的長度，形狀和大小都要一樣',{desc:'甲：3、4、5 公分；乙：甲轉了一個方向，3、4、5 公分；丙：4.5、6、7.5 公分；丁：3、4、6 公分'}),
      pic('E4','m6-puz','拼圖的空白處，要放哪一塊才能剛好拼滿？',['A','B','C'],'80','找形狀和大小都和空白處一樣的那一塊',{desc:'長方形被兩條對角線分成 4 塊，左邊那塊是空白；A 是和空白處一樣的三角形轉了方向，B 是同樣形狀但比較大，C 是比較扁的三角形'}),
      pic('E5','m6-mv-a','丁固定不動，甲要怎麼做，才能和丁完全疊合？',['向右移動','翻過來，再向右移動','轉一轉，再移動'],'81','看第 3 題①，甲和丁的方向一樣嗎',{desc:'甲和丁形狀大小一樣、方向也一樣，甲在左邊'}),
      pic('E6','m6-mv-b','丁固定不動，乙要怎麼做，才能和丁完全疊合？',['翻過來，再向右移動','向右移動','轉一轉，再移動'],'81','看第 3 題②，乙向右移動能不能疊合',{desc:'乙和丁形狀大小一樣，但是左右相反'}),
      pic('E7','m6-mv-c','丁固定不動，丙要怎麼做，才能和丁完全疊合？',['轉一轉，再移動','向右移動','翻過來，再向右移動'],'81','看第 3 題③，丙的方向和丁不一樣',{desc:'丙和丁形狀大小一樣，但是丙轉了一個方向'}),
      fill('E8','當兩個三角形可以完全疊合時，我們稱它們為（　）。',['全等三角形','正三角形','等腰三角形'],'81','讀最下面粉紅色框的句子'),
      match('E9','把兩個全等三角形完全疊合時，下面各叫做什麼？配一配',[['互相疊合的頂點','對應頂點'],['互相疊合的邊','對應邊'],['互相疊合的角','對應角']],'82','讀第 4 題下面粉紅色框的句子'),
      pic('E10','m6-82a','甲三角形和乙三角形能完全疊合。點 B 的對應頂點是哪一個？',['點 E','點 D','點 F'],'82','看疊合後的圖，B 和哪一個頂點疊在一起',{desc:'甲 ABC 和乙 DEF 形狀、方向都一樣，A 在上、B 在左、C 在右；D 在上、E 在左、F 在右'}),
      pic('E11','m6-82a','甲三角形和乙三角形能完全疊合。邊 CA 的對應邊是哪一條？',['邊 FD','邊 DE','邊 EF'],'82','先找 C 和 A 的對應頂點',{desc:'同 E10'}),
      pic('E12','m6-82a','甲三角形和乙三角形能完全疊合。∠C 的對應角是哪一個？',['∠F','∠D','∠E'],'82','C 和哪一個頂點疊在一起',{desc:'同 E10'}),
      tf('E13','全等三角形的對應邊一樣長，對應角一樣大。',true,'82','讀中間粉紅色框的句子'),
      num('E14','丙三角形和丁三角形是全等三角形。∠D 是幾度？',deg(53),'82','∠D 的對應角是丙的哪一個角，對應角一樣大',{art:'m6-82b',desc:'丙 ABC：∠A＝53°、∠B 是直角、∠C＝37°；丁 DEF：DE＝6 cm、EF＝8 cm、FD＝10 cm',w:['37 度','90 度','63 度']}),
      num('E15','丙三角形和丁三角形是全等三角形。邊 AB 是幾公分？',[{a:'6',u:'公分'}],'82','邊 AB 的對應邊是丁的哪一條邊，對應邊一樣長',{art:'m6-82b',desc:'同 E14',w:['8 公分','10 公分','5 公分']})
    ]},
    {g:'F',name:'練習百分百（六）',pages:'83～84',items:[
      pic('F1','m6-83','哪一個是鈍角三角形？',['④',CN[0],CN[1],CN[2],CN[4]],'83','找有一個角比 90° 大的三角形',{desc:'①：60°、60°、60°；②：直角、30°、60°；③：直角、45°、45°（兩邊一樣長）；④：30°、30°、120°；⑤：65°、65°、50°'}),
      pic('F2','m6-83','哪兩個是銳角三角形？',['①和⑤','①和②','③和⑤','②和④'],'83','找 3 個角都比 90° 小的三角形',{desc:'同 F1'}),
      pic('F3','m6-83','哪一個是等腰直角三角形？',['③',CN[0],CN[1],CN[3],CN[4]],'83','找有直角、又有兩條邊一樣長的三角形',{desc:'同 F1'}),
      pic('F4','m6-iso2-dd','這是等腰三角形，箭頭指的角叫做什麼？',[PARTS4[3],PARTS4[2],PARTS4[0],PARTS4[1]],'83','兩條腰夾住的角叫做什麼',{desc:'扁扁的等腰三角形（兩條腰有小記號），箭頭指著最上面的角'}),
      pic('F5','m6-iso2-di','這是等腰三角形，箭頭指的邊叫做什麼？',[PARTS4[1],PARTS4[0],PARTS4[2],PARTS4[3]],'83','沒有小記號的那條邊叫做什麼',{desc:'扁扁的等腰三角形，箭頭指著下面沒有記號的邊'}),
      tf('F6','三角形有 3 個頂點、3 條邊和 3 個角。',true,'84','第 4 題①，想一想第 72 頁的三角形'),
      tf('F7','正三角形的三個角都是 50 度。',false,'84','第 4 題②，正三角形的角是幾度（第 73 頁）','正三角形的三個角都是 60 度。'),
      tf('F8','等腰直角三角形有一個角大於 90 度。',false,'84','第 4 題③，等腰直角三角形有一個直角','等腰直角三角形有一個角是 90 度，沒有大於 90 度的角。'),
      tf('F9','兩個全等圖形的形狀相同，大小也相同。',true,'84','第 4 題④，想一想第 80 頁的粉紅色框'),
      tf('F10','兩個全等三角形的對應角一樣大。',true,'84','第 4 題⑤，想一想第 82 頁的粉紅色框'),
      pic('F11','m6-84','甲和乙是全等三角形。點 A 的對應頂點是哪一個？',['點 D','點 E','點 F'],'84','40° 和 35° 的角先對好，剩下的頂點就是對應頂點',{desc:'甲 ABC：∠B＝40°、BC＝12、AC＝8；乙 DEF：∠F＝35°、ED＝7（單位公分）'}),
      num('F12','甲和乙是全等三角形。∠E 的對應角是哪一個？它是幾度？',deg(40),'84','∠E 的對應角是 ∠B，看圖上 ∠B 的度數',{art:'m6-84',desc:'同 F11',pre:{q:'先選出 ∠E 的對應角',o:['∠B','∠A','∠C'],tip:'甲的 40° 角和乙的 35° 角不是對應角，先找 35° 的對應角'},w:['35 度','105 度','90 度']}),
      num('F13','甲和乙是全等三角形。∠C 的對應角是哪一個？它是幾度？',deg(35),'84','∠C 的對應角是 ∠F，看圖上 ∠F 的度數',{art:'m6-84',desc:'同 F11',pre:{q:'先選出 ∠C 的對應角',o:['∠F','∠D','∠E'],tip:'B 對應 E，剩下 A、C 對應 D、F；∠F 是 35°，不是 40°'},w:['40 度','105 度','45 度']}),
      num('F14','甲和乙是全等三角形。邊 AB 的對應邊是哪一條？它的長度是幾公分？',[{a:'7',u:'公分'}],'84','邊 AB 的對應邊是邊 DE，看圖上 DE 的長度',{art:'m6-84',desc:'同 F11',pre:{q:'先選出邊 AB 的對應邊',o:['邊 DE','邊 DF','邊 EF'],tip:'A 對應 D、B 對應 E'},w:['8 公分','12 公分','6 公分']}),
      num('F15','甲和乙是全等三角形。邊 DF 的對應邊是哪一條？它的長度是幾公分？',[{a:'8',u:'公分'}],'84','邊 DF 的對應邊是邊 AC，看圖上 AC 的長度',{art:'m6-84',desc:'同 F11',pre:{q:'先選出邊 DF 的對應邊',o:['邊 AC','邊 AB','邊 BC'],tip:'D 對應 A、F 對應 C'},w:['7 公分','12 公分','9 公分']}),
      num('F16','甲和乙是全等三角形。乙三角形的周長是幾公分？',[{a:'27',u:'公分'}],'84','乙的三條邊和甲的三條邊一樣長：DE＝AB、DF＝AC、EF＝BC',{art:'m6-84',desc:'同 F11',pre:{o:['7＋8＋12','7＋12','8＋12','7×3'],tip:'周長是三條邊合起來，乙的三條邊是 7、8、12 公分'},w:['19 公分','20 公分','21 公分']})
    ]},
    {g:'G',name:'動動腦',pages:'75',bonus:true,items:[
      pic('G1','m6-fold','拿一張長方形紙對摺，再沿著虛線剪下。剪下的那一塊打開後，會是什麼三角形？',['等腰三角形','正三角形','三條邊都不一樣長的三角形'],'75','對摺後一起剪下的兩條邊，打開後會一樣長嗎',{desc:'長方形紙對摺，從對摺邊的上端斜斜剪到下面的角'}),
      one('G2','為什麼剪下的那一塊打開後是等腰三角形？',['對摺時兩邊疊在一起剪，剪出的兩條邊一樣長','因為紙是長方形','因為剪刀剪得很直'],'75','想一想對摺的時候，哪兩條邊是一起剪的')
    ]}
  ];

  /* ================= 互動關的小工具 ================= */
  let dragging=false;
  if(typeof stage!=='undefined')stage.addEventListener('touchmove',e=>{if(dragging)e.preventDefault();},{passive:false});
  const TX=(t,x,y,fs=24,col=INK,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" class="dq-t" style="font-size:${fs}px;fill:${col}">${t}</text>`;
  const brd=()=>`<rect x="24" y="60" width="752" height="374" rx="26" class="dq-board"/>`;
  /* 面板：一句提示＋按鈕 */
  const panel=(prompt,btns,cls='stack')=>{controls.innerHTML=`<div class="qbox"><p class="q-prompt">${prompt}</p><div class="answers ${cls}">${btns.map((b,i)=>`<button class="ans" data-i="${i}">${b}</button>`).join('')}</div></div>`;return [...controls.querySelectorAll('.ans')];};
  const nextBtn2=(text,fn)=>{const b=document.createElement('button');b.className='more wide';b.innerHTML=text+ICON_NEXT;b.onclick=()=>{unlockAudio();fn();};controls.appendChild(b);b.scrollIntoView({block:'nearest',behavior:'smooth'});};
  const on=h=>{stage.style.touchAction='none';
    stage.onpointerdown=e=>{h.down&&h.down(e);};
    stage.onpointermove=e=>{h.move&&h.move(e);};
    stage.onpointerup=stage.onpointercancel=e=>{dragging=false;h.up&&h.up(e);};
    stage.onclick=e=>{h.click&&h.click(e);};};
  const cap=e=>{dragging=true;try{stage.setPointerCapture(e.pointerId);}catch(_){}e.preventDefault();};
  /* 方格點：每格 40（＝1 公分），x 120～680、y 60～380 */
  const GX=k=>120+40*k,GY=k=>60+40*k;
  const gridDots=(bg='all')=>{let s=BG[bg]()+`<rect x="90" y="36" width="620" height="374" rx="20" fill="#FFFFFF" stroke="#D6E6F5" stroke-width="2"/>`;for(let i=0;i<=14;i++)for(let j=0;j<=8;j++)s+=`<circle cx="${GX(i)}" cy="${GY(j)}" r="3" fill="#B9CCE0"/>`;return s;};
  const snapG=p=>[GX(Math.max(0,Math.min(14,Math.round((p.x-120)/40)))),GY(Math.max(0,Math.min(8,Math.round((p.y-60)/40))))];
  const dot2=(a,b)=>a[0]*b[0]+a[1]*b[1];
  const isRight=(P,i)=>Math.abs(dot2(sub(P[(i+1)%3],P[i]),sub(P[(i+2)%3],P[i])))<1e-6;
  const sq=(a,b)=>{const d=sub(a,b);return Math.round(d[0]*d[0]+d[1]*d[1]);};

  /* ---------- 6-1 第 1 關：三角形在哪裡（點出三角形；再點頂點、邊、角） ---------- */
  function objSVG(k){switch(k){
    case 'sign':return `<rect x="-6" y="44" width="12" height="22" fill="#7C8594"/><path d="M0,-62 L64,48 L-64,48Z" fill="#E2483D" stroke="#B72A22" stroke-width="4" stroke-linejoin="round"/><path d="M0,-28 L34,30 L-34,30Z" fill="#FFF3C4"/><path d="M0,-10 V12" stroke="#E2483D" stroke-width="7" stroke-linecap="round"/><circle cy="22" r="3.5" fill="#E2483D"/>`;
    case 'sand':return `<path d="M-62,46 L62,46 L-62,-58Z" fill="#E9C98A" stroke="#A86B3C" stroke-width="4" stroke-linejoin="round"/><path d="M-52,36 L36,36 L-52,-38Z" fill="#FFF8EC"/><path d="M-52,22 L20,22" stroke="#E2483D" stroke-width="7"/><path d="M-52,8 L4,8" stroke="#7CCB4E" stroke-width="7"/>`;
    case 'flag':return `<rect x="-52" y="-66" width="8" height="132" rx="3" fill="#A86B3C"/><path d="M-44,-62 L64,-32 L-44,-2Z" fill="#3F86E6" stroke="#2156A8" stroke-width="4" stroke-linejoin="round"/>`;
    case 'clock':return `<circle r="58" fill="#FFFFFF" stroke="#3F9CC8" stroke-width="8"/><path d="M0,0 V-36 M0,0 L26,12" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>${[0,90,180,270].map(a=>`<circle cx="${f1(46*Math.sin(a*RAD))}" cy="${f1(-46*Math.cos(a*RAD))}" r="4" fill="${INK}"/>`).join('')}`;
    case 'win':return `<rect x="-56" y="-56" width="112" height="112" rx="6" fill="#CBEAFF" stroke="#A86B3C" stroke-width="8"/><path d="M0,-56 V56 M-56,0 H56" stroke="#A86B3C" stroke-width="6"/>`;
    case 'book':return `<rect x="-46" y="-60" width="92" height="120" rx="6" fill="#8A5CC9"/><rect x="-46" y="-60" width="14" height="120" fill="#6B43A8"/><rect x="-20" y="-36" width="52" height="16" rx="4" fill="#FFFFFF"/>`;
  }}
  function playFind(api){
    const L=[['sign',150,168],['clock',400,168],['sand',650,168],['book',150,334],['flag',400,334],['win',650,334]];
    const TRI={sign:'三角警示標誌！發生事故時放在適當位置，提醒其他車輛要小心。',sand:'三角形的三明治！',flag:'三角形的旗子！'};
    const got=new Set();let phase=1;
    const draw1=()=>{stage.innerHTML=BG['6-1']()+brd()+L.map(([k,x,y])=>`<g class="hit" data-k="${k}" transform="translate(${x},${y})"><rect x="-100" y="-80" width="200" height="160" rx="22" fill="${got.has(k)?'#DFF3E3':'#FFFFFF'}" fill-opacity="${got.has(k)?1:.01}"${got.has(k)?' stroke="#2F9E44" stroke-width="4"':''}/>${objSVG(k)}</g>`).join('')+DRILL.bookPill('72');};
    draw1();DRILL.setProg('點出 3 個三角形','0/3');
    tell('yellow','生活中有許多三角形的設計。點出 3 個三角形！');
    /* 第二段：大三角形，點頂點、邊、角 */
    const P=fit(byAng(56,64),430,272,420,236),ST=[['v','頂點'],['s','邊'],['a','角']],found={v:new Set(),s:new Set(),a:new Set()};let si=0;
    const draw2=()=>{let s=BG['6-1']()+brd()+tri(P,{fill:'#FFE89A',sw:4});
      found.s.forEach(i=>{const [m,n]=sideNorm(P,i);s+=line(P[i],P[(i+1)%3],'#3F86E6',9)+TX('邊',m[0]+n[0]*30,m[1]+n[1]*30+9,24,BLUE);});
      found.a.forEach(i=>{const b=bis(P,i);s+=arcAt(P,i,40,'#E2483D',6)+TX('角',P[i][0]+b[0]*66,P[i][1]+b[1]*66+9,24,RED);});
      found.v.forEach(i=>{const d=unit(sub(P[i],cen(P)));s+=`<circle cx="${f1(P[i][0])}" cy="${f1(P[i][1])}" r="11" fill="${PUR}"/>`+TX('頂點',P[i][0]+d[0]*44,P[i][1]+d[1]*30+9,24,PUR);});
      const st=ST[si];
      if(st)for(let i=0;i<3;i++){
        if(st[0]==='v'&&!found.v.has(i))s+=`<circle class="hit" data-part="v${i}" cx="${f1(P[i][0])}" cy="${f1(P[i][1])}" r="36" fill="#FFFFFF" fill-opacity=".01"/>`;
        if(st[0]==='s'&&!found.s.has(i))s+=`<path class="hit" data-part="s${i}" d="M${f1(P[i][0])},${f1(P[i][1])} L${f1(P[(i+1)%3][0])},${f1(P[(i+1)%3][1])}" stroke="#FFFFFF" stroke-opacity=".01" stroke-width="46"/>`;
        if(st[0]==='a'&&!found.a.has(i)){const b=bis(P,i);s+=`<circle class="hit" data-part="a${i}" cx="${f1(P[i][0]+b[0]*58)}" cy="${f1(P[i][1]+b[1]*58)}" r="38" fill="#FFFFFF" fill-opacity=".01"/>`;}
      }
      s+=TX(st?`點出 3 個${st[1]}`:'3 個頂點、3 條邊、3 個角',56,108,26,INK,'start')+DRILL.bookPill('72');
      stage.innerHTML=s;};
    const startParts=()=>{phase=2;draw2();DRILL.setProg('點出 3 個頂點','0/3');tell('blue','三角形有幾個頂點？點出來數一數！');};
    on({click:e=>{
      if(phase===1){const g=e.target.closest('[data-k]');if(!g)return;const k=g.dataset.k;
        if(!TRI[k]){sfx.bad();tell('red','這個不是三角形。三角形有 3 條直直的邊、3 個尖尖的角。');return;}
        if(got.has(k))return;got.add(k);sfx.good();draw1();DRILL.setProg('點出 3 個三角形',`${got.size}/3`);tell(pick(['blue','purple','white']),TRI[k]);
        if(got.size===3){phase=0;later(startParts,1400);}
        return;}
      if(phase===2){const g=e.target.closest('[data-part]');if(!g)return;const t=g.dataset.part[0],i=+g.dataset.part[1];
        found[t].add(i);sfx.good();
        if(found[t].size<3){draw2();DRILL.setProg(`點出 3 個${ST[si][1]}`,`${found[t].size}/3`);return;}
        si++;draw2();
        if(si<3){DRILL.setProg(`點出 3 個${ST[si][1]}`,'0/3');tell(pick(['purple','white','wing']),`${ST[si-1][1]}有 3 個！再點出 3 個${ST[si][1]}。`);}
        else{phase=0;DRILL.setProg('點出頂點、邊、角','9/9');tell('yellow','三角形有 3 個頂點、3 條邊、3 個角！');api.done();}
      }}});
  }

  /* ---------- 6-1 第 2 關：量邊長（把尺拖到邊上，依三邊長分類） ---------- */
  function playRuler(api){
    const RD=[{s:[5,5,5],a:0},{s:[4,6,6],a:1},{s:[5,3,4],a:2}],NM=SIDE3,CM=40,DOCK={x:250,y:378,rot:0};
    const OK=['3 條邊都一樣長，是正三角形（也叫做等邊三角形）。','有 2 條邊一樣長，是等腰三角形。','3 條邊都不一樣長。'];
    let r=0,P,meas,ru,drag=null,busy=false,tok=0;
    const rulerSVG=()=>{let t='';for(let i=0;i<=70;i++){const x=i*4,h=i%10?(i%5?8:13):20;t+=`<path d="M${x},0 V${h}" stroke="${INK}" stroke-width="${i%10?1.2:2}"/>`;if(i%10===0)t+=`<text x="${x}" y="40" text-anchor="middle" class="dq-t" style="font-size:18px">${i/10}</text>`;}
      return `<g class="m6-ruler hit" transform="translate(${f1(ru.x)},${f1(ru.y)}) rotate(${f1(ru.rot)})"><rect x="-16" y="-10" width="312" height="64" fill="#FFFFFF" fill-opacity=".01"/><rect x="-12" y="0" width="304" height="48" rx="6" fill="#FFF3C4" fill-opacity=".93" stroke="#C9A227" stroke-width="2"/>${t}</g>`;};
    const setRu=()=>{const g=stage.querySelector('.m6-ruler');if(g)g.setAttribute('transform',`translate(${f1(ru.x)},${f1(ru.y)}) rotate(${f1(ru.rot)})`);};
    const draw=()=>{let s=BG['6-1']()+brd()+tri(P,{fill:'#9FD3EA',sw:4});
      meas.forEach((v,i)=>{if(v==null)return;const [m,n]=sideNorm(P,i),t=`${v} 公分`,off=14+Math.abs(n[0])*tw(t,24)/2+Math.abs(n[1])*12;s+=line(P[i],P[(i+1)%3],'#E2483D',6)+TX(t,m[0]+n[0]*off,m[1]+n[1]*off+8,24,RED);});
      for(let i=0;i<3;i++)if(meas[i]==null)s+=`<path class="hit" data-side="${i}" d="M${f1(P[i][0])},${f1(P[i][1])} L${f1(P[(i+1)%3][0])},${f1(P[(i+1)%3][1])}" stroke="#FFFFFF" stroke-opacity=".01" stroke-width="40"/>`;
      s+=TX(`第 ${r+1} 個三角形`,60,104,22,'#56627C','start')+rulerSVG()+DRILL.bookPill('73～74');stage.innerHTML=s;};
    const n3=()=>meas.filter(v=>v!=null).length;
    const setup=()=>{P=fit(bySide(...RD[r].s),400,212,0,0,CM);meas=[null,null,null];ru={...DOCK};busy=false;draw();controls.innerHTML='';
      DRILL.setProg('把尺拖到每一條邊旁邊，量一量',`第 ${r+1} 個：0/3`);
      tell(r?'ice':'yellow',r?'再量一個三角形！':'把下面的尺拖到三角形的邊旁邊放開，量一量每條邊有多長。（點一下邊也可以）');};
    const measure=i=>{busy=true;tok++;let a=P[i],b=P[(i+1)%3];const [,n]=sideNorm(P,i);let th=Math.atan2(b[1]-a[1],b[0]-a[0]);
      if(-Math.sin(th)*n[0]+Math.cos(th)*n[1]<0){[a,b]=[b,a];th=Math.atan2(b[1]-a[1],b[0]-a[0]);}
      const from={...ru};let d=th/RAD;while(d-from.rot>180)d-=360;while(d-from.rot<-180)d+=360;
      MATH.anim(600,f=>{ru={x:from.x+(a[0]-from.x)*f,y:from.y+(a[1]-from.y)*f,rot:from.rot+(d-from.rot)*f};setRu();},()=>{
        meas[i]=Math.round(dist(P[i],P[(i+1)%3])/CM);draw();sfx.good();
        busy=false;const my=++tok;later(()=>{if(my!==tok||drag)return;const f2={...ru};MATH.anim(450,f=>{if(my!==tok||drag)return;ru={x:f2.x+(DOCK.x-f2.x)*f,y:f2.y+(DOCK.y-f2.y)*f,rot:f2.rot*(1-f)};setRu();});},650);
        DRILL.setProg('把尺拖到每一條邊旁邊，量一量',`第 ${r+1} 個：${n3()}/3`);
        if(n3()<3){tell('blue',`這條邊長 ${meas[i]} 公分。`);return;}
        tell('yellow',`3 條邊是 ${meas.join('、')} 公分。這是哪一種三角形？`);
        const bs=panel('這是哪一種三角形？',NM);
        bs.forEach((bt,k)=>bt.onclick=()=>{
          if(k===RD[r].a){bt.classList.add('right');bs.forEach(x=>x.disabled=true);sfx.good();tell(pick(['purple','white','blue']),'答對了！'+OK[k]);
            if(r<RD.length-1)nextBtn2('下一個三角形',()=>{r++;setup();});else api.done();}
          else{bt.classList.add('wrong');bt.disabled=true;sfx.bad();tell('red','比一比三條邊：3 條都一樣長是正三角形，有 2 條一樣長是等腰三角形。');}
        });
      });};
    on({down:e=>{const g=e.target.closest('.m6-ruler');if(!g||busy||n3()===3)return;tok++;const p=svgPt(e);
          if(ru.rot!==0){ru={x:p.x-150,y:p.y-24,rot:0};setRu();}
          drag={dx:p.x-ru.x,dy:p.y-ru.y};cap(e);},
        move:e=>{if(!drag)return;const p=svgPt(e);ru.x=Math.max(-120,Math.min(620,p.x-drag.dx));ru.y=Math.max(40,Math.min(420,p.y-drag.dy));setRu();},
        up:()=>{if(!drag)return;drag=null;const c=[ru.x+140,ru.y+24];let best=-1,bd=150;
          for(let i=0;i<3;i++)if(meas[i]==null){const d=dist(c,mid(P[i],P[(i+1)%3]));if(d<bd){bd=d;best=i;}}
          if(best>=0)measure(best);else tell('ice','把尺拖到三角形一條邊的旁邊再放開。');},
        click:e=>{const g=e.target.closest('[data-side]');if(g&&!busy&&!drag)measure(+g.dataset.side);}});
    setup();
  }

  /* ---------- 6-1 第 3 關：等腰三角形的腰、底邊、底角、頂角；對摺看兩個底角 ---------- */
  function playIso(api){
    const P=fit(byAng(70,70),400,252,400,282);
    const ST=[{t:'s',ids:[1,2],nm:'腰',q:'點出兩條腰',bad:'腰是兩條一樣長的邊，找有小記號的邊。'},{t:'s',ids:[0],nm:'底邊',q:'點出底邊',bad:'底邊是另一條邊，下面沒有小記號的那一條。'},
      {t:'a',ids:[0,1],nm:'底角',q:'點出兩個底角',bad:'底角是底邊兩端的角，兩個一樣大。'},{t:'a',ids:[2],nm:'頂角',q:'點出頂角',bad:'頂角是兩條腰夾住的角，在最上面。'}];
    let si=0;const got={s:{},a:{}};let fold=false;
    const draw=(extra='')=>{let s=BG['6-1']()+brd()+tri(P,{fill:'#FFE89A',sw:4,ticks:[0,1,1],fs:22});
      Object.entries(got.s).forEach(([i,nm])=>{i=+i;const [m,n]=sideNorm(P,i);s+=line(P[i],P[(i+1)%3],nm==='腰'?'#3F86E6':'#2F9E44',8)+TX(nm,m[0]+n[0]*(i?44:34),m[1]+n[1]*34+9,26,nm==='腰'?BLUE:'#2F7D32');});
      Object.entries(got.a).forEach(([i,nm])=>{i=+i;const b=bis(P,i),d=i===2?104:62;s+=arcAt(P,i,i===2?46:36,'#E2483D',6)+TX(nm,P[i][0]+b[0]*d,P[i][1]+b[1]*d+9,24,RED);});
      if(si<ST.length){for(let i=0;i<3;i++){if(got.s[i]==null)s+=`<path class="hit" data-p="s${i}" d="M${f1(P[i][0])},${f1(P[i][1])} L${f1(P[(i+1)%3][0])},${f1(P[(i+1)%3][1])}" stroke="#FFFFFF" stroke-opacity=".01" stroke-width="44"/>`;}
        for(let i=0;i<3;i++){if(got.a[i]==null){const b=bis(P,i),d=i===2?64:46;s+=`<circle class="hit" data-p="a${i}" cx="${f1(P[i][0]+b[0]*d)}" cy="${f1(P[i][1]+b[1]*d)}" r="${i===2?30:32}" fill="#FFFFFF" fill-opacity=".01"/>`;}}}
      s+=TX(si<ST.length?ST[si].q:fold?'兩個底角完全重疊！':'按「對摺看看」',60,106,26,INK,'start')+extra+DRILL.bookPill('74');stage.innerHTML=s;};
    const prog=()=>{const st=ST[si];if(st)DRILL.setProg(st.q,`${Object.values(got[st.t]).filter(x=>x===st.nm).length}/${st.ids.length}`);};
    draw();prog();tell('purple','這是等腰三角形，有小記號的兩條邊一樣長。'+ST[0].q+'！');
    on({click:e=>{const g=e.target.closest('[data-p]');if(!g||si>=ST.length)return;const t=g.dataset.p[0],i=+g.dataset.p[1],st=ST[si];
      if(t!==st.t||!st.ids.includes(i)){sfx.bad();tell('red',st.bad);return;}
      got[t][i]=st.nm;sfx.good();
      const n=Object.values(got[t]).filter(x=>x===st.nm).length;
      if(n<st.ids.length){draw();prog();return;}
      si++;draw();
      if(si<ST.length){prog();tell(pick(['blue','white','wing']),`找到${st.nm}了！${ST[si].q}。`);return;}
      DRILL.setProg('對摺看看，兩個底角一樣大嗎？');tell('purple','兩條腰一樣長。把等腰三角形對摺，看看兩個底角！');
      const bs=panel('對摺看看，兩個底角會怎麼樣？',['對摺看看']);
      bs[0].onclick=()=>{bs[0].disabled=true;const ax=P[2][0],M=mid(P[0],P[1]),half=[P[2],M,P[1]];
        const g0=()=>`<g id="m6fold">${poly(half,'#F7A6CF',INK,3,' fill-opacity=".85"')}${arcAt([P[1],P[2],M],0,36,'#C03221',6)}</g>`;
        fold=true;draw(line(P[2],M,INK,2.5,'8 6')+g0());
        MATH.anim(1400,f=>{const s=1-2*f,el=document.getElementById('m6fold');if(el)el.setAttribute('transform',`translate(${f1(ax)},0) scale(${s.toFixed(3)},1) translate(${f1(-ax)},0)`);},()=>{
          sfx.good();tell('yellow','兩個底角完全重疊，所以等腰三角形的兩個底角一樣大！');DRILL.setProg('對摺看看','完成');api.done();});};
    }});
  }

  /* ---------- 6-1 第 4 關：量角分類（把三角形拖到籃子，或點籃子） ---------- */
  function playAngSort(api){
    const LIST=[[70,50],[90,35],[35,25],[60,60],[45,90],[40,40]];
    const kind=A=>A.some(a=>Math.abs(a-90)<.5)?1:A.some(a=>a>90)?2:0;
    const BX=[150,400,650];let k=0,off=[0,0],drag=null,busy=false;const sorted=[[],[],[]];
    const cur=()=>{const [l,r]=LIST[k];return {P:fit(byAng(l,r),400,170,330,170),A:[l,r,180-l-r]};};
    const draw=()=>{let s=BG['6-1']()+brd();
      BX.forEach((x,b)=>{s+=`<g class="hit m6-bin" data-b="${b}"><path d="M${x-112},304 H${x+112} L${x+100},428 H${x-100}Z" fill="#FFE8C2" stroke="#C08A50" stroke-width="3" stroke-linejoin="round"/><rect x="${x-118}" y="292" width="236" height="44" rx="12" fill="#C08A50"/>${TX(ANG3[b],x,323,24,'#FFFFFF')}`;
        sorted[b].forEach((A,j)=>{s+=tri(fit(byAng(A[0],A[1]),x-66+j*66,386,56,42),{fill:'#FFFFFF',sw:2});});s+='</g>';});
      if(k<LIST.length){const {P,A}=cur();s+=`<g class="m6-tri hit" transform="translate(${f1(off[0])},${f1(off[1])})"><rect x="200" y="76" width="400" height="200" fill="#FFFFFF" fill-opacity=".01"/>${tri(P,{fill:'#9FD3EA',sw:3,fs:22,ang:A.map(a=>a+'°'),right:A.map((a,i)=>a===90?i:-1).filter(i=>i>=0)})}</g>`;}
      s+=DRILL.bookPill('76');stage.innerHTML=s;};
    const back=()=>{const o=[...off];busy=true;MATH.anim(300,f=>{off=[o[0]*(1-f),o[1]*(1-f)];const g=stage.querySelector('.m6-tri');if(g)g.setAttribute('transform',`translate(${f1(off[0])},${f1(off[1])})`);},()=>{busy=false;});};
    const choose=b=>{if(busy||k>=LIST.length)return;const {A}=cur(),right=kind(A);
      if(b!==right){sfx.bad();tell('red','找最大的角：比 90° 大是鈍角三角形，剛好 90° 是直角三角形，3 個角都比 90° 小是銳角三角形。');back();return;}
      sfx.good();sorted[b].push(LIST[k]);const mx=Math.max(...A);
      tell(pick(['blue','purple','white','wing']),['答對了！3 個角都比 90° 小，是銳角三角形。','答對了！有 1 個直角，是直角三角形。',`答對了！有 1 個 ${mx}° 的鈍角，是鈍角三角形。`][b]);
      k++;off=[0,0];draw();DRILL.setProg('把三角形放進正確的籃子',`${k}/${LIST.length}`);
      if(k>=LIST.length){tell('yellow','全部分好了！看最大的角，就知道是哪一種三角形。');api.done();}};
    draw();DRILL.setProg('把三角形放進正確的籃子',`0/${LIST.length}`);
    tell('ice','看三角形的 3 個角，把它拖到正確的籃子（點籃子也可以）。');
    on({down:e=>{if(busy||!e.target.closest('.m6-tri'))return;const p=svgPt(e);drag={x:p.x-off[0],y:p.y-off[1]};cap(e);},
        move:e=>{if(!drag)return;const p=svgPt(e);off=[p.x-drag.x,p.y-drag.y];const g=stage.querySelector('.m6-tri');if(g)g.setAttribute('transform',`translate(${f1(off[0])},${f1(off[1])})`);},
        up:e=>{if(!drag)return;drag=null;const p=svgPt(e);if(p.y>285){const b=p.x<275?0:p.x<525?1:2;choose(b);}else back();},
        click:e=>{const g=e.target.closest('.m6-bin');if(g&&!drag)choose(+g.dataset.b);}});
  }

  /* ---------- 6-1 第 5 關：又是等腰又是直角（拖動頂點） ---------- */
  function playIsoRight(api){
    const L=[GX(4),GY(8)],R=[GX(10),GY(8)];let A=[GX(6),GY(3)],r=0,drag=false,fin=false;
    const TASK=['拖動紅點，變成直角三角形','再拖一拖，變成等腰直角三角形'];
    const P=()=>[L,R,A];
    const draw=()=>{const Q=P(),raw=[0,1,2].map(i=>angAt(Q,i)),ang=raw.map(Math.round),diff=180-ang.reduce((x,y)=>x+y,0);
      if(diff){const k=[0,1,2].sort((i,j)=>diff*((raw[j]-ang[j])-(raw[i]-ang[i])))[0];ang[k]+=diff;}
      const rt=[0,1,2].filter(i=>isRight(Q,i)),d=[sq(Q[0],Q[1]),sq(Q[1],Q[2]),sq(Q[2],Q[0])];
      const ticks=d.map((v,i)=>d.filter(x=>x===v).length>=2?1:0);
      let s=gridDots('6-1')+tri(Q,{fill:fin?'#B7E2B0':'#FFE89A',sw:4,fs:22,ang:ang.map((a,i)=>rt.includes(i)?null:a+'°'),right:rt,ticks,rk:20});
      rt.forEach(i=>{const b=bis(Q,i);s+=TX('90°',Q[i][0]+b[0]*52,Q[i][1]+b[1]*52+8,22,RED);});
      s+=`<circle cx="${L[0]}" cy="${L[1]}" r="7" fill="${INK}"/><circle cx="${R[0]}" cy="${R[1]}" r="7" fill="${INK}"/><g class="m6-apex hit"><circle cx="${A[0]}" cy="${A[1]}" r="38" fill="#FFFFFF" fill-opacity=".01"/><circle cx="${A[0]}" cy="${A[1]}" r="16" fill="#E2483D" stroke="#FFFFFF" stroke-width="4"/></g>`;
      stage.innerHTML=s+DRILL.bookPill('77');
      return {rt:rt.length>0,iso:ticks.some(Boolean)};};
    const check=()=>{const st=draw();
      if(r===0){if(st.rt){fin=true;draw();sfx.good();tell('blue','答對了！有 1 個直角，是直角三角形。');DRILL.setProg(TASK[0],'1/2');
          nextBtn2('下一題',()=>{r=1;fin=false;A=[GX(6),GY(2)];draw();controls.innerHTML='';DRILL.setProg(TASK[1],'1/2');tell('purple','又是等腰三角形、又是直角三角形，叫做等腰直角三角形。試試看！');});}
        else tell('red','還沒有直角喔！讓一個角變成 90°，看到直角記號就對了。');return;}
      if(st.rt&&st.iso){fin=true;draw();sfx.good();DRILL.setProg(TASK[1],'2/2');tell('yellow','答對了！有直角、兩條邊又一樣長，是等腰直角三角形。');api.done();}
      else if(st.rt)tell('red','已經是直角三角形了，再讓兩條邊一樣長（會出現小記號）。');
      else if(st.iso)tell('red','兩條邊一樣長了，再讓一個角變成 90°。');
      else tell('red','要有一個 90° 的角，還要有兩條邊一樣長。');};
    draw();DRILL.setProg(TASK[0],'0/2');tell('ice','拖動紅色的頂點，邊和角會跟著變。先變成直角三角形！');
    on({down:e=>{if(fin||!e.target.closest('.m6-apex'))return;drag=true;cap(e);},
        move:e=>{if(!drag)return;const p=svgPt(e),q=snapG(p);q[1]=Math.min(q[1],GY(7));if(q[0]!==A[0]||q[1]!==A[1]){A=q;draw();}},
        up:()=>{if(!drag)return;drag=false;check();}});
  }

  /* ---------- 6-2 第 1 關：在方格點上畫直角三角形 ---------- */
  function playDrawRight(api){
    const RD=[{A:[GX(3),GY(7)],B:[GX(9),GY(7)],C:[GX(6),GY(3)],len:3,q:'直角在 B，邊 BC 長 3 公分'},{A:[GX(10),GY(1)],B:[GX(10),GY(7)],C:[GX(5),GY(2)],len:4,q:'直角在 B，邊 BC 長 4 公分'}];
    let r=0,C,drag=false,fin=false;
    const draw=()=>{const {A,B,len}=RD[r],P=[A,B,C],ab=dist(B,C)/40,isR=isRight(P,1),lenT=Math.abs(ab-Math.round(ab))<1e-6?`${ab} 公分`:`約 ${ab.toFixed(1)} 公分`;
      let s=gridDots('6-2');
      if(fin)s+=tri(P,{fill:'#B7E2B0',sw:4,fs:22,right:1,rk:20,names:['A','B','C'],nameOff:26});
      else s+=line(A,B,INK,5)+line(B,C,'#3F86E6',4,'10 7')+line(C,A,'#3F86E6',4,'10 7')+(isR?rightMark(P,1,20,RED):arcAt(P,1,30,RED,3))+tri(P,{fill:'none',stroke:'none',names:['A','B','C'],fs:24,nameOff:26});
      const [m,n]=sideNorm(P,1);s+=TX(lenT,m[0]+n[0]*40,m[1]+n[1]*40+8,22,BLUE);
      const b=bis(P,1);s+=TX(`${Math.round(angAt(P,1))}°`,B[0]+b[0]*58,B[1]+b[1]*58+8,22,RED);
      s+=`<circle cx="${A[0]}" cy="${A[1]}" r="7" fill="${INK}"/><circle cx="${B[0]}" cy="${B[1]}" r="7" fill="${INK}"/><g class="m6-c hit"><circle cx="${C[0]}" cy="${C[1]}" r="38" fill="#FFFFFF" fill-opacity=".01"/><circle cx="${C[0]}" cy="${C[1]}" r="16" fill="#E2483D" stroke="#FFFFFF" stroke-width="4"/></g>`;
      stage.innerHTML=s+DRILL.bookPill('78');return {isR,ab};};
    const setup=()=>{C=[...RD[r].C];fin=false;draw();controls.innerHTML='';DRILL.setProg(`用邊 AB 畫直角三角形：${RD[r].q}`,`${r}/2`);
      tell(r?'ice':'yellow',`邊 AB 已經畫好了。拖動紅點 C，畫出${RD[r].q}的直角三角形。`);};
    const check=()=>{const {isR,ab}=draw(),L=RD[r].len;
      if(isR&&Math.abs(ab-L)<1e-6){fin=true;draw();sfx.good();DRILL.setProg(`用邊 AB 畫直角三角形：${RD[r].q}`,`${r+1}/2`);tell('blue','畫好了！B 是直角，再做上直角記號，就是直角三角形。');
        if(r<RD.length-1)nextBtn2('下一題',()=>{r++;setup();});else api.done();return;}
      if(!isR)tell('red',`∠B 現在是 ${Math.round(angAt([RD[r].A,RD[r].B,C],1))}°，還不是直角。讓 BC 和 AB 垂直。`);
      else tell('red',`B 已經是直角了！邊 BC 要 ${L} 公分，一格是 1 公分，數一數。`);};
    on({down:e=>{if(fin||!e.target.closest('.m6-c'))return;drag=true;cap(e);},
        move:e=>{if(!drag)return;const q=snapG(svgPt(e)),{A,B}=RD[r];if((q[0]===A[0]&&q[1]===A[1])||(q[0]===B[0]&&q[1]===B[1]))return;if(q[0]!==C[0]||q[1]!==C[1]){C=q;draw();}},
        up:()=>{if(!drag)return;drag=false;check();}});
    setup();
  }

  /* ---------- 6-2 第 2 關：照步驟畫正三角形、等腰三角形（按步驟，動畫畫出來） ---------- */
  function playSteps(api){
    const eqA=[400,370-240*Math.sin(60*RAD)],isoA=[250+280*Math.cos(50*RAD),370-280*Math.sin(50*RAD)];
    const RD=[{t:'畫邊長是 6 公分的正三角形',p:'79',steps:['畫出一條長 6 公分的邊','用量角器量出 60° 的角','沿著 60° 角的另一邊，畫出長 6 公分的邊','用直尺連接成正三角形'],L:[280,370],R:[520,370],A:eqA,eq:true},
      {t:'畫腰是 7 公分的等腰三角形',p:'78',steps:['畫出一條長 7 公分的邊','從一個頂點再畫出一條長 7 公分的邊','用直尺連接成等腰三角形'],L:[250,370],R:[530,370],A:isoA,eq:false}];
    let r=0,k=0,busy=false;
    const prot=(L,on2)=>{let s=`<path d="M${L[0]-110},${L[1]} A110,110 0 0 1 ${L[0]+110},${L[1]} Z" fill="#E2F5FD" fill-opacity=".85" stroke="#3F9CC8" stroke-width="2"/>`;
      for(let a=0;a<=180;a+=10){const c=Math.cos(a*RAD),si=Math.sin(a*RAD),h=a%30?8:14;s+=line([L[0]+c*110,L[1]-si*110],[L[0]+c*(110-h),L[1]-si*(110-h)],'#3F9CC8',1.6);}
      s+=TX('0',L[0]+96,L[1]-6,14,'#2C6F93')+`<circle cx="${L[0]}" cy="${L[1]}" r="4" fill="#3F9CC8"/>`;
      if(on2)s+=`<circle cx="${f1(L[0]+110*Math.cos(60*RAD))}" cy="${f1(L[1]-110*Math.sin(60*RAD))}" r="7" fill="#E2483D"/>`+line(L,[L[0]+300*Math.cos(60*RAD),L[1]-300*Math.sin(60*RAD)],'#E2483D',2,'6 6')+TX('60°',L[0]+70,L[1]-30,20,RED);
      return s;};
    /* 畫完前 n 步的樣子（第 n 步的線可以只畫到 f） */
    const scene=(n,f=1)=>{const d=RD[r],{L,R,A}=d;let s=MATH.paper()+TX(d.t,400,40,26)+DRILL.bookPill(d.p);
      const seg=(a,b,ff)=>line(a,[a[0]+(b[0]-a[0])*ff,a[1]+(b[1]-a[1])*ff],INK,5);
      const done=n>=d.steps.length&&f>=1;
      if(done)s+=tri([L,R,A],{fill:'#FFE89A',sw:5,fs:22,ang:d.eq?['60°','60°','60°']:null,sides:d.eq?['6 公分','6 公分','6 公分']:['7 公分',null,'7 公分'],ticks:d.eq?[1,1,1]:[1,0,1]});
      else{
        if(d.eq){if(n>=1)s+=seg(L,R,n===1?f:1)+(n>1||f>=1?TX('6 公分',400,402,22,BLUE):'');
          if(n===2||(n===3&&f<1))s+=prot(L,n>=3||(n===2&&f>=1));
          if(n>=3)s+=seg(L,A,n===3?f:1);if(n>=4)s+=seg(A,R,f);}
        else{if(n>=1)s+=seg(L,R,n===1?f:1)+(n>1||f>=1?TX('7 公分',390,402,22,BLUE):'');
          if(n>=2){const m=mid(L,A),u=unit(sub(A,L));s+=seg(L,A,n===2?f:1)+(n>2||f>=1?TX('7 公分',m[0]+u[1]*46,m[1]-u[0]*46+8,22,BLUE):'');}if(n>=3)s+=seg(A,R,f);}
      }
      stage.innerHTML=s;};
    const buttons=()=>{const d=RD[r],ord=shuffle(d.steps.map((t,i)=>i));
      controls.innerHTML=`<div class="qbox"><p class="q-prompt">下一步要做什麼？</p><div class="answers stack words">${ord.map(i=>`<button class="ans dq-left" data-i="${i}">${d.steps[i]}</button>`).join('')}</div></div>`;
      controls.querySelectorAll('.ans').forEach(b=>b.onclick=()=>{if(busy)return;const i=+b.dataset.i;
        if(i!==k){b.classList.add('wrong');restart(b,'wrong');sfx.bad();tell('red',k===0?'要先畫出第一條邊。':`第 ${k+1} 步不是這個。想一想：已經畫好了什麼？`);return;}
        b.disabled=true;b.classList.remove('wrong');b.classList.add('right');b.textContent=`${k+1}．${d.steps[i]}`;busy=true;k++;
        const last=k>=d.steps.length;
        MATH.anim(d.eq&&k===2?500:800,f=>scene(k,f),()=>{busy=false;scene(k);DRILL.setProg(d.t,`${k}/${d.steps.length}`);
          if(!last){tell(pick(['blue','white','wing']),'對！再按下一步。');return;}
          sfx.good();tell('yellow',d.eq?'畫好了！正三角形的 3 條邊都是 6 公分，3 個角都是 60°。':'畫好了！兩條腰都是 7 公分，是等腰三角形。');
          if(r<RD.length-1){controls.innerHTML='';nextBtn2('下一題',()=>{r++;setup();});}else api.done();});});};
    const setup=()=>{k=0;busy=false;scene(0);buttons();DRILL.setProg(RD[r].t,`0/${RD[r].steps.length}`);
      tell(r?'ice':'purple',r?'這次畫腰是 7 公分的等腰三角形。照順序按步驟！':'照課本的步驟，一步一步按，看看正三角形怎麼畫出來。');};
    on({});setup();
  }

  /* ---------- 6-2 第 3 關：疊疊看（拖動、轉一轉、翻過來，把甲疊到乙上） ---------- */
  function playOverlap(api){
    const Q=xf(byAng(38,72),{s:210});
    const RD=[{rot:0,flip:false,say:'甲和乙的方向一樣，把甲拖過去疊疊看！'},{rot:0,flip:true,say:'這次乙是反過來的。拖過去以前，可以按「翻過來」。'},{rot:90,flip:false,say:'這次乙轉了一個方向。按「轉一轉」，再拖過去。'}];
    let r=0,S,drag=null,busy=false,fin=false;const TG=[565,240];
    const ap=(st,p)=>{const x=(st.flip?-1:1)*p[0],y=p[1],c=Math.cos(st.rot*RAD),s=Math.sin(st.rot*RAD);return [st.x+x*c-y*s,st.y+x*s+y*c];};
    const tf_=st=>`translate(${f1(st.x)},${f1(st.y)}) rotate(${f1(st.rot)}) scale(${(st.fx??(st.flip?-1:1)).toFixed(3)},1)`;
    const draw=()=>{const T={x:TG[0],y:TG[1],...RD[r]},TP=Q.map(p=>ap(T,p));
      let s=BG['6-2']()+brd()+poly(TP,fin?'#B7E2B0':'#FFFFFF',INK,3,' stroke-dasharray="10 7"')+dots(TP,8)+`<g style="pointer-events:none">${TX('乙',T.x,T.y+9,26,'#56627C')}</g>`;
      s+=`<g class="m6-jia hit" transform="${tf_(S)}">${poly(Q,'#FFC93C',INK,3,' fill-opacity=".8"')}${dots(Q,8)}</g><g id="m6jl" style="pointer-events:none">${TX('甲',S.x,S.y+9,26)}</g>`;
      stage.innerHTML=s+DRILL.bookPill('80～81');};
    const upd=()=>{const g=stage.querySelector('.m6-jia');if(g)g.setAttribute('transform',tf_(S));const l=stage.querySelector('#m6jl');if(l)l.innerHTML=TX('甲',S.x,S.y+9,26);};
    const same=()=>{const T={x:0,y:0,...RD[r]},J={x:0,y:0,rot:S.rot,flip:S.flip};return Q.every(p=>dist(ap(T,p),ap(J,p))<4);};
    const check=()=>{const close=dist([S.x,S.y],TG)<60;
      if(close&&same()){fin=true;S.x=TG[0];S.y=TG[1];draw();sfx.good();DRILL.setProg('把甲疊到乙上',`${r+1}/3`);
        tell(pick(['blue','purple','white']),'完全疊合了！甲和乙是全等三角形。');controls.querySelectorAll('button').forEach(b=>b.disabled=true);
        if(r<RD.length-1)nextBtn2('下一題',()=>{r++;setup();});else{tell('yellow','移動、翻過來、轉一轉，能完全疊合，就是全等三角形！');api.done();}
        return;}
      if(close)tell('red','方向不一樣，疊不起來。看看頂點的顏色，試試「轉一轉」或「翻過來」。');};
    const spin=(to,key)=>{if(busy||fin)return;busy=true;const a=S[key],b=to;MATH.anim(450,f=>{S[key]=a+(b-a)*f;if(key==='fx')S.fx=a+(b-a)*f;upd();},()=>{busy=false;if(key==='fx'){S.flip=!S.flip;delete S.fx;}upd();check();});};
    const setup=()=>{S={x:210,y:240,rot:0,flip:false};fin=false;busy=false;draw();
      controls.innerHTML=`<div class="qbox"><p class="q-prompt">拖動甲，疊到乙上</p><div class="answers two"><button class="ans" data-a="l">${ICON_CCW.replace('<svg ','<svg width="28" height="28" ')}向左轉</button><button class="ans" data-a="r">${ICON_CW.replace('<svg ','<svg width="28" height="28" ')}向右轉</button><button class="ans" data-a="f" style="grid-column:1/-1">翻過來</button></div></div>`;
      controls.querySelectorAll('.ans').forEach(b=>b.onclick=()=>{const a=b.dataset.a;sfx.click();
        if(a==='f'){S.fx=S.flip?-1:1;spin(S.flip?1:-1,'fx');}else spin(S.rot+(a==='r'?45:-45),'rot');});
      DRILL.setProg('把甲疊到乙上',`${r}/3`);tell(r?'ice':'purple',RD[r].say);};
    on({down:e=>{if(busy||fin||!e.target.closest('.m6-jia'))return;const p=svgPt(e);drag={x:p.x-S.x,y:p.y-S.y};cap(e);},
        move:e=>{if(!drag)return;const p=svgPt(e);S.x=Math.max(60,Math.min(740,p.x-drag.x));S.y=Math.max(90,Math.min(400,p.y-drag.y));upd();},
        up:()=>{if(!drag)return;drag=null;check();}});
    setup();
  }

  /* ---------- 6-2 第 4 關：對應頂點、對應邊、對應角 ---------- */
  function playCorr(api){
    const U=26,A=fit([[0,-6],[0,0],[8,0]],205,250,0,0,U),D=fit([[10,0],[6.4,-4.8],[0,0]],568,262,0,0,U);   /* 丙 A,B,C；丁 D,E,F */
    const NA=['A','B','C'],ND=['D','E','F'],COL=['#E2483D','#3F86E6','#2F9E44'];
    const pair={},fillD={},fillA={};let ph=0,qi=0,busy=false;
    const draw=(ghost='')=>{let s=BG['6-2']()+brd();
      s+=tri(A,{fill:'#FFE08A',sw:3,fs:22,names:NA,ang:['53°',null,'37°'],right:1,rk:18,sides:[fillA[0]||null,fillA[1]||null,null],label:'丙',labelDx:-12,labelDy:14,sideC:RED});
      s+=tri(D,{fill:'#B7DC8F',sw:3,fs:22,names:ND,sides:['6 公分','8 公分','10 公分'],ang:[fillD[0]||null,null,fillD[2]||null],angC:RED,label:'丁',labelDy:10});
      Object.entries(pair).forEach(([i,j])=>{s+=`<circle cx="${f1(A[i][0])}" cy="${f1(A[i][1])}" r="13" fill="none" stroke="${COL[i]}" stroke-width="5"/><circle cx="${f1(D[j][0])}" cy="${f1(D[j][1])}" r="13" fill="none" stroke="${COL[i]}" stroke-width="5"/>`;});
      if(ph===1)D.forEach((p,j)=>{s+=`<circle class="hit" data-v="${j}" cx="${f1(p[0])}" cy="${f1(p[1])}" r="38" fill="#FFFFFF" fill-opacity=".01"/>`;});
      stage.innerHTML=s+ghost+DRILL.bookPill('82');};
    /* 丙疊到丁：B→E，旋轉 θ */
    const th=Math.atan2(D[2][1]-D[1][1],D[2][0]-D[1][0])-Math.atan2(A[2][1]-A[1][1],A[2][0]-A[1][0]);
    const overlay=done=>{busy=true;const B=A[1],E=D[1];
      const g=f=>{const tx=B[0]+(E[0]-B[0])*f,ty=B[1]+(E[1]-B[1])*f;return `<g transform="translate(${f1(tx)},${f1(ty)}) rotate(${f1(th/RAD*f)}) translate(${f1(-B[0])},${f1(-B[1])})">${poly(A,'#FFE08A',INK,3,' fill-opacity=".75"')}${dots(A,9)}</g>`;};
      MATH.anim(1100,f=>draw(g(f)),()=>{later(()=>MATH.anim(800,f=>draw(g(1-f)),()=>{busy=false;draw();done&&done();}),1100);});};
    const QS=[['∠D 是幾度？',['53°','37°','90°'],()=>{fillD[0]='53°';},'∠D 的對應角是 ∠A，對應角一樣大。'],['∠F 是幾度？',['37°','53°','90°'],()=>{fillD[2]='37°';},'∠F 的對應角是 ∠C。'],
      ['邊 AB 是幾公分？',['6 公分','8 公分','10 公分'],()=>{fillA[0]='6 公分';},'邊 AB 的對應邊是邊 DE，對應邊一樣長。'],['邊 BC 是幾公分？',['8 公分','6 公分','10 公分'],()=>{fillA[1]='8 公分';},'邊 BC 的對應邊是邊 EF。']];
    const askNext=()=>{if(qi>=QS.length){tell('yellow','全等三角形的對應邊一樣長，對應角一樣大！');DRILL.setProg('找對應頂點，填角度和邊長','完成');api.done();return;}
      const [q,o,fn,ex]=QS[qi],ord=shuffle(o.map((t,i)=>i));DRILL.setProg(q,`${qi}/${QS.length}`);
      const bs=panel(q,ord.map(i=>o[i]),'two');tell('ice',q);
      bs.forEach((b,n)=>b.onclick=()=>{if(ord[n]===0){b.classList.add('right');bs.forEach(x=>x.disabled=true);sfx.good();fn();draw();tell(pick(['blue','purple','white']),'答對了！'+ex);qi++;later(askNext,1300);}
        else{b.classList.add('wrong');b.disabled=true;sfx.bad();tell('red',['先找對應頂點：D 對應 A，看 ∠A 是幾度。','F 對應 C，看 ∠C 是幾度。','A 對應 D、B 對應 E，看丁的邊 DE。','B 對應 E、C 對應 F，看丁的邊 EF。'][qi]);}});};
    const askV=()=>{const i=Object.keys(pair).length;if(i>=3){ph=2;draw();askNext();return;}
      DRILL.setProg(`點出 ${NA[i]} 的對應頂點（在丁上）`,`${i}/3`);tell('ice',`丙的 ${NA[i]} 疊到丁的哪一個頂點？點一點丁的頂點。`);};
    draw();DRILL.setProg('按「疊疊看」，看丙疊到丁上');tell('purple','丙和丁是全等三角形。先按「疊疊看」，看丙怎麼疊到丁上！');
    const b0=panel('丙疊到丁上，頂點會怎麼對齊？',['疊疊看']);
    b0[0].onclick=()=>{if(busy)return;b0[0].disabled=true;overlay(()=>{ph=1;draw();askV();
      const bs=panel('點丁的頂點；忘記了可以再疊一次',['再疊一次']);bs[0].onclick=()=>{if(busy||ph!==1)return;ph=0;overlay(()=>{ph=1;draw();});};});};
    on({click:e=>{if(ph!==1||busy)return;const g=e.target.closest('[data-v]');if(!g)return;const j=+g.dataset.v,i=Object.keys(pair).length;
      if(Object.values(pair).includes(j))return;
      if(j===i){pair[i]=j;sfx.good();draw();tell(pick(['blue','white','wing']),`對！${NA[i]} 的對應頂點是 ${ND[j]}。`);later(askV,700);}
      else{sfx.bad();tell('red',['A 是 53° 的角，旁邊是比較短的邊 AB。按「再疊一次」看看。','B 是直角，找丁的直角在哪裡。','C 是 37° 的角，是最小的角。'][i]);}}});
  }

  /* ================= 互動課程 ================= */
  const LESSONS={
    '6-1':{title:'認識與分類三角形',master:'三角形',pages:'72～77',who:'yellow',hello:'我是黃皮敏敏！一起來認識三角形，再用邊和角把三角形分類。',
      levels:[
        {label:'三角形在哪裡',p:'72',quizG:'A',play:playFind},
        {label:'量邊長',p:'73～74',quizG:'B',play:playRuler},
        {label:'等腰三角形',p:'74',play:playIso},
        {label:'量角分類',p:'76',quizG:'C',play:playAngSort},
        {label:'等腰直角',p:'77',play:playIsoRight},
        {label:'練習題',g:['A','B','C'],n:8,p:'72～77',intro:'用學到的來練習！答錯了就翻課本找一找。'}
      ],
      notes:[
        ['day','三角形（p.72）',['三角形有 3 個頂點、3 條邊、3 個角。','用直線把點和點連接把花圍起來，最少要用 3 條直線，圍起來是三角形。']],
        ['ice','以邊分類（p.73～74）',['3 條邊都一樣長的三角形，叫做等邊三角形，也叫做正三角形。','正三角形的 3 條邊一樣長，3 個角也一樣大，都是 60 度。','有 2 條邊一樣長的三角形，叫做等腰三角形。']],
        ['body','等腰三角形（p.74）',['兩條一樣長的邊叫做腰，另一條邊叫做底邊。','兩個一樣大的角叫做底角，另一個角叫做頂角。']],
        ['night','以角分類（p.76～77）',['3 個角都是銳角的三角形，稱為銳角三角形。','有 1 個直角的三角形，稱為直角三角形；有 1 個鈍角的三角形，稱為鈍角三角形。','又是等腰三角形、又是直角三角形，稱為等腰直角三角形。']]
      ]},
    '6-2':{title:'畫三角形與全等三角形',master:'全等',pages:'78～84',who:'purple',hello:'我是紫皮敏敏！這一課要畫三角形，再把三角形疊一疊，認識全等三角形。',
      levels:[
        {label:'畫直角三角形',p:'78',quizG:'D',play:playDrawRight},
        {label:'照步驟畫',p:'78～79',play:playSteps},
        {label:'疊疊看',p:'80～81',quizG:'E',play:playOverlap},
        {label:'對應頂點、邊、角',p:'82',play:playCorr},
        {label:'練習題',g:['D','E'],n:8,p:'78～82',intro:'畫三角形和全等三角形，來練習！'},
        {label:'練習百分百',g:'F',n:6,p:'83～84',intro:'課本的練習百分百，一起挑戰！'}
      ],
      notes:[
        ['day','畫三角形（p.78～79）',['直角三角形：畫一條邊 → 用直尺的直角畫另一條邊 → 連接，做上直角記號。','等腰三角形：畫一條腰 → 從一個頂點再畫一條一樣長的腰 → 連接。','正三角形：畫一條邊 → 量出 60° 的角 → 畫一樣長的邊 → 連接。']],
        ['ice','全等圖形（p.80）',['當兩個圖形能完全疊合時，它們的形狀和大小相同，我們說這兩個圖形是全等圖形。']],
        ['body','全等三角形（p.81）',['當兩個三角形可以完全疊合時，我們稱它們為全等三角形。','移動、翻過來、轉一轉以後能完全疊合，也是全等三角形。']],
        ['night','對應頂點、邊、角（p.82）',['互相疊合的頂點稱為對應頂點；互相疊合的邊稱為對應邊；互相疊合的角稱為對應角。','全等三角形的對應邊一樣長，對應角一樣大。']]
      ]}
  };

  /* ---------- 背景：上面一串三角旗 ---------- */
  const bunting=()=>{let s='<path d="M0,10 Q400,46 800,10" stroke="#8A6400" stroke-width="2" fill="none"/>';const C=['#E2483D','#FFC93C','#3F86E6','#2F9E44','#8A5CC9'];
    for(let i=0;i<16;i++){const x=25+i*50,y=10+36*(1-Math.pow((x-400)/400,2));s+=`<path d="M${x-14},${f1(y)} L${x+14},${f1(y)} L${x},${f1(y+24)}Z" fill="${C[i%5]}" opacity=".75"/>`;}return s;};
  const hill=(c1,c2)=>`<path d="M0,340 C180,300 360,330 520,310 C650,295 730,312 800,300 L800,450 L0,450Z" fill="${c1}"/><path d="M0,400 C220,372 450,410 800,380 L800,450 L0,450Z" fill="${c2}"/>`;
  const BG={
    '6-1':()=>`<rect width="800" height="450" fill="#EDE3FA"/>${bunting()}${hill('#C9B3E8','#A98AD6')}`,
    '6-2':()=>`<rect width="800" height="450" fill="#DFF3E3"/>${bunting()}${hill('#A9D08A','#79C05A')}`,
    all:()=>`<rect width="800" height="450" fill="#FFF3D6"/>${bunting()}${hill('#F5C98A','#C9B3E8')}`
  };

  const review=[
    'A7 錯誤選項「圓形的時鐘」「正方形的窗戶」是我加的（課本只有三張正確的照片）。',
    'A8 草地上的點我畫成 6 個（課本照片的點數看不太清楚），答案照課本概念「最少 3 條直線」。',
    'B5、B7、B8 看圖分類：三角形和邊長是我設計的（課本附件的三角形沒有標邊長）。',
    'B14～B16 p.75 做做看：課本ㄅ～ㄊ沒有標邊長、要孩子量，我改成標出邊長（ㄅ 6、3、4；ㄆ 2、4、4；ㄇ 4、4、4；ㄈ 5、4、4；ㄉ 7、5、5；ㄊ 3、3、3 公分）。三句話照課本，答案依我標的邊長：豆豆 ✗（ㄊ也是正三角形）、妮妮 ○、妙妙 ✗（ㄉ是等腰）。',
    'C3～C7 三個角的度數是我設計的。',
    'C10 p.77 做做看①：甲乙丙丁重新畫並標出角度、小記號，答案「丙」和課本圖看起來一致。',
    'C11～C14 p.77 正方形拼圖：課本沒有答案，我照照片重畫（① 銳角、② 鈍角、③ 等腰直角、④ 銳角、⑤ 直角），圖上標出每個三角形最大的角；請老師確認。',
    'D2、D4、D7：依課本步驟和 p.78 說明「也可以使用量角器先畫出直角」出的延伸題。',
    'E3、E4：課本 p.80 是吊飾和拼圖照片，改成我設計的三角形（E3 標邊長）和簡單拼圖。',
    'E5～E7：p.81 甲、乙、丙的圖重畫，頂點加了顏色點幫忙對齊。',
    'F1～F3 p.83 第 1 題：課本要孩子量，我改成標出角度（①60°×3、②直角30°60°、③等腰直角、④120°、⑤65°65°50°），答案依我標的角度。',
    'F4、F5 p.83 第 2 題：改成一次問一個部位的看圖選。',
    'F11～F15 p.84 第 5 題：課本只標 ∠B＝40°、∠F＝35°，∠C 的度數由「35° 的角在甲一定是 ∠C」推得；對應關係 A↔D、B↔E、C↔F（邊 AB＝DE＝7、AC＝DF＝8、BC＝EF＝12）。',
    'G1、G2 p.75 動動腦（加分題），答案是我判斷的。'
  ];

  return MATHUNIT.make({no:'六',name:'三角形',pages:'71～84',GROUPS,LESSONS,BG,review});
})();
