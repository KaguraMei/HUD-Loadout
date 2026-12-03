import {createWorldBuilder} from './worldBuilder.js';
import {buildBuildings} from './buildings.js';
import {buildStreet,streetObstacles} from './street.js';
import {createMaterials,randomSequence} from './surfaces.js';

export function buildQuarter(){
  const b=createWorldBuilder(),m=createMaterials(),rand=randomSequence(1956);
  const solids=[];
  const solid=(x,z,width,length,height)=>solids.push({x,z,width,length,height});
  buildBuildings(b,m);buildStreet(b,m);
  b.box(m.asphalt,[0,-.09,54],[18,.16,51]);
  for(const [x,z,w,h] of [[-10,38,9,14],[10,40,8,11],[-6,55,13,18],[9,60,14,23],[0,73,14,12]]){
    b.box(m.walls[3],[x,h/2,z],[w,h,10]);
    b.box(m.frost,[x,h+.08,z],[w+.24,.17,10.25]);
    for(let floor=2;floor<h-1;floor+=2.8)for(let col=-w/2+1;col<w/2-.3;col+=2.3){
      b.box(m.window[(Math.floor(floor+col)+12)%5],[x+col,floor,z-5.06],[1.05,1.5,.09]);
    }
  }
  streetObstacles.forEach(({x,z,width,length})=>solid(x,z,width,length,1.55));
  for(const [x,z] of [[-5.8,-8.9],[6.12,-16.2],[-5.85,9.6],[5.44,-21.7],[-5.58,-10.9]])solid(x,z,1.2,2.3,1.6);
  // The east wall opens into the shell of a small freight depot.
  solid(-13,-27,12,110,25);solid(13,11.5,12,24,25);solid(13,-46,12,69,25);
  solid(16,-6.25,1,13,11);
  for(const z of [-.8,-11.7]){
    b.box(m.walls[3],[11.2,2.3,z],[9.3,4.6,.54]);solid(11.2,z,9.3,.54,4.6);
  }
  b.box(m.granite,[11.5,.025,-6.25],[10,.12,11.1]);
  b.box(m.walls[1],[16,4.9,-6.25],[.72,9.8,11.8]);
  function skeleton(x,z,side){
    for(let bay=0;bay<4;bay++){
      const p=z+bay*2.6;
      const h=bay===2?2.7:bay===1?5.9:8+rand()*2;
      for(const dx of [0,3.2]){
        const xx=x+side*dx;
        b.box(m.concrete,[xx,h/2,p],[.46,h,.48]);solid(xx,p,.5,.5,h);
        for(const k of [-1,1])b.pole([xx+k*.13,h-.1,p],[xx+k*.18,h+.42+rand()*.55,p+.13],.035,m.rail);
      }
      if(bay!==2){
        b.box(m.granite,[x+side*1.58,3.34,p+.34],[3.67,.44,1.44],[.055*bay,0,.035]);
        b.box(m.frost,[x+side*1.58,3.57,p+.34],[3.67,.045,1.42],[.055*bay,0,.035]);
      }
      if(bay===0||bay===3)b.box(m.granite,[x+side*1.6,h-.42,p],[3.76,.55,.61]);
    }
  }
  skeleton(7.25,-10.28,1);skeleton(-7.15,-30,-1);
  for(const [x,z,spread] of [[4.9,-.8,1.25],[-4.8,-12.6,1.3],[8.2,-9.7,1.3],[-2.9,-24,1.5],[4.3,-40,1.2]]){
    for(let i=0;i<32;i++){
      const angle=rand()*Math.PI*2,rad=rand()*spread;
      const xx=x+Math.sin(angle)*rad,zz=z+Math.cos(angle)*rad;
      const sz=.15+rand()*.48,h=sz*.62;
      b.drift(i%4?m.concrete:m.frost,[xx,.08+h*.43,zz],[sz*1.7,h,sz],[rand()*.55,angle,rand()*.5]);
    }
    solid(x,z,spread*1.15,spread*1.15,.62);
  }
  // A partly collapsed overhead walkway silhouettes the street's first junction.
  for(const side of [-1,1]){
    const length=side<0?6:4.2,x=side*(7-length/2);
    b.box(m.granite,[x,5.85,-17],[length,.48,2.24],[0,0,side*.055]);
    b.box(m.snow,[x,6.11,-17],[length,.06,2.2],[0,0,side*.055]);
    for(const edge of [-1,1]){
      const z=-17+edge;
      b.pole([side*7,7.19,z],[side*(7-length),6.9,z],.073,m.warning);
      for(let j=0;j<length;j+=1.14)b.pole([side*(7-j),5.99,z],[side*(7-j),7.14-j*.04,z],.037,m.rail);
      for(let j=0;j<3;j++)b.pole([side*(7-length+.34),5.86,z+j*.13],[side*(7-length-.47-rand()*.5),5.3-rand()*.7,z+j*.13],.035,m.rail);
    }
  }
  b.box(m.warning,[-2.9,.43,-24],[2.5,.75,.62],[0,.23,.12]);
  return {object:b.finish(),solids};
}

export function blocked(x,z,solids){
  if(x < -6.53 || x>15.2 || z< -66 || z>18)return true;
  return solids.some(s=>Math.abs(x-s.x)<s.width/2+.24 && Math.abs(z-s.z)<s.length/2+.24);
}

// Earliest intersection with an expanded obstacle along a world-space segment.
export function clearance(from,to,solids,pad=.14){
  let first=1;
  for(const s of solids){
    let lo=0,hi=first;
    for(const [axis,min,max] of [['x',s.x-s.width/2-pad,s.x+s.width/2+pad],['z',s.z-s.length/2-pad,s.z+s.length/2+pad],['y',-.35,s.height+pad]]){
      const v=to[axis]-from[axis],a=from[axis];
      if(Math.abs(v)<.00001){if(a<min||a>max){hi=-1;break;}continue;}
      const t=(min-a)/v,u=(max-a)/v;lo=Math.max(lo,Math.min(t,u));hi=Math.min(hi,Math.max(t,u));
      if(lo>hi)break;
    }
    if(lo<=hi)first=lo;
  }
  return first;
}
