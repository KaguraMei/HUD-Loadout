import source from './scene-assets/bindings.js';
import { titles,catalogs } from './equipment.js';
const navigation = source.navigation.map(n => ({...n,title:titles[n.target] || n.title}));
// Keep the ten equipment sockets on their authored curved layout.
const gearGlyphs = ['projection','archive','clipboard','fileShelf','workMode','storage','map','activityMonitor','power','display'];
for (const [i,entry] of navigation.filter(n=>n.group==='right').slice(0,10).entries()) {
  const icon=source.navigation.find(n=>n.target===gearGlyphs[i]);
  Object.assign(entry,{file:icon.file,glyph:icon.glyph,shape:icon.shape,frame:icon.frame});
}
import {makeClock} from './scene-assets/clock.js';
import {EXIT_DURATION} from './motion.js';
import {cubicTime} from './motion-assets/math.js';

const asset = name => new URL('./scene-assets/' + name, import.meta.url).href;
const now = () => performance.now()/1000;
const clamp = (v, a=0, b=1) => Math.min(b,Math.max(a,v));
const svgNS = 'http://www.w3.org/2000/svg';
const baseScale = (w,h) => Math.max(.1,Math.min(w/1100,h/740,1.15));
const rightTemplates = navigation.filter(e=>e.group==='right');
const profileDefaults = {managerName:'Endministrator',managerLevel:'60',managerLevelLabel:'权限等级',progressTxt:'满级'};

function element(tag,cls,parent) {
  const node=document.createElement(tag);node.className=cls;if(parent)parent.append(node);return node;
}
function show(element,visible) {
  const display=visible?'':'none';
  if(element.style.display!==display)element.style.display=display;
}
function px(value) { return value+'px'; }
function box(frame,id,spec,force=false) {
  const node=frame.nodes.get(id);
  if(!node?.rect||(!force&&!node.active))return null;
  const {origin,size}=node.rect;
  const [x,y,w,h]=spec||[...origin,...size];
  if(!(w>0&&h>0))return null;
  const points=[[x,y+h],[x+w,y+h],[x+w,y],[x,y]].map(([u,v])=>frame.project(id,u,v));
  return points.every(p=>p&&Number.isFinite(p[0]+p[1]+p[2])&&p[2]>=-1e-6&&p[2]<=1.000001)?points:null;
}
// Maps an authored top-left oriented layer onto its four projected Unity corners.
// The projective terms preserve the original camera's keystone on tall and tilted tiles.
function place(el,corners,w,h) {
  if(!corners||!(w>0&&h>0)){show(el,false);return;}
  const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=corners;
  const dx1=x1-x2,dx2=x3-x2,dy1=y1-y2,dy2=y3-y2;
  const sx=x0-x1+x2-x3,sy=y0-y1+y2-y3,det=dx1*dy2-dx2*dy1;
  if(Math.abs(det)<.000001){show(el,false);return;}
  const g=(sx*dy2-dx2*sy)/det,hp=(dx1*sy-sx*dy1)/det;
  const vals=[(x1-x0+g*x1)/w,(y1-y0+g*y1)/w,0,g/w,
              (x3-x0+hp*x3)/h,(y3-y0+hp*y3)/h,0,hp/h,0,0,1,0,x0,y0,0,1];
  const value='matrix3d('+vals.join(',')+')';
  show(el,true);
  if(el.style.transform!==value)el.style.transform=value;
}
function rectLayer(frame,id,el) {
  const size=frame.nodes.get(id)?.rect?.size;
  if(!size){show(el,false);return;}
  const [w,h]=size;
  el.style.width=px(w);el.style.height=px(h);
  place(el,box(frame,id),w,h);
}
function imageGlyph(data) {
  const svg=document.createElementNS(svgNS,'svg');svg.classList.add('hud-glyph');
  svg.setAttribute('viewBox','0 0 32 32');svg.setAttribute('aria-hidden','true');
  if(data.file){
    const image=document.createElementNS(svgNS,'image'),[x,y,w,h]=data.glyph;
    if(data.portrait)image.setAttribute('preserveAspectRatio','xMidYMid slice');
    image.setAttribute('href',asset(data.file));image.setAttribute('x',x);image.setAttribute('y',y);
    image.setAttribute('width',w);image.setAttribute('height',h);svg.append(image);
  } else {
    const s=data.shape,path=document.createElementNS(svgNS,'path');
    const [x,y,w,h]=data.frame;
    path.setAttribute('transform','translate('+x+' '+y+') scale('+w/32+' '+h/32+')');
    for(const [k,v] of Object.entries({d:s.d,fill:s.fill,stroke:s.stroke,'stroke-width':s.lineWidth,
      'fill-rule':s.fillRule==='even-odd'?'evenodd':'nonzero','stroke-linecap':s.lineCap,'stroke-linejoin':s.lineJoin})){
      path.setAttribute(k,v);
    }
    svg.append(path);
  }
  return svg;
}
function screenUnit(frame) {
  const a=frame.project(source.center,0,0),b=frame.project(source.center,1,0);
  return Math.hypot(a[0]-b[0],a[1]-b[1]);
}
function localUID() {
  let uid;try{uid=localStorage.getItem('endfield.profile.uid');}catch{}
  if(!/^\d{10}$/.test(uid||'')){
    const buf=new Uint32Array(2);crypto.getRandomValues(buf);
    uid=String(1000000000+(buf[0]*2097152+buf[1]%2097152)%9000000000);
    try{localStorage.setItem('endfield.profile.uid',uid);}catch{}
  }
  return uid;
}

export async function createScene(container,options={}) {
  const {motion}=options;
  let catalog, rightEntries, otherEntries;
  function setCatalog(id){
    catalog=catalogs[id];
    rightEntries=[...catalog.items.map(item=>item.entry),'eventLog'].map((target,i)=>({
      ...rightTemplates[i%rightTemplates.length],target,title:catalog.titles[target],
      fixed:catalog.items.find(item=>item.entry===target)?.fixed,
    }));
    otherEntries=new Map(navigation.filter(n=>n.group!=='right').map(n=>{
      const actor=n.target==='system'?'inh3nu':n.target==='display'?'eno3d':null;
      const visual=actor?{file:'../assets/'+actor+'-portrait.webp',portrait:true,glyph:[2,3,28,24]}:{};
      return [n.button,{...n,...visual,target:actor?'actor-'+actor:n.target,title:actor?catalogs[actor].name:catalog.titles[n.target]}];
    }));
    motion.navigationCount=rightEntries.length;motion.setScrollPosition(1);
  }
  setCatalog(options.actor||'inh3nu');
  if(!motion)throw new Error('Scene requires the mounted WatchMotion instance');
  const href=asset('scene.css');
  let style=document.querySelector('link[data-hud-native]');
  if(!style){style=document.createElement('link');style.rel='stylesheet';style.href=href;style.dataset.hudNative='';document.head.append(style);}
  const root=element('div','hud-native',container);root.dataset.hudLayer='native';show(root,false);
  const design=element('div','hud-design-space',root);
  element('div','hud-shell-title',design).textContent='ENDFIELDHUD';
  element('div','hud-shell-subtitle',design).textContent='CHARACTER LOADOUT';
  const page=element('div','hud-page-space',design),moduleRoot=element('div','hud-module-root',page);
  const footer=element('div','hud-close-hint',root);footer.textContent='拖动角色旋转　 /　 ← → 转向　 /　 ESC 收起';
  const status=element('div','hud-plane',root),clock=makeClock();status.append(clock.root);clock.root.style.transform='translate(86.28px,8px)';
  const left=element('div','hud-full',root),right=element('div','hud-full',root);
  right.classList.add('equipment-bank');
  const area=element('div','hud-hit hud-scroll-area',right);
  const profileLayer=element('div','hud-full',root),extraLayer=element('div','hud-full',root);
  const profileValues={...profileDefaults,managerNumber:'UID: '+localUID(),...options.profile};
  const profileRows=source.profile.map(data=>{
    const node=element('div','hud-profile-text',profileLayer);
    node.style.color=data.color;node.style.textAlign=data.align;node.style.fontSize=px(data.fontSize);
    node.textContent=profileValues[data.key]??data.text;
    return {data,node};
  });
  let selected=null,frameNow=null,calibration=null,opacity=0,closeOpacity=1,lastPhase=null;
  let displayWork='idle',displayRecording=false;
  let held=null,drag=null,skipClick=false;
  const slots=[], extra=[];
  const measure=document.createElement('canvas').getContext('2d');
  let referenceUnit=null,version=0;
  function scrollRange() {
    const scrollID=frameNow?.scroll?.viewportID??source.viewport;
    const hidden=frameNow?.scroll?.hiddenLength??0;
    const quad=frameNow&&box(frameNow,scrollID);
    if(!quad||hidden<=0)return 0;
    const [p0,p1,p2,p3]=quad;
    const pixels=(Math.hypot(p3[0]-p0[0],p3[1]-p0[1])+Math.hypot(p2[0]-p1[0],p2[1]-p1[1]))/2;
    return hidden*pixels/frameNow.nodes.get(scrollID).rect.size[1];
  }
  function wheelDistance(pixels) { motion.scrollByPixels(pixels,now()); }
  function scrollBy(rows=1){wheelDistance(rows*110);}
  function advanceScroll(t){motion.advanceScroll(t);}
  function select(target) {
    if(!catalog.titles[target]&&!['actor-inh3nu','actor-eno3d'].includes(target))return false;
    selected=target;version++;
    options.onSelect?.(target);
    return true;
  }
  function button(parent,id,title,activate) {
    const el=element('button','hud-hit',parent);el.type='button';el.ariaLabel=title;
    el.dataset.sourceId=id;
    const hover=v=>{motion.setHovered(id,v,now());options.onHover?.(id,v);};
    el.addEventListener('pointerenter',()=>hover(true));
    el.addEventListener('pointerleave',()=>hover(false));
    el.addEventListener('focus',()=>hover(true));el.addEventListener('blur',()=>hover(false));
    el.addEventListener('pointerdown',e=>{if(e.button!==0)return;held=id;motion.setButton(id,'Pressed',now());options.onPress?.(id,true);});
    el.addEventListener('click',e=>{e.stopPropagation();if(skipClick){skipClick=false;return;}activate();});
    return el;
  }
  const release=e=>{
    if(held) {const over=document.elementFromPoint(e.clientX,e.clientY)?.closest('.hud-hit');
      motion.setButton(held,over?.dataset.sourceId===held?'Highlighted':'Normal',now());options.onPress?.(held,false);held=null;}
    if(drag?.id===e.pointerId) {if(drag.active)skipClick=true;drag=null;}
  };
  window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);
  right.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();
    wheelDistance(e.deltaMode===1?e.deltaY*20:e.deltaMode===2?e.deltaY*300:e.deltaY*.6);
  },{passive:false});
  right.addEventListener('pointerdown',e=>{if(e.button===0){skipClick=false;drag={id:e.pointerId,start:e.clientY,previous:e.clientY,active:false};}});
  const move=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    if(!drag.active&&Math.abs(e.clientY-drag.start)<4)return;
    const range=scrollRange();if(range<=0)return;
    drag.active=true;motion.setScrollPosition(motion.scrollPosition+(e.clientY-drag.previous)/range);drag.previous=e.clientY;
  };
  window.addEventListener('pointermove',move);
  for(const data of navigation) {
    const parent=data.group==='right'?right:left,slot={source:data,current:data,parent};
    slot.hit=button(parent,data.button,data.title,()=>select(slot.current.target));
    slot.label=element('div','hud-caption',parent);slot.label.ariaHidden='true';
    slot.glyph=imageGlyph(data);parent.append(slot.glyph);
    slot.last='';slots.push(slot);
  }
  for(const [id,title,act] of [[source.card,'打开角色档案',()=>options.onProfile?.()],[source.quit,'收起 HUD',()=>options.onClose?.()],
    [source.up,'向上滚动模块',()=>scrollBy(-1)],[source.down,'向下滚动模块',()=>scrollBy(1)]]){
    extra.push({id,el:button(extraLayer,id,title,act)});
  }
  function configure(slot,current,w,h) {
    const key=current.target+'|'+w+'|'+h+'|'+version;
    if(key===slot.last)return;
    slot.last=key;
    if(current!==slot.current){const icon=imageGlyph(current);slot.glyph.replaceWith(icon);slot.glyph=icon;}
    slot.current=current;slot.hit.ariaLabel=current.title;
    const active=options.isActive(current.target);
    slot.hit.dataset.intent=current.target;
    slot.hit.setAttribute('aria-disabled',String(!!current.fixed));
    slot.hit.disabled=!!current.fixed;
    if(current.fixed)slot.hit.title='常驻发型';else slot.hit.removeAttribute('title');
    slot.hit.classList.toggle('equipped',active);
    if(current.target==='eventLog')slot.hit.removeAttribute('aria-pressed');else slot.hit.setAttribute('aria-pressed',String(active));
    const label=slot.label,bottom=slot.source.group==='bottom',isSelected=active;
    label.classList.toggle('active-caption',isSelected);label.textContent=current.title;
    label.style.width=px(w);label.style.height=px(h);
    label.style.color=bottom?'white':isSelected?'#8f7810':'#1f1f1f';
    label.style.fontWeight=isSelected?'700':'500';
    let size=bottom?20:slot.source.group==='right'?22:26;
    if(current.target==='fileShelf')size=Math.min(size,20);
    for(;size>10;size-=.5) {
      measure.font=(isSelected?'700 ':'500 ')+size+'px "HUD Harmony","HUD Noto","Microsoft YaHei",sans-serif';
      let width=0,lines=1;
      for(const ch of current.title) {const char=measure.measureText(ch).width;
        if(width>0&&width+char>Math.max(1,w-2)){lines++;width=0;}width+=char;}
      if(lines*size*1.172<=h-1 && (current.target!=='fileShelf'||lines===1))break;
    }
    label.style.fontSize=px(size);
  }
  function updateSlot(frame,slot) {
    const data=slot.source,btn=frame.nodes.get(data.button),label=frame.nodes.get(data.label),icon=frame.nodes.get(data.icon);
    const assigned=frame.assignments?.get(data.button);
    const current=data.group==='right'?rightEntries[assigned]:otherEntries.get(data.button);
    if(!btn?.active||!current||!label?.rect||!icon?.rect) {
      for(const el of [slot.hit,slot.label,slot.glyph])show(el,false);return;
    }
    const [w,h]=label.rect.size;configure(slot,current,w,h);
    rectLayer(frame,data.button,slot.hit);
    place(slot.label,box(frame,data.label),w,h);
    let id=data.icon,[x,y]=icon.rect.origin,[iw,ih]=icon.rect.size;
    if(data.group==='left'){
      id=data.label;[x,y]=label.rect.origin;
      x+=w/2-40;y+=h+5-current.glyph[1]*2.5;iw=ih=80;
    }else if(data.group==='right'){x+=(iw-80)/2;y+=(ih-80)/2;iw=ih=80;}
    place(slot.glyph,box(frame,id,[x,y,iw,ih],true),32,32);
  }
  function render(frame,t,w,h) {
    frameNow=frame;show(root,!!frame);advanceScroll(t);
    document.documentElement.classList.toggle('hud-source-cursor',!!frame);
    if(!frame){lastPhase=null;return;}
    if(!calibration||w!==calibration.w||h!==calibration.h){
      if(referenceUnit==null) referenceUnit=screenUnit(motion.restFrame(1470,956))/baseScale(1470,956);
      const pixels=screenUnit(motion.restFrame(w,h)),scale=baseScale(w,h);
      const content=clamp(pixels/(scale*referenceUnit),1,3);
      calibration={w,h,unit:scale*content/pixels,designScale:scale*content};
    }
    const {unit,designScale}=calibration;
    if(frame.phase==='closing'&&lastPhase!=='closing')closeOpacity=opacity;
    opacity=frame.phase==='opening'?cubicTime((frame.elapsed-.2)/.24,.2,.72,.22,1):
      frame.phase==='closing'?closeOpacity*(1-cubicTime((frame.elapsed-Math.max(0,EXIT_DURATION-.24))/Math.min(.24,EXIT_DURATION),.42,0,1,1)):1;
    if(motion.reduceMotion)opacity=frame.phase==='closing'?0:1;
    lastPhase=frame.phase;root.style.opacity=String(clamp(opacity));
    root.inert=frame.phase==='closing'||opacity<.01;
    place(design,box(frame,source.center,[-500*unit,-320*unit,1000*unit,640*unit],true),1000,640);
    place(status,box(frame,source.status,null,true),528.28,122);clock.draw(t,displayWork,displayRecording);
    footer.style.left=px(w*.5);footer.style.transform='translateX(-50%)';
    footer.style.fontSize=px(9*designScale*motion.hudScale);
    footer.style.height=px(18*designScale*motion.hudScale);footer.style.bottom='16px';
    const clip=box(frame,source.viewport);
    show(right,!!clip);if(clip){
      right.style.clipPath='polygon('+clip.map(p=>px(p[0])+' '+px(p[1])).join(',')+')';
      rectLayer(frame,source.viewport,area);
    }
    for(const slot of slots)updateSlot(frame,slot);
    for(const {data,node} of profileRows)rectLayer(frame,data.id,node);
    for(const {id,el} of extra){
      if((id===source.up||id===source.down)&&!frame.scroll.hiddenLength)show(el,false);else rectLayer(frame,id,el);
    }
  }
  const fontsReady=Promise.all(['500 20px "HUD Harmony"','700 22px "HUD Harmony"','500 22px "HUD Noto"'].map(font=>document.fonts.load(font,'地图ENDFIELD'))).then(()=>{version++;clock.refresh();});
  await Promise.all([...new Set(navigation.filter(n=>n.file).map(n=>n.file))].map(file=>{
    const preload=new Image();preload.src=asset(file);return preload.decode();
  }));
  await fontsReady;
  return {root,moduleRoot,render,select,setCatalog(id){setCatalog(id);version++;},refresh(){version++;},scrollBy,advanceScroll,get target(){return selected;},
    clockStyle:i=>clock.setStyle(i),setStatus(work,recording=false){displayWork=work;displayRecording=recording;},
    setProfile(next){Object.assign(profileValues,next);for(const {data,node} of profileRows)node.textContent=profileValues[data.key]??data.text;},
    destroy(){window.removeEventListener('pointerup',release);window.removeEventListener('pointercancel',release);window.removeEventListener('pointermove',move);document.documentElement.classList.remove('hud-source-cursor');root.remove();}
  };
}
