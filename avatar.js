import * as T from 'three';
import {assembleEno} from './eno-avatar.js';
import {createEnoPalette} from './eno-palette.js';
import {items} from './equipment.js';
import {retarget} from './retarget.js';
import {createCablePhysics} from './cables.js';

const tracks=[
  ['enoR_', '身体'], ['pilebunker_','桩击组件','workMode'],
  ['ponytailverka_','马尾','notes'], ['usb-c_collar_','项圈','nowPlaying'],
  ['usb-c_tail_','尾缆','volume'],
];
const motions={Idle_Loop:'待机',Walk_Loop:'步行',Jog_Fwd_Loop:'慢跑',PickUp_Table:'桌面取物',Interact:'伸手交互',Idle_Torch_Loop:'举物待机'};
const motionSmithTitles={selfie:'自拍',sit_floor:'坐到地上',walk_forward:'向前行走',jog_forward:'向前慢跑',rifle_aim_walk:'持步枪行走',death_stab_stomach:'腹部受击倒地',inspect_object_turn:'转动道具检视'};

function assembleOriginal(root,objects){
  const parts=new Map();
  for(const item of items){
    const mesh=objects.get(item.node);
    if(!mesh)throw Error('缺少原模型节点 '+item.node);
    if(item.bone){
      const joint=root.getObjectByName('enoR_'+item.bone);
      // Native Takes key the accessory root in its exported coordinate system.
      // Put the wearable offset on its parent so sampling the Take keeps the fit.
      const mount=new T.Group();
      mesh.parent.add(mount);mount.add(mesh);
      if(item.grip){
        const socket=new T.Group();
        root.add(socket);socket.position.fromArray(item.grip);socket.attach(mount);
        const wrist=joint.getWorldPosition(new T.Vector3());
        const knuckle=root.getObjectByName('enoR_'+item.finger).getWorldPosition(new T.Vector3());
        socket.position.copy(wrist.lerp(knuckle,.88));socket.position.y-=.019;
        socket.quaternion.fromArray(item.rotation).normalize();
        joint.attach(socket);
      }else if(item.center){
        // Loose props were exported on a display rack. Place their existing
        // meshes in model space before attaching them to the intended joint.
        root.attach(mount);
        if(item.tilt)mount.rotateOnWorldAxis(new T.Vector3(1,0,0),item.tilt);
        const center=new T.Box3().setFromObject(mount,true).getCenter(new T.Vector3());
        mount.position.add(new T.Vector3(...item.center).sub(center));
      }
      if(!item.grip)joint.attach(mount);
    }
    parts.set(item.entry,mesh);
  }
  return {parts};
}
function originalModes(animations){
  return animations.map(clip=>{
    const [prefix,name,equipment]=tracks.find(([prefix])=>clip.name.startsWith(prefix+'|'))||[null,clip.name];
    return {clip,group:'INH3NU · 原生 Take',name:name+' · 静态',duration:clip.duration,equipment,end:'static'};
  });
}
export function mountAvatar(gltf,library,localMotions=[],id='inh3nu'){
  const root=gltf.scene,objects=new Map();
  root.updateMatrixWorld(true);
  root.traverse(o=>{if(o.userData.name)objects.set(o.userData.name,o);});
  const eno=id==='eno3d';
  const {parts,fit,equipFit,restoreHand,poseHand,carry,aimRifle}=eno?assembleEno(root,objects):assembleOriginal(root,objects);
  const modes=eno?gltf.animations.filter(clip=>clip.name.startsWith('enoR_|')).map(clip=>({
    clip,name:'身体 · 静态',group:'Eno3D · 原生 Take',duration:clip.duration,end:'static',
  })):originalModes(gltf.animations);
  for(const clip of retarget(library,root)){
    modes.push({clip,name:motions[clip.name]||clip.name,group:'Quaternius · 外部动作',duration:clip.duration,equipment:clip.name==='Idle_Torch_Loop'&&!eno?'calendar':null,end:clip.name.endsWith('_Loop')?'loop':'idle'});
  }
  for(const source of localMotions){
    for(const clip of retarget(source,root,true)){
      const [id,take]=clip.name.split(/_take(?=\d+$)/);
      const title=motionSmithTitles[id]||id.replaceAll('_',' ');
      const hold=/^(sit|death|lie|kneel)(_|$)/.test(id);
      const loop=/^(walk|jog|run|idle)(_|$)/.test(id)||source.parser?.json.asset.extras?.motionsmith?.loop;
      modes.push({clip,name:title+(take?' · Take '+take:''),group:'MotionSmith · 本地动作',duration:clip.duration,end:hold?'hold':loop?'loop':'idle'});
    }
  }
  const mixer=new T.AnimationMixer(root);
  const cables=eno?null:createCablePhysics(objects,root);
  const idle=modes.findIndex(mode=>mode.clip.name==='Idle_Loop');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let index=0,time=0,playing=false,action,outgoing,blend=0;
  function sample(){
    cables?.restore();
    restoreHand?.();
    action.time=time;action.enabled=true;action.paused=true;mixer.update(0);
    poseHand?.();
  }
  function start(i) {
    index=i;time=0;
    action=mixer.clipAction(modes[i].clip);
    action.reset().setEffectiveWeight(1).setLoop(T.LoopOnce,1).play();
    action.clampWhenFinished=true;
  }
  function choose(i,fade=false){
    if(!modes[i])return;
    cables?.restore();
    restoreHand?.();
    if(fade && action && index!==i){
      outgoing?.stop();outgoing=action;outgoing.time=time;outgoing.setEffectiveWeight(1);blend=0;
      start(i);action.setEffectiveWeight(0);
    }else{
      mixer.stopAllAction();outgoing=null;cables?.reset();start(i);
    }
    playing=modes[i].end!=='static'&&!reduced.matches;
    sample();
  }
  function advance(dt){
    if(!playing||dt<=0)return;
    const {duration,end}=modes[index];
    time+=dt;
    if(time>=duration){
      if(end==='loop') time%=duration;
      else if(end==='idle' && idle>=0){
        const remainder=time-duration;
        outgoing=action;outgoing.time=duration;outgoing.paused=true;
        start(idle);time=remainder%modes[idle].duration;blend=-dt+remainder;
      }else{time=duration;playing=false;}
    }
    if(outgoing){
      blend+=dt;
      const weight=T.MathUtils.smoothstep(blend,0,.32);
      outgoing.setEffectiveWeight(1-weight);action.setEffectiveWeight(weight);
      if(weight===1){outgoing.stop();outgoing=null;}
    }
    sample();
  }
  choose(idle>=0?idle:0);
  fit?.();
  return {object:root,cables,carry,aimRifle,palette:eno?createEnoPalette(root):null,equip(selection){
    for(const [key,o] of parts)o.visible=selection.has(key)||key===(eno?'wolf':'notes');
    equipFit?.(selection);
    cables?.equip(selection);
  },preview:{
    modes,choose,get index(){return index;},get time(){return time;},get playing(){return playing;},
    pause(){playing=false;},
    resume(){playing=modes[index].end!=='static'&&!reduced.matches;},
    seek(t){
      if(outgoing){outgoing.stop();outgoing=null;action.setEffectiveWeight(1);}
      cables?.reset();playing=false;time=T.MathUtils.clamp(t,0,modes[index].duration);sample();
    },
    advance,
  }};
}
