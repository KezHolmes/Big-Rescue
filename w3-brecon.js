/* =========================================================
   WORLD 3 - THE BRECON BEACONS
   Reggie floats off on balloons. A red kite wants him for her nest.
   Archie joins the rescue and becomes playable.
   ========================================================= */
(function(){
'use strict';
const K=MBRKIT;
function kite(x,y,f,t,o){o=o||{};const s=o.s||1,fl=o.fly===false?0:Math.sin(t*9);ctx.save();ctx.translate(x,y);ctx.scale(f*s,s);ctx.lineJoin='round';
  poly([[-26,-2],[-52,-12],[-44,0],[-52,12]],'#b5542a',2);
  ctx.save();ctx.translate(-2,-6);ctx.rotate(-0.5-fl*0.7);poly([[0,0],[-20,-40],[-44,-46],[-30,-10]],'#7a3b1d',2);ctx.restore();
  ctx.beginPath();ctx.ellipse(0,0,28,15,0,0,TAU);ctx.fillStyle='#c4622d';ctx.fill();stroke(2.5);for(let i=0;i<4;i++)line(-14+i*7,-4,-10+i*7,6,2,'#8a3f1a');
  ctx.beginPath();ctx.arc(24,-12,12,0,TAU);ctx.fillStyle='#d9d4c7';ctx.fill();stroke(2.5);poly([[33,-16],[46,-10],[36,-6]],'#ffd23f',2);line(38,-8,42,-4,2,O);
  circ(27,-15,3.6,'#fff36b');circ(28,-15,1.8,O);if(o.angry)line(20,-22,32,-18,3,O);else if(o.sad)line(20,-18,32,-22,3,O);
  if(o.crown){poly([[16,-22],[16,-34],[21,-27],[25,-36],[29,-27],[33,-34],[33,-22]],'#ffd23f',2);}
  line(-4,12,-6,22,3,'#ffd23f');line(6,12,8,22,3,'#ffd23f');
  ctx.save();ctx.translate(-2,-2);ctx.rotate(-0.25-fl*0.9);poly([[0,0],[-14,-34],[-40,-40],[-26,-6]],'#9c4a22',2);ctx.restore();ctx.restore();}
function balloons(x,y,t){const cols=['#ff5d8f','#3a86ff','#ffd23f','#06d6a0','#ff9f1c'];for(let i=0;i<5;i++){const bx=x-24+i*12+Math.sin(t*2+i)*3,by=y-36-((i%2)*16)-Math.abs(i-2)*-4;line(x,y+4,bx,by+14,1.2,'#666');}
  for(let i=0;i<5;i++){const bx=x-24+i*12+Math.sin(t*2+i)*3,by=y-36-((i%2)*16)-Math.abs(i-2)*-4;K.balloon(bx,by,cols[i],13);}}
const CHARS={
  cara:(x,y,f,pose,t,o)=>{o=o||{};const fly=pose==='fly'||o.carrying;if(o.carrying)balloons(x,y-14,t);kite(x,y-(fly?78:30),f,t,{s:o.s||1,fly,angry:o.mood==='angry',sad:o.mood==='sad',crown:1});},
  balloons:(x,y,f,pose,t,o)=>{balloons(x,y-20,t);},
  sheep:(x,y,f,pose,t,o)=>{ctx.save();ctx.translate(x,y);ctx.scale(f,1);for(const[a,b]of[[-12,-26],[0,-32],[12,-26],[-6,-18],[8,-18]])circ(a,b,12,'#fff');ctx.beginPath();ctx.arc(0,-24,20,0,TAU);stroke(2);ell(22,-28,9,8,'#333');circ(25,-30,2,'#fff');line(-8,-8,-8,0,4,'#333');line(8,-8,8,0,4,'#333');ctx.restore();}
};
/* ---------- backgrounds ---------- */
const mtnBg=(o)=>K.bg({sky:o.sky||['#5fb3ee','#b7e3fb','#f2f8e6'],sun:o.sun,stars:o.stars,snow:o.snowfall,rain:o.rain,clouds:o.clouds,layers:[
  ['mtn',{f:0.08,base:o.mb||330,h:o.mh||200,col:o.m1||'#7d93a8',snow:o.snow}],['mtn',{f:0.16,base:(o.mb||330)+60,h:(o.mh||200)*0.7,col:o.m2||'#6a8f6a',snow:o.snow2}],
  ['hills',{f:0.3,base:440,amp:22,col:o.h1||'#7fb069'}],...(o.extra||[])]});
const wall=(x,y,k)=>{ctx.fillStyle='#9a9286';for(let i=0;i<10;i++)rr(x+i*22,y-18-(i%2)*4,24,20,6),ctx.fill();};
const bgPath=mtnBg({sun:[0.8,0.15],extra:[['prop',{f:0.45,gap:420,base:460,draw:(x,y)=>{wall(x,y);}}]]});
const bgMeadow=mtnBg({sun:[0.25,0.14],h1:'#8cc56a',extra:[['fence',{f:0.5,base:470,col:'#f4efe6'}],['prop',{f:0.4,gap:140,base:440,skip:2,draw:(x,y,k,t)=>CHARS.sheep(x,y,k%2?1:-1,'idle',t)}]]});
const bgCanal=mtnBg({sun:[0.7,0.2],extra:[['prop',{f:0.4,gap:520,base:445,draw:(x,y,k,t)=>{rr(x,y-34,220,30,8);ctx.fillStyle=['#2a9d8f','#c8102e','#264653'][k%3];ctx.fill();stroke(2);ctx.fillStyle='#ffd23f';ctx.fillRect(x+10,y-24,200,5);rr(x+40,y-58,140,26,4);ctx.fillStyle='#f4efe6';ctx.fill();stroke(2);for(let i=0;i<5;i++){ctx.fillStyle='#bfe8ff';ctx.fillRect(x+48+i*26,y-52,16,12);}}}],['band',{y:452,f:0.4,col:'#3c7a8a'}]]});
function bgFalls(cx,cy,t){mtnBg({m1:'#5d7a5a',m2:'#4a6b48',h1:'#3f7a45',extra:[['trees',{f:0.35,base:430,col:'#2f6b3a',pine:1}]]})(cx,cy,t);
  period(cx*0.3,700,(x)=>{const y=150-cy*0.15;ctx.fillStyle='#6b6b6b';ctx.fillRect(x+180,y-20,120,24);ctx.fillStyle='rgba(220,240,255,.85)';ctx.fillRect(x+196,y,88,300);ctx.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<8;i++)ctx.fillRect(x+198+i*11,y+((t*240+i*37)%300),4,26);ell(x+240,y+300,80,18,'rgba(255,255,255,.7)');});}
const bgLake=mtnBg({sun:[0.6,0.12],extra:[['sea',{y:380,c1:'#6fb6d9',c2:'#3a7ea8'}],['prop',{f:0.3,gap:600,base:392,draw:(x,y,k,t)=>{ctx.fillStyle='#4a7a3a';ell(x+200,y,90,14,'#4a7a3a');line(x+200,y,x+200,y-50,3,'#4a3a2a');ctx.fillStyle='#fff';poly([[x+202,y-48],[x+230,y-14],[x+202,y-14]],'#fff',1.5);}}]]});
function bgCave(cx,cy,t){sky('#120c18','#22172e','#2e1f3a');ctx.fillStyle='#2b2236';period(cx*0.2,160,(x,k)=>{poly([[x,0],[x+60,0],[x+30,60+(k%3)*30]],'#2b2236');});
  period(cx*0.35,220,(x,k)=>{poly([[x,H],[x+80,H],[x+40,H-80-(k%3)*40]],'#3a2e48');});
  for(let i=0;i<24;i++){const x=((i*173-cx*0.3)%(W+40)+W+40)%(W+40),y=(hsh(i,8)%300)+60;circ(x,y,2,`rgba(120,255,200,${0.3+0.3*Math.sin(t*3+i)})`);}}
const bgRidge=mtnBg({sky:['#8fb8d8','#c9dcea','#eef3f6'],m1:'#9aa8b6',m2:'#7d8b99',h1:'#9aa58a',snow:'#fff',snow2:'#f2f6f9',extra:[]});
const bgSummit=mtnBg({sky:['#6b8fb5','#b8cde0','#f3f7fb'],m1:'#c3ccd6',m2:'#a9b4c0',h1:'#e8eef3',snow:'#fff',snow2:'#fff',snowfall:'rgba(255,255,255,.85)'});
const TH={
  path:{bg:bgPath,pit:['#4a6b48','#5d8a5a'],music:'hills',arch:'#c8102e',topStyle:'grass',body:'#7a6448',deep:'#685538',spk:'rgba(40,20,0,.2)',block:'rock',ow:'plank',mp:'#8b5e3c',cr:'#a89a80',spike:'spike'},
  meadow:{bg:bgMeadow,pit:['#4a6b48','#5d8a5a'],music:'hills',arch:'#2f9e44',topStyle:'grass',grassCol:'#8cc56a',body:'#7a5a3a',deep:'#6a4d31',block:'hay',ow:'plank',mp:'#f4efe6',cr:'#c9b48a'},
  canal:{bg:bgCanal,pit:['#2f5d6a','#3c7a8a'],music:'hills',arch:'#2a9d8f',topStyle:'prom',body:'#8a8070',deep:'#776d5e',block:'brick',brick:'#8a5a44',ow:'plank',mp:'#2a9d8f',cr:'#b0a48e'},
  falls:{bg:bgFalls,pit:['#2f6b8a','#4a9ac0'],music:'hills',arch:'#3f7a45',topStyle:'grass',grassCol:'#3d8b40',body:'#5a5a5a',deep:'#4a4a4a',block:'rock',ow:'leaf',mp:'#6b4a2a',cr:'#7a7a7a',spike:'spike'},
  lake:{bg:bgLake,pit:['#3a7ea8','#6fb6d9'],music:'hills',arch:'#3a7ea8',topStyle:'grass',body:'#7a6448',deep:'#685538',block:'log',ow:'plank',mp:'#b07a45',cr:'#a89a80'},
  cave:{bg:bgCave,pit:['#140d1c','#251a33'],music:'cave',arch:'#7b2cbf',topStyle:'stone',top:'#6b5f7a',body:'#4a3f58',deep:'#3a3048',block:'rock',rock:'#6b5f7a',ow:'rope',mp:'#7b2cbf',cr:'#5a4f6a',spike:'spike',dark:1},
  ridge:{bg:bgRidge,pit:['#5d6d7d','#7d8d9d'],music:'wind',arch:'#5d6d7d',topStyle:'snow',body:'#7d8590',deep:'#6a727d',block:'rock',ow:'plank',mp:'#c8102e',cr:'#9aa3ad',spike:'spike'},
  summit:{bg:bgSummit,pit:['#7d8d9d','#a9b4c0'],music:'wind',arch:'#c8102e',topStyle:'snow',body:'#8d96a0',deep:'#7a838d',block:'rock',rock:'#9aa3ad',ow:'plank',mp:'#3a86ff',cr:'#b0b8c2',spike:'spike'}
};
const SONGS={
  hills:{bpm:160,spb:6,wave:'p12',vol:0.13,vib:1,bass:'waltz',drum:'waltz',ch:'D G D A D G A D',mel:['A4 - D5 - F#5 -','G5 - F#5 - E5 -','F#5 - A5 - F#5 -','E5 - - - . .','D5 - F#5 - A5 -','B5 - A5 - G5 -','F#5 - E5 - C#5 -','D5 - - - . .']},
  cave:{bpm:120,spb:8,wave:'triangle',vol:0.2,bass:'bounce',drum:'pop',ch:'Am Am Dm E',mel:['A4 . . C5 . . E5 .','D5 . . C5 . . B4 .','D5 . . F5 . . A5 .','G#5 - - - E5 - - -']},
  wind:{bpm:168,spb:8,wave:'p25',vol:0.13,bass:'drive',drum:'boss',ch:'Dm Bb C Dm Dm Bb A A',mel:['D5 . F5 . A5 . D6 .','D6 . C6 . A5 . F5 .','E5 . G5 . C6 . E6 .','D6 - - - A5 - - -','F5 . A5 . D6 . F6 .','F6 . D6 . Bb5 . F5 .','E5 . C#6 . A5 . E5 .','A5 - - - . . . .']}
};
/* ---------- enemies ---------- */
const EN={
  hedgehog:{beh:'walker',w:34,h:24,speed:50,draw(e,t){ctx.translate(e.x+e.w/2,e.y+e.h);ctx.scale(e.dir,1);ctx.beginPath();for(let i=0;i<9;i++){const a=PI+i*PI/8;ctx.lineTo(Math.cos(a)*22,-10+Math.sin(a)*18);ctx.lineTo(Math.cos(a+0.17)*14,-10+Math.sin(a+0.17)*12);}ctx.closePath();ctx.fillStyle='#6b4a2a';ctx.fill();stroke(2);
    ell(12,-8,9,7,'#d8b48a');circ(20,-9,2.5,O);circ(13,-11,2,O);}},
  crow:{beh:'flyer',w:36,h:24,draw(e,t){drawGull(e.x+e.w/2,e.y+e.h/2+4,e.dir,t,{fly:1,s:0.5,body:'#2b2d42',wing:'#1b1c2b',wing2:'#11121c'});}},
  frog:{beh:'hopper',w:30,h:22,draw(e,t){const cx=e.x+e.w/2;ctx.translate(cx,e.y+e.h);const air=!e.ground;ell(0,-10,15,air?12:9,'#52b788');ctx.beginPath();ctx.ellipse(0,-10,15,air?12:9,0,0,TAU);stroke(2);circ(-7,-20,5,'#52b788');circ(7,-20,5,'#52b788');circ(-7,-20,2.4,O);circ(7,-20,2.4,O);ctx.beginPath();ctx.arc(0,-8,6,0.2,PI-0.2);stroke(1.8);}},
  boulder:{beh:'roller',w:32,h:32,speed:125,draw(e,t){const cx=e.x+e.w/2,y=e.y+e.h/2;ctx.save();ctx.translate(cx,y);ctx.rotate(e.a||0);ctx.beginPath();for(let i=0;i<8;i++){const a=i*TAU/8;ctx.lineTo(Math.cos(a)*(15+(i%2)*2),Math.sin(a)*(15+(i%2)*2));}ctx.closePath();ctx.fillStyle='#8a939c';ctx.fill();stroke(2);ctx.restore();eyes(cx+e.dir*3,y-2,3.6,e.dir,1);}},
  lamb:{beh:'bouncer',w:30,h:30,draw(e,t){const cx=e.x+e.w/2,b=e.y+e.h;ctx.save();ctx.translate(cx,b);const sq=e.sq>0?0.8:1;ctx.scale(e.dir/sq,sq);for(const[a,c]of[[-8,-16],[0,-20],[8,-16],[0,-12]])circ(a,c,9,'#fff');ctx.beginPath();ctx.arc(0,-15,14,0,TAU);stroke(2);ell(14,-18,6,6,'#f4d6c0');circ(16,-20,1.6,O);ctx.restore();}},
  sheep:{beh:'sheep',w:46,h:34,draw(e,t){CHARS.sheep(e.x+e.w/2,e.y+e.h+2,e.dir,'idle',t);if(e.sq>0)text('BAA!',e.x+e.w/2,e.y-14,14,'#fff','center',O,3);}},
  trout:{beh:'fish',w:44,h:24,speed:100,draw(e,t){ctx.translate(e.x+e.w/2,e.y+e.h/2);ctx.scale(e.dir,1);poly([[-20,0],[-32,-9],[-32,9]],'#8a9a5b',2);ell(0,0,22,12,'#a7b97b');ctx.beginPath();ctx.ellipse(0,0,22,12,0,0,TAU);stroke(2);for(let i=0;i<5;i++)circ(-10+i*5,-3+(i%2)*4,1.6,'#c1440e');circ(12,-3,3.6,'#fff');circ(13,-3,1.8,O);}},
  rabbit:{beh:'popper',w:38,h:46,draw(e,t){const cx=e.x+e.w/2,y=e.y;ell(cx-7,y-2,5,14,'#d7ccc8');ell(cx+7,y-2,5,14,'#d7ccc8');ell(cx,y+24,17,20,'#d7ccc8');ctx.beginPath();ctx.ellipse(cx,y+24,17,20,0,0,TAU);stroke(2);eyes(cx,y+16,3.2,0,1);ell(cx,y+26,3,2,'#f4a3b4');}},
  squirrel:{beh:'thrower',w:32,h:34,shot:'acorn',draw(e,t){const cx=e.x+e.w/2,b=e.y+e.h;ctx.save();ctx.translate(cx,b);ctx.scale(e.dir,1);ctx.beginPath();ctx.moveTo(-6,-6);ctx.quadraticCurveTo(-30,-20,-14,-40);ctx.quadraticCurveTo(-4,-30,-6,-6);ctx.fillStyle='#c1440e';ctx.fill();stroke(2);
    ell(2,-14,11,13,'#d35f1a');ctx.beginPath();ctx.ellipse(2,-14,11,13,0,0,TAU);stroke(2);circ(8,-28,8,'#d35f1a');ctx.beginPath();ctx.arc(8,-28,8,0,TAU);stroke(2);circ(11,-30,2,O);poly([[4,-34],[6,-42],[9,-34]],'#d35f1a',1.5);ctx.restore();}},
  goat:{beh:'charger',w:42,h:40,speed:65,draw(e,t){ctx.translate(e.x+e.w/2,e.y+e.h);K.quad({col:'#e8e2d4',f:e.dir,t,run:e.chg>0,s:0.8,horn:'#8a7a5a',ears:1,tail:1});}}
};
const SHOTS={
  acorn:{splat:'#8a5a32',draw(s){ell(s.x,s.y+2,7,8,'#a0703c');ctx.beginPath();ctx.ellipse(s.x,s.y+2,7,8,0,0,TAU);stroke(1.6);ell(s.x,s.y-5,8,4,'#6b4a2a');}},
  snowball:{splat:'#fff',draw(s){circ(s.x,s.y,s.r,s.friendly?'#c8f7c5':'#fff');ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,TAU);stroke(2);if(s.reflect&&!s.friendly){ctx.beginPath();ctx.arc(s.x,s.y,s.r+4,0,TAU);stroke(2,'rgba(124,252,124,.8)');}}},
  feather:{splat:'#c4622d',draw(s){ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);ell(0,0,12,4,'#c4622d');line(-12,0,12,0,1.5,'#7a3b1d');ctx.restore();}}
};
const RIDES={pony:{name:'Mountain Pony',time:14,speed:1.25,jump:1.12,smash:true,seat:30,draw(x,y,f,t,m){ctx.save();ctx.translate(x,y);K.quad({col:'#8d5a3a',f,t,run:m,s:0.95,neck:10,ears:1,tail:1,mane:null});ctx.scale(f,1);for(let i=0;i<4;i++)line(14+i*3,-50+i*4,8+i*3,-38+i*4,3,'#3b2412');ctx.restore();}}};
/* ---------- bosses ---------- */
const BOSS={
  rhodri:{type:'charger',name:'Rhodri the Ram',line:"BAAAH! These are MY mountains! Head-butt time!",w:118,h:84,shot:'rock',
    draw(b,t){ctx.translate(b.x+b.w/2,b.fy);K.quad({col:'#f2ede1',f:b.f,t,run:b.st==='charge',s:2.3,ears:1,tail:1});ctx.scale(b.f*2.3,2.3);for(const s of[1,-1]){ctx.beginPath();ctx.arc(26+s*2,-46,9,0,TAU*0.85);stroke(5,'#8a7a5a');}circ(32,-38,2.6,b.st==='wind'?'#c1121f':O);}},
  gelert:{type:'keeper',name:'Gelert the Sheepdog',line:"Woof! I keep the sheep IN and the goals OUT!",
    draw(b,t){ctx.save();ctx.translate(b.x+b.w/2,b.y+b.h);ctx.scale(-1.1,1.1);K.quad({col:'#222',belly:'#fff',t,s:1,ears:1,tail:1});ctx.restore();circ(b.x-2,b.y+14,9,'#ff8c1a');ctx.beginPath();ctx.arc(b.x-2,b.y+14,9,0,TAU);stroke(2);if(b.sulk>0)text('...',b.x+b.w/2,b.y-8,18,'#fff','center',O,3);}},
  otto:{type:'popper',name:'Otto the Otter',line:"Splishy splashy! Bet you can't bop me!",mound:'#3c7a8a',shot:'rock',
    draw(b,t){ctx.translate(b.x+b.w/2,b.y+b.h);ell(0,-36,30,42,'#7a5230');ctx.beginPath();ctx.ellipse(0,-36,30,42,0,0,TAU);stroke(2.5);ell(0,-30,18,28,'#c9a27a');circ(-14,-70,7,'#7a5230');circ(14,-70,7,'#7a5230');eyes(0,-60,5,0,1);ell(0,-48,6,4,O);for(const s of[-1,1])line(s*6,-46,s*22,-50,1.5,O);}},
  boulders:{type:'splitter',name:'Boulder Bounce',line:"ROCK and ROLL! ...Mostly ROLL!",
    ball(q,t){ctx.beginPath();for(let i=0;i<10;i++){const a=i*TAU/10;ctx.lineTo(Math.cos(a)*q.r*(0.92+(i%2)*0.1),Math.sin(a)*q.r*(0.92+(i%2)*0.1));}ctx.closePath();ctx.fillStyle='#8a939c';ctx.fill();stroke(3);ell(-q.r*0.3,-q.r*0.4,q.r*0.3,q.r*0.18,'rgba(255,255,255,.25)');ell(q.r*0.4,q.r*0.4,q.r*0.2,q.r*0.12,'#6b8f5a');}},
  gorsey:{type:'slammer',name:'Gorsey the Lake Monster',line:"Bloop. Nobody believes in me. Well BELIEVE THIS!",arm:'#3d8b74',cup:'#b5e3d0',shot:'bubble',
    head(b,t){const x=b.hx,y=b.hy;ctx.beginPath();ctx.ellipse(x,y,80,70,0,0,TAU);ctx.fillStyle='#3d8b74';ctx.fill();stroke(4);for(let i=0;i<4;i++)poly([[x-40+i*26,y-60],[x-30+i*26,y-90],[x-20+i*26,y-60]],'#2a6b58',2);eyes(x,y-10,15,0,1);ctx.beginPath();ctx.arc(x,y+26,22,0.1,PI-0.1);stroke(4);}},
  bethan:{type:'flyer',name:'Batty Bethan',line:"Eeeek! You're too BRIGHT and NOISY for my cave!",hp:5,shot:'rock',
    draw(b,t){const fl=b.st==='stunned'?0:Math.sin(t*14);ctx.save();ctx.translate(b.cx,b.cy);for(const s of[-1,1]){ctx.save();ctx.scale(s,1);ctx.rotate(-fl*0.4);poly([[10,-6],[70,-30],[60,0],[74,10],[50,10],[40,24],[14,10]],'#4a3b5a',2);ctx.restore();}
      ell(0,0,26,22,'#5e4b72');ctx.beginPath();ctx.ellipse(0,0,26,22,0,0,TAU);stroke(2.5);poly([[-16,-16],[-12,-34],[-4,-18]],'#5e4b72',2);poly([[16,-16],[12,-34],[4,-18]],'#5e4b72',2);eyes(0,-4,6,b.f,b.st==='screech');poly([[-6,10],[-3,16],[0,10]],'#fff');poly([[6,10],[3,16],[0,10]],'#fff');ctx.restore();}},
  yanto:{type:'cannoneer',name:'Yanto the Yeti',line:"Brrrr-ilyant! Fancy a SNOWBALL fight?",w:96,h:110,shot:'snowball',
    draw(b,t){const cx=b.x+b.w/2,y=b.y+b.h;ctx.save();ctx.translate(cx,y);ctx.scale(b.f,1);for(const[a,c,r]of[[0,-50,46],[-30,-26,22],[30,-26,22],[0,-96,30]]){circ(a,c,r,'#f4f7fb');ctx.beginPath();ctx.arc(a,c,r,0,TAU);stroke(2.5);}
      ell(6,-92,20,18,'#a8c6e0');eyes(8,-98,5,1,1);ctx.beginPath();ctx.arc(8,-84,8,0,PI);ctx.fillStyle=O;ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(2,-84,4,4);ctx.fillRect(10,-84,4,4);rr(-26,-130,52,14,6);ctx.fillStyle='#c8102e';ctx.fill();stroke(2);circ(0,-134,7,'#fff');ctx.restore();}}
};
const FINAL={type:'flyer',name:'Cara the Kite Queen',line:"KEE-YAA! Such lovely red feathers on his head! He'll look PERFECT in my nest!",hp:7,helper:'helper',hp2:4,shot:'feather',
  draw(b,t){kite(b.cx,b.cy,b.f,t,{s:1.9,fly:b.st!=='stunned',angry:b.phase<2,crown:1});},
  phaseLines:{rage:"KEE-YAA! Stay in my nest, little red chick!",reggie:"MASE! Bird nest is SPIKY! I want Mase!",mason:"That's not feathers, Cara, that's HAIR! Hold on, Reg!",hug:"Got you, Reggie. Got you.",
    helperIntro:"Cousins' Rescue Squad, reporting for duty! Catch, Mase!",shock:"TWO of them?! ...Fine! Try and catch ME!",go:"Pass me the heart balls! Let's finish this!"}};
/* ---------- story ---------- */
const intro={bg:'path',music:'hills',cast:{mum:{x:0.3,f:1},mason:{x:0.14,f:1},archie:{x:0.05,f:1},reggie:{x:0.45,f:-1},balloons:{x:0.45,y:'g',hidden:true},cara:{x:1.3,y:0.3,f:-1,pose:'fly'}},steps:[
  {title:'Chapter 3: The Brecon Beacons',sub:'Fresh air. Sheep. What could go wrong?',d:3},
  {narr:"A picnic at the foot of Pen y Fan. Cousin Archie has come along too."},
  {say:['mum',"Reggie, these are your 'Very Brave Boy' balloons for being so good in Cardiff."]},
  {show:'balloons',carry:['reggie','balloons'],d:0.2},
  {say:['reggie',"BALLOONS! Mase, look! I hold tight. Like Mase holds tight!"]},
  {say:['archie',"Your brother is SO small, Mase. And those balloons are SO big."]},
  {say:['mason',"...Mum. MUM. How many balloons did you buy?"]},
  {say:['mum',"Only twelve! ...Oh. Oh dear."]},
  {fx:'shake',sfx:'whoosh',narr:"WHOOOOSH! A gust of mountain wind!"},
  {move:['balloons',0.6,0.55,1.6]},
  {say:['reggie',"Weeeee! I FLYING! I big boy now! Bye bye!"]},
  {say:['archie',"Did your brother just... float away?"]},
  {say:['mason',"Every. Single. Time."]},
  {moves:[['cara',0.7,0.4,1.2]],sfx:'squawk'},
  {say:['cara',"Kee-yaa! Ooh, what lovely RED feathers! A perfect chick for my mountain nest!"]},
  {hide:'balloons',carry:['reggie','cara'],d:0.3},
  {move:['cara',1.3,0.05,1.4]},
  {set:{mum:{mood:'sad'}},say:['mum',"A KITE?! That's three times in three days! I'm the worst mum in Wales!"]},
  {say:['mason',"No you're not, Mum. You're the best. And I'm the best big brother. I'll get him."]},
  {say:['archie',"Not without me you won't! Cousins' Rescue Squad, GO!"]},
  {say:['mason',"Wait, since when do we have a squad name?"]},
  {say:['archie',"Since NOW. And I'm in the squad properly this time. You can swap and play as me!"],sfx:'cheer'},
  {title:'Archie joins the squad!',sub:'Swap player in Settings',d:2.6}
]};
const mid={bg:'lake',music:'hills',cast:{mason:{x:0.25,f:1},archie:{x:0.13,f:1},cara:{x:0.72,y:0.45,f:-1,pose:'fly'},reggie:{x:0.72,carry:'cara'}},steps:[
  {narr:"By Llangorse Lake, Cara stops for a drink. Reggie is not being a very good chick."},
  {say:['cara',"Now, little chick. Say 'KEE-YAA'."]},
  {say:['reggie',"No. Say 'MASE IS BEST'."]},
  {say:['cara',"Kee-yaa?"]},
  {say:['reggie',"Close. Try again."],sfx:'giggle'},
  {say:['archie',"Is he... teaching the bird to talk?"]},
  {say:['mason',"He taught the Gull King to share chips. Nothing surprises me now."]},
  {say:['reggie',"MASE! Bird says my hair is feathers! It NOT feathers! It HAIR!"]},
  {move:['cara',1.3,0.05,1.2],sfx:'whoosh'}
]};
const outro={bg:'summit',music:'hills',cast:{mason:{x:0.22,f:1},archie:{x:0.1,f:1},reggie:{x:0.34,f:-1},cara:{x:0.7,f:-1,mood:'sad'},mum:{x:-0.2,f:1},dad:{x:-0.3,f:1}},steps:[
  {narr:"On top of Pen y Fan, Cara the Kite Queen folds her wings."},
  {say:['cara',"I'm sorry. My nest is so empty. I just liked his red feathers."]},
  {say:['reggie',"Hair. ...You can touch it. Gently."]},
  {say:['cara',"...It's very soft. Kee-yaa."]},
  {say:['archie',"We could make you a better nest decoration! Here - Mase's old Porthcawl scarf!"]},
  {say:['mason',"Hey! ...Fine. It IS red."],fx:'hearts'},
  {moves:[['mum',0.5,'g',1.6],['dad',0.58,'g',1.8]]},
  {say:['dad',"Boys! Sorry I'm late - I came straight from the ship. What did I miss?"]},
  {say:['mum',"Oh, just a kite, a lake monster and a YETI. The usual."]},
  {say:['dad',"Mason, I'm proud of you. Archie, you too. Proper teamwork."]},
  {say:['dad',"Tell you what. Tomorrow it's Navy Day at the base. You can all come and see my ship!"]},
  {say:['reggie',"Daddy SHIP! Daddy shiny medal!"]},
  {say:['mum',"Reggie, you are NOT touching Daddy's medal."]},
  {say:['reggie',"...Maybe I touch it a bit."],sfx:'giggle'},
  {title:'World 3 complete!',sub:'Next: Pirates vs the Royal Navy',d:2.8}
]};
MBR.registerWorld({
  id:'brecon',order:3,name:'Brecon Beacons',color:'#2f9e44',unlockArchie:true,
  carrier:'cara',helper:'archie',
  toys:['sheep','teddy','duck','dummy','blocks','ball'],
  themes:TH,songs:SONGS,enemies:EN,shots:SHOTS,chars:CHARS,rides:RIDES,rideKinds:['pony'],
  names:{cara:'Cara',balloons:'Balloons',sheep:'Sheep'},cols:{cara:'#b5542a'},
  carry:{cara:{rx:0,ry:56,rpose:'cheer',sfx:'squawk'},balloons:{rx:0,ry:30,rpose:'cheer'}},
  roles:{walker:['hedgehog'],flyer:['crow'],hopper:['frog'],roller:['boulder'],bouncer:['lamb'],sheep:['sheep'],fish:['trout'],popper:['rabbit'],thrower:['squirrel'],charger:['goat']},
  mix:{wind:1.4,sheep:1.4,wall:1.3,crumble:1.2,ride:0.8},
  levels:[
    {name:'Pen y Fan Path',theme:'path',boss:'rhodri',mix:{climb:2.5,stairs:2.5}},
    {name:'Sheep Meadow',theme:'meadow',boss:'gelert',mix:{sheep:3,ride:1.5,spring:2}},
    {name:'Brecon Canal',theme:'canal',boss:'otto',mix:{water:2.5,mover:3,islands:2}},
    {name:'Waterfall Country',theme:'falls',boss:'boulders',mix:{wall:2.5,climb:2.5,water:1.2,crumble:2},feats:['crumble']},
    {name:'Llangorse Lake',theme:'lake',boss:'gorsey',mix:{water:2.5,islands:3,mover:2.5}},
    {name:'Dan yr Ogof Caves',theme:'cave',boss:'bethan',mix:{wall:2.5,crumble:2.5,tower:2,urchins:1.5,wind:0},feats:['crumble']},
    {name:'Corn Du Ridge',theme:'ridge',boss:'yanto',mix:{wind:3,gap:3.5,ice:1.5}},
    {name:'Pen y Fan Summit',theme:'summit',boss:null,mix:{wind:2.5,ice:2.5,crumble:2,gap:3.5,wall:2}}
  ],
  bosses:BOSS,final:FINAL,
  levelLines:[
    ["Mase! Mountain BIG! Bigger than Mase!","Kee-yaa! To my nest!"],
    ["Sheep! BAA! BAA! Hello sheep!","The sheep won't help you, little boy!"],
    ["Boats! Long boats! Duck!","Over the water we go!"],
    ["Splash! Big splash! Wet!","Waterfalls are slippery, boy! Kee-yaa!"],
    ["Lake! Monster in lake? ...Hello monster!","Shh! Gorsey is VERY grumpy!"],
    ["Dark. Mase... I not scared. ...Bit scared.","The caves are a shortcut to my nest!"],
    ["Cold! My nose cold!","Higher! Higher! To the top!"],
    ["Top of the mountain! I king!","My nest is at the very top! Kee-yaa!"]
  ],
  winLines:[
    ["You beat Rhodri?! He's the toughest ram in Wales!","Ram go baa-bye!"],
    ["Even Gelert couldn't stop that shot!","GOAL! Doggy sad. I pat doggy."],
    ["Otto's gone for a swim. Hmph!","Otter wave! Bye otter!"],
    ["The boulders are... gravel now.","Rocks go crunch!"],
    ["Gorsey's gone back under the lake.","Bye bye monster! Thank you for not eating Mase!"],
    ["Bethan's hiding! Coward bat!","Bat go flap flap!"],
    ["Yanto lost a snowball fight?!","Snow FIGHT! Mase win!"],
    ["",""]
  ],
  nextLines:["One mountain path down!","Sorry, sheep!","Canal done! Quack!","I'm soaked. Worth it!","Bye, Gorsey!","Out of the dark!","Brrr! Nearly at the top!","Reggie's safe!"],
  helperLines:["Squad member Archie reporting! Take this!","Use the sheep - they're bouncy!","The wind's pushing us! Time your jumps!","Wall jump up the cliffs, Mase!","Ride the pony! It smashes cracked rocks!"],
  preBoss:["Big one ahead! Squad, assemble!","I'll be right here cheering!","Remember - jump on its head!"],
  story:{intro,mid,outro}
});
})();
