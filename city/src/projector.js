import {BufferGeometry,Float32BufferAttribute,Line,LineBasicMaterial,Mesh,MeshBasicMaterial,Quaternion,RingGeometry,Scene,Vector3,DoubleSide} from 'three';
import {CSS3DObject,CSS3DRenderer} from 'three/addons/renderers/CSS3DRenderer.js';

export function createProjector(crew,clearance){
  const stage=document.querySelector('#street'),button=document.querySelector('#link');
  const css=new CSS3DRenderer({element:document.querySelector('#projection')}),layer=new Scene();
  const box=document.createElement('div'),frame=document.createElement('iframe');
  frame.title='腕部投影 · 角色配装';box.append(frame);
  const panel=new CSS3DObject(box);layer.add(panel);box.style.visibility='hidden';box.inert=true;
  const geo=new BufferGeometry().setAttribute('position',new Float32BufferAttribute(new Float32Array(6),3));
  const ray=new Line(geo,new LineBasicMaterial({color:0xffda36,transparent:true,opacity:.87,toneMapped:false}));
  ray.frustumCulled=false;
  const ring=new Mesh(new RingGeometry(.026,.038,32),new MeshBasicMaterial({color:0xffda36,side:DoubleSide,toneMapped:false}));
  const effects=new Scene();effects.add(ray,ring);effects.visible=false;
  const wrist=new Vector3(),aim=new Vector3(),corner=new Vector3(),anchor=new Vector3(),local=new Vector3();
  const rotate=new Quaternion(),up=new Vector3(0,1,0);
  const lastCamera=new Vector3(Infinity,0,0),lastAngle=new Quaternion();
  let anchorDepth=1,initialActor,readyTask,resolveReady,rejectReady,mount=false,needsPlacement=true;
  let open=false,lastW=0,lastH=0,openedAt=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const session={get actor(){return crew.id||initialActor;},get open(){return open;},character:crew,close:()=>set(false),ready:false,prepared(){session.ready=true;resolveReady();},failed(error){rejectReady(error);}};
  frame.loadoutSession=session;
  function prepare(id){
    if(readyTask)return readyTask;
    initialActor=id;session.initializing=false;
    readyTask=new Promise((resolve,reject)=>{resolveReady=resolve;rejectReady=reject;})
      .catch(error=>{readyTask=null;throw error;});
    frame.onerror=()=>session.failed(Error('腕部配装页载入失败'));
    frame.onload=()=>{
      if(!session.initializing)session.failed(Error('腕部配装页不可用'));
    };
    frame.src='../index.html?wrist=1';mount=true;
    return readyTask;
  }
  function set(value){
    if(!crew.id||!session.ready||value===open)return;
    open=value;effects.visible=value;box.inert=!value;
    box.style.visibility=value?'visible':'hidden';
    if(value){openedAt=performance.now();needsPlacement=true;session.wake?.();}
    else stage.focus({preventScroll:true});
    stage.classList.toggle('projecting',value);
    button.querySelector('span').textContent=value?'收起腕部配装':'展开腕部配装';
    button.setAttribute('aria-expanded',String(value));
  }
  function update(camera,width,height){
    const narrow=width/height<.83,pw=narrow?500:1200,ph=narrow?740:760;
    if(lastW!==width||lastH!==height){
      css.setSize(width,height);lastW=width;lastH=height;needsPlacement=true;
      box.style.width=frame.style.width=pw+'px';box.style.height=frame.style.height=ph+'px';
    }
    // Mount once in its final DOM parent. Moving a live iframe reloads it.
    if(mount){css.render(layer,camera);mount=false;}
    if(!open)return;
    camera.updateMatrixWorld();crew.wrist.getWorldPosition(wrist);
    const hSlope=Math.tan(camera.fov*Math.PI/360),aspect=width/height;
    const fraction=Math.min(narrow?.93:.70,(narrow?.79:.82)*(pw/ph)/aspect);
    const centerX=narrow?0:-.13,centerY=narrow?.025:.055;
    const halfY=fraction*aspect*ph/pw;
    // Hold the panel at torso depth. Only the beam follows the animated wrist.
    if(needsPlacement || lastCamera.distanceToSquared(camera.position)>1e-6 || lastAngle.angleTo(camera.quaternion)>.001){
      local.copy(crew.group.position);local.y+=1.32;
      const rawDepth=Math.max(.45,-local.applyMatrix4(camera.matrixWorldInverse).z-.28);
      let free=1;
      for(const dx of [-1,0,1])for(const dy of [-1,0,1]){
        aim.set((centerX+dx*fraction)*hSlope*aspect*rawDepth,(centerY+dy*halfY)*hSlope*rawDepth,-rawDepth).applyMatrix4(camera.matrixWorld);
        free=Math.min(free,clearance(camera.position,aim,.025));
      }
      anchorDepth=Math.max(.19,rawDepth*free-.05);
      lastCamera.copy(camera.position);lastAngle.copy(camera.quaternion);needsPlacement=false;
    }
    const depth=anchorDepth;
    anchor.set(centerX*hSlope*aspect*depth,centerY*hSlope*depth,-depth).applyMatrix4(camera.matrixWorld);
    const elapsed=reduced.matches?1:Math.min(1,(performance.now()-openedAt)/160);
    const unfold=1-(1-elapsed)**3;
    panel.position.copy(anchor);
    panel.quaternion.copy(camera.quaternion).multiply(rotate.setFromAxisAngle(up,narrow?-.025:-.13));
    panel.scale.setScalar(2*fraction*hSlope*aspect*depth/pw);
    box.style.opacity=String(unfold);
    panel.updateMatrixWorld();
    corner.set(-pw*.46,-ph*.31,0).applyMatrix4(panel.matrixWorld);
    const pos=geo.attributes.position;pos.setXYZ(0,wrist.x,wrist.y,wrist.z);pos.setXYZ(1,corner.x,corner.y,corner.z);pos.needsUpdate=true;
    ring.position.copy(wrist);ring.quaternion.copy(camera.quaternion);
    css.render(layer,camera);
  }
  return {effects,prepare,set,update,get open(){return open;}};
}
