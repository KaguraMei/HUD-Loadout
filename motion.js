/** EndfieldHUD Watch animation. All public times are in seconds on a monotonic clock. */
import data from './motion-assets/watch-data.js';
import {nodes,byKey,layoutPose} from './motion-assets/layout.js';
import {clamp,cubicTime,euler,makeCamera,multiply,normalize,sampleKeys,slerp,transform} from './motion-assets/math.js';

export const ENTRANCE_DURATION=data.clips[0][1],EXIT_DURATION=data.clips[2][1];
const qIdentity=[0,0,0,1],zero=[0,0,0],one=[1,1,1];
const easeOut=u=>{u=clamp(u);return u*(2-u);};
const wrap=(v,n)=>((v%n)+n)%n;
const channelKeys=new Map();
for(const clip of data.clips)for(const curve of clip[3]){
  const [attr,,targets]=curve;
  curve.bindings=targets.map(i=>{
    const id=i+'|'+attr;
    if(!channelKeys.has(id))channelKeys.set(id,{i,attr});
    return channelKeys.get(id);
  });
}
function sampleCurve(c,t) {
  const indices=c[3];if(indices.length===1)return sampleKeys(data.tracks[indices[0]],t);
  const v=indices.map(i=>sampleKeys(data.tracks[i],t));
  return indices.length===4?normalize(v):v;
}
const vectorFields={m_PositionCurves:'localPosition',m_ScaleCurves:'localScale',m_RotationCurves:'localRotation'};
const rectFields={m_AnchoredPosition:'anchoredPosition3D',m_AnchorMin:'anchorMin',m_AnchorMax:'anchorMax',m_SizeDelta:'sizeDelta',m_Pivot:'pivot'};
function applyValue(pose,i,attr,val,classID,button=false) {
  const n=nodes[i],o=pose[i]??={};
  if(vectorFields[attr]){o[vectorFields[attr]]=val;return;}
  if(attr==='m_IsActive'){o.active=val>=.5;return;}
  const dot=attr.lastIndexOf('.'),key=attr.slice(0,dot),axis='xyz'.indexOf(attr.slice(dot+1));
  if(axis>=0){
    if(key==='m_LocalPosition'&&(button||classID!==224||axis===2||!n.rect)){
      (o.positionComponents??={})[axis]=val;return;
    }
    if(key==='m_LocalScale'){(o.localScale??=[...n.scale])[axis]=val;return;}
    const field=rectFields[key];
    if(field && (!button||!['sizeDelta','pivot'].includes(field))){
      const fallback=field==='anchoredPosition3D'?n.position:field==='pivot'?[.5,.5]:[0,0];
      (o[field]??=[...(n.rect?.[field]??fallback)])[axis]=val;return;
    }
  }
  (o.props??={})[attr]=val;
}
function applyClip(pose,clip,t){
  const local=clip[2]===2 && clip[1]>0?wrap(t,clip[1]):clamp(t,0,clip[1]);
  for(const c of clip[3]){
    const v=sampleCurve(c,local);
    for(const i of c[2])applyValue(pose,i,c[0],v,c[1]);
  }
}
function randomStream(seed){
  let state=BigInt(seed),mask=(1n<<64n)-1n;
  return ()=>{state=(state+0x9e3779b97f4a7c15n)&mask;
    let v=((state^(state>>30n))*0xbf58476d1ce4e5b9n)&mask;
    v=((v^(v>>27n))*0x94d049bb133111ebn)&mask;
    return Number((v^(v>>31n))>>11n)/9007199254740992;
  };
}
function ambientChannels(seed){
  const rand=randomStream(seed),rate=(lo,hi)=>(lo+(hi-lo)*rand())*(rand()<.5?-1:1);
  const channels=[];
  for(const c of data.clips[1][3])if(c[0]==='m_RotationCurves')for(const i of c[2]){
    channels.push({i,c,rate:nodes[i].path.includes('/MiddleDecoNode/')?rate(.6,1.25):1});
  }
  for(const n of nodes)if(n.name==='triangle_fx1' && n.path.includes('/MiddleDecoNode/TriagleNode/')){
    channels.push({i:n.i,rate:rate(10,24)*Math.PI/180});
  }
  return channels;
}
function applyAmbient(pose,channels,t) {
  for(const {i,c,rate} of channels){
    let q;if(c)q=sampleCurve(c,wrap(t*rate,data.clips[1][1]));
    else{
      const [x,y,z,w]=nodes[i].rotation,a=(t*rate)%(2*Math.PI),s=Math.sin(a/2),v=Math.cos(a/2);
      q=[x*v+y*s,y*v-x*s,z*v+w*s,w*v-z*s];
    }
    (pose[i]??={}).localRotation=q;
  }
}
function playbackSample(b,p,t) {
  const [ci,speed,offset]=b.states[p.state],clip=data.clips[ci],duration=clip[1];
  const at=p.endpoint?duration:clamp(Math.max(0,t-p.start)*speed+offset*duration,0,duration);
  const cached=b.cache[p.state];if(cached?.at===at)return cached.out;
  const out=new Map();
  for(const c of clip[3]){const v=sampleCurve(c,at);for(const key of c.bindings)out.set(key,v);}
  b.cache[p.state]={at,out};return out;
}
function buttonSample(b,t){
  const dest=playbackSample(b,b.play,t),blend=b.blend;
  if(!blend || t>=blend.start+blend.duration){b.blend=null;return dest;}
  const source=blend.origin instanceof Map?blend.origin:playbackSample(b,blend.origin,t);
  const frac=clamp((t-blend.start)/blend.duration),out=new Map(dest);
  for(const [channel,a] of source){
    const v=dest.get(channel)??a;
    out.set(channel,Array.isArray(a)?a.map((n,j)=>n+(v[j]-n)*frac):a+(v-a)*frac);
  }
  return out;
}
function tintValue(tween,t) {
  const f=tween.duration>0?clamp((t-tween.start)/tween.duration):1;
  return tween.from.map((v,i)=>v+(tween.to[i]-v)*f);
}
export class WatchMotion {
  constructor({seed=null,hudScale=1,hudOffset=[0,0],parallax=1,perspective=1,reduceMotion=false}={}){
    Object.assign(this,{seed,hudScale,hudOffset,parallax,perspective,reduceMotion});
    this.phase='concealed';this.navigationCount=18;this.scrollPosition=1;
    this.fromQ=this.toQ=qIdentity;this.tiltStart=-Infinity;this.targetAngles=[0,0];
    this.controllers=data.buttons.map(([i,hover,enabled,states,trans,button])=>({i,hover,enabled,states,trans,button,cache:{}}));
    this.opened=0;this.loopStart=0;this.phaseStart=0;this.resetButtons(0);
    this.ambient=ambientChannels(seed??0);
  }
  resetButtons(t){
    for(const b of this.controllers){b.play={state:'Normal',start:t,endpoint:this.reduceMotion};b.blend=null;b.hovered=false;}
    this.tintTweens=new Map();this.tintStates=new Map();
    for(const [i,target,enabled,,colors] of data.tints){const state=enabled?'Normal':'Disabled',v=colors[state];this.tintStates.set(i,state);this.tintTweens.set(target,{from:v,to:v,start:t,duration:0});}
  }
  /** Browser wheel delta in CSS pixels, positive toward the bottom of the list. */
  scrollByPixels(pixels,t=performance.now()/1000){
    const f=this.lastFrame;
    if(this.phase!=='visible'||!f?.scroll.hiddenLength||!Number.isFinite(pixels))return false;
    const v=f.nodes.get(f.scroll.viewportID),[x,y]=v.rect.origin,[,h]=v.rect.size;
    const a=f.project(v.id,x,y),b=f.project(v.id,x,y+h);
    const hidden=f.scroll.hiddenLength,units=h/Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]));
    if(!this.spring)this.spring={target:this.scrollPosition,velocity:0,last:t};
    this.advanceScroll(t);
    const s=this.spring,delta=-pixels*units/Math.max(1,hidden),requested=s.target+delta;
    s.limit=180/Math.max(1,hidden);s.epsilon=Math.min(.0001,.25/hidden);s.target=clamp(requested);
    if(this.reduceMotion){this.scrollPosition=s.target;s.velocity=0;return true;}
    const overflow=requested-s.target;
    if(overflow)this.scrollPosition=clamp(this.scrollPosition+clamp(overflow*.55,-s.limit*.5,s.limit*.5),-s.limit,1+s.limit);
    return true;
  }
  advanceScroll(t){
    const s=this.spring;if(!s)return;
    const dt=clamp(t-s.last,0,2);s.last=t;
    if(!dt||!s.epsilon)return;
    const offset=this.scrollPosition-s.target,b=(s.velocity+11*offset)/15;
    const e=Math.exp(-11*dt),c=Math.cos(15*dt),v=Math.sin(15*dt);
    this.scrollPosition=clamp(s.target+e*(offset*c+b*v),-s.limit,1+s.limit);
    s.velocity=e*((b*15-11*offset)*c-(offset*15+11*b)*v);
    if(dt>=1||(Math.abs(this.scrollPosition-s.target)<=s.epsilon&&Math.abs(s.velocity)<=s.epsilon*18)){
      this.scrollPosition=s.target;s.velocity=0;
    }
  }
  setScrollPosition(value){this.scrollPosition=clamp(value);this.spring=null;}
  open(t=performance.now()/1000){
    this.ambient=ambientChannels(this.seed??Math.floor(Math.random()*Number.MAX_SAFE_INTEGER));
    this.resetButtons(t);this.phase=this.reduceMotion?'visible':'opening';this.opened=this.phaseStart=t;
    this.loopStart=t+(this.reduceMotion?0:ENTRANCE_DURATION);
  }
  close(t=performance.now()/1000){
    if(this.phase==='concealed')return;
    this.setScrollPosition(this.scrollPosition);
    for(const b of this.controllers)if(b.play.state!=='Normal')this.setButton(nodes[b.i].id,'Normal',t);
    this.phase=this.reduceMotion?'concealed':'closing';this.phaseStart=t;
  }
  showStable(t=performance.now()/1000){this.phase='visible';this.phaseStart=this.loopStart=t;this.opened=t-ENTRANCE_DURATION;this.resetButtons(t-1);}
  rotationAt(t){if(this.reduceMotion)return qIdentity;return slerp(this.fromQ,this.toQ,easeOut((t-this.tiltStart)/data.gyro[0]));}
  setPointer(x,y,w,h,t=performance.now()/1000){
    if(!(w>0 && h>0) || !Number.isFinite(x+y+t))return;
    const factor=1.25*clamp(this.parallax,0,2)*clamp(this.perspective,0,2);
    const normX=clamp(x/w)*2-1,normY=1-clamp(y/h)*2;
    const angles=[normY,normX].map((v,k)=>Math.fround(Math.fround(sampleKeys(data.gyro[k+1][1],Math.fround(v)))*data.gyro[k+1][0])*factor);
    if(angles.reduce((sum,v,i)=>sum+(v-this.targetAngles[i])**2,0)<1e-10)return;
    this.targetAngles=angles;this.fromQ=this.rotationAt(t);this.tiltStart=t;this.toQ=euler(...angles);
  }
  setButton(key,state,t=performance.now()/1000){
    const i=byKey.get(key)?.i;if(i==null)return;
    for(const b of this.controllers)if(b.i===i||b.button===i){
      const prev=b.play,rule=b.trans.find(r=>r[0]===prev.state && r[1]===state)??b.trans.find(r=>r[0]===null&&r[1]===state);
      if(!rule || (prev.state===state&&!rule[4]))continue;
      const [ci,speed]=b.states[prev.state],duration=rule[3]?rule[2]:speed?rule[2]*data.clips[ci][1]/Math.abs(speed):0;
      const origin=b.blend?buttonSample(b,t):prev;
      b.play={state,start:t,endpoint:this.reduceMotion};b.blend=duration>0&&!this.reduceMotion?{origin,start:t,duration}:null;
      if(state==='Highlighted')b.hovered=true;if(state==='Normal'||state==='Disabled')b.hovered=false;
    }
    for(const [node,target,enabled,duration,cols] of data.tints)if(node===i&&enabled&&this.tintStates.get(i)!==state){
      const current=tintValue(this.tintTweens.get(target),t);this.tintStates.set(i,state);
      this.tintTweens.set(target,{from:current,to:cols[state],duration:this.reduceMotion?0:duration,start:t});
    }
  }
  setHovered(key,v,t=performance.now()/1000){
    const n=byKey.get(key);if(!n)return;
    const c=this.controllers.find(b=>b.i===n.i||b.button===n.i);
    if(!c || !['Pressed','Disabled'].includes(c.play.state))this.setButton(key,v?'Highlighted':'Normal',t);
    if(c)c.hovered=v&&c.play.state!=='Disabled';
  }
  restFrame(w,h){
    if(this.rest?.width===w&&this.rest?.height===h)return this.rest;
    const neutral=new WatchMotion({seed:0,reduceMotion:true});neutral.showStable(0);this.rest=neutral.frame(1,w,h);return this.rest;
  }
  frame(t,w,h,overrides={}){
    if(this.phase==='concealed'||!(w>0&&h>0))return null;
    let elapsed=Math.max(0,t-this.phaseStart);
    if(this.phase==='opening'&&(elapsed>=ENTRANCE_DURATION||this.reduceMotion)){
      this.phase='visible';this.phaseStart=this.loopStart;elapsed=Math.max(0,t-this.phaseStart);
    }
    if(this.phase==='closing'&&(elapsed>=EXIT_DURATION||this.reduceMotion)){this.phase='concealed';return null;}
    if(this.phase==='visible')this.advanceScroll(t);
    const entranceTime=this.phase==='opening'?easeOut(elapsed/ENTRANCE_DURATION)*ENTRANCE_DURATION:ENTRANCE_DURATION;
    const exitTime=this.phase==='closing'?easeOut(elapsed/EXIT_DURATION)*EXIT_DURATION:null;
    const ambientTime=this.phase!=='opening'&&!this.reduceMotion?Math.max(0,t-this.loopStart):null;
    const rotation=this.rotationAt(t),cam=makeCamera(data.camera,w,h,rotation,this.hudScale,this.hudOffset);
    const pose=[];pose[0]={localScale:one,anchoredPosition3D:zero,anchorMin:[0,0],anchorMax:[1,1],pivot:[.5,.5],sizeDelta:cam.canvasSize};
    applyClip(pose,data.clips[0],entranceTime);
    if(ambientTime!==null)applyAmbient(pose,this.ambient,ambientTime);
    if(exitTime!==null)applyClip(pose,data.clips[2],exitTime);
    for(const b of this.controllers){
      for(const [key,v] of buttonSample(b,t))applyValue(pose,key.i,key.attr,v,null,true);
      if(b.hover>=0)(pose[b.hover]??={}).active=b.hovered;
    }
    for(const [i,tween] of this.tintTweens)(pose[i]??={}).tint=tintValue(tween,t);
    const layout=layoutPose(pose,cam.canvasSize,this.navigationCount,this.scrollPosition,cam.worldRoot,overrides);
    const projected=new Map();
    const project=(id,x=0,y=0,z=0)=>{
      let m=projected.get(id);if(!m){const n=layout.nodes.get(id)??layout.nodes.get(byKey.get(id)?.id);if(!n)return null;
        m=multiply(cam.mvp,n.world);projected.set(id,m);}
      const v=transform(m,x,y,z);return [(1+v[0]/v[3])*w/2,(1-v[1]/v[3])*h/2,v[2]/v[3]];
    };
    return this.lastFrame={...layout,...cam,phase:this.phase,elapsed,entranceTime,exitTime,ambientTime,project,
      cameraRotation:rotation,width:w,height:h,openingElapsed:t-this.opened};
  }
}

const shellPositions={system:[417,396],display:[376,520],hotkeys:[357,655],about:[380,784],notes:[1444,416],fileShelf:[1550,413],
  clipboard:[1485,520],archive:[1592,515],mediaAssembly:[1485,621],minigame:[1593,616],nowPlaying:[1442,730],volume:[1552,725],
  projection:[1381,837],reader:[1490,833],workMode:[1330,945],calendar:[1440,945],map:[1290,1050],eventLog:[1400,1050],
  profile:[540,900],account:[1360,1150],power:[960,805],addApp:[1320,1250],storage:[837,906],activityMonitor:[1100,900]};
export function moduleTransition(elapsed,from,to,index=null){
  const a=shellPositions[from]??[975,575],b=shellPositions[to]??[975,575];
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]),offset=a.map((v,i)=>length>.001?44*(b[i]-v)/length:0);
  // Directional module switches keep the departing surface attached through
  // its 130 ms leave. Initial open has no departing surface.
  const delay=(from==null?0:.13)+(index==null?0:.06+clamp(index,0,14)*.036);
  const t=cubicTime((elapsed-delay)/.38,.2,.8,.2,1),move=1-cubicTime(t,.2,.8,.2,1);
  const leave=cubicTime(elapsed/.13,.25,.1,.25,1);
  return {incoming:{opacity:Math.min(1,t/.6),x:offset[0]*move,y:offset[1]*move},
    outgoing:{opacity:1-leave,x:-.6*offset[0]*leave,y:-.6*offset[1]*leave}};
}
