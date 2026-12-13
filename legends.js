/* =========================================================
   SECRET WORLD - THE LEGENDS CUP
   Unlocked by finding 18 of Reggie's toys in any one world.
   Captain Seven (fictional hero) vs Dazzle Dynamo (fictional villain).
   ========================================================= */
(function(){
'use strict';
const K=MBRKIT;
function bgLegend(c1,c2,c3,lights){return function(cx,cy,t){sky(c1,c2,c3);stars(t,30);
  const y0=170-cy*0.1;ctx.fillStyle='#2a2a3e';ctx.beginPath();ctx.moveTo(0,y0+90);ctx.quadraticCurveTo(W/2,y0-30,W,y0+90);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();
  period(cx*0.15,360,(x)=>{line(x,y0+40,x+40,y0-120,8,'#555');for(let i=0;i<3;i++)circ(x+34+i*8,y0-124,6,'#fff6c0');glow(x+42,y0-124,60,'rgba(255,250,200,');});
  for(let r=0;r<6;r++)for(let i=0;i<40;i++){const x=((i*31+r*13-cx*0.2)%(W+40)+W+40)%(W+40)-20;circ(x,y0+104+r*20+Math.sin(t*6+i+r)*3,6,lights[(i+r)%lights.length]);}
  ctx.fillStyle='#2f8a46';ctx.fillRect(0,y0+232,W,H);for(let i=0;i<8;i++){ctx.fillStyle=i%2?'#2f8a46':'#3a9a52';ctx.fillRect(((i*120-cx*0.5)%(W+120)+W+120)%(W+120)-60,y0+232,60,H);}};}
function bgDisco(cx,cy,t){sky('#1a0b2e','#3a1458','#7b2cbf');for(let i=0;i<8;i++){ctx.save();ctx.translate(W/2,0);ctx.rotate(Math.sin(t+i)*0.6);ctx.globalAlpha=0.15;poly([[-20,0],[20,0],[120,H],[-120,H]],['#ff4fa3','#3a86ff','#ffd23f','#06d6a0'][i%4]);ctx.restore();}ctx.globalAlpha=1;
  const gx=W/2,gy=80;circ(gx,gy,40,'#ccc');for(let i=0;i<20;i++){const a=i*TAU/20+t;circ(gx+Math.cos(a)*28,gy+Math.sin(a)*28,5,(i%3)?'#fff':'#bfe8ff');}line(gx,0,gx,40,3,'#888');
  period(cx*0.3,140,(x,k)=>{rr(x,430-cy*0.2,120,30,6);ctx.fillStyle=['#ff4fa3','#3a86ff','#ffd23f','#06d6a0'][(k+Math.floor(t*3))&3];ctx.fill();});}
const CHARS={};
const TH={
  training:{bg:bgLegend('#1d3557','#355f9a','#5c86c4',['#fff','#f5c518','#3a86ff']),pit:['#1f5a2e','#2f8a46'],music:'legend',arch:'#f5c518',topStyle:'grass',body:'#5b4a3a',deep:'#4a3b2e',block:'kit',ow:'board',boardCol:'#f5c518',mp:'#f5c518'},
  disco:{bg:bgDisco,pit:['#1a0b2e','#3a1458'],music:'dazzle',arch:'#ff4fa3',topStyle:'metal',top:'#7b2cbf',body:'#3a1458',deep:'#2a0e40',block:'kit',ow:'grate',mp:'#ff4fa3',cr:'#5a2a7a',dark:1,mpStyle:'balloon'},
  street7:{bg:bgLegend('#ff8c42','#ffb36b','#ffd6a0',['#e63946','#fff','#f5c518']),pit:['#41464d','#5b6068'],music:'legend',arch:'#e63946',topStyle:'tarmac',body:'#8d8478',deep:'#7a7266',block:'brick',ow:'bar',barCol:'#f5c518',mp:'#e63946',spike:'spike'},
  final7:{bg:bgLegend('#0b0b1e','#1d1d3e','#3a3a6e',['#f5c518','#7b2cbf','#fff','#ff4fa3']),pit:['#1f5a2e','#2f8a46'],music:'legend',arch:'#f5c518',topStyle:'grass',body:'#4a3b2e',deep:'#3a2e24',block:'kit',ow:'board',boardCol:'#7b2cbf',mp:'#f5c518',dark:1}
};
const SONGS={
  legend:{bpm:146,spb:8,wave:'p25',vol:0.15,bass:'bounce',drum:'pop',ch:'C G Am F C G F G',mel:['G4 . C5 . E5 . G5 .','G5 - D5 - B4 . . .','A4 . C5 . E5 . A5 .','A5 - F5 - C5 . . .','C5 . E5 . G5 . C6 .','B5 . G5 . D5 . B4 .','A4 . C5 . F5 . A5 .','G5 - - - G4 . . .']},
  dazzle:{bpm:124,spb:8,wave:'square',vol:0.07,bass:'drive',drum:'pop',ch:'Am Am F G',mel:['A4 . A4 . C5 . A4 .','E5 . D5 . C5 . . .','F4 . A4 . C5 . F5 .','G5 - - - D5 - B4 -']}
};
const EN={
  rival:{beh:'walker',w:30,h:52,speed:70,draw(e,t){drawKid(e.x+e.w/2,e.y+e.h,e.dir,'run',t,{hair:'#ff4fa3',hair2:'#ff9fd0',skin:'#f2c29c',shirt:'#7b2cbf',stripe:null,shorts:'#1b1b1b',socks:'#7b2cbf',boots:'#ffd23f',style:'spiky',num:'99'},{s:0.62});}},
  blimp:{beh:'flyer',w:48,h:24,draw(e,t){const cx=e.x+e.w/2,y=e.y+e.h/2;ell(cx,y,26,12,'#7b2cbf');ctx.beginPath();ctx.ellipse(cx,y,26,12,0,0,TAU);stroke(2);text('DD',cx,y+1,10,'#ffd23f','center',null);poly([[cx-e.dir*26,y],[cx-e.dir*36,y-8],[cx-e.dir*36,y+8]],'#7b2cbf',1.5);}},
  glitter:{beh:'bouncer',w:30,h:30,draw(e,t){const cx=e.x+e.w/2,y=e.y+e.h/2;glow(cx,y,24,'rgba(255,79,163,');circ(cx,y,14,'#ff4fa3');ctx.beginPath();ctx.arc(cx,y,14,0,TAU);stroke(2);for(let i=0;i<4;i++)star4(cx+Math.cos(t*4+i)*10,y+Math.sin(t*4+i)*10,4,'#fff');eyes(cx,y-2,3,e.dir,1);}},
  ballR:{beh:'roller',w:30,h:30,speed:140,draw(e,t){drawBall(e.x+e.w/2,e.y+e.h/2,15,e.a||0,true);eyes(e.x+e.w/2,e.y+e.h/2-2,3.4,e.dir,1);}},
  fanT:{beh:'thrower',w:30,h:52,shot:'confettiBomb',draw(e,t){drawKid(e.x+e.w/2,e.y+e.h,e.dir,e.thr>0?'cheer':'idle',t,{hair:'#ffd23f',hair2:'#fff0a0',skin:'#f3c4a0',shirt:'#ff4fa3',stripe:null,shorts:'#7b2cbf',socks:'#ff4fa3',boots:'#111',style:'curly'},{s:0.62});}},
  defender:{beh:'charger',w:40,h:60,speed:62,draw(e,t){drawKid(e.x+e.w/2,e.y+e.h,e.dir,e.chg>0?'run':'idle',t,{hair:'#222',hair2:'#444',skin:'#c98a62',shirt:'#3a3a3a',stripe:null,shorts:'#111',socks:'#3a3a3a',boots:'#111',style:'bald',shades:1,num:'5'},{s:0.78});}}
};
const SHOTS={confettiBomb:{splat:'#ff4fa3',draw(s){circ(s.x,s.y,s.r,'#ff4fa3');ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,TAU);stroke(2);star4(s.x,s.y,5,'#fff');}},
  star7:{draw(s){glow(s.x,s.y,s.r*2,s.friendly?'rgba(124,252,124,':'rgba(255,79,163,');star5(s.x,s.y,s.r,s.friendly?'#7cfc7c':'#ff4fa3');if(s.reflect&&!s.friendly){ctx.beginPath();ctx.arc(s.x,s.y,s.r+5,0,TAU);stroke(2,'rgba(124,252,124,.8)');}}}};
const BOSS={
  robo:{type:'keeper',name:'Robo-Keeper 99',line:"DAZZLE. DYNAMO. SAYS. NO. GOALS.",
    draw(b,t){const cx=b.x+b.w/2,y=b.y;rr(cx-24,y,48,50,10);ctx.fillStyle='#7b2cbf';ctx.fill();stroke(2.5);rr(cx-16,y+8,32,14,4);ctx.fillStyle='#111';ctx.fill();circ(cx-7,y+15,3,'#ff4fa3');circ(cx+7,y+15,3,'#ff4fa3');text('99',cx,y+36,14,'#ffd23f','center',O,3);circ(cx-30,y+20,10,'#ffd23f');ctx.beginPath();ctx.arc(cx-30,y+20,10,0,TAU);stroke(2);}},
  balls:{type:'splitter',name:'The Glitterballs',line:"Shiny! Sparkly! SPLITTY!",
    ball(q,t){ctx.beginPath();ctx.arc(0,0,q.r,0,TAU);ctx.fillStyle='#c0c0d0';ctx.fill();stroke(3);ctx.save();ctx.clip();for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){ctx.fillStyle=((i+j+Math.floor(t*4))%3)?'#e8e8f8':'#ff9fd0';ctx.fillRect(i*q.r*0.25-q.r*0.1,j*q.r*0.25-q.r*0.1,q.r*0.2,q.r*0.2);}ctx.restore();}},
  bruno:{type:'charger',name:'Bruno the Bodyguard',line:"Mr Dynamo is NOT taking visitors. Especially SMALL ones.",w:90,h:120,shot:'rock',
    draw(b,t){drawKid(b.x+b.w/2,b.fy,b.f,b.st==='charge'?'run':'idle',t,{hair:'#222',hair2:'#444',skin:'#c98a62',shirt:'#3a3a3a',stripe:null,shorts:'#111',socks:'#3a3a3a',boots:'#111',style:'bald',shades:1,num:'5'},{s:1.75});}}
};
const FINAL={type:'cannoneer',name:'Dazzle Dynamo',line:"Mascots are for WINNERS, and I'm the BIGGEST winner! This little one is MY lucky charm now!",hp:8,helper:'seven',hp2:5,w:80,h:110,shot:'star7',
  draw(b,t){drawKid(b.x+b.w/2,b.y+b.h,b.f,b.st==='fire'?'kick':'idle',t,LOOK.dazzle,{s:1.4});},
  phaseLines:{rage:"Nobody upstages DAZZLE DYNAMO! Into the trophy cabinet, mascot!",reggie:"MASE! Shiny man is MEAN!",mason:"He's not your lucky charm. He's my BROTHER!",hug:"Every legend needs a team, Reg. You're mine.",
    helperIntro:"Captain Seven here! No. 7 helps No. 7! Catch, Mason!",shock:"C-CAPTAIN SEVEN?! But you're my... my HERO!",go:"Seven! Pass me those heart balls!"}};
const intro={bg:'training',music:'legend',cast:{seven:{x:0.55,f:-1},mason:{x:0.25,f:1},reggie:{x:0.36,f:1},dazzle:{x:1.3,f:-1}},steps:[
  {title:'Secret World: The Legends Cup',sub:'You found all the toys!',d:3},
  {narr:"A golden envelope arrives. It's an invitation to the Legends Cup!"},
  {say:['seven',"Mason! I've seen your goals. Top bins, every time! Will you be my mascot today?"]},
  {say:['mason',"Captain SEVEN?! YES! I mean... yes please!"]},
  {say:['reggie',"Me too! Me mascot! I No. 7 too!"]},
  {say:['seven',"Two No. 7s! SEVEN-TASTIC!"],sfx:'cheer'},
  {move:['dazzle',0.75,'g',1.2],sfx:'whoosh'},
  {say:['dazzle',"Ugh. Captain Seven and his little fan club. Mascots are for WINNERS. I'll take THIS one!"]},
  {carry:['reggie','dazzle'],sfx:'whoosh',d:0.3},
  {move:['dazzle',1.3,'g',1.2]},
  {say:['seven',"Dazzle Dynamo! That show-off! Mason - let's get your brother back. Together."]},
  {say:['mason',"Seven times now. SEVEN. ...At least it's a lucky number."]}
]};
const outro={bg:'final7',music:'legend',cast:{seven:{x:0.62,f:-1},mason:{x:0.3,f:1},reggie:{x:0.4,f:1},dazzle:{x:0.85,f:-1,mood:'sad'}},steps:[
  {say:['dazzle',"I... I just wanted everyone to cheer for ME for once."]},
  {say:['reggie',"I cheer for you! YAAAY shiny man!"],sfx:'cheer'},
  {say:['dazzle',"...Really? Nobody's ever... sniff."],fx:'hearts'},
  {say:['seven',"Mason. Number 7 to Number 7. This is for you."]},
  {narr:"Captain Seven hands Mason a shining GOLDEN No. 7 kit."},
  {say:['seven',"Not because you score great goals. Because you never, ever give up on your brother. That's what a legend is."]},
  {say:['mason',"...Thanks, Captain. I'll wear it every day."]},
  {say:['reggie',"Me want gold one TOO!"],sfx:'giggle'},
  {title:'Legends Cup won!',sub:'Golden 7 kit unlocked in the Shop',d:3}
]};
MBR.registerWorld({
  id:'legends',order:7,secret:true,name:'Legends Cup',color:'#f5c518',reward:'gold7',
  carrier:'dazzle',helper:'seven',
  toys:['ball','teddy','car','dummy'],
  themes:TH,songs:SONGS,enemies:EN,shots:SHOTS,chars:CHARS,
  carry:{dazzle:{ground:true,rx:0,ry:-62,rpose:'sit',sfx:'whoosh'}},
  roles:{walker:['rival'],flyer:['blimp'],bouncer:['glitter'],roller:['ballR'],thrower:['fanT'],charger:['defender'],hopper:['glitter']},
  mix:{crumble:1.5,urchins:1.2,wall:1.5,conveyor:1,fire:1},
  levels:[
    {name:'Legends Training Ground',theme:'training',boss:'robo',mix:{gauntlet:3,highroad:3}},
    {name:"Dazzle's Disco Dome",theme:'disco',boss:'balls',mix:{spring:3,mover:3,crumble:2}},
    {name:'Showboat Street',theme:'street7',boss:'bruno',mix:{gauntlet:3,wall:2.5,boxes:2.5}},
    {name:'Legends Stadium Final',theme:'final7',boss:null,mix:{gap:3.5,crumble:2.5,wall:2.5,gauntlet:3,mover:3}}
  ],
  bosses:BOSS,final:FINAL,
  levelLines:[
    ["Mase! Shiny man run FAST!","Keep up, little fanboy! Ha!"],
    ["Disco! I dancing!","Welcome to MY disco! Everyone loves me!"],
    ["Big street! Big crowd!","Look at me! LOOK AT ME!"],
    ["Big stadium! BIGGEST!","The final! Where Dazzle Dynamo becomes a LEGEND!"]
  ],
  winLines:[
    ["My Robo-Keeper?! Rubbish!","GOAL! Robot sad!"],
    ["Who broke my glitterballs?!","Sparkly!"],
    ["Bruno! You're supposed to be SCARY!","Big man go sleepy!"],
    ["",""]
  ],
  nextLines:["What a goal!","Disco's over!","Nearly at the final!","Reggie's safe!"],
  helperLines:["Captain Seven here! Take this, Mason!","Keep your eyes on the ball - and your brother!","SEVEN-TASTIC running!","Top bins, Mason. Always top bins."],
  preBoss:["This is your moment, Mason!","Legends never give up!","I'm right behind you!"],
  story:{intro,outro}
});
})();
