/* =========================================================
   MASON'S BIG RESCUE - worlds/common.js
   Shared painting kit for world plug-ins (backgrounds, props).
   A new world can use any of this, or draw everything itself.
   ========================================================= */
'use strict';
(function(){
const K={};
/* layered parallax background from a small config */
K.bg=function(c){return function(cx,cy,t){
  sky(c.sky[0],c.sky[1],c.sky[2]);
  if(c.stars)stars(t,c.stars);
  if(c.moon){circ(W*c.moon[0]-cx*0.01,H*c.moon[1],30,'#fffbe0');circ(W*c.moon[0]-cx*0.01+10,H*c.moon[1]-6,26,c.sky[0]);}
  if(c.sun)sunAt(W*c.sun[0]-cx*0.02,H*c.sun[1]-cy*0.05,c.sun[2]);
  if(c.rays){ctx.save();ctx.globalAlpha=0.12;for(let i=0;i<6;i++){const x=((i*230-cx*0.1)%(W+300)+W+300)%(W+300)-150;poly([[x,0],[x+60,0],[x+200,H],[x+80,H]],'#fff');}ctx.restore();}
  if(c.clouds!==false)clouds(cx,cy,t,c.cloudCol);
  for(const l of c.layers||[])(K.L[l[0]])(cx,cy,t,l[1]||{});
  if(c.rain)K.rain(t,c.rain);if(c.snow)K.snow(t,c.snow);if(c.bubbles)K.bubbles(t);
};};
K.L={
  hills(cx,cy,t,o){hills(cx,cy,o.f||0.2,o.base||380,o.amp||30,o.fr||0.005,o.col||'#8fcf6b');},
  mtn(cx,cy,t,o){const f=o.f||0.1,base=o.base||360,h=o.h||160;ctx.fillStyle=o.col||'#6c8aa6';ctx.beginPath();ctx.moveTo(0,H);
    for(let x=-40;x<=W+40;x+=40){const wx=x+cx*f,k=Math.floor(wx/260),fr=(wx/260)-k;const pk=0.5+((hsh(k,7)%100)/200);const y=base-cy*f*0.5-h*pk*(1-Math.abs(fr*2-1));ctx.lineTo(x-(wx%40),y);}
    ctx.lineTo(W,H);ctx.closePath();ctx.fill();
    if(o.snow){period(cx*f,260,(x,k)=>{const pk=0.5+((hsh(k,7)%100)/200),y=base-cy*f*0.5-h*pk;poly([[x+130,y],[x+130-38*pk,y+30*pk],[x+130+38*pk,y+30*pk]],o.snow);});}},
  sea(cx,cy,t,o){seaBand((o.y||360)-cy*0.12,o.c1||'#3fa7d6',o.c2||'#1d6fa3',cx,t);},
  city(cx,cy,t,o){const f=o.f||0.25;period(cx*f,o.gap||70,(x,k)=>{const hh=(o.h||120)*(0.5+(hsh(k,3)%100)/100),w=(o.w||56)*(0.7+(hsh(k,5)%40)/100),y=(o.base||420)-cy*f*0.6-hh;
    ctx.fillStyle=o.col||'#5d6d8a';ctx.fillRect(x,y,w,hh+300);if(o.win){ctx.fillStyle=o.win;for(let r=0;r<hh/18-1;r++)for(let q=0;q<w/14-1;q++)if(hsh(k*31+r,q)%3)ctx.fillRect(x+6+q*14,y+8+r*18,6,9);}});},
  trees(cx,cy,t,o){const f=o.f||0.4;period(cx*f,o.gap||90,(x,k)=>{if(hsh(k,9)%3===0)return;const y=(o.base||430)-cy*f*0.6,s=0.8+(hsh(k,4)%40)/100;
    if(o.pine){poly([[x,y-90*s],[x-28*s,y],[x+28*s,y]],o.col||'#2f6b3a');poly([[x,y-120*s],[x-20*s,y-50*s],[x+20*s,y-50*s]],o.col||'#2f6b3a');}
    else{line(x,y,x,y-40*s,8,'#6b4a2a');circ(x,y-60*s,30*s,o.col||'#3d8b40');circ(x-16*s,y-46*s,20*s,o.col||'#3d8b40');circ(x+16*s,y-48*s,22*s,o.col||'#3d8b40');}});},
  prop(cx,cy,t,o){const f=o.f||0.3;period(cx*f,o.gap||600,(x,k)=>{if(o.skip&&hsh(k,11)%o.skip)return;o.draw(x,(o.base||430)-cy*f*0.6,k,t);});},
  fence(cx,cy,t,o){const f=o.f||0.6,y=(o.base||470)-cy*f*0.6;ctx.fillStyle=o.col||'#fff';const off=(cx*f)%30;for(let x=-off;x<W;x+=30)ctx.fillRect(x,y-30,5,30);ctx.fillRect(0,y-24,W,4);ctx.fillRect(0,y-12,W,4);},
  band(cx,cy,t,o){ctx.fillStyle=o.col;ctx.fillRect(0,(o.y||460)-cy*(o.f||0.4)*0.6,W,H);}
};
K.rain=function(t,col){ctx.strokeStyle=col||'rgba(200,220,255,.45)';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<70;i++){const x=((i*137+t*120)%(W+60))-30,y=((i*91+t*900)%(H+40))-20;ctx.moveTo(x,y);ctx.lineTo(x-8,y+22);}ctx.stroke();};
K.snow=function(t,col){for(let i=0;i<60;i++){const x=((i*137+Math.sin(t+i)*30+t*20)%(W+20)),y=((i*71+t*60)%(H+20));circ(x,y,1.5+(i%3),col||'rgba(255,255,255,.8)');}};
K.bubbles=function(t){for(let i=0;i<24;i++){const x=(hsh(i,4)%1000)/1000*W+Math.sin(t*2+i)*10,y=H-((t*40+i*53)%(H+40));ctx.beginPath();ctx.arc(x,y,2+(i%4),0,TAU);stroke(1.5,'rgba(255,255,255,.5)');}};

/* ---------- reusable props ---------- */
K.ferris=(x,y,s,t)=>{const r=110*s,cy=y-r-30;ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x-50*s,y);ctx.lineTo(x,cy);ctx.lineTo(x+50*s,y);ctx.stroke();
  ctx.beginPath();ctx.arc(x,cy,r,0,TAU);ctx.stroke();for(let i=0;i<10;i++){const a=i*TAU/10+t*0.25;line(x,cy,x+Math.cos(a)*r,cy+Math.sin(a)*r,2,'rgba(255,255,255,.6)');rr(x+Math.cos(a)*r-9,cy+Math.sin(a)*r,18,14,4);ctx.fillStyle=['#e63946','#ffd23f','#3a86ff','#06d6a0'][i%4];ctx.fill();}};
K.castle=(x,y,s,col)=>{col=col||'#9aa0a6';ctx.fillStyle=col;ctx.fillRect(x,y-90*s,200*s,90*s+200);for(let i=0;i<9;i++)if(i%2===0)ctx.fillRect(x+i*22*s,y-104*s,22*s,14*s);
  ctx.fillRect(x+70*s,y-150*s,60*s,60*s);for(let i=0;i<3;i++)ctx.fillRect(x+70*s+i*24*s,y-162*s,14*s,12*s);ctx.fillStyle='rgba(0,0,0,.35)';rr(x+86*s,y-50*s,28*s,50*s,14*s);ctx.fill();
  line(x+100*s,y-162*s,x+100*s,y-200*s,3,'#555');ctx.fillStyle='#c8102e';ctx.fillRect(x+100*s,y-200*s,30*s,18*s);};
K.ship=(x,y,s,t,o)=>{o=o||{};const b=Math.sin(t*1.5+x*0.01)*4;ctx.save();ctx.translate(x,y+b);ctx.scale(s,s);
  poly([[-90,0],[90,0],[70,40],[-70,40]],o.hull||'#5d3a1a',2);ctx.fillStyle=o.stripe||'#ffd23f';ctx.fillRect(-80,10,160,6);line(-20,0,-20,-130,5,'#3b2412');line(40,0,40,-100,5,'#3b2412');
  for(const[mx,h]of[[-20,120],[40,90]]){poly([[mx-40,-h+10],[mx+40,-h+10],[mx+36,-h+60],[mx-36,-h+60]],o.sail||'#f4efe2',1.5);}
  if(o.flag)o.flag(-20,-130);ctx.restore();};
K.warship=(x,y,s,t)=>{ctx.save();ctx.translate(x,y+Math.sin(t+x)*2);ctx.scale(s,s);poly([[-150,0],[160,0],[140,34],[-130,34]],'#7b8794',2);ctx.fillStyle='#5b6570';ctx.fillRect(-60,-40,90,40);ctx.fillRect(-30,-70,40,30);line(-10,-70,-10,-110,4,'#444');
  ctx.fillStyle='#c8102e';ctx.fillRect(-10,-110,22,12);ctx.fillStyle='#fff';ctx.fillRect(-10,-106,22,4);ctx.fillRect(-1,-110,4,12);text('F35',110,14,14,'#fff','center',null);ctx.restore();};
K.lighthouse=(x,y,s,t)=>{if(typeof drawLighthouse==='function')drawLighthouse(x,y,s,t);};
K.tractorSil=(x,y,s,col)=>{ctx.fillStyle=col;rr(x,y-50*s,80*s,34*s,6);ctx.fill();ctx.fillRect(x+40*s,y-84*s,36*s,36*s);circ(x+64*s,y-14*s,26*s,col);circ(x+12*s,y-10*s,14*s,col);};
K.balloon=(x,y,col,r)=>{r=r||14;line(x,y+r,x+Math.sin(animT*2+x)*4,y+r+30,1.5,'#555');ctx.beginPath();ctx.ellipse(x,y,r*0.85,r,0,0,TAU);ctx.fillStyle=col;ctx.fill();stroke(2);ell(x-r*0.3,y-r*0.35,r*0.2,r*0.3,'rgba(255,255,255,.55)');poly([[x-3,y+r+3],[x+3,y+r+3],[x,y+r-1]],col);};

/* simple animal body used by several worlds */
K.quad=(o)=>{const{col,belly,leg,s=1,f=1,t=0,run=0,neck=0,headR=12,ears,horn,tail,mane,spots,stripes,eyeCol}=o;
  ctx.save();ctx.scale(f*s,s);const sw=run?Math.sin(t*14)*8:0;
  for(const[lx,ph]of[[-18,1],[-10,-1],[12,1],[20,-1]]){line(lx,-14,lx+sw*ph*0.6,0,7,O);line(lx,-14,lx+sw*ph*0.6,0,5,leg||col);}
  if(tail)line(-28,-26,-40,-20+Math.sin(t*6)*4,4,col);
  ctx.beginPath();ctx.ellipse(0,-26,30,16,0,0,TAU);ctx.fillStyle=col;ctx.fill();stroke(2);
  if(belly)ell(2,-20,20,7,belly);
  if(spots){ctx.fillStyle=spots;for(let i=0;i<6;i++)ell(-18+i*7,-30+(i%2)*6,4,3,spots);}
  if(stripes){for(let i=0;i<5;i++)line(-20+i*9,-40,-16+i*9,-14,3,stripes);}
  const hx=28,hy=-34-neck;if(neck){line(18,-30,hx-2,hy+6,14,O);line(18,-30,hx-2,hy+6,11,col);}
  if(mane){for(let i=0;i<9;i++){const a=i*TAU/9;circ(hx+Math.cos(a)*headR*0.9,hy+Math.sin(a)*headR*0.9,headR*0.5,mane);}}
  ctx.beginPath();ctx.arc(hx,hy,headR,0,TAU);ctx.fillStyle=col;ctx.fill();stroke(2);
  if(ears)for(const ex of[-6,4]){ell(hx+ex,hy-headR+1,4,6,col);}
  if(horn)poly([[hx+headR-2,hy-4],[hx+headR+12,hy-16],[hx+headR+2,hy+2]],horn,1.5);
  circ(hx+4,hy-3,2.6,'#fff');circ(hx+5,hy-3,1.4,eyeCol||O);ell(hx+headR-3,hy+4,4,3,'rgba(0,0,0,.25)');
  ctx.restore();};
window.MBRKIT=K;
})();
