// 印刷物・素材のテクスチャ。絵の素材はオリジナルのパッケージ絵(art/*.webp)だけで、残りはここで描く。
import * as T from 'three';

export function surface(w,h,draw){
 const c=document.createElement('canvas');c.width=Math.round(w);c.height=Math.round(h);
 draw(c.getContext('2d'),c.width,c.height);return c
}
export function seeded(seed){return()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const JP='"Yu Gothic UI","Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP",Meiryo,sans-serif';

export const PACKS={
 light:{art:'crunch',en:'ORBIT CRUNCH',jp:'ほしつぶクランチ',main:'#3a160c',deep:'#220a05',hot:'#ffcf3d',ink:'#fff3d6',kind:'チョコレート菓子',net:'105g',
   note:'ざくざく食感の星つぶ入りチョコレートクランチ。',spec:['名称：準チョコレート菓子','内容量：105g','保存方法：直射日光、高温多湿を避けて保存']},
 standard:{art:'cookie',en:'HOSHIKUMA COOKIES',jp:'ほしくまクッキー',main:'#00a5f2',deep:'#0a3f9c',hot:'#ffe21a',ink:'#ffffff',kind:'焼菓子',net:'205g',
   note:'ほしくまと星のかたちの、さくさくバタークッキー。',spec:['名称：クッキー','内容量：30枚（205g）','保存方法：直射日光、高温多湿を避けて保存']},
 heavy:{art:'lamp',en:'LED MOON LAMP',jp:'おやすみムーンライト',main:'#1c1650',deep:'#0c0930',hot:'#ffe6b0',ink:'#ffffff',kind:'インテリアライト',net:'335g',
   note:'月のかたちのあかり。3段階の明るさで、おやすみの時間に。',spec:['品名：LEDライト','重量：約335g','電源：USB（5V）　材質：ABS・木']}
};

function text(c,s,x,y,font,fill,stroke,lw){
 c.font=font;c.lineJoin='round';
 if(stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.strokeText(s,x,y)}
 c.fillStyle=fill;c.fillText(s,x,y)
}
function barcode(c,x,y,w,h,seed){
 const r=seeded(seed);c.fillStyle='#fff';c.fillRect(x-6,y-5,w+12,h+18);c.fillStyle='#111';
 let u=x;while(u<x+w){const a=1+Math.floor(r()*3);c.fillRect(u,y,a,h);u+=a+1+Math.floor(r()*3)}
 c.font='bold 11px Arial';c.fillText('0 000000 000000',x+w*.12,y+h+11)
}
function fine(c,lines,x,y,w,size,fill='#2a2a2e',gap=1.42){
 c.font=`500 ${size}px ${JP}`;c.fillStyle=fill;let v=y;
 for(const line of lines){let row='';for(const ch of line){if(c.measureText(row+ch).width>w){c.fillText(row,x,v);v+=size*gap;row=''}row+=ch}c.fillText(row,x,v);v+=size*gap}
 return v
}
// 箱の6面（表は絵、ほかは同じ配色の側面・上面・裏面）
export function boxPrint(art,name,w,h,d,K=6){
 const p=PACKS[name],img=art[p.art];
 const grad=(c,W,H,a=p.main,b=p.deep)=>{const g=c.createLinearGradient(0,0,W*.3,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H)};
 const pic=(c,sx,sy,sw,sh,x,y,W,H)=>c.drawImage(img,sx*img.width,sy*img.height,sw*img.width,sh*img.height,x,y,W,H);
 const front=surface(w*K,h*K,(c,W,H)=>{c.drawImage(img,0,0,W,H);c.strokeStyle='#ffffff30';c.lineWidth=2;c.strokeRect(1,1,W-2,H-2)});
 const crop={light:[.02,.18,.98,.42],standard:[.06,.02,.9,.36],heavy:[.05,.13,.5,.4]}[name],scene={light:[.3,.5,.46,.44],standard:[.02,.34,.42,.62],heavy:[.52,.17,.4,.68]}[name];
 const top=surface(w*K,d*K,(c,W,H)=>{grad(c,W,H);const [a,b,s,t]=crop,kh=W*.8*(t*img.height)/(s*img.width),y=(H-kh)*.52;
   c.save();c.beginPath();c.roundRect(W*.1,y,W*.8,kh,kh*.18);c.clip();pic(c,a,b,s,t,W*.1,y,W*.8,kh);c.restore();
   c.strokeStyle='#0004';c.lineWidth=2;c.beginPath();c.moveTo(0,H*.06);c.lineTo(W,H*.06);c.stroke();c.beginPath();c.arc(W/2,H*.06,W*.045,0,Math.PI);c.stroke();
   c.fillStyle=p.hot;c.fillRect(0,H*.94,W,H*.06)});
 const side=n=>surface(d*K,h*K,(c,W,H)=>{grad(c,W,H);
   if(n){const [a,b,s,t]=scene,q=Math.min(s*img.width/W,t*img.height/(H*.74)),sw=W*q/img.width,sh=H*.74*q/img.height;pic(c,a+(s-sw)/2,b+(t-sh)/2,sw,sh,0,0,W,H*.74);
     const g=c.createLinearGradient(0,H*.5,0,H*.76);g.addColorStop(0,p.deep+'00');g.addColorStop(1,p.deep);c.fillStyle=g;c.fillRect(0,H*.5,W,H*.27);c.fillStyle=p.deep;c.fillRect(0,H*.735,W,H*.27);
     c.textAlign='center';text(c,p.jp,W/2,H*.86,`1000 ${W*(p.jp.length>9?.083:.1)}px ${JP}`,p.ink);text(c,p.en,W/2,H*.94,`800 ${W*.055}px Arial`,p.hot)}
   else{c.fillStyle='#fffdf6';c.beginPath();c.roundRect(W*.06,H*.07,W*.88,H*.86,W*.03);c.fill();c.textAlign='left';
     text(c,p.jp,W*.11,H*.2,`1000 ${W*(p.jp.length>9?.075:.088)}px ${JP}`,p.main);let y=fine(c,[p.note],W*.11,H*.29,W*.78,W*.042,'#333');
     c.strokeStyle='#444';c.lineWidth=1.5;const s=W*.036;p.spec.forEach((t,i)=>{c.strokeRect(W*.11,y+i*s*1.9,W*.78,s*1.9);text(c,t,W*.13,y+(i+.68)*s*1.9,`600 ${s}px ${JP}`,'#222')});
     fine(c,['アミューズメント専用景品（非売品）','この商品は架空のものです。'],W*.11,H*.8,W*.42,W*.032,'#555');barcode(c,W*.58,H*.72,W*.3,H*.13,name.length*31)}});
 const back=surface(w*K,h*K,(c,W,H)=>{grad(c,W,H);c.globalAlpha=.9;const [a,b,s,t]=scene;c.save();c.beginPath();c.roundRect(W*.05,H*.08,W*.4,H*.84,W*.03);c.clip();const q=Math.min(s*img.width/(W*.4),t*img.height/(H*.84));pic(c,a,b,W*.4*q/img.width,H*.84*q/img.height,W*.05,H*.08,W*.4,H*.84);c.restore();c.globalAlpha=1;
   text(c,p.jp,W*.5,H*.24,`1000 ${W*.052}px ${JP}`,p.ink);text(c,p.en,W*.5,H*.34,`800 ${W*.028}px Arial`,p.hot);fine(c,[p.note,...p.spec],W*.5,H*.46,W*.44,W*.025,p.ink,1.7);barcode(c,W*.72,H*.76,W*.2,H*.1,77)});
 const bottom=surface(w*K,d*K,(c,W,H)=>{c.fillStyle='#d9c9a6';c.fillRect(0,0,W,H);c.strokeStyle='#0003';c.lineWidth=2;c.beginPath();c.moveTo(0,H/2);c.lineTo(W,H/2);c.stroke()});
 return [side(1),side(0),top,bottom,front,back]
}

// ---- 凹凸・粗さマップ ----
export function normalFromHeight(n,strength,fn,repeat){
 const hgt=new Float32Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++)hgt[y*n+x]=fn(x/n,y/n);
 const d=new Uint8Array(n*n*4),at=(x,y)=>hgt[((y+n)%n)*n+(x+n)%n];
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=(at(x-1,y)-at(x+1,y))*strength,b=(at(x,y-1)-at(x,y+1))*strength,k=1/Math.hypot(a,b,1),i=(y*n+x)*4;
   d[i]=(a*k*.5+.5)*255;d[i+1]=(b*k*.5+.5)*255;d[i+2]=(k*.5+.5)*255;d[i+3]=255}
 const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;
 if(repeat)t.repeat.set(repeat,repeat);t.needsUpdate=true;return t
}
function tileNoise(cells,seed){
 const r=seeded(seed),g=Array.from({length:cells*cells},r),s=t=>t*t*(3-2*t);
 return (x,y)=>{x*=cells;y*=cells;const i=Math.floor(x),j=Math.floor(y),u=s(x-i),v=s(y-j),a=(p,q)=>g[((q%cells+cells)%cells)*cells+(p%cells+cells)%cells];
   return (a(i,j)*(1-u)+a(i+1,j)*u)*(1-v)+(a(i,j+1)*(1-u)+a(i+1,j+1)*u)*v}
}
export function canvasTex(c,{srgb=true,repeat,aniso=8}={}){
 const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=aniso;
 if(repeat){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(repeat[0],repeat[1])}return t
}
export function materialMaps(){
 const a=tileNoise(48,3),b=tileNoise(96,7),w1=tileNoise(3,21),w2=tileNoise(7,33),w3=tileNoise(19,5);
 const powder=normalFromHeight(256,1.1,(x,y)=>a(x,y)*.7+b(x,y)*.5);
 const laminate=normalFromHeight(256,7,(x,y)=>w1(x,y)*1.6+w2(x,y)*.42+w3(x,y)*.05);
 const streak=canvasTex(surface(256,256,(c,W,H)=>{const r=seeded(4);c.fillStyle='#8c8c8c';c.fillRect(0,0,W,H);for(let i=0;i<900;i++){const v=r()*255|0;c.fillStyle=`rgba(${v},${v},${v},.13)`;c.fillRect(r()*W-60,r()*H,40+r()*190,.6+r()*1.2)}}),{srgb:false,repeat:[1,1]});
 const smudge=canvasTex(surface(512,512,(c,W,H)=>{const r=seeded(11);c.fillStyle='#202020';c.fillRect(0,0,W,H);
   for(let i=0;i<46;i++){const x=r()*W,y=r()*H,q=14+r()*60,g=c.createRadialGradient(x,y,0,x,y,q);g.addColorStop(0,`rgba(255,255,255,${.05+r()*.09})`);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(x-q,y-q,q*2,q*2)}
   c.strokeStyle='rgba(255,255,255,.12)';for(let i=0;i<26;i++){c.lineWidth=2+r()*7;c.beginPath();const x=r()*W,y=r()*H;c.arc(x,y,30+r()*80,r()*6,r()*6+.9);c.stroke()}}),{srgb:false,repeat:[1,1]});
 // 遊び込まれた透明板の細かいすり傷
 const scratch=canvasTex(surface(1024,1024,(c,W,H)=>{const r=seeded(19);c.fillStyle='#4a4a4a';c.fillRect(0,0,W,H);
   for(let i=0;i<520;i++){c.strokeStyle=`rgba(255,255,255,${.05+r()*.3})`;c.lineWidth=.5+r()*.9;c.beginPath();const x=r()*W,y=r()*H,q=r()*6.3,l=8+r()*90;c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(q)*l*.5+r()*9,y+Math.sin(q)*l*.5+r()*9,x+Math.cos(q)*l,y+Math.sin(q)*l);c.stroke()}}),{srgb:false});
 return {powder,laminate,streak,smudge,scratch}
}

// ---- 筐体まわりの印刷物 ----
export function prints(art){
 const orbit=(c,x,y,s,fill='#fff',glow)=>{c.save();c.textAlign='center';if(glow){c.shadowColor=glow;c.shadowBlur=s*.35}text(c,'ORBIT',x,y,`italic 1000 ${s}px Arial Black,Arial`,fill);c.restore()};
 const marquee=surface(1536,240,(c,W,H)=>{const g=c.createLinearGradient(0,0,W,0);['#ffd400','#fff7c4','#ffffff','#fff7c4','#ff7fb4'].forEach((s,i)=>g.addColorStop([0,.24,.5,.76,1][i],s));c.fillStyle=g;c.fillRect(0,0,W,H);
   const r=seeded(8);for(let i=0;i<54;i++){const s=i%2?-1:1,x=s<0?r()*W*.24:W-r()*W*.24,y=r()*H,q=8+r()*18;c.fillStyle=['#ff5fa8','#26c6ff','#ffffff','#49dca0','#ff9a3b'][i%5]+'dd';c.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5+i,l=k%2?q*.45:q;c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l)}c.fill()}
   c.textAlign='center';text(c,'ひっかけて GET!',W/2,H*.62,`1000 118px ${JP}`,'#e8174f','#fff',22);text(c,'ORBIT  HOOK  CATCHER',W/2,H*.89,'900 36px Arial','#15275e')});
 const price=surface(420,560,(c,W,H)=>{c.fillStyle='#fff';c.beginPath();c.roundRect(0,0,W,H,30);c.fill();c.fillStyle='#ffe11f';c.beginPath();c.roundRect(12,12,W-24,H-24,22);c.fill();c.fillStyle='#e4163c';c.beginPath();c.roundRect(12,12,W-24,108,[22,22,0,0]);c.fill();
   c.textAlign='center';text(c,'プレイ料金',W/2,88,`1000 60px ${JP}`,'#fff');text(c,'1PLAY',W/2,190,'1000 44px Arial','#1b1747');text(c,'100',W*.43,300,'italic 1000 124px Arial Black,Arial','#e4163c','#fff',12);text(c,'円',W*.82,296,`1000 58px ${JP}`,'#1b1747');
   c.fillStyle='#e4163c';c.fillRect(40,326,W-80,5);text(c,'6PLAY',W/2,386,'1000 44px Arial','#1b1747');text(c,'500',W*.43,500,'italic 1000 124px Arial Black,Arial','#0b63d4','#fff',12);text(c,'円',W*.82,496,`1000 58px ${JP}`,'#1b1747')});
 // まるい「お一人様」シール
 const limit=surface(480,480,(c,W,H)=>{const R=W/2;c.translate(R,R);const disc=(r,f)=>{c.fillStyle=f;c.beginPath();c.arc(0,0,r,0,7);c.fill()};disc(R-2,'#fff');disc(R-12,'#e02a2a');disc(R-28,'#fff');disc(R-38,'#2447b4');c.save();c.beginPath();c.arc(0,0,R-38,0,7);c.clip();c.fillStyle='#fff';c.fillRect(-R,-62,W,W);c.restore();
   c.textAlign='center';text(c,'お願い',0,-96,`1000 74px ${JP}`,'#ffe21a');text(c,'お一人様',0,14,`1000 66px ${JP}`,'#1b2f86');text(c,'1日1個まで',0,104,`1000 72px ${JP}`,'#e02a2a');text(c,'台をゆらさないでね',0,156,`900 28px ${JP}`,'#1b2f86')});
 const pop=surface(720,460,(c,W,H)=>{c.translate(W/2,H/2);const spike=(R,q,col)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<44;i++){const a=i/44*Math.PI*2,k=i%2?q:1;c.lineTo(Math.cos(a)*R*1.5*k,Math.sin(a)*R*k)}c.fill()};
   spike(228,.87,'#fff');spike(215,.87,'#0b63d4');spike(190,.9,'#ffe93b');c.rotate(-.05);c.textAlign='center';text(c,'リングを引っかけて',0,-52,`1000 50px ${JP}`,'#1a1a52','#fff',10);text(c,'持ち上げろ!!',0,48,`1000 92px ${JP}`,'#e8123f','#fff',14);text(c,'板が上がれば景品ゲット',0,106,`900 32px ${JP}`,'#1a1a52')});
 const outlet=surface(1180,150,(c,W,H)=>{const g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,'#ff4c9f');g.addColorStop(1,'#ff8a3c');c.fillStyle=g;c.fillRect(0,0,W,H);c.textAlign='center';text(c,'▼ 景品取り出し口 ▼',W/2,H*.68,`1000 84px ${JP}`,'#fff')});
 const flap=surface(560,460,(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle='#ffffff14';for(let i=-6;i<14;i++){c.save();c.transform(1,0,-.5,1,i*80,0);c.fillRect(0,0,30,H);c.restore()}c.textAlign='center';text(c,'PUSH',W/2,H*.86,'italic 1000 58px Arial Black,Arial','#ffffffd8');c.fillStyle='#ffffffd8';c.beginPath();c.moveTo(W/2-26,H*.94);c.lineTo(W/2+26,H*.94);c.lineTo(W/2,H*.985);c.fill()});
 const floor=surface(1024,1024,(c,W,H)=>{c.fillStyle='#8d8a88';c.fillRect(0,0,W,H);const r=seeded(77);
   for(let i=0;i<30000;i++){const v=r();c.fillStyle=v>.6?'#ffffff22':v>.25?'#4a45401c':'#2b26222e';const q=1+r()*2.6;c.fillRect(r()*W,r()*H,q,q)}
   c.strokeStyle='#4d4946';c.lineWidth=3;for(let k=0;k<=2;k++){c.beginPath();c.moveTo(k*512,0);c.lineTo(k*512,H);c.moveTo(0,k*512);c.lineTo(W,k*512);c.stroke()}});
 const wall=surface(2048,640,(c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#fff3c9');g.addColorStop(.6,'#ffe07a');g.addColorStop(1,'#b98e3c');c.fillStyle=g;c.fillRect(0,0,W,H);
   const b=art.back;for(let i=0;i<4;i++)c.drawImage(b,i*512+18,H*.1,476,317);c.fillStyle='#ffffff';for(let i=0;i<=4;i++)c.fillRect(i*512-9,0,18,H);c.fillStyle='#e8174f';c.fillRect(0,H*.02,W,10);c.fillRect(0,H*.63,W,10)});
 const buttonFace=(kind)=>surface(256,256,(c,W)=>{c.fillStyle='#6a6a6a';c.fillRect(0,0,W,W);c.translate(W/2,W/2);c.rotate({x:0,z:-Math.PI/2,down:Math.PI/2}[kind]);c.fillStyle='#fff';c.beginPath();for(const [x,y] of [[-74,-26],[4,-26],[4,-72],[84,0],[4,72],[4,26],[-74,26]])c.lineTo(x,y);c.fill()});
 const signs=['PRIZE LAND','CRANE GAME','NEW ARRIVAL'].map((s,i)=>surface(1024,220,(c,W,H)=>{c.fillStyle=['#c41a55','#0a62b8','#e27a00'][i];c.fillRect(0,0,W,H);c.textAlign='center';text(c,s,W/2,H*.7,'italic 1000 126px Arial Black,Arial','#fff');c.strokeStyle='#fff';c.lineWidth=10;c.strokeRect(14,14,W-28,H-28)}));
 const coin=surface(400,300,(c,W,H)=>{c.fillStyle='#15171f';c.beginPath();c.roundRect(0,0,W,H,22);c.fill();c.textAlign='center';text(c,'100円・500円 硬貨',W/2,54,`900 38px ${JP}`,'#fff');text(c,'500円でおトクな6プレイ',W/2,268,`800 27px ${JP}`,'#ffe13a');c.fillStyle='#8d939f';c.beginPath();c.roundRect(W*.36,84,W*.28,132,14);c.fill();c.fillStyle='#000';c.fillRect(W*.485,100,W*.03,100)});
 // 透明な板の天面：等間隔の小穴と、すり傷・くもり
 const plate=surface(1760,1040,(c,W,H)=>{const r=seeded(52);
   for(let i=0;i<70;i++){const x=r()*W,y=r()*H,q=60+r()*170,g=c.createRadialGradient(x,y,0,x,y,q);g.addColorStop(0,`rgba(255,255,255,${.03+r()*.06})`);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(x-q,y-q,q*2,q*2)}
   for(let i=0;i<150;i++){c.strokeStyle=`rgba(255,255,255,${.06+r()*.22})`;c.lineWidth=.8+r();c.beginPath();const x=r()*W,y=r()*H,q=r()*6.3,l=20+r()*140;c.moveTo(x,y);c.lineTo(x+Math.cos(q)*l,y+Math.sin(q)*l);c.stroke()}
   for(let x=80;x<W-40;x+=80)for(let y=60;y<H-40;y+=80){c.fillStyle='rgba(84,98,114,.8)';c.beginPath();c.arc(x,y,6.8,0,7);c.fill();c.fillStyle='rgba(236,242,246,.8)';c.beginPath();c.arc(x+1.5,y+2,3.6,0,7);c.fill()}});
 // 印刷入りの、つるつるした板（よくすべる台）
 const glossy=surface(1760,1040,(c,W,H)=>{const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#24b9ff');g.addColorStop(1,'#1577ee');c.fillStyle=g;c.fillRect(0,0,W,H);const r=seeded(23);
   for(let i=0;i<40;i++){c.fillStyle='#ffffff26';c.beginPath();c.arc(r()*W,r()*H,20+r()*90,0,7);c.fill()}
   c.strokeStyle='#fff';c.lineWidth=16;c.strokeRect(26,26,W-52,H-52);
   const b=art.back;c.save();c.beginPath();c.roundRect(70,H-470,430,390,40);c.clip();c.drawImage(b,b.width*.33,b.height*.58,b.width*.32,b.width*.32*390/430,70,H-470,430,390);c.restore();c.lineWidth=10;c.beginPath();c.roundRect(70,H-470,430,390,40);c.stroke();
   c.textAlign='center';text(c,'引っかけたら 1発GET!!',W*.63,H*.83,`1000 98px ${JP}`,'#ffe51f','#0b2f8f',26);text(c,'※板がすべりやすくなっています',W*.63,H*.92,`900 42px ${JP}`,'#fff')});
 const label=surface(1200,150,(c,W,H)=>{c.fillStyle='#ffe21a';c.fillRect(0,0,W,H);c.fillStyle='#e8174f';c.fillRect(0,0,W,12);c.fillRect(0,H-12,W,12);c.textAlign='center';text(c,'▲ この板を持ち上げると 景品が落ちるよ！ ▲',W/2,H*.66,`1000 58px ${JP}`,'#15275e')});
 const tag=n=>surface(260,120,(c,W,H)=>{c.fillStyle='#ffdf26';c.fillRect(0,0,W,H);c.textAlign='center';text(c,n,W/2,H*.7,`1000 66px ${JP}`,'#111')});
 return {marquee,price,limit,pop,outlet,flap,floor,wall,arrowX:buttonFace('x'),arrowZ:buttonFace('z'),arrowDown:buttonFace('down'),signs,coin,plate,glossy,label,tagL:tag('◀ 左'),tagR:tag('右 ▶')}
}

// 操作盤の液晶。状態が変わったときだけ描き直す。
export function lcdPainter(){
 const cv=surface(512,320,()=>{}),c=cv.getContext('2d'),tex=canvasTex(cv);let last='';
 function paint(s){
   const key=JSON.stringify(s);if(key===last)return;last=key;const W=512,H=320;
   const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c3c8c');g.addColorStop(1,'#0a1c55');c.fillStyle=g;c.fillRect(0,0,W,H);
   c.textAlign='left';text(c,'CREDIT',26,52,'800 30px Arial','#9feaff');text(c,String(s.credit),30,150,'italic 1000 104px Arial','#fff');
   c.textAlign='right';text(c,'TIME',W-26,52,'800 30px Arial','#ffe7a3');text(c,s.timer===null?'--':String(s.timer),W-28,150,'italic 1000 104px Arial',s.timer!==null&&s.timer<=10?'#ff5f6d':'#fff');
   c.fillStyle='#ffffff1c';c.beginPath();c.roundRect(18,182,W-36,118,16);c.fill();c.textAlign='center';text(c,s.msg,W/2,254,`900 ${s.msg.length>13?30:38}px ${JP}`,'#ffe13a');tex.needsUpdate=true
 }
 return {tex,paint}
}
