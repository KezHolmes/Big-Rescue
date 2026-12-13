/* =========================================================
   MASON'S BIG RESCUE  -  core.js
   Shared utilities, save data, audio, music and character art.
   ========================================================= */
'use strict';
const cv=document.getElementById('c'), ctx=cv.getContext('2d');
const FONT='Fredoka,"Arial Rounded MT Bold","Trebuchet MS",system-ui,sans-serif';
const T=48, ROWS=14, PI=Math.PI, TAU=PI*2, STEP=1/120, O='#2a1a3a';
let W=960,H=540,SC=1,DPR=1;
const isTouch=('ontouchstart' in window)||navigator.maxTouchPoints>0;
let showPad=isTouch;
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, rnd=(a,b)=>a+Math.random()*(b-a);
const ease=t=>{t=clamp(t,0,1);return 1-Math.pow(1-t,3);};
const backOut=t=>{t=clamp(t,0,1)-1;return 1+2.70158*t*t*t+1.70158*t*t;};
function vib(p){try{if(navigator.vibrate)navigator.vibrate(p);}catch(e){}}
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}

/* ---------- save data ---------- */
const KEY='masonBigRescue.v2';
const DEF=()=>({lives:5,shells:0,stars:0,xp:0,lvl:1,mode:'normal',sound:true,player:'mason',kit:'home',
  owned:{kit_home:1},up:{},done:{},toys:{},cp:null,seen:{},stickers:{},goals:{},remix:{},rebirth:0,archie:false,
  stats:{enemies:0,goals:0,topbins:0,tasks:0,shellsAll:0,bosses:0,nohit:0},legends:{}});
let S=DEF();
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&typeof s==='object'){S=Object.assign(DEF(),s);S.stats=Object.assign(DEF().stats,s.stats||{});}}catch(e){}
let savedToast=0;
function save(show){try{localStorage.setItem(KEY,JSON.stringify(S));if(show)savedToast=2;}catch(e){}}

/* =========================================================
   AUDIO (synthesised)
   ========================================================= */
let AC=null,master,musicBus,leadBus,sfxBus,NB=null,PW25=null,PW12=null,mute=false,pendingSong=null;
function audioInit(){
  if(AC){if(AC.state==='suspended')AC.resume().catch(()=>{});return;}
  try{
    AC=new (window.AudioContext||window.webkitAudioContext)();
    master=AC.createGain();master.gain.value=S.sound?0.9:0;master.connect(AC.destination);
    musicBus=AC.createGain();musicBus.gain.value=0.3;musicBus.connect(master);
    leadBus=AC.createGain();leadBus.connect(musicBus);
    const dl=AC.createDelay();dl.delayTime.value=0.21;const fb=AC.createGain();fb.gain.value=0.25;const wet=AC.createGain();wet.gain.value=0.22;
    leadBus.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(musicBus);
    sfxBus=AC.createGain();sfxBus.gain.value=0.7;sfxBus.connect(master);
    NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    PW25=pulse(0.25);PW12=pulse(0.125);
    if(AC.state==='suspended')AC.resume().catch(()=>{});
    if(pendingSong){const p=pendingSong;pendingSong=null;playMusic(p);}
  }catch(e){AC=null;}
}
function pulse(d){const n=32,re=new Float32Array(n),im=new Float32Array(n);for(let i=1;i<n;i++)re[i]=2/(i*PI)*Math.sin(i*PI*d);return AC.createPeriodicWave(re,im);}
function setSound(on){S.sound=on;save();if(master)master.gain.value=on?0.9:0;}
function osc(type){const o=AC.createOscillator();if(type==='p25')o.setPeriodicWave(PW25);else if(type==='p12')o.setPeriodicWave(PW12);else o.type=type;return o;}
function tone(f,t,d,type,v,slide,bus){
  if(!AC||mute)return;
  const o=osc(type),g=AC.createGain();
  o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+0.008);g.gain.exponentialRampToValueAtTime(0.0001,t+d);
  o.connect(g);g.connect(bus||sfxBus);o.start(t);o.stop(t+d+0.05);
}
function noise(t,d,v,freq,ft,att,bus){
  if(!AC||mute)return;
  const s=AC.createBufferSource();s.buffer=NB;const f=AC.createBiquadFilter();f.type=ft||'highpass';f.frequency.value=freq;
  const g=AC.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+(att||0.005));g.gain.exponentialRampToValueAtTime(0.0001,t+d);
  s.connect(f);f.connect(g);g.connect(bus||sfxBus);s.start(t);s.stop(t+d+0.05);
}
const now=()=>AC?AC.currentTime+0.01:0;
function seq(notes,step,type,v,len){if(!AC)return;const t=now();notes.forEach((f,i)=>{if(f)tone(f,t+i*step,len||step*1.1,type,v);});}
const SFX={
  jump(){const t=now();tone(320,t,0.15,'p25',0.12,640);},
  djump(){const t=now();tone(520,t,0.16,'p25',0.11,1250);tone(1040,t+0.05,0.12,'sine',0.08,1800);},
  wall(){const t=now();tone(400,t,0.12,'p25',0.1,900);noise(t,0.05,0.12,3000);},
  kick(){const t=now();noise(t,0.08,0.4,900,'lowpass');tone(170,t,0.12,'triangle',0.45,70);},
  shell(){const t=now();tone(1319,t,0.07,'p25',0.08);tone(1976,t+0.06,0.2,'p25',0.08);},
  bump(){const t=now();tone(150,t,0.12,'triangle',0.4,90);},
  power(){seq([523,659,784,1047,1319,1568,2093],0.05,'p25',0.1);},
  oneup(){seq([784,1047,1319,1047,1175,1568],0.08,'p25',0.1);},
  stomp(){const t=now();tone(620,t,0.13,'square',0.1,150);noise(t,0.06,0.15,2000);},
  boing(){const t=now();tone(170,t,0.4,'sine',0.4,760);tone(340,t,0.25,'triangle',0.1,900);},
  hurt(){const t=now();tone(560,t,0.3,'sawtooth',0.1,140);},
  die(){const t=now();[523,494,466,440].forEach((f,i)=>tone(f,t+i*0.2,0.18,'p25',0.11));tone(415,t+0.85,0.7,'p25',0.11,207);},
  check(){seq([1047,1319,1568,2093],0.07,'triangle',0.22,0.22);},
  squawk(){const t=now();tone(1150,t,0.16,'sawtooth',0.09,620);tone(1300,t+0.18,0.26,'sawtooth',0.09,480);noise(t,0.4,0.05,2600,'bandpass');},
  giggle(){const t=now();for(let i=0;i<6;i++)tone(900+(i%2)*260+i*40,t+i*0.08,0.07,'sine',0.2,1200+i*50);},
  goal(){const t=now();tone(2900,t,0.16,'sine',0.12);tone(2900,t+0.22,0.55,'sine',0.12);noise(t+0.1,2.6,0.28,1100,'bandpass',0.4);[523,659,784,1047].forEach((f,i)=>tone(f,t+0.9+i*0.12,0.18,'p25',0.1));tone(1319,t+1.4,0.7,'p25',0.1);tone(1047,t+1.4,0.7,'triangle',0.15);},
  cheer(){const t=now();noise(t,1.5,0.25,1100,'bandpass',0.25);tone(2900,t,0.3,'sine',0.1);},
  toy(){seq([1568,2093,2637,3136,2637,3136],0.06,'sine',0.13,0.12);},
  talk(){const t=now();tone(480+Math.random()*260,t,0.045,'square',0.03);},
  tap(){const t=now();tone(700,t,0.07,'triangle',0.18,900);},
  thud(){const t=now();tone(220,t,0.06,'triangle',0.15,120);},
  tink(){const t=now();tone(1800,t,0.08,'square',0.06,1500);},
  splash(){const t=now();noise(t,0.6,0.3,700,'lowpass',0.02);},
  clear(){seq([523,659,784,1047,0,784,1047,1047],0.11,'p25',0.11,0.16);},
  over(){seq([392,370,349,330,0,0,262],0.25,'p25',0.1,0.3);},
  go(){const t=now();tone(784,t,0.12,'p25',0.12);tone(1047,t+0.13,0.3,'p25',0.12);},
  locked(){const t=now();tone(300,t,0.1,'square',0.07);tone(250,t+0.12,0.15,'square',0.07);},
  pop(){const t=now();tone(400,t,0.1,'sine',0.25,900);},
  crack(){const t=now();noise(t,0.22,0.22,1500,'bandpass');},
  rumble(){const t=now();noise(t,0.9,0.35,140,'lowpass',0.08);tone(62,t,0.9,'sawtooth',0.1,40);},
  crash(){const t=now();noise(t,0.45,0.45,320,'lowpass');tone(95,t,0.35,'square',0.14,40);},
  bossHit(){const t=now();tone(320,t,0.14,'square',0.14,110);noise(t,0.14,0.3,1300);},
  bossDown(){const t=now();for(let i=0;i<6;i++)noise(t+i*0.14,0.3,0.35,380,'lowpass');seq([0,0,0,0,0,0,523,659,784,1047,1319],0.1,'p25',0.1,0.14);},
  roar(){const t=now();tone(170,t,0.8,'sawtooth',0.16,90);noise(t,0.8,0.22,500,'lowpass',0.05);},
  sting(){const t=now();tone(900,t,0.15,'sawtooth',0.08,1500);},
  heart(){seq([880,1175,1397,1760],0.05,'sine',0.14,0.1);},
  fire(){const t=now();noise(t,0.5,0.25,900,'bandpass',0.05);},
  boom(){const t=now();noise(t,0.5,0.5,200,'lowpass');tone(80,t,0.4,'square',0.15,40);},
  levelup(){seq([523,659,784,1047,784,1047,1319,1568],0.07,'p25',0.11,0.12);},
  buy(){seq([1047,1319,1568],0.06,'triangle',0.2,0.12);},
  swim(){const t=now();noise(t,0.15,0.12,600,'lowpass');},
  horn(){const t=now();tone(330,t,0.3,'square',0.08);tone(415,t,0.3,'square',0.06);},
  whoosh(){const t=now();noise(t,0.4,0.18,1800,'bandpass',0.1);}
};

/* ----- music ----- */
const NOTE={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function mf(n){const m=/^([A-G])([#b]?)(\d)$/.exec(n);if(!m)return 0;const s=NOTE[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0);return 440*Math.pow(2,(12*(+m[3]+1)+s-69)/12);}
const midf=m=>440*Math.pow(2,(m-69)/12);
const ROOT={C:0,'C#':1,Db:1,D:2,Eb:3,E:4,F:5,'F#':6,G:7,Ab:8,A:9,Bb:10,B:11};
function chord(n){const m=/^([A-G][#b]?)(m?)/.exec(n);const r=ROOT[m[1]];return [r,r+(m[2]?3:4),r+7];}
const THEME_MEL=['G4 . C5 . E5 . G5 .','A5 - G5 . E5 . C5 .','D5 . E5 . F5 . A5 .','G5 - - - . . G4 .','G4 . C5 . E5 . G5 .','A5 - C6 . B5 . A5 .','G5 . E5 . D5 . E5 .','C5 - - - . . . .','E5 E5 . E5 F5 . G5 .','A5 G5 F5 E5 D5 . . .','F5 F5 . F5 G5 . A5 .','B5 A5 G5 F5 E5 . G4 .','C6 . G5 . A5 . E5 .','F5 . C5 . D5 . G4 .','C5 E5 G5 C6 B5 G5 A5 B5','C6 - - - . . . .'];
const BOSS_MEL=['A4 . A4 C5 . A4 E5 D5','C5 . C5 E5 . C5 G5 F5','E5 . E5 G#5 . E5 B5 A5','G#5 - E5 - B4 - G#4 -','A4 . A4 C5 . A4 E5 D5','F5 . F5 A5 . F5 C6 B5','A5 . G5 . F5 . E5 .','E5 - - - G#5 - B5 -'];
const SONGS={
  theme:{bpm:132,spb:8,wave:'p25',vol:0.16,bass:'bounce',drum:'pop',ch:'C F Dm G C F G C C G F G Am F G C',mel:THEME_MEL},
  hero:{bpm:168,spb:8,wave:'p25',vol:0.15,bass:'drive',drum:'boss',ch:'C F Dm G C F G C C G F G Am F G C',mel:THEME_MEL},
  boss:{bpm:176,spb:8,wave:'sawtooth',vol:0.09,bass:'drive',drum:'boss',ch:'Am C E E Am F Dm E',mel:BOSS_MEL},
  finale:{bpm:192,spb:8,wave:'sawtooth',vol:0.09,bass:'drive',drum:'boss',ch:'Am C E E Am F Dm E',mel:BOSS_MEL}
};
let song=null,stepI=0,nextT=0,tempo=1;
function prepSong(name){
  const s=SONGS[name]||SONGS.theme;const tok=s.mel.join(' ').trim().split(/\s+/);const ev=[];
  for(let i=0;i<tok.length;i++){const k=tok[i];if(k==='-'||k==='.')continue;let l=1;while(tok[i+l]==='-')l++;ev[i]={f:mf(k),l};}
  return Object.assign({},s,{name,ev,n:tok.length,chs:s.ch.split(' ').map(chord)});
}
function playMusic(name){if(!AC){pendingSong=name;return;}if(song&&song.name===name)return;song=prepSong(name);stepI=0;nextT=AC.currentTime+0.08;}
function stopMusic(){song=null;pendingSong=null;}
function tickMusic(){
  if(!AC||!song)return;
  const sd=60/song.bpm/2/tempo;
  if(nextT<AC.currentTime-0.25)nextT=AC.currentTime+0.03;
  while(nextT<AC.currentTime+0.15){playStep(stepI%song.n,nextT,sd);stepI++;nextT+=sd;}
}
function lead(f,t,d,s){
  if(mute)return;
  const o=osc(s.wave),g=AC.createGain();o.frequency.value=f;
  if(s.vib){const lf=AC.createOscillator(),lg=AC.createGain();lf.frequency.value=5.5;lg.gain.value=f*0.006;lf.connect(lg);lg.connect(o.frequency);lf.start(t);lf.stop(t+d+0.12);}
  const v=s.vol;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+0.012);g.gain.linearRampToValueAtTime(v*0.55,t+d);g.gain.exponentialRampToValueAtTime(0.0001,t+d+0.07);
  o.connect(g);let out=g;if(s.wave==='sawtooth'){const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=2200;g.connect(fl);out=fl;}
  out.connect(leadBus);o.start(t);o.stop(t+d+0.1);
}
const kickD=t=>tone(150,t,0.16,'sine',0.55,45,musicBus);
const snareD=(t,v)=>noise(t,0.1,v,1800,'bandpass',0.003,musicBus);
const hatD=(t,v)=>noise(t,0.035,v,7000,'highpass',0.002,musicBus);
function playStep(i,t,sd){
  const s=song,e=s.ev[i];
  if(e)lead(e.f,t,e.l*sd*0.9,s);
  const bar=Math.floor(i/s.spb)%s.chs.length,st=i%s.spb,c=s.chs[bar],B=n=>midf(36+n);
  if(s.bass==='bounce'){if(st===0||st===4)tone(B(c[0]),t,sd*1.7,'triangle',0.32,0,musicBus);if(st===2||st===6)tone(B(c[2]),t,sd*1.5,'triangle',0.26,0,musicBus);}
  else if(s.bass==='waltz'){if(st===0)tone(B(c[0]),t,sd*1.8,'triangle',0.34,0,musicBus);if(st===2||st===4){tone(midf(60+c[1]),t,sd*0.8,'triangle',0.07,0,musicBus);tone(midf(60+c[2]),t,sd*0.8,'triangle',0.07,0,musicBus);}}
  else tone(B(c[0])*(st%2?2:1),t,sd*0.85,'triangle',0.3,0,musicBus);
  if(s.drum==='pop'){if(st===0||st===4)kickD(t);if(st===2||st===6)snareD(t,0.12);if(st%2)hatD(t,0.04);}
  else if(s.drum==='waltz'){if(st===0)kickD(t);if(st===2||st===4)hatD(t,0.05);}
  else{if(st===0||st===3||st===4)kickD(t);if(st===2||st===6)snareD(t,0.16);hatD(t,0.035);}
}

/* =========================================================
   DRAWING HELPERS
   ========================================================= */
function rr(x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function circ(x,y,r,c){ctx.beginPath();ctx.arc(x,y,Math.max(0.1,r),0,TAU);ctx.fillStyle=c;ctx.fill();}
function ell(x,y,rx,ry,c,rot){ctx.beginPath();ctx.ellipse(x,y,Math.max(0.1,rx),Math.max(0.1,ry),rot||0,0,TAU);ctx.fillStyle=c;ctx.fill();}
function line(x1,y1,x2,y2,w,c){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.lineWidth=w;ctx.strokeStyle=c;ctx.lineCap='round';ctx.stroke();}
function stroke(w,c){ctx.lineWidth=w||2;ctx.strokeStyle=c||O;ctx.stroke();}
function poly(pts,c,sw){ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=c;ctx.fill();if(sw)stroke(sw);}
function text(s,x,y,size,col,align,outline,ow){
  ctx.font=`700 ${size}px ${FONT}`;ctx.textAlign=align||'center';ctx.textBaseline='middle';
  if(outline!==null){ctx.lineJoin='round';ctx.lineWidth=ow||Math.max(3,size*0.18);ctx.strokeStyle=outline||O;ctx.strokeText(s,x,y);}
  ctx.fillStyle=col||'#fff';ctx.fillText(s,x,y);
}
function star4(x,y,r,c){ctx.beginPath();ctx.moveTo(x,y-r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.quadraticCurveTo(x,y,x,y+r);ctx.quadraticCurveTo(x,y,x-r,y);ctx.quadraticCurveTo(x,y,x,y-r);ctx.fillStyle=c;ctx.fill();}
function star5(x,y,r,c){ctx.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,rr2=i%2?r*0.45:r;ctx.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2);}ctx.closePath();ctx.fillStyle=c;ctx.fill();stroke(2);}
function heart(x,y,s,c){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(0,8);ctx.bezierCurveTo(-15,-2,-8,-15,0,-6);ctx.bezierCurveTo(8,-15,15,-2,0,8);ctx.closePath();ctx.fillStyle=c;ctx.fill();stroke(1.6);ctx.restore();}
function wrap(s,mw){const ws=s.split(' '),out=[];let cur='';for(const w of ws){const t=cur?cur+' '+w:w;if(ctx.measureText(t).width>mw&&cur){out.push(cur);cur=w;}else cur=t;}if(cur)out.push(cur);return out;}
function hsh(a,b){let h=(a*374761393+b*668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;}
function dizzy(x,y,t){for(let i=0;i<3;i++){const a=t*5+i*TAU/3;star4(x+Math.cos(a)*22,y+Math.sin(a)*7,7,'#ffd23f');}}
function glow(x,y,r,base){const g=ctx.createRadialGradient(x,y,2,x,y,r*(1+0.12*Math.sin(animT*5)));g.addColorStop(0,base+'.7)');g.addColorStop(1,base+'0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*1.2,0,TAU);ctx.fill();}
let animT=0;

/* ---------- people ---------- */
const KITS={
  home:{name:'Porthcawl Home',shirt:'#d62828',stripe:'#ffffff',shorts:'#1d2d5c',socks:'#d62828'},
  away:{name:'Porthcawl Away',shirt:'#7cc7f2',stripe:null,shorts:'#1d2d5c',socks:'#7cc7f2'},
  wales:{name:'Wales Red',shirt:'#c8102e',stripe:null,shorts:'#c8102e',socks:'#c8102e',trim:'#ffffff'},
  dragon:{name:'Dragon Kit',shirt:'#2f9e44',stripe:'#ffffff',shorts:'#ffffff',socks:'#2f9e44'},
  navy:{name:'Navy Kit',shirt:'#1d2a44',stripe:null,shorts:'#ffffff',socks:'#1d2a44',trim:'#ffd23f'},
  lion:{name:'Lion Kit',shirt:'#f08a24',stripe:'#ffd166',shorts:'#8a4b2a',socks:'#f08a24'},
  gold7:{name:'Golden 7',shirt:'#f5c518',stripe:null,shorts:'#ffffff',socks:'#f5c518',trim:'#ffffff'},
  rainbow:{name:'Rainbow',shirt:'#e63946',stripe:'#3a86ff',shorts:'#06d6a0',socks:'#ffd23f'}
};
const LOOK={
  mason:{hair:'#6b3f1f',hair2:'#94603a',skin:'#f5c9a6',boots:'#1b1b1b',style:'spiky',num:'7'},
  archie:{hair:'#e8c35a',hair2:'#f7dc8a',skin:'#f3c4a0',shirt:'#2f9e44',stripe:null,shorts:'#ffffff',socks:'#2f9e44',boots:'#1b1b1b',style:'curly'},
  mum:{hair:'#6b4226',hair2:'#8d5a36',skin:'#f3c7a6',shirt:'#2a9d8f',stripe:null,shorts:'#3b5b92',socks:'#3b5b92',boots:'#5a3a2a',style:'bob',lips:1},
  dad:{hair:'#1b1b1b',hair2:'#3a3a3a',skin:'#eec19c',shirt:'#1d2a44',stripe:null,shorts:'#1d2a44',socks:'#1d2a44',boots:'#111',style:'bald',beard:'#1b1b1b',uniform:1},
  seven:{hair:'#2b1d14',hair2:'#4a3626',skin:'#e7b58f',shirt:'#f5c518',stripe:null,shorts:'#ffffff',socks:'#f5c518',boots:'#ffffff',style:'swoop',num:'7'},
  dazzle:{hair:'#ff4fa3',hair2:'#ff9fd0',skin:'#f2c29c',shirt:'#7b2cbf',stripe:'#ffd23f',shorts:'#1b1b1b',socks:'#7b2cbf',boots:'#ffd23f',style:'spiky',shades:1,num:'99'}
};
function kitLook(base,kit){const k=KITS[kit]||KITS.home;return Object.assign({},base,{shirt:k.shirt,stripe:k.stripe,shorts:k.shorts,socks:k.socks,trim:k.trim});}
function head(lk,hx,hy,mood){
  if(lk.style==='bob'){ctx.fillStyle=lk.hair;ctx.beginPath();ctx.ellipse(hx-2,hy+4,17,18,0,0,TAU);ctx.fill();stroke(2);}
  circ(hx-5,hy+2,3.4,lk.skin);
  ctx.beginPath();ctx.arc(hx,hy,14,0,TAU);ctx.fillStyle=lk.skin;ctx.fill();stroke(2);
  if(lk.beard){ctx.beginPath();ctx.arc(hx+2,hy+2,13,0.05*PI,0.95*PI);ctx.lineTo(hx-8,hy+4);ctx.quadraticCurveTo(hx+3,hy+20,hx+14,hy+3);ctx.closePath();ctx.fillStyle=lk.beard;ctx.fill();}
  ctx.fillStyle=lk.hair;
  if(lk.style==='bald'){
    ctx.beginPath();ctx.arc(hx,hy,15,PI*0.75,PI*1.2);ctx.lineTo(hx-6,hy-9);ctx.lineTo(hx-11,hy+4);ctx.closePath();ctx.fill();stroke(1.6);
    ctx.beginPath();ctx.arc(hx,hy,15,PI*1.75,PI*1.92);ctx.lineTo(hx+11,hy-4);ctx.closePath();ctx.fill();
    ell(hx+1,hy-9,6,3,'rgba(255,255,255,.45)',-0.2);
  }else{
    ctx.beginPath();ctx.arc(hx,hy-1,15,PI*1.02,PI*1.98);
    ctx.lineTo(hx+15,hy-3);ctx.lineTo(hx+10,hy-7);ctx.lineTo(hx+7,hy-3);ctx.lineTo(hx+3,hy-8);ctx.lineTo(hx-2,hy-4);ctx.lineTo(hx-6,hy-8);ctx.lineTo(hx-11,hy-3);ctx.lineTo(hx-14,hy+5);ctx.closePath();ctx.fill();stroke(2);
    ctx.fillStyle=lk.hair;
    if(lk.style==='spiky'){ctx.beginPath();ctx.moveTo(hx-10,hy-11);ctx.lineTo(hx-8,hy-21);ctx.lineTo(hx-3,hy-14);ctx.lineTo(hx+1,hy-23);ctx.lineTo(hx+5,hy-14);ctx.lineTo(hx+12,hy-19);ctx.lineTo(hx+12,hy-9);ctx.closePath();ctx.fill();stroke(2);}
    else if(lk.style==='curly'){for(const[a,b,r]of[[-10,-12,6],[-3,-16,6],[5,-15,6],[11,-10,5],[-13,-4,5],[14,-4,4]]){ctx.beginPath();ctx.arc(hx+a,hy+b,r,0,TAU);ctx.fill();stroke(1.5);}}
    else if(lk.style==='swoop'){ctx.beginPath();ctx.moveTo(hx-12,hy-10);ctx.quadraticCurveTo(hx+2,hy-25,hx+18,hy-7);ctx.quadraticCurveTo(hx+6,hy-12,hx-4,hy-9);ctx.closePath();ctx.fill();stroke(2);}
    else if(lk.style==='bob'){ctx.beginPath();ctx.moveTo(hx-14,hy-6);ctx.quadraticCurveTo(hx+4,hy-22,hx+16,hy-4);ctx.quadraticCurveTo(hx+4,hy-9,hx-6,hy-6);ctx.closePath();ctx.fill();stroke(2);}
    ctx.beginPath();ctx.arc(hx-2,hy-6,9,PI*1.2,PI*1.5);stroke(2,lk.hair2);
  }
  if(mood==='dead'){
    line(hx+1,hy-2,hx+6,hy+3,2,O);line(hx+6,hy-2,hx+1,hy+3,2,O);line(hx+8,hy-2,hx+12,hy+3,2,O);line(hx+12,hy-2,hx+8,hy+3,2,O);
    circ(hx+7,hy+8,2.8,'#8b1e2d');return;
  }
  if(lk.shades){rr(hx,hy-3,14,6,2);ctx.fillStyle='#111';ctx.fill();line(hx-4,hy-1,hx,hy-1,2,'#111');}
  else{
    ell(hx+3,hy+1,3,3.8,'#fff');ell(hx+9.5,hy+1,2.6,3.6,'#fff');
    const pd=mood==='sad'?1:0;circ(hx+4,hy+1.6+pd,1.9,O);circ(hx+10.2,hy+1.6+pd,1.7,O);
    if(lk.lips){line(hx+1,hy-3,hx+3,hy-4.5,1.4,O);line(hx+11,hy-3,hx+12.5,hy-4,1.4,O);}
  }
  if(mood==='sad'){line(hx+1,hy-6,hx+5,hy-4.5,1.6,O);line(hx+8,hy-4.5,hx+12,hy-6,1.6,O);ctx.beginPath();ctx.arc(hx+7,hy+9,3.2,PI*1.15,PI*1.85);stroke(1.8);}
  else if(mood==='angry'){line(hx+1,hy-6,hx+5,hy-3.5,2,O);line(hx+8,hy-3.5,hx+12,hy-6,2,O);ctx.beginPath();ctx.arc(hx+7,hy+8,3,PI*1.1,PI*1.9);stroke(1.8);}
  else{
    if(!lk.lips&&!lk.shades){line(hx+1,hy-4.5,hx+5,hy-5,1.6,O);line(hx+8,hy-5,hx+11.5,hy-4.5,1.6,O);}
    if(mood==='cheer'||mood==='shock'){ctx.beginPath();if(mood==='shock')ctx.arc(hx+7,hy+7,3,0,TAU);else{ctx.arc(hx+7,hy+6,4,0,PI);ctx.closePath();}ctx.fillStyle='#8b1e2d';ctx.fill();}
    else{ctx.beginPath();ctx.arc(hx+7,hy+5,3.6,0.15*PI,0.85*PI);stroke(1.8,lk.lips?'#c2185b':O);}
  }
  if(!lk.beard)circ(hx+11,hy+6,2.6,'rgba(255,110,110,.45)');
}
function leg(hx,hy,f,lk,gold){
  const[fx,fy]=f;line(hx,hy,fx,fy,10.5,O);line(hx,hy,fx,fy,7.5,lk.uniform||lk.style==='bob'?lk.shorts:lk.skin);
  const mx=lerp(hx,fx,0.45),my=lerp(hy,fy,0.45);line(mx,my,fx,fy,8,lk.socks);
  ctx.beginPath();ctx.ellipse(fx+2.5,fy-1.5,6.5,4,0,0,TAU);ctx.fillStyle=gold?'#ffd23f':lk.boots;ctx.fill();stroke(1.5);
  if(gold)circ(fx+4,fy-3,1.2,'#fff');
}
function arm(sx,sy,h,lk){
  line(sx,sy,h[0],h[1],9,O);line(sx,sy,h[0],h[1],6,lk.skin);
  line(sx,sy,lerp(sx,h[0],lk.uniform||lk.style==='bob'?0.8:0.42),lerp(sy,h[1],lk.uniform||lk.style==='bob'?0.8:0.42),7.5,lk.shirt);
  if(lk.uniform){const mx=lerp(sx,h[0],0.72),my=lerp(sy,h[1],0.72);line(mx-2,my,mx+2,my,9,'#ffd23f');}
  ctx.beginPath();ctx.arc(h[0],h[1],3.8,0,TAU);ctx.fillStyle=lk.skin;ctx.fill();stroke(1.5);
}
function drawKid(x,y,f,pose,t,lk,o){
  o=o||{};const s=o.s||0.82;
  ctx.save();ctx.translate(x,y);ctx.scale(f*s*(o.sx||1),s*(o.sy||1));
  let sw=0,bob=0;
  if(pose==='run'){sw=Math.sin(t*18);bob=Math.abs(Math.cos(t*18))*2.5;}
  else if(pose==='idle'||pose==='talk')bob=Math.sin(t*3)*0.8;
  else if(pose==='cheer')bob=Math.abs(Math.sin(t*8))*10;
  ctx.translate(0,-bob);
  let fA,fB,hA,hB;
  switch(pose){
    case 'run':fA=[10*sw,-Math.max(0,sw)*7];fB=[-10*sw,-Math.max(0,-sw)*7];hA=[-9*sw+2,-30];hB=[9*sw-2,-30];break;
    case 'jump':fA=[8,-9];fB=[-6,-4];hA=[17,-52];hB=[-16,-49];break;
    case 'fall':fA=[6,-2];fB=[-7,-6];hA=[17,-47];hB=[-16,-45];break;
    case 'kick':fA=[19,-14];fB=[-5,0];hA=[-14,-40];hB=[11,-35];break;
    case 'cheer':fA=[6,0];fB=[-6,0];hA=[19,-66];hB=[-18,-66];break;
    case 'dead':fA=[8,-4];fB=[-8,-4];hA=[19,-64];hB=[-18,-64];break;
    case 'talk':fA=[5,0];fB=[-5,0];hA=[14+Math.sin(t*8)*3,-44];hB=[-8,-28];break;
    case 'swim':fA=[-14+Math.sin(t*10)*4,-24];fB=[-16-Math.sin(t*10)*4,-18];hA=[18,-44+Math.sin(t*10)*6];hB=[14,-36-Math.sin(t*10)*6];break;
    case 'salute':fA=[5,0];fB=[-5,0];hA=[10,-62];hB=[-8,-28];break;
    default:fA=[5,0];fB=[-5,0];hA=[8,-28];hB=[-8,-28];
  }
  arm(-3,-41,hB,lk);
  leg(-3,-20,fB,lk,o.gold);leg(3,-20,fA,lk,o.gold);
  rr(-11,-28,22,10,3);ctx.fillStyle=lk.shorts;ctx.fill();stroke(2);
  ctx.save();rr(-12,-46,24,21,6);ctx.fillStyle=lk.shirt;ctx.fill();ctx.clip();
  if(lk.stripe){ctx.fillStyle=lk.stripe;for(let i=-10;i<14;i+=8)ctx.fillRect(i,-46,4,21);}
  else if(lk.uniform){ctx.fillStyle='#ffd23f';for(let i=0;i<3;i++)circ(3,-41+i*6,1.4,'#ffd23f');ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-4,-46);ctx.lineTo(2,-38);ctx.lineTo(8,-46);ctx.fill();}
  else if(lk.style==='bob'){ctx.fillStyle='rgba(255,255,255,.25)';for(let i=-44;i<-26;i+=6)ctx.fillRect(-12,i,24,2);}
  else{ctx.fillStyle=lk.trim||'#fff';ctx.fillRect(-12,-46,24,3);}
  ctx.restore();rr(-12,-46,24,21,6);stroke(2);
  if(lk.num&&!o.nonum)text(lk.num,4,-35,lk.num.length>1?9:12,'#fff','center',O,2.5);
  arm(3,-41,hA,lk);
  head(lk,1,-58,o.mood||(pose==='dead'?'dead':pose==='cheer'?'cheer':'happy'));
  if(o.cap){ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(1,-72,16,6,0,0,TAU);ctx.fill();stroke(2);rr(-12,-74,26,6,2);ctx.fillStyle='#111';ctx.fill();circ(1,-74,2.5,'#ffd23f');}
  ctx.restore();
}

/* ---------- Reggie & Reggierilla ---------- */
function drawLion(x,y,s,t){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  for(let i=0;i<10;i++){const a=i*TAU/10+t;circ(Math.cos(a)*11,Math.sin(a)*11,6,'#f08a24');}
  circ(0,0,12,'#f08a24');circ(0,1,9,'#ffd166');
  circ(-3.5,-1,1.7,O);circ(3.5,-1,1.7,O);ell(0,3,2.6,1.8,'#8a4b2a');
  ctx.beginPath();ctx.arc(-1.5,4.5,1.8,0,PI);ctx.arc(1.5,4.5,1.8,0,PI);stroke(1.2);
  ctx.restore();
}
function blanket(hx,hy,t,dangle){
  ctx.save();ctx.translate(hx,hy);ctx.rotate(Math.sin(t*4)*0.25+(dangle?0:0.35));
  ctx.fillStyle='#fdfdfb';ctx.beginPath();ctx.moveTo(-3,0);ctx.quadraticCurveTo(-7,11,-5,23);ctx.quadraticCurveTo(5,27,15,22);ctx.quadraticCurveTo(13,10,4,0);ctx.closePath();ctx.fill();stroke(1.6,'#b9b9b9');
  drawLion(5,13,0.34,0);
  ctx.restore();
}
function drawReggie(x,y,t,pose,o){
  o=o||{};const s=o.s||1,skin='#f8d3b6',suit='#a6d8f5',hair='#b5481f';
  ctx.save();ctx.translate(x,y-(o.hop||0));ctx.scale((o.f||1)*s,s);
  const carried=pose==='carried',sit=pose==='sit',sw=Math.sin(t*3);
  const hl=carried?[-6,-47]:sit?[-13,-16]:pose==='cheer'?[-12,-46]:[-12,-20+sw*2];
  const hr=carried?[6,-47]:pose==='cheer'?[12,-46]:[13,-25+sw*3];
  if(carried&&!o.noBlanket)blanket(hr[0],hr[1],t,true);
  const k=Math.sin(t*7)*2;
  for(const[fx,fy]of carried?[[-5,-3+k],[6,-3-k]]:sit?[[-9,-3],[9,-3]]:[[-5,-3],[5,-3]]){ctx.beginPath();ctx.ellipse(fx,fy,5.5,4,0,0,TAU);ctx.fillStyle=suit;ctx.fill();stroke(1.6);}
  ctx.beginPath();ctx.ellipse(0,-15,11,12,0,0,TAU);ctx.fillStyle=suit;ctx.fill();stroke(2);
  ell(0,-13,6,6,'#d6effd');circ(0,-18,1,'#fff');circ(0,-13,1,'#fff');circ(0,-8,1,'#fff');
  for(const[h,sx]of[[hl,-7],[hr,7]]){line(sx,-22,h[0],h[1],8.5,O);line(sx,-22,h[0],h[1],6,suit);ctx.beginPath();ctx.arc(h[0],h[1],3.6,0,TAU);ctx.fillStyle=skin;ctx.fill();stroke(1.4);}
  const hy=-33;
  ctx.beginPath();ctx.arc(0,hy,12,0,TAU);ctx.fillStyle=skin;ctx.fill();stroke(2);
  ctx.fillStyle=hair;ctx.beginPath();ctx.arc(0,hy-1,12.5,PI*1.08,PI*1.92);ctx.quadraticCurveTo(5,hy-6,0,hy-5);ctx.quadraticCurveTo(-5,hy-7,-12,hy-3);ctx.closePath();ctx.fill();stroke(1.6);
  ctx.beginPath();ctx.moveTo(0,hy-12);ctx.bezierCurveTo(-3,hy-23,9,hy-23,6,hy-16);ctx.bezierCurveTo(5,hy-13,1,hy-15,3,hy-17);ctx.lineWidth=3;ctx.strokeStyle=hair;ctx.stroke();
  if(o.cry){line(-6,hy+1,-2,hy+1,2,O);line(2,hy+1,6,hy+1,2,O);circ(-5,hy+5+(t*30%8),1.6,'#7fd3ff');circ(5,hy+5+((t*30+4)%8),1.6,'#7fd3ff');ctx.beginPath();ctx.arc(0,hy+8,3,PI,0);stroke(1.8);}
  else{circ(-4,hy+1,2.2,O);circ(4,hy+1,2.2,O);circ(-3.3,hy+0.3,0.8,'#fff');circ(4.7,hy+0.3,0.8,'#fff');
    ctx.beginPath();ctx.arc(0,hy+5,3.4,0,PI);ctx.closePath();ctx.fillStyle='#c2185b';ctx.fill();}
  circ(-7.5,hy+5,2.5,'rgba(255,110,110,.5)');circ(7.5,hy+5,2.5,'rgba(255,110,110,.5)');
  if(o.hat==='pirate'){poly([[-14,hy-8],[14,hy-8],[8,hy-18],[-8,hy-18]],'#222',1.5);circ(0,hy-13,2,'#fff');}
  if(!carried&&!o.noBlanket)blanket(hr[0],hr[1],t,false);
  ctx.restore();
}
function drawRilla(x,y,t,f,o){
  o=o||{};const fur='#4a3b35',skin='#f8d3b6',hair='#b5481f';
  ctx.save();ctx.translate(x,y-(o.hop||0));ctx.scale(f*1.15*(o.s||1),1.15*(o.s||1));
  ctx.fillStyle='#fdfdfb';ctx.beginPath();ctx.moveTo(-18,-62);ctx.quadraticCurveTo(-44,-30+Math.sin(t*5)*4,-40,-6);ctx.lineTo(-8,-14);ctx.closePath();ctx.fill();stroke(1.6,'#b9b9b9');drawLion(-28,-24,0.45,0);
  ell(-12,-4,11,7,fur);ell(12,-4,11,7,fur);
  ctx.beginPath();ctx.ellipse(0,-34,30,30,0,0,TAU);ctx.fillStyle=fur;ctx.fill();stroke(2.5);
  ell(0,-30,18,20,'#8d6e63');
  const thr=o.throw||0,beat=o.beat?Math.sin(t*20)*6:0;
  line(-24,-50,-38,-14+beat,13,O);line(-24,-50,-38,-14+beat,10,fur);circ(-38,-12+beat,8,'#3b2f2a');
  const ax=thr?20:38,ay=thr?-92:-14-beat;line(24,-50,ax,ay,13,O);line(24,-50,ax,ay,10,fur);circ(ax,ay+2,8,'#3b2f2a');
  ctx.beginPath();ctx.arc(0,-74,22,0,TAU);ctx.fillStyle=fur;ctx.fill();stroke(2.5);
  ctx.beginPath();ctx.ellipse(0,-70,16,14,0,0,TAU);ctx.fillStyle=skin;ctx.fill();stroke(1.6);
  line(-12,-80,12,-80,4,'#3b2f2a');
  ctx.beginPath();ctx.moveTo(0,-95);ctx.bezierCurveTo(-4,-108,10,-108,7,-100);ctx.bezierCurveTo(6,-97,2,-99,4,-101);ctx.lineWidth=3.5;ctx.strokeStyle=hair;ctx.stroke();
  circ(-6,-72,2.6,O);circ(6,-72,2.6,O);circ(-5.2,-73,0.9,'#fff');circ(6.8,-73,0.9,'#fff');
  ctx.beginPath();ctx.arc(0,-65,5,0,PI);ctx.closePath();ctx.fillStyle='#c2185b';ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(-2,-65,4,3);
  circ(-10,-66,2.6,'rgba(255,110,110,.5)');circ(10,-66,2.6,'rgba(255,110,110,.5)');
  ctx.restore();
}

/* ---------- gulls & small critters ---------- */
function drawGull(x,y,f,t,o){
  o=o||{};const s=o.s||1,fly=!!o.fly,king=!!o.king&&!o.nocrown;
  ctx.save();ctx.translate(x,y);ctx.scale(f*s,s);ctx.lineJoin='round';
  const fl=fly?Math.sin(t*13):0;
  if(o.king){ctx.fillStyle='#c1121f';ctx.beginPath();ctx.moveTo(12,-16);ctx.quadraticCurveTo(-10,-4,-38,14+Math.sin(t*5)*3);ctx.lineTo(-26,20);ctx.quadraticCurveTo(-4,12,16,-6);ctx.closePath();ctx.fill();stroke(2);}
  ctx.save();ctx.translate(-2,-10);ctx.rotate(fly?(-0.6-fl*0.8):0.15);ell(-16,0,22,8,o.wing2||'#8f9ba7');ctx.restore();
  ctx.fillStyle='#eef2f5';ctx.beginPath();ctx.moveTo(-24,-6);ctx.lineTo(-45,-12);ctx.lineTo(-43,4);ctx.closePath();ctx.fill();stroke(2);
  ctx.fillStyle='#222';ctx.beginPath();ctx.moveTo(-40,-11);ctx.lineTo(-45,-12);ctx.lineTo(-43,4);ctx.lineTo(-39,2);ctx.closePath();ctx.fill();
  ctx.lineCap='round';
  if(!fly||o.carry){line(-5,14,-7,30,3.5,'#f2a58e');line(6,14,8,30,3.5,'#f2a58e');line(-7,30,-1,30,3,'#f2a58e');line(8,30,14,30,3,'#f2a58e');}
  else{line(-6,14,-18,22,3.5,'#f2a58e');line(3,15,-10,24,3.5,'#f2a58e');}
  ctx.beginPath();ctx.ellipse(0,0,30,19,0,0,TAU);ctx.fillStyle=o.body||'#fff';ctx.fill();stroke(2.5);
  if(o.num)text(o.num,2,3,18,'#fff','center',O,3);else ell(-6,-9,20,8,'#c3ccd4');
  ctx.beginPath();ctx.arc(24,-16,13,0,TAU);ctx.fillStyle='#fff';ctx.fill();stroke(2.5);
  ctx.fillStyle='#f7c531';ctx.beginPath();ctx.moveTo(33,-20);ctx.lineTo(52,-15);ctx.quadraticCurveTo(53,-11,48,-11);ctx.lineTo(33,-11);ctx.closePath();ctx.fill();stroke(2);
  circ(45,-12.5,2.2,'#e63946');
  circ(28,-19,3.8,o.angry?'#ffdede':'#fff');circ(29.2,-19,2,o.angry?'#c1121f':'#111');
  if(o.startled)line(22,-30,33,-29,3,O);else if(o.sad)line(22,-23,33,-27,3,O);else line(22,-26,33,-21.5,3,O);
  if(king){ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.moveTo(15,-26);ctx.lineTo(15,-40);ctx.lineTo(20,-33);ctx.lineTo(24,-43);ctx.lineTo(28,-33);ctx.lineTo(33,-40);ctx.lineTo(33,-26);ctx.closePath();ctx.fill();stroke(2);
    circ(24,-30,2.5,'#e63946');circ(18.5,-29.5,1.6,'#3a86ff');circ(29.5,-29.5,1.6,'#3a86ff');}
  if(o.hat==='pirate'){poly([[12,-26],[36,-26],[30,-40],[18,-40]],'#222',2);circ(24,-33,2.5,'#fff');}
  ctx.save();ctx.translate(-2,-6);ctx.rotate(fly?(-0.3-fl*1.0):0.05);
  ctx.beginPath();ctx.ellipse(-14,0,24,9,0,0,TAU);ctx.fillStyle=o.wing||'#a9b4be';ctx.fill();stroke(2);
  if(o.gloves){circ(-34,0,8,'#ff8c1a');ctx.beginPath();ctx.arc(-34,0,8,0,TAU);stroke(2);}else{ell(-33,0,7,6,'#222');circ(-34,-1,1.5,'#fff');}
  ctx.restore();
  ctx.restore();
}
function crabShape(t,dir,o){
  o=o||{};const w=Math.sin(t*14),body=o.col||'#ef6a2e',leg=o.leg||'#c4421a';ctx.lineCap='round';
  for(let i=0;i<3;i++){const yy=-8+i*3;line(-12,yy,-20-i*2,yy+6+(i%2?w:-w)*2,3,leg);line(12,yy,20+i*2,yy+6+(i%2?-w:w)*2,3,leg);}
  line(-5,-18,-6,-27,3,leg);line(5,-18,6,-27,3,leg);
  circ(-6,-28,4.2,o.angry?'#ffd6d6':'#fff');circ(6,-28,4.2,o.angry?'#ffd6d6':'#fff');circ(-5.5+dir,-28,2,o.angry?'#c1121f':O);circ(6.5+dir,-28,2,o.angry?'#c1121f':O);
  if(o.helmet){ctx.beginPath();ctx.arc(0,-31,7,PI,0);ctx.fillStyle='#cfd8dc';ctx.fill();stroke(1.2);ctx.fillStyle='#e63946';ctx.beginPath();ctx.moveTo(0,-38);ctx.quadraticCurveTo(-8,-46,-10,-40);ctx.quadraticCurveTo(-4,-40,0,-36);ctx.fill();}
  if(o.bandana){ctx.fillStyle='#e63946';ctx.beginPath();ctx.ellipse(0,-20,12,5,0,PI,0);ctx.fill();line(10,-20,16,-16,3,'#e63946');}
  ctx.beginPath();ctx.ellipse(0,-12,17,11,0,0,TAU);ctx.fillStyle=body;ctx.fill();stroke(2);
  ell(0,-16,10,4,'rgba(255,255,255,.3)');
  const sn=Math.abs(Math.sin(t*5))*0.5;
  for(const sd of[-1,1]){ctx.save();ctx.translate(sd*20,-18);ctx.rotate(-sd*0.3);ctx.fillStyle=body;
    ctx.beginPath();ctx.ellipse(0,-3-sn*3,6.5,3.6,0,0,TAU);ctx.fill();stroke(1.6);
    ctx.beginPath();ctx.ellipse(0,3+sn*3,6.5,3.2,0,0,TAU);ctx.fill();stroke(1.6);ctx.restore();}
  if(o.angry){line(-9,-14,-4,-12,1.8,O);line(9,-14,4,-12,1.8,O);}
  ctx.beginPath();ctx.arc(0,-10,3.5,0.2,PI-0.2);stroke(1.8);
}
function eyes(x,y,r,dx,angry){for(const sx of[-1,1]){circ(x+sx*r*1.1,y,r,'#fff');ctx.beginPath();ctx.arc(x+sx*r*1.1,y,r,0,TAU);stroke(1.5);circ(x+sx*r*1.1+(dx||0)*r*0.4,y+r*0.1,r*0.5,O);if(angry)line(x+sx*r*2,y-r*1.5,x+sx*r*0.3,y-r*0.9,Math.max(1.5,r*0.35),O);}}

/* ---------- items ---------- */
function drawShell(x,y,t,s){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle='#ffb4a2';ctx.beginPath();ctx.moveTo(0,10);ctx.lineTo(-13,-1);ctx.arc(0,-1,13,PI,0);ctx.closePath();ctx.fill();stroke(2);
  ctx.strokeStyle='#e5838f';ctx.lineWidth=1.4;for(let i=1;i<6;i++){const a=PI+i*PI/6;ctx.beginPath();ctx.moveTo(0,9);ctx.lineTo(Math.cos(a)*12,-1+Math.sin(a)*12);ctx.stroke();}
  rr(-5,7,10,5,2);ctx.fillStyle='#ffb4a2';ctx.fill();stroke(1.6);
  circ(-5,-6,2.2,'rgba(255,255,255,.8)');
  if(Math.sin(t*2)>0.93)star4(6,-8,6,'#fff');
  ctx.restore();
}
function drawBoot(x,y,s){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.moveTo(-8,-14);ctx.lineTo(2,-14);ctx.lineTo(3,-3);ctx.quadraticCurveTo(14,-3,15,4);ctx.lineTo(15,7);ctx.lineTo(-9,7);ctx.closePath();ctx.fill();stroke(2.2);
  ctx.fillStyle=O;for(const sx of[-6,0,6,11])ctx.fillRect(sx,7,2.5,3);
  line(-5,-8,1,-8,1.6,'#fff');line(-5,-4,2,-4,1.6,'#fff');circ(-4,-11,1.6,'rgba(255,255,255,.9)');
  ctx.restore();
}
function drawCake(x,y,s){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.beginPath();ctx.ellipse(0,3,15,7,0,0,TAU);ctx.fillStyle='#9a5b2c';ctx.fill();stroke(2);
  ctx.beginPath();ctx.ellipse(0,-1,15,7,0,0,TAU);ctx.fillStyle='#d8964f';ctx.fill();stroke(2);
  for(const[a,b]of[[-6,-2],[3,-3],[8,0],[-2,1],[5,2],[-9,0]])circ(a,b,1.6,'#3d1f12');
  for(const[a,b]of[[-3,-4],[6,-3],[0,2],[-8,-2]])circ(a,b,0.9,'#fff');
  ctx.restore();
}
const TOYN={dummy:"Reggie's dummy",teddy:"Reggie's teddy",rattle:"Reggie's rattle",duck:"Reggie's duck",car:"Reggie's car",blocks:"Reggie's blocks",dragon:"Reggie's dragon",boat:"Reggie's boat",sheep:"Reggie's sheep",tractor:"Reggie's tractor",lion:"Reggie's lion",ball:"Reggie's ball"};
function drawToy(k,x,y,s){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  switch(k){
    case 'dummy':ctx.beginPath();ctx.arc(0,-9,6,0,TAU);stroke(3.5,'#ff8fab');ctx.beginPath();ctx.ellipse(0,0,12,7,0,0,TAU);ctx.fillStyle='#ff8fab';ctx.fill();stroke(2);circ(0,0,3.5,'#fff');ctx.beginPath();ctx.ellipse(0,9,4,5,0,0,TAU);ctx.fillStyle='#f6e1b5';ctx.fill();stroke(1.5);break;
    case 'teddy':for(const sx of[-8,8]){ctx.beginPath();ctx.arc(sx,-8,5,0,TAU);ctx.fillStyle='#a86b3c';ctx.fill();stroke(1.8);}
      ctx.beginPath();ctx.arc(0,0,11,0,TAU);ctx.fillStyle='#b97a45';ctx.fill();stroke(2);ell(0,4,5,4,'#e8c39e');circ(-4,-2,1.6,O);circ(4,-2,1.6,O);circ(0,2.5,1.6,O);break;
    case 'rattle':line(0,4,0,15,5,O);line(0,4,0,15,3,'#7bdff2');ctx.beginPath();ctx.arc(0,-4,10,0,TAU);ctx.fillStyle='#ffd23f';ctx.fill();stroke(2);
      ctx.beginPath();ctx.arc(0,-4,10,-0.4,0.4);stroke(2.5,'#ff5d5d');circ(-3,-8,2,'rgba(255,255,255,.8)');break;
    case 'duck':ctx.beginPath();ctx.ellipse(-1,4,13,8,0,0,TAU);ctx.fillStyle='#ffd23f';ctx.fill();stroke(2);ctx.beginPath();ctx.arc(6,-6,7,0,TAU);ctx.fill();stroke(2);
      poly([[12,-7],[19,-5],[12,-3]],'#ff8c1a');circ(7,-8,1.5,O);break;
    case 'car':rr(-14,-4,28,10,4);ctx.fillStyle='#e63946';ctx.fill();stroke(2);rr(-7,-12,14,9,3);ctx.fillStyle='#ff8fab';ctx.fill();stroke(1.6);ctx.fillStyle='#bfe8ff';ctx.fillRect(-4,-10,8,5);
      for(const wx of[-8,8]){circ(wx,7,4.5,'#333');circ(wx,7,1.8,'#ccc');}break;
    case 'blocks':for(const[bx,by,c,l]of[[-13,-1,'#3a86ff','A'],[1,-1,'#06d6a0','B'],[-6,-14,'#ff7aa2','C']]){rr(bx,by,12,12,2);ctx.fillStyle=c;ctx.fill();stroke(1.6);text(l,bx+6,by+6.5,10,'#fff','center',null);}break;
    case 'dragon':ctx.beginPath();ctx.ellipse(0,2,12,8,0,0,TAU);ctx.fillStyle='#c8102e';ctx.fill();stroke(2);circ(9,-6,6,'#c8102e');ctx.beginPath();ctx.arc(9,-6,6,0,TAU);stroke(2);poly([[-6,-4],[-2,-14],[2,-4]],'#ffd23f',1.5);circ(11,-7,1.4,O);line(-12,4,-18,-2,3,'#c8102e');break;
    case 'boat':poly([[-15,0],[15,0],[10,8],[-10,8]],'#e63946',2);line(0,0,0,-16,2.5,O);poly([[1,-15],[12,-4],[1,-4]],'#fff',1.5);break;
    case 'sheep':for(const[a,b]of[[-7,-2],[0,-5],[7,-2],[-4,3],[4,3]])circ(a,b,6,'#fff');ctx.beginPath();ctx.arc(0,-1,9,0,TAU);stroke(1.5);ell(10,-2,5,4,'#333');line(-5,7,-5,12,2.5,'#333');line(5,7,5,12,2.5,'#333');break;
    case 'tractor':rr(-12,-8,18,12,3);ctx.fillStyle='#2f9e44';ctx.fill();stroke(2);rr(-6,-16,10,9,2);ctx.fillStyle='#bfe8ff';ctx.fill();stroke(1.5);circ(-8,6,7,'#333');circ(10,8,5,'#333');circ(-8,6,3,'#ffd23f');break;
    case 'lion':drawLion(0,0,0.9,0);break;
    case 'ball':drawBall(0,0,11,0,false);break;
  }
  ctx.restore();
}
function drawBall(x,y,r,a,gold){
  ctx.save();ctx.translate(x,y);ctx.rotate(a);
  ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fillStyle=gold?'#ffd23f':'#fff';ctx.fill();
  ctx.save();ctx.clip();ctx.fillStyle=gold?'#b8860b':'#222';
  const pent=(cx,cy,s)=>{ctx.beginPath();for(let i=0;i<5;i++){const an=i*TAU/5-PI/2;ctx.lineTo(cx+Math.cos(an)*s,cy+Math.sin(an)*s);}ctx.closePath();ctx.fill();};
  pent(0,0,r*0.38);for(let i=0;i<5;i++){const an=i*TAU/5+PI/2;pent(Math.cos(an)*r*0.95,Math.sin(an)*r*0.95,r*0.32);}
  ctx.restore();ctx.beginPath();ctx.arc(0,0,r,0,TAU);stroke(2);
  ctx.restore();
}
function broBall(x,y,r){ctx.beginPath();ctx.arc(x,y,r+6,0,TAU);ctx.fillStyle=`hsla(${(animT*400)%360},90%,65%,.35)`;ctx.fill();ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fillStyle=`hsl(${(animT*400)%360},90%,62%)`;ctx.fill();stroke(2.5);heart(x,y+1,0.9,'#fff');}

/* ---------- background helpers ---------- */
function sky(a,b,c){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(0.55,b);g.addColorStop(1,c);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
function sunAt(sx,sy,c){const g=ctx.createRadialGradient(sx,sy,10,sx,sy,120);g.addColorStop(0,'rgba(255,250,200,1)');g.addColorStop(0.3,'rgba(255,236,150,.5)');g.addColorStop(1,'rgba(255,236,150,0)');ctx.fillStyle=g;ctx.fillRect(sx-120,sy-120,240,240);circ(sx,sy,34,c||'#fff4b8');}
function cloud(x,y,s){ctx.beginPath();ctx.arc(x,y,22*s,0,TAU);ctx.arc(x+24*s,y-12*s,28*s,0,TAU);ctx.arc(x+54*s,y-4*s,22*s,0,TAU);ctx.arc(x+30*s,y+8*s,22*s,0,TAU);ctx.fill();}
function clouds(cx,cy,t,col){ctx.fillStyle=col||'rgba(255,255,255,.92)';for(let i=0;i<7;i++){const span=W+400;const x=((i*311-cx*0.08-t*6)%span+span)%span-200;cloud(x,50+((i*53)%110)-cy*0.08,0.7+(i%3)*0.25);}}
function hillY(x,cx,f,base,amp,fr,cy){const wx=x+cx*f;return base-cy*f*0.6+Math.sin(wx*fr)*amp+Math.sin(wx*fr*2.3+1)*amp*0.35;}
function hills(cx,cy,f,base,amp,fr,col){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,H);for(let x=0;x<=W+16;x+=16)ctx.lineTo(x,hillY(x,cx,f,base,amp,fr,cy));ctx.lineTo(W,H);ctx.closePath();ctx.fill();}
function seaBand(y,c1,c2,cx,t){const g=ctx.createLinearGradient(0,y,0,H);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.fillStyle=g;ctx.fillRect(0,y,W,H-y);ctx.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<18;i++){const gx=((i*97-cx*0.15)%W+W)%W,gy=y+8+(i*29)%90;ctx.fillRect(gx,gy,10+((i*7)%14)+Math.sin(t*2+i)*4,2);}}
function period(ox,P0,fn){const k0=Math.floor((ox-600)/P0);for(let k=k0;k<=k0+2+Math.ceil(W/P0);k++)fn(k*P0-ox,k);}
function stars(t,n){for(let i=0;i<(n||40);i++){const x=(hsh(i,1)%1000)/1000*W,y=(hsh(i,2)%1000)/1000*H*0.45;circ(x,y,1+(i%3)*0.5,`rgba(255,255,255,${0.4+0.5*Math.abs(Math.sin(t*2+i))})`);}}
function drawLighthouse(x,y,s,t){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle='#5d6470';ctx.fillRect(-80,-4,130,12);
  ctx.fillStyle='#fdfdfd';ctx.beginPath();ctx.moveTo(-13,-4);ctx.lineTo(13,-4);ctx.lineTo(9,-80);ctx.lineTo(-9,-80);ctx.closePath();ctx.fill();stroke(1.5,'#8d9aa6');
  ctx.fillStyle='#2b2b2b';ctx.fillRect(-12,-86,24,6);
  const on=Math.sin(t*2)>0.2;ctx.fillStyle=on?'#ffe066':'#e8bd3c';ctx.fillRect(-7,-98,14,12);
  ctx.fillStyle='#2b2b2b';ctx.beginPath();ctx.moveTo(-9,-98);ctx.lineTo(9,-98);ctx.lineTo(0,-110);ctx.closePath();ctx.fill();
  if(on){ctx.fillStyle='rgba(255,240,150,.3)';ctx.beginPath();ctx.moveTo(0,-92);ctx.lineTo(110,-114);ctx.lineTo(110,-72);ctx.closePath();ctx.fill();}
  ctx.restore();
}
function tint(c){ctx.fillStyle=c;ctx.fillRect(0,0,W,H);}

/* ---------- character registry (worlds can add more) ---------- */
const CHAR={};
function playerLook(who){if(who==='archie')return LOOK.archie;return kitLook(LOOK.mason,S.kit);}
CHAR.mason=(x,y,f,pose,t,o)=>drawKid(x,y,f,pose,t,playerLook('mason'),o);
CHAR.archie=(x,y,f,pose,t,o)=>drawKid(x,y,f,pose,t,LOOK.archie,o);
CHAR.mum=(x,y,f,pose,t,o)=>drawKid(x,y,f,pose,t,LOOK.mum,Object.assign({s:1.02},o));
CHAR.dad=(x,y,f,pose,t,o)=>drawKid(x,y,f,pose,t,LOOK.dad,Object.assign({s:1.08},o));
CHAR.seven=(x,y,f,pose,t,o)=>drawKid(x,y,f,pose,t,LOOK.seven,Object.assign({s:1.08},o));
CHAR.dazzle=(x,y,f,pose,t,o)=>drawKid(x,y,f,pose,t,LOOK.dazzle,Object.assign({s:1.08},o));
CHAR.reggie=(x,y,f,pose,t,o)=>drawReggie(x,y,t,pose==='idle'||pose==='talk'||pose==='run'?'stand':pose,Object.assign({f},o));
CHAR.rilla=(x,y,f,pose,t,o)=>drawRilla(x,y,t,f,Object.assign({beat:pose==='cheer'},o));
CHAR.gull=(x,y,f,pose,t,o)=>drawGull(x,y-35,f,t,Object.assign({king:1,fly:pose==='fly',s:1.15,carry:o&&o.carrying},o));
const NAMES={mason:'Mason',archie:'Archie',mum:'Mum',dad:'Lt Cdr Dad',reggie:'Reggie',rilla:'Reggierilla',gull:'Gull King',seven:'Captain Seven',dazzle:'Dazzle Dynamo'};
const COLS={mason:'#d62828',archie:'#2f9e44',mum:'#2a9d8f',dad:'#1d2a44',reggie:'#3a86ff',rilla:'#8b5e3c',gull:'#d99a00',seven:'#c99700',dazzle:'#7b2cbf',boss:'#7b2cbf'};
