import {BufferGeometry,Float32BufferAttribute,Line,LineBasicMaterial,Mesh,MeshBasicMaterial,Quaternion,RingGeometry,Scene,Vector3,DoubleSide} from 'three';
import {CSS3DObject,CSS3DRenderer} from 'three/addons/renderers/CSS3DRenderer.js';
import {clearance} from './environment/ruins.js';

export function createProjector(crew,solids){
  const stage=document.querySelector('#street'),button=document.querySelector('#link');
  const css=new CSS3DRenderer({element:document.querySelector('#projection')}),layer=new Scene();
  const box=document.createElement('div'),frame=document.createElement('iframe');
  frame.title='腕部投影 · 角色配装';box.append(frame);
  const panel=new CSS3DObject(box);layer.add(panel);panel.visible=false;
  const geo=new BufferGeometry().setAttribute('position',new Float32BufferAttribute(new Float32Array(6),3));
  const ray=new Line(geo,new LineBasicMaterial({color:0xffda36,transparent:true,opacity:.87,toneMapped:false}));
  ray.frustumCulled=false;
  const ring=new Mesh(new RingGeometry(.026,.038,32),new MeshBasicMaterial({color:0xffda36,side:DoubleSide,toneMapped:false}));
  const effects=new Scene();effects.add(ray,ring);effects.visible=false;
  const wrist=new Vector3(),aim=new Vector3(),corner=new Vector3(),anchor=new Vector3(),local=new Vector3();
  const rotate=new Quaternion(),up=new Vector3(0,1,0);
  let open=false,started=false,lastW=0,lastH=0,openedAt=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const session={get actor(){return crew.id;},get open(){return open;},character:crew,close:()=>set(false)};
  frame.loadoutSession=session;
  function set(value){
    if(!crew.id||value===open)return;
    open=value;panel.visible=value;effects.visible=value;
    if(value&&!started){frame.src='../index.html?wrist=1';started=true;}
    if(value){openedAt=performance.now();session.wake?.();}
    else {box.style.visibility='hidden';stage.focus({preventScroll:true});}
    stage.classList.toggle('projecting',value);
    button.querySelector('span').textContent=value?'收起腕部配装':'展开腕部配装';
    button.setAttribute('aria-expanded',String(value));
  }
  // Keep the iframe mounted
  // between sessions so browser focus, current catalog and GPU resources survive.
  function update(camera,width,height){
    if(lastW!==width||lastH!==height){css.setSize(width,height);lastW=width;lastH=height;}
    if(!open){box.style.visibility='hidden';return;}
    box.style.visibility='visible';
    const narrow=width/height<.83,pw=narrow?500:1200,ph=narrow?740:760;
    frame.style.width=pw+'px';frame.style.height=ph+'px';
    box.style.width=pw+'px';box.style.height=ph+'px';
    camera.updateMatrixWorld();crew.wrist.getWorldPosition(wrist);
    const hSlope=Math.tan(camera.fov*Math.PI/360),aspect=width/height;
    const rawDepth=Math.max(.55,-local.copy(wrist).applyMatrix4(camera.matrixWorldInverse).z-.23);
    const fraction=Math.min(narrow?.93:.70,(narrow?.79:.82)*(pw/ph)/aspect);
    const centerX=narrow?0:.10,centerY=narrow?.025:.055;
    const halfY=fraction*aspect*ph/pw;
    let free=1;
    // Check all corners against nearby architecture; pull the projection closer
    // as one plane when the player unfolds it beside a wall or a vehicle.
    for(const dx of [-1,0,1])for(const dy of [-1,0,1]){
      aim.set((centerX+dx*fraction)*hSlope*aspect*rawDepth,(centerY+dy*halfY)*hSlope*rawDepth,-rawDepth).applyMatrix4(camera.matrixWorld);
      free=Math.min(free,clearance(camera.position,aim,solids,.025));
    }
    const depth=Math.max(.19,rawDepth*free-.05);
    anchor.set(centerX*hSlope*aspect*depth,centerY*hSlope*depth,-depth).applyMatrix4(camera.matrixWorld);
    const elapsed=reduced.matches?1:Math.min(1,(performance.now()-openedAt)/360);
    const unfold=1-(1-elapsed)**3;
    panel.position.lerpVectors(wrist,anchor,unfold);
    panel.quaternion.copy(camera.quaternion).multiply(rotate.setFromAxisAngle(up,narrow?-.025:-.13));
    panel.scale.setScalar(2*fraction*hSlope*aspect*depth/pw*(.035+.965*unfold));
    box.style.opacity=String(unfold);
    panel.updateMatrixWorld();
    corner.set(-pw*.46,-ph*.31,0).applyMatrix4(panel.matrixWorld);
    const pos=geo.attributes.position;pos.setXYZ(0,wrist.x,wrist.y,wrist.z);pos.setXYZ(1,corner.x,corner.y,corner.z);pos.needsUpdate=true;
    ring.position.copy(wrist);ring.quaternion.copy(camera.quaternion);
    css.render(layer,camera);
  }
  return {effects,set,update,get open(){return open;}};
}
