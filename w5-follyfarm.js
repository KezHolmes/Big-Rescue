/* =========================================================
   WORLD 5 - FOLLY FARM
   Mischief the monkey opens every gate. A stampede sweeps
   Reggie onto Gerald the giraffe. The lions help in the end.
   ========================================================= */
(function(){
'use strict';
const K=MBRKIT;
function monkey(x,y,f,t,o){o=o||{};const s=o.s||1;ctx.save();ctx.translate(x,y);ctx.scale(f*s,s);ctx.lineJoin='round';const sw=o.run?Math.sin(t*16)*6:0;
  ctx.beginPath();ctx.moveTo(-10,-14);ctx.quadraticCurveTo(-34,-10,-30,-38+Math.sin(t*4)*4);ctx.quadraticCurveTo(-26,-46,-20,-40);ctx.lineWidth=7;ctx.strokeStyle=O;ctx.stroke();ctx.lineWidth=4.5;ctx.strokeStyle='#8d5a3a';ctx.stroke();
  line(-6,-12,-8+sw,0,7,O);line(-6,-12,-8+sw,0,5,'#8d5a3a');line(6,-12,8-sw,0,7,O);line(6,-12,8-sw,0,5,'#8d5a3a');
  ell(0,-22,14,14,'#8d5a3a');ctx.beginPath();ctx.ellipse(0,-22,14,14,0,0,TAU);stroke(2);ell(2,-20,8,9,'#e0b48a');
  const up=o.wave||o.cheer;line(10,-28,18,up?-50:-14,6,O);line(10,-28,18,up?-50:-14,4.5,'#8d5a3a');line(-10,-28,-18,o.cheer?-50:-16,6,O);line(-10,-28,-18,o.cheer?-50:-16,4.5,'#8d5a3a');
  if(o.banana){ctx.save();ctx.translate(18,up?-54:-12);ctx.rotate(0.6);ctx.beginPath();ctx.arc(0,0,8,0.2,PI-0.2);stroke(5,'#ffd23f');ctx.restore();}
  for(const sd of[-1,1])circ(sd*14,-48,6,'#e0b48a');
  ctx.beginPath();ctx.arc(0,-46,14,0,TAU);ctx.fillStyle='#8d5a3a';ctx.fill();stroke(2);ell(2,-42,10,9,'#e0b48a');circ(-2,-48,2.4,O);circ(6,-48,2.4,O);
  if(o.mood==='angry'){line(-6,-54,1,-51,2.5,O);line(10,-54,4,-51,2.5,O);}
  ctx.beginPath();ctx.arc(2,-40,4,0.1,PI-0.1);stroke(1.8);
  if(o.crown)poly([[-10,-58],[-10,-70],[-5,-63],[0,-72],[5,-63],[10,-70],[10,-58]],'#ffd23f',2);
  ctx.restore();}
function giraffe(x,y,f,t,o){o=o||{};const s=o.s||1,sw=o.run?Math.sin(t*10)*10:0;ctx.save();ctx.translate(x,y);ctx.scale(f*s,s);ctx.lineJoin='round';const c='#f4c26b',sp='#a0622d';
  for(const[lx,ph]of[[-26,1],[-14,-1],[18,1],[30,-1]]){line(lx,-64,lx+sw*ph,0,9,O);line(lx,-64,lx+sw*ph,0,6.5,c);}
  line(-36,-74,-46,-56+Math.sin(t*5)*4,4,c);
  ctx.beginPath();ctx.ellipse(0,-76,40,20,-0.08,0,TAU);ctx.fillStyle=c;ctx.fill();stroke(2.5);for(const[a,b]of[[-20,-80],[-4,-72],[12,-82],[24,-72],[-28,-70],[4,-86]])ell(a,b,6,5,sp);
  ctx.beginPath();ctx.moveTo(26,-86);ctx.lineTo(46,-158);ctx.lineTo(60,-156);ctx.lineTo(40,-72);ctx.closePath();ctx.fillStyle=c;ctx.fill();stroke(2.5);for(const[a,b]of[[38,-100],[44,-124],[48,-146]])ell(a,b,5,4,sp);
  ctx.beginPath();ctx.ellipse(62,-164,18,10,0.3,0,TAU);ctx.fillStyle=c;ctx.fill();stroke(2.5);line(50,-172,48,-184,3,O);line(56,-174,56,-186,3,O);circ(48,-186,3,sp);circ(56,-188,3,sp);
  circ(62,-168,3,'#fff');circ(63,-168,1.6,O);if(o.worried)line(58,-174,66,-176,2,O);ell(76,-160,4,3,'#d9a05a');ctx.restore();}
function lion(x,y,f,t,o){o=o||{};ctx.save();ctx.translate(x,y);K.quad({col:'#e09f3e',belly:'#f4d29c',f,t,run:o.run,s:o.s||1.3,mane:'#9c5a1a',headR:13,tail:1});ctx.restore();}
const CHARS={
  mischief:(x,y,f,pose,t,o)=>{o=o||{};if(pose==='fly'||o.carrying){giraffe(x,y,f,t,{run:1,worried:1});monkey(x+f*44,y-160,f,t,{s:0.85,cheer:1,crown:1});}else monkey(x,y,f,t,{s:o.s||1.3,wave:pose==='talk'||pose==='cheer',cheer:pose==='cheer',crown:1,banana:1,mood:o.mood});},
  gerald:(x,y,f,pose,t,o)=>giraffe(x,y,f,t,{run:pose==='run',worried:1,s:o&&o.s}),
  leo:(x,y,f,pose,t,o)=>lion(x,y,f,t,{run:pose==='run',s:o&&o.s}),
  carl:(x,y,f,pose,t,o)=>monkey(x,y,f,t,{s:1.6,banana:1})
};
/* ---------- backgrounds ---------- */
const bgBarn=K.bg({sky:['#62b8ef','#b3e2fb','#fff6d6'],sun:[0.8,0.15],layers:[['hills',{f:0.15,base:380,amp:24,col:'#9ccf7a'}],['prop',{f:0.3,gap:700,base:430,draw:(x,y)=>{ctx.fillStyle='#c0392b';ctx.fillRect(x+100,y-120,200,120);poly([[x+90,y-120],[x+200,y-190],[x+310,y-120]],'#8e2a20',2);ctx.fillStyle='#fff';ctx.fillRect(x+170,y-80,60,80);line(x+170,y-80,x+230,y,4,'#c0392b');line(x+230,y-80,x+170,y,4,'#c0392b');text('JOLLY BARN',x+200,y-140,18,'#fff','center',O,3);}}],
  ['fence',{f:0.5,base:470,col:'#e9dcc3'}]]});
const bgPenguin=K.bg({sky:['#8fd3f5','#c9ecfb','#f4fbff'],sun:[0.3,0.15],layers:[['sea',{y:350,c1:'#5ec2e6',c2:'#2a8fbd'}],['prop',{f:0.3,gap:300,base:420,draw:(x,y,k,t)=>{poly([[x,y],[x+40,y-90],[x+110,y-70],[x+150,y]],'#d6dde3',2);for(let i=0;i<3;i++){const px=x+40+i*26,py=y-80+i*6+Math.abs(Math.sin(t*3+i+k))*-4;ell(px,py,8,12,'#1b1b1b');ell(px+2,py+2,5,8,'#fff');poly([[px+6,py-8],[px+12,py-6],[px+6,py-4]],'#ff8c1a');}}}]]});
const bgSand=K.bg({sky:['#ffb36b','#ffd59e','#fff0cc'],sun:[0.75,0.2,'#fff4c0'],layers:[['hills',{f:0.12,base:380,amp:26,col:'#e9c38b'}],['hills',{f:0.25,base:420,amp:20,col:'#ddb06e'}],['prop',{f:0.4,gap:220,base:450,draw:(x,y,k,t)=>{ell(x+40,y,30,10,'#c99a58');const up=Math.sin(t*2+k)>0;if(up){ell(x+40,y-22,8,16,'#c79a6b');circ(x+40,y-40,8,'#c79a6b');circ(x+37,y-42,1.6,O);circ(x+43,y-42,1.6,O);}}}]]});
const bgSavannah=K.bg({sky:['#f9a03f','#fcd17d','#fff2c4'],sun:[0.5,0.3,'#ffef9c'],layers:[['hills',{f:0.12,base:390,amp:10,col:'#d4a85a'}],['prop',{f:0.25,gap:420,base:410,draw:(x,y)=>{line(x+100,y,x+100,y-70,8,'#5a3a1a');ell(x+100,y-80,70,16,'#4a6b2a');ell(x+70,y-90,30,10,'#4a6b2a');}}],
  ['prop',{f:0.4,gap:600,base:450,draw:(x,y,k,t)=>{ctx.save();ctx.translate(x+200,y);K.quad({col:'#8d99a6',s:1.4,f:k%2?1:-1,t,horn:'#ddd',tail:1});ctx.restore();}}],['band',{y:470,f:0.6,col:'#c99a48'}]]});
const bgAsia=K.bg({sky:['#a8e6cf','#dcedc1','#fff5d6'],sun:[0.2,0.2],layers:[['mtn',{f:0.1,base:330,h:160,col:'#88b8a0'}],['prop',{f:0.3,gap:90,base:450,draw:(x,y,k)=>{for(let i=0;i<3;i++){const bx=x+i*14;ctx.fillStyle='#5a9a3a';ctx.fillRect(bx,y-220,8,220);for(let j=1;j<6;j++)ctx.fillRect(bx-1,y-j*40,10,3);}}}],
  ['prop',{f:0.4,gap:800,base:440,draw:(x,y)=>{poly([[x+80,y-120],[x+240,y-120],[x+220,y-150],[x+100,y-150]],'#c0392b',2);ctx.fillStyle='#8e2a20';ctx.fillRect(x+110,y-120,14,120);ctx.fillRect(x+196,y-120,14,120);}}]]});
function bgFunfair(cx,cy,t){sky('#1d1b4f','#3d2c7a','#c06c84');stars(t,40);period(cx*0.15,900,(x)=>K.ferris(x+300,430-cy*0.1,1.2,t));
  period(cx*0.3,300,(x,k)=>{const y=440-cy*0.2;poly([[x,y-60],[x+60,y-110],[x+120,y-60]],['#e63946','#ffd23f','#3a86ff'][k%3],2);ctx.fillStyle='#fff';ctx.fillRect(x+10,y-60,100,60);for(let i=0;i<8;i++)circ(x+10+i*14,y-62,3,(i+Math.floor(t*4))%2?'#fff36b':'#ff4fa3');});}
const bgPlay=K.bg({sky:['#62b8ef','#b3e2fb','#fff1d0'],sun:[0.8,0.18],layers:[['hills',{f:0.15,base:390,amp:18,col:'#9ccf7a'}],['prop',{f:0.3,gap:760,base:430,draw:(x,y,k,t)=>K.ship(x+300,y,1,t,{hull:'#8b5e3c',stripe:'#ffd23f',sail:'#fff',flag:(fx,fy)=>{ctx.fillStyle='#111';ctx.fillRect(fx,fy,30,20);circ(fx+15,fy+10,5,'#fff');}})}],
  ['prop',{f:0.45,gap:400,base:460,draw:(x,y)=>{ctx.beginPath();ctx.moveTo(x+40,y-120);ctx.quadraticCurveTo(x+120,y-60,x+160,y);stroke(14,'#ff9f1c');line(x+40,y-120,x+40,y,5,'#666');}}]]});
const bgPride=K.bg({sky:['#ff7b54','#ffb26b','#ffd56b'],sun:[0.7,0.3,'#fff1b0'],layers:[['hills',{f:0.12,base:380,amp:12,col:'#c98a4a'}],['prop',{f:0.3,gap:700,base:430,draw:(x,y,k,t)=>{poly([[x+100,y],[x+160,y-120],[x+280,y-140],[x+340,y]],'#8a5a3a',2);ctx.save();ctx.translate(x+240,y-140);lion(0,0,-1,t,{s:1.2});ctx.restore();}}],['band',{y:470,f:0.6,col:'#b07a3a'}]]});
const TH={
  barn:{bg:bgBarn,pit:['#5a4a2a','#7a6a3a'],music:'farm',arch:'#c0392b',topStyle:'grass',body:'#7a5a3a',deep:'#6a4d31',block:'hay',ow:'plank',mp:'#c0392b',cr:'#c9b48a'},
  penguin:{bg:bgPenguin,pit:['#2a8fbd','#5ec2e6'],music:'farm',arch:'#2a8fbd',topStyle:'snow',body:'#b8c6d2',deep:'#a4b2be',block:'rock',rock:'#d6dde3',ow:'surf',mp:'#ff8c1a',cr:'#c8d4de'},
  sand:{bg:bgSand,pit:['#b8915a','#cfa86e'],music:'jungle',arch:'#c99a58',top:'#f2d79c',body:'#ddb06e',deep:'#c99a58',block:'log',ow:'plank',mp:'#a0703c',cr:'#e9c38b'},
  savannah:{bg:bgSavannah,pit:['#8a6a3a','#a8864a'],music:'jungle',arch:'#8a6a3a',top:'#e0c070',body:'#b08a48',deep:'#9a763a',grassCol:'#c9a44a',block:'log',ow:'plank',mp:'#5a3a1a',cr:'#c9a96a'},
  asia:{bg:bgAsia,pit:['#3a6a4a','#5a8a6a'],music:'jungle',arch:'#c0392b',topStyle:'grass',grassCol:'#5aa04a',body:'#6a5a3a',deep:'#5a4a2e',block:'log',ow:'leaf',mp:'#c0392b',cr:'#8aa06a'},
  funfair:{bg:bgFunfair,pit:['#1d1b4f','#3d2c7a'],music:'fair2',arch:'#ff4fa3',topStyle:'wood',top:'#b07a45',body:'#6e4a2a',deep:'#5c3e24',block:'kit',ow:'board',boardCol:'#ff4fa3',mp:'#ffd23f',cr:'#a07a5a',mpStyle:'balloon',dark:1},
  play:{bg:bgPlay,pit:['#2a6fdb','#5a9ff0'],music:'farm',arch:'#ff9f1c',topStyle:'wood',top:'#b07a45',body:'#7a5230',deep:'#6a4628',block:'barrel',ow:'rope',mp:'#ff9f1c',cr:'#a07a5a'},
  pride:{bg:bgPride,pit:['#6a3a1a','#8a5a2a'],music:'jungle',arch:'#9c5a1a',top:'#e0b070',body:'#a0703c',deep:'#8a5e30',block:'rock',rock:'#a0703c',ow:'plank',mp:'#ffd23f',cr:'#c09060',spike:'spike'}
};
const SONGS={
  farm:{bpm:150,spb:8,wave:'p25',vol:0.14,bass:'bounce',drum:'pop',ch:'F F C C F Bb C F',mel:['C5 . F5 . F5 . A5 .','C6 - A5 . F5 . . .','E5 . G5 . C6 . G5 .','E5 - - - C5 . . .','F5 . A5 . C6 . A5 .','Bb5 . D6 . Bb5 . G5 .','C6 . Bb5 . A5 . G5 .','F5 - - - . . . .']},
  jungle:{bpm:156,spb:8,wave:'p25',vol:0.13,vib:1,bass:'drive',drum:'pop',ch:'Am Am G G F F E E',mel:['A4 . C5 A4 E5 . C5 .','A5 . G5 . E5 . . .','G4 . B4 G4 D5 . B4 .','G5 . F5 . D5 . . .','F4 . A4 F4 C5 . A4 .','F5 . E5 . C5 . . .','E5 . G#5 . B5 . G#5 .','E6 - - - . . . .']},
  fair2:{bpm:176,spb:6,wave:'p12',vol:0.13,vib:1,bass:'waltz',drum:'waltz',ch:'C G G C F C G C',mel:['E5 - G5 - C6 -','B5 - A5 - G5 -','D5 - F5 - B5 -','C6 - - - . .','A5 - C6 - A5 -','G5 - E5 - C5 -','D5 - E5 - F5 -','C5 - - - . .']}
};
/* ---------- enemies ---------- */
const EN={
  chicken:{beh:'walker',w:30,h:30,speed:70,draw(e,t){const cx=e.x+e.w/2,b=e.y+e.h;ctx.save();ctx.translate(cx,b);ctx.scale(e.dir,1);const sw=Math.sin(t*14)*3;line(-3,-8,-3+sw,0,2.5,'#ff8c1a');line(3,-8,3-sw,0,2.5,'#ff8c1a');ell(0,-16,13,11,'#fff');ctx.beginPath();ctx.ellipse(0,-16,13,11,0,0,TAU);stroke(2);circ(9,-26,7,'#fff');ctx.beginPath();ctx.arc(9,-26,7,0,TAU);stroke(2);poly([[15,-27],[21,-25],[15,-23]],'#ff8c1a');poly([[6,-33],[9,-38],[12,-33]],'#e63946');circ(11,-28,1.6,O);ctx.restore();}},
  macaw:{beh:'flyer',w:38,h:28,draw(e,t){const cx=e.x+e.w/2,y=e.y+e.h/2,fl=Math.sin(t*14);ctx.save();ctx.translate(cx,y);ctx.scale(e.dir,1);poly([[-16,2],[-34,8],[-30,-2]],'#3a86ff',1.5);ctx.save();ctx.rotate(-0.4-fl*0.8);ell(-8,-4,15,6,'#ffd23f');ctx.restore();ell(0,0,16,11,'#3a86ff');ctx.beginPath();ctx.ellipse(0,0,16,11,0,0,TAU);stroke(2);circ(12,-8,8,'#3a86ff');poly([[18,-10],[26,-6],[18,-2]],'#333',1.5);circ(14,-10,2,O);ctx.restore();}},
  wallaby:{beh:'hopper',w:30,h:40,draw(e,t){const cx=e.x+e.w/2;ctx.save();ctx.translate(cx,e.y+e.h);ctx.scale(e.dir,1);line(-10,-8,-22,4,5,'#b08a68');ell(0,-16,12,16,'#b08a68');ctx.beginPath();ctx.ellipse(0,-16,12,16,0,0,TAU);stroke(2);ell(4,-10,6,8,'#e8d0b0');circ(6,-34,8,'#b08a68');ctx.beginPath();ctx.arc(6,-34,8,0,TAU);stroke(2);ell(2,-44,3,6,'#b08a68');ell(8,-44,3,6,'#b08a68');circ(9,-35,1.6,O);ctx.restore();}},
  armadillo:{beh:'roller',w:32,h:28,speed:120,draw(e,t){const cx=e.x+e.w/2,y=e.y+e.h/2;ctx.save();ctx.translate(cx,y);ctx.rotate(e.a||0);circ(0,0,15,'#a08a7a');ctx.beginPath();ctx.arc(0,0,15,0,TAU);stroke(2);for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(0,0,15,i*0.8,i*0.8+0.3);stroke(3,'#7a6a5a');}ctx.restore();eyes(cx+e.dir*3,y-2,3,e.dir,1);}},
  lemur:{beh:'bouncer',w:30,h:34,draw(e,t){const cx=e.x+e.w/2,b=e.y+e.h,sq=e.sq>0?0.8:1;ctx.save();ctx.translate(cx,b);ctx.scale(e.dir/sq,sq);for(let i=0;i<5;i++)circ(-14-i*4,-10-i*6,4,i%2?'#222':'#fff');ell(0,-14,11,13,'#9aa3ad');ctx.beginPath();ctx.ellipse(0,-14,11,13,0,0,TAU);stroke(2);circ(2,-30,8,'#9aa3ad');circ(-1,-31,3,'#ffb703');circ(5,-31,3,'#ffb703');circ(-1,-31,1.4,O);circ(5,-31,1.4,O);ctx.restore();}},
  meerkat:{beh:'popper',w:34,h:48,draw(e,t){const cx=e.x+e.w/2,y=e.y;ell(cx,y+28,11,22,'#c79a6b');ctx.beginPath();ctx.ellipse(cx,y+28,11,22,0,0,TAU);stroke(2);circ(cx,y+6,10,'#c79a6b');ctx.beginPath();ctx.arc(cx,y+6,10,0,TAU);stroke(2);ell(cx-4,y+5,3,3,'#4a3a2a');ell(cx+4,y+5,3,3,'#4a3a2a');circ(cx-4,y+5,1.2,'#fff');circ(cx+4,y+5,1.2,'#fff');line(cx-8,y+24,cx-4,y+18,3,'#c79a6b');line(cx+8,y+24,cx+4,y+18,3,'#c79a6b');}},
  monkeyT:{beh:'thrower',w:32,h:44,shot:'banana',draw(e,t){monkey(e.x+e.w/2,e.y+e.h,e.dir,t,{s:0.8,wave:e.thr>0,banana:1});}},
  warthog:{beh:'charger',w:46,h:36,speed:66,draw(e,t){ctx.translate(e.x+e.w/2,e.y+e.h);K.quad({col:'#8a6a5a',f:e.dir,t,run:e.chg>0,s:0.85,tail:1,horn:'#fff',ears:1});}},
  penguinF:{beh:'fish',w:40,h:24,speed:130,draw(e,t){const cx=e.x+e.w/2,y=e.y+e.h/2;ctx.save();ctx.translate(cx,y);ctx.scale(e.dir,1);ell(0,0,20,11,'#1b1b1b');ctx.beginPath();ctx.ellipse(0,0,20,11,0,0,TAU);stroke(2);ell(2,4,14,6,'#fff');poly([[18,-2],[26,0],[18,3]],'#ff8c1a');circ(12,-3,2,'#fff');circ(12.5,-3,1,O);ctx.restore();}},
  llama:{beh:'sheep',w:44,h:44,draw(e,t){ctx.translate(e.x+e.w/2,e.y+e.h);K.quad({col:'#f2ede1',f:e.dir,t,s:0.9,neck:16,ears:1});if(e.sq>0)text('PTOO!',0,-60,14,'#fff','center',O,3);}}
};
const SHOTS={
  banana:{splat:'#ffd23f',draw(s){ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);ctx.beginPath();ctx.arc(0,0,9,0.2,PI-0.2);stroke(6,O);ctx.beginPath();ctx.arc(0,0,9,0.2,PI-0.2);stroke(4,'#ffd23f');ctx.restore();}},
  coconut:{splat:'#6b4a2a',draw(s){circ(s.x,s.y,s.r,s.friendly?'#2f9e44':'#6b4a2a');ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,TAU);stroke(2);circ(s.x-3,s.y-3,2,'#3b2412');circ(s.x+3,s.y-3,2,'#3b2412');if(s.reflect&&!s.friendly){ctx.beginPath();ctx.arc(s.x,s.y,s.r+4,0,TAU);stroke(2,'rgba(124,252,124,.8)');}}},
  snowF:{splat:'#fff',draw(s){circ(s.x,s.y,s.r,'#fff');ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,TAU);stroke(2);}}
};
const RIDES={
  ostrich:{name:'Ostrich',time:12,speed:1.4,jump:1.2,seat:44,draw(x,y,f,t,m){ctx.save();ctx.translate(x,y);ctx.scale(f,1);const sw=m?Math.sin(t*16)*10:0;line(-4,-30,-4+sw,0,4,'#f4a3b4');line(6,-30,6-sw,0,4,'#f4a3b4');ell(0,-38,22,14,'#2b2b2b');ctx.beginPath();ctx.ellipse(0,-38,22,14,0,0,TAU);stroke(2);for(let i=0;i<4;i++)ell(-18-i*3,-40+i*3,6,3,'#fff');
    line(16,-44,26,-74,6,O);line(16,-44,26,-74,4,'#f4a3b4');circ(28,-78,7,'#f4a3b4');ctx.beginPath();ctx.arc(28,-78,7,0,TAU);stroke(2);poly([[33,-79],[42,-76],[33,-74]],'#ffb703');circ(30,-80,1.8,O);ctx.restore();}},
  rhino:{name:'Rhino',time:12,speed:1.1,jump:1,smash:true,seat:40,draw(x,y,f,t,m){ctx.save();ctx.translate(x,y);K.quad({col:'#8d99a6',f,t,run:m,s:1.15,horn:'#f1f1f1',ears:1,tail:1});ctx.restore();}}
};
/* ---------- bosses ---------- */
const BOSS={
  billy:{type:'charger',name:'Big Billy the Goat',line:"MEEEH! Who roared at my goats?! HEAD-BUTT!",w:118,h:84,shot:'rock',
    draw(b,t){ctx.translate(b.x+b.w/2,b.fy);K.quad({col:'#e8e2d4',f:b.f,t,run:b.st==='charge',s:2.3,horn:'#8a7a5a',ears:1,tail:1});ctx.scale(b.f*2.3,2.3);line(36,-26,38,-18,3,'#ccc');}},
  tux:{type:'splitter',name:"Mr Tux's Snowball Squad",line:"Waddle waddle! Snowball FIGHT!",
    ball(q,t){ctx.beginPath();ctx.arc(0,0,q.r,0,TAU);ctx.fillStyle='#fff';ctx.fill();stroke(3);ell(0,-q.r*0.1,q.r*0.6,q.r*0.75,'#1b1b1b');ell(0,q.r*0.1,q.r*0.42,q.r*0.55,'#fff');poly([[-q.r*0.12,q.r*0.05],[q.r*0.12,q.r*0.05],[0,q.r*0.22]],'#ff8c1a');}},
  sandy:{type:'popper',name:'Sergeant Sandy',line:"Meerkat patrol! ATTEN-TION! Nobody enters our burrows!",mound:'#c99a58',shot:'rock',
    draw(b,t){ctx.translate(b.x+b.w/2,b.y+b.h);ell(0,-36,24,40,'#c79a6b');ctx.beginPath();ctx.ellipse(0,-36,24,40,0,0,TAU);stroke(2.5);circ(0,-82,18,'#c79a6b');ctx.beginPath();ctx.arc(0,-82,18,0,TAU);stroke(2.5);ell(-7,-84,5,5,'#4a3a2a');ell(7,-84,5,5,'#4a3a2a');circ(-7,-84,2,'#fff');circ(7,-84,2,'#fff');
      poly([[-18,-96],[18,-96],[12,-108],[-12,-108]],'#4a6b2a',2);ctx.fillStyle='#ffd23f';star5(0,-102,5,'#ffd23f');}},
  rhona:{type:'keeper',name:'Rhona the Rhino',line:"Thud thud! Nothing gets past a rhino!",
    draw(b,t){ctx.save();ctx.translate(b.x+b.w/2+20,b.y+b.h+4);K.quad({col:'#8d99a6',f:-1,t,s:0.95,horn:'#f1f1f1',ears:1});ctx.restore();circ(b.x-6,b.y+18,9,'#ff8c1a');ctx.beginPath();ctx.arc(b.x-6,b.y+18,9,0,TAU);stroke(2);}},
  harriet:{type:'flyer',name:'Hornbill Harriet',line:"KRONK! The Asian Adventure is MY territory! Kronk kronk!",hp:5,shot:'rock',
    draw(b,t){const fl=b.st==='stunned'?0:Math.sin(t*12);ctx.save();ctx.translate(b.cx,b.cy);ctx.scale(b.f*1.6,1.6);poly([[-20,2],[-40,10],[-36,-4]],'#1b1b1b',2);ctx.save();ctx.rotate(-0.5-fl*0.7);ell(-10,-4,22,8,'#1b1b1b');ctx.restore();ell(0,0,22,14,'#1b1b1b');ctx.beginPath();ctx.ellipse(0,0,22,14,0,0,TAU);stroke(2);
      circ(16,-10,10,'#1b1b1b');ctx.beginPath();ctx.moveTo(22,-16);ctx.quadraticCurveTo(46,-14,44,-2);ctx.lineTo(22,-6);ctx.closePath();ctx.fillStyle='#ffb703';ctx.fill();stroke(2);ell(32,-18,10,5,'#e63946');circ(18,-12,3,'#fff');circ(19,-12,1.6,O);ctx.restore();}},
  carl:{type:'cannoneer',name:'Coconut Carl',line:"Roll up, roll up! Three coconuts for a pound! ...Aimed at YOU!",w:84,h:96,shot:'coconut',
    draw(b,t){monkey(b.x+b.w/2,b.y+b.h,b.f,t,{s:1.8,wave:b.st==='fire',banana:0});rr(b.x+b.w/2-30,b.y-24,60,18,6);ctx.fillStyle='#e63946';ctx.fill();stroke(2);text('CARL',b.x+b.w/2,b.y-15,12,'#fff','center',null);}},
  squidge:{type:'slammer',name:'Squidge the Playground Octopus',line:"Wheee! Everyone loves the big slide! SLAM!",arm:'#ff9f1c',cup:'#ffe0a8',shot:'ink',
    head(b,t){const x=b.hx,y=b.hy;ctx.beginPath();ctx.ellipse(x,y,84,76,0,0,TAU);ctx.fillStyle='#ff9f1c';ctx.fill();stroke(4);for(let i=0;i<6;i++)circ(x-50+i*20,y-50,6,'#ffd23f');eyes(x,y-6,16,0,1);ctx.beginPath();ctx.arc(x,y+22,20,0.1,PI-0.1);stroke(4);}}
};
const FINAL={type:'flyer',name:'Mischief the Monkey King',line:"Ooh ooh AAH AAH! I opened ALL the gates! The whole farm is MY jungle now!",hp:7,helper:'leo',hp2:4,shot:'banana',
  draw(b,t){if(b.st!=='stunned'){line(b.cx,b.cy-40,b.cx+b.f*-20,cam.y-20,4,'#4a7a2a');}monkey(b.cx,b.cy+40,b.f,t,{s:2,cheer:b.st==='hover',crown:1,banana:1,mood:b.phase<2?'angry':null});},
  phaseLines:{rage:"Ooh! Into the monkey cage, little gorilla prince!",reggie:"MASE! I not monkey! I REGGIERILLA! ...Help!",mason:"Leave my brother alone, you banana-brained bandit!",hug:"Big brothers always come. Always.",
    helperIntro:"ROOOAR! The Pride of Pembrokeshire is HERE, young cub!",shock:"L-L-LIONS?! Nobody told me about LIONS!",go:"Leo! Throw me those heart balls!"}};
/* ---------- story ---------- */
const intro={bg:'barn',music:'farm',cast:{mum:{x:0.3,f:1},dad:{x:0.22,f:1},mason:{x:0.12,f:1},reggie:{x:0.42,f:1},mischief:{x:0.8,y:0.3,f:-1},gerald:{x:1.4,f:-1}},steps:[
  {title:'Chapter 5: Folly Farm',sub:'A nice, safe day with the animals',d:3},
  {narr:"The Jolly Barn at Folly Farm. Goats, piglets, bunnies... and a very mischievous monkey in the trees."},
  {say:['dad',"See, love? Nothing can go wrong here. It's all fences and petting."]},
  {say:['reggie',"Goats! Hello goats! ...I REGGIERILLA! RAAAAWR!"],fx:'shake',sfx:'roar'},
  {narr:"Every goat in the barn falls over in shock."},
  {say:['mason',"Reg! I said no roaring at the animals!"]},
  {say:['mischief',"Ooh ooh! A tiny GORILLA?! The king of monkeys?! I need him for my gang!"]},
  {say:['mischief',"And look... the keeper dropped the KEYS! Ooh ooh AAH AAH!"],sfx:'giggle'},
  {narr:"CLICK. CLICK. CLICK. Every gate in Folly Farm swings open..."},
  {fx:'shake',sfx:'rumble',d:1.2},
  {move:['gerald',0.45,'g',1],sfx:'whoosh'},
  {say:['gerald',"Excuse me! Sorry! Coming through! I don't know how to stop!"]},
  {carry:['reggie','mischief'],set:{mischief:{pose:'fly',x:0.45,y:'g'},gerald:{hidden:true}},sfx:'whoosh'},
  {say:['reggie',"Giraffe! TALL giraffe! I up high! Mase, look!"]},
  {move:['mischief',1.4,'g',1.4]},
  {set:{mum:{mood:'sad'}},say:['mum',"FIVE TIMES. Five! Is it me? Is it my face? Do animals just LOVE him?"]},
  {say:['dad',"Mason. You know the drill, son."]},
  {say:['mason',"On it. And Dad? Maybe next time we just stay home and watch telly."]}
]};
const mid={bg:'savannah',music:'jungle',cast:{mischief:{x:0.55,f:-1,pose:'fly'},reggie:{x:0.55,carry:'mischief'}},steps:[
  {narr:"Out on the Kifaru Reserve, Mischief tries to make Reggie a proper monkey."},
  {say:['mischief',"Now, little prince. Say 'OOH OOH AAH AAH'."]},
  {say:['reggie',"No. I REGGIERILLA. I go RAAAWR."]},
  {say:['mischief',"Gorillas are monkeys too! Sort of! ...Are they?"]},
  {say:['gerald',"Could everyone PLEASE stop sitting on my neck? I'm a giraffe, not a bus."]},
  {say:['reggie',"Mase let me sit on HIS neck. Mase best bus."],sfx:'giggle'},
  {say:['mischief',"Who IS this Mase?! Everyone keeps talking about Mase!"]},
  {say:['reggie',"Mase is my BROTHER. He coming. He ALWAYS coming."]}
]};
const outro={bg:'pride',music:'farm',cast:{mason:{x:0.2,f:1},reggie:{x:0.31,f:1},leo:{x:0.48,f:-1},mischief:{x:0.72,f:-1,mood:'sad'},gerald:{x:0.9,f:-1},mum:{x:-0.2,f:1},dad:{x:-0.3,f:1}},steps:[
  {narr:"The Pride of Pembrokeshire stands tall. Mischief climbs down, very sheepishly. Well, monkey-ishly."},
  {say:['mischief',"I'm sorry. I was just SO bored. Nobody ever plays with the monkey."]},
  {say:['reggie',"Play with Mase! Mase best player in the WORLD."]},
  {say:['mason',"How about a kickabout? Animals versus humans. Leo can be in goal."]},
  {say:['leo',"Rrrrr. I accept. Prepare to lose, young cub."]},
  {say:['mischief',"FOOTBALL?! Ooh ooh! I'm playing up front!"],fx:'confetti',sfx:'cheer'},
  {moves:[['mum',0.08,'g',1.2],['dad',0.02,'g',1.4]]},
  {say:['mum',"Every animal back in its pen, Reggie home safe, and a football match with a lion. Normal day."]},
  {say:['dad',"Tomorrow's the last day of the holiday. The Vroom Valley Vehicle Show. Tractors, diggers, racing cars."]},
  {say:['reggie',"TRACTORS! Big red BUTTONS!"]},
  {say:['mason',"No buttons, Reg. NO. BUTTONS."]},
  {say:['reggie',"...Little button?"],sfx:'giggle'},
  {title:'World 5 complete!',sub:'Next: Vroom Valley',d:2.8}
]};
MBR.registerWorld({
  id:'folly',order:5,name:'Folly Farm',color:'#f08a24',reward:'lion',
  carrier:'mischief',helper:'archie',
  toys:['lion','sheep','duck','teddy','tractor','ball'],
  themes:TH,songs:SONGS,enemies:EN,shots:SHOTS,chars:CHARS,rides:RIDES,rideKinds:['ostrich','rhino'],
  names:{mischief:'Mischief',gerald:'Gerald the Giraffe',leo:'Leo the Lion',carl:'Coconut Carl'},cols:{mischief:'#8d5a3a',gerald:'#c98a2a',leo:'#e09f3e',carl:'#8d5a3a'},
  carry:{mischief:{ground:true,rx:-6,ry:-92,rpose:'sit',sfx:'giggle'}},
  roles:{walker:['chicken'],flyer:['macaw'],hopper:['wallaby'],roller:['armadillo'],bouncer:['lemur'],popper:['meerkat'],thrower:['monkeyT'],charger:['warthog'],fish:['penguinF'],sheep:['llama']},
  mix:{ride:1.4,sheep:1,poppers:1,crumble:1,wall:1,conveyor:0},
  levels:[
    {name:'Jolly Barn',theme:'barn',boss:'billy',mix:{sheep:2.5,boxes:2.5,ride:1}},
    {name:'Penguin Coast',theme:'penguin',boss:'tux',mix:{water:2.5,ice:2,islands:2.5}},
    {name:'Meerkat Mayhem',theme:'sand',boss:'sandy',mix:{poppers:3,crumble:2,climb:2},feats:['crumble']},
    {name:'Kifaru Reserve',theme:'savannah',boss:'rhona',mix:{ride:2.5,gauntlet:2.5,highroad:2}},
    {name:'Asian Adventure',theme:'asia',boss:'harriet',mix:{wall:2.5,tower:2.5,mover:2.5}},
    {name:'Vintage Funfair',theme:'funfair',boss:'carl',mix:{spring:3,mover:3,conveyor:2,crumble:1.5}},
    {name:'Pirate Galleon Play Area',theme:'play',boss:'squidge',mix:{spring:2.5,tower:2.5,boxes:2.5,urchins:1}},
    {name:'Pride of Pembrokeshire',theme:'pride',boss:null,mix:{wall:2.5,crumble:2.5,gap:3.5,ride:1.5,gauntlet:2.5}}
  ],
  bosses:BOSS,final:FINAL,
  levelLines:[
    ["Giraffe go FAST! Bye goats!","Ooh ooh! To the Penguin Coast!"],
    ["Penguins! Waddle waddle!","Hold on, little prince! Ooh ooh!"],
    ["Meerkats! Hello! ...They hiding.","The meerkats will keep that brother busy!"],
    ["Rhinos! BIG! Bigger than Daddy!","Faster, Gerald, faster!"],
    ["Pandas! Red pandas! Fluffy!","To the treetops! Ooh ooh!"],
    ["Rides! I want ride! I want candyfloss!","Funfair time! Monkeys LOVE the funfair!"],
    ["Pirate ship! Arrr! I know pirates!","The galleon is MY castle!"],
    ["Lions! Roar! I roar too!","To the top of Pride Rock! Ooh ooh AAH!"]
  ],
  winLines:[
    ["Billy's having a nap now. Ooh ooh!","Goat sleepy. Night night goat."],
    ["The snowballs melted! Ooh!","Penguins clap! Clap clap!"],
    ["Sandy's back in her burrow!","Meerkat say bye!"],
    ["Rhona let one in?! Unbelievable!","GOAL! Rhino sad. I cuddle rhino."],
    ["Harriet's flown off in a huff!","Big beak bird! Kronk!"],
    ["Carl's out of coconuts!","Hehe! Coconut monkey!"],
    ["Squidge has gone down the slide!","Slide! I want slide!"],
    ["",""]
  ],
  nextLines:["Bye, goats! Sorry about the roar!","Waddle on!","Meerkats are FAST.","What a goal!","Phew, that beak!","Candyfloss later!","Nearly at Pride Rock!","Reggie's safe!"],
  helperLines:["Archie here! Grab this, Mase!","Ride the ostrich - it's SO fast!","The rhino smashes cracked crates!","Bounce off the llamas!","Your brother's on a GIRAFFE. You can't miss him."],
  preBoss:["Big animal ahead! Be nice... but WIN!","I'll hold your ice cream. Go!","Jump on its head when it's dizzy!"],
  story:{intro,mid,outro}
});
})();
