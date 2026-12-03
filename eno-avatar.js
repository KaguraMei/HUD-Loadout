import * as T from 'three';
import {enoSlots} from './eno-equipment.js';
import garmentBinds from './eno-bind-poses.js';

function restoreGarmentBinds(objects){
  for(const [name,corrections] of Object.entries(garmentBinds)){
    objects.get(name).traverse(mesh=>{
      if(!mesh.isSkinnedMesh)return;
      const {bones,boneInverses}=mesh.skeleton;
      const inverses=boneInverses.map((inverse,i)=>{
        const correction=corrections[bones[i].userData.name];
        return correction?inverse.clone().multiply(new T.Matrix4().fromArray(correction)):inverse.clone();
      });
      // Share animated joints, but keep this garment's inverse bind matrices.
      mesh.bind(new T.Skeleton(bones,inverses),mesh.bindMatrix);
      mesh.boundingBox=null;mesh.boundingSphere=null;
    });
  }
}

export function assembleEno(root,objects){
  restoreGarmentBinds(objects);
  const parts=new Map(),sockets=[];
  const hand=objects.get('enoR_RightHand');
  const knuckle=objects.get('enoR_RightMiddle1');
  const fingers=[];
  for(const name of ['Thumb','Pointer','Middle','Ring','Pinky']){
    for(let i=1;i<=3;i++)fingers.push({bone:objects.get('enoR_Right'+name+i),grip:new T.Quaternion(),pose:new T.Quaternion()});
  }
  let holding=false,posed=false,stowed=false,aiming=false;
  function restoreHand(){
    if(!posed)return;
    for(const {bone,pose} of fingers)bone.quaternion.copy(pose);
    posed=false;
  }
  function poseHand(){
    if(!holding||stowed||aiming)return;
    for(const {bone,pose,grip} of fingers){pose.copy(bone.quaternion);bone.quaternion.copy(grip);}
    posed=true;
  }
  const palm=hand.getWorldPosition(new T.Vector3()).lerp(knuckle.getWorldPosition(new T.Vector3()),.82);
  palm.y-=.019;
  for(const item of enoSlots.flatMap(slot=>slot.items)){
    const part=objects.get(item.node);
    if(!part)throw Error('Eno3D 缺少节点 '+item.node);
    parts.set(item.entry,part);
    if(item.bone){
      if(item.offset)part.position.add(new T.Vector3(...item.offset));
      objects.get('enoR_'+item.bone).attach(part);
    }
  }
  // The accessory rigs are siblings of the body. Keep their bind matrices and
  // unit conversions together when moving the complete rig to a palm socket.
  const rifle=parts.get('rifle'),optic=parts.get('optic');
  const rail=objects.get('grytac_GSRRM_FC').getWorldPosition(new T.Vector3());
  optic.position.add(rail.sub(new T.Vector3(-.653,1.476,.018)));
  rifle.attach(optic);
  const holsters=new Map();
  for(const item of enoSlots.at(-1).items.filter(item=>item.grip)){
    const socket=new T.Group();socket.name='palm_'+item.entry;
    root.add(socket);socket.position.fromArray(item.grip);
    socket.attach(parts.get(item.entry));socket.position.copy(palm);
    hand.attach(socket);sockets.push(socket);
    const holster=new T.Group(),long=item.entry==='rifle';
    holster.name='carry_'+item.entry;
    holster.position.set(...(long?[-.015,1.26,-.142]:[-.153,.97,-.04]));
    holster.quaternion.setFromRotationMatrix(new T.Matrix4().lookAt(
      long?new T.Vector3(.36,.93,-.045):new T.Vector3(.06,-.96,-.19),new T.Vector3(),long?new T.Vector3(.93,-.36,0):new T.Vector3(0,0,-1)));
    root.add(holster);objects.get(long?'enoR_Chest':'enoR_Hip').attach(holster);
    holsters.set(socket,holster);
  }
  // This MotionSmith take places the left palm near the shoulder and the
  // right hand farther forward. Use the grip side of the recorded pose.
  const leftHand=objects.get('enoR_LeftHand'),aimSocket=new T.Group();
  aimSocket.name='aim_rifle';root.add(aimSocket);
  aimSocket.position.copy(leftHand.getWorldPosition(new T.Vector3()))
    .lerp(objects.get('enoR_LeftMiddle1').getWorldPosition(new T.Vector3()),.72);
  leftHand.attach(aimSocket);
  const supportTilt=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),.20);
  const rifleSocket=sockets.find(socket=>socket.name==='palm_rifle');
  const target=new T.Vector3(),origin=new T.Vector3(),up=new T.Vector3(),rotation=new T.Quaternion(),basis=new T.Matrix4();
  // These clothing fit keys are part of the export. The scene saved the jacket
  // lowered and the trousers fitted to a different body shape.
  function morph(node,key,value){
    const mesh=objects.get(node),index=mesh.morphTargetDictionary?.[key];
    if(index!==undefined)mesh.morphTargetInfluences[index]=Number(value);
  }
  morph('WindbreakerVerKa','Wivka_UG',0);
  morph('WindbreakerVerKa','Wivka_Lowered',0);
  morph('YogaPants','YogaPants_buttBthigh',0);
  return {parts,restoreHand,poseHand,carry(hide){
    if(hide===stowed)return;
    restoreHand();stowed=hide;
    for(const socket of sockets){
      const part=parts.get(socket.name.slice(5));
      (hide?holsters.get(socket):socket).add(part);
    }
  },aimRifle(aim){
    if(aim!==aiming){
      restoreHand();aiming=aim;
      if(!stowed)(aim?aimSocket:rifleSocket).add(rifle);
    }
    if(!aim)return;
    knuckle.getWorldPosition(target);aimSocket.getWorldPosition(origin);
    up.set(0,1,0);
    basis.lookAt(target,origin,up);
    aimSocket.quaternion.copy(leftHand.getWorldQuaternion(rotation).invert())
      .multiply(rotation.setFromRotationMatrix(basis)).multiply(supportTilt);
  },equipFit(selection){
    const has=key=>selection.has(key);
    restoreHand();holding=has('rifle')||has('pistol');poseHand();
    objects.get('e3_tanktopVerKa').visible=!has('shirt')&&!has('jacket');
    morph('WolfcutVerKaLong','WolfcutVerKaLong_Helmed',has('helmet'));
    morph('WolfcutVerKaLong','WolfcutVerKaLong_Ballcapped',has('cap'));
    morph('enov3_torVKa','e3_ShrinkLegs',has('trousers'));
    morph('enov3_torVKa','e3_ShrinkButt',has('trousers'));
    morph('enov3_torVKa','e3_WearSpats',has('trousers'));
    morph('enov3_torVKa','e3_ShrinkFeet',has('boots'));
    morph('enov3_torVKa','e3_ShrinkHands',has('gloves'));
    morph('enov3_torVKa','e3_WearCropTop',has('shirt'));
    morph('enov3_torVKa','e3_ShirtBandWindbreaker',0);
    morph('enov3_torVKa','e3_ThinnerArms',0);
    // 保险：下面几个形变会把手臂收缩成细丝（实测上臂半径 e3_ShrinkArms=15mm、
    // dongtanjacket=9.5mm，正常 44mm），且 FBX 导出的默认权重非零。
    // 它们不属于任何装备组合，任何情况下都强制归零。
    morph('enov3_torVKa','e3_ShrinkArms',0);
    morph('enov3_torVKa','e3_ShrinkLowerArms',0);
    morph('enov3_torVKa','enov3_torVeKa_dongtanjacket',0);
    morph('enov3_torVKa','e3_ThinnerArms',0);
    morph('enov3_torVKa','enov3_torVKa_shortenedfingers',0);
    morph('TightShirtCrop','TightShirtCrop_Jacketed',has('jacket'));
    morph('WindbreakerVerKa','Wivka_pc',has('vest')||has('plate'));
    morph('SalientMore_PlateCarrier_f','SalientMore_PlateCarrier_windbreaker',has('jacket'));
  },fit(){
    for(const {bone,grip} of fingers)grip.copy(bone.quaternion);
    const inverse=hand.getWorldQuaternion(new T.Quaternion()).invert();
    for(const socket of sockets){
      const forward=socket.name==='palm_rifle'?new T.Vector3(-.29,-.77,.57):new T.Vector3(-.18,-.84,.52);
      const frame=new T.Matrix4().lookAt(forward,new T.Vector3(),new T.Vector3(0,1,0));
      socket.quaternion.copy(inverse).multiply(new T.Quaternion().setFromRotationMatrix(frame));
    }
  }};
}
