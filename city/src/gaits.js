import {AnimationClip,MathUtils,Quaternion} from 'three';

// Matching left-foot contacts from the 30 fps MotionSmith recordings.
// Use the middle strides so repeated playback skips the lead-in and braking.
export const gaits={
  walk_forward_take3:{first:26,last:137,pace:1.16},
  jog_forward_take2:{first:46,last:123,pace:2.47},
  rifle_aim_walk_take1:{first:38,last:123,pace:1.32},
};

export function strideLoop(clip,{first,last}){
  const frames=last-first;
  const tracks=clip.tracks.map(track=>{
    const width=track.getValueSize(),sample=track.createInterpolant();
    const values=new Float32Array((frames+1)*width),times=new Float32Array(frames+1);
    const start=sample.evaluate(first/30).slice();
    for(let i=0;i<=frames;i++){
      times[i]=i/30;
      const value=sample.evaluate((first+i)/30);
      values.set(value,i*width);
      if(i<=frames-5)continue;
      const blend=MathUtils.smoothstep(i,frames-5,frames);
      if(track.ValueTypeName==='quaternion'){
        Quaternion.slerpFlat(values,i*width,value,0,start,0,blend);
      }else{
        for(let k=0;k<width;k++)values[i*width+k]=MathUtils.lerp(value[k],start[k],blend);
      }
    }
    return new track.constructor(track.name,times,values);
  });
  return new AnimationClip(clip.name,frames/30,tracks);
}
