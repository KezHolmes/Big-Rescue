/* =========================================================
   WORLD 2 - CARDIFF
   Dai the baby dragon decides Reggie is a baby dragon too.
   ========================================================= */
(function(){
'use strict';
const K=MBRKIT;
/* ---------- dragons ---------- */
function dragon(x,y,f,t,o){
  o=o||{};const s=o.s||1,col=o.col||'#d62828',bel=o.belly||'#ffd6a5',fl=o.fly?Math.sin(t*10):0;
  ctx.save();ctx.translate(x,y);ctx.scale(f*s,s);ctx.lineJoin='round';
  // tail
  ctx.beginPath();ctx.moveTo(-20,6);ctx.quadraticCurveTo(-46,14+Math.sin(t*4)*6,-58,-6);ctx.lineWidth=10;ctx.strokeStyle=O;ctx.lineCap='round';ctx.stroke();ctx.lineWidth=7;ctx.strokeStyle=col;ctx.stroke();poly([[-58,-6],[-70,-16],[-64,2]],col,2);
  // back wing
  ctx.save();ctx.translate(-4,-14);ctx.rotate(-0.4-fl*0.6);poly([[0,0],[-34,-34],[-20,-6],[-40,-12],[-14,4]],o.wing||'#9d0208',2);ctx.restore();
  if(!o.fly||o.legs){line(-10,12,-12,26,6,col);line(10,12,12,26,6,col);}
  ctx.beginPath();ctx.ellipse(0,0,26,18,0,0,TAU);ctx.fillStyle=col;ctx.fill();stroke(2.5);ell(4,6,16,9,bel);
  for(let i=0;i<4;i++)poly([[-14+i*8,-16],[-10+i*8,-26],[-6+i*8,-16]],'#ffd23f',1.5);
  // neck + head
  line(16,-8,26,-22,14,O);line(16,-8,26,-22,11,col);
  ctx.beginPath();ctx.ellipse(32,-26,16,13,0.15,0,TAU);ctx.fillStyle=col;ctx.fill();stroke(2.5);
  ell(44,-22,7,6,col);ctx.beginPath();ctx.ellipse(44,-22,7,6,0,0,TAU);stroke(2);circ(47,-24,1.6,O);
  poly([[24,-36],[20,-50],[30,-38]],'#ffd23f',1.5);poly([[32,-38],[32,-52],[38,-38]],'#ffd23f',1.5);
  circ(32,-30,5,'#fff');circ(33.5,-30,2.6,o.angry?'#c1121f':O);if(o.angry)line(26,-38,38,-34,3,O);else if(o.sad)line(27,-35,38,-38,3,O);
  if(o.lash)line(30,-35,36,-36,2,O);
  ctx.beginPath();ctx.arc(40,-18,5,0.2,PI-0.4);stroke(2);
  // front wing
  ctx.save();ctx.translate(2,-12);ctx.rotate(-0.2-fl*0.8);poly([[0,0],[-30,-38],[-16,-10],[-38,-16],[-10,6]],o.wing||'#e85d04',2);ctx.restore();
  if(o.smoke&&Math.sin(t*3)>0.6)circ(52+Math.sin(t*9)*2,-30,4,'rgba(200,200,200,.7)');
  ctx.restore();
}
const CHARS={
  dai:(x,y,f,pose,t,o)=>{o=o||{};const fly=pose==='fly'||(o&&o.carrying);dragon(x,y-(fly?40:22),f,t,{s:o.s||0.85,fly,smoke:1,sad:o.mood==='sad'});},
  mam:(x,y,f,pose,t,o)=>{o=o||{};dragon(x,y-(pose==='fly'?80:50),f,t,{s:o.s||2.1,fly:pose==='fly',angry:o.mood==='angry',sad:o.mood==='sad',lash:1,col:'#b5121b',wing:'#7a0010'});}
};
/* ---------- backgrounds ---------- */
const flagWales=(x,y)=>{ctx.fillStyle='#fff';ctx.fillRect(x,y,34,10);ctx.fillStyle='#2f9e44';ctx.fillRect(x,y+10,34,10);ctx.fillStyle='#c8102e';circ(x+17,y+10,5,'#c8102e');};
function bgCastle(cx,cy,t){K.bg({sky:['#4ea8e8','#a8dcfb','#fff1d0'],sun:[0.8,0.18],layers:[['hills',{f:0.12,base:380,amp:20,col:'#a8d08d'}],
  ['prop',{f:0.25,gap:760,base:420,draw:(x,y)=>{K.castle(x+120,y,1.1,'#a29a8e');line(x+290,y-60,x+290,y-180,4,'#555');flagWales(x+290,y-180);}}],
  ['trees',{f:0.4,base:440,col:'#4f9a42'}]]})(cx,cy,t);}
function bgPark(cx,cy,t){K.bg({sky:['#62b8ef','#b3e2fb','#f2ffd8'],sun:[0.2,0.16],layers:[['hills',{f:0.15,base:370,amp:24,col:'#9ccf7a'}],['trees',{f:0.3,base:410,gap:70,col:'#3f8f46'}],['trees',{f:0.5,base:450,gap:110,col:'#2f7a3a'}],['band',{y:470,f:0.6,col:'#7fbf5f'}]]})(cx,cy,t);}
function bgStreet(cx,cy,t){K.bg({sky:['#6cbaf0','#bfe5fb','#fff0d8'],layers:[['city',{f:0.18,base:360,h:150,col:'#a9b7c9',gap:80}],['city',{f:0.32,base:420,h:120,col:'#d7c1a4',gap:96,win:'rgba(255,255,255,.7)'}],
  ['prop',{f:0.45,gap:300,base:450,draw:(x,y,k,t)=>{line(x,y,x,y-90,5,'#333');circ(x,y-92,8,'#ffe9a0');rr(x+60,y-50,80,50,6);ctx.fillStyle=['#e63946','#3a86ff','#ffd23f'][k%3];ctx.fill();stroke(2);text(['CAFE','SHOP','TOYS'][k%3],x+100,y-25,16,'#fff','center',O,3);}}]]})(cx,cy,t);}
function bgMarket(cx,cy,t){sky('#3b2f2f','#6b4e3d','#8d6e52');ctx.fillStyle='rgba(255,230,180,.25)';period(cx*0.1,200,(x)=>{poly([[x,0],[x+120,0],[x+60,H*0.4]],'rgba(255,240,200,.15)');});
  period(cx*0.2,140,(x)=>{ctx.fillStyle='#4a3a2e';ctx.fillRect(x,0,10,H);});ctx.strokeStyle='#4a3a2e';ctx.lineWidth=8;ctx.beginPath();for(let i=0;i<8;i++){const x=((i*170-cx*0.2)%(W+170)+W+170)%(W+170)-80;ctx.moveTo(x-80,100);ctx.quadraticCurveTo(x,20,x+80,100);}ctx.stroke();
  period(cx*0.4,220,(x,k)=>{const y=440-cy*0.24;rr(x,y-70,180,70,6);ctx.fillStyle='#8d5b3a';ctx.fill();stroke(2);for(let i=0;i<6;i++){ctx.fillStyle=i%2?'#fff':['#e63946','#2a9d8f','#ffb703'][k%3];ctx.fillRect(x+i*30,y-110,30,30);}
    for(let i=0;i<7;i++)circ(x+16+i*24,y-78,9,['#ffb703','#e63946','#7cb518','#fb8500'][(i+k)%4]);});}
function bgStadium(cx,cy,t){sky('#1d3557','#355f9a','#5c86c4');stars(t,20);
  const y0=180-cy*0.1;ctx.fillStyle='#cfd6de';ctx.beginPath();ctx.moveTo(0,y0+80);ctx.quadraticCurveTo(W/2,y0-40,W,y0+80);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();
  period(cx*0.15,320,(x)=>{line(x,y0+40,x+40,y0-110,8,'#e5e9ee');circ(x+40,y0-110,10,'#fff');});
  ctx.fillStyle='#c8102e';ctx.fillRect(0,y0+90,W,140);for(let r=0;r<6;r++){for(let i=0;i<40;i++){const x=((i*31+r*13-cx*0.2)%(W+40)+W+40)%(W+40)-20;circ(x,y0+104+r*20+Math.sin(t*6+i+r)*2,6,['#fff','#ffd23f','#2f9e44','#c8102e','#f5c9a6'][(i+r)%5]);}}
  ctx.fillStyle='#3f8f46';ctx.fillRect(0,y0+230,W,H);}
function bgBay(cx,cy,t){K.bg({sky:['#5fb0ea','#b6e1fa','#ffe6c8'],sun:[0.7,0.14],layers:[['sea',{y:330,c1:'#4aa0cf',c2:'#1f5f8e'}],
  ['prop',{f:0.25,gap:900,base:380,draw:(x,y)=>{rr(x+100,y-70,160,70,4);ctx.fillStyle='#c0392b';ctx.fill();stroke(2);line(x+150,y-70,x+150,y-120,5,'#fff');text('PIERHEAD',x+180,y-40,14,'#fff','center',O,3);}}],
  ['prop',{f:0.35,gap:500,base:420,draw:(x,y,k,t)=>{K.ship(x+120,y,0.35,t,{hull:'#fff',stripe:'#e63946',sail:'#e8f4ff'});}}]]})(cx,cy,t);}
function bgOpera(cx,cy,t){sky('#2b1d4f','#5a3d7a','#c06c84');stars(t,30);
  period(cx*0.2,1000,(x)=>{const y=430-cy*0.12;ctx.fillStyle='#b8733a';ctx.beginPath();ctx.ellipse(x+300,y,260,160,0,PI,0);ctx.fill();stroke(3,'#7a4a20');ctx.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<6;i++)ctx.fillRect(x+80+i*76,y-140+Math.abs(i-2.5)*20,6,140-Math.abs(i-2.5)*20);
    text('CREU GWIR FEL GWYDR',x+300,y-90,18,'rgba(255,240,200,.8)','center',null);text('O FFWRNAIS AWEN',x+300,y-60,18,'rgba(255,240,200,.8)','center',null);});
  period(cx*0.4,260,(x)=>{const y=470-cy*0.24;line(x,y,x,y-120,4,'#666');circ(x,y-124,10,'#ffe9a0');});}
function bgKeep(cx,cy,t){sky('#1b0f2e','#47204a','#b23a48');stars(t,40);circ(W*0.8,90,40,'#ffd6a0');
  period(cx*0.2,600,(x)=>{const y=420-cy*0.12;ctx.fillStyle='#2c2140';ctx.fillRect(x+180,y-200,140,260);for(let i=0;i<5;i++)ctx.fillRect(x+180+i*30,y-216,18,16);ctx.beginPath();ctx.ellipse(x+250,y-260,90,60,0,PI,0);ctx.fill();
    circ(x+250,y-120,16,'rgba(255,170,60,.6)');});
  hills(cx,cy,0.35,450,18,0.006,'#2a1a3a');if(Math.random()<0.02)flash=0.06;}
const TH={
  castle:{bg:bgCastle,pit:['#3b5c7a','#5a85a8'],music:'cardiff',arch:'#c8102e',topStyle:'stone',top:'#b8b0a2',body:'#9a9286',deep:'#857d72',spk:'rgba(0,0,0,.15)',block:'castle',ow:'plank',cr:'#c9c0b0',mp:'#c8102e',spike:'spike'},
  park:{bg:bgPark,pit:['#2f5d3a','#3f7a4c'],music:'cardiff',arch:'#2f9e44',topStyle:'grass',body:'#7a5a3a',deep:'#6a4d31',spk:'rgba(40,20,0,.25)',block:'log',ow:'leaf',mp:'#8b5e3c',cr:'#a88a62'},
  street:{bg:bgStreet,pit:['#41464d','#5b6068'],music:'city',arch:'#e63946',topStyle:'prom',body:'#b9b2a6',deep:'#a29b8f',block:'brick',ow:'bar',barCol:'#e63946',mp:'#3a86ff',spike:'spike'},
  market:{bg:bgMarket,pit:['#3b2f2f','#5a463b'],music:'city',arch:'#ffb703',topStyle:'wood',top:'#a0703c',body:'#7a5230',deep:'#6a4628',block:'barrel',ow:'plank',mp:'#2a9d8f',cr:'#b08a5a',spike:'spike'},
  stadium:{bg:bgStadium,pit:['#2f5d3a','#3f7a4c'],music:'pitch2',arch:'#c8102e',topStyle:'grass',body:'#5b4a3a',deep:'#4a3b2e',block:'kit',ow:'board',boardCol:'#c8102e',mp:'#ffffff'},
  bay:{bg:bgBay,pit:['#1f5f8e','#4aa0cf'],music:'city',arch:'#1d6fa3',topStyle:'prom',body:'#b9b2a6',deep:'#a29b8f',block:'barrel',ow:'plank',mp:'#ffd23f',cr:'#c9c2b6'},
  opera:{bg:bgOpera,pit:['#2b1d4f','#5a3d7a'],music:'cardiff',arch:'#b8733a',topStyle:'metal',top:'#c58a4a',body:'#6e4a2a',deep:'#5c3e24',block:'metal',ow:'grate',mp:'#c06c84',spike:'spike'},
  keep:{bg:bgKeep,pit:['#3a0f1e','#7a1f2e'],music:'dragon',arch:'#9d0208',topStyle:'stone',top:'#8d8496',body:'#5a5266',deep:'#4a4256',block:'castle',ow:'plank',mp:'#e85d04',cr:'#7a7286',spike:'spike',dark:1}
};
const SONGS={
  cardiff:{bpm:138,spb:8,wave:'p25',vol:0.14,vib:1,bass:'bounce',drum:'pop',ch:'G C G D G C D G Em C G D C D G G',mel:['G4 . B4 . D5 - B4 .','C5 . E5 . G5 - E5 .','D5 . B4 . G4 - A4 B4','A4 - - - . . D5 .','G5 . F#5 . E5 - D5 .','E5 . C5 . E5 - G5 .','F#5 . E5 . D5 - C5 .','B4 - - - . . G4 .','E5 . E5 . D5 . C5 .','E5 - G5 - E5 . . .','D5 . B4 . G4 . B4 .','A4 - - - . . A4 B4','C5 . E5 . G5 . E5 .','D5 . F#5 . A5 . F#5 .','G5 . D5 . B4 . A4 .','G4 - - - . . . .']},
  city:{bpm:150,spb:8,wave:'p25',vol:0.13,bass:'drive',drum:'pop',ch:'C Am F G C Am F G',mel:['E5 . G5 . C6 . G5 .','A5 . E5 . C5 . E5 .','F5 . A5 . C6 . A5 .','B5 - G5 - D5 - G5 .','E5 E5 . G5 . E5 C5 .','A4 . C5 . E5 . A5 .','F5 . E5 . D5 . C5 .','D5 - - - G4 . . .']},
  pitch2:{bpm:140,spb:8,wave:'p25',vol:0.15,bass:'bounce',drum:'pop',ch:'C C F G C C G C',mel:['C5 . C5 . E5 . G5 .','C6 - - - G5 . . .','A5 . A5 . F5 . A5 .','G5 - - - D5 . . .','E5 . G5 . C6 . E6 .','D6 . C6 . A5 . G5 .','F5 . D5 . G5 . B4 .','C5 - - - . . . .']},
  dragon:{bpm:160,spb:8,wave:'sawtooth',vol:0.085,bass:'drive',drum:'boss',ch:'Em Em C D Em Em B B',mel:['E5 . E5 G5 . E5 B5 A5','G5 . F#5 . E5 . D5 .','C5 . E5 . G5 . C6 .','D6 - B5 - A5 - F#5 -','E5 . G5 . B5 . E6 .','D6 . B5 . G5 . E5 .','D#5 . F#5 . B5 . A5 .','B5 - - - D#5 - F#5 -']}
};
/* ---------- enemies ---------- */
const EN={
  knight:{beh:'walker',w:32,h:40,speed:62,draw(e,t){const cx=e.x+e.w/2,b=e.y+e.h,sw=Math.sin(t*10)*3;ctx.save();ctx.translate(cx,b);ctx.scale(e.dir,1);line(-6,-12,-6+sw,0,6,'#7d8590');line(6,-12,6-sw,0,6,'#7d8590');
    rr(-12,-30,24,20,5);ctx.fillStyle='#aeb6bf';ctx.fill();stroke(2);ctx.fillStyle='#c8102e';ctx.fillRect(-12,-24,24,5);rr(-11,-46,22,18,8);ctx.fillStyle='#cfd6dd';ctx.fill();stroke(2);ctx.fillStyle=O;ctx.fillRect(-6,-40,14,3);
    poly([[0,-46],[-4,-56],[6,-52]],'#c8102e',1.5);line(14,-26,24,-40,3,'#888');poly([[24,-40],[22,-48],[28,-44]],'#ddd',1.5);ctx.restore();}},
  pigeon:{beh:'flyer',w:36,h:24,draw(e,t){drawGull(e.x+e.w/2,e.y+e.h/2+4,e.dir,t,{fly:1,s:0.5,body:'#8d99ae',wing:'#6c7a8f',wing2:'#5c677a'});}},
  leek:{beh:'bouncer',w:26,h:44,draw(e,t){const cx=e.x+e.w/2,b=e.y+e.h,sq=e.sq>0?0.8:1;ctx.save();ctx.translate(cx,b);ctx.scale(1/sq,sq);rr(-9,-26,18,26,8);ctx.fillStyle='#f4f1de';ctx.fill();stroke(2);
    for(const[a,c]of[[-0.4,'#52b788'],[0,'#2d6a4f'],[0.4,'#40916c']]){ctx.save();ctx.translate(0,-24);ctx.rotate(a+Math.sin(t*6)*0.1);rr(-5,-26,10,28,5);ctx.fillStyle=c;ctx.fill();stroke(1.5);ctx.restore();}eyes(0,-14,3,e.dir,1);ctx.restore();}},
  oval:{beh:'roller',w:34,h:26,speed:130,draw(e,t){const cx=e.x+e.w/2,y=e.y+e.h/2;ctx.save();ctx.translate(cx,y);ctx.rotate(e.a||0);ctx.beginPath();ctx.ellipse(0,0,18,12,0,0,TAU);ctx.fillStyle='#8b4513';ctx.fill();stroke(2);line(-6,0,6,0,2,'#fff');for(let i=-2;i<=2;i++)line(i*3,-3,i*3,3,1.5,'#fff');ctx.restore();eyes(cx,y-4,3.4,e.dir,1);}},
  goose:{beh:'charger',w:38,h:40,speed:70,draw(e,t){const cx=e.x+e.w/2,b=e.y+e.h,ch=e.chg>0;ctx.save();ctx.translate(cx,b);ctx.scale(e.dir,1);line(-4,-10,-4+(ch?Math.sin(t*30)*5:0),0,3,'#ff8c1a');line(4,-10,4-(ch?Math.sin(t*30)*5:0),0,3,'#ff8c1a');
    ell(-2,-18,18,11,'#f8f9fa');ctx.beginPath();ctx.ellipse(-2,-18,18,11,0,0,TAU);stroke(2);line(10,-22,16,ch?-26:-40,7,O);line(10,-22,16,ch?-26:-40,5,'#f8f9fa');circ(17,ch?-28:-42,7,'#f8f9fa');poly([[22,ch?-30:-44],[32,ch?-28:-42],[22,ch?-25:-39]],'#ff8c1a',1.5);circ(19,ch?-30:-44,1.8,O);if(ch)text('HONK',4,-52,12,'#fff','center',O,3);ctx.restore();}},
  jester:{beh:'thrower',w:32,h:44,shot:'juggle',draw(e,t){const cx=e.x+e.w/2,b=e.y+e.h;ctx.save();ctx.translate(cx,b);ctx.scale(e.dir,1);line(-5,-12,-6,0,5,'#2f9e44');line(5,-12,6,0,5,'#c8102e');rr(-11,-30,22,20,6);ctx.fillStyle='#c8102e';ctx.fill();ctx.fillStyle='#2f9e44';ctx.fillRect(-11,-30,11,20);rr(-11,-30,22,20,6);stroke(2);
    circ(0,-38,9,'#f5c9a6');ctx.beginPath();ctx.arc(0,-38,9,0,TAU);stroke(2);poly([[-10,-42],[-16,-56],[0,-46]],'#ffd23f',1.5);poly([[10,-42],[16,-56],[0,-46]],'#2f9e44',1.5);eyes(2,-39,2.2,1,e.thr>0);line(12,-26,e.thr>0?20:16,e.thr>0?-44:-34,3,'#f5c9a6');ctx.restore();}},
  badger:{beh:'popper',w:42,h:44,draw(e,t){const cx=e.x+e.w/2,y=e.y;ell(cx,y+24,19,22,'#4a4a4a');ctx.beginPath();ctx.ellipse(cx,y+24,19,22,0,0,TAU);stroke(2);ell(cx,y+14,13,16,'#fff');line(cx-5,y+2,cx-5,y+22,5,'#222');line(cx+5,y+2,cx+5,y+22,5,'#222');circ(cx,y+26,3,'#222');circ(cx-6,y+12,2,'#fff');circ(cx+6,y+12,2,'#fff');}},
  eel:{beh:'fish',w:44,h:22,speed:120,draw(e,t){const cx=e.x+e.w/2,y=e.y+e.h/2;ctx.beginPath();for(let i=0;i<=10;i++){const x=cx-e.dir*(22-i*4.4),yy=y+Math.sin(t*8+i*0.7)*4;i?ctx.lineTo(x,yy):ctx.moveTo(x,yy);}ctx.lineWidth=12;ctx.strokeStyle=O;ctx.lineCap='round';ctx.stroke();ctx.lineWidth=9;ctx.strokeStyle='#5c7c3a';ctx.stroke();circ(cx+e.dir*16,y-2,3,'#ffe066');circ(cx+e.dir*17,y-2,1.5,O);}},
  bus:{beh:'car',w:70,h:34,speed:220,draw(e,t){const x=e.x,y=e.y;ctx.save();ctx.translate(x+35,y+17);ctx.scale(e.dir,1);rr(-36,-18,72,30,8);ctx.fillStyle='#e63946';ctx.fill();stroke(2.5);ctx.fillStyle='#bfe8ff';for(let i=0;i<4;i++)ctx.fillRect(-28+i*15,-12,11,10);ctx.fillRect(24,-12,10,14);circ(-20,12,8,'#333');circ(20,12,8,'#333');circ(-20,12,3,'#ccc');circ(20,12,3,'#ccc');circ(34,4,3,'#fff36b');ctx.restore();}},
  dragonfly:{beh:'flyer',w:40,h:24,draw(e,t){const cx=e.x+e.w/2,y=e.y+e.h/2;ctx.save();ctx.translate(cx,y);ctx.scale(e.dir,1);for(const s of[-1,1]){ctx.save();ctx.rotate(s*(0.3+Math.sin(t*40)*0.3));ell(-2,-8*s,14,5,'rgba(190,230,255,.7)');ctx.restore();}rr(-18,-3,30,6,3);ctx.fillStyle='#e85d04';ctx.fill();stroke(1.5);circ(14,0,6,'#e85d04');circ(16,-2,2.2,'#fff');ctx.restore();}}
};
const SHOTS={
  juggle:{splat:'#ffd23f',draw(s){circ(s.x,s.y,s.r,['#e63946','#ffd23f','#2f9e44'][Math.floor(s.a)%3]);ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,TAU);stroke(2);}},
  flame:{splat:'#ff9f1c',draw(s){glow(s.x,s.y,s.r*2,'rgba(255,140,40,');circ(s.x,s.y,s.r,'#ff7b00');circ(s.x-2,s.y-2,s.r*0.55,'#ffd23f');}},
  note:{splat:'#ffd6ff',draw(s){ctx.save();ctx.translate(s.x,s.y);ctx.rotate(Math.sin(s.a)*0.3);ell(0,6,8,6,s.friendly?'#2f9e44':'#7b2cbf');line(7,6,7,-16,3,s.friendly?'#2f9e44':'#7b2cbf');line(7,-16,15,-10,3,s.friendly?'#2f9e44':'#7b2cbf');if(s.reflect&&!s.friendly){ctx.beginPath();ctx.arc(0,0,s.r+6,0,TAU);stroke(2,'rgba(124,252,124,.8)');}ctx.restore();}},
  scone:{splat:'#e9c46a',draw(s){ell(s.x,s.y,s.r,s.r*0.7,'#e9c46a');ctx.beginPath();ctx.ellipse(s.x,s.y,s.r,s.r*0.7,0,0,TAU);stroke(2);circ(s.x-3,s.y-2,2,'#6b2e1f');circ(s.x+4,s.y+1,2,'#6b2e1f');}}
};
/* ---------- bosses ---------- */
const BOSS={
  clank:{type:'charger',name:'Sir Clanksalot',line:"Halt! Nobody crosses Cardiff Castle without a ticket! ...Or a sword!",w:110,h:96,shot:'rock',
    draw(b,t){const cx=b.x+b.w/2,y=b.fy,ch=b.st==='charge',sw=ch?Math.sin(t*20)*8:Math.sin(t*6)*4;ctx.save();ctx.translate(cx,y);ctx.scale(b.f*1.9,1.9);
      line(-10,-16,-10+sw,0,9,'#7d8590');line(10,-16,10-sw,0,9,'#7d8590');rr(-22,-48,44,34,8);ctx.fillStyle='#b8c0c8';ctx.fill();stroke(2.5);ctx.fillStyle='#c8102e';ctx.fillRect(-22,-38,44,8);
      rr(-17,-76,34,30,12);ctx.fillStyle='#d6dde3';ctx.fill();stroke(2.5);ctx.fillStyle=O;ctx.fillRect(-10,-66,24,4);if(b.st==='wind'||ch){circ(-3,-64,2.5,'#ff4d4d');circ(7,-64,2.5,'#ff4d4d');}
      poly([[0,-76],[-8,-92],[10,-86]],'#c8102e',2);rr(14,-44,26,6,3);ctx.fillStyle='#ccc';ctx.fill();stroke(2);line(36,-41,58,-41,5,'#e0e0e0');ctx.restore();}},
  bryn:{type:'popper',name:'Bryn the Badger',line:"Oi! You're trampling my picnic! Have some ACORNS!",mound:'#6a4d31',shot:'rock',
    draw(b,t){const cx=b.x+b.w/2,y=b.y;ctx.translate(cx,y+b.h);ell(0,-38,36,42,'#4a4a4a');ctx.beginPath();ctx.ellipse(0,-38,36,42,0,0,TAU);stroke(2.5);ell(0,-50,24,30,'#fff');line(-9,-78,-9,-44,9,'#222');line(9,-78,9,-44,9,'#222');circ(0,-40,6,'#222');circ(-12,-58,3.5,'#111');circ(12,-58,3.5,'#111');
      rr(-22,-90,44,10,4);ctx.fillStyle='#c8102e';ctx.fill();stroke(2);}},
  rumble:{type:'splitter',name:'Rugby Ball Rumble',line:"Oval is the BEST shape! Bounce bounce BOUNCE!",
    ball(q,t){ctx.beginPath();ctx.ellipse(0,0,q.r*1.2,q.r*0.85,0,0,TAU);ctx.fillStyle='#8b4513';ctx.fill();stroke(3);line(-q.r*0.4,0,q.r*0.4,0,Math.max(2,q.r*0.08),'#fff');for(let i=-2;i<=2;i++)line(i*q.r*0.15,-q.r*0.15,i*q.r*0.15,q.r*0.15,Math.max(1.5,q.r*0.05),'#fff');}},
  owain:{type:'slammer',name:'Octo-Chef Owain',line:"Welcome to my market stall! Today's special: SPLAT!",arm:'#e76f51',cup:'#f4a261',shot:'scone',
    head(b,t){const x=b.hx,y=b.hy;ctx.beginPath();ctx.ellipse(x,y,85,78,0,0,TAU);ctx.fillStyle='#e76f51';ctx.fill();stroke(4);eyes(x,y-8,16,0,1);rr(x-50,y-130,100,60,26);ctx.fillStyle='#fff';ctx.fill();stroke(3);rr(x-60,y-80,120,16,6);ctx.fill();stroke(3);
      ctx.beginPath();ctx.arc(x,y+30,18,0.1,PI-0.1);stroke(4);}},
  dewi:{type:'keeper',name:'Dewi the Dragon Keeper',line:"I've got the biggest gloves in Wales! You'll NEVER score!",
    draw(b,t){dragon(b.x+b.w/2,b.y+b.h/2+6,-1,t,{s:0.9,fly:1,col:'#2f9e44',wing:'#1b6b30',sad:b.sulk>0});circ(b.x-4,b.y+20,10,'#ff8c1a');ctx.beginPath();ctx.arc(b.x-4,b.y+20,10,0,TAU);stroke(2);}},
  cormorant:{type:'flyer',name:'Captain Cormorant',line:"Caw! The barrage is MY patch! Fish only! No babies!",hp:5,shot:'rock',
    draw(b,t){drawGull(b.cx,b.cy,b.f,t,{fly:b.st!=='stunned',s:1.3,body:'#2b2d42',wing:'#1b1c2b',wing2:'#11121c',startled:b.st==='screech'});}},
  hoot:{type:'cannoneer',name:'Madame Hoot',line:"La la LAAA! Only OPERA in my concert hall! Take these high notes!",w:96,h:100,shot:'note',
    draw(b,t){const cx=b.x+b.w/2,y=b.y+b.h;ctx.save();ctx.translate(cx,y);ctx.scale(b.f,1);ell(0,-46,40,46,'#8d6e63');ctx.beginPath();ctx.ellipse(0,-46,40,46,0,0,TAU);stroke(3);ell(0,-34,26,30,'#d7ccc8');
      for(const s of[-1,1]){circ(s*16,-68,14,'#fff');ctx.beginPath();ctx.arc(s*16,-68,14,0,TAU);stroke(2.5);circ(s*16+4,-68,7,'#ffb703');circ(s*16+5,-68,3.5,O);}poly([[-6,-56],[6,-56],[0,-44]],'#ffb703',2);
      poly([[-34,-84],[-24,-104],[-14,-86]],'#8d6e63',2);poly([[34,-84],[24,-104],[14,-86]],'#8d6e63',2);circ(0,-96,6,'#ff4fa3');for(let i=0;i<5;i++)circ(-16+i*8,-14,3,'#fff');ctx.restore();}}
};
const FINAL={type:'flyer',name:'Mam Dragon',line:"ROOOAR! Who dares upset my little Dai?! That's MY new baby dragon you're after!",hp:7,helper:'dai',hp2:4,shot:'flame',
  draw(b,t){dragon(b.cx,b.cy+10,b.f,t,{s:1.7,fly:b.st!=='stunned',angry:b.phase<2,col:'#b5121b',wing:'#7a0010',lash:1});if(b.st==='screech')for(let i=0;i<3;i++)circ(b.cx+b.f*(90+i*14),b.cy-30,8-i*2,'rgba(255,140,40,.8)');},
  phaseLines:{rage:"ENOUGH! Into the dragon's nest with you, little one!",reggie:"MASE! Big dragon mam is SHOUTY!",mason:"He's not your baby, he's MY brother!",hug:"I'll always find you, Reg. Always.",
    helperIntro:"MAM! Stop! Reggie's got his OWN family! He misses them!",shock:"Dai?! ...Oh, cariad. Hmph. Prove you're a good big brother, then!",go:"Dai! Throw me those heart balls!"}};
/* ---------- story ---------- */
const intro={bg:'castle',music:'cardiff',cast:{mum:{x:0.3,f:1},mason:{x:0.16,f:1},reggie:{x:0.42,f:1},dai:{x:1.2,y:0.3,f:-1,pose:'fly'}},steps:[
  {title:'Chapter 2: Cardiff',sub:'A nice, calm day out. Probably.',d:3},
  {narr:"The next day, the family visits Cardiff Castle. Reggie has a new game: copying EVERYTHING Mason does."},
  {say:['mason',"Reggie, stop copying me."]},
  {say:['reggie',"Reggie, stop copying me."]},
  {say:['mason',"I'm Mason and I smell of nappies."]},
  {say:['reggie',"...Mase smell of nappies!"],sfx:'giggle'},
  {say:['mason',"...He's too clever."]},
  {say:['mum',"Right, you two. Hold my hand, Reggie. No running off. NONE."]},
  {move:['dai',0.62,0.55,1.4],sfx:'whoosh'},
  {pose:['dai','idle'],say:['dai',"*hic* ...Oh! A baby with RED hair! Like FIRE! You must be a baby dragon too!"]},
  {say:['reggie',"Doggy! Red doggy!"]},
  {say:['dai',"I'm Dai! I'm a DRAGON! Come and live in my castle! Mam will LOVE you!"]},
  {say:['reggie',"Mase! I be dragon now! RAAAR!"]},
  {pose:['dai','fly'],carry:['reggie','dai'],sfx:'whoosh',d:0.4},
  {move:['dai',1.3,0.1,1.4]},
  {say:['mum',"NOT AGAIN! I literally had his hand! How?! HOW?!"]},
  {set:{mum:{mood:'sad'}},say:['mum',"Mason... I hate asking. But you're the only one fast enough. Will you get your brother back?"]},
  {say:['mason',"Already going, Mum. Dragons can't be THAT hard. ...Right?"]},
  {pose:['mason','cheer'],say:['mason',"Hold on, Reg!"],sfx:'cheer'}
]};
const mid={bg:'stadium',music:'pitch2',cast:{mason:{x:0.22,f:1},archie:{x:0.1,f:1},dai:{x:0.7,y:0.45,f:-1,pose:'fly'},reggie:{x:0.7,carry:'dai'}},steps:[
  {narr:"At the stadium, Dai stops to show Reggie the BIGGEST red seats in the world."},
  {say:['dai',"See? Red seats, red shirts, red dragon on the flag. Cardiff LOVES dragons!"]},
  {say:['reggie',"Mase love dragons too. Mase love ME most."]},
  {say:['dai',"...Is Mase your Mam?"]},
  {say:['reggie',"No. Mase is BROTHER. Brother best. Brother come get me."]},
  {say:['dai',"Hmm. I don't have a brother. Just Mam. She's... very big."],opt:{}},
  {say:['archie',"Mase! Did that dragon just say his mum is VERY big?"]},
  {say:['mason',"Yep. Come on Archie, this is going to be a long day."]},
  {move:['dai',1.3,0.1,1.2],sfx:'whoosh'}
]};
const outro={bg:'keep',music:'cardiff',cast:{mason:{x:0.25,f:1},reggie:{x:0.36,f:1},dai:{x:0.55,f:-1},mam:{x:0.8,f:-1,mood:'sad'},mum:{x:-0.2,f:1}},steps:[
  {narr:"Mam Dragon lands with a THUMP. Then a sniffle."},
  {say:['mam',"I'm sorry, little one. I just... Dai has been so lonely. He wanted a brother so much."]},
  {say:['dai',"I just wanted someone to play with, Mam. Like Mason plays with Reggie."]},
  {say:['reggie',"Dai sad. ...Dai can be MY brother too! TWO brothers!"],sfx:'giggle'},
  {say:['mason',"How about this: you can visit whenever you want, Dai. We'll play football. You can be in goal."]},
  {say:['dai',"REALLY?! *hic* ...Sorry, that's a happy fire."],fx:'hearts'},
  {move:['mum',0.12,'g',1.2]},
  {say:['mum',"Oh thank goodness! ...Mason, why is there a DRAGON?"]},
  {say:['mason',"Long story, Mum. He's a friend now."]},
  {say:['mam',"Thank you for looking after my Dai. You're a very good big brother, Mason."]},
  {say:['mum',"Right. NO more cities. Next time we're going somewhere with nothing but sheep and fresh air."]},
  {say:['reggie',"Sheep! BAA! And BALLOONS! I want balloons!"]},
  {say:['mason',"What could possibly go wrong with balloons..."]},
  {title:'World 2 complete!',sub:'Next: The Brecon Beacons',d:2.8}
]};
MBR.registerWorld({
  id:'cardiff',order:2,name:'Cardiff',color:'#c8102e',reward:'dragon',
  carrier:'dai',helper:'archie',
  toys:['dragon','car','blocks','teddy','ball','rattle'],
  themes:TH,songs:SONGS,enemies:EN,shots:SHOTS,chars:CHARS,
  names:{dai:'Dai',mam:'Mam Dragon'},cols:{dai:'#d62828',mam:'#9d0208'},
  carry:{dai:{rx:-6,ry:-50,rpose:'sit',sfx:'whoosh'}},
  roles:{walker:['knight'],flyer:['pigeon','dragonfly'],bouncer:['leek'],roller:['oval'],charger:['goose'],thrower:['jester'],popper:['badger'],fish:['eel'],car:['bus'],hopper:['leek']},
  mix:{fire:1.4,wall:1.4,crumble:1,urchins:1},
  levels:[
    {name:'Cardiff Castle',theme:'castle',boss:'clank',mix:{wall:2,tower:2.5}},
    {name:'Bute Park',theme:'park',boss:'bryn',mix:{poppers:2,islands:2.5,fire:0}},
    {name:'Queen Street',theme:'street',boss:'rumble',mix:{traffic:2.5,boxes:2.5,fire:0}},
    {name:'Cardiff Market',theme:'market',boss:'owain',mix:{conveyor:2,highroad:3,boxes:2,fire:0.6}},
    {name:'The Big Stadium',theme:'stadium',boss:'dewi',mix:{gauntlet:2.5,spring:2,fire:0}},
    {name:'Cardiff Bay Barrage',theme:'bay',boss:'cormorant',mix:{water:2.5,mover:3,islands:2.5,fire:0}},
    {name:'Millennium Centre',theme:'opera',boss:'hoot',mix:{fire:2,climb:2,wall:2,crumble:1.5}},
    {name:'The Dragon\'s Keep',theme:'keep',boss:null,mix:{fire:3,wall:2.5,crumble:2,gap:3.5,mover:2.5}}
  ],
  bosses:BOSS,final:FINAL,
  levelLines:[
    ["Mase! I flying! I DRAGON!","Hold on tight, little brother dragon!"],
    ["Trees! Big trees! Squirrel!","Let's play hide and seek in the park!"],
    ["Shops! Toys! Mase, buy me!","Whee! Over the buses!"],
    ["Mmm, smells like cakes!","Mam says no snacks before tea. ...One snack."],
    ["Big red chairs! Red like ME!","Look! A whole stadium of dragon fans!"],
    ["Boats! Water! Splash!","I'm not allowed in the water. Dragon fire goes FSSST."],
    ["La la LAAAA! I singing!","Shh! Opera dragons are VERY loud!"],
    ["It dark... Dai, I want Mase.","Nearly home! Mam's going to LOVE you!"]
  ],
  winLines:[
    ["He beat Sir Clanksalot! *hic*","Mase win! Clanky go clatter!"],
    ["Bryn's gone back to sleep.","Badger snoring! Hehe!"],
    ["Wow! Your brother's good at rugby AND football!","Mase best at ALL ball!"],
    ["He beat Owain's ladles!","Yummy splat!"],
    ["He scored past Dewi! Nobody does that!","GOAL! Dai, you see? GOAL!"],
    ["Even the Captain flew off!","Birdy go bye!"],
    ["Madame Hoot's lost her voice!","Shhh! Owl sleeping."],
    ["",""]
  ],
  nextLines:["Castle done! Dragons next!","Phew, badgers are grumpy.","Watch out for buses, Reg!","Too many cakes... no time!","What a goal!","Dragon, wait!","That owl was LOUD.","Reggie's safe!"],
  helperLines:["Mase! A dragon went that way! I'm not even joking!","Take this! You'll need it!","Your brother's doing dragon noises. I can hear him from here.","Wall jump! Run at a wall, jump, and jump again!","Careful of the fire vents, they go WHOOSH!"],
  preBoss:["That's a BIG one, Mase. You've got this!","Jump on its head when it's dizzy!","I believe in you, cuz!"],
  story:{intro,mid,outro}
});
})();
