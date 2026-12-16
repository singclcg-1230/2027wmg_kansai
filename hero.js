/* 首頁圖：左右滑動切換 + 小動畫（由 build 合併） */
const ATLAS={"03":{"file":"fx-03.webp","sp":{"b2":[0,0,169,109,515,430],"b3":[171,0,166,106,686,466],"b4":[339,0,176,110,226,596]}},"04":{"file":"fx-04.webp","sp":{"c2":[0,0,89,27,259,19],"c3":[91,0,167,47,388,38],"c4":[260,0,39,13,585,66],"c6":[301,0,118,27,917,84],"c7":[421,0,74,19,1064,57]}},"06":{"file":"fx-06.webp","sp":{"ball":[0,0,32,33,633,301],"a1":[34,0,29,43,210,131],"a2":[65,0,29,43,229,117],"a3":[96,0,29,43,179,177],"a4":[127,0,29,43,96,184],"b1":[158,0,29,43,333,65],"b2":[189,0,29,43,380,85],"b3":[220,0,29,43,316,79],"b4":[251,0,29,43,288,93],"c0":[282,0,29,43,70,593],"c1":[313,0,29,43,137,620],"c2":[344,0,29,43,112,625],"c3":[375,0,29,43,156,633],"c4":[406,0,29,43,177,645],"c5":[437,0,29,43,204,662],"c6":[468,0,29,43,135,687],"c7":[499,0,29,43,253,685],"c8":[530,0,29,43,274,701],"d0":[561,0,29,43,925,29],"d1":[592,0,29,43,971,55],"d2":[623,0,29,43,995,82],"d3":[654,0,29,43,1047,33],"d4":[685,0,29,43,1102,55],"d5":[716,0,29,43,1047,96],"d6":[747,0,29,43,1142,93],"d7":[778,0,29,43,1246,137],"d8":[809,0,29,43,1292,148],"e0":[840,0,29,43,1223,562],"e1":[871,0,29,43,1154,589],"e2":[902,0,29,43,1117,607],"e3":[933,0,29,43,1066,635],"e4":[964,0,29,43,1047,644],"e5":[995,0,29,43,1001,667],"e6":[1026,0,29,43,1207,619],"e7":[1057,0,29,43,1260,640],"e8":[1088,0,29,43,973,677]}},"00":{"file":"fx-00.webp","sp":{"ball":[0,0,32,33,633,301]}},"05":{"file":"fx-05.webp","sp":{"p2":[0,0,18,35,590,501],"p3":[20,0,17,36,549,535]}},"10":{"file":"fx-10.webp","sp":{"h3":[0,0,21,43,912,439]}},"08":{"file":"fx-08.webp","sp":{"tl":[0,0,540,330,0,0],"tm":[542,0,270,270,530,0],"tr":[814,0,214,250,1130,220]}},"07":{"file":"fx-07.webp","sp":{"A":[0,0,35,41,355,90],"B":[37,0,35,41,259,175],"C":[74,0,37,41,155,335],"D":[113,0,33,39,152,391],"E":[148,0,31,37,107,408],"F":[181,0,31,37,219,366],"G":[214,0,27,33,275,320],"H":[243,0,29,35,178,89],"I":[274,0,27,33,127,111],"J":[303,0,29,35,124,188],"K":[334,0,29,35,184,163],"L":[365,0,27,33,62,214]}},"11":{"file":"fx-11.webp","sp":{"white":[0,0,224,125,822,45],"green":[226,0,232,121,714,173]}}};
/* ===== hero-fx.js : 每個景點的小動畫（座標皆以 1344×756 原圖為基準） ===== */
const FX = (function(){
const TAU = Math.PI*2, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,u)=>a+(b-a)*u;
const frac = v => v - Math.floor(v);
function rng(seed){ let s=seed>>>0; return ()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; }

/* ---------- 共用小工具 ---------- */
function star(ctx,x,y,s,a,col){            // 像素閃光 ✦
  if(a<=0.01) return; s*=1.25; const u=Math.max(1.6,s/4);
  ctx.save(); ctx.globalAlpha=Math.min(1,a); ctx.fillStyle=col||'#fff';
  ctx.fillRect(x-s,y-u/2,2*s,u); ctx.fillRect(x-u/2,y-s,u,2*s);
  ctx.globalAlpha=Math.min(1,a)*0.7; ctx.fillRect(x-u*1.6,y-u*1.6,u,u); ctx.fillRect(x+u*0.6,y-u*1.6,u,u);
  ctx.fillRect(x-u*1.6,y+u*0.6,u,u); ctx.fillRect(x+u*0.6,y+u*0.6,u,u); ctx.restore();
}
function twinkle(ctx,t,x,y,s,period,phase,col){
  const p=frac(t/period+phase); const a=Math.pow(Math.max(0,Math.sin(p*Math.PI)),3);
  star(ctx,x,y,s*(0.55+0.45*a),a,col);
}
function ripple(ctx,t,x,y,rx,period,phase,col,lw){
  const p=frac(t/period+phase), r=rx*(0.15+0.85*p);
  ctx.save(); ctx.globalAlpha=(1-p)*(p<0.1?p*10:1)*0.85; ctx.strokeStyle=col||'#fff'; ctx.lineWidth=(lw||3)*1.5;
  ctx.beginPath(); ctx.ellipse(x,y,r,r*0.45,0,0,TAU); ctx.stroke(); ctx.restore();
}
function gull(ctx,x,y,s,t,ph,col){
  const f=Math.sin(t*9+ph); ctx.save(); ctx.translate(x,y); ctx.lineCap='round'; ctx.lineJoin='round';
  for(let pass=0;pass<2;pass++){
    ctx.strokeStyle=pass?(col||'#fff'):'rgba(30,50,70,.35)'; ctx.lineWidth=pass?s*0.24:s*0.3;
    const o=pass?0:s*0.35, k=0.5+0.5*f;
    ctx.beginPath(); ctx.moveTo(-s,-f*s*0.55+o); ctx.quadraticCurveTo(-s*0.5,-s*0.6*k+o,0,o);
    ctx.quadraticCurveTo(s*0.5,-s*0.6*k+o,s,-f*s*0.55+o); ctx.stroke();
  }
  ctx.restore();
}
function person(ctx,x,y,u,t,ph,shirt,hair,face){      // 像素小人（腳底在 x,y）
  const st=Math.sin(t*9+ph), bob=Math.abs(st)*u*0.5;
  ctx.save(); ctx.translate(x,y-bob); ctx.fillStyle='rgba(30,40,50,.9)';
  ctx.fillRect(-2.7*u,-11.2*u,5.4*u,11.4*u);                       // 輪廓
  ctx.fillStyle=face||'#F5D0B0'; ctx.fillRect(-1.5*u,-10.6*u,3*u,3*u);
  ctx.fillStyle=hair||'#3a2a20'; ctx.fillRect(-1.6*u,-10.8*u,3.2*u,1.3*u);
  ctx.fillStyle=shirt; ctx.fillRect(-2*u,-7.6*u,4*u,4.2*u);
  ctx.fillStyle='#3d4a63'; ctx.fillRect(-1.6*u,-3.4*u+(st>0?0:0.5*u),1.4*u,3.2*u); ctx.fillRect(0.2*u,-3.4*u+(st>0?0.5*u:0),1.4*u,3.2*u);
  ctx.restore();
}
function pathOf(pts,closed,step){            // Catmull-Rom → 取樣折線
  const P=[],n=pts.length; const g=i=>pts[(i+n)%n];
  const lim=closed?n:n-1;
  for(let i=0;i<lim;i++){ const p0=closed?g(i-1):pts[Math.max(i-1,0)],p1=pts[i],p2=closed?g(i+1):pts[i+1],p3=closed?g(i+2):pts[Math.min(i+2,n-1)];
    for(let k=0;k<(step||12);k++){ const u=k/(step||12),u2=u*u,u3=u2*u;
      P.push([0.5*((2*p1[0])+(-p0[0]+p2[0])*u+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*u2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*u3),
              0.5*((2*p1[1])+(-p0[1]+p2[1])*u+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*u2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*u3)]); } }
  if(!closed) P.push(pts[n-1]);
  const L=[0]; for(let i=1;i<P.length;i++) L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
  return {P,L,len:L[L.length-1],closed};
}
function at(path,d){                 // 沿路徑 d 距離的點與方向
  let D=path.closed?((d%path.len)+path.len)%path.len:clamp(d,0,path.len), lo=0,hi=path.L.length-1;
  while(hi-lo>1){const m=(lo+hi)>>1; if(path.L[m]<=D) lo=m; else hi=m;}
  const a=path.P[lo],b=path.P[hi],seg=Math.max(path.L[hi]-path.L[lo],1e-6),u=(D-path.L[lo])/seg;
  return {x:lerp(a[0],b[0],u),y:lerp(a[1],b[1],u),dx:(b[0]-a[0])/seg,dy:(b[1]-a[1])/seg};
}
function spr(ctx,A,id,o){
  const r=A&&A.sp[id]; if(!r) return; o=o||{}; const [ax,ay,w,h,ox,oy]=r;
  ctx.save(); ctx.globalAlpha=o.al==null?1:o.al; const py=o.py||0;
  ctx.translate(ox+w/2+(o.dx||0),oy+h/2+(o.dy||0)+py); if(o.rot) ctx.rotate(o.rot);
  const sc=o.sc||1; ctx.scale(o.flip?-sc:sc,sc);
  ctx.drawImage(A.img,ax,ay,w,h,-w/2,-h/2-py,w,h); ctx.restore();
}
function silhouette(A,id){
  A.sil=A.sil||{}; if(A.sil[id]) return A.sil[id]; const r=A.sp[id]; const c=document.createElement('canvas'); c.width=r[2]; c.height=r[3];
  const x=c.getContext('2d'); x.drawImage(A.img,r[0],r[1],r[2],r[3],0,0,r[2],r[3]); x.globalCompositeOperation='source-in'; x.fillStyle='#16303f'; x.fillRect(0,0,r[2],r[3]);
  return (A.sil[id]=c);
}
function drops(ctx,t,x,yTop,yBase,n,spread,seed){
  const R=rng(seed);
  for(let i=0;i<n;i++){ const life=0.9+R()*0.5, ph=R(), vx=(R()-0.5)*spread, p=frac(t/life+ph);
    const h=yBase-yTop; const y=yBase-(4*h*p*(1-p)), px=x+vx*p;
    ctx.globalAlpha=0.9*(p<0.9?1:(1-p)*10); ctx.fillStyle=i%3?'#fff':'#bfeaff'; ctx.fillRect(px-1.8,y-1.8,3.6,3.6); }
  ctx.globalAlpha=1;
}
function drops2(ctx,t,x,yTop,yBase,n,spread,seed,sway,spd){
  const R=rng(seed);
  for(let i=0;i<n;i++){ const life=(2.6+R()*1.2)/(spd||1), ph=R(), vx=(R()-0.5)*spread, p=frac(t/life+ph);
    const h=yBase-yTop, y=yBase-(4*h*p*(1-p)), px=x+vx*p+Math.sin(t*0.8+seed)*(sway||0)*(1-p*0.4);
    ctx.globalAlpha=0.85*(p<0.9?1:(1-p)*10); ctx.fillStyle=i%3?'#fff':'#bfeaff'; ctx.fillRect(px-1.8,y-1.8,3.6,3.6); }
  ctx.globalAlpha=1;
}
function flash(ctx,t,x,y,per,off){ const tau=(t+off)%per, a=clamp(1-tau/0.3,0,1); if(a<=0) return;
  ctx.save(); ctx.globalCompositeOperation='lighter'; const g=ctx.createRadialGradient(x,y,0,x,y,34);
  g.addColorStop(0,`rgba(255,255,255,${0.95*a})`); g.addColorStop(1,'rgba(255,255,255,0)'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,34,0,TAU); ctx.fill(); ctx.restore();
  star(ctx,x,y,22*a+6,a,'#fff'); }
function fall(ctx,t,x,yTop,yBase,n,seed,sway){
  const R=rng(seed);
  for(let i=0;i<n;i++){ const life=1.5+R()*0.8, ph=R(), p=frac(t/life+ph), y=yTop+(yBase-yTop)*p*p, px=x+Math.sin(t*0.8+seed)*sway*p+(R()-0.5)*4;
    ctx.globalAlpha=0.9*(p<0.85?1:(1-p)/0.15); ctx.fillStyle=i%3?'#fff':'#bfeaff'; ctx.fillRect(px-1.8,y-1.8,3.6,7); }
  ctx.globalAlpha=1;
}
const hold=(t,period,a,b)=>{const p=t%period;return p>=a&&p<b};

/* ---------- 各景點 ---------- */
const S={};

// 00 總景點：Mikasa V300 排球沿路線一路彈跳、滾動，環繞各景點
S['00-kansai']=A=>{
  const route=pathOf([[150,215],[330,285],[545,245],[700,200],[810,135],[1000,235],[1250,270],[1190,420],[1110,520],[950,600],[700,590],[500,625],[320,520],[110,610],[230,440],[120,330]],true,14);
  const R=rng(7), glints=[]; for(let i=0;i<10;i++) glints.push([1120+R()*200,40+R()*200,R(),2.2+R()*2]);
  return (ctx,t)=>{
    const d=t*125, p=at(route,d), hop=Math.abs(Math.sin(t*4.6)), h=34*hop;
    ctx.save(); ctx.globalAlpha=0.3*(1-hop*0.5); ctx.fillStyle='#10303a'; ctx.beginPath(); ctx.ellipse(p.x,p.y+12,22-h*0.2,7,0,0,TAU); ctx.fill(); ctx.restore();
    spr(ctx,A,'ball',{dx:p.x-649,dy:p.y-h-317.5-6,sc:1.9,rot:d/16});
    glints.forEach(g=>twinkle(ctx,t,g[0],g[1],9,g[3],g[2],'#fff'));
  };
};

// 01 清水寺：一進來舞台就閃光，瀑布水柱只往下流
S['01-kiyomizu']=A=>{
  const fl=[[591,342,7,-0.05],[695,334,8.5,-3.0]];
  return (ctx,t)=>{
    fl.forEach(p=>flash(ctx,t,p[0],p[1],p[2],-p[3]));
    [473,500,527].forEach((x,i)=>fall(ctx,t,x,598+i*4,662,7,11+i,5));
    ripple(ctx,t,500,690,36,3.4,0,'#e6fbff',3);
  };
};

// 02 金閣寺：池面漣漪 + 金光閃爍
S['02-kinkakuji']=A=>{
  const rp=[[336,403,34],[578,565,40],[860,578,36],[444,598,30],[940,457,30],[405,505,30],[300,520,26]];
  const gl=[[762,72],[672,222],[806,269],[631,316],[720,250],[880,300]];
  return (ctx,t)=>{
    rp.forEach((p,i)=>{ ripple(ctx,t,p[0],p[1],p[2],4.2+i*0.35,i*0.23,'#e8fbff',3); });
    ctx.save(); ctx.globalAlpha=0.35; ctx.fillStyle='#fff';
    for(let i=0;i<9;i++){ const x=600+i*38+Math.sin(t*0.8+i)*10,y=525+((i*29)%150); ctx.fillRect(x,y,26+(i%3)*8,2.4); } ctx.restore();
    gl.forEach((p,i)=>twinkle(ctx,t,p[0],p[1],14,2.6+i*0.3,i*0.17,'#fff3b0'));
  };
};

// 03 近江八幡：小船輕輕搖、尾浪拖出
S['03-omihachiman']=A=>{
  const boats=[{id:'b2',cx:595,cy:492,h:-1,ph:0},{id:'b3',cx:770,cy:520,h:1,ph:1.8},{id:'b4',cx:312,cy:650,h:1,ph:3.1}];
  const ax=0.891, ay=-0.454;
  const gl=[[1000,150],[1080,100],[900,420],[420,560],[560,600],[1200,60],[1250,150],[700,440]];
  return (ctx,t)=>{
    boats.forEach(b=>{
      const hx=b.h*ax,hy=b.h*ay, sx=b.cx-hx*78, sy=b.cy-hy*78, px=-hy, py=hx;
      
      ripple(ctx,t,sx-hx*40,sy-hy*40,46,2.2,b.ph,'#f4ffff',3); ripple(ctx,t,sx-hx*40,sy-hy*40,46,2.2,b.ph+0.5,'#f4ffff',3);
      const k=Math.sin(t*0.9+b.ph);
      spr(ctx,A,b.id,{dx:hx*k*4,dy:hy*k*4+Math.sin(t*1.7+b.ph)*1.2,rot:Math.sin(t*1.3+b.ph)*0.01});
    });
    gl.forEach((g,i)=>twinkle(ctx,t,g[0],g[1],9,2.5+i*0.3,i*0.19,'#fff'));
  };
};

// 04 天橋立：白雲飄過 + 海鷗 + 水面閃光
S['04-amanohashidate']=A=>{
  const cl=[['c2',7,0],['c3',4,0],['c4',11,0],['c6',6,0],['c7',9,0],['c3',5,1],['c2',8,1],['c6',5,1]];
  const clones=[null,null,null,null,null,{dx0:420,dy:-8,sc:1.25},{dx0:-250,dy:22,sc:1.1},{dx0:-420,dy:-48,sc:1.15}];
  const gulls=[[0,.6,260,1],[1.7,.9,320,-1],[3.1,.5,215,1]];
  const R=rng(5), gl=[]; for(let i=0;i<16;i++) gl.push([80+R()*1100,200+R()*400,R(),2+R()*2.5]);
  return (ctx,t)=>{
    cl.forEach((c,i)=>{ const r=A&&A.sp[c[0]]; if(!r) return; const w=r[2],c2=clones[i]||{dx0:0,dy:0,sc:1}, W=1344+w*2+160;
      const x0=r[4]+c2.dx0, x=((x0+w+80+c[1]*t*1.0)%W+W)%W-w-80; spr(ctx,A,c[0],{dx:x-r[4],dy:c2.dy,sc:c2.sc,al:0.97}); });
    gl.forEach(g=>{ if(g[1]>560&&g[0]<560) return; twinkle(ctx,t,g[0],g[1],8,g[3],g[2],'#fff'); });
    gulls.forEach((g,i)=>{ const sp=40*g[3], y=g[2]+Math.sin(t*0.7+g[0])*14, x=((g[0]*200+t*sp)%1700+1700)%1700-180; gull(ctx,x,y,15,t,g[0],'#fff'); });
  };
};

// 05 和歌山城：金鯱閃爍、白鷺飛過、護城河漣漪、原圖遊客散步
S['05-wakayama-castle']=A=>{
  const eg=pathOf([[-80,560],[120,500],[330,610],[560,690],[820,640],[1100,540],[1420,500]],false,14);
  const sh=[[642,70],[715,50],[958,91],[407,110]];
  const rp=[[60,520,28],[360,712,32],[1290,480,28],[1000,690,26],[110,640,26]];
  const walkers=[['p2',140,14,0.33,0],['p3',110,-34,0.29,2.2]];
  return (ctx,t)=>{
    rp.forEach((p,i)=>ripple(ctx,t,p[0],p[1],p[2],3.8+i*0.4,i*0.27,'#f0fbff',3));
    sh.forEach((p,i)=>twinkle(ctx,t,p[0],p[1],15,2.4+i*0.25,i*0.3,'#fff0a0'));
    [[0,26],[0.55,0]].forEach((e,i)=>{ const d=((t*85+e[0]*1900)%(eg.len+400))-200; const p=at(eg,d);
      ctx.save(); ctx.globalAlpha=0.28; ctx.fillStyle='#10303a'; ctx.beginPath(); ctx.ellipse(p.x+14,p.y+58,14,5,0,0,TAU); ctx.fill(); ctx.restore();
      gull(ctx,p.x,p.y,22,t,i*2,'#fff'); });
    walkers.forEach(w=>{ const u=(1-Math.cos(t*w[3]+w[4]))/2, v=Math.sin(t*w[3]+w[4]); spr(ctx,A,w[0],{dx:w[1]*u,dy:w[2]*u-Math.abs(Math.sin(t*6+w[4]))*1.6,flip:v<0&&false}); });
  };
};

// 06 排球：球在兩邊場地之間來回，看台觀眾一起喝采
S['06-volleyball']=A=>{
  const HB=[585,385],HR=[780,372],LEG=1.5,PAUSE=0.2,CYC=2*(LEG+PAUSE),H=70;
  return (ctx,t)=>{
    const tt=(t+0.33*LEG)%CYC; let leg,u;
    if(tt<LEG){leg=0;u=tt/LEG;} else if(tt<LEG+PAUSE){leg=0;u=1;}
    else if(tt<2*LEG+PAUSE){leg=1;u=(tt-LEG-PAUSE)/LEG;} else {leg=1;u=1;}
    const from=leg?HR:HB,to=leg?HB:HR;
    const gx=lerp(from[0],to[0],u),gy=lerp(from[1],to[1],u),h=H*4*u*(1-u);
    ctx.save(); ctx.globalAlpha=0.28*(1-h/160); ctx.fillStyle='#4a2a10'; ctx.beginPath(); ctx.ellipse(gx,gy+16,15-h*0.05,6,0,0,TAU); ctx.fill(); ctx.restore();
    spr(ctx,A,'ball',{dx:gx-649,dy:gy-h-317.5,rot:t*7*(leg?-1:1)});
    const s1=tt-LEG; if(s1>0&&s1<0.35) star(ctx,HR[0],HR[1]-8,26*(1-s1/0.35)+6,1-s1/0.35,'#fff6c0');
    const s2=tt-(2*LEG+PAUSE); if(s2>0&&s2<0.35) star(ctx,HB[0],HB[1]-8,26*(1-s2/0.35)+6,1-s2/0.35,'#fff6c0');
    const ids=A?Object.keys(A.sp).filter(k=>k!=='ball'):[];
    ids.forEach((id,i)=>{ const ph=(tt-LEG+CYC+(i%9)*0.05)%(CYC/2), up=ph<0.9?Math.abs(Math.sin(ph/0.45*Math.PI)):0;
      spr(ctx,A,id,{dy:-10*up,rot:Math.sin(ph*14+i)*0.05*(ph<0.9?1:0)}); });
  };
};

// 07 勝尾寺：達摩輪流搖晃，其中一顆沿階梯滾下去；噴泉快一點
S['07-katsuoji']=A=>{
  const ids='ACDEFGHIJKL'.split(''), roll=pathOf([[276,195],[350,258],[432,338],[520,438]],false,14);
  return (ctx,t)=>{
    ids.forEach((id,i)=>{ const T=6.6, tau=((t-i*0.55)%T+T)%T, a=tau<2.6?0.17*Math.exp(-1.9*tau)*Math.sin(tau*9.5):0;
      const r=A&&A.sp[id]; if(!r) return; spr(ctx,A,id,{rot:a+Math.sin(t*0.9+i)*0.006,py:r[3]/2-3}); });
    const T=9, c=t%T; if(c<4.6&&A&&A.sp.B){ let u=c/4.5; u=Math.min(1,u); u=u*u*(1.4-0.4*u);
      const p=at(roll,u*roll.len), al=c<4.0?1:clamp(1-(c-4.0)/0.6,0,1);
      spr(ctx,A,'B',{dx:p.x-276,dy:p.y-195-Math.abs(Math.sin(u*roll.len/26))*5,rot:u*roll.len/16,al}); }
    drops2(ctx,t,1055,452,508,8,14,31,3,1.7); drops2(ctx,t,890,556,615,8,14,32,3,1.7);
    ripple(ctx,t,1055,516,44,2.6,0,'#ecfbff',3); ripple(ctx,t,890,622,46,2.6,0.4,'#ecfbff',3);
  };
};

// 09 道頓堀（夜晚）：固力果跑跑人慢慢發光，橋上遊客拍照閃光
S['09-dotonbori']=A=>{
  const ph=[[660,470,3.6,-0.1],[545,452,4.4,-1.3],[820,455,3.9,-2.2],[905,553,4.7,-0.7],[780,578,4.1,-3.0],[430,362,5,-1.8]];
  return (ctx,t)=>{
    const k=0.5-0.5*Math.cos(t*TAU/3.6);
    ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.shadowColor='rgba(255,255,255,.9)'; ctx.shadowBlur=30;
    ctx.fillStyle=`rgba(255,250,230,${0.04+0.2*k})`; ctx.fillRect(582,18,82,232); ctx.restore();
    ph.forEach(p=>flash(ctx,t,p[0],p[1],p[2],-p[3]));
  };
};

// 10 姬路城：燕子飛過、金鯱閃光、原圖遊客走動
S['10-himeji']=A=>{
  const rp=[[90,480,30],[350,699,30],[1250,340,30],[1300,620,28],[700,720,30]];
  const sh=[[733,60],[810,30]];
  return (ctx,t)=>{
    rp.forEach((p,i)=>ripple(ctx,t,p[0],p[1],p[2],3.8+i*0.4,i*0.27,'#f0fbff',3));
    sh.forEach((p,i)=>twinkle(ctx,t,p[0],p[1],14,2.5+i*0.3,i*0.4,'#fff0a0'));
    const u=(1-Math.cos(t*0.3))/2; spr(ctx,A,'h3',{dx:55*u,dy:85*u-Math.abs(Math.sin(t*6))*1.6});
    for(let i=0;i<3;i++){ const sp=70+i*14, x=((t*sp+i*520)%1800)-220, y=(90+i*150+Math.sin(t*0.9+i)*40); 
      ctx.save(); ctx.globalAlpha=0.22; ctx.fillStyle='#102a1a'; ctx.beginPath(); ctx.ellipse(x+20,y+70,12,4,0,0,TAU); ctx.fill(); ctx.restore(); gull(ctx,x,y,17,t,i*1.9,'#fff'); }
  };
};

// 10 關西機場：飛機起飛與降落
S['11-kix-airport']=A=>{
  const LINE=x=>88+0.32*(x-1100);
  const draw=(ctx,id,cx0,cy0,x,gy,lift,sc,rot,al)=>{
    const s=silhouette(A,id), r=A.sp[id];
    ctx.save(); ctx.globalAlpha=al*0.28*(1-0.4*Math.min(1,lift/260)); ctx.translate(x+lift*0.08,gy+14); ctx.scale(sc*(1+lift/900),sc*(1+lift/900)*0.7); ctx.drawImage(s,-r[2]/2,-r[3]/2); ctx.restore();
    spr(ctx,A,id,{dx:x-cx0,dy:gy-lift-cy0,sc,rot,al});
  };
  return (ctx,t)=>{
    if(!A) return; const T=14;
    const w=A.sp.white, g=A.sp.green, wc=[w[4]+w[2]/2,w[5]+w[3]/2], gc=[g[4]+g[2]/2,g[5]+g[3]/2];
    const tt=t%T;
    if(tt<4.6){ const u=tt/4.6, x=1330-1100*Math.pow(u,1.6), a=clamp((u-0.4)/0.6,0,1), lift=300*a*a, sc=0.85+a*1.1;
      draw(ctx,'white',wc[0],wc[1],x,LINE(x),lift,sc,-0.1*a,1); }
    else if(tt>=6.5&&tt<12.5){ const u=(tt-6.5)/6; let x,lift;
      if(u<0.45){ x=1650-520*(u/0.45); lift=250*Math.pow(1-u/0.45,2); }
      else { const v=(u-0.45)/0.55; x=1130-300*(1-Math.pow(1-v,2)); lift=0; }
      const sc=0.85+0.9*lift/250; draw(ctx,'green',gc[0],gc[1],x,LINE(x),lift,sc,-0.05*lift/250,1); }
    twinkle(ctx,t,1193,458,9,2.2,0,'#ff6a6a');
  };
};

// 08 大鳥神社：風吹過，樹葉輕輕搖
S['08-ootori']=A=>{
  return (ctx,t)=>{
    if(!A) return; const gust=0.65+0.35*Math.sin(t*0.45);
    ['tl','tm','tr'].forEach((id,n)=>{ const r=A.sp[id]; if(!r) return; const [ax,ay,w,h,ox,oy]=r;
      for(let y=0;y<h;y+=5){ const wy=1-0.45*(y/h), dx=4.2*gust*wy*Math.sin(t*1.25+(oy+y)*0.028+n*1.7)+1.2*Math.sin(t*2.3+y*0.09+n);
        ctx.drawImage(A.img,ax,ay+y,w,Math.min(5.6,h-y),ox+dx,oy+y,w,Math.min(5.6,h-y)); } });
  };
};

return {S,star,rng,TAU};
})();

/* ===== hero-engine.js : 左右滑動切換 + 每張圖的小動畫 ===== */
(function(){
const BASE = (window.HERO_BASE!=null ? window.HERO_BASE : 'images/hero/');
const SCENES = [
  ['00-kansai','關西'],['01-kiyomizu','清水寺'],['02-kinkakuji','金閣寺'],['03-omihachiman','近江八幡'],
  ['04-amanohashidate','天橋立'],['05-wakayama-castle','和歌山城'],['06-volleyball','排球比賽'],['07-katsuoji','勝尾寺'],
  ['08-ootori','大鳥神社'],['09-dotonbori','道頓堀'],['10-himeji','姬路城'],['11-kix-airport','關西機場']
];
const N = SCENES.length, MW = 1344, MH = 756;
const stage = document.getElementById('stage'); if(!stage) return;
const capEl = document.getElementById('cap'), hint = document.getElementById('hint');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const conn = navigator.connection || {};
const saver = !!(conn.saveData || /(^|-)2g$/.test(conn.effectiveType||''));
const mod = i => ((i % N) + N) % N;

/* --- 小動畫用的精靈圖（只有部分景點有，小檔、需要時才載） --- */
const atlasCache = {};
function getAtlas(k){
  const key = k.slice(0,2), meta = ATLAS[key]; if(!meta) return Promise.resolve(null);
  if(atlasCache[key]) return atlasCache[key];
  return (atlasCache[key] = new Promise(res=>{ const im = new Image(); im.onload=()=>res({sp:meta.sp,img:im}); im.onerror=()=>res(null); im.src = BASE + meta.file; }));
}

/* --- 三個欄位：前 / 目前 / 後 --- */
function makeSlot(){
  const el = document.createElement('div'); el.className = 'slide';
  const img = document.createElement('img'); img.draggable = false; img.decoding = 'async'; img.alt = '';
  const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden','true');
  el.append(img, cv); stage.insertBefore(el, hint);
  return {el,img,cv,ctx:cv.getContext('2d'),idx:-1,draw:null,ready:false};
}
const slots = [makeSlot(), makeSlot(), makeSlot()];     // [prev, cur, next]
let cur = 0, w = stage.clientWidth || 360, dpr = Math.min(2, window.devicePixelRatio || 1);

function srcset(k){ return `${BASE}${k}-720.webp 720w, ${BASE}${k}-1080.webp 1080w`; }
function sizeCanvas(s){ s.cv.width = Math.round(w*dpr); s.cv.height = Math.round(w*dpr*MH/MW); }
function paint(s,t){
  if(!s.draw) return; const c = s.ctx, k = s.cv.width/MW;
  c.setTransform(1,0,0,1,0,0); c.clearRect(0,0,s.cv.width,s.cv.height); c.setTransform(k,0,0,k,0,0);
  try{ s.draw(c,t); }catch(e){}
  if(s.taps){ for(const q of s.taps){ const a=(t-q.t0); if(a>0&&a<0.8){ for(let i=0;i<7;i++){ const ang=i/7*FX.TAU+q.r, d=a*130+8;
      FX.star(c,q.x+Math.cos(ang)*d,q.y+Math.sin(ang)*d*0.8,10*(1-a/0.8)+3,1-a/0.8,i%2?'#F6D27A':(i%3?'#fff':'#F2A497')); } } }
    s.taps = s.taps.filter(q=>t-q.t0<0.8); }
}
function assign(s,idx,eager){
  if(s.idx===idx && (s.img.getAttribute('src')||!eager)) return;
  s.idx = idx; s.draw = null; s.ready = false; s.taps = []; s.loaded = -1; s.img.onload = null;
  s.img.removeAttribute('srcset'); s.img.removeAttribute('src'); s.el.classList.remove('loading');
  const k = SCENES[idx][0]; s.el.dataset.k = k; sizeCanvas(s);
  s.ctx.clearRect(0,0,s.cv.width,s.cv.height);
  if(eager){ load(s); }
}
function load(s){
  if(s.loaded===s.idx) return; s.loaded = s.idx; const k = SCENES[s.idx][0], my = s.idx;
  s.el.classList.add('loading');
  s.img.sizes = '(max-width:540px) 100vw, 520px'; s.img.srcset = srcset(k); s.img.src = `${BASE}${k}-720.webp`;
  s.img.alt = SCENES[my][1];
  const done = ()=>{ if(s.idx!==my) return; s.el.classList.remove('loading'); getAtlas(k).then(A=>{ if(s.idx!==my) return; const mk = FX.S[k]; s.draw = mk ? mk(A) : null; s.ready = true; paint(s,0); }); };
  if(s.img.complete && s.img.naturalWidth) done(); else s.img.onload = done;
}
function layout(offset){ // offset in px (drag), 0 = rest
  slots[0].el.style.transform = `translate3d(${-w+offset}px,0,0)`;
  slots[1].el.style.transform = `translate3d(${offset}px,0,0)`;
  slots[2].el.style.transform = `translate3d(${w+offset}px,0,0)`;
}

/* --- 動畫迴圈（只動目前這張；離開畫面或分頁隱藏就停） --- */
let raf = 0, t0 = 0, last = 0, visible = true, dragging = false;
function frame(now){
  raf = 0; if(window.__heroPause||!visible || document.hidden || dragging || reduce) return;
  if(now-last >= 32){ last = now; paint(slots[1],(now-t0)/1000); }
  raf = requestAnimationFrame(frame);
}
function run(){ if(reduce) return; if(!raf && visible && !document.hidden){ raf = requestAnimationFrame(frame); } }
function restartClock(){ t0 = performance.now(); last = 0; }
document.addEventListener('visibilitychange',()=>{ if(!document.hidden) run(); });
if('IntersectionObserver' in window) new IntersectionObserver(e=>{ visible = e[0].isIntersecting; if(visible) run(); },{threshold:0.15}).observe(stage);

/* --- 切換 --- */
let todayTag = false;
function setCaption(){ if(capEl) capEl.textContent = (todayTag?'今日景點｜':'') + SCENES[cur][1]; }
function settle(dir){          // dir: +1 往下一張, -1 往上一張, 0 回彈
  stage.classList.add('anim'); dragging = false; if(dir) todayTag = false;
  layout(dir>0 ? -w : dir<0 ? w : 0);
  const end = ()=>{
    stage.classList.remove('anim');
    if(dir){ cur = mod(cur+dir);
      if(dir>0){ slots.push(slots.shift()); } else { slots.unshift(slots.pop()); }
      assign(slots[0],mod(cur-1),false); assign(slots[1],cur,true); assign(slots[2],mod(cur+1),false);
      slots.forEach(s=>{ s.el.classList.remove('cur'); }); slots[1].el.classList.add('cur');
      stage.dataset.on = SCENES[cur][0]; setCaption(); layout(0); restartClock(); paint(slots[1],0);
      idlePreload();
    }
    run();
  };
  if(reduce) { end(); } else setTimeout(end, 300);
}
function go(dir){ load(slots[dir>0?2:0]); settle(dir); }
let preTimer = 0;
function idlePreload(){ clearTimeout(preTimer); if(saver) return;
  preTimer = setTimeout(()=>{ if(slots[2].idx>=0) load(slots[2]); }, 1500); }

/* --- 手勢：左右滑動切換、輕點 = 下一張 + 星星 --- */
let sx=0, sy=0, st=0, pid=null, moved=false;
stage.addEventListener('pointerdown',e=>{ if(e.button>0) return; sx=e.clientX; sy=e.clientY; st=performance.now(); pid=e.pointerId; moved=false; });
stage.addEventListener('pointermove',e=>{
  if(pid!==e.pointerId) return; const dx=e.clientX-sx, dy=e.clientY-sy;
  if(!dragging){ if(Math.abs(dx)>10 && Math.abs(dx)>Math.abs(dy)*1.3){ dragging=true; moved=true; stage.setPointerCapture(pid); stage.classList.remove('anim');
      load(slots[0]); load(slots[2]); hideHint(); } else return; }
  const lim = w*0.98; layout(Math.max(-lim,Math.min(lim,dx)));
});
function end(e){
  if(pid!==e.pointerId) return; const dx=e.clientX-sx, dt=performance.now()-st; pid=null;
  if(dragging){ const v=Math.abs(dx)/Math.max(dt,1); if(Math.abs(dx)>w*0.2 || v>0.45) settle(dx<0?1:-1); else settle(0); return; }
  if(e.type==='pointerup' && Math.abs(dx)<10 && Math.abs(e.clientY-sy)<10 && dt<500){ tap(e); }
}
stage.addEventListener('pointerup',end); stage.addEventListener('pointercancel',e=>{ if(dragging){ pid=null; settle(0);} });
function tap(e){
  const r = stage.getBoundingClientRect(), s = slots[1];
  s.taps = (s.taps||[]); s.taps.push({x:(e.clientX-r.left)/r.width*MW, y:(e.clientY-r.top)/r.height*MH, t0:(performance.now()-t0)/1000, r:Math.random()*6});
  if(reduce){ paint(s,(performance.now()-t0)/1000); }
  hideHint(); setTimeout(()=>go(1), 420);
}
stage.addEventListener('keydown',e=>{ if(e.key==='ArrowRight'||e.key==='Enter'||e.key===' '){ e.preventDefault(); go(1); } else if(e.key==='ArrowLeft'){ e.preventDefault(); go(-1); } });
stage.tabIndex = 0; stage.setAttribute('role','button'); stage.setAttribute('aria-label','關西景點圖，左右滑動或點一下切換');
function hideHint(){ if(hint) hint.classList.add('off'); }
setTimeout(hideHint,5200);

addEventListener('resize',()=>{ w = stage.clientWidth; slots.forEach(s=>{ sizeCanvas(s); }); layout(0); slots.forEach(s=>{ if(s.ready) paint(s, s===slots[1]?(performance.now()-t0)/1000:0); }); });

/* --- 開始 --- */
assign(slots[0],mod(cur-1),false); assign(slots[1],cur,true); assign(slots[2],mod(cur+1),false);
slots[1].el.classList.add('cur'); stage.dataset.on = SCENES[cur][0]; setCaption(); layout(0); restartClock();
slots[1].img.addEventListener('load',()=>{ restartClock(); run(); idlePreload(); },{once:true});
run();
/* 供網站主程式呼叫：切到指定景點（日期頁會用到，today=true 時標題顯示「今日景點」） */
window.setHero = function(i,today){
  i = mod(i); todayTag = !!today;
  if(i===cur){ setCaption(); return; }
  cur = i; clearTimeout(preTimer);
  assign(slots[0],mod(cur-1),false); assign(slots[1],cur,true); assign(slots[2],mod(cur+1),false);
  slots.forEach(s=>s.el.classList.remove('cur')); slots[1].el.classList.add('cur');
  stage.dataset.on = SCENES[cur][0]; setCaption(); stage.classList.remove('anim'); layout(0); restartClock(); idlePreload(); run();
};
window.__hero = {go, slots, SCENES, paintAt:(i,t)=>{ const s=slots[1]; paint(s,t); }};
})();
