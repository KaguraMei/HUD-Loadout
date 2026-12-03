import {Box3,Group,Ray,Triangle,Vector3} from 'three';
import {Capsule} from 'three/addons/math/Capsule.js';
import {Octree} from 'three/addons/math/Octree.js';
import {GLTFLoader} from 'hud/vendor/loaders/GLTFLoader.js';

// The export is a miniature. A 0.73-unit fence stands about 2.6 m high.
const scale=3.6;
export const spawn=new Vector3(-3.10*scale,0,6.15*scale);
const url=new URL('../assets/environments/abandoned-city-street.glb',document.baseURI);

export function createStreet(){
  const object=new Group(),loader=new GLTFLoader();
  let pending,ground,walls;
  const feet=new Ray(new Vector3(),new Vector3(0,-1,0)),ray=new Ray();
  const probe=new Capsule(new Vector3(),new Vector3(),.24);
  const area=new Box3(),hit=new Vector3(),side=new Vector3(),candidates=[];
  const reversed=new Triangle(),worldUp=new Vector3(0,1,0);
  function index(scene){
    const terrain=new Octree(),solid=new Octree();
    for(const tree of [terrain,solid]){tree.maxLevel=5;tree.trianglesPerLeaf=24;}
    scene.scale.multiplyScalar(scale);scene.updateMatrixWorld(true);
    scene.traverse(mesh=>{
      if(!mesh.isMesh)return;
      // Material.007 is the authored continuous ground; roofs and wire fences
      // can stop movement but must never become a standing surface.
      const floor=mesh.material.name==='Material.007';
      mesh.receiveShadow=true;mesh.castShadow=!floor;
      if(mesh.material.transparent)mesh.material.alphaTest=.25;
      const tree=floor?terrain:solid;
      const {index,attributes:{position}}=mesh.geometry;
      const count=index?index.count:position.count;
      for(let i=0;i<count;i+=3){
        const vertices=[i,i+1,i+2].map(j=>new Vector3().fromBufferAttribute(position,index?index.getX(j):j).applyMatrix4(mesh.matrixWorld));
        const triangle=new Triangle(...vertices);
        if(triangle.getArea()<1e-8)continue;
        if(floor && triangle.getNormal(hit).y<0){tree.addTriangle(new Triangle(triangle.c,triangle.b,triangle.a));}
        else tree.addTriangle(triangle);
      }
    });
    if(!terrain.triangles.length)throw Error('街区缺少可行走路面');
    terrain.build();solid.build();ground=terrain;walls=solid;object.add(scene);
  }
  function load(){
    pending??=loader.loadAsync(url.href).then(({scene})=>index(scene)).catch(err=>{pending=null;throw err;});
    return pending;
  }
  function heightAt(x,z){
    if(!ground)return null;
    feet.origin.set(x,ground.bounds.max.y+1,z);
    const result=ground.rayIntersect(feet);
    return result?result.position.y:null;
  }
  function canStand(x,z,previousY){
    const y=heightAt(x,z);
    if(y===null || Math.abs(y-previousY)>.34)return false;
    probe.start.set(x,y+.32,z);probe.end.set(x,y+1.53,z);
    candidates.length=0;walls.getCapsuleTriangles(probe,candidates);
    for(const tri of candidates){
      if(walls.triangleCapsuleIntersect(probe,tri) ||
         walls.triangleCapsuleIntersect(probe,reversed.set(tri.c,tri.b,tri.a)))return false;
    }
    return true;
  }
  function clearance(from,to,pad){
    if(!walls)return 1;
    ray.direction.subVectors(to,from);
    const length=ray.direction.length();if(length<.0001)return 1;
    ray.direction.divideScalar(length);
    area.makeEmpty().expandByPoint(from).expandByPoint(to).expandByScalar(pad);
    candidates.length=0;walls.getBoxTriangles(area,candidates);ground.getBoxTriangles(area,candidates);
    side.crossVectors(ray.direction,worldUp).normalize();
    let distance=length;
    for(const offset of [0,-pad,pad]){
      ray.origin.copy(from).addScaledVector(side,offset);
      for(const t of candidates){
        if(ray.intersectTriangle(t.a,t.b,t.c,false,hit))distance=Math.min(distance,ray.origin.distanceTo(hit));
      }
    }
    return Math.max(0,distance===length?1:(distance-pad)/length);
  }
  return {object,load,heightAt,canStand,clearance};
}
