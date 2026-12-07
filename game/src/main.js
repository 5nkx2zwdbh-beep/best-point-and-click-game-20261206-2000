import { drawScene, drawItemIcon, W, H } from './art.js';
import { ITEMS, HOTSPOTS, LINES, objective } from './story.js';
import { Sound } from './audio.js';
const canvas = document.getElementById('game'), ctx = canvas.getContext('2d');
const sound = new Sound();
const state = {
  scene: 'harbour',
  flags: { letterRead: false, crankTaken: false, oilTaken: false, oilFull: false, doorOpen: false, lampOiled: false, lampCranked: false, lampLit: false },
  inventory: ['key', 'matches'], selectedItem: null, verb: 'use',
  wren: { x: 620, y: 635, dir: 1, walkPhase: 0, walking: false, targetX: null, pending: null },
  lines: [], lineIndex: 0, speaker: 'Wren', hover: null, mouse: { x: 640, y: 300 }, title: true, won: false, startTime: performance.now()
};
const say = (lines) => { state.lines = Array.isArray(lines) ? lines : [lines]; state.lineIndex = 0; };
const has = (item) => state.inventory.includes(item);
const give = (item) => { if (!has(item)) { state.inventory.push(item); sound.pickup(); } };
const remove = (item) => { state.inventory = state.inventory.filter(i => i !== item); };
const currentHotspots = () => (HOTSPOTS[state.scene === 'lamp' ? 'lamp' : 'harbour'] || []).filter(h => !(h.id === 'oilcanSpot' && state.flags.oilTaken));
function lightLamp() {
  state.flags.lampLit = true; state.scene = 'ending'; state.won = true;
  state.wren.x = 700; state.wren.y = 640; say(LINES.lampLit); sound.lampOn();
}
function act(h) {
  const f = state.flags, item = state.selectedItem, v = state.verb, id = h.id;
  if (v === 'look') { say(LINES[id + 'Look'] || LINES[id] || LINES.genericLook); state.selectedItem = null; return; }
  if (v === 'talk') { if (id === 'gull') sound.gull(); say(LINES[id + 'Talk'] || LINES.genericTalk); state.selectedItem = null; return; }
  if (id === 'mailbox') {
    if (!f.letterRead) { f.letterRead = true; give('letter'); say(LINES.mailboxBefore); } else say(LINES.mailboxAfter);
  } else if (id === 'boat') {
    sound.gull();
    if (!f.crankTaken) { f.crankTaken = true; give('crank'); say(LINES.boatBefore); } else say(LINES.boatAfter);
  } else if (id === 'oilcanSpot') {
    f.oilTaken = true; give('oilcan'); say(LINES.oilcanTake);
  } else if (id === 'drum') {
    if (has('oilcan') && !f.oilFull) { f.oilFull = true; say(LINES.drumFill); }
    else say(f.oilFull ? LINES.drumAfter : LINES.drumNoCan);
  } else if (id === 'door') {
    if (item === 'key' || (v === 'use' && !item && has('key'))) {
      f.doorOpen = true; state.scene = 'lamp'; state.wren.x = 240; state.wren.y = 610;
      sound.unlock(); sound.creak(); say(LINES.doorOpen);
    } else say(LINES.doorLocked);
  } else if (id === 'gull') { sound.gull(); say(LINES.gull); }
  else if (id === 'pool') {
    sound.splash();
    if (!has('shell')) { give('shell'); say(LINES.poolShell); } else say(LINES.pool);
  } else if (id === 'window') { say(LINES.window); }
  else if (id === 'lamp') {
    if (item === 'oilcan' && f.oilFull && !f.lampOiled) { f.lampOiled = true; f.oilFull = false; say(LINES.lampOil); }
    else if (item === 'matches') { sound.match(); if (f.lampOiled && f.lampCranked) lightLamp(); else say(LINES.lampMatchEarly); }
    else if (item) say(LINES.wrongItem);
    else say(LINES.lampLook);
  } else if (id === 'socket') {
    if ((item === 'crank' || (v === 'use' && !item && has('crank'))) && !f.lampCranked) {
      f.lampCranked = true; sound.creak(); say(LINES.lampCrank);
    } else say(item ? LINES.wrongItem : LINES.genericUse);
  } else if (id === 'hatch') {
    if (!f.lampLit) { state.scene = 'harbour'; state.wren.x = 820; state.wren.y = 640; sound.creak(); }
    say(LINES.hatch);
  } else if (id === 'logbook' || id === 'cat') { say(LINES[id]); }
  else say(item ? LINES.wrongItem : (v === 'take' ? LINES.genericTake : LINES.genericUse));
  state.selectedItem = null;
}
const VERBS=['look','take','use','talk'],VLABEL={look:'Look',take:'Take',use:'Use',talk:'Talk'};
function wrapText(text,x,y,maxW,lineH){let line='',cy=y;for(const w of String(text).split(' ')){const t=line?line+' '+w:w;if(ctx.measureText(t).width>maxW&&line){ctx.fillText(line,x,cy);line=w;cy+=lineH;}else line=t;}if(line)ctx.fillText(line,x,cy);}
function drawUI(t){
  ctx.save();ctx.font='600 15px Georgia,serif';
  const obj=objective(state),ow=ctx.measureText(obj).width+28;
  ctx.fillStyle='rgba(16,18,26,0.78)';ctx.beginPath();ctx.roundRect(16,14,ow,30,15);ctx.fill();
  ctx.strokeStyle='rgba(235,198,120,0.45)';ctx.stroke();ctx.fillStyle='#f4e6c8';ctx.fillText(obj,30,34);
  if(state.hover&&!state.title){
    const h=currentHotspots().find(s=>s.id===state.hover);
    if(h){const txt=state.selectedItem?`Use ${ITEMS[state.selectedItem].name} on ${h.label}`:`${VLABEL[state.verb]} ${h.label}`;
      const tw=ctx.measureText(txt).width+18,lx=Math.min(W-tw-10,Math.max(10,state.mouse.x+14)),ly=Math.max(30,state.mouse.y-12);
      ctx.fillStyle='rgba(15,17,24,0.88)';ctx.fillRect(lx,ly-20,tw,24);ctx.strokeStyle='#d4a853';ctx.strokeRect(lx,ly-20,tw,24);
      ctx.fillStyle='#fff3d6';ctx.font='14px Georgia,serif';ctx.fillText(txt,lx+9,ly-3);}
  }
  if(state.lines.length){
    ctx.fillStyle='rgba(244,232,204,0.94)';ctx.beginPath();ctx.roundRect(24,548,760,92,8);ctx.fill();
    ctx.strokeStyle='#6e4e2e';ctx.lineWidth=2;ctx.stroke();ctx.lineWidth=1;
    ctx.fillStyle='#7a3b18';ctx.font='bold 15px Georgia,serif';ctx.fillText('Wren',40,570);
    ctx.fillStyle='#241810';ctx.font='16px Georgia,serif';wrapText(state.lines[0],40,594,728,20);
    if(state.lines.length>1){ctx.fillStyle='#7a3b18';ctx.font='italic 13px Georgia,serif';ctx.fillText('click / Space ▸',670,630);}
  }
  ctx.fillStyle='rgba(30,20,14,0.9)';ctx.fillRect(0,648,W,72);ctx.strokeStyle='rgba(212,168,83,0.4)';ctx.beginPath();ctx.moveTo(0,648);ctx.lineTo(W,648);ctx.stroke();
  VERBS.forEach((v,i)=>{const x=16+i*70,on=state.verb===v;ctx.fillStyle=on?'#d4a853':'rgba(58,40,28,0.9)';ctx.fillRect(x,660,64,46);ctx.strokeStyle=on?'#fff2c6':'#8c6642';ctx.strokeRect(x,660,64,46);ctx.fillStyle=on?'#1d120a':'#f0dfc2';ctx.font='bold 14px Georgia,serif';ctx.fillText(VLABEL[v],x+12,688);});
  state.inventory.forEach((id,i)=>{const x=316+i*64,sel=state.selectedItem===id;ctx.fillStyle=sel?'rgba(212,168,83,0.3)':'rgba(44,30,20,0.85)';ctx.fillRect(x,654,56,56);ctx.strokeStyle=sel?'#ffd66b':'#7d5a38';ctx.lineWidth=sel?2:1;ctx.strokeRect(x,654,56,56);ctx.lineWidth=1;drawItemIcon(ctx,id,x+28,676,34);ctx.fillStyle='#f0dfc2';ctx.font='10px Georgia,serif';ctx.fillText(ITEMS[id].name.slice(0,9),x+4,707);});
  if(state.title){
    ctx.fillStyle='rgba(8,11,18,0.72)';ctx.fillRect(0,0,W,H);ctx.textAlign='center';
    ctx.fillStyle='#f7e4b4';ctx.font='bold 64px Georgia,serif';ctx.fillText('Emberwick Light',W/2,290);
    ctx.fillStyle='#d8c7a0';ctx.font='22px Georgia,serif';ctx.fillText('Light the lamp before the storm — click to begin',W/2,340);
    ctx.fillStyle='#9ea8b8';ctx.font='15px Georgia,serif';ctx.fillText('1-4 Verbs · Space Advance · M Mute · R Restart',W/2,385);ctx.textAlign='left';
  }else if(state.won&&!state.lines.length){
    ctx.fillStyle='rgba(14,18,28,0.86)';ctx.fillRect(W/2-260,72,520,44);ctx.strokeStyle='#ffd66b';ctx.strokeRect(W/2-260,72,520,44);
    ctx.fillStyle='#fff2c6';ctx.font='18px Georgia,serif';ctx.textAlign='center';ctx.fillText('The light is lit. Thank you for playing — R to play again',W/2,100);ctx.textAlign='left';
  }
  ctx.restore();
}
let lastNow=performance.now(),stepT=0;
function frame(now){
  const dt=Math.min(0.05,(now-lastNow)/1000);lastNow=now;const t=shot?2.5:now/1000,w=state.wren,dx=w.targetX-w.x;
  w.walking=Math.abs(dx)>4;if(Math.abs(dx)>4){const s=Math.sign(dx);w.dir=s;w.x+=s*Math.min(Math.abs(dx),260*dt);w.walkPhase+=dt*10;stepT+=dt;if(stepT>0.34){stepT=0;sound.step?.();}}
  else{w.x=w.targetX;w.walkPhase=0;if(state.pending){const h=state.pending;state.pending=null;act(h);}}
  drawScene(ctx,{scene:state.scene,flags:state.flags,wren:state.wren,hover:state.hover,hotspots:currentHotspots()},t);
  drawUI(t);requestAnimationFrame(frame);
}
const toCanvas=e=>{const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)};};
canvas.addEventListener('mousemove',e=>{const p=toCanvas(e);state.mouse=p;const h=currentHotspots().find(s=>p.x>=s.x&&p.x<=s.x+s.w&&p.y>=s.y&&p.y<=s.y+s.h);state.hover=h?h.id:null;});
canvas.addEventListener('click',e=>{
  const p=toCanvas(e);sound.ensure();sound.startAmbience();
  if(state.title){state.title=false;say(LINES.intro);return;}
  if(p.y>=648){
    VERBS.forEach((v,i)=>{if(p.x>=16+i*70&&p.x<=80+i*70){state.verb=v;state.selectedItem=null;sound.click?.();}});
    state.inventory.forEach((id,i)=>{if(p.x>=316+i*64&&p.x<=372+i*64){state.selectedItem=state.selectedItem===id?null:id;sound.click?.();}});
    return;
  }
  const h=currentHotspots().find(s=>p.x>=s.x&&p.x<=s.x+s.w&&p.y>=s.y&&p.y<=s.y+s.h);
  if(!h&&state.lines.length&&p.x<800&&p.y>=540&&p.y<648){state.lines.shift();return;}
  if(h){state.wren.targetX=h.standX;state.wren.y=h.standY||state.wren.y;if(Math.abs(state.wren.x-h.standX)<8)act(h);else state.pending=h;return;}
  state.pending=null;state.wren.targetX=Math.max(60,Math.min(1220,p.x));
  state.wren.y=state.scene==='lamp'?Math.max(585,Math.min(640,p.y)):Math.max(600,Math.min(675,p.y));
});
window.addEventListener('keydown',e=>{
  if(e.code==='Space'||e.code==='Enter'){e.preventDefault();if(state.title){state.title=false;say(LINES.intro);}else if(state.lines.length)state.lines.shift();}
  else if(e.key>='1'&&e.key<='4'){state.verb=VERBS[+e.key-1];state.selectedItem=null;}
  else if(e.key==='r'||e.key==='R')location.reload();
  else if(e.key==='m'||e.key==='M')sound.toggleMute?sound.toggleMute():(sound.muted=!sound.muted);
});
const shot=new URLSearchParams(location.search).get('shot');
if(shot){
  state.title=false;
  if(shot==='cover'){state.title=true;state.inventory=['key','matches'];say(LINES.intro[0]);}
  else if(shot==='harbour'){state.flags.letterRead=state.flags.crankTaken=state.flags.oilTaken=true;state.inventory=['key','matches','letter','crank','oilcan'];state.wren.x=state.wren.targetX=880;state.wren.dir=-1;state.hover='boat';say(LINES.boatBefore);}
  else if(shot==='lamp'){state.scene='lamp';state.flags.doorOpen=state.flags.oilFull=state.flags.letterRead=state.flags.crankTaken=state.flags.oilTaken=true;state.inventory=['key','matches','letter','crank','oilcan'];state.wren.x=state.wren.targetX=860;state.wren.y=605;state.wren.dir=-1;state.hover='lamp';say(LINES.lampLook);}
  else if(shot==='ending'){state.flags.lampLit=true;state.won=true;state.scene='ending';state.inventory=['key','matches','letter','shell'];state.wren.x=state.wren.targetX=700;say(Array.isArray(LINES.lampLit)?LINES.lampLit.at(-1):LINES.lampLit);}
}
requestAnimationFrame(frame);
