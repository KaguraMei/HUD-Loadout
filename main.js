import {createTransport} from './transport.js';
import * as THREE from 'three';
import { WatchMotion, moduleTransition } from './motion.js';
import { createWatch } from './watch.js';
import { createScene } from './scene.js';
import { createCharacter } from './character.js';
import { slots,items,titles,presets,loadEquipment,saveEquipment } from './equipment.js';

const stage=document.querySelector('#stage'),canvas=document.querySelector('#canvas');
const gate=document.querySelector('#gate'),openButton=document.querySelector('#open');
const compact=document.querySelector('#compact'), live=document.querySelector('#live');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const dossier=document.querySelector('#dossier');
function openDossier(){if(!dossier.open)dossier.showModal();}
dossier.addEventListener('click',e=>{
  if(e.target!==dossier)return;
  const rect=dossier.getBoundingClientRect();
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dossier.close();
});
const motion=new WatchMotion({reduceMotion:reduced.matches});
motion.navigationCount=items.length+1;
let equipment=loadEquipment(),current=slots[1],lastIntent=null,transition=null;
let shell,watch,character,renderer,raf=0,width=0,height=0,drag=null,changing=false;
let sheetHost,weight,transport;
const clock=()=>performance.now()/1000;
function active(target) {
  const preset=presets[target];
  if(preset)return preset.length===equipment.size&&preset.every(k=>equipment.has(k));
  return current.entry===target||equipment.has(target);
}
function sheet() {
  const el=document.createElement('div');el.className='sheet';
  const tag=document.createElement('b'),line=document.createElement('span');
  const wearing=current.items.filter(i=>equipment.has(i.entry));
  tag.textContent=current.title+' / '+current.code;
  line.textContent=wearing.map(i=>i.name).join(' · ')||'未装配';el.append(tag,line);return el;
}
function updateReadout(intent) {
  weight.innerHTML='<small>原模型配件</small><strong>'+equipment.size+' <em>/ '+items.length+'</em></strong>';
  shell.setProfile({managerLevel:String(equipment.size),progressTxt:equipment.size+' / '+items.length});
  const outgoing=sheetHost.lastElementChild,incoming=sheet();sheetHost.replaceChildren();
  if(outgoing && !reduced.matches){
    sheetHost.append(outgoing,incoming);
    transition={outgoing,incoming,start:clock(),from:lastIntent,to:intent};
    animateSheet(transition.start);
  } else {sheetHost.append(incoming);transition=null;}
  lastIntent=intent;
  updateCompact();
}
function animateSheet(t) {
  if(!transition)return;
  const {start,from,to,incoming,outgoing}=transition;
  const sample=moduleTransition(t-start,from,to);
  for (const [el,v] of [[incoming,sample.incoming],[outgoing,sample.outgoing]]) {
    el.style.opacity=v.opacity;el.style.transform='translate('+v.x+'px,'+v.y+'px)';
  }
  if(t-start>.52){outgoing.remove();incoming.removeAttribute('style');transition=null;}
}
function act(target) {
  if(target==='eventLog'){character.reset();live.textContent='已复位视角';return;}
  if(presets[target])equipment=new Set(presets[target]);
  else {
    const slot=slots.find(s=>s.entry===target||s.items.some(i=>i.entry===target));
    if(!slot)return;
    current=slot;
    const item=slot.items.find(i=>i.entry===target);
    if(item){
      if(equipment.has(target))equipment.delete(target);
      else{
        if(item.exclusive)for(const other of items)if(other.exclusive===item.exclusive)equipment.delete(other.entry);
        equipment.add(target);
      }
    }
  }
  character.equip(equipment);saveEquipment(equipment);updateReadout(target);shell.refresh();
  live.textContent=titles[target]+'，已装配 '+equipment.size+' 件';
}
function initCompact() {
  compact.innerHTML='<header><strong>角色配装</strong><small></small></header><nav aria-label="部位"></nav><div class="choices" aria-label="可选部件"></div><footer></footer>';
  const profileButton=document.createElement('button');
  profileButton.textContent='角色档案';profileButton.setAttribute('aria-haspopup','dialog');
  profileButton.onclick=openDossier;compact.querySelector('header').append(profileButton);
  function add(parent,text,intent) {
    const b=document.createElement('button');b.type='button';b.textContent=text;b.dataset.intent=intent;
    parent.append(b);return b;
  }
  for(const s of slots) add(compact.querySelector('nav'),s.title,s.entry);
  for(let i=0;i<Math.max(...slots.map(s=>s.items.length));i++)add(compact.querySelector('.choices'),'','');
  for(const k of ['storage','activityMonitor','eventLog'])add(compact.querySelector('footer'),titles[k],k);
  compact.addEventListener('click',e=>{const b=e.target.closest('button');if(b?.dataset.intent)shell.select(b.dataset.intent);});
}
function updateCompact() {
  compact.querySelector('small').textContent='已装配 '+equipment.size+' / '+items.length;
  const buttons=compact.querySelectorAll('.choices button');
  buttons.forEach((b,i)=>{
    const item=current.items[i];b.hidden=!item;
    if(item){b.dataset.intent=item.entry;b.textContent=item.name;}
  });
  for(const b of compact.querySelectorAll('button[data-intent]')){
    if(b.dataset.intent!=='eventLog')b.setAttribute('aria-pressed',String(active(b.dataset.intent)));
  }
}
function initCenter() {
  shell.moduleRoot.innerHTML='<button class="turn-zone" aria-label="旋转角色，使用左右方向键或拖动"></button><div class="spec"><small>HUD / LOADOUT</small><h1>角色配装</h1><div class="rule"></div><div class="item-info"></div></div><div class="weight"></div>';
  sheetHost=shell.moduleRoot.querySelector('.item-info');weight=shell.moduleRoot.querySelector('.weight');
  const summary=document.createElement('div');summary.className='profile-summary';
  summary.innerHTML='<b>回线 <span>/ INH3NU</span></b><p>北环通信所 · 雪线巡检员</p><button type="button" aria-haspopup="dialog">角色档案 <i aria-hidden="true">↗</i></button>';
  shell.moduleRoot.querySelector('.spec').append(summary);
  summary.querySelector('button').onclick=openDossier;
  const zone=shell.moduleRoot.querySelector('.turn-zone');
  stage.onpointerdown=e=>{
    if(e.button!==0||drag||motion.phase!=='visible')return;
    if(e.target!==zone && e.target!==canvas)return;
    stage.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX};
  };
  stage.onpointermove=e=>{
    if(e.pointerId!==drag?.id)return;
    character.turn((e.clientX-drag.x)*.012);drag.x=e.clientX;
  };
  stage.onlostpointercapture=stage.onpointercancel=stage.onpointerup=()=>{drag=null;};
}
function resize(){
  width=stage.clientWidth;height=stage.clientHeight;
  motion.hudScale=Math.min(1,height/width*1.87);
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(width,height,false);
}
async function toggle(show) {
  if(changing||!shell)return;
  if(show ? motion.phase!=='concealed' : motion.phase!=='visible')return;
  changing=true;
  try{
    if(!reduced.matches) await watch.prepare(show?'open':'close');
    if(show) {
      gate.hidden=true;stage.hidden=false;resize();
      motion.setPointer(width/2,height/2,width,height,clock());motion.open(clock());
    } else {motion.close(clock());character.resetClock();drag=null;}
    compact.hidden=true;
    if(!raf)raf=requestAnimationFrame(draw);
  } catch(e){report(e);} finally{changing=false;}
}
function draw(ms){
  raf=0;
  const t=ms/1000;
  const f=motion.frame(t,width,height);
  renderer.setViewport(0,0,width,height);renderer.clear();
  watch.draw(f,width,height);shell.render(f,t,width,height);
  transport.show(f?.phase==='visible');
  if(!f) {
    stage.hidden=true;compact.hidden=true;gate.hidden=false;
    openButton.hidden=false;document.querySelector('#status').textContent='角色配装';openButton.focus();return;
  }
  if(f.phase==='visible'){
    character.draw(renderer,f,t,width,height,reduced.matches);
    transport.update();compact.hidden=false;
  }
  animateSheet(t);raf=requestAnimationFrame(draw);
}
function report(e){gate.hidden=false;document.querySelector('#status').textContent='载入失败 · '+e.message;openButton.hidden=false;openButton.textContent='重新载入';openButton.onclick=()=>location.reload();console.error(e);}
async function init(){
  renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,stencil:true,premultipliedAlpha:true});
  renderer.setClearColor(0x090909,1);renderer.autoClear=false;resize();
  initCompact();
  [watch,character,shell]=await Promise.all([createWatch(renderer,motion),createCharacter(renderer),createScene(document.querySelector('#scene'),{
    motion,onSelect:act,onClose:()=>toggle(false),onProfile:openDossier,isActive:active,
    profile:{managerName:'工程机体',managerLevelLabel:'已装配',managerNumber:'UNIT: RE-01'},
  })]);
  shell.setProfile({managerName:character.name,managerNumber:character.preview?'UNIT: INH3NU':'UNIT: RE-01'});
  transport=createTransport(character.preview,entry=>{
    if(entry&&!equipment.has(entry))act(entry);
  });
  initCenter();character.equip(equipment);updateReadout(current.entry);
  openButton.onclick=()=>toggle(true);
  document.addEventListener('pointermove',e=>{
    if(dossier.open||drag||motion.phase!=='visible'||e.pointerType==='touch')return;
    const bounds=stage.getBoundingClientRect();
    motion.setPointer(e.clientX-bounds.left,e.clientY-bounds.top,width,height,clock());
  },{passive:true});
  window.addEventListener('resize',()=>{if(!stage.hidden)resize();});
  window.addEventListener('keydown',e=>{
    if(e.defaultPrevented||dossier.open)return;
    if(e.ctrlKey&&['Equal','NumpadAdd'].includes(e.code)){e.preventDefault();if(!e.repeat)toggle(motion.phase==='concealed');}
    else if(motion.phase==='visible') {
      if(e.key==='Escape'){e.preventDefault();toggle(false);}
      if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();character.turn(e.key==='ArrowLeft'?-.24:.24);}
    }
  });
  document.addEventListener('visibilitychange',()=>character.resetClock());
  reduced.addEventListener('change',e=>{motion.reduceMotion=e.matches;if(e.matches)character.preview?.pause();});
  motion.showStable(clock());gate.hidden=true;raf=requestAnimationFrame(draw);
}
init().catch(report);
