import * as T from 'three';
import { GLTFLoader } from './vendor/loaders/GLTFLoader.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import { mountAvatar } from './avatar.js';
import bindings from './scene-assets/bindings.js';

const coat = (color, metalness=.28, roughness=.44) => new T.MeshStandardMaterial({color,metalness,roughness});
const yellow=coat(0xfad41f),metal=coat(0x777978,.65);
const block=new T.BoxGeometry(1,1,1);
function part(parent,geom,mat,x,y,z,sx=1,sy=1,sz=1) {
  const m=new T.Mesh(geom,mat);
  m.position.set(x,y,z);m.scale.set(sx,sy,sz);parent.add(m);return m;
}
export async function createCharacter(renderer,initial='inh3nu'){
  const loader=new GLTFLoader();
  const files={inh3nu:'inh3nu-material-preview.glb',eno3d:'eno3d-assembled.glb'};
  const [gltf,library,localMotions]=await Promise.all([
    loader.loadAsync('./assets/'+files[initial]),
    loader.loadAsync('./assets/quaternius-ual.glb'),
    fetch('./assets/motionsmith.json').then(r=>r.json()).then(paths=>
      Promise.all(paths.map(path=>loader.loadAsync('./assets/'+path)))),
  ]);
  let rig=mountAvatar(gltf,library,localMotions,initial);
  const rigs=new Map([[initial,Promise.resolve(rig)]]);
  const scene=new T.Scene(),pivot=new T.Group();scene.add(pivot);pivot.add(rig.object);
  rig.object.scale.setScalar(2.43);
  const room=new RoomEnvironment(), pmrem=new T.PMREMGenerator(renderer);
  scene.environment=pmrem.fromScene(room,.045).texture;scene.environmentIntensity=.42;
  room.dispose();pmrem.dispose();
  scene.add(new T.HemisphereLight(0xfffdf1,0x65665e,.95));
  function sun(x,y,z,color,power){const l=new T.DirectionalLight(color,power);l.position.set(x,y,z);scene.add(l);}
  sun(-4,6,4,0xfffaee,1.75);sun(4,3,1,0xc8d0d2,.62);sun(1,4,-3,0xffea97,1.65);
  const deck=part(scene,new T.CylinderGeometry(1.43,1.39,.06,80),coat(0x212322,.5,.36),0,-.092,0);
  const rim=part(deck,new T.TorusGeometry(1.39,.009,5,112),yellow,0,.05,0);
  rim.rotation.x=Math.PI/2;
  for(let i=0;i<32;i++){
    const a=i*Math.PI/16,r=1.32;
    const tick=part(deck,block,i%4===0?yellow:metal,Math.sin(a)*r,.052,Math.cos(a)*r,.025,.01,i%4===0?.13:.068);
    tick.rotation.y=a;
  }
  const camera=new T.PerspectiveCamera(31,1,.1,100);
  const portrait=matchMedia('(max-aspect-ratio:4/5)');
  const restYaw=.16;
  let targetYaw=restYaw,yaw=restYaw,lastTime=null;
  return {
    get preview(){return rig.preview;},
    prepare(id){
      if(!rigs.has(id))rigs.set(id,loader.loadAsync('./assets/'+files[id])
        .then(asset=>mountAvatar(asset,library,localMotions,id))
        .catch(error=>{rigs.delete(id);throw error;}));
      return rigs.get(id);
    },
    activate(next){
      pivot.remove(rig.object);rig=next;pivot.add(rig.object);rig.object.scale.setScalar(2.43);
      lastTime=null;rig.cables?.reset();
    },
    equip(selection){rig.equip(selection);},
    palette(key){return rig.palette?.(key);},
    resetClock(){lastTime=null;rig.cables?.reset();},
    turn(delta){targetYaw+=delta;},
    reset(){targetYaw=yaw+T.MathUtils.euclideanModulo(restYaw-yaw+Math.PI,Math.PI*2)-Math.PI;},
    draw(renderer,frame,t,w,h,reduced) {
      const lastTimeBefore=lastTime;
      const dt=lastTime===null?0:Math.min(.08,t-lastTime);lastTime=t;
      rig.preview.advance(lastTimeBefore===null?0:t-lastTimeBefore);
      yaw=reduced?targetYaw:T.MathUtils.damp(yaw,targetYaw,17,dt);
      const [qx,qy]=frame.cameraRotation;
      pivot.rotation.y=yaw+qy*.9;
      rig.cables?.update(dt,reduced);
      camera.position.set(0,3.3+qx*1.4,10.8);camera.lookAt(0,2.22,0);
      const offset=portrait.matches?-25:52;
      const [x,y]=frame.project(bindings.center,offset,58);
      const unit=Math.hypot(...frame.project(bindings.center,offset+100,58).slice(0,2).map((v,i)=>v-[x,y][i]))/100;
      const side=unit*(portrait.matches?1020:828);
      renderer.setViewport(x-side/2,h-y-side/2,side,side);
      renderer.render(scene,camera);
      renderer.setViewport(0,0,w,h);
    }
  };
}
