import React,{useEffect,useMemo} from 'react';
import {createRoot} from 'react-dom/client';
import {Canvas,useFrame,useThree} from '@react-three/fiber';
import {Vector3,MathUtils,Color,FogExp2,Points,PointsMaterial,BufferGeometry,Float32BufferAttribute,PMREMGenerator} from 'three';
import {RoomEnvironment} from 'hud/vendor/RoomEnvironment.js';
import {createStreet,spawn} from './environment/abandonedStreet.js';
import {randomSequence} from './environment/surfaces.js';
import {createCrew} from './crew.js';
import {createProjector} from './projector.js';

const stage=document.querySelector('#street'),surface=document.querySelector('#world');
const status=document.querySelector('#loading'),link=document.querySelector('#link');
const bearing=document.querySelector('#heading');
const held=new Set(),control={yaw:0,pitch:.035,drag:null};
const shortest=(from,to)=>Math.atan2(Math.sin(to-from),Math.cos(to-from));
function inputs(projector){
  function toggle(){
    if(link.disabled)return;
    held.clear();control.drag=null;projector.set(!projector.open);
  }
  link.onclick=toggle;
  function key(e){
    if(e.ctrlKey||e.altKey||e.metaKey)return;
    if(e.code==='KeyE'||(e.code==='Escape'&&projector.open)){
      e.preventDefault();if(!e.repeat)toggle();return;
    }
    if(!projector.open && /^(Key[WASD]|Shift(Left|Right)|Arrow(Left|Right|Up|Down))$/.test(e.code)){
      e.preventDefault();held.add(e.code);
    }
  }
  const up=e=>held.delete(e.code),clear=()=>{held.clear();control.drag=null;};
  function down(e){
    if(!projector.open&&e.button===0){control.drag={id:e.pointerId,x:e.clientX,y:e.clientY};surface.setPointerCapture(e.pointerId);}
  }
  function move(e){
    const d=control.drag;if(!d||d.id!==e.pointerId)return;
    control.yaw-=(e.clientX-d.x)*.004;control.pitch=MathUtils.clamp(control.pitch+(e.clientY-d.y)*.003,-.29,.33);
    d.x=e.clientX;d.y=e.clientY;
  }
  const release=()=>{control.drag=null;};
  window.addEventListener('keydown',key);window.addEventListener('keyup',up);window.addEventListener('blur',clear);
  document.addEventListener('visibilitychange',clear);
  surface.addEventListener('pointerdown',down);surface.addEventListener('pointermove',move);
  surface.addEventListener('lostpointercapture',release);
  const pad=document.querySelector('#pad');
  const touch=e=>{const b=e.target.closest('button');if(!b||projector.open)return;e.preventDefault();b.setPointerCapture(e.pointerId);held.add(b.dataset.key);};
  const lift=e=>{held.delete(e.target.dataset.key);};
  pad.addEventListener('pointerdown',touch);pad.addEventListener('lostpointercapture',lift);
  return ()=>{
    link.onclick=null;clear();
    window.removeEventListener('keydown',key);window.removeEventListener('keyup',up);window.removeEventListener('blur',clear);
    document.removeEventListener('visibilitychange',clear);
    surface.removeEventListener('pointerdown',down);surface.removeEventListener('pointermove',move);surface.removeEventListener('lostpointercapture',release);
    pad.removeEventListener('pointerdown',touch);pad.removeEventListener('lostpointercapture',lift);
  };
}

function flakes(){
  const rand=randomSequence(2016),pts=[];
  for(let i=0;i<980;i++)pts.push((rand()-.5)*34,rand()*15,(rand()-.5)*38);
  const geo=new BufferGeometry().setAttribute('position',new Float32BufferAttribute(pts,3));
  return new Points(geo,new PointsMaterial({color:0xe8ede7,size:.028,transparent:true,opacity:.62,depthWrite:false}));
}
function Street(){
  const {scene,gl}=useThree();
  const env=useMemo(createStreet,[]),crew=useMemo(createCrew,[]);
  const projection=useMemo(()=>createProjector(crew,env.clearance),[crew,env]);
  const snow=useMemo(flakes,[]);
  const state=useMemo(()=>({player:spawn.clone(),velocity:new Vector3(),wish:new Vector3(),
    heading:Math.PI,cameraAim:new Vector3(),cameraWish:new Vector3(),look:new Vector3(),origin:new Vector3(),
    openBlend:0,lastBearing:-1,first:true}),[]);
  useEffect(()=>{
    scene.background=new Color('#afbec7');scene.fog=new FogExp2('#aeb8bc',.017);
    const room=new RoomEnvironment(),pmrem=new PMREMGenerator(gl),envmap=pmrem.fromScene(room,.05);
    scene.environment=envmap.texture;scene.environmentIntensity=.32;room.dispose();pmrem.dispose();
    gl.shadowMap.autoUpdate=false;
    const cleanup=inputs(projection);
    let disposed=false;
    async function enter(){
      let id='inh3nu';try{if(localStorage.getItem('endfield.city.crew')==='eno3d')id='eno3d';}catch{}
      try{
        const [next]=await Promise.all([crew.prepare(id),env.load()]);if(disposed)return;
        const y=env.heightAt(spawn.x,spawn.z);
        if(y===null||!env.canStand(spawn.x,spawn.z,y))throw Error('街区入口不可通行');
        state.player.y=y;crew.group.position.copy(state.player);crew.activate(next);
        gl.shadowMap.needsUpdate=true;
        if(id==='eno3d'){let key;try{key=localStorage.getItem('endfield.eno3d.palette');}catch{}if(key)await crew.palette(key);}
        link.disabled=false;status.replaceChildren();
      }catch(err){
        status.textContent='无法载入街区或角色 · '+err.message;
        const retry=document.createElement('button');retry.textContent='重试';retry.onclick=enter;status.append(retry);
      }
    }
    enter();return ()=>{disposed=true;cleanup();envmap.dispose();};
  },[scene,gl,crew,projection,env,state]);
  useFrame(({camera,size},delta)=>{
    const s=state,dt=Math.min(.08,delta),open=projection.open;
    const mobile=size.width/size.height<.83;
    s.openBlend=MathUtils.damp(s.openBlend,open?1:0,7,dt);
    if(!open)control.yaw+=((+held.has('ArrowLeft'))-(+held.has('ArrowRight')))*dt*1.65;
    const sin=Math.sin(control.yaw),cos=Math.cos(control.yaw);
    const lateral=Number(held.has('KeyD'))-Number(held.has('KeyA'));
    const front=Number(held.has('KeyW')||held.has('ArrowUp'))-Number(held.has('KeyS')||held.has('ArrowDown'));
    const sprint=held.has('ShiftLeft')||held.has('ShiftRight');
    const pace=crew.pace(sprint);
    s.wish.set(lateral*cos-front*sin,0,-front*cos-lateral*sin).normalize().multiplyScalar(pace);
    s.velocity.lerp(s.wish,1-Math.exp(-dt*13));
    if(open||!crew.id||s.velocity.lengthSq()<.001)s.velocity.set(0,0,0);
    const ox=s.player.x,oz=s.player.z;
    if(s.velocity.x && env.canStand(ox+s.velocity.x*dt,oz,s.player.y))s.player.x+=s.velocity.x*dt;
    if(s.velocity.z && env.canStand(s.player.x,oz+s.velocity.z*dt,s.player.y))s.player.z+=s.velocity.z*dt;
    const dx=s.player.x-ox,dz=s.player.z-oz,speed=Math.hypot(dx,dz)/Math.max(dt,.0001);
    if(speed>.12)s.heading+=shortest(s.heading,Math.atan2(dx,dz))*(1-Math.exp(-dt*12));
    if(dx||dz)s.player.y=env.heightAt(s.player.x,s.player.z)??s.player.y;
    crew.group.position.copy(s.player);
    crew.group.rotation.y=s.heading;crew.update(dt,speed,open,sprint);
    const blend=s.openBlend,orbit=control.yaw+shortest(control.yaw,s.heading+.58)*blend;
    const cs=Math.cos(orbit),sn=Math.sin(orbit),shoulder=(mobile?.16:.39)*(1-blend)-blend*(mobile?.06:.32);
    const dist=(mobile?3.65:3.4)+blend*.31;
    s.origin.copy(crew.group.position);s.origin.y+=1.35;
    s.cameraWish.copy(s.origin);s.cameraWish.x+=sn*dist+cs*shoulder;
    s.cameraWish.z+=cs*dist-sn*shoulder;s.cameraWish.y+=.58+control.pitch*2;
    let clip=env.clearance(s.origin,s.cameraWish,.18);
    s.cameraWish.lerpVectors(s.origin,s.cameraWish,Math.max(.045,clip-.025));
    s.cameraAim.copy(s.origin);
    s.cameraAim.x+=cs*shoulder-sn*(1-blend)*1.8;
    s.cameraAim.z-=sn*shoulder+cs*(1-blend)*1.8;
    s.cameraAim.y-=.09+control.pitch*2.4;
    if(s.first){camera.position.copy(s.cameraWish);s.look.copy(s.cameraAim);s.first=false;}
    const damp=1-Math.exp(-dt*12);
    camera.position.lerp(s.cameraWish,damp);
    clip=env.clearance(s.origin,camera.position,.14);
    if(clip<1)camera.position.lerpVectors(s.origin,camera.position,Math.max(.03,clip-.015));
    s.look.lerp(s.cameraAim,damp);camera.lookAt(s.look);
    projection.update(camera,size.width,size.height);
    snow.position.copy(s.player);
    const p=snow.geometry.attributes.position;
    for(let i=0;i<p.count;i++){const y=p.getY(i)-dt*(.4+i%5*.085);p.setY(i,y<0?15:y);}
    p.needsUpdate=true;
    const degrees=Math.round(MathUtils.euclideanModulo(-control.yaw*180/Math.PI,360))%360;
    if(s.lastBearing!==degrees){bearing.value=['N','NE','E','SE','S','SW','W','NW'][Math.round(degrees/45)%8]+' · '+String(degrees).padStart(3,'0')+'°';s.lastBearing=degrees;}
  });
  return <><hemisphereLight args={['#dbe8f4','#6f747a',1.15]}/>
    <directionalLight color="#fff0d8" intensity={2.0} position={[-24,32,18]} castShadow
      shadow-mapSize={[2048,2048]} shadow-camera-left={-45} shadow-camera-right={45}
      shadow-camera-top={48} shadow-camera-bottom={-48} shadow-camera-near={.5}
      shadow-camera-far={110} shadow-normalBias={.035} shadow-bias={-.00012}/>
    <directionalLight color="#bfd7e6" intensity={.44} position={[3,5,7]}/>
    <primitive object={env.object}/><primitive object={crew.group}/><primitive object={projection.effects}/><primitive object={snow}/></>;
}

createRoot(surface).render(<Canvas shadows camera={{fov:49,near:.035,far:170}} dpr={[1,1.5]} gl={{antialias:true,alpha:false,powerPreference:'high-performance'}}><Street/></Canvas>);
