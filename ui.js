/* =========================================================
   MASON'S BIG RESCUE  -  ui.js
   Rendering, HUD, hub, shop, story player, menus, input, loop.
   ========================================================= */
'use strict';
/* ---------- default enemies, shots & boss skins (worlds add more) ---------- */
Object.assign(ENEMY,{
  crab:{beh:'walker',w:36,h:26,draw(e,t){ctx.translate(e.x+e.w/2,e.y+e.h);crabShape(t,e.dir);}},
  gull:{beh:'flyer',w:40,h:26,feathers:1,draw(e,t){drawGull(e.x+e.w/2,e.y+e.h/2+4,e.dir,t,{fly:1,s:0.62});}},
  hop:{beh:'hopper',w:30,h:22,draw(e,t){const cx=e.x+e.w/2;ctx.translate(cx,e.y+e.h);ctx.scale(e.dir<0?-1:1,1);const air=!e.ground;line(-6,-8,-14,air?0:-2,3,'#6b5d3a');line(4,-6,10,0,3,'#6b5d3a');
    ctx.beginPath();ctx.ellipse(0,-11,15,air?11:9,0,0,TAU);ctx.fillStyle='#b5a06a';ctx.fill();stroke(2);ctx.beginPath();ctx.arc(12,-14,7,0,TAU);ctx.fillStyle='#c9b47c';ctx.fill();stroke(2);circ(14,-16,4,'#fff');circ(15,-16,2,O);}},
  bounce:{beh:'bouncer',w:32,h:32,draw(e,t){const sq=e.sq>0?0.8:1;ctx.translate(e.x+e.w/2,e.y+e.h);ctx.scale(1/sq,sq);ctx.beginPath();ctx.arc(0,-16,16,0,TAU);ctx.fillStyle='#8a5cf6';ctx.fill();stroke(2);
    ctx.beginPath();ctx.arc(0,-16,16,-0.5,0.5);stroke(3,'#fff');eyes(0,-18,3.6,e.dir,1);}},
  roll:{beh:'roller',w:30,h:30,speed:115,draw(e,t){const cx=e.x+e.w/2,y=e.y+e.h/2;drawBall(cx,y,15,e.a||0,false);eyes(cx+e.dir*3,y-2,4,e.dir,1);}},
  jelly:{beh:'jelly',w:32,h:34,draw(e,t){const cx=e.x+e.w/2,y=e.y+12;glow(cx,y,26,'rgba(255,140,200,');for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(cx+i*6,y+4);ctx.quadraticCurveTo(cx+i*6+Math.sin(t*6+i)*6,y+16,cx+i*6,y+26);stroke(2.5,'rgba(255,120,190,.85)');}
    ctx.beginPath();ctx.arc(cx,y+4,17,PI,0);ctx.quadraticCurveTo(cx,y+12,cx-17,y+4);ctx.closePath();ctx.fillStyle='rgba(255,140,200,.85)';ctx.fill();stroke(2);circ(cx-5,y-3,2.4,O);circ(cx+5,y-3,2.4,O);}}
});
Object.assign(SHOT,{
  rock:{splat:'#8a6a4a',draw(s){circ(s.x,s.y,s.r,'#8a6a4a');ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,TAU);stroke(2);circ(s.x-4,s.y-4,3,'rgba(255,255,255,.3)');}},
  bubble:{splat:'#bfe8ff',draw(s){ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,TAU);ctx.fillStyle='rgba(190,232,255,.45)';ctx.fill();stroke(2,'#7fc8f0');circ(s.x-5,s.y-5,3,'#fff');}},
  ink:{splat:'#3b1f4f',draw(s){ell(s.x,s.y,s.r+2,s.r,'#3b1f4f');circ(s.x-3,s.y-3,2.5,'rgba(255,255,255,.4)');}},
  chip:{splat:'#f6c445',draw(s){ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);rr(-5,-14,10,28,3);ctx.fillStyle='#f6c445';ctx.fill();stroke(2);ctx.restore();}},
  fb:{draw(s){drawBall(s.x,s.y,s.r,s.a,false);}},
  heart:{draw(s){glow(s.x,s.y,28,'rgba(255,120,180,');heart(s.x,s.y,1.4+Math.sin(animT*8)*0.1,'#ff4d8d');}},
  cannon:{splat:'#333',draw(s){circ(s.x,s.y,s.r,s.friendly?'#2f9e44':'#2b2b2b');ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,TAU);stroke(2);circ(s.x-4,s.y-4,3.5,'rgba(255,255,255,.35)');if(s.reflect&&!s.friendly){ctx.beginPath();ctx.arc(s.x,s.y,s.r+4,0,TAU);stroke(2,'rgba(124,252,124,.8)');}}}
});
const DEFSKIN={
  charger:{draw(b,t){const cx=b.x+b.w/2;ctx.translate(cx,b.fy);ctx.scale(2.6,2.6);crabShape(t*(b.st==='charge'?2:1),b.f,{angry:b.st==='wind'||b.st==='charge',helmet:1,col:'#e2552a'});}},
  popper:{draw(b,t){ctx.translate(b.x+b.w/2,b.y+b.h);ctx.beginPath();ctx.ellipse(0,-38,34,40,0,0,TAU);ctx.fillStyle='#7a5230';ctx.fill();stroke(2.5);ell(0,-30,22,28,'#c79a6b');ell(0,-52,12,9,'#f4a3b4');circ(0,-56,5,'#e05a7a');circ(-12,-62,3,O);circ(12,-62,3,O);
    ctx.beginPath();ctx.arc(0,-70,24,PI,0);ctx.closePath();ctx.fillStyle='#ffd23f';ctx.fill();stroke(2.5);circ(0,-86,6,'#fff7b0');}},
  splitter:{ball(q,t){ctx.beginPath();ctx.arc(0,0,q.r,0,TAU);ctx.fillStyle='#e63946';ctx.fill();stroke(3);ctx.save();ctx.rotate(q.a);ctx.beginPath();ctx.arc(0,0,q.r,-0.35,0.35);ctx.arc(0,0,q.r*0.2,0.35,-0.35,true);ctx.closePath();ctx.fillStyle='rgba(255,255,255,.85)';ctx.fill();ctx.restore();}},
  keeper:{draw(b,t){drawGull(b.x+b.w/2,b.y+b.h/2,-1,t,{s:1.0,body:'#2fbf71',num:'1',gloves:1,fly:true,carry:true,sad:b.sulk>0});}},
  slammer:{arm:'#9b59b6',cup:'#f5d0ff',head(b,t){const x=b.hx,y=b.hy;ctx.beginPath();ctx.ellipse(x,y,85,78,0,0,TAU);ctx.fillStyle='#8e44ad';ctx.fill();stroke(4);eyes(x,y-8,16,0,1);}},
  flyer:{draw(b,t){drawGull(b.cx,b.cy,b.f,t,{king:1,fly:b.st!=='stunned',s:1.55,startled:b.st==='screech',angry:b.phase>=2});}},
  cannoneer:{draw(b,t){const cx=b.x+b.w/2;drawKid(cx,b.y+b.h,b.f,'idle',t,LOOK.dazzle,{s:1.3});}}
};
function skinOf(b,key){return(b.sk&&b.sk[key])?b.sk:DEFSKIN[b.k];}

/* =========================================================
   WORLD RENDERING
   ========================================================= */
function drawTile(c,tx,ty){
  const x=tx*T,y=ty*T,top=!SOLID.has(tile(tx,ty-1)),th=TH();
  if(c==='#'||c==='p'||c==='g'||c==='!'||c==='I'){
    const h=hsh(tx,ty),st=c==='g'?'grass':c==='p'?'prom':th.topStyle||'sand';
    ctx.fillStyle=ty>=12&&!top?(th.deep||'#d9a95c'):(th.body||'#e6bb6e');ctx.fillRect(x,y,T,T);
    ctx.fillStyle=th.spk||'rgba(150,100,40,.3)';for(let i=0;i<4;i++)ctx.fillRect(x+((h>>(i*5))&31)+6,y+((h>>(i*5+3))&31)+12,4,3);
    if(st==='stone'||st==='metal'||st==='prom'){ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(x,y+23,T,2);ctx.fillRect(x+(ty%2?0:24),y,2,23);ctx.fillRect(x+(ty%2?24:0),y+25,2,23);}
    if(top){
      switch(st){
        case 'grass':ctx.fillStyle=th.grassCol||(tx%2?'#4caf50':'#5cc160');ctx.fillRect(x,y,T,14);ctx.fillStyle='rgba(0,60,0,.35)';for(let i=0;i<6;i++)ctx.fillRect(x+i*8+2,y-3+((h>>i)&1)*2,2,5);break;
        case 'tarmac':ctx.fillStyle=th.top||'#5b6068';ctx.fillRect(x,y,T,15);if(tx%5===0){ctx.fillStyle='#fdfdfd';ctx.fillRect(x+6,y+5,32,4);}ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(x,y+15,T,2);break;
        case 'stone':case 'metal':ctx.fillStyle=th.top||'#aab1ba';ctx.fillRect(x,y,T,11);ctx.fillStyle='rgba(255,255,255,.28)';ctx.fillRect(x,y,T,3);if(st==='metal'){circ(x+8,y+6,2,'#666');circ(x+40,y+6,2,'#666');}break;
        case 'prom':ctx.fillStyle='#d2ccc2';ctx.fillRect(x,y,T,15);ctx.fillStyle='#a89f93';ctx.fillRect(x,y+13,T,3);ctx.fillRect(x+T-2,y,2,13);break;
        case 'snow':ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(x,y+12);for(let i=0;i<=4;i++)ctx.arc(x+i*12,y+6,7,PI,0);ctx.lineTo(x+T,y+14);ctx.lineTo(x,y+14);ctx.closePath();ctx.fill();break;
        case 'wood':ctx.fillStyle=th.top||'#a0703c';ctx.fillRect(x,y,T,13);ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(x+(tx%2?20:36),y,2,13);ctx.fillRect(x,y+12,T,2);break;
        default:ctx.fillStyle=th.top||'#f7dc9a';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+T,y);ctx.lineTo(x+T,y+12);for(let i=4;i>=0;i--)ctx.lineTo(x+i*12,y+12+((i+tx)%2?3:-1));ctx.closePath();ctx.fill();
          if(th.grassCol&&h%3===0)for(let i=0;i<5;i++)line(x+10+i*6,y+2,x+8+i*6+(i%2?3:-3),y-12-(i%2)*4,2,th.grassCol);
      }
    }
    if(c==='!'){rr(x+8,y+2,T-16,10,3);ctx.fillStyle='#333';ctx.fill();for(let i=0;i<3;i++)ctx.fillRect(x+12+i*10,y+4,4,6);}
    if(c==='I'){ctx.fillStyle='#d9f3ff';ctx.fillRect(x,y,T,13);ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(x+6,y+3,14,3);}
    if(!SOLID.has(tile(tx-1,ty))){ctx.fillStyle='rgba(40,20,10,.22)';ctx.fillRect(x,y,4,T);}
    if(!SOLID.has(tile(tx+1,ty))){ctx.fillStyle='rgba(40,20,10,.22)';ctx.fillRect(x+T-4,y,4,T);}
  }else if(c==='B'||c==='X'){
    switch(th.block){
      case 'log':rr(x+1,y+3,T-2,T-6,12);ctx.fillStyle='#9c6b3d';ctx.fill();stroke(3,'#5d3a17');line(x+8,y+16,x+T-8,y+16,2,'#7a4f28');ctx.beginPath();ctx.ellipse(x+T-10,y+T/2,6,T/2-6,0,0,TAU);ctx.fillStyle='#c79a63';ctx.fill();stroke(1.5,'#5d3a17');break;
      case 'brick':ctx.fillStyle=th.brick||'#c0533a';ctx.fillRect(x,y,T,T);ctx.fillStyle='#e8d9c4';for(let r=0;r<4;r++){ctx.fillRect(x,y+r*12,T,2);const o=r%2?12:0;for(let c2=0;c2<3;c2++)ctx.fillRect(x+o+c2*24,y+r*12,2,12);}ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=2;ctx.strokeRect(x+1,y+1,T-2,T-2);break;
      case 'kit':rr(x+1,y+1,T-2,T-2,4);ctx.fillStyle='#2a6fdb';ctx.fill();stroke(3,'#163b77');ctx.fillStyle='#fff';ctx.fillRect(x+6,y+20,T-12,6);break;
      case 'rock':rr(x+1,y+1,T-2,T-2,12);ctx.fillStyle=th.rock||'#8a939c';ctx.fill();stroke(3,'#3e444c');ell(x+16,y+14,10,6,'rgba(255,255,255,.22)',-0.4);break;
      case 'hay':rr(x+1,y+3,T-2,T-4,6);ctx.fillStyle='#e9c46a';ctx.fill();stroke(3,'#a07a20');for(let i=0;i<5;i++)line(x+6+i*9,y+6,x+4+i*9,y+T-6,2,'#c9a227');line(x+2,y+T/2,x+T-2,y+T/2,3,'#8a5a32');break;
      case 'metal':rr(x+1,y+1,T-2,T-2,4);ctx.fillStyle='#8d99a6';ctx.fill();stroke(3,'#4a5260');for(const[a,b]of[[7,7],[T-7,7],[7,T-7],[T-7,T-7]])circ(x+a,y+b,2.5,'#4a5260');line(x+8,y+T/2,x+T-8,y+T/2,3,'#ffd23f');break;
      case 'castle':ctx.fillStyle='#a7a29a';ctx.fillRect(x,y,T,T);ctx.fillStyle='rgba(0,0,0,.2)';ctx.fillRect(x,y+23,T,2);ctx.fillRect(x+(ty%2?12:30),y,2,23);ctx.fillRect(x+(ty%2?30:12),y+25,2,23);ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=2;ctx.strokeRect(x+1,y+1,T-2,T-2);break;
      case 'barrel':rr(x+4,y+1,T-8,T-2,10);ctx.fillStyle='#9c6b3d';ctx.fill();stroke(3,'#5d3a17');line(x+4,y+12,x+T-4,y+12,3,'#444');line(x+4,y+T-12,x+T-4,y+T-12,3,'#444');break;
      default:rr(x+1,y+1,T-2,T-2,4);ctx.fillStyle='#c58a4a';ctx.fill();stroke(3,'#6e4120');line(x+6,y+6,x+T-6,y+T-6,4,'#8f5a2c');line(x+T-6,y+6,x+6,y+T-6,4,'#8f5a2c');
    }
    if(c==='X'){ctx.beginPath();ctx.moveTo(x+12,y+4);ctx.lineTo(x+22,y+20);ctx.lineTo(x+14,y+34);ctx.moveTo(x+34,y+6);ctx.lineTo(x+28,y+24);ctx.lineTo(x+38,y+42);stroke(3,'rgba(30,10,0,.7)');text('!',x+T-10,y+12,14,'#ffd23f','center',O,3);}
  }else if(isBox(c)||c==='u'){
    const bk=L.bump[tx+','+ty],by=y+(bk?-Math.sin((0.22-bk)/0.22*PI)*10:0);
    if(c==='u'){rr(x+1,by+1,T-2,T-2,7);ctx.fillStyle='#a8763f';ctx.fill();stroke(3,'#5d3a17');for(const[a,b]of[[9,9],[T-9,9],[9,T-9],[T-9,T-9]])circ(x+a,by+b,2.5,'#5d3a17');}
    else{rr(x+1,by+1,T-2,T-2,8);ctx.fillStyle=c==='R'?'#06d6a0':'#ffcf33';ctx.fill();stroke(3);rr(x+7,by+7,T-14,T-14,5);ctx.fillStyle=c==='R'?'#118ab2':'#e63946';ctx.fill();
      for(const[a,b]of[[5,5],[T-5,5],[5,T-5],[T-5,T-5]])circ(x+a,by+b,2,(Math.floor(animT*4)+tx)%2?'#fff':'#ffe066');
      text(c==='R'?'★':'?',x+T/2,by+T/2+2+Math.sin(animT*4+tx)*1.5,c==='R'?24:28,'#fff','center',O,5);}
  }else if(c==='='){
    switch(th.ow){
      case 'plank':rr(x,y,T,14,3);ctx.fillStyle='#b07a45';ctx.fill();stroke(2.5,'#5d3a17');circ(x+8,y+7,1.6,'#5d3a17');circ(x+T-8,y+7,1.6,'#5d3a17');line(x+T/2,y+14,x+T/2,y+30,4,'#8a5a32');break;
      case 'bar':line(x,y+6,x+T,y+6,9,O);line(x,y+6,x+T,y+6,6,th.barCol||'#3a86ff');line(x+T/2,y+10,x+T/2,y+36,5,'#ffd23f');break;
      case 'board':rr(x,y,T,15,2);ctx.fillStyle='#fff';ctx.fill();stroke(2.5);ctx.fillStyle=th.boardCol||'#d62828';ctx.fillRect(x+2,y+5,T-4,5);break;
      case 'surf':ctx.beginPath();ctx.ellipse(x+T/2,y+7,T/2+2,8,0,0,TAU);ctx.fillStyle=tx%2?'#2ec4b6':'#ffd23f';ctx.fill();stroke(2.5);line(x+4,y+7,x+T-4,y+7,2,'#fff');break;
      case 'grate':rr(x,y,T,13,2);ctx.fillStyle='#aab4c0';ctx.fill();stroke(2.5,'#1c2028');ctx.fillStyle='#4a5260';for(let i=0;i<5;i++)ctx.fillRect(x+4+i*9,y+4,5,5);line(x+T/2,y+13,x+T/2,y+32,4,'#4a5260');break;
      case 'rope':line(x,y+4,x+T,y+4,6,'#8a5a32');line(x,y+4,x+T,y+4,3,'#c9a46b');for(let i=0;i<3;i++)line(x+8+i*16,y+4,x+8+i*16,y+14,2,'#8a5a32');break;
      case 'leaf':ell(x+T/2,y+7,T/2+4,9,tx%2?'#3d9a4a':'#4caf50');stroke(2,'#1f5f2a');break;
      default:ctx.fillStyle=O;ctx.fillRect(x,y-2,T,18);ctx.save();ctx.beginPath();ctx.rect(x,y,T,14);ctx.clip();for(let i=-1;i<5;i++){ctx.fillStyle=i%2?'#fff':'#e63946';ctx.beginPath();ctx.moveTo(x+i*12,y);ctx.lineTo(x+i*12+12,y);ctx.lineTo(x+i*12+4,y+14);ctx.lineTo(x+i*12-8,y+14);ctx.fill();}ctx.restore();
    }
  }else if(c==='C'){
    const k=L.crum[tx+','+ty],ox=k!==undefined?rnd(-2.5,2.5):0;
    rr(x+1+ox,y+1,T-2,T-2,6);ctx.fillStyle=th.cr||'#e0c080';ctx.fill();stroke(2.5,'rgba(60,40,20,.7)');
    ctx.beginPath();ctx.moveTo(x+10+ox,y+4);ctx.lineTo(x+20+ox,y+18);ctx.lineTo(x+14+ox,y+30);ctx.moveTo(x+32+ox,y+8);ctx.lineTo(x+28+ox,y+22);ctx.lineTo(x+38+ox,y+40);stroke(2,'rgba(60,40,20,.55)');
  }else if(c==='^'){
    const cx=x+T/2,cy=y+34;
    if(th.spike==='spike'){for(let i=0;i<3;i++)poly([[x+4+i*14,y+T],[x+11+i*14,y+18],[x+18+i*14,y+T]],'#cfd8dc',2);}
    else{ctx.strokeStyle=O;ctx.lineWidth=3;for(let i=0;i<10;i++){const a=i*TAU/10;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a)*22,cy+Math.sin(a)*18);ctx.stroke();}
      circ(cx,cy,13,th.urchin||'#5a2a7a');ctx.beginPath();ctx.arc(cx,cy,13,0,TAU);stroke(2);circ(cx-4,cy-2,3,'#fff');circ(cx+4,cy-2,3,'#fff');circ(cx-4,cy-1,1.5,O);circ(cx+4,cy-1,1.5,O);}
  }else if(c==='T'){
    const s=L.tr[tx+','+ty]||0;
    rr(x+3,y+20,T-6,T-20,6);ctx.fillStyle='#3a86ff';ctx.fill();stroke(3);for(let i=0;i<3;i++)circ(x+12+i*12,y+34,3,'#ffd23f');
    ctx.beginPath();ctx.ellipse(x+T/2,y+16+s*6,23,9-s*3,0,0,TAU);ctx.fillStyle='#ff4d6d';ctx.fill();stroke(3);
  }else if(c==='>'||c==='<'){
    rr(x,y,T,18,8);ctx.fillStyle='#333';ctx.fill();stroke(2);const d=c==='>'?1:-1,o=((animT*110*d)%16+16)%16;
    ctx.save();ctx.beginPath();ctx.rect(x+2,y,T-4,18);ctx.clip();for(let i=-1;i<4;i++){const cx=x+i*16+o;ctx.beginPath();ctx.moveTo(cx,y+4);ctx.lineTo(cx+6*d,y+9);ctx.lineTo(cx,y+14);stroke(3,'#ffd23f');}ctx.restore();
    circ(x+8,y+9,5,'#666');circ(x+T-8,y+9,5,'#666');
  }else if(c==='K'){
    rr(x+2,y+8,T-4,T-8,6);ctx.fillStyle='#4a4a52';ctx.fill();stroke(3);const d=P&&P.x<x?-1:1;
    rr(x+T/2+(d<0?-30:0),y+14,30,16,6);ctx.fillStyle='#2b2b2b';ctx.fill();stroke(2);circ(x+T/2+d*30,y+22,6,'#111');
  }
}
function drawTiles(){
  const x0=Math.max(0,Math.floor(cam.x/T)),x1=Math.min(L.w-1,Math.floor((cam.x+W)/T)+1),y0=Math.max(0,Math.floor(cam.y/T));
  for(let ty=y0;ty<ROWS;ty++)for(let tx=x0;tx<=x1;tx++){const c=L.map[ty][tx];if(c!==' '&&c!=='W')drawTile(c,tx,ty);}
}
function drawWater(){
  const y=12.55*T,x0=cam.x,x1=cam.x+W,[c1,c2]=TH().pit||['#2378b5','#4fb0e8'];
  ctx.fillStyle=c1;ctx.fillRect(x0,y+6,W,ROWS*T-y+60);
  ctx.fillStyle=c2;ctx.beginPath();ctx.moveTo(x0,y+40);for(let x=Math.floor(x0/20)*20;x<=x1+20;x+=20)ctx.lineTo(x,y+Math.sin(x*0.05+animT*3)*4);ctx.lineTo(x1+20,y+40);ctx.closePath();ctx.fill();
}
function drawZonesFront(){
  for(const z of L.zones){if(z.x1<cam.x||z.x0>cam.x+W)continue;
    if(z.k==='water'){ctx.fillStyle=TH().water||'rgba(40,140,220,.38)';ctx.fillRect(z.x0,z.y0,z.x1-z.x0,z.y1-z.y0);ctx.beginPath();for(let x=z.x0;x<=z.x1;x+=12)ctx.lineTo(x,z.y0+Math.sin(x*0.06+animT*3)*3);stroke(3,'rgba(255,255,255,.7)');
      if(Math.random()<0.1)addP({x:rnd(z.x0,z.x1),y:z.y1-10,vx:0,vy:-60,life:2,max:2,shape:'ring',size:rnd(2,5),col:'rgba(255,255,255,.7)'});}
    if(z.k==='wind'&&windOn(z)){ctx.globalAlpha=0.35;for(let i=0;i<6;i++){const yy=z.y0+((i*97)%Math.max(1,z.y1-z.y0)),xx=z.x0+((animT*500*z.dir+i*230)%(z.x1-z.x0)+(z.x1-z.x0))%(z.x1-z.x0);line(xx,yy+cam.y*0+120,xx+z.dir*60,yy+120,3,'#fff');}ctx.globalAlpha=1;}
  }
  for(const v of L.vents){const x=v.x*T,y=v.y*T;if(x<cam.x-60||x>cam.x+W+60)continue;const on=ventOn(v),pre=((animT+v.ph)%2.8)>2.3;
    if(on){const hh=2.6*T*(0.85+0.15*Math.sin(animT*30));const g=ctx.createLinearGradient(0,y-hh,0,y);g.addColorStop(0,'rgba(255,220,80,0)');g.addColorStop(0.4,'rgba(255,140,30,.9)');g.addColorStop(1,'rgba(255,60,20,.95)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x+6,y);ctx.quadraticCurveTo(x+T/2,y-hh*1.2,x+T-6,y);ctx.fill();}
    else if(pre&&Math.random()<0.5)spark(x+rnd(10,38),y-4,'#ff9f1c');}
}
function drawDeco(){
  const gy=12*T;
  for(const d of L.deco){if(d.x>cam.x+W+100||d.x<cam.x-700)continue;
    if(d.k==='arch'){const x=d.x,ac=TH().arch||'#e63946';ctx.font=`700 30px ${FONT}`;const w=Math.max(4*T,ctx.measureText(d.t).width+20);for(const px of[x,x+w]){line(px,gy,px,gy-170,9,O);line(px,gy,px,gy-170,6,'#fff');for(let y=gy-20;y>gy-170;y-=28)line(px,y,px,y-12,6,ac);}
      rr(x-24,gy-214,w+48,58,16);ctx.fillStyle=ac;ctx.fill();stroke(5,'#ffd23f');for(let i=0;i<14;i++)circ(x-14+i*(w+28)/13,gy-210,3,(i+Math.floor(animT*3))%2?'#fff36b':'#fff');text(d.t,x+w/2,gy-183,30,'#fff','center',O,5);}
    else if(d.k==='flag'){line(d.x,gy,d.x,gy-110,5,'#ccc');ctx.fillStyle=CUR.w.color||'#e63946';ctx.beginPath();ctx.moveTo(d.x+2,gy-108);ctx.lineTo(d.x+44,gy-96+Math.sin(animT*5)*4);ctx.lineTo(d.x+2,gy-82);ctx.closePath();ctx.fill();stroke(2);}
  }
}
function goalBack(){const g=L.goal;if(!g)return;const x=g.x,y=g.y,h=g.h,w=g.w;ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(x,y-h,w,h);ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=1.5;
  for(let i=1;i<9;i++){ctx.beginPath();ctx.moveTo(x,y-h+i*h/9);ctx.lineTo(x+w,y-h+i*h/9);ctx.stroke();}for(let i=1;i<10;i++){ctx.beginPath();ctx.moveTo(x+i*w/10,y-h);ctx.lineTo(x+i*w/10,y);ctx.stroke();}
  ctx.fillStyle='rgba(255,215,0,.18)';ctx.fillRect(x,y-h,w,h*0.34);}
function goalFront(){const g=L.goal;if(!g)return;if(L.bossDone&&!L.goalHit){const kb=keeperBox();drawGull(kb.x+kb.w/2,kb.y+kb.h/2,-1,animT,{s:0.75,body:'#2fbf71',gloves:1,fly:1,carry:1,num:'1'});}
  for(const[a,b,c,d]of[[g.x,g.y,g.x,g.y-g.h],[g.x+g.w,g.y,g.x+g.w,g.y-g.h],[g.x,g.y-g.h,g.x+g.w,g.y-g.h]]){line(a,b,c,d,10,O);line(a,b,c,d,6,'#fff');}}
function drawItems(){
  for(const it of L.it){
    if(it.x<cam.x-60||it.x>cam.x+W+60)continue;
    const bob=(it.k==='shell'||it.k==='toy')?Math.sin(animT*3+it.b)*3:0,x=it.x,y=it.y+bob;
    switch(it.k){
      case 'shell':drawShell(x,y,animT+it.b,1);break;
      case 'toy':glow(x,y,30,'rgba(255,170,200,');drawToy(it.toy,x,y,1.25);if(Math.sin(animT*4)>0.7)star4(x+14,y-14,6,'#fff');break;
      case 'boots':glow(x,y,28,'rgba(255,220,80,');drawBoot(x,y+2,1.4);break;
      case 'cake':glow(x,y,28,'rgba(255,200,120,');drawCake(x,y+2,1.3);break;
      case 'star':glow(x,y,30,'rgba(255,160,40,');drawLion(x,y,1.15,animT);break;
      case 'ride':{glow(x,y,32,'rgba(80,220,180,');const rd=RIDES[it.ride];ctx.save();ctx.translate(x,y+20);ctx.scale(0.6,0.6);if(rd&&rd.draw)rd.draw(0,0,1,animT);ctx.restore();break;}
    }
  }
}
function drawPlats(){
  const th=TH(),c=th.mp||'#ff9f1c';
  for(const m of L.pl){
    if(th.mpStyle==='swing'){line(m.x+6,m.y,m.x+6,m.y-260,3,'#555');line(m.x+m.w-6,m.y,m.x+m.w-6,m.y-260,3,'#555');}
    if(th.mpStyle==='balloon'){for(const bx of[m.x+12,m.x+m.w-12]){line(bx,m.y,bx,m.y-60,1.5,'#555');circ(bx,m.y-70,14,'#ff5d8f');}}
    rr(m.x-2,m.y-2,m.w+4,m.h+4,9);ctx.fillStyle=O;ctx.fill();rr(m.x,m.y,m.w,m.h,8);ctx.fillStyle=c;ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(m.x+8,m.y+m.h/2-1,m.w-16,3);
  }
}
function drawCPs(){
  for(const c of L.cp){if(c.x<cam.x-80||c.x>cam.x+W+80)continue;const x=c.x,y=c.y,w=Math.sin(animT*6+c.i)*4;
    line(x,y,x,y-80,7,O);line(x,y,x,y-80,4,'#f1f1f1');circ(x,y-82,5,'#ffd23f');
    ctx.beginPath();ctx.moveTo(x+2,y-78);ctx.quadraticCurveTo(x+22,y-74+w,x+44,y-68+w);ctx.quadraticCurveTo(x+22,y-56+w,x+2,y-52);ctx.closePath();ctx.fillStyle=c.on?'#e63946':'#9aa3ad';ctx.fill();stroke(2);if(c.on){ctx.fillStyle='#fff';ctx.fillRect(x+4,y-68,24,5);}}
}
function drawGates(){if(!L.arenaOn)return;const a=L.arena;for(const tx of[a.x0,a.x1]){const x=tx*T+T/2,g=ctx.createLinearGradient(x-20,0,x+20,0);g.addColorStop(0,'rgba(255,80,120,0)');g.addColorStop(0.5,`rgba(255,80,120,${0.35+0.15*Math.sin(animT*6)})`);g.addColorStop(1,'rgba(255,80,120,0)');ctx.fillStyle=g;ctx.fillRect(x-20,cam.y,40,12*T-cam.y);}}
function drawNPCs(){
  const a=archiePos();if(a){const near=Math.abs(P.x-a.x)<6*T;const f=CHAR[L.helper]||CHAR.archie;f(a.x,a.y,P.x<a.x?-1:1,a.sp.cheer&&near?'cheer':'idle',animT,{});}
  if(L.mum){const x=L.mum.x,y=groundAt(x);CHAR.mum(x,y,P.x<x?-1:1,'talk',animT,{});if(!L.mum.said||Math.sin(animT*4)>0){heart(x+22,y-96,1,'#ff4d8d');}}
}
function drawEnemy(e){
  if(e.x<cam.x-120||e.x>cam.x+W+120)return;const d=ENEMY[e.k]||ENEMY.crab;const cx=e.x+e.w/2;
  ctx.save();if(e.dead){ctx.translate(cx,e.y+e.h/2);ctx.rotate(e.rot||0);ctx.translate(-cx,-(e.y+e.h/2));}
  if(d.beh==='popper'){ctx.beginPath();ctx.rect(e.x-20,e.y0-200,e.w+40,200+e.h);ctx.clip();ell(cx,(e.y0||e.y)+e.h,e.w*0.7,6,'#3b2412');}
  d.draw(e,animT+e.t);
  ctx.restore();
}
function drawKR(){
  if(!K.vis)return;const cm=CARRY[K.who]||{};
  if(CHAR[K.who])CHAR[K.who](K.x,K.y,K.f,'fly',animT,{carrying:R.vis});
  if(R.vis){const rx=K.x+(cm.rx||-3)*K.f,ry=K.y+(cm.ry!=null?cm.ry:45);drawReggie(rx,ry,animT,cm.rpose||'carried',{});}
}
function drawBoss(front){
  const b=B;if(!b)return;const t=animT,fl=b.inv>0&&Math.floor(animT*20)%2,dead=b.dead;
  ctx.save();if(dead)ctx.globalAlpha=Math.max(0,1-b.deadT/1.4);if(fl)ctx.globalAlpha*=0.55;
  const sk=b.sk||{};
  if(!front){
    if(b.k==='slammer'){const s=skinOf(b,'head');for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(b.hx-60+i*30,b.hy+40);ctx.quadraticCurveTo(b.hx-80+i*35+Math.sin(t*3+i)*20,b.hy+90,b.hx-60+i*30,b.hy+130);stroke(18,s.arm||'#7d3c98');}s.head(b,t);if(dead)dizzy(b.hx,b.hy-90,t);}
    if(b.k==='popper'){for(const hx of b.holes){ell(hx,b.fy+2,50,15,sk.mound||'#8b5a2b');ell(hx,b.fy-2,30,8,'#3b2412');}}
    if(b.k==='keeper'){const x=b.gx,y=b.fy,h=b.gh,w=b.x1-b.gx;ctx.fillStyle='rgba(255,255,255,.15)';ctx.fillRect(x,y-h,w,h);ctx.strokeStyle='rgba(255,255,255,.65)';ctx.lineWidth=1.5;for(let i=1;i<10;i++){ctx.beginPath();ctx.moveTo(x,y-h+i*h/10);ctx.lineTo(x+w,y-h+i*h/10);ctx.stroke();ctx.beginPath();ctx.moveTo(x+i*w/10,y-h);ctx.lineTo(x+i*w/10,y);ctx.stroke();}}
    ctx.restore();return;
  }
  switch(b.k){
    case 'charger':ctx.save();if(b.st==='wind')ctx.translate(rnd(-3,3),0);if(dead){ctx.translate(b.x+b.w/2,b.fy);ctx.rotate(b.deadT*2);ctx.translate(-(b.x+b.w/2),-b.fy);}skinOf(b,'draw').draw(b,t);ctx.restore();if(b.st==='dizzy')dizzy(b.x+b.w/2,b.y-6,t);break;
    case 'popper':if(b.st==='under')ell(b.mx,b.fy-4+Math.sin(t*20)*2,30,12,sk.mound||'#a06a35');else{ctx.save();ctx.beginPath();ctx.rect(b.x-80,b.fy-300,b.w+160,300);ctx.clip();skinOf(b,'draw').draw(b,t);ctx.restore();if(b.st==='dive'&&b.t<0.25)dizzy(b.x+b.w/2,b.y-20,t);}break;
    case 'splitter':{const s=skinOf(b,'ball');for(const q of b.balls){ctx.save();ctx.translate(q.x,q.y);const sq=q.sq>0?0.85:1;ctx.scale(1/sq,sq);if(q.inv>0&&Math.floor(t*20)%2)ctx.globalAlpha=0.5;s.ball(q,t);
      const ang=Math.atan2(P.y+20-q.y,P.x+14-q.x),er=q.r*0.22;for(const sd of[-1,1]){circ(sd*q.r*0.32,-q.r*0.15,er,'#fff');ctx.beginPath();ctx.arc(sd*q.r*0.32,-q.r*0.15,er,0,TAU);stroke(2);circ(sd*q.r*0.32+Math.cos(ang)*er*0.4,-q.r*0.15+Math.sin(ang)*er*0.4,er*0.5,O);line(sd*q.r*0.55,-q.r*0.5,sd*q.r*0.12,-q.r*0.38,Math.max(2,q.r*0.07),O);}ctx.restore();}break;}
    case 'keeper':{skinOf(b,'draw').draw(b,t);const x=b.gx,y=b.fy,h=b.gh,w=b.x1-b.gx;ctx.globalAlpha=1;for(const[a,c,d,e]of[[x,y,x,y-h],[x,y-h,x+w,y-h]]){line(a,c,d,e,10,O);line(a,c,d,e,6,'#fff');}text('GOALS '+(b.max-b.hp)+'/'+b.max,x+w/2,y-h-24,18,'#fff','center',O,4);break;}
    case 'slammer':{const s=skinOf(b,'head'),yb=b.tentTop&&b.tentTop(),ac=s.arm||'#9b59b6',cc=s.cup||'#f5d0ff';
      if(b.st==='slam'&&b.t<b.tel()){const a=0.4+0.4*Math.abs(Math.sin(t*14));ell(b.tx,b.fy-4,36,9,`rgba(255,40,60,${a})`);text('!',b.tx,b.fy-60,40,'#ff4d6d','center',O,6);rr(b.tx-26,cam.y-80,52,40+b.t*30,26);ctx.fillStyle=ac;ctx.fill();stroke(3);}
      if(yb!==null&&yb!==undefined){rr(b.tx-28,cam.y-80,56,yb-(cam.y-80),28);ctx.fillStyle=b.stuck()&&Math.floor(t*6)%2?'#d0a0e0':ac;ctx.fill();stroke(3);for(let y=yb-26;y>cam.y;y-=30){circ(b.tx,y,8,cc);}if(b.stuck())dizzy(b.tx,yb-70,t);}
      if(b.st==='sweep'){if(b.t<0.8)text('!',b.x1-40,b.fy-70,40,'#ff4d6d','center',O,6);else{rr(b.sx,b.fy-38,b.x1-b.sx+40,34,17);ctx.fillStyle=ac;ctx.fill();stroke(3);for(let x=b.sx+20;x<b.x1;x+=30)circ(x,b.fy-12,6,cc);}}break;}
    case 'flyer':case 'cannoneer':{
      if(b.final)drawCage(b);
      if(b.helper){const hl=b.helper;(CHAR[hl.who]||CHAR.rilla)(hl.x,hl.y,hl.f,hl.thr>0?'kick':'cheer',t,{throw:hl.thr>0,beat:1});}
      if(b.k==='flyer'&&b.st==='screech')glow(b.cx,b.cy,70,'rgba(255,60,60,');
      if(b.k==='cannoneer'&&b.st==='leap')glow(b.x+b.w/2,b.y+b.h/2,70,'rgba(255,60,60,');
      ctx.save();if(b.recoil>0)ctx.translate(-b.f*6,0);skinOf(b,'draw').draw(b,t);ctx.restore();
      if(b.st==='stunned')dizzy(b.k==='flyer'?b.cx:b.x+b.w/2,b.k==='flyer'?b.cy-70:b.y-14,t);break;}
  }
  ctx.restore();
}
function drawCage(b){
  const cg=b.cage;if(!cg)return;const sk=b.sk||{};
  if(!cg.down){rr(cg.x-80,cg.y,160,18,6);ctx.fillStyle='#6c727c';ctx.fill();stroke(3);}
  if(!b.helper||b.helper.who!=='rilla'||!b.broken)if(!b.broken||b.helper.who!=='rilla')drawReggie(cg.x,cg.y,animT,b.broken?'cheer':'sit',{cry:b.cry});
  ctx.strokeStyle=sk.cageCol||'#d4a017';ctx.lineWidth=4;
  if(!b.broken){for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(cg.x+i*13,cg.y);ctx.lineTo(cg.x+i*13,cg.y-62);ctx.stroke();}ctx.beginPath();ctx.arc(cg.x,cg.y-62,40,PI,0);ctx.stroke();ctx.beginPath();ctx.moveTo(cg.x-42,cg.y-62);ctx.lineTo(cg.x+42,cg.y-62);ctx.stroke();if(cg.down&&Math.sin(animT*6)>0)text('!',cg.x,cg.y-120,34,'#ff4d8d','center',O,5);}
  else{for(let i=-3;i<=3;i+=2){ctx.beginPath();ctx.moveTo(cg.x+i*13,cg.y);ctx.quadraticCurveTo(cg.x+i*22,cg.y-30,cg.x+i*30,cg.y-40);ctx.stroke();}}
}
function drawShots(){for(const s of shots){const d=SHOT[s.kind]||SHOT.rock;d.draw(s);}}
function drawPlayer(){
  const p=P;if(p.inv>0&&!p.dead&&Math.floor(animT*20)%2)return;
  const rd=p.ride?RIDES[p.ride.k]:null;
  const pose=p.dead?'dead':p.inWater?'swim':p.cheer?'cheer':p.kickT>0?'kick':!p.ground?(p.vy<0?'jump':'fall'):Math.abs(p.vx)>20?(rd?'idle':'run'):'idle';
  const cx=p.x+p.w/2,cy=p.y+p.h/2;
  if(p.star>0){const r=44+Math.sin(animT*12)*4;const g=ctx.createRadialGradient(cx,cy,10,cx,cy,r);g.addColorStop(0,'rgba(255,200,60,.5)');g.addColorStop(1,'rgba(255,140,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,r,0,TAU);ctx.fill();}
  if(p.kickHeld>0.7&&S.up.charge&&!p.dead){glow(cx+p.f*16,p.y+p.h-20,24,'rgba(255,160,40,');}
  ctx.save();
  if(p.spin>0){ctx.translate(cx,cy);ctx.rotate((1-p.spin/0.36)*TAU*p.f);ctx.translate(-cx,-cy);}
  let by=p.y+p.h+1;if(rd){rd.draw(cx,by,p.f,animT,Math.abs(p.vx)>20);by-=rd.seat||26;}
  (CHAR[S.player]||CHAR.mason)(cx,by,p.f,rd&&!p.dead?'idle':pose,p.anim,{gold:p.boots,sx:1/p.sq,sy:p.sq});
  ctx.restore();
  if(p.bro)heart(cx,p.y-26+Math.sin(animT*6)*3,1.1,'#ff4d8d');
}
function drawParts(){
  for(const q of parts){ctx.globalAlpha=clamp(q.life/q.max,0,1);
    switch(q.shape){
      case 'dot':circ(q.x,q.y,q.size,q.col);break;case 'star':star4(q.x,q.y,q.size,q.col);break;
      case 'ring':ctx.beginPath();ctx.arc(q.x,q.y,q.size,0,TAU);stroke(1.5,q.col);break;
      case 'conf':ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.rot);ctx.fillStyle=q.col;ctx.fillRect(-5,-3,10,6);ctx.restore();break;
      case 'rect':ctx.fillStyle=q.col;ctx.fillRect(q.x-q.size/2,q.y-q.size/2,q.size,q.size);break;
      case 'feather':ell(q.x,q.y,8,3,'#fff',q.rot);break;case 'heart':heart(q.x,q.y,q.size,'#ff4d8d');break;
      case 'shell':ctx.globalAlpha=1;drawShell(q.x,q.y,0,0.9);break;}}
  ctx.globalAlpha=1;
}
function drawPops(){for(const p of pops){ctx.globalAlpha=clamp(p.life*1.5,0,1);text(p.t,p.x,p.y-(1-p.life)*50,26,p.col,'center',O,5);}ctx.globalAlpha=1;}
function renderWorld(){
  const sx=shk.t>0?rnd(-shk.m,shk.m):0,sy=shk.t>0?rnd(-shk.m,shk.m):0;
  (TH().bg||bgPlain)(cam.x,cam.y,animT);
  ctx.save();ctx.translate(-Math.round(cam.x)+sx,-Math.round(cam.y)+sy);
  drawWater();drawDeco();goalBack();drawBoss(false);drawItems();drawTiles();drawPlats();drawCPs();drawGates();drawNPCs();
  for(const e of L.en)drawEnemy(e);
  drawKR();drawBoss(true);drawPlayer();
  for(const b of balls){if(b.bro)broBall(b.x,b.y,b.r);else drawBall(b.x,b.y,b.r,b.a,b.pw);}
  drawShots();drawZonesFront();goalFront();drawParts();drawPops();
  ctx.restore();
  if(TH().dark)tint('rgba(10,10,40,.18)');
  if(flash>0){ctx.fillStyle=`rgba(255,255,255,${flash})`;ctx.fillRect(0,0,W,H);}
  drawBubbles();
}
function bgPlain(cx,cy,t){sky('#3aa6e8','#9fdcff','#ffe3b0');clouds(cx,cy,t);hills(cx,cy,0.2,380,30,0.005,'#8fcf6b');}

/* ---------- speech bubbles ---------- */
function nameOf(w){if(w==='me')return NAMES[S.player]||'Mason';if(w==='helper')return NAMES[L.helper]||'Archie';if(w==='boss')return B&&B.sk?B.sk.name:'Boss';return NAMES[w]||w;}
function colOf(w){if(w==='me')return COLS[S.player]||'#d62828';if(w==='helper')return COLS[L.helper]||'#2f9e44';return COLS[w]||'#7b2cbf';}
function spk(who){
  if(who==='me')return[P.x+P.w/2-cam.x,P.y-16-cam.y];
  if(who==='helper'){const a=archiePos();return a?[a.x-cam.x,a.y-74-cam.y]:[W/2,H/2];}
  if(who==='mum'&&L.mum)return[L.mum.x-cam.x,groundAt(L.mum.x)-80-cam.y];
  if(who==='mum')return[P.x+P.w/2-cam.x,P.y-16-cam.y];
  if(who==='reggie'){if(K.vis&&R.vis){const cm=CARRY[K.who]||{};return[K.x+(cm.rx||-3)*K.f-cam.x,K.y+(cm.ry!=null?cm.ry:45)-50-cam.y];}if(B&&B.cage)return[B.cage.x-cam.x,B.cage.y-80-cam.y];return[W/2,H/2];}
  if(who==='boss'){if(!B)return[W/2,H/2];const c=bossCenter();return[c.x-cam.x,c.y-(B.k==='slammer'?100:70)-cam.y];}
  if(K.vis&&who===K.who)return[K.x-cam.x,K.y-60-cam.y];
  if(B&&B.helper&&B.helper.who===who)return[B.helper.x-cam.x,B.helper.y-120-cam.y];
  if(B&&B.final&&(who==='reggie'))return[B.cage.x-cam.x,B.cage.y-80-cam.y];
  return[W/2,H*0.45];
}
function bubbleAt(sx,sy,nm,col,txt,typed,tap,alt){
  ctx.font=`600 21px ${FONT}`;const lines=wrap(txt,320),lh=27;
  const w=Math.max(150,...lines.map(l=>ctx.measureText(l).width))+32,h=lines.length*lh+24;
  sx=clamp(sx,24,W-24);const x=clamp(sx-w/2,10,W-w-10);let y=sy-h-24;if(y<70)y=alt!=null?Math.min(alt+14,H-20-h):70;if(y+h>H-20)y=H-20-h;
  ctx.fillStyle='#fff';rr(x,y,w,h,16);ctx.fill();stroke(3);
  if(sy>y+h+8){const tx=clamp(sx,x+24,x+w-24);ctx.beginPath();ctx.moveTo(tx-10,y+h-2);ctx.lineTo(sx,Math.min(sy-4,y+h+24));ctx.lineTo(tx+10,y+h-2);ctx.closePath();ctx.fillStyle='#fff';ctx.fill();stroke(3);ctx.fillRect(tx-8.5,y+h-5,17,5);}
  ctx.font=`700 16px ${FONT}`;const nw=ctx.measureText(nm).width+22;rr(x+12,y-14,nw,26,13);ctx.fillStyle=col;ctx.fill();stroke(2.5);text(nm,x+12+nw/2,y-1,16,'#fff','center',null);
  let left=Math.floor(typed);ctx.font=`600 21px ${FONT}`;ctx.fillStyle=O;ctx.textAlign='left';ctx.textBaseline='middle';
  lines.forEach((l,i)=>{if(left<=0)return;ctx.fillText(l.slice(0,left),x+16,y+14+lh*i+lh/2);left-=l.length+1;});
  if(tap&&typed>=txt.length){const by=y+h-11+Math.sin(animT*6)*2;ctx.beginPath();ctx.moveTo(x+w-24,by-5);ctx.lineTo(x+w-12,by-5);ctx.lineTo(x+w-18,by+3);ctx.closePath();ctx.fillStyle=col;ctx.fill();}
}
function drawBubbles(){
  const b=curBeat();if(b&&b.say){const[sx,sy]=spk(b.say[0]);bubbleAt(sx,sy,nameOf(b.say[0]),colOf(b.say[0]),b.say[1],scene.typed,true);}
  for(const k of talk){const[sx,sy]=spk(k.who);bubbleAt(sx,sy,nameOf(k.who),colOf(k.who),k.text,k.typed,false);}
}

/* =========================================================
   HUD / PAD / BUTTONS
   ========================================================= */
let btns=[],pressedId=null;const ctl={};
function layoutControls(){ctl.left={x:84,y:H-82,r:54};ctl.right={x:206,y:H-82,r:54};ctl.jump={x:W-92,y:H-98,r:64};ctl.kick={x:W-220,y:H-70,r:50};ctl.pause={x:W-42,y:40,r:28};}
function padRole(x,y){
  if(Math.hypot(x-ctl.pause.x,y-ctl.pause.y)<ctl.pause.r+18)return 'pause';
  if(y<110)return null;
  if(x<W*0.45)return x<(ctl.left.x+ctl.right.x)/2?'left':'right';
  if(x>W*0.55)return Math.hypot(x-ctl.jump.x,y-ctl.jump.y)<Math.hypot(x-ctl.kick.x,y-ctl.kick.y)?'jump':'kick';
  return null;
}
function padBtn(c,on,kind){
  ctx.save();ctx.translate(c.x,c.y);const s=on?0.92:1;ctx.scale(s,s);ctx.globalAlpha=on?0.95:0.6;
  const fill={jump:'#3ccf6e',kick:P&&P.bro?'#ff4d8d':'#ff9f1c'}[kind]||'rgba(255,255,255,.32)';
  circ(0,5,c.r,'rgba(0,0,0,.25)');circ(0,0,c.r,fill);ctx.beginPath();ctx.arc(0,0,c.r,0,TAU);stroke(4,'rgba(255,255,255,.95)');ctx.globalAlpha=on?1:0.9;
  if(kind==='left'||kind==='right'){const d=kind==='left'?-1:1;poly([[d*20,0],[-d*14,-20],[-d*14,20]],'#fff',3);}
  else if(kind==='jump'){poly([[0,-30],[20,-6],[8,-6],[8,10],[-8,10],[-8,-6],[-20,-6]],'#fff',3);text(P&&P.inWater?'SWIM':'JUMP',0,30,17,'#fff','center',O,4);}
  else{if(P&&P.bro)broBall(0,-8,15);else drawBall(0,-8,17,animT,false);text('KICK',0,25,17,'#fff','center',O,4);}
  ctx.restore();
}
function drawPad(){
  if(!showPad){if(padHintT>0)text('← → move    Space jump (x2 double)    X kick',W/2,H-30,20,'#fff','center',O,4);return;}
  const h=held();padBtn(ctl.left,h.l,'left');padBtn(ctl.right,h.r,'right');padBtn(ctl.kick,h.k,'kick');padBtn(ctl.jump,h.j,'jump');
}
function hudPill(x,y,w,h){ctx.fillStyle='rgba(30,18,60,.55)';rr(x,y,w,h||54,(h||54)/2);ctx.fill();}
function drawHUD(){
  const pw=260;hudPill(10,10,pw);
  ctx.save();ctx.translate(36,42);ctx.scale(0.9,0.9);head(playerLook(S.player),0,0,'happy');ctx.restore();
  text('×'+S.lives,58,37,24,'#fff','left');
  for(let i=0;i<P.maxHp;i++)heart(118+i*22,37,1,i<P.hp?'#ff4d6d':'rgba(255,255,255,.25)');
  const hx=118+P.maxHp*22+6;drawShell(hx+6,37,animT,0.85);const hb=1+Math.max(0,hudBump)*1.2;ctx.save();ctx.translate(hx+22,37);ctx.scale(hb,hb);text(String(S.shells),0,0,22,'#fff','left');ctx.restore();
  if(P.boots)drawBoot(pw-6,60,0.8);
  const got=((S.toys[CUR.w.id]||{})[CUR.li])||[],tl=CUR.w.toys||['dummy','teddy','rattle'];hudPill(W/2-84,10,168);
  for(let i=0;i<3;i++){const x=W/2-52+i*52,k=tl[(CUR.li*3+i)%tl.length];if(got[i])drawToy(k,x,37,0.9);else{circ(x,37,15,'rgba(255,255,255,.16)');text('?',x,38,20,'rgba(255,255,255,.55)','center',null);}}
  if(B&&L.arenaOn&&!B.dead){const w=300,x=W/2-w/2,y=74;hudPill(x-14,y-6,w+28,50);text(B.sk.name,W/2,y+9,17,'#fff','center',null);
    rr(x,y+22,w,12,6);ctx.fillStyle='rgba(255,255,255,.2)';ctx.fill();rr(x,y+22,Math.max(0,w*B.hp/B.max),12,6);ctx.fillStyle=B.phase>=1.5&&B.phase<2?'#aaa':'#ff4d6d';ctx.fill();}
  else if(!L.bossDone&&L.arena){const bx=W/2-120,bw=240,by=80,end=L.arena.x0*T;ctx.fillStyle='rgba(30,18,60,.5)';rr(bx-6,by-7,bw+12,14,7);ctx.fill();
    const pr=clamp(P.x/end,0,1);ctx.fillStyle='#ffd23f';rr(bx,by-3,Math.max(6,bw*pr),6,3);ctx.fill();for(const c of L.cp){if(c.x>end)continue;const x=bx+bw*c.x/end;line(x,by-10,x,by+4,2,'#fff');ctx.fillStyle=c.on?'#e63946':'#ccc';ctx.fillRect(x,by-10,8,6);}
    circ(bx+bw+4,by,8,'#ff4d6d');text('!',bx+bw+4,by+1,12,'#fff','center',null);ctx.save();ctx.translate(bx+bw*pr,by+2);ctx.scale(0.55,0.55);head(playerLook(S.player),0,0,'happy');ctx.restore();}
  if(L.task){const t=L.task,dn=taskDone(),pr=t.k==='shells'||t.k==='enemies'||t.k==='toys'?` ${Math.min(taskProgress(),t.n)}/${t.n}`:'';ctx.font=`700 16px ${FONT}`;const s=`Mum: ${t.text}${pr}`;const w=ctx.measureText(s).width+56;
    hudPill(10,70,w,32);star5(28,86,9,dn?'#ffd23f':'rgba(255,255,255,.35)');text(s,44,87,16,dn?'#ffd23f':'#fff','left',null);}
  const pb=ctl.pause;circ(pb.x,pb.y,pb.r,'rgba(30,18,60,.6)');ctx.fillStyle='#fff';ctx.fillRect(pb.x-9,pb.y-11,6,22);ctx.fillRect(pb.x+3,pb.y-11,6,22);
  if(P.star>0){drawLion(W-112,40,0.95,animT*2);ctx.beginPath();ctx.arc(W-112,40,25,-PI/2,-PI/2+TAU*P.star/9);stroke(4,'#ffd23f');}
  if(P.ride){const rd=RIDES[P.ride.k];ctx.beginPath();ctx.arc(W-112,40,25,-PI/2,-PI/2+TAU*P.ride.t/(rd.time||12));stroke(5,'#06d6a0');text(Math.ceil(P.ride.t)+'',W-112,41,18,'#fff','center',O,3);}
  if(savedToast>0){ctx.globalAlpha=clamp(savedToast,0,1);hudPill(W-150,72,136);ctx.beginPath();ctx.moveTo(W-128,99);ctx.lineTo(W-120,107);ctx.lineTo(W-106,91);stroke(4,'#7cfc7c');text('Saved',W-62,99,22,'#fff','center',null);ctx.globalAlpha=1;}
}
function btn(id,x,y,w,h,label,cb,o){
  o=o||{};const pr=pressedId===id,col=o.col||'#ff8c1a',dark=o.dark||'#b3530a',r=Math.min(24,h/2);
  ctx.save();if(o.dim)ctx.globalAlpha=0.5;
  if(!pr){rr(x,y+6,w,h,r);ctx.fillStyle=dark;ctx.fill();}else ctx.translate(0,5);
  rr(x,y,w,h,r);ctx.fillStyle=col;ctx.fill();stroke(3);rr(x+8,y+5,w-16,h*0.3,Math.min(14,h/4));ctx.fillStyle='rgba(255,255,255,.22)';ctx.fill();
  if(o.icon)o.icon(label?x+h*0.55:x+w/2,y+h/2);
  if(label)text(label,x+w/2+(o.icon?h*0.22:0),y+h/2+1,o.size||Math.round(h*0.42),'#fff','center',O,5);
  ctx.restore();if(!o.dim||o.tapDim)btns.push({id,x,y:y-6,w,h:h+14,cb,def:o.def});
}
function panel(w,h,title,col){ctx.fillStyle='rgba(20,12,40,.62)';ctx.fillRect(0,0,W,H);const x=W/2-w/2,y=H/2-h/2+14;rr(x,y,w,h,26);ctx.fillStyle='#fff8e7';ctx.fill();stroke(5);
  if(title){rr(x+30,y-28,w-60,56,28);ctx.fillStyle=col||'#ff5d5d';ctx.fill();stroke(4);text(title,W/2,y,title.length>18?26:32,'#fff','center',O,6);}return{x,y};}
const GREEN={col:'#3ccf6e',dark:'#1f8a45'},BLUE={col:'#3a86ff',dark:'#1d4fa8'},PURP={col:'#8a5cf6',dark:'#5b34b8'},PINK={col:'#ff5d8f',dark:'#b3305a'},GREY={col:'#8d99a6',dark:'#5b6570'},DARKB={col:'rgba(30,18,60,.8)',dark:'rgba(0,0,0,.35)'};
function speaker(x,y){poly([[x-12,y-6],[x-5,y-6],[x+4,y-14],[x+4,y+14],[x-5,y+6],[x-12,y+6]],'#fff');if(S.sound){ctx.beginPath();ctx.arc(x+6,y,8,-0.9,0.9);stroke(3,'#fff');ctx.beginPath();ctx.arc(x+6,y,14,-0.9,0.9);stroke(3,'#fff');}else{line(x+9,y-7,x+19,y+7,3.5,'#ff6b6b');line(x+19,y-7,x+9,y+7,3.5,'#ff6b6b');}}
function fsIcon(x,y){ctx.strokeStyle='#fff';ctx.lineWidth=3.5;ctx.lineCap='round';for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){ctx.beginPath();ctx.moveTo(x+a*13,y+b*5);ctx.lineTo(x+a*13,y+b*13);ctx.lineTo(x+a*5,y+b*13);ctx.stroke();}}
const fsOK=()=>!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen);
const isFS=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
function goFS(){const d=document.documentElement;try{const f=d.requestFullscreen||d.webkitRequestFullscreen;if(f){const p=f.call(d);if(p&&p.catch)p.catch(()=>{});}}catch(e){}try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{});}catch(e){}}
function toggleFS(){if(isFS()){try{(document.exitFullscreen||document.webkitExitFullscreen).call(document);}catch(e){}}else goFS();}
function go(cb){if(wipe)return;wipe={t:0,ph:0,cb};}
function drawBanner(){if(!banner)return;const k=banner.t,s=backOut(k/0.35),a=clamp((banner.dur-k)/0.3,0,1);ctx.save();ctx.globalAlpha=a;ctx.translate(W/2,H*0.34);ctx.scale(s,s);text(banner.text,0,0,banner.size,banner.col,'center',O,banner.size*0.16);ctx.restore();}
function drawToast(){if(toastT<=0)return;ctx.globalAlpha=clamp(toastT*2,0,1);ctx.font=`700 22px ${FONT}`;const w=ctx.measureText(toastMsg).width+40;rr(W/2-w/2,H-150,w,48,24);ctx.fillStyle='rgba(30,18,60,.9)';ctx.fill();text(toastMsg,W/2,H-126,22,'#fff','center',null);ctx.globalAlpha=1;}
function drawWipe(){if(!wipe)return;const k=wipe.ph===0?1-ease(wipe.t/0.3):ease(wipe.t/0.35);const R0=Math.hypot(W,H)*0.62*k;let cx=W/2,cy=H/2;if(L&&P&&(mode==='play'||mode==='dying'||mode==='card')){cx=clamp(P.x+P.w/2-cam.x,0,W);cy=clamp(P.y+P.h/2-cam.y,0,H);}
  ctx.beginPath();ctx.rect(0,0,W,H);ctx.arc(cx,cy,Math.max(0.1,R0),0,TAU,true);ctx.fillStyle='#1e1436';ctx.fill('evenodd');}

/* =========================================================
   RPG: XP, stickers, shop
   ========================================================= */
const xpNeed=l=>100+l*40;
function gainXP(n){S.xp+=n;while(S.xp>=xpNeed(S.lvl)){S.xp-=xpNeed(S.lvl);S.lvl++;const r=20+S.lvl*5;S.shells+=r;SFX.levelup();banner=mkBanner('LEVEL UP!  Lv '+S.lvl,'#7cfc7c',1.8,56);toast(`Level ${S.lvl}! Bonus: ${r} shells`);checkStickers();}}
function worldToys(id){const t=S.toys[id]||{};let n=0;for(const k in t)n+=(t[k]||[]).filter(Boolean).length;return n;}
function worldDone(id){return !!(S.worldDone&&S.worldDone[id]);}
const STICKERS=[
  ['first','First Goal','Score your first winner',()=>S.stats.goals>=1],['topbins','Top Bins','Score 10 top-corner goals',()=>S.stats.topbins>=10],
  ['w_porthcawl','Seaside Saviour','Finish Porthcawl',()=>worldDone('porthcawl')],['w_cardiff','Dragon Friend','Finish Cardiff',()=>worldDone('cardiff')],
  ['w_brecon','Mountain Hero','Finish the Brecon Beacons',()=>worldDone('brecon')],['w_navy','Admiral Mason','Finish Pirates vs Navy',()=>worldDone('navy')],
  ['w_folly','Animal Rescuer','Finish Folly Farm',()=>worldDone('folly')],['w_vroom','Top Driver','Finish Vroom Valley',()=>worldDone('vroom')],
  ['toys50','Toy Finder','Find 50 of Reggie\'s toys',()=>WORLDS.reduce((a,w)=>a+worldToys(w.id),0)>=50],['toysAll','Toy Master','Find every toy in a world',()=>WORLDS.some(w=>!w.secret&&worldToys(w.id)>=w.levels.length*3)],
  ['bop100','Baddie Bopper','Bop 100 baddies',()=>S.stats.enemies>=100],['bop500','Baddie Boss','Bop 500 baddies',()=>S.stats.enemies>=500],
  ['shells','Shell Collector','Collect 1000 shells',()=>S.stats.shellsAll>=1000],['nohit','Untouchable','Beat a boss without getting hurt',()=>S.stats.nohit>=1],
  ['mum5','Mum\'s Helper','Finish 5 of Mum\'s jobs',()=>S.stats.tasks>=5],['lvl10','Level 10','Reach Mason Level 10',()=>S.lvl>=10],
  ['bosses20','Boss Buster','Beat 20 bosses',()=>S.stats.bosses>=20],['legend','Legend','Win a Legends Cup match',()=>Object.keys(S.legends||{}).length>0],
  ['hard','Hard as Nails','Beat a boss on Hard',()=>!!S.stats.hardBoss],['reborn','Born Again','Use Rebirth',()=>S.rebirth>0]
];
function checkStickers(){for(const[id,name,,fn]of STICKERS){if(!S.stickers[id]){let ok=false;try{ok=fn();}catch(e){}if(ok){S.stickers[id]=1;toast('New sticker: '+name+'!');SFX.toy();}}}save();}
const SHOP=[
  {id:'heart',name:'Extra Heart',desc:'Take one more hit',cost:[150,400,900],cur:'shells',draw:(x,y)=>heart(x,y,2,'#ff4d6d')},
  {id:'kick',name:'Power Kick',desc:'Faster, longer kicks',cost:[200,500],cur:'shells',draw:(x,y)=>drawBall(x,y,14,0,true)},
  {id:'magnet',name:'Shell Magnet',desc:'Shells fly to you',cost:[250],cur:'shells',draw:(x,y)=>{drawShell(x,y,0,1.2);ctx.beginPath();ctx.arc(x,y,22,0,TAU);stroke(3,'#7cfc7c');}},
  {id:'boots',name:'Golden Start',desc:'Start every level in Golden Boots',cost:[400],cur:'shells',draw:(x,y)=>drawBoot(x,y,1.6)},
  {id:'life',name:'+1 Life',desc:'Buy as many as you like',cost:[60],cur:'shells',repeat:1,draw:(x,y)=>{ctx.save();ctx.translate(x,y);ctx.scale(1.1,1.1);head(playerLook('mason'),0,0,'happy');ctx.restore();}},
  {id:'triple',name:'Triple Jump',desc:'A third jump in the air',cost:[5],cur:'stars',draw:(x,y)=>{for(let i=0;i<3;i++)poly([[x-14+i*14,y+8-i*6],[x-8+i*14,y-4-i*6],[x-2+i*14,y+8-i*6]],'#3ccf6e',1.5);}},
  {id:'charge',name:'Super Shot',desc:'Hold KICK, let go for a rocket shot',cost:[4],cur:'stars',draw:(x,y)=>{glow(x,y,26,'rgba(255,160,40,');drawBall(x,y,13,0,true);}}
];
const KITSHOP=[['home',0,'shells'],['away',150,'shells'],['wales',300,'shells'],['dragon',250,'shells','cardiff'],['navy',0,'shells','navy'],['lion',3,'stars','folly'],['rainbow',8,'stars'],['gold7',0,'shells','legends']];
function buy(it){const lvl=S.up[it.id]||0;if(!it.repeat&&lvl>=it.cost.length)return;const price=it.cost[Math.min(lvl,it.cost.length-1)];const bal=it.cur==='stars'?S.stars:S.shells;
  if(bal<price){SFX.locked();toast(`You need ${price} ${it.cur==='stars'?'gold stars':'shells'}!`);return;}
  if(it.cur==='stars')S.stars-=price;else S.shells-=price;
  if(it.id==='life')S.lives++;else S.up[it.id]=lvl+1;SFX.buy();toast(it.name+' bought!');save();}

/* =========================================================
   STORY PLAYER (cutscenes between levels and worlds)
   ========================================================= */
let STORY=null;
function playStory(st,onDone){
  if(!st){onDone&&onDone();return;}
  STORY={st,i:-1,t:0,typed:0,blip:0,cast:{},bg:st.bg,onDone,ox:0,fx:[]};
  for(const id in st.cast||{}){const c=st.cast[id];STORY.cast[id]=Object.assign({id,who:c.who||id,x:0.5,y:'g',f:1,pose:'idle',hidden:false},c);}
  mode='story';modeT=0;if(st.music)playMusic(st.music);storyNext();
}
function sY(c){return c.y==='g'?H-66:c.y*H;}
function storyNext(){
  const S0=STORY;S0.i++;S0.t=0;S0.typed=0;S0.blip=0;
  const s=S0.st.steps[S0.i];
  if(!s){const d=S0.onDone;STORY=null;if(d)d();return;}
  if(s.sfx&&SFX[s.sfx])SFX[s.sfx]();
  if(s.music)playMusic(s.music);
  if(s.bg)S0.bg=s.bg;
  if(s.show)[].concat(s.show).forEach(id=>{if(S0.cast[id])S0.cast[id].hidden=false;});
  if(s.hide)[].concat(s.hide).forEach(id=>{if(S0.cast[id])S0.cast[id].hidden=true;});
  if(s.pose)S0.cast[s.pose[0]].pose=s.pose[1];
  if(s.face)S0.cast[s.face[0]].f=s.face[1];
  if(s.carry){S0.cast[s.carry[0]].carry=s.carry[1];}
  if(s.drop){const c=S0.cast[s.drop];c.carry=null;}
  if(s.set){for(const id in s.set)Object.assign(S0.cast[id],s.set[id]);}
  if(s.move||s.moves){for(const m of (s.moves||[s.move])){const c=S0.cast[m[0]];c.mv={x0:c.x,y0:c.y==='g'?(H-66)/H:c.y,x1:m[1],y1:m[2],d:m[3]||1,t:0};}}
  if(s.fx){if(s.fx==='shake')shake(0.6,10);if(s.fx==='flash')flash=0.7;if(s.fx==='confetti'||s.fx==='hearts')S0.fx.push({k:s.fx,t:0});}
}
function storyDur(s){if(s.say)return Math.max(2.6,s.say[1].length*0.06+1.8);if(s.title)return s.d||2.6;if(s.d!=null)return s.d;if(s.move||s.moves){const ms=[].concat(s.moves||[s.move]);return Math.max(...ms.map(m=>m[3]||1))+0.1;}return 0.4;}
function updStory(dt){
  const S0=STORY;if(!S0)return;const s=S0.st.steps[S0.i];if(!s)return;S0.t+=dt;S0.ox+=dt*20;
  for(const id in S0.cast){const c=S0.cast[id];if(c.mv){c.mv.t+=dt;const k=ease(c.mv.t/c.mv.d);if(c.mv.x1!=null)c.x=lerp(c.mv.x0,c.mv.x1,k);if(c.mv.y1!=null)c.y=c.mv.y1==='g'?(k>=1?'g':lerp(c.mv.y0,(H-66)/H,k)):lerp(c.mv.y0,c.mv.y1,k);if(c.mv.t>=c.mv.d){if(c.mv.y1==='g')c.y='g';c.mv=null;}}}
  if(s.say){const n=s.say[1].length;if(S0.typed<n){S0.typed=Math.min(n,S0.typed+dt*38);S0.blip-=dt;if(S0.blip<=0){SFX.talk();S0.blip=0.07;}}}
  for(const f of S0.fx){f.t+=dt;if(f.k==='confetti'&&f.t<0.1)for(let i=0;i<100;i++)addP({x:rnd(0,W),y:-rnd(0,100),vx:rnd(-60,60),vy:rnd(60,220),g:40,life:3,max:3,shape:'conf',rot:rnd(0,6),vr:rnd(-8,8),col:['#ffd23f','#e63946','#3a86ff','#06d6a0','#ff7aa2'][i%5]});if(f.k==='hearts'&&f.t<0.1)for(let i=0;i<20;i++)addP({x:W/2+rnd(-200,200),y:H*0.6,vx:rnd(-120,120),vy:rnd(-300,-80),g:150,life:1.6,max:1.6,shape:'heart',size:rnd(0.7,1.2)});}
  S0.fx=S0.fx.filter(f=>f.t<0.2);
  if(!s.wait&&S0.t>=storyDur(s))storyNext();
}
function storyTap(){const S0=STORY;if(!S0)return;const s=S0.st.steps[S0.i];if(!s)return;if(s.say&&S0.typed<s.say[1].length){S0.typed=s.say[1].length;return;}if(S0.t>0.3)storyNext();}
function storySkip(){mute=true;let g=0;while(STORY&&g++<400)storyNext();mute=false;}
function renderStory(){
  const S0=STORY;if(!S0)return;const th=THEMES[S0.bg]||{};
  (th.bg||bgPlain)(S0.ox,60,animT);
  const gy=H-66;ctx.fillStyle=th.body||'#e6bb6e';ctx.fillRect(0,gy,W,H-gy);ctx.fillStyle=th.top||'#f7dc9a';ctx.fillRect(0,gy,W,12);
  const draw=(c)=>{if(c.hidden)return;const x=c.x*W,y=sY(c);const f=CHAR[c.who];if(c.who==='reggie'&&c.carry){const cr=S0.cast[c.carry];if(cr){const cm=CARRY[cr.who]||{};drawReggie(cr.x*W+(cm.rx||-3)*cr.f,sY(cr)+(cm.ry!=null?cm.ry:45),animT,cm.rpose||'carried',{});return;}}
    if(f)f(x,y,c.f,c.pose,animT+(c.id.length),Object.assign({s:c.s,mood:c.mood,carrying:Object.values(S0.cast).some(o=>o.carry===c.id&&!o.hidden),hop:c.pose==='hop'?Math.abs(Math.sin(animT*8))*12:0,cap:c.cap},c.opt||{}));};
  const order=Object.values(S0.cast).sort((a,b)=>(a.z||0)-(b.z||0));order.filter(c=>!c.carry).forEach(draw);order.filter(c=>c.carry).forEach(draw);
  ctx.save();drawParts();ctx.restore();
  if(flash>0){ctx.fillStyle=`rgba(255,255,255,${flash})`;ctx.fillRect(0,0,W,H);}
  const s=S0.st.steps[S0.i];if(!s)return;
  if(s.title){ctx.fillStyle='rgba(20,12,40,.75)';ctx.fillRect(0,0,W,H);const k=backOut(S0.t/0.5);ctx.save();ctx.translate(W/2,H*0.42);ctx.scale(k,k);text(s.title,0,0,s.title.length>20?44:58,'#ffd23f','center',O,10);if(s.sub)text(s.sub,0,64,26,'#fff','center',O,5);ctx.restore();}
  if(s.say){const id=s.say[0],c=S0.cast[id];let sx=W/2,sy=H*0.4;let alt=null;const TOP={reggie:50,mason:78,archie:78,mum:84,dad:88,seven:88,dazzle:88,gull:85,dai:80,mam:170,cara:120,balloons:90,barnacle:120,mog:110,polly:80,mischief:90,gerald:200,leo:80,megamech:210,tractor:110,carl:110};
    const topOf=cc=>{let v=TOP[cc.who]||100;if(cc.who==='mischief'&&(cc.pose==='fly'||cc.carry))v=200;if(cc.who==='dai'&&cc.pose==='fly')v=95;if(cc.who==='cara'&&cc.pose==='fly')v=130;return v;};
    if(c){let a=c;if(c.carry&&S0.cast[c.carry])a=S0.cast[c.carry];sx=a.x*W;sy=sY(a)-topOf(a);alt=sY(a)+(c.carry?70:0);if(a.y==='g')alt=null;}
    const who=c?c.who:id;bubbleAt(sx,sy,NAMES[who]||who,COLS[who]||'#7b2cbf',s.say[1],S0.typed,true,alt);}
  if(s.narr){ctx.fillStyle='rgba(20,12,40,.8)';rr(W/2-340,24,680,86,18);ctx.fill();ctx.font=`600 21px ${FONT}`;const ls=wrap(s.narr,640);ls.forEach((l,i)=>text(l,W/2,48+i*26,21,'#fff','center',null));}
  btn('sskip',W-150,H-66,136,48,'Skip »',storySkip,Object.assign({size:20},DARKB));
}

/* =========================================================
   SCREENS
   ========================================================= */
let SEL={wi:0},CLEAR=null,confirmMsg=null;
function bootTap(){audioInit();if(isTouch)goFS();SFX.tap();mode='title';modeT=0;playMusic('theme');}
function titleGo(){if(!S.seen.prologue){const w=WORLDS[0];go(()=>enterWorld(0));}else go(()=>{mode='hub';modeT=0;});}
function enterWorld(wi){const w=WORLDS[wi];SEL.wi=wi;if(wi===0)S.seen.prologue=true;if(w.order>=2)S.wallJump=true;if(w.unlockArchie)S.archie=true;
  if(!S.seen[w.id+':intro']&&w.story&&w.story.intro){S.seen[w.id+':intro']=true;save();playStory(w.story.intro,()=>go(()=>startLevel(wi,0,false)));}
  else{mode='levels';modeT=0;playMusic('theme');}}
function levelOpen(w,li){if(li===0)return true;return !!(S.done[w.id]&&S.done[w.id][li-1]);}
function worldOpen(wi){const w=WORLDS[wi];if(w.secret)return legendsOpen()>0;if(wi===0)return true;const prev=WORLDS.filter(x=>!x.secret)[WORLDS.filter(x=>!x.secret).indexOf(w)-1];return prev?worldDone(prev.id):true;}
function legendsOpen(){let n=0;for(const w of WORLDS)if(!w.secret&&worldToys(w.id)>=18)n++;return n;}
function levelClear(score){
  const w=CUR.w,li=CUR.li,id=w.id;const key=id+':'+li;
  if(score>(S.goals[key]||0))S.goals[key]=score;
  const sr=score>=900?3:score>=500?2:1;
  let ts=0;if(L.task&&taskDone()){ts=L.task.stars;S.stars+=ts;S.stats.tasks++;gainXP(40);}
  gainXP(Math.round(score/20));
  const dn=S.done[id]||(S.done[id]={});const first=!dn[li];dn[li]=Math.max(sr,dn[li]||0);
  if(S.mode==='hard')S.stats.hardBoss=1;
  S.cp=null;S.boots=P.boots;
  const got=((S.toys[id]||{})[li]||[]).filter(Boolean).length;
  CLEAR={score,sr,ts,shells:RUN.shells,first,got,rank:w.ranks?w.ranks[li]:null,task:L.task};
  if(w.secret){S.legends[li]=1;if(!S.owned.kit_gold7){S.owned.kit_gold7=1;CLEAR.kit='gold7';}}
  save(true);mode='clear';modeT=0;banner=null;SFX.clear();playMusic('theme');checkStickers();
}
function nextFromClear(){
  const w=CUR.w,li=CUR.li,wi=CUR.wi;
  const goNext=()=>{if(li+1<w.levels.length)go(()=>startLevel(wi,li+1,false));else go(()=>{mode='levels';modeT=0;});};
  if(w.story&&w.story.mid&&li===Math.floor(w.levels.length/2)-1&&!S.seen[w.id+':mid']){S.seen[w.id+':mid']=true;save();go(()=>playStory(w.story.mid,goNext));}
  else goNext();
}
function finalWin(b){
  const w=CUR.w;const dn=S.done[w.id]||(S.done[w.id]={});dn[CUR.li]=3;S.worldDone=S.worldDone||{};S.worldDone[w.id]=true;S.cp=null;S.boots=P.boots;
  if(w.reward&&!S.owned['kit_'+w.reward]){S.owned['kit_'+w.reward]=1;}
  if(S.mode==='hard')S.stats.hardBoss=1;
  if(w.secret){S.legends[CUR.li]=1;S.owned.kit_gold7=1;}
  save();checkStickers();
  const nextW=WORLDS.filter(x=>!x.secret)[WORLDS.filter(x=>!x.secret).indexOf(w)+1];
  banner=mkBanner('YOU WIN!!!','#ffd23f',1.8,90);SFX.goal();confetti();P.cheer=true;
  setTimeout(()=>go(()=>playStory(w.story&&w.story.outro,()=>{
    if(w.secret){mode='levels';modeT=0;toast('Legends Cup won! Golden 7 kit unlocked!');}
    else if(!nextW){mode='ending';modeT=0;parts=[];playMusic('theme');}
    else{mode='worlddone';modeT=0;SEL.next=WORLDS.indexOf(nextW);playMusic('theme');}
  })),2200);
}
function renderTitle(){
  const th=THEMES.fair||{};(th.bg||bgPlain)(animT*45,40,animT);
  const gy=H-64;ctx.fillStyle='#e6bb6e';ctx.fillRect(0,gy,W,H-gy);ctx.fillStyle='#f7dc9a';ctx.fillRect(0,gy,W,12);
  drawGull(W*0.84+Math.sin(animT*0.8)*70,H*0.46+Math.sin(animT*1.6)*20,Math.cos(animT*0.8)>0?1:-1,animT,{king:1,fly:1,s:1.05});
  const mx=W*0.15;CHAR.mason(mx,gy+2,1,'idle',animT,{s:1.5});drawBall(mx+42,gy-12-Math.abs(Math.sin(animT*3.2))*70,15,animT*5,false);
  drawReggie(mx+95,gy+2,animT,'stand',{s:1.4});
  const k=backOut(Math.min(1,modeT/0.7));ctx.save();ctx.translate(W/2,H*0.21);ctx.scale(k,k);text("MASON'S",0,-34,44,'#fff','center',O,9);text('BIG RESCUE',0,30,Math.min(92,W*0.088),'#ffd23f','center',O,12);ctx.restore();
  ctx.fillStyle='rgba(30,18,60,.72)';rr(W/2-230,H*0.39-21,460,42,21);ctx.fill();text('Six worlds. One little brother. No pressure!',W/2,H*0.39,21,'#fff','center',null);
  if(mode==='boot'){if(!WORLDS.length){text('Loading...',W*0.6,H*0.6,30,'#fff','center',O,5);return;}const s=1+Math.sin(animT*4)*0.05;ctx.save();ctx.translate(W*0.6,H*0.6);ctx.scale(s,s);rr(-150,-42,300,84,30);ctx.fillStyle='#3ccf6e';ctx.fill();stroke(4);text('Tap to play!',0,2,38,'#fff','center',O,6);ctx.restore();return;}
  btn('tplay',W*0.6-135,H*0.52,270,86,S.seen.prologue?'Continue':'Start!',titleGo,Object.assign({def:1,size:40},GREEN));
  btn('snd',W-80,14,64,56,'',()=>setSound(!S.sound),Object.assign({icon:speaker},DARKB));
  if(isTouch&&fsOK())btn('fs',W-156,14,64,56,'',toggleFS,Object.assign({icon:fsIcon},DARKB));
}
function topBar(){
  hudPill(10,10,W-20,54);
  ctx.save();ctx.translate(40,40);ctx.scale(0.95,0.95);head(playerLook(S.player),0,0,'happy');ctx.restore();
  text('Lv '+S.lvl,66,30,20,'#ffd23f','left');rr(66,44,120,10,5);ctx.fillStyle='rgba(255,255,255,.2)';ctx.fill();rr(66,44,120*S.xp/xpNeed(S.lvl),10,5);ctx.fillStyle='#7cfc7c';ctx.fill();
  drawShell(222,37,animT,1);text(String(S.shells),240,37,24,'#fff','left');
  star5(332,37,12,'#ffd23f');text(String(S.stars),350,37,24,'#fff','left');
  ctx.save();ctx.translate(424,40);ctx.scale(0.75,0.75);head(playerLook('mason'),0,0,'happy');ctx.restore();text('×'+S.lives,442,37,22,'#fff','left');
  text({easy:'Easy',normal:'Normal',hard:'Hard'}[S.mode]+(S.rebirth?'  ·  Rebirth '+S.rebirth:''),W-30,37,18,'#bfe8ff','right',null);
}
function renderHub(){
  (THEMES.fair&&THEMES.fair.bg||bgPlain)(animT*20,40,animT);tint('rgba(20,12,40,.25)');
  const gy=H-60;ctx.fillStyle='#e6bb6e';ctx.fillRect(0,gy,W,H-gy);ctx.fillStyle='#f7dc9a';ctx.fillRect(0,gy,W,12);
  CHAR[S.player](W*0.14,gy+2,1,'idle',animT,{s:1.6});drawReggie(W*0.14+80,gy+2,animT,'stand',{s:1.4,hop:Math.abs(Math.sin(animT*3))*4});
  topBar();
  text("Mason's Clubhouse",W/2,98,34,'#fff','center',O,7);
  const bx=W*0.36,bw=W*0.6;
  btn('hplay',bx,128,bw,84,'PLAY',()=>go(()=>{mode='worlds';modeT=0;}),Object.assign({def:1,size:42},GREEN));
  const cw=(bw-30)/4;
  btn('hshop',bx,232,cw,64,'Shop',()=>{mode='shop';modeT=0;},Object.assign({size:22},PINK));
  btn('htoys',bx+cw+10,232,cw,64,'Toys',()=>{mode='toys';modeT=0;},Object.assign({size:22},BLUE));
  btn('hstk',bx+2*(cw+10),232,cw,64,'Stickers',()=>{mode='stickers';modeT=0;},Object.assign({size:20},PURP));
  btn('hgoal',bx+3*(cw+10),232,cw,64,'Goals',()=>{mode='goals';modeT=0;},Object.assign({size:22},{col:'#ff9f1c',dark:'#b3530a'}));
  btn('hset',bx,316,bw*0.48,58,'Settings',()=>{mode='settings';modeT=0;},Object.assign({size:22},GREY));
  btn('hstory',bx+bw*0.52,316,bw*0.48,58,'Story so far',()=>{mode='storymenu';modeT=0;},Object.assign({size:20},DARKB));
  const sc=Object.keys(S.stickers).length;text(`Stickers ${sc}/${STICKERS.length}   ·   Toys ${WORLDS.reduce((a,w)=>a+worldToys(w.id),0)}   ·   Goals scored ${S.stats.goals}`,bx+bw/2,400,17,'#fff','center',O,3);
}
function renderWorlds(){
  (THEMES.fair&&THEMES.fair.bg||bgPlain)(animT*10,40,animT);tint('rgba(20,12,40,.45)');topBar();
  text('Choose a world',W/2,96,32,'#fff','center',O,6);
  const list=WORLDS;const cols=4,cw=Math.min(210,(W-60)/cols-14),ch=170;
  list.forEach((w,i)=>{const r=Math.floor(i/cols),c=i%cols;const rowN=Math.min(cols,list.length-r*cols);const x=W/2-(rowN*(cw+14)-14)/2+c*(cw+14),y=124+r*(ch+16);
    const open=worldOpen(i),dn=worldDone(w.id);
    ctx.save();rr(x,y,cw,ch,18);ctx.clip();const th=THEMES[w.levels[0].theme]||{};ctx.translate(x,y);ctx.scale(cw/W,ch/H);(th.bg||bgPlain)(0,40,animT);ctx.restore();
    rr(x,y,cw,ch,18);stroke(4,open?'#fff':'#666');if(!open){ctx.fillStyle='rgba(20,12,40,.6)';rr(x,y,cw,ch,18);ctx.fill();}
    ctx.fillStyle='rgba(30,18,60,.8)';rr(x+8,y+ch-58,cw-16,50,12);ctx.fill();text(w.secret?'★ '+w.name:(w.order+'. '+w.name),x+cw/2,y+ch-42,w.name.length>14?15:18,'#fff','center',null);
    const nd=Object.keys(S.done[w.id]||{}).length;text(open?`${nd}/${w.levels.length} levels  ·  toys ${worldToys(w.id)}`:(w.secret?'Find 18 toys in a world':'Finish the world before'),x+cw/2,y+ch-20,13,'#bfe8ff','center',null);
    if(dn)star5(x+cw-22,y+22,14,'#ffd23f');if(!open){rr(x+cw/2-14,y+50,28,24,4);ctx.fillStyle='#ddd';ctx.fill();ctx.beginPath();ctx.arc(x+cw/2,y+50,9,PI,0);stroke(4,'#ddd');}
    btns.push({id:'w'+i,x,y,w:cw,h:ch,cb:()=>{if(!open){SFX.locked();toast(w.secret?"Find 18 of Reggie's toys in one world to unlock!":'Finish the world before to unlock this one!');return;}go(()=>enterWorld(i));}});
  });
  btn('wback',14,H-74,140,58,'Back',()=>{mode='hub';modeT=0;},Object.assign({size:24},BLUE));
}
function renderLevels(){
  const w=WORLDS[SEL.wi];const th=THEMES[w.levels[0].theme]||{};(th.bg||bgPlain)(animT*15,40,animT);tint('rgba(20,12,40,.35)');topBar();
  text((w.secret?'':'World '+w.order+': ')+w.name,W/2,96,32,'#fff','center',O,6);
  const n=w.levels.length,pad=70,span=W-pad*2;
  const pts=w.levels.map((d,i)=>[pad+span*(n===1?0.5:i/(n-1)),H*0.52+Math.sin(i*1.3)*H*0.12]);
  ctx.setLineDash([2,14]);ctx.beginPath();pts.forEach(([x,y])=>ctx.lineTo(x,y));stroke(6,'#fff');ctx.setLineDash([]);
  pts.forEach(([x,y],i)=>{const d=w.levels[i],open=levelOpen(w,i),dn=(S.done[w.id]||{})[i];const last=i===n-1;
    ell(x,y+30,30,8,'rgba(0,0,0,.25)');ctx.beginPath();ctx.arc(x,y,last?36:30,0,TAU);ctx.fillStyle=dn?'#ffd23f':open?(last?'#e63946':'#ff7a5c'):'#8d99a6';ctx.fill();stroke(4);
    text(last?'!':String(i+1),x,y+2,last?32:26,'#fff','center',O,5);
    if(dn)for(let s=0;s<3;s++)star5(x-18+s*18,y-44,8,s<dn?'#ffd23f':'rgba(255,255,255,.35)');
    ctx.font=`700 14px ${FONT}`;const lw=ctx.measureText(d.name).width+16;rr(x-lw/2,y+40,lw,24,12);ctx.fillStyle='rgba(30,18,60,.82)';ctx.fill();text(d.name,x,y+52,14,'#fff','center',null);
    const got=((S.toys[w.id]||{})[i])||[];for(let j=0;j<3;j++)circ(x-14+j*14,y+74,5,got[j]?'#ff7aa2':'rgba(255,255,255,.45)');
    btns.push({id:'l'+i,x:x-40,y:y-44,w:80,h:110,cb:()=>{if(!open){SFX.locked();toast('Beat the level before first!');return;}go(()=>startLevel(SEL.wi,i,!!(S.cp&&S.cp.w===w.id&&S.cp.li===i)));}});
    if(dn)btn('rm'+i,x-38,y+86,76,30,'Remix',()=>{S.remix[w.id+':'+i]=(S.remix[w.id+':'+i]||0)+1;save();toast('Brand new layout!');SFX.power();go(()=>startLevel(SEL.wi,i,false));},Object.assign({size:14},PURP));
  });
  btn('lback',14,H-74,140,58,'Worlds',()=>{mode='worlds';modeT=0;},Object.assign({size:22},BLUE));
  if(w.story&&w.story.intro)btn('lstory',W-200,H-74,186,58,'Watch story',()=>go(()=>playStory(w.story.intro,()=>{mode='levels';modeT=0;})),Object.assign({size:20},DARKB));
}
function kx0Mid(){return 170+(W-184)/2;}
function renderShop(){
  (THEMES.fair&&THEMES.fair.bg||bgPlain)(animT*10,40,animT);tint('rgba(20,12,40,.55)');topBar();text('Shop',W/2,94,32,'#fff','center',O,6);
  const cw=Math.min(190,(W-40)/4-12),ch=128;
  SHOP.forEach((it,i)=>{const c=i%4,r=Math.floor(i/4),x=W/2-(4*(cw+12)-12)/2+c*(cw+12),y=118+r*(ch+12);const lvl=S.up[it.id]||0,maxed=!it.repeat&&lvl>=it.cost.length;
    rr(x,y,cw,ch,16);ctx.fillStyle='#fff8e7';ctx.fill();stroke(3);it.draw(x+34,y+40);text(it.name,x+64,y+24,16,O,'left',null);ctx.font=`500 12px ${FONT}`;const ds=wrap(it.desc,cw-70);ds.forEach((l,k)=>text(l,x+64,y+44+k*15,12,'#6b5d4f','left',null));
    if(it.cost.length>1&&!it.repeat)for(let k=0;k<it.cost.length;k++)circ(x+64+k*14,y+78,5,k<lvl?'#3ccf6e':'#ddd');
    if(maxed)text('OWNED ✓',x+cw/2,y+ch-22,18,'#1f8a45','center',null);
    else btn('b'+it.id,x+10,y+ch-42,cw-20,34,(it.cur==='stars'?'★ ':'')+it.cost[Math.min(lvl,it.cost.length-1)]+(it.cur==='stars'?'':' shells'),()=>buy(it),Object.assign({size:16},it.cur==='stars'?{col:'#ffb703',dark:'#b37f00'}:GREEN));});
  text('Kits',kx0Mid(),404,22,'#fff','center',O,4);
  const kx0=170,kw=Math.min(100,(W-kx0-14)/KITSHOP.length-8);
  KITSHOP.forEach(([k,price,cur,req],i)=>{const x=kx0+(W-kx0-14)/2-(KITSHOP.length*(kw+8)-8)/2+i*(kw+8),y=420;const owned=S.owned['kit_'+k]||k==='home';const locked=req&&!owned&&(req==='legends'?!Object.keys(S.legends).length:!worldDone(req));
    rr(x,y,kw,108,12);ctx.fillStyle=S.kit===k?'#ffe6a7':'#fff8e7';ctx.fill();stroke(3,S.kit===k?'#ffb703':O);drawKid(x+kw/2,y+72,1,'idle',animT,kitLook(LOOK.mason,k),{s:0.62,nonum:1});
    text(KITS[k].name,x+kw/2,y+86,11,O,'center',null);
    const lab=S.kit===k?'Wearing':owned?'Wear':locked?'Locked':(cur==='stars'?'★'+price:price+'');
    btns.push({id:'k'+k,x,y,w:kw,h:108,cb:()=>{if(owned){S.kit=k;save();SFX.tap();return;}if(locked){SFX.locked();toast(req==='legends'?'Win a Legends Cup match!':'Finish that world to unlock!');return;}const bal=cur==='stars'?S.stars:S.shells;if(bal<price){SFX.locked();toast('Not enough yet!');return;}if(cur==='stars')S.stars-=price;else S.shells-=price;S.owned['kit_'+k]=1;S.kit=k;SFX.buy();save();}});
    text(lab,x+kw/2,y+100,12,S.kit===k?'#b37f00':'#1d4fa8','center',null);});
  btn('sback',14,H-74,140,58,'Back',()=>{mode='hub';modeT=0;},Object.assign({size:24},BLUE));
}
function renderToys(){
  (THEMES.fair&&THEMES.fair.bg||bgPlain)(animT*10,40,animT);tint('rgba(40,20,60,.6)');topBar();text("Reggie's Toy Room",W/2,94,32,'#fff','center',O,6);
  const real=WORLDS.filter(w=>!w.secret);const rh=Math.min(62,(H-200)/real.length);
  real.forEach((w,i)=>{const y=124+i*rh;rr(30,y,W-60,rh-8,12);ctx.fillStyle='rgba(255,248,231,.92)';ctx.fill();stroke(2);text(w.name,50,y+rh/2-4,18,O,'left',null);
    const tl=w.toys||[];const n=worldToys(w.id),tot=w.levels.length*3;tl.forEach((k,j)=>drawToy(k,260+j*44,y+rh/2-4,0.95));
    rr(W-250,y+rh/2-14,160,16,8);ctx.fillStyle='#ddd';ctx.fill();rr(W-250,y+rh/2-14,160*n/tot,16,8);ctx.fillStyle='#ff7aa2';ctx.fill();text(`${n}/${tot}`,W-74,y+rh/2-6,16,O,'center',null);
    if(n>=18)star5(W-46,y+rh/2-6,10,'#ffd23f');});
  text("Find 18 toys in a world to unlock a Legends Cup match!",W/2,H-96,17,'#fff','center',O,3);
  btn('tback',14,H-74,140,58,'Back',()=>{mode='hub';modeT=0;},Object.assign({size:24},BLUE));
}
function renderStickers(){
  (THEMES.fair&&THEMES.fair.bg||bgPlain)(animT*10,40,animT);tint('rgba(40,20,60,.6)');topBar();text('Sticker Book',W/2,94,32,'#fff','center',O,6);
  const cols=5,cw=(W-60)/cols-10,ch=74;
  STICKERS.forEach(([id,name,desc],i)=>{const c=i%cols,r=Math.floor(i/cols),x=30+c*(cw+10),y=120+r*(ch+8);const got=!!S.stickers[id];
    rr(x,y,cw,ch,14);ctx.fillStyle=got?'#fff8e7':'rgba(255,255,255,.25)';ctx.fill();stroke(2);
    if(got){star5(x+26,y+ch/2,16,['#ffd23f','#ff7aa2','#7cc7f2','#7cfc7c'][i%4]);text(name,x+48,y+24,15,O,'left',null);ctx.font=`500 11px ${FONT}`;wrap(desc,cw-56).slice(0,2).forEach((l,k)=>text(l,x+48,y+44+k*13,11,'#6b5d4f','left',null));}
    else{text('?',x+26,y+ch/2,26,'rgba(255,255,255,.6)','center',null);ctx.font=`500 12px ${FONT}`;wrap(desc,cw-56).slice(0,3).forEach((l,k)=>text(l,x+48,y+22+k*15,12,'#fff','left',null));}});
  btn('kback',14,H-74,140,58,'Back',()=>{mode='hub';modeT=0;},Object.assign({size:24},BLUE));
}
function renderGoals(){
  (THEMES.fair&&THEMES.fair.bg||bgPlain)(animT*10,40,animT);tint('rgba(20,40,20,.6)');topBar();text('Goal of the Season',W/2,94,32,'#fff','center',O,6);
  let total=0,best=0,bestK='';for(const k in S.goals){total+=S.goals[k];if(S.goals[k]>best){best=S.goals[k];bestK=k;}}
  text(`Total goal score: ${total}`,W/2,134,24,'#ffd23f','center',O,4);text(`Goals: ${S.stats.goals}   ·   Top bins: ${S.stats.topbins}   ·   Best: ${best}`,W/2,166,18,'#fff','center',O,3);
  const real=WORLDS;const rh=Math.min(42,(H-290)/real.length);
  real.forEach((w,i)=>{const y=196+i*rh;text(w.name,40,y+rh/2,16,'#fff','left',O,3);for(let li=0;li<w.levels.length;li++){const sc=S.goals[w.id+':'+li]||0;const x=230+li*((W-280)/10);rr(x,y+4,(W-300)/10,rh-10,8);ctx.fillStyle=sc>=900?'#ffd23f':sc>=500?'#7cc7f2':sc?'#fff':'rgba(255,255,255,.2)';ctx.fill();if(sc)text(String(sc),x+(W-300)/20,y+rh/2,12,O,'center',null);}});
  text('Kick it in from far away, in the air, into the TOP corner for the biggest scores!',W/2,H-96,16,'#fff','center',O,3);
  btn('gback',14,H-74,140,58,'Back',()=>{mode='hub';modeT=0;},Object.assign({size:24},BLUE));
}
function renderSettings(){
  (THEMES.fair&&THEMES.fair.bg||bgPlain)(animT*10,40,animT);tint('rgba(20,12,40,.55)');topBar();text('Settings',W/2,94,32,'#fff','center',O,6);
  text('Difficulty',W/2,134,20,'#fff','center',O,3);
  ['easy','normal','hard'].forEach((m,i)=>btn('m'+m,W/2-255+i*175,150,160,56,{easy:'Easy',normal:'Normal',hard:'Hard'}[m],()=>{S.mode=m;save();},Object.assign({size:24},S.mode===m?GREEN:GREY)));
  text({easy:'3 hearts, gentler bosses',normal:'2 hearts per life',hard:'Tougher bosses and longer levels'}[S.mode],W/2,226,16,'#bfe8ff','center',null);
  text('Player',W/2,258,20,'#fff','center',O,3);
  btn('pm',W/2-170,274,160,56,'Mason',()=>{S.player='mason';save();},Object.assign({size:24},S.player==='mason'?GREEN:GREY));
  btn('pa',W/2+10,274,160,56,S.archie?'Archie':'Archie 🔒',()=>{if(!S.archie){SFX.locked();toast('Archie joins in World 3!');return;}S.player='archie';save();},Object.assign({size:22},S.player==='archie'?GREEN:GREY));
  btn('ss',W/2-255,350,160,56,S.sound?'Sound on':'Sound off',()=>setSound(!S.sound),Object.assign({size:20,icon:speaker},BLUE));
  if(fsOK())btn('sfs',W/2-80,350,160,56,'Full screen',toggleFS,Object.assign({size:20},BLUE));
  btn('snew',W/2+95,350,160,56,'New game',()=>{confirmMsg={t:'Wipe EVERYTHING and start again?',yes:()=>{const snd=S.sound;S=DEF();S.sound=snd;save();mode='title';modeT=0;}};},Object.assign({size:20},PINK));
  const allDone=WORLDS.filter(w=>!w.secret).every(w=>worldDone(w.id));
  btn('sreb',W/2-160,430,320,60,allDone?'REBIRTH ✦':'Rebirth (finish the game)',()=>{if(!allDone){SFX.locked();toast('Finish all six worlds to unlock Rebirth!');return;}
    confirmMsg={t:'Rebirth: brand new levels, harder bosses, keep your shop stuff?',yes:()=>{S.rebirth++;S.done={};S.worldDone={};S.cp=null;S.seen={prologue:true};S.remix={};save();checkStickers();mode='hub';toast('Rebirth '+S.rebirth+'! Everything is brand new!');}};},Object.assign({size:22},allDone?{col:'#ffb703',dark:'#b37f00'}:GREY));
  btn('setb',14,H-74,140,58,'Back',()=>{mode='hub';modeT=0;},Object.assign({size:24},BLUE));
  if(confirmMsg){const p=panel(520,230,'Are you sure?','#ff8c1a');ctx.font=`600 21px ${FONT}`;wrap(confirmMsg.t,460).forEach((l,i)=>text(l,W/2,p.y+60+i*26,21,O,'center',null));
    btn('cy',W/2-220,p.y+140,200,64,'Yes',()=>{const f=confirmMsg.yes;confirmMsg=null;f();},Object.assign({size:26},PINK));btn('cn',W/2+20,p.y+140,200,64,'No',()=>{confirmMsg=null;},Object.assign({size:26},GREEN));}
}
function renderStoryMenu(){
  (THEMES.fair&&THEMES.fair.bg||bgPlain)(animT*10,40,animT);tint('rgba(20,12,40,.55)');topBar();text('Story so far',W/2,94,32,'#fff','center',O,6);
  let y=130;const items=[];for(const w of WORLDS){if(!w.story)continue;for(const k of['intro','mid','outro'])if(w.story[k]&&(S.seen[w.id+':'+k]||(k==='outro'&&worldDone(w.id))||(k==='intro'&&w.order===1&&S.seen.prologue)))items.push([w,k]);}
  if(!items.length)text('Play the game to unlock the story!',W/2,200,22,'#fff','center',O,4);
  const cw=(W-60)/3-10;items.forEach(([w,k],i)=>{const c=i%3,r=Math.floor(i/3),x=30+c*(cw+10),yy=y+r*62;btn('st'+i,x,yy,cw,52,`${w.name}: ${{intro:'Start',mid:'Middle',outro:'End'}[k]}`,()=>go(()=>playStory(w.story[k],()=>{mode='storymenu';})),Object.assign({size:15},PURP));});
  btn('smb',14,H-74,140,58,'Back',()=>{mode='hub';modeT=0;},Object.assign({size:24},BLUE));
}
function renderCard(){
  ctx.fillStyle='rgba(20,12,40,.9)';ctx.fillRect(0,0,W,H);const w=CUR.w;
  text(w.secret?'Legends Cup':`World ${w.order} · ${w.name}`,W/2,H*0.22,24,'#ffd23f','center',null);
  text(`Level ${CUR.li+1} of ${w.levels.length}`+(S.rebirth?'  ·  Rebirth '+S.rebirth:''),W/2,H*0.33,30,'#fff','center',null);
  text(CUR.def.name,W/2,H*0.45,CUR.def.name.length>18?40:50,'#fff','center',O,8);
  if(w.ranks)text('Rank: '+(w.ranks[CUR.li-1]||'Cadet'),W/2,H*0.55,22,'#bfe8ff','center',null);
  ctx.save();ctx.translate(W/2-46,H*0.68);ctx.scale(1.7,1.7);head(playerLook(S.player),0,0,'happy');ctx.restore();text('× '+S.lives,W/2-8,H*0.675,42,'#fff','left',null);
  for(let i=0;i<P.maxHp;i++)heart(W/2-((P.maxHp-1)*14)+i*28,H*0.8,1.3,'#ff4d6d');
  if(cardFromCp)text('Back to your flag!',W/2,H*0.88,22,'#bfe8ff','center',null);
}
function renderPause(){
  const p=panel(460,360,'Paused','#8a5cf6');
  btn('res',W/2-160,p.y+44,320,64,'Keep playing',resume,Object.assign({def:1,size:28},GREEN));
  btn('flag',W/2-160,p.y+122,320,54,'Back to last flag',()=>{resume();go(()=>startLevel(CUR.wi,CUR.li,true));},Object.assign({size:22},BLUE));
  btn('pmap',W/2-160,p.y+190,150,54,'Level map',()=>go(()=>{mode='levels';SEL.wi=CUR.wi;modeT=0;goMapMusic();}),Object.assign({size:20},PURP));
  btn('phub',W/2+10,p.y+190,150,54,'Clubhouse',()=>go(()=>{mode='hub';modeT=0;goMapMusic();}),Object.assign({size:20},PURP));
  btn('snd2',W/2-75,p.y+258,150,48,S.sound?'Sound on':'Sound off',()=>setSound(!S.sound),{size:18,icon:speaker});
}
function goMapMusic(){if(musicBus)musicBus.gain.value=0.3;playMusic('theme');}
function renderOver(){
  const p=panel(480,320,'Oh no!','#e63946');
  ctx.save();ctx.translate(W/2-80,p.y+80);ctx.scale(1.4,1.4);head(playerLook(S.player),0,0,'dead');ctx.restore();
  text('Out of lives!',W/2+30,p.y+72,30,O,'left',null);text("Have another go - you start from your",W/2,p.y+138,20,'#6b5d4f','center',null);text('last flag with 5 lives. Buy more in the Shop!',W/2,p.y+164,20,'#6b5d4f','center',null);
  btn('again',W/2-205,p.y+210,220,70,'Try again!',()=>{S.lives=5;save();go(()=>startLevel(CUR.wi,CUR.li,true));},Object.assign({def:1,size:30},GREEN));
  btn('ohub',W/2+35,p.y+210,170,70,'Clubhouse',()=>{S.lives=5;save();go(()=>{mode='hub';modeT=0;goMapMusic();});},Object.assign({size:24},PURP));
}
function renderClear(){
  const c=CLEAR;const p=panel(600,380,'Level complete!','#3ccf6e');
  text(CUR.def.name,W/2,p.y+52,24,O,'center',null);
  text('Goal score',W/2-150,p.y+92,18,'#6b5d4f','center',null);text(String(c.score),W/2-150,p.y+124,40,'#ffb703','center',O,5);for(let s=0;s<3;s++)star5(W/2-180+s*30,p.y+162,13,s<c.sr?'#ffd23f':'#e6dcc8');
  drawShell(W/2+40,p.y+100,animT,1.2);text('× '+c.shells,W/2+62,p.y+100,26,O,'left',null);
  const tl=CUR.w.toys||[];const got=((S.toys[CUR.w.id]||{})[CUR.li])||[];for(let i=0;i<3;i++){const x=W/2+60+i*50,y=p.y+148;circ(x,y,20,got[i]?'#ffe3ec':'#ece4d4');if(got[i])drawToy(tl[(CUR.li*3+i)%tl.length],x,y,0.95);else text('?',x,y+1,22,'#b9ad97','center',null);}
  if(c.task){star5(W/2-250,p.y+210,12,c.ts?'#ffd23f':'#e6dcc8');text(c.ts?`Mum's job done! +${c.ts} gold star${c.ts>1?'s':''}`:`Mum's job: ${c.task.text} (not done)`,W/2-232,p.y+211,17,c.ts?'#1f8a45':'#9a8b78','left',null);}
  if(c.rank)text('PROMOTED: '+c.rank+'!',W/2,p.y+242,22,'#1d4fa8','center',null);
  if(c.kit)text('Golden 7 kit unlocked!',W/2,p.y+242,22,'#b37f00','center',null);
  btn('again2',W/2-270,p.y+280,240,68,'Play again',()=>go(()=>startLevel(CUR.wi,CUR.li,false)),Object.assign({size:24},BLUE));
  btn('next',W/2+30,p.y+280,240,68,CUR.li+1<CUR.w.levels.length?'Next level':'Level map',nextFromClear,Object.assign({def:1,size:28},GREEN));
}
function renderWorldDone(){
  (THEMES.fair&&THEMES.fair.bg||bgPlain)(animT*20,40,animT);tint('rgba(20,12,40,.45)');
  const k=backOut(Math.min(1,modeT/0.6));ctx.save();ctx.translate(W/2,H*0.22);ctx.scale(k,k);text('WORLD COMPLETE!',0,0,60,'#ffd23f','center',O,10);ctx.restore();
  const nw=WORLDS[SEL.next];text('Next stop: '+nw.name,W/2,H*0.38,32,'#fff','center',O,6);
  CHAR[S.player](W*0.3,H*0.78,1,'cheer',animT,{s:1.5});drawReggie(W*0.38,H*0.78,animT,'cheer',{s:1.4,hop:Math.abs(Math.sin(animT*6))*10});
  btn('wdgo',W/2+20,H*0.55,300,84,"Let's go!",()=>go(()=>enterWorld(SEL.next)),Object.assign({def:1,size:36},GREEN));
  btn('wdhub',W/2+20,H*0.55+104,300,60,'Clubhouse',()=>go(()=>{mode='hub';modeT=0;}),Object.assign({size:24},PURP));
}
function renderEnding(){
  (THEMES.fair&&THEMES.fair.bg||bgPlain)(animT*30,40,animT);
  const gy=H-64;ctx.fillStyle='#e6bb6e';ctx.fillRect(0,gy,W,H-gy);ctx.fillStyle='#f7dc9a';ctx.fillRect(0,gy,W,12);
  const cast=['mason','reggie','archie','mum','dad','gull','dai','barnacle','mischief'];cast.forEach((c,i)=>{if(!CHAR[c])return;const x=W*(0.08+i*0.105);CHAR[c](x,gy+2,i<5?1:-1,c==='gull'?'idle':'cheer',animT+i*0.3,{s:c==='reggie'?1.2:c==='mason'||c==='archie'?1.15:0.95,nocrown:1});});
  if(Math.random()<0.2)addP({x:rnd(0,W),y:-10,vx:rnd(-40,40),vy:rnd(60,160),g:30,life:4,max:4,shape:'conf',rot:0,vr:rnd(-6,6),col:['#ffd23f','#e63946','#3a86ff','#06d6a0','#ff7aa2'][Math.floor(Math.random()*5)]});
  ctx.save();drawParts();ctx.restore();
  const k=backOut(Math.min(1,modeT/0.8));ctx.save();ctx.translate(W/2,H*0.12);ctx.scale(k,k);text('THE END',0,0,70,'#ffd23f','center',O,12);ctx.restore();
  ctx.fillStyle='rgba(30,18,60,.8)';rr(W/2-280,H*0.21,560,236,24);ctx.fill();
  const ln=['Reggie is home safe!','Starring','Mason - the best big brother in Wales','Reggie (and REGGIERILLA!)','Archie - best cousin ever','Mum  ·  Lt Cdr Dad','The Gull King, Dai, Captain Barnacle, Mischief','Made with love by Dad'];
  ln.forEach((l,i)=>text(l,W/2,H*0.21+28+i*27,i===0?26:i===1?15:19,i===0?'#ffd23f':i===7?'#ff8fab':'#fff','center',null));
  btn('ehub',W/2-250,H-96,240,66,'Clubhouse',()=>go(()=>{mode='hub';modeT=0;}),Object.assign({def:1,size:26},GREEN));
  btn('ereb',W/2+10,H-96,240,66,'Rebirth ✦',()=>go(()=>{mode='settings';modeT=0;}),Object.assign({size:26},{col:'#ffb703',dark:'#b37f00'}));
}
function render(){
  ctx.setTransform(SC*DPR,0,0,SC*DPR,0,0);btns=[];
  switch(mode){
    case 'boot':case 'title':renderTitle();break;case 'hub':renderHub();break;case 'worlds':renderWorlds();break;case 'levels':renderLevels();break;
    case 'shop':renderShop();break;case 'toys':renderToys();break;case 'stickers':renderStickers();break;case 'goals':renderGoals();break;case 'settings':renderSettings();break;case 'storymenu':renderStoryMenu();break;
    case 'story':renderStory();break;case 'worlddone':renderWorldDone();break;case 'ending':renderEnding();break;
    default:if(L&&P){renderWorld();if(mode==='play'||mode==='dying'){drawHUD();if(scene)btn('skip',W-150,H-66,136,48,'Skip »',skipScene,Object.assign({size:20},DARKB));else if(mode==='play')drawPad();}
      if(mode==='card')renderCard();else if(mode==='pause')renderPause();else if(mode==='gameover')renderOver();else if(mode==='clear')renderClear();}
  }
  drawBanner();drawToast();drawWipe();
}

/* =========================================================
   LOOP & INPUT
   ========================================================= */
function update(dt){
  animT+=dt;modeT+=dt;
  if(savedToast>0)savedToast-=dt;if(toastT>0)toastT-=dt;if(padHintT>0)padHintT-=dt;if(hudBump>0)hudBump-=dt;if(flash>0)flash-=dt;if(shk.t>0){shk.t-=dt;if(shk.t<=0)shk.m=0;}
  if(wipe){wipe.t+=dt;if(wipe.ph===0&&wipe.t>=0.3){wipe.ph=1;wipe.t=0;const cb=wipe.cb;cb();}else if(wipe.ph===1&&wipe.t>=0.35)wipe=null;}
  if(banner){banner.t+=dt;if(banner.t>banner.dur)banner=null;}
  for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.life-=dt;if(q.life<=0){parts.splice(i,1);continue;}q.vy+=(q.g||0)*dt;if(q.drag){q.vx*=1-Math.min(1,q.drag*dt);q.vy*=1-Math.min(1,q.drag*dt);}q.x+=q.vx*dt;q.y+=q.vy*dt;q.rot=(q.rot||0)+(q.vr||0)*dt;}
  for(let i=pops.length-1;i>=0;i--){pops[i].life-=dt*1.1;if(pops[i].life<=0)pops.splice(i,1);}
  for(let i=talk.length-1;i>=0;i--){const k=talk[i];k.t-=dt;if(k.typed<k.text.length){k.typed+=dt*40;k.blip-=dt;if(k.blip<=0){SFX.talk();k.blip=0.08;}}if(k.t<=0)talk.splice(i,1);}
  if(R.hop>0)R.hop-=dt;
  if(mode==='story')updStory(dt);
  if(isTouch&&innerHeight>innerWidth&&mode==='play'&&!scene)pauseGame();
  if(mode==='play'||mode==='dying'){
    if(scene)updScene(dt);
    if(hitstop>0)hitstop-=dt;
    else{acc+=dt;let n=0;while(acc>=STEP&&n<10&&(mode==='play'||mode==='dying')){step(STEP);acc-=STEP;n++;}if(n>=10)acc=0;}
    if(L&&P&&(mode==='play'||mode==='dying'))updCam(dt);
  }else acc=0;
  if(mode==='card'&&modeT>cardDur&&!wipe)endCard();
}
function pauseGame(){if(mode==='play'&&!scene){mode='pause';if(musicBus)musicBus.gain.value=0.08;}}
function resume(){mode='play';if(musicBus)musicBus.gain.value=0.3;}
let last=performance.now();
function frame(t){requestAnimationFrame(frame);const dt=Math.min(0.05,Math.max(0,(t-last)/1000));last=t;try{tickMusic();update(dt);render();}catch(e){console.error(e);}}
const ptr=new Map();
function toL(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/SC,y:(e.clientY-r.top)/SC};}
const hitBtn=p=>{for(let i=btns.length-1;i>=0;i--){const b=btns[i];if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h)return b;}return null;};
function onDown(e){
  if(e.cancelable)e.preventDefault();audioInit();if(e.pointerType==='touch'&&!showPad)showPad=true;
  const p=toL(e);if(mode==='boot'){if(WORLDS.length)bootTap();return;}if(wipe)return;
  let role=null;if(mode==='play'&&!scene&&P&&!P.dead)role=padRole(p.x,p.y);
  ptr.set(e.pointerId,{x:p.x,y:p.y,role});
  if(role==='jump')press.j=true;else if(role==='kick')press.k=true;else if(role==='pause'){pauseGame();SFX.tap();}
  if(!role){const b=hitBtn(p);if(b){pressedId=b.id;return;}if(scene)sceneTap();else if(mode==='story')storyTap();else if(mode==='card')modeT=99;}
}
function onMove(e){const q=ptr.get(e.pointerId);if(!q)return;const p=toL(e);q.x=p.x;q.y=p.y;if(q.role==='left'||q.role==='right'){const r=padRole(p.x,p.y);if(r==='left'||r==='right')q.role=r;}}
function onUp(e){audioInit();ptr.delete(e.pointerId);if(pressedId){const b=hitBtn(toL(e));if(b&&b.id===pressedId&&!wipe){SFX.tap();const cb=b.cb;pressedId=null;cb();return;}pressedId=null;}}
window.addEventListener('pointerdown',onDown,{passive:false});window.addEventListener('pointermove',onMove,{passive:false});window.addEventListener('pointerup',onUp);
window.addEventListener('pointercancel',e=>{ptr.delete(e.pointerId);pressedId=null;});
for(const ev of['touchstart','touchmove','touchend'])document.addEventListener(ev,e=>{if(e.cancelable)e.preventDefault();},{passive:false});
document.addEventListener('contextmenu',e=>e.preventDefault());
const JUMPK=['Space','ArrowUp','KeyW','KeyZ'],KICKK=['KeyX','KeyJ','KeyK'];
window.addEventListener('keydown',e=>{
  const c=e.code;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space'].includes(c))e.preventDefault();
  audioInit();if(e.repeat)return;keys[c]=true;
  if(mode==='boot'){if(WORLDS.length)bootTap();return;}if(wipe)return;
  if(c==='Escape'||c==='KeyP'){if(mode==='play')pauseGame();else if(mode==='pause')resume();return;}
  if(mode==='play'&&!scene){if(JUMPK.includes(c))press.j=true;if(KICKK.includes(c))press.k=true;return;}
  if(c==='Enter'||JUMPK.includes(c)){if(scene){sceneTap();return;}if(mode==='story'){storyTap();return;}if(mode==='card'){modeT=99;return;}const d=btns.find(b=>b.def);if(d){SFX.tap();d.cb();}}
});
window.addEventListener('keyup',e=>{keys[e.code]=false;});
window.addEventListener('blur',()=>{for(const k in keys)keys[k]=false;ptr.clear();pauseGame();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){pauseGame();for(const k in keys)keys[k]=false;ptr.clear();}});
function resize(){DPR=Math.min(window.devicePixelRatio||1,2);const vw=window.innerWidth,vh=window.innerHeight;H=540;W=Math.round(clamp(H*vw/vh,800,1280));SC=Math.min(vw/W,vh/H);
  cv.width=Math.round(W*SC*DPR);cv.height=Math.round(H*SC*DPR);cv.style.width=W*SC+'px';cv.style.height=H*SC+'px';cv.style.left=(vw-W*SC)/2+'px';cv.style.top=(vh-H*SC)/2+'px';layoutControls();}
window.addEventListener('resize',resize);window.addEventListener('orientationchange',()=>setTimeout(resize,200));
resize();requestAnimationFrame(frame);

/* ---------- plug-in world loader ---------- */
MBR.loadWorlds=function(files){let i=0;const next=()=>{if(i>=files.length){checkStickers();return;}const s=document.createElement('script');s.src=files[i++];s.onload=next;s.onerror=()=>{console.error('Could not load world',s.src);next();};document.body.appendChild(s);};next();};
window.__game={get mode(){return mode},set mode(v){mode=v},get P(){return P},get L(){return L},get S(){return S},get B(){return B},get scene(){return scene},get cam(){return cam},get shots(){return shots},get balls(){return balls},get WORLDS(){return WORLDS},get STORY(){return STORY},
  startLevel,skipScene,storySkip,storyNext,save,hitBoss,enterWorld,generateLevel,validate,press,keys,tile,playStory,levelClear,finalWin};
