import * as THREE from 'three';
import source from './scene-assets/bindings.js';

const base = new URL('./watch-assets/', import.meta.url);
const localCorners = [[0,0],[100,0],[100,100],[0,100]];
const project = (frame, id, corners) => corners.map(([x,y]) => frame.project(id,x,y));
function invert([a,b,c,d,e,f,g,h,i]){
  return [e*i-f*h,c*h-b*i,b*f-c*e,f*g-d*i,a*i-c*g,c*d-a*f,d*h-e*g,b*g-a*h,a*e-b*d];
}
function apply(m,x,y){
  return [m[0]*x+m[1]*y+m[2],m[3]*x+m[4]*y+m[5],m[6]*x+m[7]*y+m[8]];
}
function cameraQuad(points){
  const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=points;
  const a=x1-x2,b=x3-x2,c=x0-x1+x2-x3,d=y1-y2,e=y3-y2,f=y0-y1+y2-y3;
  const det=a*e-b*d;
  if(!Number.isFinite(det)||Math.abs(det)<1e-8)return null;
  const g=(c*e-b*f)/det,h=(a*f-c*d)/det;
  return [x1-x0+g*x1,x3-x0+h*x3,x0,y1-y0+g*y1,y3-y0+h*y3,y0,g,h,1];
}

function rect(asset) {
  const [x,y,w,h] = asset.box;
  return [[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
}

// The atlas stores premultiplied RGB. Sample it directly, preserving the
// source blend and homogeneous interpolation of the four projected corners.
function surface(texture, clip = false, mask = false) {
  const geometry = new THREE.BufferGeometry();
  geometry.setIndex([0,1,3,1,2,3]);
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12),3).setUsage(THREE.DynamicDrawUsage));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));
  const mat = new THREE.RawShaderMaterial({
    uniforms: { pixels: {value: texture} },
    vertexShader: 'attribute vec3 position; attribute vec2 uv; varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,position.z);}',
    fragmentShader: 'precision mediump float; varying vec2 vUv; uniform sampler2D pixels; void main(){gl_FragColor=texture2D(pixels,vUv);}',
    transparent: true, premultipliedAlpha: true, side: THREE.DoubleSide,
    depthTest: false, depthWrite: false, colorWrite: !mask,
    stencilWrite: mask || clip, stencilWriteMask: mask ? 255 : 0, stencilRef: 1,
    stencilFunc: clip ? THREE.EqualStencilFunc : THREE.AlwaysStencilFunc,
    stencilZPass: mask ? THREE.ReplaceStencilOp : THREE.KeepStencilOp,
  });
  mat.forceSinglePass = true;
  const mesh = new THREE.Mesh(geometry,mat);
  mesh.frustumCulled = false;
  return mesh;
}
function position(mesh, corners, w, h) {
  const attr = mesh.geometry.attributes.position;
  for (let i=0;i<4;i++) {
    const [x,y,q] = corners[i];
    attr.setXYZ(i,2*x/w-q,q-2*y/h,q);
  }
  attr.needsUpdate = true;
}
export async function createWatch(renderer, motion) {
  const response = await fetch(new URL('assets.json',base));
  if (!response.ok) throw Error('环盘图层索引加载失败');
  const data = await response.json();
  const portrait=matchMedia("(max-aspect-ratio:4/5)");
  const ref = motion.restFrame(1600,1600);
  const viewport = ref.nodes.get(ref.scroll.viewportID);
  const scene = new THREE.Scene(), camera = new THREE.Camera();
  const mask = surface(null,false,true), transition = surface(null);
  scene.add(mask,transition);
  const batches = new Map();
  function prepare(name) {
    if (batches.has(name)) return batches.get(name);
    const queue = data[name].filter(Boolean);
    let index = 0;
    async function worker() {
      while (index < queue.length) {
        const asset = queue[index++];
        if (asset.texture) continue;
        const r = await fetch(new URL(asset.file,base));
        if (!r.ok) throw Error('环盘材质加载失败 '+asset.file);
        const img = await createImageBitmap(await r.blob(),{colorSpaceConversion:'none',premultiplyAlpha:'none'});
        const tex = new THREE.Texture(img);
        tex.generateMipmaps = false;
        tex.minFilter = tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        renderer.initTexture(tex);
        asset.texture = tex;
      }
    }
    const task = Promise.all(Array.from({length:4},worker)).catch(e => { batches.delete(name);throw e; });
    batches.set(name,task);
    return task;
  }
  await prepare('layers');
  data.layers.forEach((layer,i) => {
    const corners = layer.id ? Array.from({length:4},(_,j)=>layer.mapped.slice(j*2,j*2+2)) : project(ref,source.center,localCorners);
    const inv = invert(cameraQuad(corners));
    layer.local = rect(layer).map(([x,y])=>{const [u,v,q]=apply(inv,x,y);return [u/q,v/q];});
    const clip = ref.nodes.get(layer.id)?.path.startsWith(viewport.path+'/');
    layer.controlArt = /LeftBottomNode|RightBottomNode/.test(ref.nodes.get(layer.id)?.path || "") || ["layer-14.webp","layer-19.webp"].includes(layer.file);
    layer.mesh = surface(layer.texture,clip);
    layer.mesh.renderOrder = i+1;
    scene.add(layer.mesh);
  });
  // The settled atlas was captured at the top of the scroll list. Its sixth
  // row is cropped and subsequent rows have no pixels. Reuse the complete
  // left/right second-row shells in the local coordinate space of later slots.
  const rightSlots=source.navigation.filter(n=>n.group==='right');
  const tiles=new Map(data.layers.map(layer=>[layer.id,layer]));
  for(let i=10;i<rightSlots.length;i++){
    const id=rightSlots[i].button,template=tiles.get(rightSlots[2+i%2].button);
    let layer=tiles.get(id);
    if(!layer){
      layer={id,controlArt:true,mesh:surface(template.texture,true)};
      layer.mesh.renderOrder=template.mesh.renderOrder;
      data.layers.push(layer);scene.add(layer.mesh);
    }
    layer.local=template.local;
    layer.mesh.material.uniforms.pixels.value=template.texture;
  }
  let previous = null;
  function release(name) {
    for (const asset of data[name]) if (asset?.texture) {
      asset.texture.dispose();asset.texture.image.close();asset.texture=null;
    }
    transition.material.uniforms.pixels.value=null;
    batches.delete(name);
  }
  return {prepare,draw(frame,w,h) {
    const row = frame?.phase==='opening'?'open':frame?.phase==='closing'?'close':null;
    if (previous && row!==previous) release(previous);
    previous=row;
    if (!frame) return;
    transition.visible=!!row; mask.visible=!row;
    if (row) {
      for (const layer of data.layers) layer.mesh.visible=false;
      const track=data[row], asset=track[Math.min(track.length-1,Math.round(frame.elapsed*60))];
      if (!asset) return;
      const f=w/1600*motion.hudScale, [ox,oy]=motion.hudOffset;
      position(transition,rect(asset).map(([x,y])=>[(x-800)*f+w*(.5+ox),(y-600)*f+h*(.5+oy),1]),w,h);
      transition.material.uniforms.pixels.value=asset.texture;
    } else {
      const viewport=frame.nodes.get(frame.scroll.viewportID);
      const {origin:[x,y],size:[mw,mh]}=viewport.rect;
      position(mask,project(frame,viewport.id,[[x,y],[x+mw,y],[x+mw,y+mh],[x,y+mh]]).map(p=>[p[0],p[1],1]),w,h);
      for (const layer of data.layers) {
        const id=layer.id||source.center;
        layer.mesh.visible=!!frame.nodes.get(id)?.active && !(portrait.matches && layer.controlArt);
        if (!layer.mesh.visible) continue;
        const quad=cameraQuad(project(frame,id,localCorners));
        if (!quad) {layer.mesh.visible=false;continue;}
        position(layer.mesh,layer.local.map(([x,y])=>apply(quad,x,y)),w,h);
      }
    }
    renderer.render(scene,camera);
  }};
}
