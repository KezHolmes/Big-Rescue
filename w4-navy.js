/* =========================================================
   WORLD 4 - PIRATES vs THE ROYAL NAVY
   Captain Barnacle the pirate cat thinks Reggie (holding Dad's
   medal) is treasure. Mason is promoted every level.
   ========================================================= */
(function(){
'use strict';
const K=MBRKIT;
function cat(x,y,f,t,o){o=o||{};const s=o.s||1,col=o.col||'#f08a24',coat=o.coat||'#8b1e1e',run=o.run?Math.sin(t*16)*6:0;ctx.save();ctx.translate(x,y);ctx.scale(f*s,s);ctx.lineJoin='round';
  ctx.beginPath();ctx.moveTo(-12,-24);ctx.quadraticCurveTo(-34,-30+Math.sin(t*4)*6,-30,-56);ctx.lineWidth=9;ctx.strokeStyle=O;ctx.lineCap='round';ctx.stroke();ctx.lineWidth=6;ctx.strokeStyle=col;ctx.stroke();
  line(-7,-18,-7+run,0,8,O);line(-7,-18,-7+run,0,5.5,col);if(o.peg){line(7,-18,7,0,6,'#8a5a32');}else{line(7,-18,7-run,0,8,O);line(7,-18,7-run,0,5.5,col);}
  rr(-15,-50,30,34,10);ctx.fillStyle=coat;ctx.fill();stroke(2.5);ctx.fillStyle='#ffd23f';for(let i=0;i<3;i++)circ(4,-42+i*9,2,'#ffd23f');line(-15,-22,15,-22,4,'#3b2412');
  if(o.medal){circ(-4,-38,5,'#ffd23f');ctx.beginPath();ctx.arc(-4,-38,5,0,TAU);stroke(1.5);}
  line(12,-44,22,o.wave?-60:-30,7,O);line(12,-44,22,o.wave?-60:-30,5,col);if(o.hook)ctx.beginPath(),ctx.arc(24,o.wave?-64:-26,5,0,PI*1.3),stroke(3,'#ccc');
  ctx.beginPath();ctx.arc(0,-64,16,0,TAU);ctx.fillStyle=col;ctx.fill();stroke(2.5);poly([[-14,-72],[-12,-88],[-4,-77]],col,2);poly([[14,-72],[12,-88],[4,-77]],col,2);
  for(let i=0;i<3;i++)line(-12,-66+i*4,-4,-66+i*4,2,'#c05a10');
  circ(6,-66,4,'#fff');circ(7,-66,2.2,O);if(o.patch!==false){ell(-5,-66,5,5,'#111');line(-16,-72,12,-62,2,'#111');}else{circ(-5,-66,4,'#fff');circ(-4,-66,2.2,O);}
  ell(1,-59,3,2,'#ff8fab');line(1,-57,-3,-54,1.5,O);line(1,-57,5,-54,1.5,O);for(const sd of[-1,1]){line(sd*4,-58,sd*16,-60,1.2,O);line(sd*4,-57,sd*16,-55,1.2,O);}
  if(o.mood==='angry')line(2,-73,11,-70,3,O);if(o.mood==='sad')line(2,-70,11,-73,3,O);
  if(o.hat!==false){poly([[-22,-74],[22,-74],[14,-92],[-14,-92]],'#1b1b1b',2);circ(0,-84,3.5,'#fff');line(-3,-81,3,-87,1.5,'#fff');line(3,-81,-3,-87,1.5,'#fff');}
  ctx.restore();}
function parrot(x,y,f,t,o){o=o||{};const s=o.s||1,fl=o.fly?Math.sin(t*14):0;ctx.save();ctx.translate(x,y);ctx.scale(f*s,s);
  poly([[-18,4],[-34,14],[-30,2]],'#1d6fa3',1.5);ctx.save();ctx.translate(-2,-4);ctx.rotate(-0.5-fl*0.8);ell(-10,0,16,7,'#2f9e44');ctx.restore();
  ell(0,0,18,13,'#e63946');ctx.beginPath();ctx.ellipse(0,0,18,13,0,0,TAU);stroke(2);circ(14,-10,9,'#e63946');ctx.beginPath();ctx.arc(14,-10,9,0,TAU);stroke(2);
  ctx.beginPath();ctx.moveTo(20,-12);ctx.quadraticCurveTo(30,-8,22,-2);ctx.closePath();ctx.fillStyle='#ffd23f';ctx.fill();stroke(1.5);circ(16,-13,3,'#fff');circ(17,-13,1.6,O);
  if(o.hat)poly([[6,-18],[22,-18],[18,-26],[10,-26]],'#111',1.5);ctx.save();ctx.translate(0,-2);ctx.rotate(-0.2-fl*1);ell(-8,0,15,6,'#3a86ff');ctx.restore();ctx.restore();}
const CHARS={
  barnacle:(x,y,f,pose,t,o)=>{o=o||{};cat(x,y,f,t,{s:o.s||1.15,run:pose==='fly'||pose==='run',peg:1,hook:1,wave:pose==='cheer'||pose==='talk',medal:o.medal,mood:o.mood});},
  mog:(x,y,f,pose,t,o)=>{o=o||{};cat(x,y,f,t,{s:o.s||1.05,col:'#6c757d',coat:'#264653',patch:false,run:pose==='run',wave:pose==='cheer',mood:o.mood});},
  polly:(x,y,f,pose,t,o)=>parrot(x,y-50,f,t,{s:1.3,fly:pose==='fly',hat:1})
};
/* ---------- backgrounds ---------- */
const bgBase=K.bg({sky:['#5aaef0','#aedcfb','#fff1d8'],sun:[0.78,0.16],layers:[['sea',{y:340,c1:'#3d8fc4',c2:'#1d5a8a'}],['prop',{f:0.22,gap:820,base:372,draw:(x,y,k,t)=>K.warship(x+300,y,0.9,t)}],
  ['prop',{f:0.4,gap:360,base:440,draw:(x,y,k,t)=>{rr(x,y-90,160,90,4);ctx.fillStyle='#8d99a6';ctx.fill();stroke(2);ctx.fillStyle='#5b6570';for(let i=0;i<4;i++)ctx.fillRect(x+12+i*38,y-70,22,16);line(x+180,y,x+180,y-140,4,'#ccc');ctx.fillStyle='#1d2a44';ctx.fillRect(x+182,y-140,40,24);ctx.fillStyle='#fff';ctx.fillRect(x+182,y-131,40,6);ctx.fillRect(x+199,y-140,6,24);ctx.fillStyle='#c8102e';ctx.fillRect(x+182,y-130,40,3);ctx.fillRect(x+200,y-140,3,24);}}]]});
const bgAssault=K.bg({sky:['#78b8e6','#bfe0f5','#eef6e0'],layers:[['hills',{f:0.15,base:380,amp:18,col:'#8fb070'}],['prop',{f:0.4,gap:300,base:450,draw:(x,y)=>{for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(x+20+i*34,y-14,14,0,TAU);stroke(6,'#222');}line(x+180,y,x+180,y-120,5,'#6b4a2a');line(x+260,y,x+260,y-120,5,'#6b4a2a');ctx.strokeStyle='rgba(60,40,20,.8)';ctx.lineWidth=2;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(x+180,y-120+i*20);ctx.lineTo(x+260,y-120+i*20);ctx.stroke();ctx.beginPath();ctx.moveTo(x+180+i*16,y-120);ctx.lineTo(x+180+i*16,y);ctx.stroke();}}}],['band',{y:465,f:0.6,col:'#6b8f4a'}]]});
function bgCarrier(cx,cy,t){sky('#5aaef0','#aedcfb','#e6f4ff');sunAt(W*0.3,90);clouds(cx,cy,t);seaBand(380-cy*0.1,'#2d7fb8','#174a78',cx,t);
  period(cx*0.15,1100,(x)=>{const y=200+Math.sin(t*0.8+x)*10;ctx.save();ctx.translate(x+500+((t*120)%1100),y);ctx.fillStyle='#7b8794';poly([[-40,0],[40,-4],[50,0],[40,4]],'#7b8794',2);poly([[-6,0],[-22,-20],[4,-2]],'#6b7784',1.5);poly([[-6,0],[-22,20],[4,2]],'#6b7784',1.5);poly([[-38,0],[-46,-12],[-30,-1]],'#6b7784',1.5);ctx.restore();});
  ctx.fillStyle='#4a5260';ctx.fillRect(0,440-cy*0.3,W,H);period(cx*0.3,400,(x)=>{ctx.fillStyle='#fff';ctx.fillRect(x,446-cy*0.3,140,6);});}
function bgSub(cx,cy,t){K.bg({sky:['#0b3d5c','#0f5a80','#13789e'],clouds:false,rays:1,bubbles:1,layers:[['prop',{f:0.3,gap:180,base:480,draw:(x,y,k,t)=>{for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(x+i*14,y);for(let j=1;j<6;j++)ctx.lineTo(x+i*14+Math.sin(t*2+j+k)*8,y-j*22);stroke(6,'#1f8a5a');}}}],
  ['prop',{f:0.2,gap:700,base:300,draw:(x,y,k,t)=>{const fx=x+((t*30*(k%2?1:-1))%700);ctx.save();ctx.translate(fx,y+((k*37)%120));ctx.scale(k%2?1:-1,1);for(let i=0;i<5;i++)ell(i*-18,(i%2)*10,8,5,'rgba(255,200,60,.6)');ctx.restore();}}]]})(cx,cy,t);}
const bgIsland=K.bg({sky:['#3fa9f5','#9fd8fb','#fff1c4'],sun:[0.8,0.14],layers:[['sea',{y:350,c1:'#2ec4b6',c2:'#118ab2'}],['prop',{f:0.25,gap:640,base:372,draw:(x,y,k,t)=>{ell(x+200,y,140,26,'#f4d58d');for(let i=0;i<2;i++){const px=x+160+i*70;ctx.beginPath();ctx.moveTo(px,y);ctx.quadraticCurveTo(px+10,y-60,px+(i?16:-8),y-110);stroke(8,'#8a5a32');for(let j=0;j<5;j++){ctx.save();ctx.translate(px+(i?16:-8),y-110);ctx.rotate(j*1.25+Math.sin(t*2)*0.05);ell(26,0,30,7,'#2f9e44');ctx.restore();}}}}],
  ['prop',{f:0.4,gap:560,base:430,draw:(x,y)=>{poly([[x+40,y],[x+120,y-140],[x+200,y]],'#7a6a5a');poly([[x+100,y-110],[x+120,y-140],[x+140,y-110]],'#fff');rr(x+104,y-90,32,24,4);ctx.fillStyle='#111';ctx.fill();circ(x+114,y-80,4,'#fff');circ(x+126,y-80,4,'#fff');}}]]});
function bgGalleon(cx,cy,t){K.bg({sky:['#06202e','#0a3347','#0d4660'],clouds:false,rays:1,bubbles:1,layers:[['prop',{f:0.25,gap:800,base:470,draw:(x,y,k,t)=>{ctx.save();ctx.translate(x+300,y);ctx.rotate(-0.15);ctx.globalAlpha=0.6;K.ship(0,0,1,0,{hull:'#3b2a20',stripe:'#5a4a30',sail:'#5d6d6a'});ctx.restore();}}],
  ['prop',{f:0.45,gap:300,base:500,draw:(x,y,k)=>{rr(x+40,y-40,60,40,6);ctx.fillStyle='#6b4a2a';ctx.fill();stroke(2);ctx.fillStyle='#ffd23f';ctx.fillRect(x+44,y-44,52,8);for(let i=0;i<4;i++)circ(x+50+i*12,y-48,5,'#ffd23f');}}]]})(cx,cy,t);}
function bgStormSea(cx,cy,t){sky('#1a2238','#2b3655','#3e4c70');K.rain(t);if(((t*1.3)%5)<0.1)flash=Math.max(flash,0.25);
  ctx.fillStyle='#1f3a5f';ctx.beginPath();ctx.moveTo(0,H);for(let x=0;x<=W+20;x+=20)ctx.lineTo(x,380-cy*0.12+Math.sin(x*0.02+t*2)*24+Math.sin(x*0.05-t*3)*10);ctx.lineTo(W,H);ctx.fill();
  period(cx*0.25,900,(x,k)=>{ctx.save();ctx.translate(x+400,380-cy*0.12+Math.sin(t*2+k)*14);ctx.rotate(Math.sin(t*1.5+k)*0.1);K.ship(0,0,0.6,0,{hull:'#2b2b2b',stripe:'#e63946',sail:'#333',flag:(fx,fy)=>{ctx.fillStyle='#111';ctx.fillRect(fx,fy,30,20);circ(fx+15,fy+10,5,'#fff');}});ctx.restore();});}
function bgWhisker(cx,cy,t){sky('#ff8c42','#ffb36b','#ffd6a0');sunAt(W*0.5,330,'#fff1b8');seaBand(360-cy*0.1,'#e07a5f','#7a3e5a',cx,t);
  period(cx*0.3,600,(x,k)=>{line(x+300,480-cy*0.2,x+300,40-cy*0.2,10,'#5d3a1a');poly([[x+230,90-cy*0.2],[x+370,90-cy*0.2],[x+360,260-cy*0.2],[x+240,260-cy*0.2]],'#2b2b2b',2);ctx.save();ctx.translate(x+300,170-cy*0.2);circ(0,0,26,'#fff');circ(-9,-4,6,'#2b2b2b');circ(9,-4,6,'#2b2b2b');poly([[-14,-18],[-6,-34],[-2,-20]],'#fff');poly([[14,-18],[6,-34],[2,-20]],'#fff');ctx.restore();});}
const TH={
  base:{bg:bgBase,pit:['#1d5a8a','#3d8fc4'],music:'navy',arch:'#1d2a44',topStyle:'tarmac',top:'#6c727c',body:'#8d99a6',deep:'#7b8794',block:'metal',ow:'grate',mp:'#ffd23f',cr:'#a0aab4',spike:'spike'},
  assault:{bg:bgAssault,pit:['#5a4a2a','#7a6a3a'],music:'navy',arch:'#2f6b3a',topStyle:'grass',grassCol:'#6b8f4a',body:'#6b5030',deep:'#5a4226',block:'hay',ow:'rope',mp:'#8b5e3c',cr:'#8a7a5a',spike:'spike'},
  carrier:{bg:bgCarrier,pit:['#174a78','#2d7fb8'],music:'navy',arch:'#1d2a44',topStyle:'tarmac',top:'#5b6068',body:'#4a5260',deep:'#3c434f',block:'metal',ow:'grate',mp:'#ffd23f',cr:'#7b8794',spike:'spike'},
  sub:{bg:bgSub,pit:['#0b3d5c','#13789e'],music:'deep',arch:'#118ab2',topStyle:'sand',top:'#d9c08a',body:'#a08a5a',deep:'#8a764a',block:'rock',rock:'#5a7a7a',ow:'leaf',mp:'#f4a261',cr:'#9a8a6a',water:'rgba(30,120,200,.22)'},
  island:{bg:bgIsland,pit:['#118ab2','#2ec4b6'],music:'shanty',arch:'#8b1e1e',top:'#f7e3a1',body:'#e0c27a',deep:'#cda968',grassCol:'#4caf50',block:'barrel',ow:'plank',mp:'#8b5e3c',cr:'#e8d29a'},
  galleon:{bg:bgGalleon,pit:['#06202e','#0d4660'],music:'deep',arch:'#5a4a30',topStyle:'wood',top:'#5a4a3a',body:'#3b2a20',deep:'#2e2118',block:'barrel',ow:'plank',mp:'#2a9d8f',cr:'#4a3a2a',water:'rgba(10,60,90,.3)',dark:1},
  stormsea:{bg:bgStormSea,pit:['#0f1f38','#1f3a5f'],music:'storm2',arch:'#2b2b2b',topStyle:'wood',top:'#8a6a4a',body:'#5d3a1a',deep:'#4a2e14',block:'barrel',ow:'rope',mp:'#e63946',cr:'#7a5a3a',dark:1},
  whisker:{bg:bgWhisker,pit:['#7a3e5a','#e07a5f'],music:'shanty',arch:'#111',topStyle:'wood',top:'#a0703c',body:'#6e4a2a',deep:'#5c3e24',block:'barrel',ow:'rope',mp:'#ffd23f',cr:'#8a6a4a'}
};
const SONGS={
  navy:{bpm:144,spb:8,wave:'p25',vol:0.14,bass:'bounce',drum:'pop',ch:'C C G G C F G C',mel:['G4 . C5 . C5 . E5 .','G5 - - - E5 . C5 .','D5 . B4 . G4 . B4 .','D5 - - - G4 . . .','C5 . E5 . G5 . C6 .','A5 . F5 . A5 . C6 .','B5 . G5 . D5 . F5 .','E5 - C5 - C5 . . .']},
  shanty:{bpm:180,spb:6,wave:'p12',vol:0.13,vib:1,bass:'waltz',drum:'waltz',ch:'Dm Dm C C Dm Dm A Dm',mel:['A4 - D5 - D5 -','D5 - E5 - F5 -','G5 - E5 - C5 -','E5 - - - . .','A5 - F5 - D5 -','D5 - E5 - F5 -','E5 - C#5 - A4 -','D5 - - - . .']},
  deep:{bpm:96,spb:8,wave:'triangle',vol:0.22,bass:'bounce',drum:'waltz',ch:'Am F C G',mel:['E5 - - - A5 - - -','C6 - - - A5 - - -','G5 - - - E5 - - -','D5 - - - . . . .']},
  storm2:{bpm:170,spb:8,wave:'sawtooth',vol:0.085,bass:'drive',drum:'boss',ch:'Dm Dm Gm A Dm Bb A A',mel:['D5 . D5 F5 . D5 A5 G5','F5 . E5 . D5 . C5 .','Bb4 . D5 . G5 . Bb5 .','A5 - - - C#5 - E5 -','D5 . F5 . A5 . D6 .','D6 . Bb5 . F5 . D5 .','C#5 . E5 . A5 . G5 .','A5 - - - . . . .']}
};
/* ---------- enemies ---------- */
const EN={
  crabP:{beh:'walker',w:36,h:26,speed:64,draw(e,t){ctx.translate(e.x+e.w/2,e.y+e.h);crabShape(t,e.dir,{bandana:1,col:'#e2552a'});}},
  parrot:{beh:'flyer',w:38,h:28,draw(e,t){parrot(e.x+e.w/2,e.y+e.h/2,e.dir,t,{fly:1,s:0.8,hat:1});}},
  barrel:{beh:'roller',w:32,h:32,speed:130,draw(e,t){const cx=e.x+e.w/2,y=e.y+e.h/2;ctx.save();ctx.translate(cx,y);ctx.rotate(e.a||0);circ(0,0,16,'#9c6b3d');ctx.beginPath();ctx.arc(0,0,16,0,TAU);stroke(2);ctx.beginPath();ctx.arc(0,0,10,0,TAU);stroke(2,'#444');line(-16,0,16,0,2,'#5d3a17');ctx.restore();eyes(cx+e.dir*3,y-3,3.6,e.dir,1);}},
  puffer:{beh:'bouncer',w:32,h:32,draw(e,t){const cx=e.x+e.w/2,y=e.y+e.h/2,r=e.sq>0?18:14;ctx.strokeStyle=O;ctx.lineWidth=2;for(let i=0;i<12;i++){const a=i*TAU/12;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r,y+Math.sin(a)*r);ctx.lineTo(cx+Math.cos(a)*(r+6),y+Math.sin(a)*(r+6));ctx.stroke();}circ(cx,y,r,'#ffd166');ctx.beginPath();ctx.arc(cx,y,r,0,TAU);stroke(2);eyes(cx+e.dir*3,y-3,3.4,e.dir,1);}},
  jellyN:{beh:'jelly',w:32,h:34,draw(e,t){const cx=e.x+e.w/2,y=e.y+12;glow(cx,y,26,'rgba(140,200,255,');for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(cx+i*6,y+4);ctx.quadraticCurveTo(cx+i*6+Math.sin(t*6+i)*6,y+16,cx+i*6,y+26);stroke(2.5,'rgba(140,190,255,.85)');}ctx.beginPath();ctx.arc(cx,y+4,17,PI,0);ctx.closePath();ctx.fillStyle='rgba(150,200,255,.85)';ctx.fill();stroke(2);circ(cx-5,y-3,2.4,O);circ(cx+5,y-3,2.4,O);}},
  deckhand:{beh:'thrower',w:34,h:48,shot:'bone',draw(e,t){cat(e.x+e.w/2,e.y+e.h,e.dir,t,{s:0.62,col:'#a0a0a0',coat:'#2b4a7a',wave:e.thr>0,hat:false});}},
  sharky:{beh:'charger',w:50,h:40,speed:66,draw(e,t){const cx=e.x+e.w/2,b=e.y+e.h,ch=e.chg>0,sw=Math.sin(t*(ch?30:10))*5;ctx.save();ctx.translate(cx,b);ctx.scale(e.dir,1);line(-8,-10,-8+sw,0,5,'#6c7a89');line(8,-10,8-sw,0,5,'#6c7a89');rr(-14,-4,12,5,2);ctx.fillStyle='#e63946';ctx.fill();rr(2,-4,12,5,2);ctx.fill();
    ctx.beginPath();ctx.ellipse(0,-22,26,13,0,0,TAU);ctx.fillStyle='#8d99a6';ctx.fill();stroke(2);ell(4,-17,16,6,'#e9ecef');poly([[-4,-34],[4,-50],[10,-32]],'#8d99a6',2);poly([[-26,-22],[-38,-32],[-36,-12]],'#8d99a6',2);circ(16,-26,3,'#fff');circ(17,-26,1.6,O);for(let i=0;i<4;i++)poly([[12+i*4,-17],[14+i*4,-12],[16+i*4,-17]],'#fff');ctx.restore();}},
  angler:{beh:'fish',w:44,h:30,speed:80,draw(e,t){const cx=e.x+e.w/2,y=e.y+e.h/2;ctx.save();ctx.translate(cx,y);ctx.scale(e.dir,1);line(6,-12,16,-28,2,'#333');glow(18,-30,14,'rgba(255,255,140,');circ(18,-30,4,'#fff36b');ell(0,0,22,16,'#4a5a6a');ctx.beginPath();ctx.ellipse(0,0,22,16,0,0,TAU);stroke(2);poly([[-20,0],[-32,-10],[-32,10]],'#4a5a6a',2);
    for(let i=0;i<4;i++)poly([[6+i*4,4],[8+i*4,10],[10+i*4,4]],'#fff');circ(10,-5,4,'#fff');circ(11,-5,2,O);ctx.restore();}},
  clam:{beh:'popper',w:44,h:40,draw(e,t){const cx=e.x+e.w/2,y=e.y+16,o=(e.pop||0)*10;ell(cx,y+10,22,10,'#b5838d');ctx.beginPath();ctx.ellipse(cx,y+10,22,10,0,0,TAU);stroke(2);ctx.beginPath();ctx.ellipse(cx,y+2-o,22,10,0,PI,0);ctx.fillStyle='#e5989b';ctx.fill();stroke(2);circ(cx,y+6,6,'#fff');eyes(cx,y-6-o,3,0,1);}}
};
const SHOTS={
  bone:{splat:'#eee',draw(s){ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);line(-9,0,9,0,4,'#f1f1f1');for(const sx of[-9,9]){circ(sx,-3,3,'#f1f1f1');circ(sx,3,3,'#f1f1f1');}ctx.restore();}},
  pearl:{splat:'#fff',draw(s){glow(s.x,s.y,s.r*1.8,'rgba(255,240,255,');circ(s.x,s.y,s.r,'#fdf0ff');ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,TAU);stroke(2);}},
  medalShot:{draw(s){circ(s.x,s.y,s.r,s.friendly?'#7cfc7c':'#ffd23f');ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,TAU);stroke(2);star5(s.x,s.y,s.r*0.6,'#fff');}}
};
const RIDES={turtle:{name:'Sea Turtle',time:14,speed:1.2,jump:1.1,smash:true,seat:24,draw(x,y,f,t,m){ctx.save();ctx.translate(x,y);ctx.scale(f,1);const sw=m?Math.sin(t*12)*6:0;for(const[lx,ph]of[[-14,1],[14,-1]]){ell(lx+sw*ph,-6,10,6,'#52b788');}ell(26,-18,10,8,'#52b788');ctx.beginPath();ctx.ellipse(26,-18,10,8,0,0,TAU);stroke(2);circ(30,-20,2,O);
  ctx.beginPath();ctx.ellipse(0,-16,26,16,0,PI,0);ctx.closePath();ctx.fillStyle='#2d6a4f';ctx.fill();stroke(2.5);for(let i=0;i<3;i++)ell(-12+i*12,-22,5,4,'#40916c');ctx.restore();}}};
/* ---------- bosses ---------- */
const BOSS={
  scuttle:{type:'charger',name:'Bosun Scuttle',line:"Arr! Clack! Nobody gets past the Bosun!",shot:'bubble',
    draw(b,t){ctx.translate(b.x+b.w/2,b.fy);ctx.scale(2.6,2.6);crabShape(t*(b.st==='charge'?2:1),b.f,{angry:b.st!=='walk',bandana:1,col:'#d1495b'});}},
  dan:{type:'popper',name:'Digger Dan',line:"Diggin' fer treasure! You're in me way, sailor!",mound:'#6b5030',shot:'rock',
    draw(b,t){ctx.translate(b.x+b.w/2,b.y+b.h);ctx.beginPath();ctx.ellipse(0,-38,34,40,0,0,TAU);ctx.fillStyle='#6d4c41';ctx.fill();stroke(2.5);ell(0,-30,22,28,'#a1887f');ell(0,-52,12,9,'#f4a3b4');eyes(0,-62,4,0,1);ctx.fillStyle='#e63946';ctx.beginPath();ctx.ellipse(0,-74,26,10,0,PI,0);ctx.fill();stroke(2);line(22,-74,30,-66,4,'#e63946');}},
  polly:{type:'flyer',name:'Polly the Pirate Parrot',line:"SQUAWK! Pieces of eight! Pieces of EIGHT! Get off my flight deck!",hp:5,shot:'rock',
    draw(b,t){parrot(b.cx,b.cy,b.f,t,{s:2.6,fly:b.st!=='stunned',hat:1});}},
  kevin:{type:'slammer',name:'Kraken Kevin',line:"Glub glub! This is MY bit of sea, sunshine!",arm:'#c0392b',cup:'#f5b7b1',shot:'ink',
    head(b,t){const x=b.hx,y=b.hy;ctx.beginPath();ctx.ellipse(x,y,90,82,0,0,TAU);ctx.fillStyle='#c0392b';ctx.fill();stroke(4);for(let i=0;i<5;i++)circ(x-50+i*25,y-40+Math.abs(i-2)*-6,7,'#e6776a');eyes(x,y-6,17,0,1);poly([[x-40,y-80],[x+40,y-80],[x+30,y-110],[x-30,y-110]],'#111',3);circ(x,y-95,7,'#fff');}},
  pete:{type:'keeper',name:'One-Glove Pete',line:"Arr! I've only got one glove, but it's a BIG one!",
    draw(b,t){drawGull(b.x+b.w/2,b.y+b.h/2,-1,t,{s:1,body:'#2b2b2b',num:'0',gloves:1,fly:true,carry:true,sad:b.sulk>0,hat:'pirate'});}},
  puffers:{type:'splitter',name:'The Pufferfish Posse',line:"Puff! Puff! We get BIGGER when we're cross!",
    ball(q,t){ctx.strokeStyle=O;ctx.lineWidth=Math.max(2,q.r*0.06);for(let i=0;i<14;i++){const a=i*TAU/14+q.a;ctx.beginPath();ctx.moveTo(Math.cos(a)*q.r,Math.sin(a)*q.r);ctx.lineTo(Math.cos(a)*q.r*1.18,Math.sin(a)*q.r*1.18);ctx.stroke();}ctx.beginPath();ctx.arc(0,0,q.r,0,TAU);ctx.fillStyle='#ffd166';ctx.fill();stroke(3);ell(0,q.r*0.3,q.r*0.6,q.r*0.4,'#fff3c4');}},
  mog:{type:'cannoneer',name:'First Mate Mog',line:"The Cap'n says NO sailors on our sea! FIRE!",w:90,h:100,shot:'cannon',
    draw(b,t){cat(b.x+b.w/2,b.y+b.h,b.f,t,{s:1.25,col:'#6c757d',coat:'#264653',patch:false,wave:b.st==='fire'});rr(b.x+b.w/2+b.f*30-18,b.y+b.h-34,36,22,8);ctx.fillStyle='#333';ctx.fill();stroke(2);}}
};
const FINAL={type:'cannoneer',name:'Captain Barnacle',line:"ARRR! This shiny treasure AND this tiny first mate are MINE! Fire the cannons, ye scurvy kittens!",hp:8,helper:'dad',hp2:4,w:96,h:110,shot:'cannon',
  draw(b,t){cat(b.x+b.w/2,b.y+b.h,b.f,t,{s:1.45,peg:1,hook:1,wave:b.st==='fire',medal:b.phase<2,mood:b.phase>=2?'angry':null});},
  phaseLines:{rage:"Enough! Lock the little one in the brig!",reggie:"MASE! I not pirate! I want DADDY!",mason:"Admiral Mason is coming, Reg! Hold on!",hug:"Navy rule number one: never leave your brother behind.",
    helperIntro:"Lt Cdr Dad reporting! Brilliant work, son. Catch these!",shock:"The NAVY?! On MY ship?! ...Battle stations!",go:"Dad! Pass me the heart balls!"}};
/* ---------- story ---------- */
const intro={bg:'base',music:'navy',cast:{dad:{x:0.5,f:-1},mum:{x:0.3,f:1},mason:{x:0.16,f:1},archie:{x:0.06,f:1},reggie:{x:0.4,f:1},barnacle:{x:1.25,f:-1},mog:{x:1.35,f:-1}},steps:[
  {title:'Chapter 4: Pirates vs the Navy',sub:'Navy Day at the base',d:3},
  {narr:"It's Navy Day! Dad has just been given a shiny medal for being brilliant at his job."},
  {say:['dad',"Right, family photo! Reggie, you can hold my medal. CAREFULLY."]},
  {say:['reggie',"SHINY! Daddy shiny! I shiny now!"],sfx:'giggle'},
  {say:['mason',"Dad, why is there a pirate ship in the harbour?"]},
  {say:['dad',"Don't be silly, son, there are no pirates at Navy D-"]},
  {moves:[['barnacle',0.62,'g',1.2],['mog',0.74,'g',1.4]],sfx:'horn'},
  {say:['barnacle',"ARRR! Shiny TREASURE! And a tiny first mate to carry it!"]},
  {say:['reggie',"Kitty! Big kitty in a hat!"]},
  {carry:['reggie','barnacle'],sfx:'whoosh',d:0.3},
  {say:['barnacle',"Captain Barnacle never leaves treasure behind! To the Salty Whisker! ARRR!"]},
  {moves:[['barnacle',1.3,'g',1.2],['mog',1.4,'g',1.2]]},
  {set:{mum:{mood:'sad'}},say:['mum',"A CAT?! A pirate CAT?! Four times! FOUR!"]},
  {say:['dad',"Mason. Stand up straight. As of right now, you are a Royal Navy Cadet."]},
  {pose:['mason','salute'],say:['mason',"Aye aye, Dad! I mean... SIR!"]},
  {say:['dad',"Your mission: rescue Able Baby Reggie and my medal. Do well and you'll be promoted every step of the way."]},
  {say:['archie',"Do I get promoted too?"]},
  {say:['dad',"You're... Chief Cousin. Now go, team!"]},
  {say:['mum',"I'm holding EVERYONE'S hand from now on. Even the dog's. We haven't got a dog."]}
]};
const mid={bg:'whisker',music:'shanty',cast:{barnacle:{x:0.55,f:-1},mog:{x:0.75,f:-1},reggie:{x:0.4,f:1},polly:{x:0.68,y:0.4,f:-1}},steps:[
  {narr:"Meanwhile, aboard the Salty Whisker..."},
  {say:['barnacle',"Now, tiny first mate. Repeat after me: ARRRR!"]},
  {say:['reggie',"Arrrr... MASE IS BEST, ARRR!"],sfx:'giggle'},
  {say:['polly',"Mase is best! Mase is best! SQUAWK!"]},
  {say:['barnacle',"Polly! Stop it! Don't encourage him!"]},
  {say:['mog',"Cap'n, he keeps saying his big brother is coming. And he's... getting promoted."]},
  {say:['barnacle',"Pah! No brother can sail through a STORM! Full speed to Pirate Island!"]},
  {say:['reggie',"Mase CAN. Mase can do ANYTHING."]}
]};
const outro={bg:'whisker',music:'navy',cast:{mason:{x:0.25,f:1},reggie:{x:0.36,f:-1},dad:{x:0.13,f:1},barnacle:{x:0.7,f:-1,mood:'sad'},mog:{x:0.85,f:-1},archie:{x:0.04,f:1}},steps:[
  {narr:"Captain Barnacle drops his sword with a sad little clang."},
  {say:['barnacle',"I surrender. Here... the shiny medal. I just wanted ONE shiny thing. Pirates never get medals."]},
  {say:['reggie',"Kitty sad. ...Kitty can have my sticker. It says 'Good Boy'."]},
  {say:['barnacle',"A sticker?! For ME?! ...Sniff. Best treasure EVER."],fx:'hearts'},
  {say:['dad',"Mason. For outstanding bravery, I'm promoting you to... Admiral."]},
  {pose:['mason','salute'],say:['mason',"Thanks, Dad!"]},
  {say:['dad',"...Er. I think you outrank me now. Thanks... SIR."]},
  {say:['archie',"Chief Cousin reporting! Can I be an Admiral too?"]},
  {say:['mason',"You can be Vice-Admiral, Archie."]},
  {say:['reggie',"Me! Me! I Admiral BABY!"],sfx:'giggle'},
  {say:['dad',"Tomorrow, we're having a relaxing family day at Folly Farm. Animals, rides, ice cream. Nice and safe."]},
  {say:['reggie',"Animals! I roar! I REGGIERILLA! RAAAWR!"]},
  {say:['mason',"Please don't roar at the animals, Reg."]},
  {title:'World 4 complete!',sub:'Next: Folly Farm',d:2.8}
]};
MBR.registerWorld({
  id:'navy',order:4,name:'Pirates vs Navy',color:'#1d2a44',reward:'navy',
  carrier:'barnacle',helper:'dad',
  ranks:['Able Seaman','Leading Hand','Petty Officer','Midshipman','Sub Lieutenant','Lieutenant','Commander','Admiral'],
  toys:['boat','duck','teddy','ball','dummy','car'],
  themes:TH,songs:SONGS,enemies:EN,shots:SHOTS,chars:CHARS,rides:RIDES,rideKinds:['turtle'],
  names:{barnacle:'Captain Barnacle',mog:'First Mate Mog',polly:'Polly'},cols:{barnacle:'#8b1e1e',mog:'#264653',polly:'#e63946'},
  carry:{barnacle:{ground:true,rx:-2,ry:-102,rpose:'sit',sfx:'horn'}},
  roles:{walker:['crabP'],flyer:['parrot'],roller:['barrel'],bouncer:['puffer'],jelly:['jellyN'],thrower:['deckhand'],charger:['sharky'],fish:['angler'],popper:['clam'],hopper:['puffer']},
  mix:{cannon:1.6,water:1.2,urchins:1,crumble:1,wall:1,ride:0.6},
  levels:[
    {name:'Naval Base',theme:'base',boss:'scuttle',mix:{boxes:2.5,cannon:1,water:0.5}},
    {name:'Assault Course',theme:'assault',boss:'dan',mix:{wall:2.5,climb:2.5,spring:2.5,poppers:1.5,cannon:0.5,water:0}},
    {name:'Carrier Flight Deck',theme:'carrier',boss:'polly',mix:{conveyor:3,gap:3,cannon:1.5,water:0,urchins:0}},
    {name:'Submarine Dive',theme:'sub',boss:'kevin',flood:1,mix:{cannon:0,islands:3,tower:2.5,stairs:2}},
    {name:'Pirate Island',theme:'island',boss:'pete',mix:{ride:2,poppers:2,water:1.5,gauntlet:2}},
    {name:'Sunken Galleon',theme:'galleon',boss:'puffers',flood:1,mix:{cannon:0,boxes:2.5,tower:2.5,crumble:2}},
    {name:'Stormy Seas',theme:'stormsea',boss:'mog',mix:{cannon:2.5,gap:3.5,mover:3,crumble:2},feats:['crumble']},
    {name:'The Salty Whisker',theme:'whisker',boss:null,mix:{cannon:3,boxes:2,highroad:3,gauntlet:2.5,wall:2}}
  ],
  bosses:BOSS,final:FINAL,
  levelLines:[
    ["Kitty! Fast kitty! Wheee!","Arrr! Catch us if ye can, sailor!"],
    ["Climb! Mase, I climbing! ...Kitty climbing.","Over the nets, me hearties!"],
    ["Planes! WHOOSH! Big planes!","Avast! Stowaways on a Navy ship!"],
    ["Bubbles! Fishies! Hello fishy!","Into the deep, where no sailor dares!"],
    ["Sand! Castle! I build castle!","Welcome to Pirate Island! Population: ME!"],
    ["Old boat. Sleepy boat. Shhh.","Ye'll never find us in the sunken galleon!"],
    ["Wobbly! Wobbly sea! Uh-oh tummy.","Batten down the hatches! ARRR!"],
    ["Mase coming! Mase is ADMIRAL nearly!","To the Salty Whisker! Raise the cat flag!"]
  ],
  winLines:[
    ["Bosun! Ye've been beaten by a CADET?!","Mase win! Mase SAILOR!"],
    ["Dan, stop digging! There's no treasure!","Mole go home!"],
    ["Polly! Come back here, ye feather duster!","Birdy fly away! Bye Polly!"],
    ["Kevin! Ye big wet wobble!","Octopus wave bye! Bye Kevin!"],
    ["Pete! What use is ONE glove?!","GOAL! I build goal castle!"],
    ["Pufferfish! Un-puff yerselves!","Spiky balls go pop!"],
    ["Mog! The CAP'N is disappointed!","Grey kitty sad!"],
    ["",""]
  ],
  nextLines:["Promoted! Able Seaman Mason!","Leading Hand! Not bad!","Petty Officer Mason, reporting!","Midshipman! Out of the water!","Sub Lieutenant! Nearly!","Lieutenant Mason! Dad's gonna be jealous!","COMMANDER! One more!","Reggie's safe!"],
  helperLines:["Cadet! Supplies for you. Carry on!","Watch out for cannons, son - kick the cannonballs back!","Ride the sea turtle - it smashes crates!","Good work, sailor. Your brother's this way!","Underwater? Tap jump to swim!"],
  preBoss:["Enemy ahead! Stand by... and GO!","You can do this, son. I'm proud of you.","Navy rule: jump on their heads!"],
  story:{intro,mid,outro}
});
})();
