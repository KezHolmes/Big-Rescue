/* =========================================================
   MASON'S BIG RESCUE  -  engine.js
   Worlds, level generator, physics, enemies, bosses, goals.
   ========================================================= */
'use strict';
const WORLDS=[],THEMES={},ENEMY={},RIDES={},SHOT={},CARRY={};
function registerWorld(w){
  WORLDS.push(w);WORLDS.sort((a,b)=>a.order-b.order);
  if(w.themes)Object.assign(THEMES,w.themes);if(w.enemies)Object.assign(ENEMY,w.enemies);if(w.rides)Object.assign(RIDES,w.rides);
  if(w.shots)Object.assign(SHOT,w.shots);if(w.chars)Object.assign(CHAR,w.chars);if(w.names)Object.assign(NAMES,w.names);
  if(w.cols)Object.assign(COLS,w.cols);if(w.carry)Object.assign(CARRY,w.carry);if(w.songs)Object.assign(SONGS,w.songs);
}
window.MBR={registerWorld};

/* ---------- shared state ---------- */
let mode='boot',modeT=0,acc=0;
let L=null,P=null,B=null,K={vis:false},R={vis:false},cam={x:0,y:132};
let balls=[],shots=[],parts=[],pops=[],talk=[],banner=null,toastMsg='',toastT=0;
let scene=null,hitstop=0,shk={t:0,m:0},flash=0,wipe=null,hudBump=0,padHintT=0;
let CUR=null,RUN=null,cardDur=2.2,cardFromCp=false;
const press={j:false,k:false},keys={};

/* =========================================================
   TILES
   ========================================================= */
const SOLID=new Set(['#','p','g','B','P','L','S','R','?','u','W','T','C','X','>','<','K','!','I']);
const isBox=c=>c==='?'||c==='P'||c==='L'||c==='S'||c==='R';
function tile(tx,ty){if(tx<0||tx>=L.w)return 'W';if(ty<0||ty>=ROWS)return ' ';return L.map[ty][tx];}
const solid=(tx,ty)=>SOLID.has(tile(tx,ty));
function groundAt(x){const tx=Math.floor(x/T);for(let y=0;y<ROWS;y++)if(solid(tx,y))return y*T;return ROWS*T;}
const TH=()=>THEMES[L.th]||{};

/* =========================================================
   LEVEL BUILDING
   ========================================================= */
function mkLevel(th,w){
  const m=[];for(let y=0;y<ROWS;y++)m.push(new Array(w).fill(' '));
  const Lv={th,w,map:m,gtop:[],en:[],it:[],pl:[],cp:[],deco:[],zones:[],vents:[],cannons:[],bump:{},tr:{},crum:{},regen:[],arch:[],goal:null,arena:null,start:2*T,links:[],spots:[],rests:[]};
  const h={
    G(a,b,top,c){top=top==null?12:top;for(let x=a;x<=b;x++){if(x<0||x>=w)continue;for(let y=Math.max(0,top);y<ROWS;y++)m[y][x]=c||'#';Lv.gtop[x]=Lv.gtop[x]==null?top:Math.min(Lv.gtop[x],top);}},
    set(x,y,c){if(x>=0&&x<w&&y>=0&&y<ROWS)m[y][x]=c;},
    plat(a,b,y){for(let x=a;x<=b;x++)h.set(x,y,'=');},
    crum(a,b,y){for(let x=a;x<=b;x++){h.set(x,y,'C');if(Lv.gtop[x]==null)Lv.gtop[x]=y;}},
    it(k,x,y,o){Lv.it.push(Object.assign({k,x:x*T+T/2,y:y*T+T/2,b:Math.random()*6},o||{}));},
    sh(a,b,y){for(let x=a;x<=b;x++)h.it('shell',x,y);},
    arc(x,y,n,dx){for(let i=0;i<n;i++)h.it('shell',x+i*dx,y-Math.sin(i/Math.max(1,n-1)*PI)*1.6);},
    boxes(x,y,s){for(let i=0;i<s.length;i++)h.set(x+i,y,s[i]);},
    stairs(x,top,hs,c){hs.forEach((hh,i)=>{for(let y=top-hh;y<top;y++)h.set(x+i,y,c||'B');});},
    en(k,x,o){const d=ENEMY[k]||ENEMY.crab;Lv.en.push(Object.assign({k,x:x*T+6,y:0,w:d.w||36,h:d.h||26,vx:0,vy:0,dir:-1,t:Math.random()*5,hp:d.hp||1},o||{}));},
    fly(k,x,row,a,b){const d=ENEMY[k]||ENEMY.gull;Lv.en.push({k,x:x*T,y0:row*T,y:row*T,a:a*T,b:b*T,w:d.w||40,h:d.h||26,dir:-1,t:Math.random()*5,air:1});},
    mp(x0,y0,x1,y1,wd,sp){Lv.pl.push({x0:x0*T,y0:y0*T,x1:x1*T,y1:y1*T,x:x0*T,y:y0*T,w:wd*T,h:18,t:0,sp,dx:0,dy:0});},
    cp(x,top){Lv.cp.push({x:x*T+T/2,y:(top==null?12:top)*T,i:Lv.cp.length,on:false});},
    deco(k,x,o){Lv.deco.push(Object.assign({k,x:x*T},o||{}));},
    zone(k,x0,y0,x1,y1,o){Lv.zones.push(Object.assign({k,x0:x0*T,y0:y0*T,x1:x1*T,y1:y1*T},o||{}));},
    link(ax,ay,bx,by){Lv.links.push([ax,ay,bx,by]);},
    spot(x,y){Lv.spots.push({x,y});},
    wall(x){for(let y=0;y<12;y++)h.set(x,y,'W');},
    goal(x){Lv.goal={x:x*T,y:12*T,w:2*T,h:2.3*T};}
  };
  return[Lv,h];
}

/* ---------- chunk library ---------- */
const CH={};
const BASEMIX={run:3,gap:3,islands:2,mover:2,stairs:2,climb:1.2,drop:1.5,highroad:2,tower:1.5,spring:1.5,gauntlet:1.5,boxes:1.5};
function foeRole(c,role){const r=c.roles[role];if(r&&r.length)return c.pick(r);const w=c.roles.walker;return w&&w.length?c.pick(w):'crab';}
function foe(c,role,x){
  const k=foeRole(c,role),d=ENEMY[k]||{};
  if(d.beh==='flyer'||d.beh==='jelly'){const row=d.beh==='jelly'?c.top-2.6:c.top-3.4;if(d.beh==='jelly')c.h.en(k,x,{y0:row*T,y:row*T});else c.h.fly(k,x,row,x-5,x+5);}
  else c.h.en(k,x);
}
function flyer(c,x,row,a,b){const k=foeRole(c,'flyer');const d=ENEMY[k]||{};if(d.beh!=='flyer'){foe(c,'walker',x);return;}c.h.fly(k,x,row,a,b);}
function boxStr(c,n){let s='';for(let i=0;i<n;i++){const r=c.rng();s+=r<0.07?'P':r<0.12?'L':r<0.15?'S':'?';}return s;}
CH.run=(c,x)=>{const n=c.R(9,13),t=c.top;c.h.G(x,x+n-1,t);c.h.sh(x+2,x+Math.min(n-3,6),t-1);
  const k=1+(c.D>0.5?1:0)+(c.rng()<0.3?1:0);for(let i=0;i<k;i++)foe(c,c.pick(['walker','walker','hopper','roller','bouncer','charger','thrower']),x+3+Math.floor((n-5)*(i+0.5)/k));
  if(c.rng()<0.5){const bx=x+c.R(2,n-6);c.h.boxes(bx,t-3,boxStr(c,c.R(2,4)));}
  if(c.rng()<0.3+c.D*0.2)flyer(c,x+(n>>1),t-3.3,x,x+n);return x+n;};
CH.gap=(c,x)=>{const t=c.top,pre=c.R(2,4),w=c.R(2,Math.min(7,3+Math.round(c.D*2.2))),post=c.R(3,5);
  c.h.G(x,x+pre-1,t);c.h.arc(x+pre-0.5,t-2,Math.max(3,w+1),1);c.h.G(x+pre+w,x+pre+w+post-1,t);
  if(w>=4&&c.rng()<0.3+c.D*0.3)flyer(c,x+pre+(w>>1),t-3.6,x+pre-1,x+pre+w+1);return x+pre+w+post;};
CH.islands=(c,x)=>{const t=c.top,Ln=c.R(8,12);c.h.G(x,x+1,t);const k=Ln>=11?2:c.R(1,2);
  for(let i=1;i<=k;i++){const xi=x+2+Math.round(Ln*i/(k+1))-1,ty=c.pick(c.feats.has('crumble')?['plat','pillar','crum']:['plat','pillar']);const dy=c.R(0,2);
    if(ty==='plat')c.h.plat(xi,xi+1,t-1-dy);else if(ty==='pillar')c.h.G(xi,xi+1,t-dy);else c.h.crum(xi,xi+1,t-dy);c.h.sh(xi,xi+1,t-2-dy);}
  if(c.rng()<0.4+c.D*0.3)flyer(c,x+(Ln>>1),t-4,x,x+Ln);
  c.h.G(x+2+Ln,x+4+Ln,t);return x+5+Ln;};
CH.mover=(c,x)=>{const t=c.top,Ln=c.R(7,11);c.h.G(x,x+1,t);const sp=0.85+c.D*0.35;
  if(Ln>=10&&c.rng()<0.5){c.h.mp(x+2,t,x+4,t,3,sp);c.h.mp(x+Ln-1,Math.max(3,t-4),x+Ln-1,t,2,sp*0.9);c.h.G(x+2+Ln,x+4+Ln,t);c.h.spot(x+Ln,Math.max(2,t-6));}
  else{c.h.mp(x+2,t,x+Ln-1,t,3,sp);c.h.G(x+2+Ln,x+4+Ln,t);}
  c.h.arc(x+2,t-2,Math.min(8,Ln),1);if(c.rng()<0.35+c.D*0.2)flyer(c,x+(Ln>>1),t-4,x,x+Ln);return x+5+Ln;};
CH.stairs=(c,x)=>{const t=c.top,n=c.R(10,13),up=c.R(2,Math.min(4,t-5));c.h.G(x,x+n-1,t);const hs=[];for(let i=1;i<=up;i++)hs.push(i);hs.push(up);for(let i=up-1;i>=1;i--)hs.push(i);
  c.h.stairs(x+2,t,hs);c.h.sh(x+2+up-1,x+2+up,t-up-1);if(c.rng()<0.4)c.h.spot(x+2+up,t-up-4);foe(c,'walker',x+n-2);return x+n;};
CH.climb=(c,x)=>{const t=c.top;const d=Math.min(c.R(1,2),t-7);if(d<=0)return CH.run(c,x);const n=c.R(7,10);c.h.G(x,x+1,t);c.h.G(x+2,x+n,t-d);c.top=t-d;c.h.sh(x+3,x+5,t-d-1);foe(c,'walker',x+n-2);return x+n+1;};
CH.drop=(c,x)=>{const t=c.top;if(t>=12)return CH.run(c,x);const d=c.R(1,12-t),n=c.R(6,9);c.h.G(x,x+2,t);c.h.G(x+3,x+n,t+d);c.top=t+d;c.h.arc(x+2,t-1,4,0.8);foe(c,c.pick(['walker','hopper']),x+n-1);return x+n+1;};
CH.highroad=(c,x)=>{const t=c.top,n=c.R(12,15),rt=t-4;c.h.G(x,x+n-1,t);c.h.plat(x+3,x+n-3,rt);c.h.sh(x+4,x+n-4,rt-1);c.h.spot(x+n-3,rt-2);
  foe(c,'walker',x+4);foe(c,c.pick(['walker','roller','hopper']),x+n-3);if(c.D>0.6)flyer(c,x+(n>>1),rt-2.5,x+2,x+n-2);return x+n;};
CH.tower=(c,x)=>{const t=c.top,n=c.R(10,12);c.h.G(x,x+n-1,t);let r=t-3;const xs=[x+1,x+5,x+2];let top=r;
  for(let i=0;i<3&&r>=2;i++){c.h.plat(xs[i],xs[i]+2,r);c.h.sh(xs[i],xs[i]+2,r-1);top=r;r-=3;}c.h.spot(xs[Math.min(2,Math.floor((t-3-top)/3))]+1,top-2);
  foe(c,'walker',x+n-2);return x+n;};
CH.spring=(c,x)=>{const t=c.top,w=c.R(6,9);c.h.G(x,x+3,t);c.h.set(x+2,t-1,'T');const rt=Math.max(2,t-6);c.h.plat(x+4,x+4+w,rt);c.h.sh(x+5,x+3+w,rt-1);c.h.spot(x+4+(w>>1),rt-2);
  c.h.G(x+4+w,x+7+w,t);return x+8+w;};
CH.gauntlet=(c,x)=>{const t=c.top,n=c.R(13,16);c.h.G(x,x+n-1,t);const k=3+(c.D>0.7?1:0)+(c.D>1.2?1:0);
  for(let i=0;i<k;i++)foe(c,c.pick(['walker','hopper','roller','bouncer','charger','thrower','popper','jelly']),x+2+Math.floor((n-3)*(i+0.5)/k));
  flyer(c,x+(n>>1),t-3.5,x,x+n);if(c.rng()<0.5)c.h.boxes(x+c.R(3,n-6),t-3,boxStr(c,c.R(2,3)));return x+n;};
CH.boxes=(c,x)=>{const t=c.top,n=c.R(10,12);c.h.G(x,x+n-1,t);c.h.boxes(x+2,t-3,boxStr(c,c.R(3,5)));const pr=t-6;c.h.plat(x+5,x+8,pr);c.h.sh(x+5,x+8,pr-1);c.h.spot(x+7,pr-2);foe(c,'walker',x+n-2);return x+n;};
CH.crumble=(c,x)=>{const t=c.top,w=c.R(6,10);c.h.G(x,x+1,t);c.h.crum(x+2,x+1+w,t);c.h.arc(x+2,t-2,Math.min(w,8),1);c.h.G(x+2+w,x+4+w,t);if(c.D>0.6)flyer(c,x+2+(w>>1),t-3.5,x,x+w+3);return x+5+w;};
CH.urchins=(c,x)=>{const t=c.top,n=c.R(11,14);c.h.G(x,x+n-1,t);const k=c.R(2,Math.min(4,2+Math.round(c.D)));for(let i=0;i<k;i++)c.h.set(x+2+i*3,t-1,'^');
  if(c.rng()<0.5){c.h.plat(x+2,x+2+k*3-2,t-4);c.h.sh(x+2,x+2+k*3-2,t-5);}return x+n;};
CH.wall=(c,x)=>{const t=c.top,Hh=Math.min(c.R(4,6),t-4);if(Hh<3)return CH.run(c,x);const n=c.R(6,9);c.h.G(x,x+3,t);c.h.G(x+4,x+4+n,t-Hh);
  if(c.D<0.45)c.h.plat(x+2,x+3,t-3);c.h.link(x+3,t,x+4,t-Hh);c.h.sh(x+3,x+3,t-2);c.h.sh(x+3,x+3,t-4);c.top=t-Hh;foe(c,'walker',x+4+n-1);c.h.spot(x+4+(n>>1),t-Hh-3);return x+5+n;};
CH.fire=(c,x)=>{const t=c.top,n=c.R(12,15);c.h.G(x,x+n-1,t);let i=0;for(let vx=x+3;vx<x+n-2;vx+=c.R(3,4)){c.h.set(vx,t,'!');L0(c).vents.push({x:vx,y:t,ph:(i++)*0.9+c.rng()});}
  c.h.plat(x+4,x+7,t-5);c.h.sh(x+4,x+7,t-6);return x+n;};
CH.wind=(c,x)=>{const t=c.top;c.h.G(x,x+4,t);let p=x+5;const end=x+c.R(15,19);while(p<end-4){const g=c.R(2,3);p+=g;const s=c.R(3,5);c.h.G(p,p+s-1,t);c.h.sh(p,p+1,t-1);p+=s;}c.h.G(p,p+3,t);
  c.h.zone('wind',x,0,p+3,t,{dir:c.rng()<0.5?-1:1,f:330+c.D*140,ph:c.rng()*3});return p+4;};
CH.water=(c,x)=>{let t=c.top;if(t>10){c.h.G(x,x+1,t);c.h.G(x+2,x+5,10);x+=6;t=10;c.top=10;}const Ln=c.R(10,15);c.h.G(x,x+2,t);c.h.G(x+3,x+2+Ln,13);c.h.G(x+3+Ln,x+5+Ln,t);
  c.h.zone('water',x+3,t+0.3,x+3+Ln,14);for(let i=0;i<2+(c.D>0.8?1:0);i++){const k=foeRole(c,'fish');if(ENEMY[k]&&ENEMY[k].beh==='fish')L0(c).en.push({k,x:(x+4+i*4)*T,y0:(12.2-i*0.8)*T,y:(12.2-i*0.8)*T,a:(x+3)*T,b:(x+3+Ln)*T,w:44,h:26,dir:1,t:c.rng()*5});}
  c.h.sh(x+5,x+Ln,12);c.h.spot(x+3+(Ln>>1),12);c.h.link(x+2,t,x+3+Ln,t);return x+6+Ln;};
CH.cannon=(c,x)=>{const t=c.top,n=c.R(12,15);c.h.G(x,x+n-1,t);c.h.set(x+n-3,t-1,'K');L0(c).cannons.push({x:x+n-3,y:t-1,cd:1+c.rng()*2});
  if(c.D>0.8){c.h.G(x+5,x+6,t-2);c.h.set(x+6,t-3,'K');L0(c).cannons.push({x:x+6,y:t-3,cd:2+c.rng()});}c.h.plat(x+2,x+4,t-4);c.h.sh(x+2,x+4,t-5);foe(c,'walker',x+n-6);return x+n;};
CH.ride=(c,x)=>{const t=c.top,n=16;c.h.G(x,x+n-1,t);c.h.set(x+2,t-3,'R');L0(c).rideKind=c.pick(c.rides);const h1=c.R(2,3),h2=c.R(2,3);
  for(let y=t-h1;y<t;y++)c.h.set(x+7,y,'X');for(let y=t-h2;y<t;y++)c.h.set(x+12,y,'X');foe(c,'walker',x+9);foe(c,c.pick(['walker','roller','charger']),x+14);c.h.sh(x+4,x+6,t-1);return x+n;};
CH.conveyor=(c,x)=>{const t=c.top;c.h.G(x,x+1,t);let p=x+2;const end=x+c.R(13,16);while(p<end){const s=c.R(3,4),d=c.rng()<0.5?'>':'<';for(let i=0;i<s;i++){c.h.set(p+i,t,d);L0(c).gtop[p+i]=t;}c.h.sh(p,p+s-1,t-1);p+=s+c.R(1,2);}
  c.h.G(p,p+2,t);if(c.D>0.5)flyer(c,(x+p)>>1,t-3.5,x,p);return p+3;};
CH.traffic=(c,x)=>{const t=c.top,n=c.R(14,17);c.h.G(x,x+n-1,t);c.h.plat(x+4,x+n-5,t-4);c.h.sh(x+4,x+n-5,t-5);const k=foeRole(c,'car');
  L0(c).en.push({k,x:(x+n-2)*T,y:0,w:70,h:34,vx:0,vy:0,dir:-1,t:0,a:x*T,b:(x+n)*T,cruise:1});if(c.D>0.8)L0(c).en.push({k,x:(x+2)*T,y:0,w:70,h:34,vx:0,vy:0,dir:1,t:0,a:x*T,b:(x+n)*T,cruise:1});return x+n;};
CH.sheep=(c,x)=>{const t=c.top,n=c.R(12,15);c.h.G(x,x+n-1,t);c.h.set(x+1,t-1,'T');foe(c,'sheep',x+4);foe(c,'sheep',x+9);const rt=Math.max(2,t-6);c.h.plat(x+3,x+n-3,rt);c.h.sh(x+4,x+n-4,rt-1);c.h.spot(x+n-4,rt-2);return x+n;};
CH.poppers=(c,x)=>{const t=c.top,n=c.R(11,14);c.h.G(x,x+n-1,t);for(let i=0;i<2+(c.D>0.7?1:0);i++)foe(c,'popper',x+3+i*4);return x+n;};
CH.ice=(c,x)=>{const t=c.top;c.h.G(x,x+1,t);let p=x+2;const end=x+c.R(13,16);while(p<end){const s=c.R(4,6);c.h.G(p,p+s-1,t);for(let i=0;i<s;i++)c.h.set(p+i,t,'I');p+=s+c.R(2,3);}
  c.h.G(p,p+2,t);foe(c,'roller',p-3);return p+3;};
function L0(c){return c.Lv;}
CH.rest=(c,x)=>{const t=c.top,n=8;c.h.G(x,x+n-1,t);c.h.cp(x+3,t);c.Lv.rests.push({x:x+6,t});if(c.rng()<0.35)c.h.boxes(x+4,t-3,c.rng()<0.5?'P':'L');return x+n;};
function toTop(c,x,target){while(c.top!==target){const t=c.top;if(t<target){const d=Math.min(2,target-t);c.h.G(x,x+2,t);c.h.G(x+3,x+5,t+d);c.top=t+d;x+=6;}else{const d=Math.min(2,t-target);c.h.G(x,x+2,t);c.h.G(x+3,x+5,t-d);c.top=t-d;x+=6;}}return x;}

/* ---------- difficulty ---------- */
function modeMul(k){const m=S.mode;return({easy:{hp:0.7,sp:0.85,hearts:3,d:-0.3},normal:{hp:1,sp:1,hearts:2,d:0},hard:{hp:1.35,sp:1.15,hearts:2,d:0.35}}[m]||{hp:1,sp:1,hearts:2,d:0})[k];}
function diffFor(w,li){return clamp((w.order-1)*0.22+li*0.06+S.rebirth*0.15+modeMul('d'),0,2);}
function levelSeed(w,li){return hashStr(w.id+':'+li+':'+(S.remix[w.id+':'+li]||0)+':'+S.rebirth);}

/* ---------- generator ---------- */
function generateLevel(w,li){
  const seed=levelSeed(w,li);let best=null;
  for(let a=0;a<14;a++){const Lv=buildLevel(w,li,seed+a*7919);if(validate(Lv)){Lv.attempt=a;return Lv;}best=Lv;}
  return best;
}
function buildLevel(w,li,seed){
  const def=w.levels[li],rng=mulberry(seed),D=diffFor(w,li);
  const[Lv,h]=mkLevel(def.theme,900);
  const c={rng,D,top:12,h,Lv,feats:new Set(def.feats||w.feats||[]),roles:Object.assign({},w.roles,def.roles||{}),rides:w.rideKinds||[],
    R:(a,b)=>a+Math.floor(rng()*(b-a+1)),pick:arr=>arr[Math.floor(rng()*arr.length)]};
  L=Lv;
  h.G(0,13,12);h.deco('arch',1.5,{t:def.name});Lv.start=3*T;
  let x=14;
  const n=Math.round(10+w.order*1.3+li*0.9+(S.mode==='hard'?2:S.mode==='easy'?-2:0)+S.rebirth);
  const mix=Object.assign({},BASEMIX,w.mix||{},def.mix||{});
  let since=0,prev='';
  for(let i=0;i<n;i++){
    if(since>=3+(c.D>1?1:0)){x=CH.rest(c,x);since=0;}
    if(c.top<9&&rng()<0.5){x=CH.drop(c,x);prev='drop';continue;}
    const names=Object.keys(mix).filter(k=>mix[k]>0&&k!==prev&&CH[k]&&!(k==='drop'&&c.top>=12));
    let tot=0;for(const k of names)tot+=mix[k];let r=rng()*tot,pickN=names[0];for(const k of names){r-=mix[k];if(r<=0){pickN=k;break;}}
    x=CH[pickN](c,x);prev=pickN;since++;
    if(x>760)break;
  }
  x=toTop(c,x,12);if(def.flood)h.zone('water',13,3.6,x,14,{flood:1});x=CH.rest(c,x);
  const a0=x;h.G(a0,a0+17,12);Lv.arena={x0:a0,x1:a0+17,type:null};
  const last=li===w.levels.length-1;const bk=last?w.final:def.boss;Lv.arena.boss=bk;Lv.arena.last=last;
  const bt=last?w.final.type:(w.bosses[def.boss]||{}).type;Lv.arena.type=bt;
  if(bt==='charger'||bt==='flyer'){h.plat(a0+3,a0+5,9);h.plat(a0+12,a0+14,9);}
  if(bt==='cannoneer'){h.G(a0+13,a0+16,9);h.plat(a0+4,a0+6,9);}
  if(last){h.G(a0+18,a0+24,12);h.wall(a0+24);Lv.w=a0+25;}
  else{h.G(a0+18,a0+32,12);h.goal(a0+26);h.wall(a0+32);Lv.w=a0+33;h.deco('flag',a0+22);}
  // toys
  const sp=Lv.spots.slice().sort((a,b)=>a.x-b.x);const picks=[];
  if(sp.length>=3)for(const f of[0.15,0.5,0.85]){let k=Math.min(sp.length-1,Math.floor(sp.length*f));while(picks.includes(k)&&k<sp.length-1)k++;picks.push(k);}
  const tl=w.toys||['dummy','teddy','rattle'];
  for(let i=0;i<3;i++){let s=picks[i]!=null?sp[picks[i]]:null;if(!s){const r=Lv.rests[i%Math.max(1,Lv.rests.length)]||{x:8+i*3,t:12};s={x:r.x,y:r.t-2};}
    Lv.it.push({k:'toy',toy:tl[(li*3+i)%tl.length],id:i,x:s.x*T+T/2,y:s.y*T+T/2,b:0});}
  // helper + mum
  const helper=(S.player==='archie'&&w.helper==='archie')?'mason':(w.helper||'archie');Lv.helper=helper;
  const hl=w.helperLines||["Go on, Mase!"];
  const rs=Lv.rests;if(rs.length)Lv.arch.push({x:rs[0].x,line:c.pick(hl),give:rng()<0.5?'boots':'cake'});
  if(rs.length>2)Lv.arch.push({x:rs[Math.floor(rs.length/2)].x,line:c.pick(hl),give:rng()<0.4?'cake':null});
  Lv.arch.push({x:a0-2,line:(w.preBoss&&c.pick(w.preBoss))||'Big boss ahead! I believe in you!'});
  if(!last)Lv.arch.push({x:a0+24,line:'You did it! Now score the winner!',cheer:1});
  Lv.arch.sort((a,b)=>a.x-b.x);
  for(const r of Lv.map)r.length=Lv.w;
  for(const e of Lv.en)if(!e.air&&!(ENEMY[e.k]&&ENEMY[e.k].beh==='jelly')&&!(ENEMY[e.k]&&ENEMY[e.k].beh==='fish')){const tx=Math.floor((e.x+e.w/2)/T);const gt=Lv.gtop[tx];e.y=(gt!=null?gt:12)*T-e.h;}
  Lv.D=D;Lv.wid=w.id;Lv.li=li;
  return Lv;
}
/* reachability check so random levels are always beatable */
function validate(Lv){
  const S2=new Set(['#','p','g','B','P','L','S','R','?','u','T','C','X','>','<','K','!','I']);
  const t=(x,y)=>(x<0||x>=Lv.w)?'W':(y<0||y>=ROWS)?' ':Lv.map[y][x];
  const buckets=[];const nodes=new Map();
  const add=(x,y,spring)=>{const k=x+','+y;if(nodes.has(k))return;const n={x,y,spring};nodes.set(k,n);(buckets[x]||(buckets[x]=[])).push(n);};
  for(let x=0;x<Lv.w;x++)for(let y=1;y<14;y++){const c=t(x,y);if(!(S2.has(c)||c==='='))continue;const a=t(x,y-1),b=t(x,y-2);if(S2.has(a)||a==='^'||a==='W'||a==='K')continue;if(S2.has(b)||b==='W')continue;add(x,y,c==='T');}
  for(const m of Lv.pl){const r0=Math.round(m.y0/T),r1=Math.round(m.y1/T),c0=Math.round(Math.min(m.x0,m.x1)/T),c1=Math.round(Math.max(m.x0,m.x1)/T)+Math.round(m.w/T)-1;for(let y=Math.min(r0,r1);y<=Math.max(r0,r1);y++)for(let x=c0;x<=c1;x++)add(x,y,false);}
  const can=(a,b)=>{const dx=Math.abs(a.x-b.x),dy=a.y-b.y;if(dy===0&&dx<=1)return true;if(a.spring)return dy<=11&&dx<=6;if(dy>7)return false;let mx=dy<=3?8:8-(dy-3);if(dy<0)mx=8+Math.min(4,-dy*0.5);return dx<=mx;};
  const linkMap={};for(const[ax,ay,bx,by]of Lv.links)(linkMap[ax+','+ay]||(linkMap[ax+','+ay]=[])).push(bx+','+by);
  const sx=Math.floor(Lv.start/T);const start=nodes.get(sx+',12');if(!start)return false;
  const seen=new Set([start]);const q=[start];
  while(q.length){const a=q.shift();
    const lk=linkMap[a.x+','+a.y];if(lk)for(const k of lk){const b=nodes.get(k);if(b&&!seen.has(b)){seen.add(b);q.push(b);}}
    for(let x=a.x-12;x<=a.x+12;x++){const bk=buckets[x];if(!bk)continue;for(const b of bk){if(seen.has(b))continue;if(can(a,b)){seen.add(b);q.push(b);}}}}
  const ok=[...seen].some(n=>n.x===Lv.arena.x0+3&&n.y===12);
  if(ok){for(const it of Lv.it)if(it.k==='toy'){const tx=Math.floor(it.x/T),ty=Math.floor(it.y/T);if(![...seen].some(a=>Math.abs(a.x-tx)<=2&&a.y-ty<=7&&ty<a.y)){it.y=11*T+T/2;const r=Lv.rests[it.id%Math.max(1,Lv.rests.length)];if(r){it.x=r.x*T+T/2;it.y=(r.t-1)*T+T/2;}}}}
  return ok;
}

/* =========================================================
   PLAY: start / camera / scenes
   ========================================================= */
function newPlayer(){const hp=modeMul('hearts')+(S.up.heart||0);return{x:0,y:0,w:28,h:56,vx:0,vy:0,f:1,ground:false,coyote:0,jbuf:0,jumping:false,air:0,spin:0,sq:1,kickT:0,kickCd:0,kickHeld:0,boots:false,inv:0,star:0,anim:0,dead:false,plat:null,cheer:false,autoR:false,bro:false,hp,maxHp:hp,ride:null,wallT:0,wallDir:0,swimCd:0};}
function shake(t,m){shk.t=Math.max(shk.t,t);shk.m=Math.max(shk.m,m);}
function startLevel(wi,li,fromCp,quick){
  const w=WORLDS[wi];if(!w)return;
  CUR={wi,li,w,def:w.levels[li]};
  L=generateLevel(w,li);
  balls=[];shots=[];parts=[];pops=[];talk=[];banner=null;scene=null;tempo=1;B=null;hitstop=0;
  if(!fromCp||!RUN)RUN={shells:0,enemies:0,hits:0,toys:0,hitBeforeBoss:false,bossT:0,kicks:0};
  P=newPlayer();P.boots=!!S.boots||!!S.up.boots;
  let cpi=-1;if(fromCp&&S.cp&&S.cp.w===w.id&&S.cp.li===li&&L.cp[S.cp.i])cpi=S.cp.i;
  if(cpi>=0){for(const q of L.cp)if(q.i<=cpi)q.on=true;P.x=L.cp[cpi].x-P.w/2-30;}else P.x=L.start;
  P.y=groundAt(P.x+P.w/2)-P.h;
  const got=(S.toys[w.id]||{})[li]||[];L.it=L.it.filter(i=>!(i.k==='toy'&&got[i.id]));
  L.ai=0;while(L.ai<L.arch.length&&L.arch[L.ai].x*T<P.x+2*T)L.ai++;
  L.task=mumTaskFor(w,li);
  if(L.task&&cpi<0)L.mum={x:8*T,said:false};
  K={vis:false,x:-999,y:0,f:-1};R={vis:false,x:0,y:0,pose:'sit',carried:false,hop:0};
  snapCam();cardFromCp=cpi>=0;cardDur=quick?1.4:2.4;mode='card';modeT=0;stopMusic();
}
function mumTaskFor(w,li){if(li%3!==1||li===w.levels.length-1)return null;const pool=[
  {k:'shells',n:25+w.order*5,text:n=>`Collect ${n} shells`},{k:'enemies',n:8+w.order*2,text:n=>`Bop ${n} baddies`},{k:'toys',n:3,text:()=>`Find all 3 of Reggie's toys`},
  {k:'nohit',n:1,text:()=>`Reach the boss without getting hurt`},{k:'topbins',n:1,text:()=>`Score a TOP CORNER goal`},{k:'fastboss',n:45,text:n=>`Beat the boss in ${n} seconds`}];
  const r=mulberry(hashStr(w.id+li+'mum'))();const t=pool[Math.floor(r*pool.length)];return{k:t.k,n:t.n,text:t.text(t.n),done:false,stars:1+Math.floor(w.order/2)};}
function taskProgress(){const t=L.task;if(!t)return 0;switch(t.k){case 'shells':return RUN.shells;case 'enemies':return RUN.enemies;case 'toys':return((S.toys[CUR.w.id]||{})[CUR.li]||[]).filter(Boolean).length;case 'nohit':return RUN.hitBeforeBoss?0:(L.arenaOn||L.bossDone?1:0);case 'topbins':return RUN.topbins||0;case 'fastboss':return RUN.fastboss?1:0;}return 0;}
function taskDone(){const t=L.task;if(!t)return false;if(t.k==='fastboss')return!!RUN.fastboss;return taskProgress()>=(t.k==='nohit'||t.k==='topbins'?1:t.n);}
function endCard(){
  mode='play';modeT=0;
  if(cardFromCp){beginPlay();return;}
  playMusic('theme');
  levelIntro();
}
function lvlMusic(){const d=CUR.def;return d.music||(THEMES[L.th]&&THEMES[L.th].music)||'theme';}
function beginPlay(){mode='play';scene=null;P.autoR=false;P.cheer=false;banner=mkBanner('GO!','#3ccf6e',1);SFX.go();playMusic(lvlMusic());padHintT=8;}
function camRange(){let lo=0,hi=L.w*T-W;if(L.arenaOn){const a=L.arena;lo=a.x0*T;hi=(a.x1+1)*T-W;if(hi<lo)lo=hi=(lo+hi)/2;}return[lo,Math.max(lo,hi)];}
function snapCam(){const[lo,hi]=camRange();cam.x=clamp(P.x+P.w/2-W*0.42,lo,hi);cam.y=clamp(P.y+P.h/2-H*0.55,0,ROWS*T-H);}
function updCam(dt){
  if(P.dead)return;const[lo,hi]=camRange();
  const tx=clamp(P.x+P.w/2-W*0.42+P.f*50,lo,hi);cam.x+=(tx-cam.x)*Math.min(1,dt*(L.arenaOn?3:5));
  const ty=clamp(P.y+P.h/2-H*0.55,0,ROWS*T-H);cam.y+=(ty-cam.y)*Math.min(1,dt*4);
}
function startScene(beats,onEnd){scene={beats,i:-1,t:0,typed:0,blip:0,onEnd};nextBeat();}
const curBeat=()=>scene&&scene.beats[scene.i];
function nextBeat(){const b=curBeat();if(b&&b.end)b.end();scene.i++;scene.t=0;scene.typed=0;scene.blip=0;const n=curBeat();if(!n){const e=scene.onEnd;scene=null;if(e)e();return;}if(n.start)n.start();}
const beatDur=b=>b.d!=null?b.d:Math.max(2.4,b.say[1].length*0.065+1.6);
function updScene(dt){const b=curBeat();if(!b)return;scene.t+=dt;if(b.update)b.update(dt,scene.t);
  if(b.say){const n=b.say[1].length;if(scene.typed<n){scene.typed=Math.min(n,scene.typed+dt*40);scene.blip-=dt;if(scene.blip<=0){SFX.talk();scene.blip=0.07;}}}
  if(scene&&scene.t>=beatDur(b))nextBeat();}
function sceneTap(){const b=curBeat();if(!b)return;if(b.say&&scene.typed<b.say[1].length){scene.typed=b.say[1].length;return;}if(scene.t>0.25)nextBeat();}
function skipScene(){mute=true;let g=0;while(scene&&g++<60)nextBeat();mute=false;}
function carrierPos(){const c=CARRY[K.who]||{};return c;}
function levelIntro(){
  const w=CUR.w,li=CUR.li,ln=(w.levelLines&&w.levelLines[li])||['Mase! Over here!','Catch us if you can!'];
  K={vis:true,who:w.carrier||'gull',x:cam.x-90,y:cam.y+200,f:1};R={vis:true,carried:true,hop:0};
  const cm=CARRY[K.who]||{};if(cm.ground)K.y=12*T;
  let a={};
  startScene([
    {say:['reggie',ln[0]],start(){SFX.giggle();},update(dt,t){K.x=lerp(cam.x-90,cam.x+W*0.55,ease(t/2));if(!cm.ground)K.y=cam.y+200+Math.sin(t*3)*10;}},
    {say:[K.who,ln[1]],start(){if(cm.sfx&&SFX[cm.sfx])SFX[cm.sfx]();a={x:K.x,y:K.y};},update(dt,t){const k=clamp(t/2.4,0,1);K.x=a.x+k*k*(W*0.6+220);if(!cm.ground)K.y=a.y-k*170;}}
  ],()=>{K.vis=false;R.vis=false;
    if(L.task){say('mum',`Mason love! While you're here, can you ${L.task.text.toLowerCase()}? I'll give you ${L.task.stars} gold star${L.task.stars>1?'s':''}!`,5.5);}
    beginPlay();});
}
function goalScene(score,label){
  const w=CUR.w,li=CUR.li;
  startScene([
    {d:2.2,start(){banner=mkBanner(label||'GOAL!!!','#ffd23f',2.1,label&&label.length>9?70:96);SFX.goal();confetti();P.cheer=true;vib(120);pop(P.x+P.w/2,P.y-60,'+'+score,'#ffd23f');}},
    {say:['me',(w.nextLines&&w.nextLines[li])||"On to the next one! Hold on, Reggie!"]}
  ],()=>{P.cheer=false;levelClear(score);});
}

/* ---------- effects ---------- */
function mkBanner(text,col,dur,size){return{text,col,t:0,dur:dur||1.4,size:size||64};}
function pop(x,y,t,col){pops.push({x,y,t:t,col:col||'#fff',life:1});}
function toast(m){toastMsg=m;toastT=2.8;}
function addP(q){if(parts.length<500)parts.push(q);}
function dust(x,y,n){for(let i=0;i<n;i++)addP({x:x+rnd(-8,8),y:y-2,vx:rnd(-60,60),vy:rnd(-80,-20),drag:3,life:0.4,max:0.4,shape:'dot',size:rnd(2,4),col:'rgba(220,190,140,.9)'});}
function puff(x,y){for(let i=0;i<10;i++)addP({x,y,vx:rnd(-120,120),vy:rnd(-120,120),drag:4,life:0.5,max:0.5,shape:'dot',size:rnd(4,8),col:'rgba(255,255,255,.9)'});}
function spark(x,y,c){addP({x,y,vx:rnd(-40,40),vy:rnd(-60,0),life:0.5,max:0.5,shape:'star',size:rnd(4,8),col:c||'#fff36b'});}
function burst(x,y,c,n){n=n||8;for(let i=0;i<n;i++){const a=i*TAU/n;addP({x,y,vx:Math.cos(a)*240,vy:Math.sin(a)*240,drag:5,life:0.45,max:0.45,shape:'star',size:7,col:c||'#fff'});}}
function ring(x,y,c){for(let i=0;i<12;i++){const a=i*TAU/12;addP({x,y,vx:Math.cos(a)*170,vy:Math.sin(a)*90,drag:6,life:0.35,max:0.35,shape:'dot',size:3.5,col:c||'#bfe8ff'});}}
function feathers(x,y){for(let i=0;i<7;i++)addP({x,y,vx:rnd(-90,90),vy:rnd(-160,-40),g:120,drag:1.5,life:1.2,max:1.2,shape:'feather',rot:rnd(0,3),vr:rnd(-4,4)});}
function hearts(x,y,n){for(let i=0;i<(n||14);i++)addP({x:x+rnd(-20,20),y,vx:rnd(-160,160),vy:rnd(-320,-80),g:200,drag:1,life:1.4,max:1.4,shape:'heart',size:rnd(0.6,1.1)});}
function splash(x,y){y=y||12.55*T;SFX.splash();for(let i=0;i<18;i++)addP({x:x+rnd(-14,14),y,vx:rnd(-120,120),vy:rnd(-420,-160),g:1400,life:0.8,max:0.8,shape:'dot',size:rnd(3,6),col:'#bfe8ff'});}
function confetti(){const c=['#ffd23f','#e63946','#3a86ff','#06d6a0','#ff7aa2','#fff'];for(let i=0;i<140;i++)addP({x:cam.x+rnd(0,W),y:cam.y-rnd(0,120),vx:rnd(-60,60),vy:rnd(60,220),g:40,life:3,max:3,shape:'conf',rot:rnd(0,6),vr:rnd(-8,8),col:c[i%c.length]});}
function say(who,t,d){talk=talk.filter(k=>k.who!==who);talk.push({who,text:t,t:d||4,typed:0,blip:0});}

/* =========================================================
   PHYSICS + GAMEPLAY
   ========================================================= */
function moveEnt(e,dt,isP){
  const r={head:null,wall:0,tramp:null,wallTile:null};
  e.x+=e.vx*dt;
  const t0=Math.floor(e.y/T),t1=Math.floor((e.y+e.h-1)/T);
  if(e.vx>0){const tx=Math.floor((e.x+e.w)/T);for(let ty=t0;ty<=t1;ty++)if(solid(tx,ty)){e.x=tx*T-e.w-0.01;e.vx=0;r.wall=1;r.wallTile=[tx,ty];break;}}
  else if(e.vx<0){const tx=Math.floor(e.x/T);for(let ty=t0;ty<=t1;ty++)if(solid(tx,ty)){e.x=(tx+1)*T+0.01;e.vx=0;r.wall=-1;r.wallTile=[tx,ty];break;}}
  const pb=e.y+e.h;e.y+=e.vy*dt;
  const l=Math.floor((e.x+1)/T),rt=Math.floor((e.x+e.w-1)/T);
  if(e.vy>0){const ty=Math.floor((e.y+e.h)/T);for(let tx=l;tx<=rt;tx++){const c=tile(tx,ty);if(SOLID.has(c)||(c==='='&&pb<=ty*T+1)){e.y=ty*T-e.h;e.vy=0;e.ground=true;e.gtile=c;if(c==='T')r.tramp=tx+','+ty;break;}}}
  else if(e.vy<0){const ty=Math.floor(e.y/T);let best=null,bd=1e9;for(let tx=l;tx<=rt;tx++)if(solid(tx,ty)){const d=Math.abs(tx*T+T/2-(e.x+e.w/2));if(d<bd){bd=d;best={tx,ty};}}if(best){e.y=(ty+1)*T;e.vy=0;r.head=best;}}
  return r;
}
function held(){
  let l=keys.ArrowLeft||keys.KeyA,r=keys.ArrowRight||keys.KeyD,j=keys.Space||keys.ArrowUp||keys.KeyW||keys.KeyZ,k=keys.KeyX||keys.KeyJ||keys.KeyK;
  for(const p of ptr.values()){if(p.role==='left')l=true;else if(p.role==='right')r=true;else if(p.role==='jump')j=true;else if(p.role==='kick')k=true;}
  return{l:!!l,r:!!r,j:!!j,k:!!k};
}
const ov=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
function zoneAt(k,x,y){for(const z of L.zones)if(z.k===k&&x>=z.x0&&x<=z.x1&&y>=z.y0&&y<=z.y1)return z;return null;}
function windOn(z){return((animT+z.ph)%3.6)<2.1;}
function ventOn(v){return((animT+v.ph)%2.8)<1.15;}
function step(dt){
  for(const m of L.pl){m.t+=dt;const s=(Math.sin(m.t*m.sp-PI/2)+1)/2;const nx=lerp(m.x0,m.x1,s),ny=lerp(m.y0,m.y1,s);m.dx=nx-m.x;m.dy=ny-m.y;m.x=nx;m.y=ny;}
  for(const k in L.bump){L.bump[k]-=dt;if(L.bump[k]<=0)delete L.bump[k];}
  for(const k in L.tr){L.tr[k]-=dt*4;if(L.tr[k]<=0)delete L.tr[k];}
  for(const k in L.crum){L.crum[k]-=dt;if(L.crum[k]<=0){delete L.crum[k];const[tx,ty]=k.split(',').map(Number);L.map[ty][tx]=' ';L.regen.push({tx,ty,t:4});
    for(let i=0;i<6;i++)addP({x:tx*T+rnd(4,44),y:ty*T+rnd(4,40),vx:rnd(-40,40),vy:rnd(-60,40),g:1400,life:0.8,max:0.8,shape:'rect',size:rnd(5,10),col:TH().cr||'#ccc'});}}
  for(let i=L.regen.length-1;i>=0;i--){const g=L.regen[i];g.t-=dt;if(g.t<=0){const r={x:g.tx*T,y:g.ty*T,w:T,h:T};if(!ov(P,r)){L.map[g.ty][g.tx]='C';L.regen.splice(i,1);}}}
  updItems(dt);
  if(mode==='dying'){updDying(dt);return;}
  const h=scene?{l:false,r:!!P.autoR,j:false,k:false}:held();
  if(scene){press.j=press.k=false;}
  updPlayer(dt,h);
  if(!scene){updEnemies(dt);if(B)updBoss(dt);updShots(dt);updCannons(dt);updKeeper(dt);if(L.arenaOn&&B&&!B.dead)RUN.bossT+=dt;}
  updBalls(dt);
  if(!scene&&!P.dead&&!L.goalHit){
    collideEnemies(dt,h);if(B&&!B.dead&&L.arenaOn)collideBoss(dt,h);hazards();collect();checkCPs();archieLogic();mumLogic();
    if(L.arena&&!L.arenaOn&&!L.bossDone&&P.x+P.w/2>(L.arena.x0+2)*T)startArena();
    if(L.goal&&L.bossDone&&P.x+P.w>L.goal.x+14&&P.y+P.h>L.goal.y-L.goal.h&&P.x<L.goal.x+L.goal.w)doGoal(100,'TAP-IN!');
  }
}
function updPlayer(dt,h){
  const p=P,rd=p.ride?RIDES[p.ride.k]||{}:null;
  if(p.plat){p.x+=p.plat.dx;p.y+=p.plat.dy;}
  const water=zoneAt('water',p.x+p.w/2,p.y+p.h*0.4);p.inWater=!!water;
  const ice=p.ground&&p.gtile==='I';
  const dir=(h.r?1:0)-(h.l?1:0);let acc=p.ground?(ice?1100:2800):2000,mx=(p.star>0?350:305)*(rd?rd.speed||1:1)*(water?0.62:1);
  if(dir&&!p.cheer){p.vx+=dir*acc*(Math.sign(p.vx)===-dir?2:1)*dt;p.f=dir;}
  else{const d=(p.ground?(ice?320:3000):1100)*dt;p.vx=Math.abs(p.vx)<=d?0:p.vx-Math.sign(p.vx)*d;}
  p.vx=clamp(p.vx,-mx,mx);
  const wz=zoneAt('wind',p.x+p.w/2,p.y+p.h/2);if(wz&&windOn(wz)){p.vx+=wz.dir*wz.f*dt;if(Math.random()<0.3)addP({x:cam.x+(wz.dir>0?0:W),y:p.y+rnd(-100,60),vx:wz.dir*600,vy:0,life:0.6,max:0.6,shape:'rect',size:3,col:'rgba(255,255,255,.6)'});}
  if(p.ground&&(p.gtile==='>'||p.gtile==='<')&&!p.plat)p.x+=(p.gtile==='>'?110:-110)*dt;
  if(press.j)p.jbuf=0.16;
  if(press.k){p.kickHeld=0.0001;if(p.kickCd<=0&&balls.length<(p.bro?3:2))kick();}
  if(p.kickHeld>0){if(h.k)p.kickHeld+=dt;else{if(p.kickHeld>0.7&&S.up.charge)superShot();p.kickHeld=0;}}
  press.j=press.k=false;
  p.jbuf-=dt;p.coyote=p.ground?0.12:p.coyote-dt;p.kickCd-=dt;p.kickT-=dt;if(p.spin>0)p.spin-=dt;p.swimCd-=dt;
  if(p.ground)p.air=0;
  const maxAir=1+(S.up.triple?1:0);
  if(water){
    if(p.jbuf>0&&p.swimCd<=0){p.jbuf=0;p.swimCd=0.18;const surf=p.y<water.y0+8;p.vy=surf?-800:-340;SFX.swim();for(let i=0;i<3;i++)addP({x:p.x+p.w/2,y:p.y+10,vx:rnd(-20,20),vy:rnd(-80,-40),life:0.8,max:0.8,shape:'ring',size:rnd(3,6),col:'rgba(255,255,255,.8)'});}
    p.vy+=520*dt;if(p.vy>170)p.vy=170;
  }else{
    if(p.jbuf>0){
      if(p.coyote>0){p.vy=-910*(rd?rd.jump||1:1);p.jbuf=0;p.coyote=0;p.ground=false;p.plat=null;p.jumping=true;p.air=0;p.sq=1.25;SFX.jump();dust(p.x+p.w/2,p.y+p.h,5);}
      else if(p.wallT>0&&WALLJUMP()){p.vy=-820;p.vx=-p.wallDir*300;p.f=-p.wallDir;p.jbuf=0;p.wallT=0;p.jumping=true;p.air=0;p.sq=1.2;SFX.wall();dust(p.x+(p.wallDir>0?p.w:0),p.y+p.h/2,5);}
      else if(p.air<maxAir){p.vy=-830;p.jbuf=0;p.air++;p.jumping=true;p.spin=0.36;p.sq=1.2;SFX.djump();ring(p.x+p.w/2,p.y+p.h,'#bfe8ff');}
    }
    if(p.jumping&&!h.j&&p.vy<-330){p.vy=-330;p.jumping=false;}
    if(p.vy>=0)p.jumping=false;
    p.vy+=2300*(p.vy<0&&h.j?0.82:1.12)*dt;if(p.vy>960)p.vy=960;
  }
  const pb=p.y+p.h,was=p.ground,fallV=p.vy;p.ground=false;p.plat=null;
  const r=moveEnt(p,dt,true);
  if(r.wall&&rd&&rd.smash&&r.wallTile){const[tx,ty]=r.wallTile;if(tile(tx,ty)==='X'){for(let y=0;y<ROWS;y++)if(L.map[y][tx]==='X'){L.map[y][tx]=' ';for(let i=0;i<5;i++)addP({x:tx*T+24,y:y*T+24,vx:rnd(-200,200),vy:rnd(-300,-50),g:1400,life:0.8,max:0.8,shape:'rect',size:rnd(6,12),col:'#9c6b3d'});}SFX.crash();shake(0.2,6);}}
  if(r.wall&&!p.ground&&WALLJUMP()&&dir===r.wall&&r.wallTile&&tile(r.wallTile[0],r.wallTile[1])!=='W'){p.wallT=0.12;p.wallDir=r.wall;if(p.vy>130)p.vy=130;}else if(p.wallT>0)p.wallT-=dt;
  if(p.vy>=0)for(const m of L.pl){if(p.x+p.w>m.x+3&&p.x<m.x+m.w-3&&pb<=m.y+8&&p.y+p.h>=m.y){p.y=m.y-p.h;p.vy=0;p.ground=true;p.plat=m;}}
  if(r.head)hitBox(r.head.tx,r.head.ty);
  if(r.tramp){p.vy=h.j?-1300:-1150;p.ground=false;p.jumping=false;p.air=0;p.sq=1.35;L.tr[r.tramp]=1;SFX.boing();dust(p.x+p.w/2,p.y+p.h,6);}
  if(p.ground&&!was){dust(p.x+p.w/2,p.y+p.h,3);if(fallV>380)p.sq=0.76;}
  if(p.ground&&!p.plat){const ty=Math.floor((p.y+p.h+2)/T);for(let tx=Math.floor((p.x+2)/T);tx<=Math.floor((p.x+p.w-2)/T);tx++)if(tile(tx,ty)==='C'){const k=tx+','+ty;if(L.crum[k]===undefined){L.crum[k]=Math.max(0.35,0.6-L.D*0.12);SFX.crack();}}}
  if(p.ground&&Math.abs(p.vx)>200){p.dt2=(p.dt2||0)-dt;if(p.dt2<=0){p.dt2=0.14;dust(p.x+p.w/2-p.f*10,p.y+p.h,1);}}
  p.sq+=(1-p.sq)*Math.min(1,dt*12);
  if(p.y>12.6*T&&!p.dead&&p.y-p.vy*dt<=12.6*T&&!water)splash(p.x+p.w/2);
  if(p.y>ROWS*T+30&&!p.dead)die();
  p.inv-=dt;
  if(p.star>0){p.star-=dt;if(Math.random()<0.4)spark(p.x+rnd(0,p.w),p.y+rnd(0,p.h),'#ffd23f');if(p.star<=0)tempo=1;}
  if(p.ride){p.ride.t-=dt;if(p.ride.t<=0){puff(p.x+p.w/2,p.y+p.h-10);p.ride=null;toast('Ride over!');}}
  if(S.up.magnet)for(const it of L.it)if(it.k==='shell'){const dx=p.x+p.w/2-it.x,dy=p.y+p.h/2-it.y,d=Math.hypot(dx,dy);if(d<150){it.x+=dx/d*400*dt;it.y+=dy/d*400*dt;}}
  p.anim+=dt;
}
function WALLJUMP(){return CUR&&(CUR.w.order>=2||S.wallJump);}
function kick(){
  const p=P;p.kickT=0.22;p.kickCd=0.28;const pw=p.boots||(S.up.kick||0)>=2;RUN.kicks++;
  if(p.bro){p.bro=false;balls.push({x:p.x+p.w/2+p.f*18,y:p.y+p.h-30,vx:p.f*500,vy:-300,r:16,life:2.6,bro:true,a:0,sx:p.x});SFX.heart();SFX.kick();return;}
  const kp=1+(S.up.kick||0)*0.12;
  balls.push({x:p.x+p.w/2+p.f*18,y:p.y+p.h-13,vx:(p.f*(pw?720:620)+p.vx*0.3)*kp,vy:p.ground?-430:-120,r:pw?12:10,life:(pw?1.7:1.35)*kp,pw,a:0,sx:p.x,air:!p.ground});
  SFX.kick();
}
function superShot(){const p=P;balls.push({x:p.x+p.w/2+p.f*18,y:p.y+p.h-20,vx:p.f*980,vy:-200,r:15,life:1.6,pw:true,sup:true,a:0,sx:p.x,air:!p.ground});SFX.boom();shake(0.2,5);ring(p.x+p.w/2+p.f*20,p.y+p.h-20,'#ffd23f');}
function hitBox(tx,ty){
  const c=tile(tx,ty),key=tx+','+ty;if(L.bump[key])return;L.bump[key]=0.22;SFX.bump();
  if(isBox(c)){
    L.map[ty][tx]='u';const cx=tx*T+T/2;
    if(c==='?'){addShells(1);SFX.shell();addP({x:cx,y:ty*T,vx:0,vy:-520,g:1500,life:0.55,max:0.55,shape:'shell'});}
    else{const k=c==='P'?'boots':c==='L'?'cake':c==='S'?'star':'ride';L.it.push({k,x:cx,y:ty*T+T/2,rise:0.45,sy:ty*T+T/2,ey:ty*T-T/2+6,b:0,ride:L.rideKind});SFX.pop();}
  }
  for(const e of L.en)if(!e.dead&&!e.air&&Math.abs(e.y+e.h-ty*T)<6&&e.x+e.w>tx*T&&e.x<tx*T+T)killE(e,1);
}
function addLife(x,y){S.lives=Math.min(99,S.lives+1);SFX.oneup();pop(x,y,'1 UP!','#7cfc7c');vib(60);}
function addShells(n){S.shells+=n;RUN.shells+=n;S.stats.shellsAll+=n;hudBump=0.25;}
function updItems(dt){
  for(const it of L.it){
    if(it.rise>0){it.rise-=dt;it.y=lerp(it.ey,it.sy,Math.max(0,it.rise)/0.45);}
    if(it.ph){it.vy+=1600*dt;it.x+=it.vx*dt;it.y+=it.vy*dt;const ty=Math.floor((it.y+16)/T),tx=Math.floor(it.x/T);if(it.vy>0&&solid(tx,ty)){it.y=ty*T-16;it.ph=0;}if(solid(tx,Math.floor(it.y/T)))it.vx=-it.vx*0.5;if(it.y>ROWS*T)it.ph=0;}
  }
}
function collect(){
  const p=P;
  for(let i=L.it.length-1;i>=0;i--){
    const it=L.it[i];if(it.rise>0.25)continue;const r=it.k==='shell'?16:22;
    if(p.x-6<it.x+r&&p.x+p.w+6>it.x-r&&p.y-6<it.y+r&&p.y+p.h+6>it.y-r){
      L.it.splice(i,1);
      switch(it.k){
        case 'shell':addShells(1);SFX.shell();spark(it.x,it.y);break;
        case 'boots':if(p.boots){addShells(5);pop(it.x,it.y-20,'+5','#ffd23f');}p.boots=true;S.boots=true;SFX.power();banner=mkBanner('GOLDEN BOOTS!','#ffd23f');burst(it.x,it.y,'#ffd23f');vib(40);break;
        case 'cake':if(p.hp<p.maxHp){p.hp=p.maxHp;pop(it.x,it.y-40,'Full health!','#ff7aa2');}addLife(it.x,it.y-20);banner=mkBanner('WELSH CAKE!','#ffb347');burst(it.x,it.y,'#ffb347');break;
        case 'star':p.star=9;tempo=1.25;SFX.power();banner=mkBanner('LION POWER!','#ff9f1c');burst(it.x,it.y,'#ff9f1c');break;
        case 'ride':{const k=it.ride||Object.keys(RIDES)[0];if(k&&RIDES[k]){p.ride={k,t:RIDES[k].time||12};SFX.power();banner=mkBanner((RIDES[k].name||k).toUpperCase()+'!','#06d6a0',1.4,50);}break;}
        case 'cage':cageTouched();break;
        case 'toy':{const wt=S.toys[CUR.w.id]||(S.toys[CUR.w.id]={});const a=wt[CUR.li]||(wt[CUR.li]=[false,false,false]);a[it.id]=true;RUN.toys++;save();SFX.toy();gainXP(20);
          banner=mkBanner((TOYN[it.toy]||'A toy')+'!','#ff7aa2',1.6,46);burst(it.x,it.y,'#ff7aa2');const n=a.filter(Boolean).length;say('me',n===3?"That's all of Reggie's toys here!":`${TOYN[it.toy]||'Toy'}! ${n} of 3!`,3);checkStickers();break;}
      }
    }
  }
}
function checkCPs(){
  for(const c of L.cp)if(!c.on&&P.x+P.w/2>c.x){
    c.on=true;S.cp={w:CUR.w.id,li:CUR.li,i:c.i};S.boots=P.boots;save(true);SFX.check();pop(c.x,c.y-110,'CHECKPOINT!','#fff');for(let i=0;i<10;i++)spark(c.x+rnd(-20,40),c.y-rnd(30,90),'#ffd23f');
    if(P.hp<P.maxHp){P.hp=P.maxHp;pop(c.x,c.y-140,'Hearts refilled!','#ff7aa2');}
  }
}
function archiePos(){const sp=L.arch[L.ai];if(!sp||!sp.shown)return null;const x=sp.x*T+T/2;return{x,y:groundAt(x),sp};}
function archieLogic(){
  const sp=L.arch[L.ai];if(!sp)return;const ax=sp.x*T+T/2,px=P.x+P.w/2;
  if(!sp.shown&&Math.abs(px-ax)<8*T&&!(L.arenaOn&&!L.bossDone&&ax>L.arena.x0*T)){sp.shown=true;puff(ax,groundAt(ax)-30);SFX.pop();}
  if(sp.shown&&!sp.said&&Math.abs(px-ax)<4.5*T){
    sp.said=true;say('helper',sp.line,5);
    if(sp.give&&!(sp.give==='boots'&&P.boots)){L.it.push({k:sp.give,x:ax,y:groundAt(ax)-70,vx:(px<ax?-1:1)*110,vy:-380,ph:1,b:0});SFX.jump();}
  }
  if(px>ax+10*T){L.ai++;talk=talk.filter(k=>k.who!=='helper');}
}
function mumLogic(){const m=L.mum;if(!m)return;if(!m.said&&Math.abs(P.x-m.x)<4*T){m.said=true;}if(P.x>m.x+12*T)L.mum=null;}
function updEnemies(dt){
  for(let i=L.en.length-1;i>=0;i--){
    const e=L.en[i],d=ENEMY[e.k]||ENEMY.crab;e.t+=dt;
    if(e.dead){e.vy+=1800*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;e.rot=(e.rot||0)+dt*7;if(e.y>ROWS*T+150)L.en.splice(i,1);continue;}
    if(Math.abs(e.x-P.x)>W*1.3)continue;
    if(e.y>ROWS*T+60){L.en.splice(i,1);continue;}
    const ledge=()=>{const fx=e.dir>0?e.x+e.w+2:e.x-2,tx=Math.floor(fx/T),ty=Math.floor((e.y+e.h+4)/T);return!solid(tx,ty)&&tile(tx,ty)!=='=';};
    const sp=(d.speed||58)*(1+L.D*0.15);
    if(e.cruise){e.x+=e.dir*(d.speed||230)*dt;if(e.x<e.a){e.x=e.a;e.dir=1;}if(e.x+e.w>e.b){e.x=e.b-e.w;e.dir=-1;}continue;}
    switch(d.beh){
      case 'walker':case 'roller':{e.vx=e.dir*sp;e.vy+=2000*dt;e.ground=false;const r=moveEnt(e,dt);if(r.wall)e.dir*=-1;if(e.ground&&ledge())e.dir*=-1;if(e.ground&&(e.gtile==='>'||e.gtile==='<'))e.x+=(e.gtile==='>'?60:-60)*dt;e.a=(e.a||0)+e.vx*dt/15;break;}
      case 'charger':{const near=Math.abs(P.x-e.x)<5*T&&Math.abs(P.y-e.y)<2*T;if(near&&!e.chg&&e.cd<=0){e.chg=0.9;e.dir=P.x<e.x?-1:1;}if(e.cd>0)e.cd-=dt;
        let v=sp*0.6;if(e.chg>0){e.chg-=dt;v=sp*4.2;if(e.chg<=0){e.chg=0;e.cd=1.4;}}e.vx=e.dir*v;e.vy+=2000*dt;e.ground=false;const r=moveEnt(e,dt);if(r.wall){e.dir*=-1;e.chg=0;}if(e.ground&&ledge()){e.dir*=-1;e.chg=0;}break;}
      case 'hopper':{e.vy+=2000*dt;e.ground=false;const vx=e.vx;const r=moveEnt(e,dt);if(r.wall)e.vx=-vx;if(e.ground){e.vx=0;e.wait=(e.wait==null?1:e.wait)-dt;if(e.wait<=0){e.dir=P.x<e.x?-1:1;e.vx=e.dir*170;e.vy=-620;e.wait=1.1+Math.random()*0.6;}}break;}
      case 'bouncer':{e.vx=e.dir*65;e.vy+=1800*dt;e.ground=false;const r=moveEnt(e,dt);if(r.wall)e.dir*=-1;if(e.ground){if(ledge())e.dir*=-1;e.vy=-560;e.sq=0.15;}if(e.sq>0)e.sq-=dt;break;}
      case 'sheep':{e.vx=e.dir*40;e.vy+=2000*dt;e.ground=false;const r=moveEnt(e,dt);if(r.wall)e.dir*=-1;if(e.ground&&ledge())e.dir*=-1;if(e.sq>0)e.sq-=dt;break;}
      case 'jelly':e.y=e.y0+Math.sin(e.t*2)*40;break;
      case 'fish':e.x+=e.dir*(d.speed||90)*dt;if(e.x<e.a){e.x=e.a;e.dir=1;}if(e.x+e.w>e.b){e.x=e.b-e.w;e.dir=-1;}e.y=e.y0+Math.sin(e.t*2)*14;break;
      case 'popper':{e.pt=(e.pt||0)+dt;const cyc=3.2,ph=e.pt%cyc;e.up=ph>1.2&&ph<2.9;e.pop=ph<1.2?0:ph<1.5?(ph-1.2)/0.3:ph<2.6?1:Math.max(0,(2.9-ph)/0.3);if(e.y0==null){e.y0=e.y;}e.y=e.y0+(1-e.pop)*e.h;break;}
      case 'thrower':{e.dir=P.x<e.x?-1:1;e.cd=(e.cd==null?1.5:e.cd)-dt;if(e.cd<=0&&Math.abs(P.x-e.x)<W*0.7){e.cd=2.4-Math.min(1,L.D*0.4);e.thr=0.3;const cx=e.x+e.w/2;shots.push({kind:d.shot||'rock',x:cx,y:e.y,vx:clamp((P.x-cx)/1.0,-380,380),vy:-560,g:1200,r:10,life:4,foe:1});}if(e.thr>0)e.thr-=dt;e.vy+=2000*dt;e.ground=false;moveEnt(e,dt);break;}
      default:e.x+=e.dir*80*dt;if(e.x<e.a){e.x=e.a;e.dir=1;}if(e.x+e.w>e.b){e.x=e.b-e.w;e.dir=-1;}e.y=e.y0+Math.sin(e.t*3)*18;
    }
  }
}
function killE(e,dir){
  const d=ENEMY[e.k]||{};if(e.dead||d.beh==='sheep')return;e.dead=true;e.vy=-420;e.vx=dir*140;SFX.stomp();hitstop=Math.max(hitstop,0.04);
  RUN.enemies++;S.stats.enemies++;gainXP(5);
  const cx=e.x+e.w/2,cy=e.y+e.h/2;burst(cx,cy,d.beh==='jelly'?'#ff8fc8':'#fff');if(d.feathers)feathers(cx,cy);
  pop(cx,e.y-10,['POW!','BOOM!','WHAM!','BOINK!'][Math.floor(Math.random()*4)],'#ffd23f');
}
function collideEnemies(dt,h){
  const p=P;
  for(const e of L.en){
    if(e.dead)continue;const d=ENEMY[e.k]||{};
    if(d.beh==='popper'&&!e.up)continue;
    const r={x:e.x+4,y:e.y+4,w:e.w-8,h:e.h-6};
    if(ov(p,r)){
      if(p.star>0||(p.ride&&RIDES[p.ride.k]&&RIDES[p.ride.k].smash)){killE(e,p.f);continue;}
      const fromTop=p.vy>40&&(p.y+p.h)-p.vy*dt<=r.y+14;
      if(d.beh==='sheep'){if(fromTop){p.vy=h.j?-1300:-1150;p.air=0;e.sq=0.2;SFX.boing();}continue;}
      if(d.beh!=='jelly'&&d.beh!=='fish'&&!e.cruise&&d.stomp!==false&&fromTop){killE(e,p.f);p.vy=h.j?-860:-600;p.jumping=h.j;p.air=0;}
      else if(e.cruise&&fromTop){p.vy=-700;p.air=0;SFX.boing();}
      else if(p.inv<=0){if(d.beh==='jelly')SFX.sting();hurt();return;}
    }
  }
}
function hazards(){
  const p=P;if(p.inv>0||p.star>0)return;
  for(let ty=Math.floor((p.y+8)/T);ty<=Math.floor((p.y+p.h-2)/T);ty++)for(let tx=Math.floor((p.x+5)/T);tx<=Math.floor((p.x+p.w-5)/T);tx++)
    if(tile(tx,ty)==='^'&&p.y+p.h>ty*T+20){hurt();return;}
  for(const v of L.vents){if(!ventOn(v))continue;const r={x:v.x*T+8,y:(v.y-2.6)*T,w:T-16,h:2.6*T};if(ov(p,r)){hurt();return;}}
}
function hurt(){
  const p=P;if(p.inv>0||p.star>0||p.dead)return;
  RUN.hits++;if(!L.arenaOn&&!L.bossDone)RUN.hitBeforeBoss=true;
  if(p.ride){puff(p.x+p.w/2,p.y+p.h);p.ride=null;p.inv=1.5;SFX.hurt();pop(p.x+p.w/2,p.y-10,'Ouch!','#ff8fab');return;}
  if(p.boots){p.boots=false;S.boots=false;p.inv=1.8;SFX.hurt();vib(80);shake(0.2,5);pop(p.x+p.w/2,p.y-10,'Ouch!','#ff8fab');p.vy=-420;p.vx=-p.f*220;return;}
  p.hp--;
  if(p.hp<=0){die();return;}
  p.inv=1.6;SFX.hurt();vib(80);shake(0.25,6);pop(p.x+p.w/2,p.y-10,'OUCH!','#ff8fab');p.vy=-480;p.vx=-p.f*240;hearts(p.x+p.w/2,p.y,3);
}
function die(){
  if(P.dead)return;P.dead=true;P.deadT=0;P.vx=0;P.vy=0;P.flung=0;P.done=0;balls=[];shots=[];
  mode='dying';stopMusic();SFX.die();vib([80,50,80]);tempo=1;hitstop=0;
}
function updDying(dt){
  const p=P;p.deadT+=dt;
  if(p.deadT>0.5){if(!p.flung){p.flung=1;p.vy=p.y>ROWS*T?0:-760;}p.vy+=2000*dt;p.y+=p.vy*dt;}
  if(p.deadT>2.1&&!p.done){
    p.done=1;S.lives--;S.boots=false;
    if(S.lives<=0){S.lives=0;save();mode='gameover';modeT=0;SFX.over();}
    else{save();go(()=>startLevel(CUR.wi,CUR.li,true,true));}
  }
}
function updCannons(dt){
  for(const c of L.cannons){const cx=c.x*T+T/2;if(Math.abs(cx-P.x)>W*0.8)continue;c.cd-=dt;
    if(c.cd<=0){c.cd=2.6-Math.min(1,L.D*0.4);const dir=P.x<cx?-1:1;shots.push({kind:SHOT.cannon?'cannon':'rock',x:cx+dir*28,y:c.y*T+T/2,vx:dir*300,vy:0,g:0,r:12,life:4,foe:1});SFX.boom();addP({x:cx+dir*30,y:c.y*T+20,vx:dir*60,vy:-30,drag:3,life:0.5,max:0.5,shape:'dot',size:10,col:'rgba(200,200,200,.8)'});}}
}
function updBalls(dt){
  for(let i=balls.length-1;i>=0;i--){
    const b=balls[i];b.life-=dt;b.a+=b.vx*dt/b.r;
    if(Math.random()<0.35)addP({x:b.x,y:b.y,vx:0,vy:0,life:0.22,max:0.22,shape:'dot',size:b.r*0.55,col:b.bro?`hsla(${(animT*400)%360},90%,65%,.6)`:b.sup?'rgba(255,140,40,.7)':b.pw?'rgba(255,210,60,.5)':'rgba(255,255,255,.45)'});
    if(b.bro){
      if(B&&!B.dead){const c=bossCenter(),dx=c.x-b.x,dy=c.y-b.y,d=Math.hypot(dx,dy)||1,k=Math.min(1,dt*5);b.vx=lerp(b.vx,dx/d*800,k);b.vy=lerp(b.vy,dy/d*800,k);}
      b.x+=b.vx*dt;b.y+=b.vy*dt;
    }else{
      const wet=zoneAt('water',b.x,b.y);b.vy+=(wet?400:1500)*dt;if(wet){b.vx*=1-dt*1.5;}b.x+=b.vx*dt;
      let tx=Math.floor((b.x+Math.sign(b.vx)*b.r)/T),ty=Math.floor(b.y/T);
      if(solid(tx,ty)){if(isBox(tile(tx,ty)))hitBox(tx,ty);if(b.sup&&tile(tx,ty)==='X'){L.map[ty][tx]=' ';SFX.crash();}b.x-=b.vx*dt;b.vx=-b.vx*0.6;SFX.thud();}
      const oy=b.y;b.y+=b.vy*dt;tx=Math.floor(b.x/T);
      if(b.vy>0){
        ty=Math.floor((b.y+b.r)/T);const c=tile(tx,ty);
        if(SOLID.has(c)||(c==='='&&oy+b.r<=ty*T+1)){b.y=ty*T-b.r;b.vy=c==='T'?-900:-Math.max(300,b.vy*0.6);b.vx*=0.94;}
        else for(const m of L.pl)if(b.x>m.x&&b.x<m.x+m.w&&oy+b.r<=m.y+4&&b.y+b.r>=m.y){b.y=m.y-b.r;b.vy=-Math.max(300,b.vy*0.6);}
      }else{ty=Math.floor((b.y-b.r)/T);if(solid(tx,ty)){if(isBox(tile(tx,ty)))hitBox(tx,ty);b.y=(ty+1)*T+b.r;b.vy=Math.abs(b.vy)*0.4;}}
    }
    let gone=false;
    if(!scene&&!L.goalHit){
      for(const e of L.en){if(e.dead)continue;const d=ENEMY[e.k]||{};if(d.beh==='sheep')continue;if(d.beh==='popper'&&!e.up)continue;
        if(b.x+b.r>e.x&&b.x-b.r<e.x+e.w&&b.y+b.r>e.y&&b.y-b.r<e.y+e.h){
          if(d.shield&&Math.sign(b.vx)===-e.dir&&!b.sup){b.vx=-b.vx*0.6;b.vy=-300;SFX.tink();pop(e.x+e.w/2,e.y-6,'BLOCK!','#cfd8dc');continue;}
          if(e.cruise&&!b.sup){b.vx=-b.vx*0.5;b.vy=-300;SFX.tink();continue;}
          killE(e,Math.sign(b.vx)||1);if(!b.pw&&!b.bro){b.vx=-b.vx*0.4;b.vy=-380;b.life=Math.min(b.life,0.45);}}}
      for(let j=shots.length-1;j>=0;j--){const s=shots[j];if(s.kind==='heart'||s.friendly)continue;if(Math.hypot(s.x-b.x,s.y-b.y)<s.r+b.r){
        if(s.reflect&&B&&!B.dead){s.friendly=true;const c=bossCenter();const dx=c.x-s.x,dy=c.y-s.y,dd=Math.hypot(dx,dy)||1;s.vx=dx/dd*720;s.vy=dy/dd*720;s.g=0;s.life=3;SFX.kick();pop(s.x,s.y-20,'RETURN!','#7cfc7c');}
        else{shots.splice(j,1);puff(s.x,s.y);SFX.thud();}
        if(!b.pw&&!b.bro){b.vx=-b.vx*0.4;b.vy=-300;}}}
      if(B&&!B.dead&&L.arenaOn)gone=ballVsBoss(b);
      if(!gone&&L.goal&&L.bossDone)gone=goalBall(b);
    }
    if(gone||b.life<=0||b.y>ROWS*T+60){if(!gone&&b.y<ROWS*T)puff(b.x,b.y);balls.splice(i,1);}
  }
}

/* ---------- end-of-level goal with keeper & score ---------- */
function updKeeper(dt){const g=L.goal;if(!g||!L.bossDone||L.goalHit)return;g.kt=(g.kt||0)+dt;const sp=0.9+L.D*0.3;g.ky=Math.sin(g.kt*sp*1.6)*0.5+0.5;}
function keeperBox(){const g=L.goal;const kh=40,ky=g.y-g.h+4+(g.h-kh-8)*(g.ky||0);return{x:g.x+g.w*0.45,y:ky,w:26,h:kh};}
function goalBall(b){
  const g=L.goal;if(b.x<g.x-6||b.x>g.x+g.w+10)return false;
  if(b.y<g.y-g.h-4)return false;
  const kb=keeperBox();
  if(b.x+b.r>kb.x&&b.x-b.r<kb.x+kb.w&&b.y+b.r>kb.y&&b.y-b.r<kb.y+kb.h&&!b.sup){b.vx=-Math.abs(b.vx)*0.7-80;b.vy=-280;pop(kb.x,kb.y-10,'SAVED!','#fff');SFX.thud();return false;}
  if(b.x>g.x+10){
    const hgt=(g.y-b.y)/g.h;let sc=300,lab='GOAL!!!';
    if(hgt>0.66){sc+=600;lab='TOP BINS!!!';RUN.topbins=(RUN.topbins||0)+1;S.stats.topbins++;}else if(hgt>0.33)sc+=300;else sc+=100;
    if(b.air)sc+=150;const dist=Math.abs(g.x-b.sx)/T;sc+=Math.min(300,Math.round(dist*25));if(b.sup){sc+=250;lab=lab==='GOAL!!!'?'SUPER SHOT!!!':lab;}
    doGoal(sc,lab);return true;
  }
  return false;
}
function doGoal(score,label){
  if(L.goalHit)return;L.goalHit=true;talk=[];stopMusic();tempo=1;P.star=0;
  RUN.goalScore=score;S.stats.goals++;
  goalScene(score,label);
}

/* =========================================================
   BOSSES (archetypes skinned by worlds)
   ========================================================= */
let shotHint=false;
function bossSkin(){const a=L.arena;return a.last?CUR.w.final:(CUR.w.bosses[a.boss]||{});}
function startArena(){
  const a=L.arena;L.arenaOn=true;
  for(let y=0;y<12;y++){L.map[y][a.x0]='W';L.map[y][a.x1]='W';}
  if(P.x<(a.x0+1)*T)P.x=(a.x0+1)*T+2;
  const sk=bossSkin();B=ARCH[sk.type](a,sk);B.sk=sk;shots=[];talk=[];stopMusic();RUN.bossT=0;
  startScene([
    {d:1.1,start(){SFX.rumble();shake(0.9,8);}},
    {d:1.6,start(){banner=mkBanner(sk.name.toUpperCase()+'!','#ff5d5d',1.6,sk.name.length>16?42:54);SFX.squawk();}},
    {say:['boss',sk.line||'You shall not pass!']}
  ],()=>{playMusic(a.last?'finale':'boss');});
}
function bossBase(a,sk,o){
  const li=CUR.li,wo=CUR.w.order,hp=Math.max(2,Math.round((sk.hp||o.hp)*modeMul('hp')*(1+0.06*li+0.05*(wo-1)+S.rebirth*0.15)));
  o=Object.assign({},o);delete o.hp;
  return Object.assign({x0:(a.x0+1)*T,x1:a.x1*T,fy:12*T,hp,max:hp,st:'idle',t:0,inv:0,f:-1,dead:false,deadT:0,sp:modeMul('sp')*(1+0.05*li+0.06*(wo-1)+S.rebirth*0.05),final:!!a.last},o);
}
function bossCenter(){const b=B;if(!b)return{x:0,y:0};if(b.k==='splitter'){const q=b.balls[0];return q?{x:q.x,y:q.y}:{x:(b.x0+b.x1)/2,y:b.fy-100};}if(b.k==='slammer')return{x:b.hx,y:b.hy-30};if(b.k==='flyer')return{x:b.cx,y:b.cy};if(b.k==='cannoneer')return{x:b.x+b.w/2,y:b.y+b.h/2};return{x:b.x+b.w/2,y:b.y+b.h/2};}
function hitBoss(d,force){
  const b=B;if(!b||b.dead||(b.inv>0&&!force))return false;
  b.hp-=d;b.inv=b.k==='splitter'?0:0.9;hitstop=0.09;shake(0.25,7);SFX.bossHit();vib(50);
  const c=bossCenter();burst(c.x,c.y,'#fff',10);pop(c.x,c.y-60,['POW!','BAM!','WALLOP!','KAPOW!'][Math.floor(Math.random()*4)],'#ffd23f');
  if(b.onHit)b.onHit();
  if(b.hp<=0)bossDefeat();
  return true;
}
function bossDefeat(){
  const b=B;b.dead=true;b.deadT=0;stopMusic();SFX.bossDown();shots=[];hitstop=0.3;shake(1,12);vib([100,60,100]);
  const c=bossCenter();for(let i=0;i<5;i++)burst(c.x+rnd(-40,40),c.y+rnd(-30,30),['#fff','#ffd23f','#ff7aa2'][i%3],10);
  S.stats.bosses++;gainXP(50+10*CUR.li+20*CUR.w.order);if(!RUN.hits)S.stats.nohit++;
  if(L.task&&L.task.k==='fastboss'&&RUN.bossT<=L.task.n)RUN.fastboss=true;
}
function bossWin(){
  const a=L.arena,w=CUR.w,li=CUR.li;
  for(let y=0;y<12;y++){if(L.map[y][a.x0]==='W')L.map[y][a.x0]=' ';if(L.map[y][a.x1]==='W')L.map[y][a.x1]=' ';}
  L.bossDone=true;L.arenaOn=false;P.inv=0;P.bro=false;
  if(a.last){const b=B;B=null;finalWin(b);return;}
  B=null;
  K={vis:true,who:w.carrier||'gull',x:cam.x-90,y:cam.y+150,f:1};R={vis:true,carried:true,hop:0};const cm=CARRY[K.who]||{};if(cm.ground)K.y=12*T;
  let st={};const ln=(w.winLines&&w.winLines[li])||['Hmph! You beat my champion!','Yay Mase!'];
  startScene([
    {d:1.2,start(){banner=mkBanner('BOSS BEATEN!','#ffd23f',1.4,60);SFX.clear();confetti();P.cheer=true;}},
    {say:[K.who,ln[0]],start(){if(cm.sfx&&SFX[cm.sfx])SFX[cm.sfx]();},update(dt,t){K.x=lerp(cam.x-90,cam.x+W*0.5,ease(t/1.6));if(!cm.ground)K.y=cam.y+150+Math.sin(t*3)*8;}},
    {say:['reggie',ln[1]],start(){SFX.giggle();}},
    {d:1.3,start(){st={x:K.x,y:K.y};},update(dt,t){const k=clamp(t/1.3,0,1);K.x=st.x+k*k*W*0.8;if(!cm.ground)K.y=st.y-k*190;}},
    {say:['me','Come back here with my brother!'],start(){K.vis=false;R.vis=false;P.cheer=false;}}
  ],()=>{playMusic(lvlMusic());banner=mkBanner('Now score the winner!','#ffd23f',2,40);toast('Kick it in the TOP corner for big points!');});
}
function updBoss(dt){
  const b=B;b.t+=dt;if(b.inv>0)b.inv-=dt;
  if(b.dead){b.deadT+=dt;if(b.deadT>1.5&&!b.won){b.won=1;bossWin();}return;}
  ARCHU[b.k](b,dt);
  if(b.helper)updHelper(b,dt);
}
function bossTouch(r,h,dt,stompable){
  const p=P;if(!ov(p,r))return;
  if(p.vy>40&&(p.y+p.h)-p.vy*dt<=r.y+18){if(stompable){hitBoss(1);p.vy=h.j?-900:-700;}else{p.vy=-620;SFX.tink();}p.air=0;p.jumping=h.j;}
  else if(p.inv<=0&&p.star<=0)hurt();
}
function collideBoss(dt,h){const b=B;if(ARCHC[b.k])ARCHC[b.k](b,dt,h);}
function ballVsBoss(ball){
  const b=B;
  if(b.k==='splitter'){for(let i=0;i<b.balls.length;i++){const q=b.balls[i];if(Math.hypot(q.x-ball.x,q.y-ball.y)<q.r+ball.r){if(splitBall(i)&&!ball.pw){ball.vx=-ball.vx*0.5;ball.vy=-380;}return false;}}return false;}
  if(b.k==='keeper')return keeperBossBall(ball);
  if(b.k==='slammer'){const r=b.tentRect&&b.tentRect();if(r&&b.stuck()&&ball.x+ball.r>r.x&&ball.x-ball.r<r.x+r.w&&ball.y+ball.r>r.y&&ball.y-ball.r<r.y+r.h){if(hitBoss(ball.sup?2:1))b.retract();ball.vx=-ball.vx*0.5;ball.vy=-380;return ball.bro;}return false;}
  const r=b.box();if(!r)return false;if(!(ball.x+ball.r>r.x&&ball.x-ball.r<r.x+r.w&&ball.y+ball.r>r.y&&ball.y-ball.r<r.y+r.h))return false;
  if(ball.bro){hitBoss(1,true);if(b.k==='flyer'){b.st='stunned';b.t=0;}return true;}
  if(b.vuln()&&hitBoss(ball.sup?2:1)){ball.vx=-ball.vx*0.5;ball.vy=-380;return false;}
  if(b.inv<=0){SFX.tink();ball.vx=-ball.vx*0.6;ball.vy=-320;if(b.phase>=1.5&&!shotHint){shotHint=true;toast(b.phase>=2?"Only the heart balls hurt now!":"Save Reggie first!");}}
  return false;
}
function updShots(dt){
  for(let i=shots.length-1;i>=0;i--){
    const s=shots[i];s.life-=dt;s.vy+=(s.g||0)*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.a=(s.a||0)+dt*8;
    let rm=s.life<=0;
    if(s.friendly&&B&&!B.dead){const c=bossCenter();if(Math.hypot(c.x-s.x,c.y-s.y)<60){hitBoss(1,true);rm=true;burst(s.x,s.y,'#7cfc7c',10);}}
    else{
      const gy=groundAt(s.x);
      if(s.vy>0&&s.y+s.r>=gy&&gy<ROWS*T){
        if(s.kind==='heart'){s.y=gy-s.r;s.vy=0;s.vx=0;s.g=0;}
        else if(s.kind==='fb'||s.roll){s.y=gy-s.r;s.vy=s.rolling?0:-Math.abs(s.vy)*0.45;if(Math.abs(s.vy)<120){s.vy=0;s.rolling=true;}}
        else{rm=true;const sc=SHOT[s.kind];for(let k=0;k<6;k++)addP({x:s.x,y:gy-4,vx:rnd(-120,120),vy:rnd(-200,-60),g:900,life:0.5,max:0.5,shape:'dot',size:rnd(3,5),col:sc&&sc.splat||'#8a6a4a'});}
      }
      if(solid(Math.floor(s.x/T),Math.floor(s.y/T))&&!s.rolling&&s.kind!=='heart')rm=true;
      if(B&&L.arenaOn&&(s.x<B.x0-60||s.x>B.x1+60))rm=true;
      if(Math.abs(s.x-P.x)>W*1.4)rm=true;
      if(!rm&&!P.dead&&!s.friendly){const pr={x:P.x,y:P.y,w:P.w,h:P.h};const nx=clamp(s.x,pr.x,pr.x+pr.w),ny=clamp(s.y,pr.y,pr.y+pr.h);
        if(Math.hypot(nx-s.x,ny-s.y)<s.r*(s.kind==='heart'?1.6:0.85)){if(s.kind==='heart'){P.bro=true;SFX.heart();hearts(P.x+P.w/2,P.y);pop(P.x+P.w/2,P.y-30,'BROTHER BALL!','#ff7aa2');rm=true;if(B&&!B.broTold){B.broTold=1;toast('Now KICK it at the boss!');}}else if(P.inv<=0&&P.star<=0){hurt();rm=true;}}}
    }
    if(rm)shots.splice(i,1);
  }
}
const ARCH={},ARCHU={},ARCHC={};
/* --- charger --- */
ARCH.charger=(a,sk)=>{const b=bossBase(a,sk,{k:'charger',hp:5,w:sk.w||118,h:sk.h||74});b.x=b.x1-b.w-2*T;b.y=b.fy-b.h;b.st='walk';
  b.box=()=>({x:b.x,y:b.y,w:b.w,h:b.h});b.vuln=()=>b.st==='dizzy';return b;};
ARCHU.charger=(b,dt)=>{
  const pc=P.x+P.w/2,bc=b.x+b.w/2,low=b.hp<=b.max*0.45;
  switch(b.st){
    case 'walk':b.f=pc<bc?-1:1;b.x+=b.f*(low?110:85)*b.sp*dt;if(b.t>2.1/b.sp){b.st='wind';b.t=0;SFX.rumble();}break;
    case 'wind':if(b.t>(low?0.55:0.8)/b.sp){b.st='charge';b.t=0;SFX.crash();}break;
    case 'charge':b.x+=b.f*(low?650:540)*b.sp*dt;if(Math.random()<0.5)dust(bc-b.f*50,b.fy,1);
      if(b.x<=b.x0||b.x+b.w>=b.x1){b.st='dizzy';b.t=0;shake(0.45,10);SFX.crash();if(low||CUR.w.order>1)for(let i=0;i<2+(low?1:0);i++)shots.push({kind:sk2(b,'rock'),x:b.x0+rnd(1,(b.x1-b.x0)/T-1)*T,y:cam.y-20-i*60,vx:0,vy:0,g:900,r:13,life:4});}break;
    case 'dizzy':if(b.t>2.1){b.st=low?'spit':'walk';b.t=0;b.spat=0;}break;
    case 'spit':if(b.t>0.3&&!b.spat){b.spat=1;for(const d of[-1,0,1])shots.push({kind:sk2(b,'bubble'),x:bc,y:b.y+20,vx:(pc-bc)*0.7+d*140,vy:-420,g:500,r:14,life:4});SFX.pop();}if(b.t>1.1){b.st='walk';b.t=0;}break;
  }
  b.x=clamp(b.x,b.x0,b.x1-b.w);
};
function sk2(b,def){return b.sk&&b.sk.shot||def;}
ARCHC.charger=(b,dt,h)=>bossTouch({x:b.x+8,y:b.y+10,w:b.w-16,h:b.h-10},h,dt,b.st==='dizzy');
/* --- popper --- */
ARCH.popper=(a,sk)=>{const b=bossBase(a,sk,{k:'popper',hp:6,w:70,h:78});
  b.holes=[b.x0+2.5*T,b.x0+8*T,b.x0+13.5*T];b.hi=2;b.mx=b.holes[2];b.from=b.mx;b.tot=0.8;b.x=b.mx-b.w/2;b.y=b.fy;b.st='under';b.t=0;
  b.box=()=>b.st==='under'?null:{x:b.x,y:b.y,w:b.w,h:Math.max(1,b.fy-b.y)};b.vuln=()=>b.st==='up'||b.st==='rise';
  b.onHit=()=>{b.st='dive';b.t=0;};return b;};
ARCHU.popper=(b,dt)=>{
  const low=b.hp<=b.max*0.5;
  switch(b.st){
    case 'under':{const k=clamp(b.t/b.tot,0,1);b.mx=lerp(b.from,b.holes[b.hi],ease(k));if(Math.random()<0.4)dust(b.mx,b.fy,1);if(k>=1){b.x=b.holes[b.hi]-b.w/2;b.st='rise';b.t=0;SFX.pop();dust(b.holes[b.hi],b.fy,8);}break;}
    case 'rise':b.y=b.fy-b.h*ease(b.t/0.3);if(b.t>=0.3){b.st='up';b.t=0;b.thrown=0;}break;
    case 'up':{b.y=b.fy-b.h;b.f=P.x<b.x?-1:1;const times=low?[0.35,0.8,1.25]:[0.5,1.1];
      if(b.thrown<times.length&&b.t>times[b.thrown]/b.sp){b.thrown++;const cx=b.x+b.w/2,px=P.x+P.w/2;shots.push({kind:sk2(b,'rock'),x:cx,y:b.y+10,vx:clamp((px-cx)/1.0,-430,430)+rnd(-40,40),vy:-620,g:1200,r:12,life:4});SFX.thud();}
      if(b.t>(low?1.6:1.9)/b.sp){b.st='dive';b.t=0;}break;}
    case 'dive':b.y=b.fy-b.h*(1-ease(b.t/0.25));if(b.t>=0.25){let n;do{n=Math.floor(Math.random()*3);}while(n===b.hi);b.from=b.holes[b.hi];b.hi=n;b.tot=(low?0.75:1.15)/b.sp;b.st='under';b.t=0;}break;
  }
};
ARCHC.popper=(b,dt,h)=>{if(b.st==='rise'||b.st==='up')bossTouch({x:b.x+6,y:b.y+6,w:b.w-12,h:b.fy-b.y-6},h,dt,true);};
/* --- splitter --- */
const HMAX={58:340,38:270,22:210},NEXTR={58:38,38:22};
ARCH.splitter=(a,sk)=>{const b=bossBase(a,sk,{k:'splitter',hp:7});b.hp=b.max=7;b.balls=[{x:b.x1-4*T,y:b.fy-300,r:58,vx:-150*b.sp,vy:0,inv:0.5,a:0,sq:0}];
  if(CUR.li>=4||CUR.w.order>=4){b.balls.push({x:b.x0+3*T,y:b.fy-260,r:38,vx:160*b.sp,vy:0,inv:0.5,a:0,sq:0});b.hp=b.max=10;}return b;};
function splitBall(i){
  const b=B,q=b.balls[i];if(q.inv>0)return false;
  b.balls.splice(i,1);
  if(NEXTR[q.r]){const r=NEXTR[q.r];for(const d of[-1,1])b.balls.push({x:q.x+d*10,y:q.y,r,vx:d*(r===38?165:190)*b.sp,vy:-520,inv:0.45,a:0,sq:0});pop(q.x,q.y-q.r,'BOING!','#fff');SFX.boing();}
  hitBoss(1);return true;
}
ARCHU.splitter=(b,dt)=>{
  for(const q of b.balls){q.vy+=1100*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.inv-=dt;q.sq=Math.max(0,q.sq-dt);
    if(q.y+q.r>b.fy){q.y=b.fy-q.r;q.vy=-Math.sqrt(2*1100*HMAX[q.r]);q.sq=0.12;if(q.r===58){shake(0.15,4);SFX.thud();}}
    if(q.x-q.r<b.x0){q.x=b.x0+q.r;q.vx=Math.abs(q.vx);}if(q.x+q.r>b.x1){q.x=b.x1-q.r;q.vx=-Math.abs(q.vx);}q.a+=q.vx*dt/q.r;}
};
ARCHC.splitter=(b,dt,h)=>{
  const p=P;
  for(let i=b.balls.length-1;i>=0;i--){const q=b.balls[i];const nx=clamp(q.x,p.x,p.x+p.w),ny=clamp(q.y,p.y,p.y+p.h);
    if(Math.hypot(nx-q.x,ny-q.y)<q.r*0.9){
      if(p.vy>40&&p.y+p.h<q.y-q.r*0.3){splitBall(i);p.vy=h.j?-900:-700;p.air=0;}
      else if(p.star>0)splitBall(i);
      else if(p.inv<=0){hurt();return;}
    }}
};
/* --- keeper (score N goals) --- */
ARCH.keeper=(a,sk)=>{const b=bossBase(a,sk,{k:'keeper',hp:5,w:50,h:52});b.hp=b.max=Math.max(3,Math.round(5*modeMul('hp')+CUR.w.order*0.3));
  b.gx=(a.x1-3)*T;b.gh=4*T;b.x=b.gx+10;b.y=b.fy-b.h-30;b.throwT=2.2;b.sulk=0;b.lob=0;b.box=()=>({x:b.x,y:b.y,w:b.w,h:b.h});b.vuln=()=>false;return b;};
ARCHU.keeper=(b,dt)=>{
  b.sulk-=dt;let tgt=null;
  for(const q of balls)if(q.vx>0&&q.x>b.gx-170&&q.x<b.gx+10)tgt=q.y-b.h/2;
  if(tgt===null)tgt=Math.floor(b.t/1.6)%2?b.fy-b.gh:b.fy-b.h;
  const sp=b.sulk>0?0:(b.hp<=2?150:115)*b.sp;const ty=clamp(tgt,b.fy-b.gh,b.fy-b.h);
  b.y+=clamp(ty-b.y,-sp*dt,sp*dt);
  b.throwT-=dt;if(b.throwT<=0&&b.sulk<=0){b.throwT=(b.hp<=2?1.8:2.6)/b.sp;b.lob=!b.lob;
    if(b.lob)shots.push({kind:'fb',x:b.gx-10,y:b.y,vx:-clamp((b.gx-P.x)/1.2,200,600),vy:-650,g:1200,r:14,life:4});
    else shots.push({kind:'fb',x:b.gx-10,y:b.fy-14,vx:-380,vy:0,g:1500,r:14,life:4,roll:true});SFX.kick();}
  if(P.x+P.w>b.gx-4){P.x=b.gx-4-P.w;if(P.vx>0)P.vx=0;}
};
function keeperBossBall(ball){
  const b=B,r=b.box();
  if(b.sulk<=0&&!ball.sup&&ball.x+ball.r>r.x&&ball.x-ball.r<r.x+r.w&&ball.y+ball.r>r.y&&ball.y-ball.r<r.y+r.h){ball.vx=-Math.abs(ball.vx)*0.8-100;ball.vy=-300;pop(r.x,r.y-10,'SAVED!','#fff');SFX.thud();return false;}
  if(ball.x>b.gx+6&&ball.y>b.fy-b.gh+6){hitBoss(1);b.sulk=1.1;SFX.cheer();banner=mkBanner('GOAL! '+(b.max-b.hp)+'/'+b.max,'#ffd23f',1.2,54);confetti();return true;}
  if(ball.x>b.gx-ball.r&&ball.y<=b.fy-b.gh+6&&ball.y>b.fy-b.gh-14&&ball.vx>0){ball.vx=-Math.abs(ball.vx)*0.7;SFX.tink();}
  return false;
}
/* --- slammer (tentacles / arms) --- */
ARCH.slammer=(a,sk)=>{const b=bossBase(a,sk,{k:'slammer',hp:6});
  b.hx=b.x1-2.4*T;b.hy=b.fy-95;b.st='rest';b.seq=0;b.ink=0;
  b.tel=()=>(b.hp<=b.max/2?0.7:0.95)/b.sp;
  b.stuck=()=>b.st==='slam'&&b.t>b.tel()+0.15&&b.t<b.tel()+1.85;
  b.tentTop=()=>{const tel=b.tel();if(b.st!=='slam'||b.t<tel)return null;const k=b.t-tel;if(k<0.15)return lerp(cam.y-60,b.fy,k/0.15);if(k<1.85)return b.fy;return lerp(b.fy,cam.y-60,clamp((k-1.85)/0.3,0,1));};
  b.tentRect=()=>{const yb=b.tentTop();return yb===null?null:{x:b.tx-28,y:cam.y-80,w:56,h:yb-(cam.y-80)};};
  b.retract=()=>{b.t=b.tel()+1.86;};
  b.box=()=>null;b.vuln=()=>false;return b;};
ARCHU.slammer=(b,dt)=>{
  b.hy=b.fy-95+Math.sin(animT*2)*10;const low=b.hp<=b.max/2;
  switch(b.st){
    case 'rest':if(b.t>(low?0.45:0.85)/b.sp){const pat=low?['slam','ink','sweep','slam']:['slam','ink'];b.st=pat[b.seq++%pat.length];b.t=0;b.ink=0;b.hitG=0;
      if(b.st==='slam')b.tx=clamp(P.x+P.w/2,b.x0+40,b.x1-40);if(b.st==='sweep'){b.sx=b.x1;SFX.rumble();}}break;
    case 'slam':{const tel=b.tel();if(b.t>=tel+0.13&&!b.hitG){b.hitG=1;shake(0.3,9);SFX.crash();dust(b.tx,b.fy,10);}if(b.t>tel+2.2){b.st='rest';b.t=0;}break;}
    case 'ink':if(b.ink<3&&b.t>0.3+b.ink*0.3){b.ink++;const px=P.x+P.w/2;shots.push({kind:sk2(b,'ink'),x:b.hx-50,y:b.hy-20,vx:(px-b.hx)/1.0+rnd(-70,70),vy:-480,g:1000,r:12,life:4});SFX.pop();}if(b.t>1.4){b.st='rest';b.t=0;}break;
    case 'sweep':if(b.t>0.8){b.sx=b.x1-(b.t-0.8)*520*b.sp;if(b.sx<b.x0-40){b.st='rest';b.t=0;}}break;
  }
};
ARCHC.slammer=(b,dt,h)=>{
  const p=P;if(p.inv>0||p.star>0)return;
  if(b.st==='slam'){const tel=b.tel(),k=b.t-tel;if(k>0&&k<0.3){const r=b.tentRect();if(r&&ov(p,r)){hurt();return;}}}
  if(b.st==='sweep'&&b.t>0.8){if(ov(p,{x:b.sx,y:b.fy-36,w:b.x1-b.sx,h:34})){hurt();return;}}
};
/* --- flyer (with final phases) --- */
ARCH.flyer=(a,sk)=>{const b=bossBase(a,sk,{k:'flyer',hp:sk.hp||6});
  b.cx=(b.x0+b.x1)/2;b.cy=b.fy-320;b.st='hover';b.phase=1;b.dropT=0.9;
  if(b.final)setupFinal(b,sk);
  b.box=()=>({x:b.cx-46,y:b.cy-32,w:92,h:62});b.vuln=()=>b.phase===1&&b.st==='stunned';
  b.onHit=()=>{if(b.final&&b.phase===1&&b.hp<=b.p1floor)finalPhase();};return b;};
ARCHU.flyer=(b,dt)=>{
  const ph2=b.phase>=2,pc=P.x+P.w/2,sp=b.sp;
  switch(b.st){
    case 'hover':{const tx=clamp(pc+Math.sin(b.t*1.5)*120,b.x0+60,b.x1-60);b.cx+=clamp(tx-b.cx,-1,1)*Math.min(Math.abs(tx-b.cx),(ph2?360:260)*sp*dt);b.cy=lerp(b.cy,b.fy-320+Math.sin(b.t*3)*18,Math.min(1,dt*3));b.f=pc<b.cx?-1:1;
      b.dropT-=dt;if(b.dropT<=0){b.dropT=(ph2?0.6:0.9)/sp;shots.push({kind:sk2(b,'chip'),x:b.cx,y:b.cy+20,vx:rnd(-60,60),vy:0,g:900,r:11,life:4});}
      if(b.t>(ph2?1.6:2.2)/sp){b.st='screech';b.t=0;SFX.squawk();}break;}
    case 'screech':if(b.t>(ph2?0.45:0.65)/sp){b.st='dive';b.t=0;b.tx=clamp(pc,b.x0+50,b.x1-50);b.ty=b.fy-42;}break;
    case 'dive':{const dx=b.tx-b.cx,dy=b.ty-b.cy,d=Math.hypot(dx,dy),s=(ph2?900:760)*sp*dt;b.f=dx<0?-1:1;if(d<=s){b.cx=b.tx;b.cy=b.ty;b.st='stunned';b.t=0;shake(0.35,9);SFX.crash();dust(b.cx,b.fy,10);}else{b.cx+=dx/d*s;b.cy+=dy/d*s;}break;}
    case 'stunned':if(b.t>(ph2?1.2:1.6)){b.st='rise';b.t=0;}break;
    case 'rise':b.cy-=420*dt;if(b.cy<=b.fy-320){b.st='hover';b.t=0;}break;
  }
};
ARCHC.flyer=(b,dt,h)=>{if(b.st==='rise')return;bossTouch(b.box(),h,dt,b.vuln());};
/* --- cannoneer (shots you can kick back) --- */
ARCH.cannoneer=(a,sk)=>{const b=bossBase(a,sk,{k:'cannoneer',hp:sk.hp||6,w:sk.w||90,h:sk.h||96});
  b.home={x:b.x1-2.6*T-b.w/2,y:9*T-b.h};b.x=b.home.x;b.y=b.home.y;b.st='fire';b.t=0;b.fired=0;b.f=-1;b.phase=1;
  if(b.final)setupFinal(b,sk);
  b.box=()=>({x:b.x,y:b.y,w:b.w,h:b.h});b.vuln=()=>b.st==='stunned'&&b.phase===1;
  b.onHit=()=>{if(b.final&&b.phase===1&&b.hp<=b.p1floor)finalPhase();};return b;};
ARCHU.cannoneer=(b,dt)=>{
  const pc=P.x+P.w/2,sp=b.sp,ph2=b.phase>=2;
  switch(b.st){
    case 'fire':{const n=ph2?4:3,gap=(ph2?0.55:0.8)/sp;if(b.fired<n&&b.t>0.5+b.fired*gap){b.fired++;const cx=b.x+b.w/2,cy=b.y+b.h*0.35;const tt=1.1;shots.push({kind:sk2(b,'cannon'),x:cx-30,y:cy,vx:(pc-cx+30)/tt,vy:-(0.5*1000*tt)+((P.y+30)-cy)/tt,g:1000,r:14,life:5,reflect:true});SFX.boom();b.recoil=0.2;}
      if(b.recoil>0)b.recoil-=dt;if(b.t>0.5+n*gap+0.6){b.st=Math.random()<0.5?'leap':'fire';b.t=0;b.fired=0;if(b.st==='leap'){b.lx=clamp(pc-b.w/2,b.x0,b.x1-b.w);b.ly=b.fy-b.h;b.sx0=b.x;b.sy0=b.y;SFX.whoosh();}}break;}
    case 'leap':{const k=clamp(b.t/(0.9/sp),0,1);b.x=lerp(b.sx0,b.lx,k);b.y=lerp(b.sy0,b.ly,k)-Math.sin(k*PI)*200;if(k>=1){b.st='stunned';b.t=0;shake(0.4,10);SFX.crash();dust(b.x+b.w/2,b.fy,12);
      for(const d of[-1,1])shots.push({kind:'wave',x:b.x+b.w/2+d*50,y:b.fy-14,vx:d*360,vy:0,g:0,r:14,life:1.4});}break;}
    case 'stunned':if(b.t>(ph2?1.1:1.6)){b.st='back';b.t=0;b.sx0=b.x;b.sy0=b.y;}break;
    case 'back':{const k=clamp(b.t/0.8,0,1);b.x=lerp(b.sx0,b.home.x,k);b.y=lerp(b.sy0,b.home.y,k)-Math.sin(k*PI)*180;if(k>=1){b.st='fire';b.t=0;b.fired=0;}break;}
  }
  b.f=pc<b.x+b.w/2?-1:1;
};
ARCHC.cannoneer=(b,dt,h)=>{if(b.st==='leap'||b.st==='back')return;bossTouch(b.box(),h,dt,b.vuln());};
SHOT.wave={draw(s){ell(s.x,s.y,16,10,'rgba(255,255,255,.75)');ell(s.x,s.y+4,20,6,'rgba(200,230,255,.6)');}};

/* --- final boss phases: hug your brother, helper arrives, brother balls --- */
function setupFinal(b,sk){b.p1floor=Math.ceil(b.max*0.5);b.cage={x:b.k==='cannoneer'?b.x0+2.5*T:b.x1-3*T,y:b.fy-5.3*T,down:false};R.vis=false;R.x=b.cage.x;R.y=b.cage.y;}
function finalPhase(){
  const b=B,f=b.sk;b.phase=1.5;if(b.k==='flyer'){b.st='rise';}else{b.st='back';b.sx0=b.x;b.sy0=b.y;}b.t=0;shots=[];shotHint=false;
  const ln=f.phaseLines||{};
  startScene([
    {say:['boss',ln.rage||"ENOUGH! That baby is staying with ME!"],start(){SFX.squawk();shake(0.5,8);}},
    {d:1.2,start(){b.cage.down=true;b.cage.x=b.x0+2.5*T;b.cage.y=b.fy;SFX.crash();shake(0.4,8);R.x=b.cage.x;R.y=b.cage.y;L.it.push({k:'cage',x:b.cage.x,y:b.fy-40,b:0});}},
    {say:['reggie',ln.reggie||"MASE! I want my big brother!"],start(){b.cry=1;}},
    {say:['me',ln.mason||"I'm coming, Reggie!"]}
  ],()=>{toast('Run to Reggie!');});
}
function cageTouched(){
  const b=B;if(!b||b.broken||b.hugging)return;b.hugging=1;const f=b.sk,ln=f.phaseLines||{},hw=f.helper==='helper'?L.helper:(f.helper||'rilla');shots=[];P.vx=0;
  startScene([
    {say:['me',ln.hug||"Brothers stick together, Reggie. Always."],start(){P.cheer=true;}},
    {d:1.4,start(){b.cry=0;hearts(b.cage.x,b.fy-40,26);SFX.power();shake(1.1,10);flash=0.7;}},
    {say:[hw==='rilla'?'reggie':hw,ln.helperIntro||"Let's do this together!"],start(){b.broken=1;
      const hx=b.k==='cannoneer'?b.x0+6*T:b.x1-2.2*T;b.helper={who:hw,x:hw==='rilla'?b.cage.x:b.x1+60,y:b.fy,f:-1,t:0,cd:1.2,thr:0,tx:hx};
      if(hw==='rilla'){SFX.roar();burst(b.cage.x,b.fy-50,'#ffd23f',14);banner=mkBanner('REGGIERILLA!','#ff9f1c',1.6,72);}else{puff(b.x1-40,b.fy-60);SFX.pop();}}},
    {say:['boss',ln.shock||"W-WHAT?!"],update(dt,t){const hl=b.helper;hl.x=lerp(hl.x,hl.tx,Math.min(1,dt*3));}},
    {say:['me',ln.go||"Come on! Pass me the heart balls!"],start(){P.cheer=false;}}
  ],()=>{b.phase=2;b.st=b.k==='flyer'?'hover':'fire';b.t=0;b.fired=0;b.hp=b.max=f.hp2||4;b.inv=0;playMusic('hero');toast('Catch the heart balls, then KICK!');});
}
function updHelper(b,dt){
  const hl=b.helper;if(!hl||b.phase<2)return;hl.t+=dt;hl.x=lerp(hl.x,hl.tx+Math.sin(hl.t*0.8)*30,Math.min(1,dt*2));hl.f=P.x<hl.x?-1:1;hl.thr=Math.max(0,hl.thr-dt);hl.cd-=dt;
  if(hl.cd<=0&&!P.bro&&!shots.some(s=>s.kind==='heart')&&!balls.some(q=>q.bro)){hl.cd=2.1;hl.thr=0.4;const px=P.x+P.w/2;shots.push({kind:'heart',x:hl.x,y:hl.y-100,vx:(px-hl.x)/1.0,vy:-650,g:1100,r:14,life:8});if(hl.who==='rilla')SFX.roar();else SFX.pop();}
}
