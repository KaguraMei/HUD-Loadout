import {CatmullRomCurve3, MathUtils, Quaternion, Vector3} from 'three';

const roots = ['usb-c_collar_TailL1', 'usb-c_collar_TailR1', 'usb-c_tail_Tail1',
  'usb-c_tail_Tail1.001', 'usb-c_tail_Tail1.002'];
const step = 1 / 120;
const drag = Math.exp(-3.2 * step);
const down = new Vector3(0, -1, 0);

function buildChain(first) {
  const links = [];
  const distances = [0];
  for (let bone = first; bone; ) {
    const tip = bone.children.find(child => child.isBone);
    if (!tip) break;
    const length = bone.getWorldPosition(new Vector3()).distanceTo(tip.getWorldPosition(new Vector3()));
    links.push({bone, tip, pose: new Quaternion(), length});
    distances.push(distances.at(-1) + length);
    bone = tip;
  }
  // A short fixed sleeve at the socket, then freely moving spans.
  const total = distances.at(-1);
  const spans = Math.max(4, Math.ceil(total / .085));
  const fractions = [0, .08, ...Array.from({length: spans}, (_, i) => .08 + .92 * (i + 1) / spans)];
  const particles = fractions.map(f => ({
    distance: f * total, pos: new Vector3(), previous: new Vector3(), rest: new Vector3(),
  }));
  const curve = new CatmullRomCurve3(particles.map(p => p.pos));
  for (let i = 0; i < links.length; i++) {
    const d = distances[i + 1] / total;
    const j = Math.max(1, fractions.findIndex(f => f >= d - 1e-8));
    links[i].u = (j - 1 + (d - fractions[j-1]) / (fractions[j] - fractions[j-1])) / (fractions.length - 1);
  }
  return {links, particles, curve, lastPin: new Vector3(), total, visible:true, restart:true, posed:false};
}

export function createCablePhysics(objects, root) {
  const chains = roots.map(name => buildChain(objects.get(name)));
  const capsules = [
    ['Hip','Chest',.127], ['Chest','Neck',.103],
    ['LeftUpperLeg','LeftLowerLeg',.073], ['RightUpperLeg','RightLowerLeg',.073],
  ].map(([start,end,radius]) => ({a:objects.get('enoR_'+start), b:objects.get('enoR_'+end),
    origin:new Vector3(), axis:new Vector3(), radius}));
  const point = new Vector3(), direction = new Vector3(), delta = new Vector3(), start = new Vector3();
  const parent = new Quaternion(), inverse = new Quaternion(), turn = new Quaternion();
  let applied = false, reset = true, accumulator = 0;

  function restore() {
    if (!applied) return;
    for (const chain of chains) {
      if (!chain.posed) continue;
      for (const {bone,pose} of chain.links) bone.quaternion.copy(pose);
      chain.posed=false;
    }
    applied = false;
  }

  function separate(pos, scale) {
    for (const {origin,axis,radius} of capsules) {
      delta.subVectors(pos,origin);
      delta.addScaledVector(axis,-MathUtils.clamp(delta.dot(axis)/Math.max(axis.lengthSq(),1e-8),0,1));
      const d = delta.length(), r = radius*scale;
      if (d < r && d > 1e-7) pos.addScaledVector(delta,(r-d)/d);
    }
    pos.y = Math.max(pos.y,.008*scale);
  }

  function prepare({particles,links,total},scale) {
    const first = links[0].bone;
    first.updateWorldMatrix(true,true);
    start.setFromMatrixPosition(first.matrixWorld);
    direction.setFromMatrixPosition(links[0].tip.matrixWorld).sub(start).normalize();
    particles[0].rest.copy(start);
    for (let i=1;i<particles.length;i++) {
      const p=particles[i], prev=particles[i-1];
      // Shape at rest keeps the strain relief pointing out of the socket.
      const bend=MathUtils.smoothstep(prev.distance/total,0,.60);
      delta.copy(direction).lerp(down,bend).normalize();
      if (prev.rest.y < .015*scale && delta.y<0) delta.set(direction.x,0,direction.z).normalize();
      p.rest.copy(prev.rest).addScaledVector(delta,(p.distance-prev.distance)*scale);
      if(i>1) separate(p.rest,scale);
    }
    for (const link of links) link.pose.copy(link.bone.quaternion);
  }

  function simulate({particles,lastPin},scale,alpha) {
    const pin=particles[1];
    pin.pos.lerpVectors(lastPin,pin.rest,alpha);
    for(let i=2;i<particles.length;i++) {
      const p=particles[i];
      delta.subVectors(p.pos,p.previous).multiplyScalar(drag);
      p.previous.copy(p.pos);
      p.pos.add(delta);
      p.pos.y -= 6.5*scale*step*step;
      delta.subVectors(p.rest,p.pos);
      p.pos.addScaledVector(delta,(i===2?80:10)*step*step);
    }
    for(let pass=0;pass<7;pass++) {
      for(let i=2;i<particles.length;i++) {
        const p=particles[i], prev=particles[i-1];
        delta.subVectors(p.pos,prev.pos);
        const length=delta.length();
        if(length>1e-8){
          delta.multiplyScalar((length-(p.distance-prev.distance)*scale)/length);
          if(i>2) prev.pos.addScaledVector(delta,.5);
          p.pos.addScaledVector(delta,i===2?-1:-.5);
        }
        separate(p.pos,scale);
      }
    }
  }

  function skin({links,curve},scale) {
    links[0].bone.parent.getWorldQuaternion(parent);
    start.setFromMatrixPosition(links[0].bone.matrixWorld);
    for(const {bone,tip,u,length} of links) {
      curve.getPoint(Math.min(1,u),point);
      direction.subVectors(point,start);
      if(direction.lengthSq()>1e-14){
        direction.normalize();
        start.addScaledVector(direction,length*scale);
        direction.applyQuaternion(inverse.copy(parent).invert());
        delta.copy(tip.position).normalize().applyQuaternion(bone.quaternion);
        bone.quaternion.premultiply(turn.setFromUnitVectors(delta,direction));
      }
      parent.multiply(bone.quaternion);
    }
  }

  return {restore, reset(){reset=true;accumulator=0;}, equip(selection){
    for(const chain of chains){
      const visible=selection.has(chain.links[0].bone.name.startsWith('usb-c_collar')?'nowPlaying':'volume');
      if(visible!==chain.visible)chain.restart=true;
      chain.visible=visible;
    }
  }, update(dt,reduced=false) {
    restore();
    if(!chains.some(chain=>chain.visible))return;
    const scale=root.getWorldScale(point).y;
    for(const c of capsules){
      c.a.getWorldPosition(c.origin);
      c.b.getWorldPosition(c.axis).sub(c.origin);
    }
    accumulator+=Math.min(Math.max(dt,0),.1);
    const steps=Math.floor(accumulator/step);
    accumulator-=steps*step;
    for(const chain of chains){
      if(!chain.visible)continue;
      prepare(chain,scale);
      const {particles,lastPin}=chain;
      particles[0].pos.copy(particles[0].rest);
      if(reset || chain.restart || reduced){
        for(const p of particles){p.pos.copy(p.rest);p.previous.copy(p.rest);}
      }else{
        for(let i=0;i<steps;i++) simulate(chain,scale,(i+1)/steps);
      }
      particles[1].pos.copy(particles[1].rest);
      lastPin.copy(particles[1].rest);
      skin(chain,scale);
      chain.restart=false;chain.posed=true;
    }
    reset=false;applied=true;
  }};
}
