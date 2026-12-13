/* =========================================================
   WORLD 6 - VROOM VALLEY
   Reggie presses the big red button. A runaway tractor, a
   giant robot, and every friend from the journey comes to help.
   ========================================================= */
(function(){
'use strict';
const K=MBRKIT;
function tractor(x,y,f,t,o){o=o||{};const s=o.s||1,b=o.run?Math.abs(Math.sin(t*14))*2:0;ctx.save();ctx.translate(x,y-b);ctx.scale(f*s,s);ctx.lineJoin='round';
  rr(-44,-52,62,30,8);ctx.fillStyle=o.col||'#2f9e44';ctx.fill();stroke(2.5);rr(16,-46,34,24,6);ctx.fill();stroke(2.5);line(36,-46,36,-66,6,'#555');if(o.run&&Math.sin(t*10)>0)circ(36,-72,6,'rgba(120,120,120,.7)');
  ctx.fillStyle='#ffd23f';ctx.fillRect(-40,-34,54,5);rr(-40,-92,40,42,6);ctx.fillStyle='rgba(191,232,255,.6)';ctx.fill();stroke(2.5);line(-40,-92,0,-92,5,O);
  for(const[wx,r]of[[-28,24],[36,15]]){ctx.save();ctx.translate(wx,-r);ctx.rotate(o.run?t*8:0);circ(0,0,r,'#2b2b2b');ctx.beginPath();ctx.arc(0,0,r,0,TAU);stroke(2);circ(0,0,r*0.45,'#ffd23f');for(let i=0;i<6;i++){const a=i*TAU/6;line(Math.cos(a)*r*0.5,Math.sin(a)*r*0.5,Math.cos(a)*r*0.95,Math.sin(a)*r*0.95,3,'#444');}ctx.restore();}
  circ(52,-36,4,'#fff36b');if(o.button){rr(-6,-70,12,8,3);ctx.fillStyle='#e63946';ctx.fill();stroke(1.5);}ctx.restore();}
function mech(x,y,f,t,o){o=o||{};const s=o.s||1;ctx.save();ctx.translate(x,y);ctx.scale(f*s,s);ctx.lineJoin='round';const st=o.step?Math.sin(t*6)*5:0;
  rr(-30,-44+st,22,44-st,4);ctx.fillStyle='#5b6570';ctx.fill();stroke(2.5);rr(8,-44-st,22,44+st,4);ctx.fill();stroke(2.5);
  rr(-46,-110,92,70,12);ctx.fillStyle=o.col||'#e63946';ctx.fill();stroke(3);ctx.fillStyle='#ffd23f';for(let i=0;i<4;i++)ctx.fillRect(-40+i*22,-56,12,8);
  circ(-56,-96,14,'#5b6570');line(-56,-96,-64,-60,10,'#5b6570');circ(-64,-58,12,'#333');circ(56,-96,14,'#5b6570');rr(48,-92,40,22,8);ctx.fillStyle='#333';ctx.fill();stroke(2);circ(90,-81,8,'#111');
  rr(-30,-150,60,42,10);ctx.fillStyle='#8d99a6';ctx.fill();stroke(3);rr(-22,-142,44,22,6);ctx.fillStyle=o.angry?'#ff4d4d':'#7cfc7c';ctx.fill();stroke(2);
  if(o.pilot){ctx.save();ctx.beginPath();rr(-22,-142,44,22,6);ctx.clip();drawReggie(0,-110,t,'sit',{s:0.7});ctx.restore();}else{circ(-9,-131,4,O);circ(9,-131,4,O);}
  line(0,-150,0,-166,3,'#444');circ(0,-168,5,(Math.floor(t*4)%2)?'#e63946':'#ffd23f');ctx.restore();}
const CHARS={
  tractor:(x,y,f,pose,t,o)=>tractor(x,y,f,t,{run:pose==='fly'||pose==='run',button:1}),
  megamech:(x,y,f,pose,t,o)=>{o=o||{};mech(x,y,f,t,{s:o.s||1.2,step:pose==='run',pilot:o.pilot,angry:o.mood==='angry'});},
  gang:(x,y,f,pose,t,o)=>{const k=pose==='kick';CHAR.dad(x+40,y,f,k?'cheer':'idle',t,{});CHAR.archie(x-10,y,f,k?'kick':'cheer',t,{});if(CHAR.dai)CHAR.dai(x+12,y-70,f,'fly',t,{s:0.6});drawGull(x-40,y-110+Math.sin(t*3)*6,f,t,{king:1,fly:1,s:0.7});}
};
/* ---------- backgrounds ---------- */
const bunting=(cx,cy,t,y)=>{const off=(cx*0.5)%60;for(let x=-off;x<W+60;x+=60){ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+30,y+14,x+60,y);stroke(1.5,'#555');poly([[x+20,y+6],[x+30,y+24],[x+40,y+6]],['#e63946','#ffd23f','#3a86ff','#06d6a0'][Math.floor((x+off+cx*0.5)/60)&3]);}};
function bgShow(cx,cy,t){K.bg({sky:['#5ab0f0','#aedcfb','#fff1d0'],sun:[0.8,0.15],layers:[['hills',{f:0.12,base:380,amp:24,col:'#9ccf7a'}],['prop',{f:0.3,gap:460,base:440,draw:(x,y,k)=>{poly([[x,y-60],[x+80,y-120],[x+160,y-60]],'#fff',2);ctx.fillStyle=['#e63946','#3a86ff'][k%2];for(let i=0;i<4;i++)ctx.fillRect(x+i*40,y-60,20,60);K.tractorSil(x+200,y,1,'#2f9e44');}}]]})(cx,cy,t);bunting(cx,cy,t,70);}
const bgTrack=K.bg({sky:['#6cbaf0','#bde3fb','#f6f2d8'],layers:[['hills',{f:0.12,base:370,amp:26,col:'#a8cf7a'}],['prop',{f:0.25,gap:180,base:400,draw:(x,y,k)=>{ctx.fillStyle=['#c9b26a','#9ccf5a','#e0c96a'][k%3];ctx.fillRect(x,y-10,180,40);for(let i=0;i<6;i++)line(x+i*30,y-10,x+i*30+10,y+30,2,'rgba(0,0,0,.15)');}}],['prop',{f:0.4,gap:900,base:450,draw:(x,y)=>{ctx.fillStyle='#c0392b';ctx.fillRect(x+100,y-110,150,110);poly([[x+90,y-110],[x+175,y-170],[x+260,y-110]],'#8e2a20',2);}}]]});
function bgMotorway(cx,cy,t){K.bg({sky:['#78b8e6','#c0dff2','#eef4f6'],layers:[['city',{f:0.15,base:360,h:140,col:'#9aa8b8',gap:90}],['prop',{f:0.35,gap:260,base:420,draw:(x,y)=>{ctx.fillStyle='#8d99a6';ctx.fillRect(x,y-20,260,16);ctx.fillRect(x+30,y-4,16,80);ctx.fillRect(x+200,y-4,16,80);rr(x+80,y-80,110,50,4);ctx.fillStyle='#2a6fdb';ctx.fill();stroke(2);text('PORTHCAWL',x+135,y-62,13,'#fff','center',null);text('→ 27',x+135,y-42,13,'#fff','center',null);}}]]})(cx,cy,t);
  period(cx*0.6+t*300,240,(x,k)=>{const y=470-cy*0.36;rr(x,y-22,60,22,6);ctx.fillStyle=['#e63946','#ffd23f','#3a86ff','#fff'][k&3];ctx.fill();stroke(2);circ(x+14,y,7,'#333');circ(x+46,y,7,'#333');});}
function bgScrap(cx,cy,t){K.bg({sky:['#9a8f86','#c4b5a5','#e8d8c0'],sun:[0.6,0.2,'#ffe0a0'],layers:[['prop',{f:0.2,gap:200,base:420,draw:(x,y,k)=>{for(let i=0;i<5;i++){rr(x+(i%2)*20+i*8,y-30-i*24,90-i*10,26,6);ctx.fillStyle=['#a04a3a','#5b6570','#3a6a9a','#8a7a3a'][(i+k)&3];ctx.fill();stroke(2);}}}],
  ['prop',{f:0.35,gap:700,base:440,draw:(x,y,k,t)=>{line(x+100,y,x+100,y-220,10,'#ffb703');line(x+100,y-220,x+260,y-220,8,'#ffb703');line(x+240,y-220,x+240,y-150+Math.sin(t)*10,3,'#333');ctx.beginPath();ctx.arc(x+240,y-140+Math.sin(t)*10,14,0,PI);stroke(5,'#555');}}]]})(cx,cy,t);}
function bgWash(cx,cy,t){sky('#7fd3f5','#bfeafc','#f0fbff');for(let i=0;i<30;i++){const x=((i*157-cx*0.2)%(W+60)+W+60)%(W+60)-30,y=H-((t*50+i*67)%(H+60));ctx.beginPath();ctx.arc(x,y,6+(i%4)*4,0,TAU);ctx.fillStyle='rgba(255,255,255,.45)';ctx.fill();stroke(1.5,'rgba(255,255,255,.8)');}
  period(cx*0.3,500,(x,k,)=>{const y=440-cy*0.2;ctx.fillStyle='#3a86ff';ctx.fillRect(x+60,y-220,20,220);ctx.fillRect(x+300,y-220,20,220);ctx.fillRect(x+60,y-230,260,20);for(const bx of[x+130,x+250]){ctx.save();ctx.translate(bx,y-120);ctx.rotate(t*4);for(let i=0;i<10;i++){ctx.rotate(TAU/10);ctx.fillStyle=i%2?'#ff4fa3':'#ffd23f';ctx.fillRect(-4,0,8,60);}ctx.restore();}text('SUPER SUDS',x+190,y-214,16,'#fff','center',O,3);});}
const bgSite=K.bg({sky:['#78b8e6','#c0dff2','#f6ecd8'],sun:[0.2,0.16],layers:[['city',{f:0.15,base:370,h:120,col:'#b8c0c8',gap:110}],['prop',{f:0.3,gap:640,base:430,draw:(x,y,k,t)=>{ctx.strokeStyle='#ffb703';ctx.lineWidth=5;ctx.strokeRect(x+100,y-260,30,260);for(let i=0;i<9;i++){ctx.beginPath();ctx.moveTo(x+100,y-i*30);ctx.lineTo(x+130,y-i*30-30);ctx.stroke();}line(x+90,y-260,x+330,y-260,8,'#ffb703');line(x+300,y-260,x+300,y-180,2,'#333');rr(x+280,y-180,40,30,4);ctx.fillStyle='#8d99a6';ctx.fill();stroke(2);}}],
  ['prop',{f:0.45,gap:300,base:460,draw:(x,y)=>{for(let i=0;i<3;i++){poly([[x+i*20,y],[x+10+i*20,y-30],[x+20+i*20,y]],'#ff8c1a',1.5);ctx.fillStyle='#fff';ctx.fillRect(x+6+i*20,y-16,8,4);}}}]]});
function bgRace(cx,cy,t){sky('#4ea8e8','#a8dcfb','#e6f6ff');clouds(cx,cy,t);ctx.fillStyle='#d6dde3';ctx.fillRect(0,300-cy*0.15,W,120);for(let r=0;r<4;r++)for(let i=0;i<40;i++){const x=((i*27+r*11-cx*0.2)%(W+30)+W+30)%(W+30)-15;circ(x,316-cy*0.15+r*24+Math.sin(t*8+i)*2,6,['#e63946','#ffd23f','#3a86ff','#fff','#06d6a0'][(i+r)%5]);}
  const y=420-cy*0.24;for(let i=0;i<30;i++){ctx.fillStyle=i%2?'#fff':'#e63946';ctx.fillRect(((i*40-cx*0.4)%(W+40)+W+40)%(W+40)-20,y,40,12);}ctx.fillStyle='#4a5260';ctx.fillRect(0,y+12,W,H);}
function bgFactory(cx,cy,t){sky('#1e1e2e','#3a2e4a','#5a3a4a');period(cx*0.15,300,(x)=>{ctx.fillStyle='#2a2a3a';ctx.fillRect(x,0,40,H);for(let i=0;i<6;i++){circ(x+20,40+i*80,6,(Math.floor(t*3)+i)%3?'#ff4d4d':'#ffd23f');}});
  period(cx*0.3,260,(x,k,)=>{ctx.save();ctx.translate(x+130,200-cy*0.1);ctx.rotate(t*(k%2?1:-1));ctx.fillStyle='#4a4a5a';for(let i=0;i<8;i++){ctx.rotate(TAU/8);ctx.fillRect(-8,0,16,60);}circ(0,0,30,'#4a4a5a');circ(0,0,12,'#2a2a3a');ctx.restore();});
  ctx.fillStyle='#3a3a4a';ctx.fillRect(0,420-cy*0.2,W,H);for(let i=0;i<20;i++){const x=((i*80-cx*0.2+t*80)%(W+80)+W+80)%(W+80)-40;rr(x,410-cy*0.2,50,10,3);ctx.fillStyle='#ffb703';ctx.fill();}}
const TH={
  show:{bg:bgShow,pit:['#4a6b2a','#6a8b3a'],music:'vroom',arch:'#2f9e44',topStyle:'grass',body:'#7a5a3a',deep:'#6a4d31',block:'hay',ow:'plank',mp:'#e63946',cr:'#c9b48a'},
  track:{bg:bgTrack,pit:['#5a4026','#7a5a36'],music:'vroom',arch:'#8a5a32',top:'#8a6a4a',body:'#6a4a2e',deep:'#5a3e26',grassCol:'#6a9a3a',block:'hay',ow:'plank',mp:'#2f9e44',cr:'#8a7050'},
  motorway:{bg:bgMotorway,pit:['#41464d','#5b6068'],music:'drive',arch:'#2a6fdb',topStyle:'tarmac',top:'#5b6068',body:'#8d8478',deep:'#7a7266',block:'metal',ow:'bar',barCol:'#2a6fdb',mp:'#ffd23f',cr:'#9a9286',spike:'spike'},
  scrap:{bg:bgScrap,pit:['#4a3e36','#6a5a4e'],music:'drive',arch:'#a04a3a',topStyle:'metal',top:'#7a6a5a',body:'#5a4e44',deep:'#4a4038',block:'metal',ow:'grate',mp:'#ffb703',cr:'#8a7a6a',spike:'spike'},
  wash:{bg:bgWash,pit:['#2a8fbd','#5ec2e6'],music:'vroom',arch:'#ff4fa3',topStyle:'metal',top:'#c8d4de',body:'#8da4b8',deep:'#7a92a6',block:'kit',ow:'bar',barCol:'#ff4fa3',mp:'#3a86ff',cr:'#a8bccc'},
  site:{bg:bgSite,pit:['#6a5030','#8a6a40'],music:'drive',arch:'#ffb703',top:'#c9a46a',body:'#9a7a4a',deep:'#8a6a3e',block:'default',ow:'grate',mp:'#ffb703',cr:'#b09060',spike:'spike'},
  race:{bg:bgRace,pit:['#3a3f46','#5b6068'],music:'race',arch:'#e63946',topStyle:'tarmac',top:'#4a5260',body:'#6a6e74',deep:'#5a5e64',block:'kit',ow:'board',boardCol:'#e63946',mp:'#fff',cr:'#8a8e94'},
  factory:{bg:bgFactory,pit:['#2a1a1a','#5a2a2a'],music:'mech',arch:'#e63946',topStyle:'metal',top:'#6a6a7a',body:'#4a4a5a',deep:'#3a3a4a',block:'metal',ow:'grate',mp:'#ff4d4d',cr:'#5a5a6a',spike:'spike',dark:1}
};
const SONGS={
  vroom:{bpm:152,spb:8,wave:'p25',vol:0.14,bass:'bounce',drum:'pop',ch:'G G C D G G D G',mel:['D5 . G5 . G5 . B5 .','D6 - B5 . G5 . . .','E5 . G5 . C6 . E6 .','D6 - - - A5 . . .','B5 . D6 . B5 . G5 .','A5 . B5 . G5 . E5 .','F#5 . A5 . D6 . C6 .','B5 - G5 - G5 . . .']},
  drive:{bpm:164,spb:8,wave:'p25',vol:0.13,bass:'drive',drum:'boss',ch:'Em C G D Em C D B',mel:['E5 . G5 . B5 . E6 .','C6 . B5 . G5 . E5 .','D5 . G5 . B5 . D6 .','C6 - B5 - A5 - F#5 -','E5 . G5 . B5 . G5 .','C6 . E6 . C6 . G5 .','A5 . F#5 . D5 . F#5 .','B5 - - - D#5 - F#5 -']},
  race:{bpm:184,spb:8,wave:'p25',vol:0.13,bass:'drive',drum:'boss',ch:'A A D E A A E A',mel:['A4 C#5 E5 A5 E5 C#5 A4 .','C#5 E5 A5 C#6 A5 E5 C#5 .','D5 F#5 A5 D6 A5 F#5 D5 .','E5 G#5 B5 E6 B5 G#5 E5 .','A5 . A5 . C#6 . E6 .','E6 . C#6 . A5 . E5 .','B5 . G#5 . E5 . G#5 .','A5 - - - . . . .']},
  mech:{bpm:176,spb:8,wave:'sawtooth',vol:0.085,bass:'drive',drum:'boss',ch:'Cm Cm Ab Bb Cm Cm G G',mel:['C5 . C5 Eb5 . C5 G5 F5','Eb5 . D5 . C5 . G4 .','Ab4 . C5 . Eb5 . Ab5 .','G5 - F5 - D5 - Bb4 -','C5 . Eb5 . G5 . C6 .','C6 . G5 . Eb5 . C5 .','B4 . D5 . G5 . F5 .','G5 - - - B4 - D5 -']}
};
/* ---------- enemies ---------- */
const EN={
  minicar:{beh:'walker',w:38,h:26,speed:80,draw(e,t){const cx=e.x+e.w/2,b=e.y+e.h;ctx.save();ctx.translate(cx,b);ctx.scale(e.dir,1);rr(-18,-20,36,14,5);ctx.fillStyle='#ff7aa2';ctx.fill();stroke(2);rr(-8,-28,16,10,4);ctx.fillStyle='#bfe8ff';ctx.fill();stroke(1.5);circ(-10,-5,5,'#333');circ(10,-5,5,'#333');eyes(14,-16,2.6,1,1);ctx.restore();}},
  drone:{beh:'flyer',w:40,h:22,draw(e,t){const cx=e.x+e.w/2,y=e.y+e.h/2;rr(cx-12,y-6,24,12,4);ctx.fillStyle='#5b6570';ctx.fill();stroke(2);for(const s of[-1,1]){line(cx+s*12,y-4,cx+s*20,y-10,2,'#333');ell(cx+s*20,y-12,10*Math.abs(Math.sin(t*40)),2,'rgba(80,80,80,.7)');}circ(cx,y,3,(Math.floor(t*6)%2)?'#ff4d4d':'#7cfc7c');}},
  pogo:{beh:'hopper',w:26,h:40,draw(e,t){const cx=e.x+e.w/2;ctx.save();ctx.translate(cx,e.y+e.h);ctx.beginPath();for(let i=0;i<5;i++)ctx.lineTo((i%2?6:-6),-i*3);stroke(3,'#888');rr(-10,-34,20,20,6);ctx.fillStyle='#3a86ff';ctx.fill();stroke(2);rr(-7,-30,14,8,3);ctx.fillStyle='#111';ctx.fill();circ(-3,-26,2,'#7cfc7c');circ(3,-26,2,'#7cfc7c');ctx.restore();}},
  tyre:{beh:'roller',w:32,h:32,speed:140,draw(e,t){const cx=e.x+e.w/2,y=e.y+e.h/2;ctx.save();ctx.translate(cx,y);ctx.rotate(e.a||0);circ(0,0,16,'#2b2b2b');ctx.beginPath();ctx.arc(0,0,16,0,TAU);stroke(2);circ(0,0,7,'#8d99a6');for(let i=0;i<8;i++){const a=i*TAU/8;line(Math.cos(a)*11,Math.sin(a)*11,Math.cos(a)*15,Math.sin(a)*15,2,'#555');}ctx.restore();eyes(cx,y-2,3,e.dir,1);}},
  oilcan:{beh:'bouncer',w:28,h:34,draw(e,t){const cx=e.x+e.w/2,b=e.y+e.h,sq=e.sq>0?0.8:1;ctx.save();ctx.translate(cx,b);ctx.scale(1/sq,sq);rr(-12,-32,24,32,4);ctx.fillStyle='#e63946';ctx.fill();stroke(2);ctx.fillStyle='#ffd23f';ctx.fillRect(-12,-20,24,6);rr(-4,-38,8,6,2);ctx.fillStyle='#aaa';ctx.fill();stroke(1.5);eyes(0,-26,3,e.dir,1);ctx.restore();}},
  spanner:{beh:'thrower',w:34,h:42,shot:'wrench',draw(e,t){const cx=e.x+e.w/2,b=e.y+e.h;ctx.save();ctx.translate(cx,b);ctx.scale(e.dir,1);line(-6,-12,-6,0,5,'#5b6570');line(6,-12,6,0,5,'#5b6570');rr(-13,-32,26,22,5);ctx.fillStyle='#ffb703';ctx.fill();stroke(2);rr(-10,-48,20,16,5);ctx.fillStyle='#8d99a6';ctx.fill();stroke(2);ctx.fillStyle='#111';ctx.fillRect(-7,-44,14,6);circ(-3,-41,1.6,'#ff4d4d');circ(3,-41,1.6,'#ff4d4d');line(13,-28,e.thr>0?20:18,e.thr>0?-44:-16,4,'#5b6570');ctx.restore();}},
  digger:{beh:'charger',w:50,h:36,speed:62,draw(e,t){const cx=e.x+e.w/2,b=e.y+e.h;ctx.save();ctx.translate(cx,b);ctx.scale(e.dir,1);rr(-24,-12,40,12,6);ctx.fillStyle='#333';ctx.fill();for(let i=0;i<4;i++)circ(-18+i*11,-6,4,'#666');rr(-20,-32,28,20,5);ctx.fillStyle='#ffb703';ctx.fill();stroke(2);rr(-16,-44,16,14,3);ctx.fillStyle='#bfe8ff';ctx.fill();stroke(1.5);
    line(8,-26,26,e.chg>0?-20:-36,6,'#ffb703');poly([[24,-40],[36,-30],[26,-18]],'#888',2);ctx.restore();}},
  carC:{beh:'car',w:70,h:34,speed:240,draw(e,t){const x=e.x,y=e.y;ctx.save();ctx.translate(x+35,y+17);ctx.scale(e.dir,1);rr(-34,-6,68,18,8);ctx.fillStyle='#3a86ff';ctx.fill();stroke(2.5);rr(-18,-20,34,16,6);ctx.fillStyle='#bfe8ff';ctx.fill();stroke(2);circ(-20,12,8,'#333');circ(20,12,8,'#333');circ(32,2,3,'#fff36b');ctx.restore();}},
  cone:{beh:'popper',w:34,h:42,draw(e,t){const cx=e.x+e.w/2,y=e.y;poly([[cx-14,y+42],[cx,y],[cx+14,y+42]],'#ff8c1a',2);ctx.fillStyle='#fff';ctx.fillRect(cx-8,y+18,16,5);eyes(cx,y+30,2.6,0,1);}}
};
const SHOTS={
  wrench:{splat:'#888',draw(s){ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);line(-9,0,9,0,4,'#8d99a6');ctx.beginPath();ctx.arc(10,0,4,-1,1);stroke(3,'#8d99a6');ctx.restore();}},
  tyreShot:{splat:'#222',draw(s){circ(s.x,s.y,s.r,s.friendly?'#2f9e44':'#2b2b2b');ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,TAU);stroke(2);circ(s.x,s.y,s.r*0.4,'#8d99a6');if(s.reflect&&!s.friendly){ctx.beginPath();ctx.arc(s.x,s.y,s.r+4,0,TAU);stroke(2,'rgba(124,252,124,.8)');}}},
  bolt:{splat:'#ffd23f',draw(s){glow(s.x,s.y,s.r*2,'rgba(255,240,80,');circ(s.x,s.y,s.r*0.6,'#fff36b');}}
};
const RIDES={
  kart:{name:'Go-Kart',time:12,speed:1.45,jump:1.05,seat:22,draw(x,y,f,t,m){ctx.save();ctx.translate(x,y);ctx.scale(f,1);rr(-30,-20,60,14,6);ctx.fillStyle='#e63946';ctx.fill();stroke(2);rr(14,-26,14,8,3);ctx.fillStyle='#ffd23f';ctx.fill();stroke(1.5);for(const wx of[-20,20]){ctx.save();ctx.translate(wx,-6);ctx.rotate(m?t*20:0);circ(0,0,8,'#222');line(-6,0,6,0,2,'#888');ctx.restore();}if(m&&Math.random()<0.4)addP({x:x-f*30,y:y-8,vx:-f*60,vy:-20,drag:3,life:0.4,max:0.4,shape:'dot',size:5,col:'rgba(180,180,180,.7)'});ctx.restore();}},
  digger:{name:'Digger',time:12,speed:1.05,jump:0.95,smash:true,seat:44,draw(x,y,f,t,m){ctx.save();ctx.translate(x,y);ctx.scale(f*1.3,1.3);rr(-24,-12,46,12,6);ctx.fillStyle='#333';ctx.fill();for(let i=0;i<4;i++)circ(-18+i*12,-6,4,'#666');rr(-20,-32,32,20,5);ctx.fillStyle='#ffb703';ctx.fill();stroke(2);line(10,-26,30,-34,6,'#ffb703');poly([[28,-40],[42,-30],[30,-16]],'#888',2);ctx.restore();}}
};
/* ---------- bosses ---------- */
const BOSS={
  bully:{type:'charger',name:'Bully the Bulldozer',line:"BRRRMM! Out of my way, small human! I'm PUSHING!",w:130,h:84,shot:'rock',
    draw(b,t){const cx=b.x+b.w/2,y=b.fy;ctx.save();ctx.translate(cx,y);ctx.scale(b.f*1.6,1.6);rr(-40,-16,70,16,8);ctx.fillStyle='#333';ctx.fill();for(let i=0;i<6;i++)circ(-34+i*12,-8,4,'#666');rr(-34,-44,54,28,6);ctx.fillStyle='#ffb703';ctx.fill();stroke(2.5);rr(-26,-62,28,20,4);ctx.fillStyle='#bfe8ff';ctx.fill();stroke(2);
      eyes(-12,-54,4,1,b.st!=='walk');rr(28,-50,12,50,3);ctx.fillStyle='#8d99a6';ctx.fill();stroke(2.5);ctx.restore();}},
  doug:{type:'popper',name:'Doug the Drill',line:"Whirrrr! I dig, I drill, I DROP things on you!",mound:'#7a5a36',shot:'wrench',
    draw(b,t){ctx.translate(b.x+b.w/2,b.y+b.h);rr(-30,-60,60,60,10);ctx.fillStyle='#ffb703';ctx.fill();stroke(2.5);ctx.save();ctx.translate(0,-60);ctx.rotate(Math.sin(t*30)*0.05);poly([[-24,0],[24,0],[0,-40]],'#8d99a6',2.5);for(let i=0;i<4;i++)line(-20+i*6,-4-i*8,20-i*6,-8-i*8,2,'#555');ctx.restore();eyes(0,-30,6,0,1);}},
  tyres:{type:'splitter',name:'The Tyre Tumble',line:"Rolling, rolling, ROLLING! Mind your toes!",
    ball(q,t){ctx.beginPath();ctx.arc(0,0,q.r,0,TAU);ctx.fillStyle='#2b2b2b';ctx.fill();stroke(3);ctx.beginPath();ctx.arc(0,0,q.r*0.45,0,TAU);ctx.fillStyle='#8d99a6';ctx.fill();stroke(2);ctx.save();ctx.rotate(q.a);for(let i=0;i<10;i++){const a=i*TAU/10;line(Math.cos(a)*q.r*0.72,Math.sin(a)*q.r*0.72,Math.cos(a)*q.r*0.95,Math.sin(a)*q.r*0.95,Math.max(2,q.r*0.07),'#555');}ctx.restore();}},
  claw:{type:'slammer',name:'The Crusher Claw',line:"CRUNCH! Everything in the scrapyard gets SQUASHED!",arm:'#5b6570',cup:'#ffb703',shot:'wrench',
    head(b,t){const x=b.hx,y=b.hy;rr(x-80,y-70,160,140,16);ctx.fillStyle='#ffb703';ctx.fill();stroke(4);rr(x-60,y-50,120,50,10);ctx.fillStyle='#111';ctx.fill();stroke(3);circ(x-25,y-25,10,'#ff4d4d');circ(x+25,y-25,10,'#ff4d4d');for(let i=0;i<5;i++)ctx.fillRect(x-50+i*22,y+20,14,30);}},
  suds:{type:'keeper',name:'Sudsbot 3000',line:"SCRUB. SCRUB. GOALS. ARE. DIRTY. I. WILL. CLEAN. THEM. AWAY.",
    draw(b,t){const cx=b.x+b.w/2,y=b.y;rr(cx-24,y,48,48,10);ctx.fillStyle='#3a86ff';ctx.fill();stroke(2.5);rr(cx-16,y+8,32,14,4);ctx.fillStyle='#111';ctx.fill();circ(cx-7,y+15,3,b.sulk>0?'#ff4d4d':'#7cfc7c');circ(cx+7,y+15,3,b.sulk>0?'#ff4d4d':'#7cfc7c');
      ctx.save();ctx.translate(cx-30,y+24);ctx.rotate(t*10);for(let i=0;i<6;i++){ctx.rotate(TAU/6);ctx.fillStyle=i%2?'#ff4fa3':'#ffd23f';ctx.fillRect(-3,0,6,14);}ctx.restore();for(let i=0;i<4;i++)circ(cx+rnd(-20,20),y-6-i*8,4,'rgba(255,255,255,.7)');}},
  drone:{type:'flyer',name:'The Wrecking Drone',line:"BZZZZT! Demolition time! Starting with YOU!",hp:5,shot:'bolt',
    draw(b,t){const cx=b.cx,y=b.cy;rr(cx-50,y-20,100,40,12);ctx.fillStyle='#5b6570';ctx.fill();stroke(3);for(const s of[-1,1]){line(cx+s*50,y-10,cx+s*80,y-30,5,'#333');ell(cx+s*80,y-34,36*Math.abs(Math.sin(t*30)),5,'rgba(80,80,80,.7)');}rr(cx-24,y-10,48,20,6);ctx.fillStyle='#111';ctx.fill();circ(cx-10,y,5,'#ff4d4d');circ(cx+10,y,5,'#ff4d4d');
      line(cx,y+20,cx,y+60,3,'#333');circ(cx,y+70,14,'#2b2b2b');}},
  tony:{type:'cannoneer',name:'Turbo Tony',line:"VROOOM! Nobody beats Turbo Tony on HIS track! Have some TYRES!",w:110,h:80,shot:'tyreShot',
    draw(b,t){const cx=b.x+b.w/2,y=b.y+b.h;ctx.save();ctx.translate(cx,y);ctx.scale(b.f,1);for(const wx of[-38,38]){circ(wx,-22,22,'#2b2b2b');ctx.beginPath();ctx.arc(wx,-22,22,0,TAU);stroke(2);circ(wx,-22,8,'#8d99a6');}rr(-54,-62,108,30,8);ctx.fillStyle='#7b2cbf';ctx.fill();stroke(2.5);ctx.fillStyle='#ffd23f';for(let i=0;i<5;i++)poly([[-50+i*22,-40],[-40+i*22,-58],[-30+i*22,-40]],'#ffd23f');
      rr(-20,-86,40,26,6);ctx.fillStyle='#bfe8ff';ctx.fill();stroke(2);circ(0,-76,8,'#f5c9a6');rr(-10,-90,20,8,3);ctx.fillStyle='#e63946';ctx.fill();ctx.restore();}}
};
const FINAL={type:'cannoneer',name:'MEGA MECH',line:"BEEP. NEW PILOT DETECTED. PILOT AGE: TWO. ...PILOT SAYS: 'GET MASE.' ...ENGAGING.",hp:9,helper:'gang',hp2:5,w:110,h:130,shot:'tyreShot',
  draw(b,t){mech(b.x+b.w/2,b.y+b.h,b.f,t,{s:0.78,step:b.st==='back',pilot:b.phase<1.5,angry:b.phase>=1.5});},
  phaseLines:{rage:"WARNING. TOO. MUCH. FOOTBALL. EJECTING. SMALL. PILOT.",reggie:"MASE! Robot spat me out! Rude robot!",mason:"I'm coming, Reg! One last time!",hug:"Every time, Reggie. I'll come every single time.",
    helperIntro:"Did someone call the Rescue Squad? We've ALL come to help, Mase!",shock:"ERROR. ERROR. TOO. MANY. FRIENDS.",go:"Everyone! Pass me the heart balls! Let's finish this TOGETHER!"}};
/* ---------- story ---------- */
const intro={bg:'show',music:'vroom',cast:{mum:{x:0.28,f:1},dad:{x:0.2,f:1},archie:{x:0.06,f:1},mason:{x:0.13,f:1},reggie:{x:0.4,f:1},tractor:{x:0.62,f:-1}},steps:[
  {title:'Chapter 6: Vroom Valley',sub:'The last day of the holiday',d:3},
  {narr:"The Vroom Valley Vehicle Show! Tractors, diggers, racing cars... and one very shiny tractor with a VERY big red button."},
  {say:['reggie',"TRACTOR! Big green tractor! Mase, look! Button!"]},
  {say:['mason',"Reg, see the sign? 'DO NOT PRESS'. That means don't press it."]},
  {say:['reggie',"...Don't press it."]},
  {say:['mason',"Good boy."]},
  {say:['reggie',"Mase... what if I press it a LITTLE bit?"]},
  {say:['mum',"Reggie, NO-"]},
  {sfx:'horn',fx:'shake',narr:"BEEP BEEP! *CHUGGA CHUGGA CHUGGA*"},
  {carry:['reggie','tractor'],d:0.3},
  {move:['tractor',1.4,'g',1.6]},
  {say:['reggie',"BRUM BRUM! Bye bye! I DRIVING! I big boy!"]},
  {set:{mum:{mood:'sad'}},say:['mum',"SIX. SIX TIMES. That's every single day of the holiday!"]},
  {say:['dad',"Well. At least he's consistent."]},
  {say:['archie',"Squad? Rescue squad? Final mission?"]},
  {pose:['mason','cheer'],say:['mason',"Final mission. Let's bring him home. For good this time."],sfx:'cheer'}
]};
const mid={bg:'factory',music:'mech',cast:{tractor:{x:0.3,f:1},reggie:{x:0.3,carry:'tractor'},megamech:{x:0.72,f:-1}},steps:[
  {narr:"The runaway tractor rolls into a dark factory at the edge of Vroom Valley..."},
  {say:['reggie',"Ooh. Dark. ...Hello? Anybody?"]},
  {sfx:'rumble',fx:'shake',narr:"CLANK. WHIRR. Two huge eyes light up."},
  {say:['megamech',"BEEP. MEGA MECH. ONLINE. NO PILOT. SEARCHING FOR PILOT..."]},
  {say:['reggie',"Me! I drive! I good at buttons!"]},
  {drop:'reggie',set:{megamech:{opt:{pilot:1}},reggie:{hidden:true}},sfx:'power'},
  {say:['megamech',"PILOT ACCEPTED. PILOT AGE: TWO. ...THIS IS FINE."]},
  {say:['reggie',"Robot! Go find MASE! ...No, wait. Mase find ME! That the game!"],sfx:'giggle'},
  {say:['megamech',"UNDERSTOOD. PROTECTING PILOT FROM... 'MASE'. ACTIVATING ALL DEFENCES."]}
]};
const outro={bg:'factory',music:'theme',cast:{mason:{x:0.3,f:1},reggie:{x:0.4,f:-1},archie:{x:0.18,f:1},dad:{x:0.08,f:1},mum:{x:-0.2,f:1},megamech:{x:0.8,f:-1,opt:{}},dai:{x:0.6,y:0.35,f:-1,pose:'fly'},gull:{x:0.5,y:0.25,f:-1,pose:'fly'}},steps:[
  {narr:"Mega Mech sits down with a long, sad WHIRRR. Its lights go soft and pink."},
  {say:['megamech',"BEEP. I. WAS. ONLY. LOOKING. AFTER. THE. SMALL. ONE."]},
  {say:['mason',"I know. But that's my job. I'm his big brother."]},
  {say:['reggie',"Robot can be my FRIEND. I got LOTS of friends now."]},
  {say:['gull',"SQUAWK! Did someone say friends? I brought chips!"]},
  {say:['dai',"*hic* Sorry I'm late! Mam says hi!"]},
  {moves:[['mum',0.6,'g',1.4]]},
  {say:['mum',"Oh my boys. My brilliant, brave boys. Come here."],fx:'hearts'},
  {narr:"And so the biggest parade Wales has ever seen rolled all the way home to Porthcawl..."},
  {bg:'fair',set:{megamech:{hidden:true},dai:{x:0.75},gull:{x:0.62}},d:0.4},
  {title:'Home.',sub:'Porthcawl prom, at sunset',d:2.6},
  {say:['reggie',"Mase?"]},
  {say:['mason',"Yeah, Reg?"]},
  {say:['reggie',"When I big... I gonna be JUST like you."]},
  {say:['mason',"You don't need to be, Reg. You're already my best mate."],fx:'hearts'},
  {say:['reggie',"...Mase? Where we go tomorrow?"]},
  {say:['mum',"HOME! We are staying HOME!"],sfx:'giggle'},
  {pose:['mason','cheer'],pose2:1,fx:'confetti',sfx:'cheer',d:2.4}
]};
MBR.registerWorld({
  id:'vroom',order:6,name:'Vroom Valley',color:'#ffb703',reward:'rainbow',
  carrier:'tractor',helper:'archie',
  toys:['tractor','car','blocks','ball','dummy','teddy'],
  themes:TH,songs:SONGS,enemies:EN,shots:SHOTS,chars:CHARS,rides:RIDES,rideKinds:['kart','digger'],
  names:{tractor:'Runaway Tractor',megamech:'Mega Mech',gang:'The Rescue Squad'},cols:{tractor:'#2f9e44',megamech:'#e63946',gang:'#ff7aa2'},
  carry:{tractor:{ground:true,rx:-20,ry:-56,rpose:'sit',sfx:'horn'}},
  roles:{walker:['minicar'],flyer:['drone'],hopper:['pogo'],roller:['tyre'],bouncer:['oilcan'],thrower:['spanner'],charger:['digger'],car:['carC'],popper:['cone']},
  mix:{traffic:1.5,conveyor:1.5,ride:1.4,fire:0.8,cannon:0.8,crumble:1,wall:1},
  levels:[
    {name:'Vroom Valley Showground',theme:'show',boss:'bully',mix:{ride:2.5,boxes:2.5,traffic:0.5}},
    {name:'Farm Track',theme:'track',boss:'doug',mix:{poppers:2,crumble:2,climb:2},feats:['crumble']},
    {name:'Motorway Mayhem',theme:'motorway',boss:'tyres',mix:{traffic:3.5,highroad:3,ride:1.5}},
    {name:'The Scrapyard',theme:'scrap',boss:'claw',mix:{conveyor:2.5,crumble:2,cannon:1.5,urchins:1.5}},
    {name:'Super Suds Car Wash',theme:'wash',boss:'suds',mix:{water:2,conveyor:2.5,spring:2,ice:1.5}},
    {name:'Building Site',theme:'site',boss:'drone',mix:{tower:3,mover:3,wall:2.5,crumble:2},feats:['crumble']},
    {name:'Race Track',theme:'race',boss:'tony',mix:{ride:3,traffic:2.5,gap:3,spring:2}},
    {name:'Mega Mech Factory',theme:'factory',boss:null,mix:{conveyor:3,fire:2.5,cannon:2.5,crumble:2,wall:2.5,gauntlet:2.5}}
  ],
  bosses:BOSS,final:FINAL,
  levelLines:[
    ["BRUM BRUM! I driving!","*CHUGGA CHUGGA CHUGGA*"],
    ["Muddy! Splat! Mud on Mase!","*BEEP BEEP* (that means 'no brakes')"],
    ["Cars! Lots of cars! Hello cars!","*VROOOOM* (the tractor seems to be enjoying this)"],
    ["Junk! I like junk!","*CLANK CLANK* (it's heading for the factory!)"],
    ["Bubbles! Tractor having bath!","*SPLOOSH* (squeaky clean tractor)"],
    ["Cranes! Big cranes! Lift me!","*RUMBLE RUMBLE* (it's not stopping!)"],
    ["Racing! I winning! I FIRST!","*NEEEOOOWWW*"],
    ["Robot! Robot friend! Mase come!","BEEP. INTRUDER. DETECTED. PILOT. PROTECTION. MODE."]
  ],
  winLines:[
    ["*BEEP BEEP!* (the tractor sounds impressed)","Bully go bye bye!"],
    ["*CHUGGA!* (even the tractor is cheering)","Drill go WHIRR... stop."],
    ["*HONK HONK!*","Tyres go bouncy bouncy away!"],
    ["*CLANK!* (the claw is very sorry)","Squish robot! Hehe!"],
    ["*SQUEAK!*","GOAL! Robot all wet! Hehe!"],
    ["*RUMBLE!*","Drone go bzzz... bye!"],
    ["*NEEEOOW!*","Mase WIN the race!"],
    ["",""]
  ],
  nextLines:["One down! Hang on, Reg!","Muddy boots. Worth it!","Watch the traffic!","Squashed it!","Squeaky clean!","Mind the cranes!","Chequered flag!","Reggie's safe!"],
  helperLines:["Rescue Squad! Final mission! Take this!","Hop in the go-kart - it's SUPER fast!","The digger smashes cracked crates!","Conveyor belts push you - jump with them!","He went THAT way! Follow the 'brum brums'!"],
  preBoss:["Last big push, Mase. You've got this!","Remember everything you've learned!","I'm SO proud to be your cousin."],
  story:{intro,mid,outro}
});
})();
