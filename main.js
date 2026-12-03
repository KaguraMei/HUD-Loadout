import {createTransport} from './transport.js';
import * as THREE from 'three';
import { WatchMotion, moduleTransition } from './motion.js';
import { createWatch } from './watch.js';
import { createScene } from './scene.js';
import { createCharacter } from './character.js';
import { catalogs,loadEquipment,saveEquipment } from './equipment.js';

// The same-origin city entry supplies the active world rig to the projected HUD.
const wrist=new URLSearchParams(location.search).has('wrist') && window.frameElement?.loadoutSession;
if(wrist){wrist.initializing=true;document.documentElement.classList.add('wrist');}
const stage=document.querySelector('#stage'),canvas=document.querySelector('#canvas');
const gate=document.querySelector('#gate'),openButton=document.querySelector('#open');
const compact=document.querySelector('#compact'), live=document.querySelector('#live');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const dossier=document.querySelector('#dossier');
const originalFile=dossier.querySelector('.file-body').innerHTML;
const notice=document.querySelector('#actor-notice');
let actor=wrist?.actor || 'inh3nu',switchTicket=0;
let {slots,items,titles,presets}=catalogs[actor];
const paletteNames={original:'原装',ALTGEARA:'A 型',ALTGEARB:'B 型',lowres_RPready:'RP 型'};
let palette='original',paletteTicket=0;
try{const saved=localStorage.getItem('endfield.eno3d.palette');if(Object.hasOwn(paletteNames,saved))palette=saved;}catch{}
function paletteField(){
  const label=document.createElement('label');label.className='palette-field';label.append('装具配色');
  const select=document.createElement('select');select.setAttribute('aria-label','装具配色');
  for(const [id,name] of Object.entries(paletteNames))select.add(new Option(name,id));
  select.value=palette;select.onchange=()=>applyPalette(select.value);
  label.append(select);return label;
}
async function applyPalette(value){
  const ticket=++paletteTicket;
  try{
    await character.palette(value);
    if(ticket!==paletteTicket||actor!=='eno3d')return;
    palette=value;
    try{localStorage.setItem('endfield.eno3d.palette',value);}catch{}
  }catch{
    if(ticket!==paletteTicket||actor!=='eno3d')return;
    notice.textContent='未能载入装具配色，请重新选择';notice.hidden=false;
  }
  for(const select of document.querySelectorAll('.palette-field select'))select.value=palette;
}
async function switchActor(id){
  const ticket=++switchTicket;notice.hidden=true;
  if(id===actor)return;
  notice.textContent='载入 '+catalogs[id].name+'…';notice.hidden=false;
  let next;
  try {next=await character.prepare(id);}
  catch(error){
    if(ticket===switchTicket){notice.textContent='载入失败，请检查本机模型并重新选择 '+catalogs[id].name;console.error(error);}
    return;
  }
  if(ticket!==switchTicket)return;
  character.activate(next);actor=id;
  ({slots,items,titles,presets}=catalogs[id]);
  equipment=loadEquipment(id);current=slots[1];lastIntent=null;
  shell.setCatalog(id);character.equip(equipment);
  initCompact();transport.bind(character.preview);updateIdentity();updateReadout(current.entry);
  notice.hidden=true;live.textContent='已切换至 '+catalogs[id].name;
  if(id==='eno3d')applyPalette(palette);
}
function updateIdentity(){
  document.documentElement.dataset.actor=actor;
  const {name,alias,role}=catalogs[actor];
  shell.setProfile({managerName:name,managerNumber:'UNIT: '+name});
  const summary=shell.moduleRoot.querySelector('.profile-summary');
  const model=document.createElement('span');model.textContent='/ '+name;
  summary.querySelector('b').replaceChildren(alias+' ',model);
  summary.querySelector('p').textContent=role;
  summary.querySelector('.palette-field')?.remove();
  if(actor==='eno3d')summary.append(paletteField());
  dossier.querySelector('.file-body').innerHTML=actor==='inh3nu'?originalFile:document.querySelector('#eno-file').innerHTML;
}
function openDossier(){if(!dossier.open)dossier.showModal();}
dossier.addEventListener('click',e=>{
  if(e.target!==dossier)return;
  const rect=dossier.getBoundingClientRect();
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dossier.close();
});
const motion=new WatchMotion({reduceMotion:reduced.matches});
motion.navigationCount=items.length+1;
let equipment=loadEquipment(actor),current=slots[1],lastIntent=null,transition=null;
let shell,watch,character,renderer,raf=0,width=0,height=0,drag=null,changing=false;
let sheetHost,weight,transport;
const clock=()=>performance.now()/1000;
function active(target) {
  if(target.startsWith('actor-'))return target==='actor-'+actor;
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
  if(target.startsWith('actor-')){switchActor(target.slice(6));return;}
  if(target==='eventLog'){character.reset();live.textContent='已复位视角';return;}
  if(presets[target])equipment=new Set(presets[target]);
  else {
    const slot=slots.find(s=>s.entry===target||s.items.some(i=>i.entry===target));
    if(!slot)return;
    current=slot;
    const item=slot.items.find(i=>i.entry===target);
    if(!item){
      const index=items.indexOf(slot.items[0]),rows=Math.ceil((items.length+1)/2);
      motion.setScrollPosition(1-Math.min(1,Math.floor(index/2)/Math.max(1,rows-5)));
    }
    if(item){
      if(item.fixed){live.textContent=item.name+'为常驻发型';return;}
      if(equipment.has(target))equipment.delete(target);
      else{
        const required=items.find(i=>i.entry===item.requires);
        const group=required?.exclusive||item.exclusive;
        if(group)for(const other of items)if(other.exclusive===group)equipment.delete(other.entry);
        if(required)equipment.add(required.entry);
        equipment.add(target);
      }
      for(const other of items)if(other.requires&&!equipment.has(other.requires))equipment.delete(other.entry);
    }
  }
  character.equip(equipment);saveEquipment(equipment,actor);updateReadout(target);shell.refresh();
  live.textContent=titles[target]+'，已装配 '+equipment.size+' 件';
}
function initCompact() {
  compact.innerHTML='<header><strong>角色配装</strong><small></small></header><div class="roster" aria-label="切换角色"></div><nav aria-label="部位"></nav><div class="choices" aria-label="可选部件"></div><footer></footer>';
  const profileButton=document.createElement('button');
  profileButton.textContent='角色档案';profileButton.setAttribute('aria-haspopup','dialog');
  profileButton.onclick=openDossier;compact.querySelector('header').append(profileButton);
  function add(parent,text,intent) {
    const b=document.createElement('button');b.type='button';b.textContent=text;b.dataset.intent=intent;
    parent.append(b);return b;
  }
  for(const s of slots) add(compact.querySelector('nav'),s.title,s.entry);
  for(const [id,c] of Object.entries(catalogs))add(compact.querySelector('.roster'),c.name+' · '+c.alias,'actor-'+id);
  if(actor==='eno3d')compact.querySelector('.roster').after(paletteField());
  for(let i=0;i<Math.max(...slots.map(s=>s.items.length));i++)add(compact.querySelector('.choices'),'','');
  for(const k of ['storage','activityMonitor','eventLog'])add(compact.querySelector('footer'),titles[k],k);
  compact.onclick=e=>{const b=e.target.closest('button');if(b?.dataset.intent)shell.select(b.dataset.intent);};
}
function updateCompact() {
  compact.querySelector('small').textContent='已装配 '+equipment.size+' / '+items.length;
  const buttons=compact.querySelectorAll('.choices button');
  buttons.forEach((b,i)=>{
    const item=current.items[i];b.hidden=!item;
    if(item){b.dataset.intent=item.entry;b.textContent=item.name;b.disabled=!!item.fixed;}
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
function draw(ms,prime=false){
  raf=0;
  if(wrist && !wrist.open && !prime)return;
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
  animateSheet(t);if(!prime)raf=requestAnimationFrame(draw);
}
function report(e){wrist?.failed?.(e);gate.hidden=false;document.querySelector('#status').textContent='载入失败 · '+e.message;openButton.hidden=false;openButton.textContent='重新载入';openButton.onclick=()=>location.reload();console.error(e);}
async function init(){
  renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,stencil:true,premultipliedAlpha:true});
  renderer.setClearColor(0x090909,wrist?0:1);renderer.autoClear=false;resize();
  initCompact();
  [watch,character,shell]=await Promise.all([createWatch(renderer,motion),wrist?wrist.character:createCharacter(renderer),createScene(document.querySelector('#scene'),{
    actor,motion,onSelect:act,onClose:()=>wrist?wrist.close():toggle(false),onProfile:openDossier,isActive:active,
    profile:{managerName:'工程机体',managerLevelLabel:'已装配',managerNumber:'UNIT: RE-01'},
  })]);
  transport=wrist?{show(){},bind(){},update(){}}:createTransport(character.preview,entry=>{
    if(entry&&!equipment.has(entry))act(entry);
  });
  initCenter();updateIdentity();if(!wrist)character.equip(equipment);updateReadout(current.entry);
  if(wrist){
    wrist.wake=()=>{character.resetClock();if(!raf)raf=requestAnimationFrame(draw);};
    document.addEventListener('keydown',event=>{
      if(dossier.open || event.repeat || (event.code!=='KeyE' && event.key!=='Escape'))return;
      event.preventDefault();event.stopImmediatePropagation();wrist.close();
    },true);
  }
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
  motion.showStable(clock());gate.hidden=true;
  if(wrist){
    draw(performance.now(),true);
    await document.fonts.ready;
    wrist.prepared();
  }else raf=requestAnimationFrame(draw);
}
init().catch(report);
