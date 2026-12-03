import {TextureLoader,SRGBColorSpace} from 'three';

export function createEnoPalette(root){
  const originals=new Map(),textures=new Map(),loader=new TextureLoader();
  root.traverse(o=>{
    if(!o.isMesh)return;
    for(const m of [].concat(o.material)){
      if(!originals.has(m))originals.set(m,{map:m.map,color:m.color.clone()});
    }
  });
  let manifest,ticket=0;
  const base=new URL('./assets/eno-colors/',import.meta.url).href;
  function loadMap(name){
    if(!textures.has(name))textures.set(name,loader.loadAsync(base+name).then(t=>{
      t.flipY=false;t.colorSpace=SRGBColorSpace;return t;
    }).catch(error=>{textures.delete(name);throw error;}));
    return textures.get(name);
  }
  return async function apply(key){
    const request=++ticket;
    let palette={};
    if(key!=='original'){
      manifest??=fetch(base+'palettes.json').then(r=>{if(!r.ok)throw Error('配色表载入失败');return r.json();})
        .catch(error=>{manifest=null;throw error;});
      palette=(await manifest)[key];
      if(!palette)throw Error('未知装具配色');
    }
    const updates=await Promise.all([...originals].map(async ([m,original])=>{
      const entry=palette[m.name];
      return {m,original,entry,map:entry?await loadMap(entry.map):original.map};
    }));
    if(request!==ticket)return;
    for(const {m,original,entry,map} of updates){
      m.map=map;m.color.copy(original.color);
      if(entry)m.color.fromArray(entry.color);
      m.needsUpdate=true;
    }
  };
}
