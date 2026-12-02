import * as T from 'three';

// Both rigs face +Z and have a T bind pose. Transfer the source's world
// rotation delta into each target joint's own parent frame. This also
// handles the extra spine link and different local axes on the two rigs.
function jointNames(){
  const pairs=[['DEF-hips','Hip'],['DEF-spine.001','Spine'],['DEF-spine.003','Chest'],['DEF-neck','Neck'],['DEF-head','Head']];
  for(const [suffix,side] of [['L','Left'],['R','Right']]){
    for(const [a,b] of [['shoulder','Shoulder'],['upper_arm','UpperArm'],['forearm','LowerArm'],['hand','Hand'],['thigh','UpperLeg'],['shin','LowerLeg'],['foot','Ankle'],['toe','Toes']])
      pairs.push(['DEF-'+a+'.'+suffix,side+b]);
    for(const [a,b] of [['f_index','Pointer'],['f_middle','Middle'],['f_ring','Ring'],['f_pinky','Pinky'],['thumb','Thumb']])
      for(let i=1;i<=3;i++)pairs.push(['DEF-'+a+'.0'+i+'.'+suffix,side+b+i]);
  }
  return pairs;
}
function mannyPairs(){
  const pairs=[['pelvis','Hip'],['spine_02','Spine'],['spine_05','Chest'],['neck_02','Neck'],['head','Head']];
  for(const [suffix,side] of [['l','Left'],['r','Right']]){
    for(const [src,dst] of [['clavicle','Shoulder'],['upperarm','UpperArm'],['lowerarm','LowerArm'],['hand','Hand'],['thigh','UpperLeg'],['calf','LowerLeg'],['foot','Ankle'],['ball','Toes']])
      pairs.push([src+'_'+suffix,side+dst]);
    for(const [src,dst] of [['index','Pointer'],['middle','Middle'],['ring','Ring'],['pinky','Pinky'],['thumb','Thumb']])
      for(let i=1;i<=3;i++)pairs.push([src+'_0'+i+'_'+suffix,side+dst+i]);
  }
  return pairs;
}

export function retarget(library,avatar,manny=false){
  const src=library.scene;
  src.updateMatrixWorld(true);avatar.updateMatrixWorld(true);
  // GLTFLoader sanitizes punctuation in track target names. Raw node names
  // remain available in userData, as required to disambiguate the various rigs.
  const named=new Map();src.traverse(o=>named.set(o.userData.name||o.name,o));
  const mixer=new T.AnimationMixer(src);
  const reference=manny && T.AnimationClip.findByName(library.animations,'TPose');
  if(reference){
    mixer.clipAction(reference).play();mixer.update(0);
    function heading(left,right){
      const axis=left.getWorldPosition(new T.Vector3()).sub(right.getWorldPosition(new T.Vector3()));
      return Math.atan2(axis.x,axis.z);
    }
    src.rotation.y+=heading(avatar.getObjectByName('enoR_LeftUpperArm'),avatar.getObjectByName('enoR_RightUpperArm'))
                  -heading(named.get('upperarm_l'),named.get('upperarm_r'));
  }
  const pairs=(manny?mannyPairs():jointNames()).map(([a,b])=>{
    const from=named.get(a),to=avatar.getObjectByName('enoR_'+b);
    if(!to||!from)throw Error('动作骨骼映射缺失 '+a+' / '+b);
    return {from,to,rest:to.quaternion.clone(),offset:from.getWorldQuaternion(new T.Quaternion()).invert().multiply(to.getWorldQuaternion(new T.Quaternion()))};
  });
  function depth(o){let n=0;while(o.parent){o=o.parent;n++;}return n;}
  pairs.sort((a,b)=>depth(a.to)-depth(b.to));
  const hip=pairs.find(p=>p.to.name==='enoR_Hip');
  const srcOrigin=hip.from.getWorldPosition(new T.Vector3()),dstOrigin=hip.to.getWorldPosition(new T.Vector3());
  const stretch=dstOrigin.y/srcOrigin.y;
  const travel=manny && named.get('root'),travelAtRest=travel && travel.getWorldPosition(new T.Vector3());
  if(reference)mixer.stopAllAction();
  const q=new T.Quaternion(),p=new T.Quaternion(),point=new T.Vector3(),travelDelta=new T.Vector3();
  const clips=library.animations.filter(clip=>!manny || !['TPose','RestPose'].includes(clip.name));
  return clips.map(clip=>{
    const action=mixer.clipAction(clip).setLoop(T.LoopOnce,1);
    action.clampWhenFinished=true;action.play();action.paused=true;
    const count=Math.ceil(clip.duration*30),times=[],rotations=pairs.map(()=>[]),positions=[];
    for(let i=0;i<=count;i++){
      const t=i/count*clip.duration;times.push(t);action.time=t;mixer.update(0);src.updateMatrixWorld(true);
      hip.from.getWorldPosition(point).sub(srcOrigin);
      if(travel){
        travel.getWorldPosition(travelDelta).sub(travelAtRest);
        point.x-=travelDelta.x;point.z-=travelDelta.z;
      }
      point.multiplyScalar(stretch).add(dstOrigin);
      hip.to.parent.worldToLocal(point);positions.push(...point.toArray());
      pairs.forEach(({from,to,offset},j)=>{
        from.getWorldQuaternion(q).multiply(offset);
        to.parent.getWorldQuaternion(p).invert();to.quaternion.copy(p.multiply(q)).normalize();
        rotations[j].push(...to.quaternion.toArray());
      });
    }
    action.stop();
    const tracks=pairs.map(({to,rest},i)=>{
      to.quaternion.copy(rest);
      return new T.QuaternionKeyframeTrack(to.name+'.quaternion',times,rotations[i]);
    });
    tracks.push(new T.VectorKeyframeTrack(hip.to.name+'.position',times,positions));
    avatar.updateMatrixWorld(true);
    return new T.AnimationClip(clip.name,clip.duration,tracks);
  });
}
