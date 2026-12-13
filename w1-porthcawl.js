/* =========================================================
   WORLD 1 - PORTHCAWL
   The Gull King swipes Reggie (and his chips) off the prom.
   ========================================================= */
(function(){
'use strict';
const K=MBRKIT;
// --- Coney Beach ---
function bigWheel(x,base,t){
  const R=120,cy=base-R-34;
  line(x-62,base,x,cy,7,'#7a4fb3');line(x+62,base,x,cy,7,'#7a4fb3');
  ctx.beginPath();ctx.arc(x,cy,R,0,TAU);stroke(6,'#e63946');ctx.beginPath();ctx.arc(x,cy,R*0.55,0,TAU);stroke(3,'#ff8fab');
  const a0=t*0.25,cols=['#ffd23f','#3a86ff','#06d6a0','#ff7aa2'];
  for(let i=0;i<12;i++){const a=a0+i*TAU/12,px=x+Math.cos(a)*R,py=cy+Math.sin(a)*R;line(x,cy,px,py,2,'#f6e6ff');
    rr(px-9,py+2,18,14,5);ctx.fillStyle=cols[i%4];ctx.fill();stroke(1.5);circ(px,py,2.5,(i+Math.floor(t*3))%2?'#fff36b':'#fff');}
  circ(x,cy,10,'#ffd23f');
}
function coaster(x,base,t){
  const f=u=>base-56-Math.max(0,Math.sin(u*PI*2.2))*150*(1-u*0.4),L0=460;
  ctx.strokeStyle='#d9b382';ctx.lineWidth=3;for(let u=0;u<=1;u+=0.05){ctx.beginPath();ctx.moveTo(x+u*L0,f(u));ctx.lineTo(x+u*L0,base);ctx.stroke();}
  ctx.beginPath();for(let u=0;u<=1.001;u+=0.02)ctx.lineTo(x+u*L0,f(u));stroke(7,'#e63946');
  const u=(t*0.12)%1;rr(x+u*L0-14,f(u)-14,28,12,5);ctx.fillStyle='#3a86ff';ctx.fill();stroke(1.5);
}
function helter(x,base){
  ctx.save();ctx.beginPath();ctx.moveTo(x-36,base);ctx.lineTo(x+36,base);ctx.lineTo(x+22,base-220);ctx.lineTo(x-22,base-220);ctx.closePath();ctx.fillStyle='#fff';ctx.fill();ctx.clip();
  ctx.strokeStyle='#e63946';ctx.lineWidth=14;for(let i=-2;i<10;i++){ctx.beginPath();ctx.moveTo(x-40,base-i*30);ctx.lineTo(x+40,base-i*30-36);ctx.stroke();}
  ctx.restore();
  ctx.beginPath();ctx.moveTo(x-30,base-218);ctx.lineTo(x+30,base-218);ctx.lineTo(x,base-268);ctx.closePath();ctx.fillStyle='#ffd23f';ctx.fill();
  line(x,base-268,x,base-292,2,'#555');ctx.fillStyle='#3a86ff';ctx.beginPath();ctx.moveTo(x,base-292);ctx.lineTo(x+16,base-286);ctx.lineTo(x,base-280);ctx.fill();
}
function carousel(x,base,t){
  ctx.fillStyle='#ffe9b0';ctx.fillRect(x-80,base-80,160,80);
  for(let i=0;i<4;i++){const hx=x-60+i*40,hy=base-40+Math.sin(t*3+i)*8;line(hx,base-80,hx,base,2,'#c9a227');ell(hx,hy,12,7,['#fff','#ffb4a2','#a6d8f5','#fff'][i]);}
  ctx.beginPath();ctx.moveTo(x-95,base-80);ctx.lineTo(x,base-130);ctx.lineTo(x+95,base-80);ctx.closePath();ctx.fillStyle='#e63946';ctx.fill();
  for(let i=0;i<8;i++){ctx.beginPath();ctx.arc(x-84+i*24,base-80,12,0,PI);ctx.fillStyle=i%2?'#ffd23f':'#e63946';ctx.fill();}
}
function bgFair(cx,cy,t){
  sky('#2f9be0','#8fd3fb','#ffe0a8');sunAt(W*0.8,86-cy*0.05);clouds(cx,cy,t);
  const sea=318-cy*0.25;
  ctx.fillStyle='#86b3a0';ctx.beginPath();ctx.moveTo(W*0.5,sea);ctx.quadraticCurveTo(W*0.75,sea-40,W+20,sea-30);ctx.lineTo(W+20,sea);ctx.fill();
  seaBand(sea,'#3d9fd6','#1f6fae',cx,t);
  drawLighthouse(W*0.13-cx*0.012,sea+4,0.9,t);
  const base=sea+92-cy*0.35;ctx.fillStyle='#e8c98d';ctx.fillRect(0,base,W,H-base);
  period(cx*0.42,1700,(bx)=>{bigWheel(bx+260,base,t);coaster(bx+560,base,t);helter(bx+1130,base);carousel(bx+1420,base,t);});
  ctx.fillStyle='rgba(255,236,210,.2)';ctx.fillRect(0,0,W,H);
}
// --- Merthyr Mawr dunes ---
function castle(x,y){
  ctx.fillStyle='#a3a7ad';ctx.fillRect(x,y-80,150,80);ctx.fillRect(x+110,y-120,46,120);
  for(let i=0;i<6;i++)ctx.fillRect(x+i*24,y-92,14,14);for(let i=0;i<2;i++)ctx.fillRect(x+112+i*26,y-132,14,14);
  ctx.fillStyle='#5c6168';for(const wx of[24,64,124]){ctx.beginPath();ctx.moveTo(wx+x,y-30);ctx.lineTo(wx+x,y-50);ctx.arc(wx+x+8,y-50,8,PI,0);ctx.lineTo(wx+x+16,y-30);ctx.fill();}
  ctx.fillStyle='rgba(90,140,70,.8)';for(const[a,b,r]of[[10,-60,14],[96,-20,18],[140,-100,12],[40,-10,12]]){ctx.beginPath();ctx.arc(x+a,y+b,r,0,TAU);ctx.fill();}
}
function bgDunes(cx,cy,t){
  sky('#4fb0e6','#a8dcf7','#ffe2b0');sunAt(W*0.75,90-cy*0.05);clouds(cx,cy,t);
  hills(cx,cy,0.08,330,30,0.004,'#ecd29d');
  period(cx*0.08,2600,(bx)=>{const x=bx+900;castle(x,hillY(x+75,cx,0.08,330,30,0.004,cy)+10);});
  hills(cx,cy,0.25,390,45,0.006,'#e3bc7b');
  ctx.strokeStyle='#7fa650';ctx.lineWidth=2.5;ctx.lineCap='round';
  for(let x=-((cx*0.25)%70);x<W+70;x+=70){const y=hillY(x,cx,0.25,390,45,0.006,cy);for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(x+i*4,y+3);ctx.lineTo(x+i*7,y-14-Math.abs(i)*-2);ctx.stroke();}}
  hills(cx,cy,0.5,455,35,0.009,'#d6a962');
  ctx.fillStyle='rgba(255,236,210,.15)';ctx.fillRect(0,0,W,H);
}
// --- Nottage Primary ---
function school(x,base,t){
  const w=760,h=170;
  ctx.fillStyle='#efd3a5';ctx.fillRect(x,base-h,w,h);
  ctx.fillStyle='#5d6b78';ctx.beginPath();ctx.moveTo(x-20,base-h);ctx.lineTo(x+40,base-h-60);ctx.lineTo(x+w-40,base-h-60);ctx.lineTo(x+w+20,base-h);ctx.closePath();ctx.fill();
  rr(x+w/2-170,base-h-20,340,40,8);ctx.fillStyle='#1d3557';ctx.fill();text('NOTTAGE PRIMARY',x+w/2,base-h,26,'#fff','center',null);
  const pc=['#ff5d5d','#ffd23f','#06d6a0','#3a86ff','#ff7aa2'];
  for(let i=0;i<8;i++){if(i===4)continue;const wx=x+30+i*90;rr(wx,base-h+40,64,70,4);ctx.fillStyle='#bfe6ff';ctx.fill();stroke(4,'#fff');
    ctx.fillStyle=pc[i%5];ctx.fillRect(wx+8,base-h+50,16,20);ctx.fillStyle=pc[(i+2)%5];ctx.fillRect(wx+36,base-h+70,18,16);circ(wx+20,base-h+92,6,pc[(i+3)%5]);}
  rr(x+w/2-30,base-100,60,100,6);ctx.fillStyle='#d62828';ctx.fill();stroke(3);circ(x+w/2+18,base-50,4,'#ffd23f');
}
function tree(x,base){line(x,base,x,base-70,12,'#7a5230');for(const[a,b,r,c]of[[0,-90,42,'#5fae4f'],[-28,-70,30,'#4f9a42'],[30,-66,32,'#68b957'],[0,-120,28,'#78c766']])circ(x+a,base+b,r,c);}
function bgSchool(cx,cy,t){
  sky('#4aa8ea','#a7dbfa','#e9f6ff');sunAt(W*0.82,80-cy*0.05);clouds(cx,cy,t);
  hills(cx,cy,0.08,350,25,0.003,'#a6d690');
  const b1=405-cy*0.25;period(cx*0.25,220,(bx,k)=>{if(hsh(k,3)%3)tree(bx+80,b1);});
  const b2=440-cy*0.4;ctx.fillStyle='#9fcf86';ctx.fillRect(0,b2,W,H-b2);
  period(cx*0.42,1900,(bx)=>{school(bx+200,b2,t);
    line(bx+1150,b2,bx+1150,b2-110,6,'#e63946');line(bx+1250,b2,bx+1250,b2-110,6,'#e63946');line(bx+1140,b2-110,bx+1260,b2-110,7,'#e63946');
    ctx.beginPath();ctx.moveTo(bx+1250,b2-100);ctx.quadraticCurveTo(bx+1330,b2-60,bx+1360,b2);stroke(10,'#ffd23f');
    line(bx+1190,b2-110,bx+1190,b2-40,2,'#555');line(bx+1215,b2-110,bx+1215,b2-40,2,'#555');rr(bx+1185,b2-44,36,8,3);ctx.fillStyle='#3a86ff';ctx.fill();});
  const b3=470-cy*0.7;ctx.strokeStyle='#2f7d4f';ctx.lineWidth=3;for(let x=-((cx*0.7)%24);x<W;x+=24){ctx.beginPath();ctx.moveTo(x,b3);ctx.lineTo(x,b3-60);ctx.stroke();}
  ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,b3-56);ctx.lineTo(W,b3-56);ctx.moveTo(0,b3-30);ctx.lineTo(W,b3-30);ctx.stroke();
}
// --- Locks Lane ---
function bgPitch(cx,cy,t){
  sky('#3d9be0','#9ad3fa','#dff3ff');clouds(cx,cy,t);
  const b=430-cy*0.4;
  period(cx*0.2,900,(bx)=>{const x=bx+300;ctx.strokeStyle='#8d99a6';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x-14,b);ctx.lineTo(x-4,b-300);ctx.lineTo(x+4,b-300);ctx.lineTo(x+14,b);ctx.stroke();for(let y=b;y>b-300;y-=24){ctx.beginPath();ctx.moveTo(x-12+(b-y)*0.03,y);ctx.lineTo(x+12-(b-y)*0.03,y-24);ctx.stroke();}
    rr(x-34,b-340,68,44,4);ctx.fillStyle='#3a3f47';ctx.fill();for(let i=0;i<3;i++)for(let j=0;j<2;j++)circ(x-20+i*20,b-326+j*16,6,'#fff8c4');});
  period(cx*0.4,1400,(bx)=>{const x=bx+100,w=1100;ctx.fillStyle='#3a3f47';ctx.beginPath();ctx.moveTo(x,b-150);ctx.lineTo(x+w,b-150);ctx.lineTo(x+w-30,b-175);ctx.lineTo(x+30,b-175);ctx.closePath();ctx.fill();
    ctx.fillStyle='#d9dde2';ctx.fillRect(x+20,b-150,w-40,150);
    const cc=['#d62828','#ffffff','#1d2d5c','#ffd23f','#d62828'];
    for(let r=0;r<5;r++)for(let i=0;i<34;i++){const hx=x+40+i*31+(r%2)*15,hy=b-128+r*26+Math.sin(t*6+i+r)*2*(hsh(i,r)%2);circ(hx,hy,8,'#f2c49b');ctx.fillStyle=cc[hsh(i,r+9)%5];ctx.fillRect(hx-9,hy+7,18,10);}
  });
  const b3=448-cy*0.7,txts=['PORTHCAWL TOWN','SEASIDERS','COME ON MASON!','LOCKS LANE','UP THE TOWN!'],bc=['#d62828','#1d2d5c','#ffd23f','#2f9e44','#ffffff'];
  ctx.fillStyle='#7cc36a';ctx.fillRect(0,b3,W,H-b3);
  period(cx*0.7,260,(bx,k)=>{const i=((k%5)+5)%5;rr(bx+4,b3-34,252,32,4);ctx.fillStyle=bc[i];ctx.fill();stroke(2);text(txts[i],bx+130,b3-18,17,i===4||i===2?'#d62828':'#fff','center',null);});
}
// --- Rest Bay ---
function bgSurf(cx,cy,t){
  sky('#3fa9e8','#9fd8f8','#fff0c9');sunAt(W*0.7,80-cy*0.05);clouds(cx,cy,t);
  const sea=250-cy*0.2;
  ctx.fillStyle='#4f7d5b';ctx.beginPath();ctx.moveTo(W*0.68,sea+2);ctx.lineTo(W*0.74,sea-48);ctx.lineTo(W*0.9,sea-60);ctx.lineTo(W+10,sea-40);ctx.lineTo(W+10,sea+2);ctx.fill();
  const g=ctx.createLinearGradient(0,sea,0,H);g.addColorStop(0,'#2a9fd6');g.addColorStop(1,'#16679f');ctx.fillStyle=g;ctx.fillRect(0,sea,W,H-sea);
  for(let j=0;j<4;j++){const y=sea+26+j*46,f=0.12+j*0.14,sp=40+j*25;ctx.fillStyle=j%2?'rgba(255,255,255,.75)':'rgba(220,245,255,.65)';ctx.beginPath();ctx.moveTo(0,y+20);
    for(let x=0;x<=W+20;x+=20){const wx=x+cx*f+t*sp;ctx.lineTo(x,y+Math.sin(wx*0.012+j)*8-Math.max(0,Math.sin(wx*0.004+j*2))*10);}ctx.lineTo(W,y+20);ctx.closePath();ctx.fill();
    if(j===1)period(cx*f-t*sp*0,1300,(bx)=>{const x=bx+500+Math.sin(t+bx)*20;const yy=y-6;rr(x-20,yy,40,6,3);ctx.fillStyle='#ff7aa2';ctx.fill();line(x,yy,x+2,yy-18,4,'#333');circ(x+2,yy-22,4,'#333');});}
  const rb=470-cy*0.6;period(cx*0.6,700,(bx,k)=>{ctx.fillStyle='#6b7480';ctx.beginPath();ctx.ellipse(bx+200,rb,90,40,0,PI,0);ctx.fill();ctx.fillStyle='#87909b';ctx.beginPath();ctx.ellipse(bx+170,rb-10,40,22,0,PI,0);ctx.fill();});
}
// --- Lighthouse (dusk) ---
function bgStorm(cx,cy,t){
  sky('#241640','#6a2e6e','#ff8a5c');
  for(let i=0;i<40;i++){const x=(hsh(i,1)%1000)/1000*W,y=(hsh(i,2)%1000)/1000*H*0.45;circ(x,y,1+(i%3)*0.5,`rgba(255,255,255,${0.4+0.5*Math.abs(Math.sin(t*2+i))})`);}
  circ(W*0.82,90,30,'#ffe9c4');circ(W*0.82+12,82,26,'#5a2a5e');
  clouds(cx,cy,t,'rgba(70,40,90,.7)');
  const sea=330-cy*0.25;
  ctx.fillStyle='#2d2345';ctx.beginPath();ctx.moveTo(0,sea);ctx.quadraticCurveTo(W*0.3,sea-60,W*0.6,sea-20);ctx.lineTo(W*0.6,sea);ctx.fill();
  for(let i=0;i<24;i++){const x=(hsh(i,5)%1000)/1000*W*0.55,y=sea-((hsh(i,6)%40))-4;if(y>sea-40*(1-x/(W*0.6)))ctx.fillStyle='#ffd77a',ctx.fillRect(x,y,3,3);}
  seaBand(sea,'#2b3f6b','#14213d',cx,t);
  drawLighthouse(W*0.08-cx*0.01,sea+4,0.8,t);
  const hb=sea+70-cy*0.35;ctx.fillStyle='#3d3a4d';ctx.fillRect(0,hb,W,H-hb);
  period(cx*0.45,900,(bx)=>{const x=bx+300,y=hb-4+Math.sin(t*2+bx)*3;ctx.fillStyle='#e9e2d0';ctx.beginPath();ctx.moveTo(x-40,y-14);ctx.lineTo(x+40,y-14);ctx.lineTo(x+28,y);ctx.lineTo(x-28,y);ctx.closePath();ctx.fill();line(x,y-14,x,y-60,3,'#ccc');ctx.fillStyle='#ff5d5d';ctx.beginPath();ctx.moveTo(x+2,y-58);ctx.lineTo(x+30,y-20);ctx.lineTo(x+2,y-20);ctx.fill();});
}

function bgCaravan(cx,cy,t){
  sky('#56b4f0','#a8e0ff','#ffe9c4');sunAt(W*0.75,90,'#fff4b8');clouds(cx,cy,t);
  seaBand(340-cy*0.12,'#4cb3e0','#2a7fb8',cx,t);
  hills(cx,cy,0.25,410,16,0.004,'#e8cf96');
  period(cx*0.35,170,(x,k)=>{const y=420-cy*0.21,c=['#f4f1ea','#e9f5ff','#fff6e0'][k%3];rr(x,y-52,120,52,10);ctx.fillStyle=c;ctx.fill();stroke(2,'rgba(0,0,0,.35)');ctx.fillStyle=['#3a86ff','#2ec4b6','#ff7aa2'][k%3];ctx.fillRect(x,y-26,120,6);
    rr(x+12,y-44,26,16,4);ctx.fillStyle='#bfe8ff';ctx.fill();rr(x+82,y-44,26,16,4);ctx.fill();rr(x+50,y-40,18,40,3);ctx.fillStyle='#ccc';ctx.fill();circ(x+30,y+4,8,'#333');circ(x+90,y+4,8,'#333');});
  period(cx*0.5,420,(x,k)=>{const y=455-cy*0.3;line(x,y,x,y-80,4,'#ddd');ctx.fillStyle=['#e63946','#ffd23f','#06d6a0'][k%3];ctx.beginPath();ctx.moveTo(x,y-80);ctx.lineTo(x+34,y-70+Math.sin(t*4+k)*3);ctx.lineTo(x,y-60);ctx.fill();});
}
function bgHarbour(cx,cy,t){
  sky('#7fc4ee','#bfe4fa','#ffe0c0');sunAt(W*0.2,110,'#fff4b8');clouds(cx,cy,t);
  seaBand(330-cy*0.12,'#3d9bd0','#1c5f92',cx,t);
  period(cx*0.25,700,(x,k)=>K.ship(x+200,372-cy*0.15,0.55,t,{hull:['#2a6fdb','#e63946','#2f9e44'][k%3],stripe:'#fff',sail:'#fff'}));
  period(cx*0.4,300,(x,k)=>{const y=430-cy*0.24;ctx.fillStyle='#8a5a32';ctx.fillRect(x,y-10,200,12);for(let i=0;i<5;i++)ctx.fillRect(x+10+i*44,y,8,60);
    rr(x+20,y-46,60,36,6);ctx.fillStyle=['#e76f51','#2a9d8f','#e9c46a'][k%3];ctx.fill();stroke(2,'rgba(0,0,0,.3)');poly([[x+14,y-46],[x+50,y-70],[x+86,y-46]],'#6d4c41');});
  period(cx*0.4,900,(x)=>K.lighthouse(x+500,430-cy*0.24,0.55,t));
}
const TH={
  fair:{bg:bgFair,pit:['#2378b5','#4fb0e8'],music:'fair',arch:'#e63946',mpStyle:'swing'},
  dunes:{bg:bgDunes,pit:['#b8915a','#cfa86e'],music:'dunes',arch:'#8a5a32',top:'#f6e0ae',body:'#e6c07f',deep:'#d6ab66',spk:'rgba(150,100,40,.28)',grassCol:'#7fa650',cr:'#f2d79c',mp:'#a0703c',block:'log',ow:'plank'},
  school:{bg:bgSchool,pit:['#5d4433','#71533f'],music:'school',arch:'#3a86ff',top:'#5b6068',topStyle:'tarmac',body:'#9a6a46',deep:'#86593a',spk:'rgba(60,30,10,.28)',cr:'#c8a06e',mp:'#e63946',block:'brick',ow:'bar'},
  pitch:{bg:bgPitch,pit:['#2f5d3a','#3f7a4c'],music:'pitch',arch:'#d62828',topStyle:'grass',body:'#8a5a32',deep:'#7a4e2b',spk:'rgba(40,20,0,.25)',cr:'#cfd8dc',mp:'#ffffff',block:'kit',ow:'board'},
  surf:{bg:bgSurf,pit:['#1f6fae','#3d9fd6'],music:'surf',arch:'#06a3a3',top:'#f8e3b2',body:'#dcb882',deep:'#cba46b',spk:'rgba(110,110,110,.35)',cr:'#9aa1aa',mp:'#2ec4b6',ow:'surf',block:'rock'},
  caravan:{bg:bgCaravan,pit:['#2378b5','#4fb0e8'],music:'dunes',arch:'#2ec4b6',top:'#f7dc9a',grassCol:'#8cc56a',mp:'#ff7aa2',ow:'plank'},
  harbour:{bg:bgHarbour,pit:['#1c5f92','#3d9bd0'],music:'surf',arch:'#1d6fa3',topStyle:'prom',body:'#b9b2a6',deep:'#a29b8f',spk:'rgba(0,0,0,.15)',cr:'#c9c2b6',mp:'#e76f51',block:'barrel',ow:'plank'},
  storm:{bg:bgStorm,pit:['#14284a','#2b4f80'],music:'storm',arch:'#1d3557',top:'#aab1ba',topStyle:'stone',body:'#7b828c',deep:'#6a717b',spk:'rgba(0,0,0,.2)',cr:'#959ca6',mp:'#8b5e3c',block:'rock',dark:1}
};
const SONGS={
fair:{bpm:172,spb:6,wave:'p12',vol:0.14,vib:1,bass:'waltz',drum:'waltz',ch:'G D D G Am G Em D G G C D G C D G',mel:[
    'D5 - G5 - B5 -','A5 - - - G5 -','F#5 - G5 - A5 -','D5 - - - - .','E5 - A5 - C6 -','B5 - - - A5 -','G5 - F#5 - E5 -','D5 - - - - .',
    'D5 - G5 - B5 -','D6 - - - B5 -','C6 - B5 - A5 -','E5 - - - F#5 -','G5 - A5 - B5 -','C6 - B5 - A5 -','A5 - B5 - F#5 -','G5 - - - - .']},
dunes:{bpm:128,spb:8,wave:'p25',vol:0.14,vib:1,bass:'bounce',drum:'pop',ch:'Dm C Dm C Bb C Dm Dm F C Dm Am Bb C Dm Dm',mel:[
    'D5 . F5 . A5 - G5 .','E5 . G5 . C6 - A5 .','D5 . F5 A5 D6 - C6 .','A5 - - - . . . .','Bb5 . A5 . G5 . F5 .','G5 . A5 . E5 . C5 .','D5 . E5 F5 G5 . A5 .','D5 - - - . . . .',
    'F5 . A5 . C6 . A5 .','G5 . E5 . C5 . E5 .','D5 . F5 . A5 . D6 .','C6 . A5 . E5 - . .','Bb5 - A5 . G5 . F5 .','E5 . G5 . C6 . B5 .','A5 . G5 . F5 . E5 .','D5 - - - . . . .']},
school:{bpm:140,spb:8,wave:'p25',vol:0.15,bass:'bounce',drum:'pop',ch:'F C F Bb F C Gm C F F Bb F C C F F',mel:[
    'C5 . F5 . F5 G5 A5 .','G5 . E5 . C5 . . .','A5 . A5 Bb5 C6 . A5 .','Bb5 - A5 . G5 . . .','C5 . F5 . F5 G5 A5 .','G5 . E5 . C5 . E5 .','D5 . G5 . Bb5 . A5 G5','C5 - - - . . . .',
    'A5 A5 . A5 C6 . A5 .','F5 . A5 . C6 - . .','D6 . C6 . Bb5 . A5 .','G5 - - - . . . .','E5 . G5 . C6 . E5 .','G5 . Bb5 . E5 . C5 .','F5 A5 C6 A5 G5 E5 C5 E5','F5 - - - . . . .']},
pitch:{bpm:136,spb:8,wave:'p25',vol:0.15,bass:'bounce',drum:'pop',ch:'G G C G D D G G G G C C D D G G',mel:[
    'B4 - D5 - G5 - - .','B5 - A5 - G5 - . .','E5 - G5 - C6 - B5 .','A5 - G5 - E5 - . .','F#5 - A5 - D6 - - .','C6 - B5 - A5 - . .','G5 - B5 - D5 - G5 .','G5 - - - - - . .',
    'D5 D5 G5 . G5 G5 B5 .','B5 A5 G5 . D5 . . .','E5 E5 G5 . C6 C6 E6 .','E6 D6 C6 . G5 . . .','A5 . B5 . C6 . D6 .','F#5 . G5 . A5 . F#5 .','G5 . D5 . B4 . D5 .','G5 - - - . . . .']},
surf:{bpm:150,spb:8,wave:'p25',vol:0.13,vib:1,bass:'drive',drum:'boss',ch:'Am Am F G Am Am F E Am Am F G C G E E',mel:[
    'A4 . C5 E5 A5 . G5 E5','A5 . . . G5 E5 D5 .','F5 . A5 . C6 . A5 .','G5 . B5 . D6 . B5 .','A5 . G5 E5 A5 . C6 .','B5 A5 G5 E5 . . . .','F5 . E5 . D5 . C5 .','E5 - - - G#5 - - .',
    'A5 A5 . A5 C6 . A5 .','E5 . . . A5 . . .','F5 F5 . F5 A5 . C6 .','D6 . B5 . G5 . . .','E6 . D6 . C6 . E6 .','D6 . B5 . G5 . D5 .','E5 . G#5 . B5 . E6 .','E6 - - - . . . .']},
storm:{bpm:150,spb:8,wave:'sawtooth',vol:0.085,bass:'drive',drum:'boss',ch:'Dm Dm Bb C Dm Dm Gm A Dm F Bb C Gm A Dm Dm',mel:[
    'D5 - - . A4 . D5 .','F5 - E5 . D5 . A4 .','Bb4 . D5 . F5 . Bb5 .','A5 - G5 . E5 . C5 .','D5 - - . A4 . D5 .','F5 - G5 . A5 . D6 .','D6 . C6 . Bb5 . G5 .','A5 - - - C#5 - E5 .',
    'D5 . F5 . A5 . D6 .','C6 . A5 . F5 . C5 .','D5 . F5 . Bb5 . D6 .','C6 . G5 . E5 . C5 .','Bb4 . D5 . G5 . Bb5 .','A5 . C#6 . E6 . A5 .','D6 . A5 . F5 . A5 .','D5 - - - . . . .']}
};
/* ---------- enemies ---------- */
const EN={
  pebbler:{beh:'thrower',w:36,h:26,shot:'rock',draw(e,t){ctx.translate(e.x+e.w/2,e.y+e.h);crabShape(t*0.4,e.dir,{col:'#c0392b',bandana:1,angry:e.thr>0});}},
  mole:{beh:'popper',w:40,h:44,draw(e,t){const cx=e.x+e.w/2,y=e.y;ell(cx,y+22,18,22,'#6d4c41');ctx.beginPath();ctx.ellipse(cx,y+22,18,22,0,0,TAU);stroke(2);ell(cx,y+16,7,5,'#f4a3b4');eyes(cx,y+6,3.4,0,1);}},
  fish1:{beh:'fish',w:44,h:26,speed:110,draw(e,t){ctx.translate(e.x+e.w/2,e.y+e.h/2);ctx.scale(e.dir,1);poly([[-22,0],[-34,-10],[-34,10]],'#ff9f1c',2);ell(0,0,22,13,'#ffb703');ctx.beginPath();ctx.ellipse(0,0,22,13,0,0,TAU);stroke(2);circ(10,-3,4,'#fff');circ(11,-3,2,O);line(4,-12,-6,-16,3,'#ff9f1c');}},
  ball2:{beh:'roller',w:30,h:30,speed:120,draw(e,t){const cx=e.x+e.w/2,y=e.y+e.h/2;ctx.save();ctx.translate(cx,y);ctx.rotate(e.a||0);for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,15,i*TAU/6,(i+1)*TAU/6);ctx.closePath();ctx.fillStyle=['#e63946','#fff','#3a86ff','#fff','#ffd23f','#fff'][i];ctx.fill();}ctx.restore();ctx.beginPath();ctx.arc(cx,y,15,0,TAU);stroke(2);eyes(cx+e.dir*3,y-2,3.6,e.dir,1);}}
};
/* ---------- boss skins ---------- */
const BOSS={
  pinch:{type:'charger',name:'Sir Pinch',line:"Clack clack! No little boys on MY beach!",shot:'bubble'},
  dusty:{type:'popper',name:'Dusty the Mole',line:"These are MY dunes! Pop! Pop! POP!",mound:'#d6ab66'},
  dodge:{type:'splitter',name:'Mega Dodgeball',line:"BOING! Dodge THIS, new boy!"},
  goalie:{type:'keeper',name:'Goalie Gull',line:"Nobody scores past ME. Nobody! Squawk!"},
  inky:{type:'slammer',name:'Inky',line:"Splish! This is MY wave, surfer boy!",arm:'#9b59b6',cup:'#f5d0ff'},
  gulliver:{type:'flyer',name:'Prince Gulliver',line:"Daddy says I can keep the baby! Mine mine mine!",hp:5,
    draw(b,t){drawGull(b.cx,b.cy,b.f,t,{fly:b.st!=='stunned',s:1.25,startled:b.st==='screech',body:'#fff6d6'});ctx.save();ctx.translate(b.cx+b.f*28,b.cy-50);ctx.fillStyle='#ffd23f';poly([[-10,4],[-10,-8],[-4,-2],[0,-10],[4,-2],[10,-8],[10,4]],'#ffd23f',2);ctx.restore();}},
  crabby:{type:'cannoneer',name:'Admiral Crabbypants',line:"Fire the lobster pots! Arrr... I mean, CLACK!",w:110,h:80,shot:'cannon',
    draw(b,t){const cx=b.x+b.w/2;ctx.save();ctx.translate(cx,b.y+b.h);ctx.scale(2.9,2.9);crabShape(t,b.f,{angry:1,col:'#d1495b'});ctx.restore();
      poly([[cx-30,b.y+8],[cx+30,b.y+8],[cx+20,b.y-14],[cx-20,b.y-14]],'#1d2a44',2);circ(cx,b.y-4,4,'#ffd23f');rr(cx+b.f*30-16,b.y+30,32,18,6);ctx.fillStyle='#333';ctx.fill();stroke(2);}}
};
const FINAL={type:'flyer',name:'The Gull King',line:"SQUAAAWK! The baby smells of CHIPS! He's mine now!",hp:7,helper:'rilla',hp2:4,
  phaseLines:{rage:"ENOUGH! Back in the cage, chip baby!",reggie:"MASE! Help! Him NOT share!",mason:"Hold on Reggie, I'm coming!",hug:"Brothers stick together, Reggie. Always.",helperIntro:"ME... REGGIERILLA! RAAAWR!",shock:"W-WHAT?! The baby is a GORILLA?!",go:"Reggie! Pass me the heart balls!"}};
/* ---------- story ---------- */
const prom='fair';
const intro={bg:prom,music:'theme',cast:{
  mum:{x:0.36,f:1},reggie:{x:0.45,f:-1},mason:{x:0.2,f:1},gull:{x:1.2,y:0.25,f:-1,pose:'fly'}},
  steps:[
  {title:"Mason's Big Rescue",sub:'Chapter 1: Porthcawl',d:3},
  {narr:'A sunny Saturday on Porthcawl prom. Chips for everyone!'},
  {say:['reggie','Mase! Mase! Watch me! I do kick like Mase!']},
  {pose:['reggie','hop'],d:0.8,sfx:'giggle'},
  {say:['mason',"Good kick, Reg! You'll play for Porthcawl Town one day."]},
  {pose:['reggie','stand'],say:['reggie','Me BIGGEST brudder! ...No. YOU biggest brudder.']},
  {say:['mum',"Right, my boys. Hold this chip for a second, Reggie, while I find the ketchup."]},
  {say:['reggie','Chip! My chip! I not eat it... ...I eat it a bit.']},
  {move:['gull',0.55,0.22,1.4],sfx:'squawk'},
  {say:['gull','SQUAAAWK! Is that... a CHIP? The BIGGEST chip in Porthcawl?!']},
  {say:['mason',"That's not a chip, that's my BROTHER!"]},
  {move:['gull',0.45,0.55,0.5],fx:'shake'},
  {carry:['reggie','gull'],sfx:'whoosh',d:0.3},
  {move:['gull',0.6,0.2,0.8]},
  {say:['reggie','Weeeee! Birdy ride! Bye bye Mum! Bye bye Mase!']},
  {say:['gull','The Gull King NEVER shares his chips! To the Lighthouse!']},
  {move:['gull',1.3,0.05,1.2]},
  {face:['mum',-1],say:['mum',"Reggie? REGGIE! Oh no... I only turned round for one second!"]},
  {pose:['mum','idle'],set:{mum:{mood:'sad'}},say:['mum',"Mason, love... I can't run as fast as a seagull. Will you help me? He'd follow you anywhere."]},
  {say:['mason',"Don't worry, Mum. I'm his big brother. I'll bring him home. Promise."]},
  {say:['mum',"That's my brave boy. And Mason? Keep an eye out for his toys - he drops them everywhere."]},
  {pose:['mason','cheer'],sfx:'cheer',say:['mason',"Hold on, Reggie! Here I come!"]}
]};
const mid={bg:'surf',music:'theme',cast:{mason:{x:0.25,f:1},archie:{x:0.14,f:1},gull:{x:0.7,y:0.3,f:-1,pose:'fly'},reggie:{x:0.7,carry:'gull'}},steps:[
  {narr:"Halfway along the coast, the Gull King stops for a rest on the rocks..."},
  {say:['gull',"Now, little chip. Repeat after me. SQUAWK!"]},
  {say:['reggie',"...Squawk."]},
  {say:['gull',"LOUDER! Like a KING! SQUAAAWK!"]},
  {say:['reggie',"MASE IS BEST! MASE IS BEST!"],sfx:'giggle'},
  {say:['gull',"That's not even a squawk! Ungrateful chick!"]},
  {say:['archie',"Ha! Your brother's not going down without a fight, Mase."]},
  {say:['mason',"He gets it from me. Come on Archie, they're heading for Rest Bay!"]},
  {say:['reggie',"MASE! I saved you a chip! ...I ate it. Sorry."]},
  {move:['gull',1.3,0.1,1.2],sfx:'squawk'}
]};
const outro={bg:'storm',music:'theme',cast:{mason:{x:0.3,f:1},reggie:{x:0.42,f:-1},gull:{x:0.75,f:-1,opt:{sad:1}},mum:{x:-0.2,f:1},archie:{x:-0.3,f:1}},steps:[
  {narr:"The Gull King lands with a sad little flump. The storm clears over the Lighthouse."},
  {say:['reggie',"MASE! You came! You ALWAYS come!"],sfx:'giggle'},
  {pose:['reggie','hop'],fx:'hearts',say:['mason',"Of course I came. That's what big brothers do."]},
  {say:['gull',"I... I just wanted some chips. Nobody EVER shares their chips with a gull."]},
  {say:['mason',"...Here. You can have my last one. But no more stealing babies, OK?"]},
  {say:['gull',"A CHIP? For ME?! ...Sniff. You're a good egg, Mason. A good egg."]},
  {moves:[['mum',0.15,'g',1.2],['archie',0.06,'g',1.4]]},
  {say:['mum',"My boys! Oh, come here, both of you. Mason, I'm so proud of you."]},
  {say:['archie',"I helped too! A bit! I gave him Welsh cakes!"]},
  {say:['reggie',"Again! AGAIN! Birdy ride again!"]},
  {say:['mum',"Absolutely NOT. Tomorrow we're going somewhere nice and calm. Cardiff Castle."]},
  {say:['reggie',"Castle? ...Dragons in castle?"]},
  {say:['mason',"There are no real dragons, Reg."]},
  {say:['reggie',"...Maybe there IS."],sfx:'giggle'},
  {title:'World 1 complete!',sub:'Next: Cardiff',d:2.8}
]};
MBR.registerWorld({
  id:'porthcawl',order:1,name:'Porthcawl',color:'#e63946',
  carrier:'gull',helper:'archie',
  toys:['dummy','teddy','rattle','duck','ball','boat'],
  themes:TH,songs:SONGS,enemies:EN,
  carry:{gull:{rx:-3,ry:45}},
  roles:{walker:['crab'],flyer:['gull'],hopper:['hop'],roller:['ball2'],bouncer:['bounce'],jelly:['jelly'],thrower:['pebbler'],popper:['mole'],fish:['fish1']},
  mix:{crumble:1,urchins:1.2,water:0.6},
  levels:[
    {name:'Coney Beach',theme:'fair',boss:'pinch',mix:{spring:3,mover:3,water:0}},
    {name:'Merthyr Mawr Dunes',theme:'dunes',boss:'dusty',mix:{crumble:2.5,poppers:2,climb:2},feats:['crumble']},
    {name:'Nottage Primary',theme:'school',boss:'dodge',mix:{boxes:3,tower:2.5,urchins:0,water:0}},
    {name:'Porthcawl Town FC',theme:'pitch',boss:'goalie',mix:{gauntlet:2.5,highroad:2.5,urchins:0,water:0}},
    {name:'Rest Bay',theme:'surf',boss:'inky',mix:{water:2.5,urchins:2,islands:3}},
    {name:'Trecco Bay',theme:'caravan',boss:'gulliver',mix:{mover:3,spring:2,crumble:1.5}},
    {name:'Porthcawl Harbour',theme:'harbour',boss:'crabby',mix:{water:2,islands:3,gap:3.5}},
    {name:'The Lighthouse',theme:'storm',boss:null,mix:{crumble:2.5,gap:4,tower:2,mover:3},feats:['crumble']}
  ],
  bosses:BOSS,final:FINAL,
  levelLines:[
    ["Mase! Birdy go WHOOSH!","Squawk! Can't catch a king!"],
    ["Sand! I eat sand? ...Yuck.","Over the dunes, chip baby!"],
    ["Mase school! I go school too!","Let's see if he's top of the class! SQUAWK!"],
    ["Mase pitch! GOAL! GOAL!","No football for YOU today!"],
    ["Splashy! Mase, I swimming! ...In the air.","To the waves! Kings don't get wet!"],
    ["Caravans! Can we live here?","My son Gulliver wants a go with the baby!"],
    ["Boats! Big boats! I captain!","The Admiral will guard my treasure!"],
    ["Mase... it dark. And windy. I want Mum.","To my LIGHTHOUSE! Nobody can reach me there!"]
  ],
  winLines:[
    ["Hmph! You beat Sir Pinch? Lucky shot!","Mase did WIN! Clap clap!"],
    ["Dusty! Get up! ...Oh, he's asleep.","Mole go bye bye!"],
    ["That boy is too good at dodgeball!","Mase best at school!"],
    ["He... SCORED? On my goalie?!","GOOOAL! Mase GOAL!"],
    ["Inky's gone back to the rock pools. Coward!","Bye bye octopus!"],
    ["Gulliver, stop crying! Kings don't cry!","Gully sad. I give him cuddle."],
    ["The Admiral surrenders?! UNBELIEVABLE!","Crabby pants! Hehehe!"],
    ["",""]
  ],
  nextLines:["One down! Hold on, Reggie!","Sand in my boots... worth it!","School's out! Where's that gull?","Porthcawl Town forever!","Nearly there, Reg!","Bye bye caravans!","To the Lighthouse!","Reggie's safe!"],
  helperLines:["Mase! Take this, it'll help!","I'll keep watch here. Go get him!","Your brother's SO loud. Just follow the giggles.","I saw a big gull go that way!","Welsh cakes for energy! Nan made them!"],
  preBoss:["Big baddie up ahead, Mase. You've got this!","I'll cheer from here. LOUDLY.","Remember: jump on its head!"],
  story:{intro,mid,outro}
});
})();
