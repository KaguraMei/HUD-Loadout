import {CanvasTexture,Group,Mesh,MeshBasicMaterial,PlaneGeometry,Quaternion,Vector3,MathUtils} from 'three';
import {GLTFLoader} from 'hud/vendor/loaders/GLTFLoader.js';
import {mountAvatar} from 'hud/avatar.js';
import {catalogs,loadEquipment} from 'hud/equipment.js';

const models={inh3nu:'inh3nu-material-preview.glb',eno3d:'eno3d-assembled.glb'};
const asset=file=>new URL('../assets/'+file,document.baseURI).href;
export function createCrew(){
  const group=new Group(),loader=new GLTFLoader(),cache=new Map();
  const stamp=document.createElement('canvas');stamp.width=stamp.height=96;
  const ctx=stamp.getContext('2d'),fade=ctx.createRadialGradient(48,48,1,48,48,47);
  fade.addColorStop(0,'rgba(24,28,28,.55)');fade.addColorStop(.48,'rgba(24,28,28,.29)');fade.addColorStop(1,'rgba(24,28,28,0)');
  ctx.fillStyle=fade;ctx.fillRect(0,0,96,96);
  const shadow=new Mesh(new PlaneGeometry(1.18,.83),new MeshBasicMaterial({
    map:new CanvasTexture(stamp),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
  shadow.rotation.x=-Math.PI/2;shadow.position.y=.038;group.add(shadow);
  let motions,active,id,mode,upper,lower,hand,armWeight=0,posed=false;
  const upperPose=new Quaternion(),lowerPose=new Quaternion(),world=new Quaternion(),parent=new Quaternion();
  const a=new Vector3(),b=new Vector3(),direction=new Vector3(),turn=new Quaternion();
  function prepare(key){
    if(!cache.has(key)){
      motions??=loader.loadAsync(asset('quaternius-ual.glb')).catch(e=>{motions=null;throw e;});
      cache.set(key,Promise.all([loader.loadAsync(asset(models[key])),motions]).then(([model,library])=>{
        const rig=mountAvatar(model,library,[],key);
        return {rig,key};
      }).catch(e=>{cache.delete(key);throw e;}));
    }
    return cache.get(key);
  }
  function restore(){
    if(!posed)return;
    upper.quaternion.copy(upperPose);lower.quaternion.copy(lowerPose);posed=false;
  }
  function activate({rig,key}){
    restore();if(active)group.remove(active.object);
    active=rig;id=key;group.add(rig.object);mode=null;
    upper=rig.object.getObjectByName('enoR_LeftUpperArm');
    lower=rig.object.getObjectByName('enoR_LeftLowerArm');hand=rig.object.getObjectByName('enoR_LeftHand');
    rig.equip(loadEquipment(key));rig.cables?.reset();
    document.querySelector('#identity').textContent=catalogs[key].alias+' / '+catalogs[key].name;
    try{localStorage.setItem('endfield.city.crew',key);}catch{}
  }
  // Aim each link from its sampled animation pose in character space.
  function aim(joint,tip,x,y,z){
    joint.getWorldPosition(a);tip.getWorldPosition(b).sub(a).normalize();
    direction.set(x,y,z).applyQuaternion(group.quaternion).normalize();
    turn.setFromUnitVectors(b,direction);
    joint.getWorldQuaternion(world).premultiply(turn);
    joint.parent.getWorldQuaternion(parent).invert();
    joint.quaternion.slerp(world.premultiply(parent),armWeight);
    joint.updateWorldMatrix(false,true);
  }
  function update(dt,speed,opened){
    if(!active)return;
    restore();
    const next=speed>3?'Jog_Fwd_Loop':speed>.13?'Walk_Loop':'Idle_Loop';
    if(next!==mode){
      const index=active.preview.modes.findIndex(m=>m.clip.name===next);
      if(index>=0)active.preview.choose(index);
      mode=next;
    }
    active.preview.advance(dt);
    armWeight=MathUtils.damp(armWeight,opened?1:0,9,dt);
    if(armWeight>.002 && upper && lower && hand){
      upperPose.copy(upper.quaternion);lowerPose.copy(lower.quaternion);posed=true;
      aim(upper,lower,.56,-.48,.67);aim(lower,hand,-.68,.64,.36);
    }
    active.cables?.update(dt);
  }
  return {group,prepare,activate,update,get id(){return id;},get wrist(){return hand;},
    get preview(){return active?.preview;},equip(s){active?.equip(s);},palette(k){return active?.palette?.(k);},
    resetClock(){active?.cables?.reset();},reset(){},turn(){},draw(){}};
}
