import data from './watch-data.js';
import {clamp,identity,multiply,transform,trs,inverse,sampleKeys} from './math.js';

export const nodes=data.nodes.map(([id,name,parent,active,position,scale,rotation,r],i)=>({
  i,id,name,parent,children:[],baseActive:!!active,position,scale,rotation,
  rect:r?{anchorMin:r[0],anchorMax:r[1],anchoredPosition3D:[...r[2],position[2]],sizeDelta:r[3],pivot:r[4]}:null,
  controls:data.controls[i]||{}
}));
for(const n of nodes){
  const p=nodes[n.parent];n.path=p?p.path+'/'+n.name:n.name;
  p?.children.push(n.i);
}
export const byKey=new Map(nodes.flatMap(n=>[[n.id,n],[n.path,n]]));
const writers=nodes.filter(n=>n.controls.group||n.controls.fit);
const dynamic=nodes.filter(n=>n.controls.group||n.controls.text).reverse();
for(const n of writers)n.layoutChildren=n.children.filter(i=>nodes[i].rect && !nodes[i].controls.ignore);
const main=new Set(data.available);
const hidden=nodes.filter(n=>{
  if(n.name.trim().toLowerCase().endsWith('reddot'))return true;
  if(!['LockIcon','SafeZoneIcon'].includes(n.name.trim()))return false;
  for(let p=n.parent;p>=0;p=nodes[p].parent)if(main.has(p))return true;
  return false;
});
const zero=[0,0],one=[1,1];
export function layoutPose(pose,canvas,count,scrollPos,worldRoot,external={}) {
  const attr=(n,key)=>pose[n.i]?.[key]??n.rect?.[key];
  const edit=i=>(pose[i]??={});
  const size=(n,axis)=>{const d=attr(n,'sizeDelta')[axis],span=attr(n,'anchorMax')[axis]-attr(n,'anchorMin')[axis];
    return !span||!nodes[n.parent]?.rect?d:d+span*size(nodes[n.parent],axis);};
  function setAxis(n,key,axis,value){const p=edit(n.i);p[key]=[...attr(n,key)];p[key][axis]=value;}
  function anchored(n,axis,value){
    const p=edit(n.i);
    if(p.localPosition){
      const pc=p.positionComponents??={};
      for(let k=0;k<3;k++)if(k!==axis && pc[k]==null)pc[k]=p.localPosition[k];
      delete p.localPosition;
    }
    if(p.positionComponents)delete p.positionComponents[axis];
    p.anchorMin=p.anchorMax=[0,1];setAxis(n,'anchoredPosition3D',axis,value);
  }
  // Windows applies availability after source button animation.
  for(const i of main)edit(i).active=true;
  for(const n of hidden)edit(n.i).active=false;
  const [owner,content,viewport]=data.scroll;
  const rows=data.rows,r0=nodes[rows[0][0]],rn=nodes[rows.at(-1)[0]];
  const total=Math.ceil(count/rows[0][1].length),step=(r0.rect.anchoredPosition3D[1]-rn.rect.anchoredPosition3D[1])/(rows.length-1);
  const rowScale=nodes[r0.parent].scale[1],viewHeight=nodes[owner].rect.sizeDelta[1],original=nodes[content].rect.sizeDelta;
  const lastY=r0.rect.anchoredPosition3D[1]-Math.max(0,total-1)*step;
  const contentHeight=Math.max(viewHeight,original[1]+(rn.rect.anchoredPosition3D[1]-lastY)*rowScale);
  const offset=(1-clamp(scrollPos))*Math.max(0,contentHeight-viewHeight);
  const first=Math.min(Math.max(0,total-rows.length),Math.max(0,Math.floor(offset/(step*rowScale))-1));
  edit(content).sizeDelta=[original[0],contentHeight];
  const assignments=new Map();
  for(let r=0;r<rows.length;r++){
    const [index,buttons]=rows[r],n=nodes[index],o=edit(index);
    const logical=first+(r-(first%rows.length)+rows.length)%rows.length;
    o.active=logical<total;
    if(o.active){
      const depth=o.positionComponents?.[2]??o.localPosition?.[2]??o.anchoredPosition3D?.[2]??0;
      o.anchoredPosition3D=[r0.rect.anchoredPosition3D[0],r0.rect.anchoredPosition3D[1]-logical*step,depth];
      delete o.localPosition;if(o.positionComponents){delete o.positionComponents[0];delete o.positionComponents[1];}
      const w=n.rect.sizeDelta[0]*Math.min(buttons.length,count-logical*buttons.length)/buttons.length;
      o.sizeDelta=[w,n.rect.sizeDelta[1]];o.pivot=[n.rect.sizeDelta[0]/(2*w),.5];
    }
    for(let c=0;c<buttons.length;c++){
      const [btn,caption]=buttons[c],action=logical*buttons.length+c,active=logical<total && action<count;
      edit(btn).active=active;if(caption>=0)edit(caption).active=active;
      if(active)assignments.set(nodes[btn].id,action);
    }
  }
  for(const [id,override] of Object.entries(external)){const n=byKey.get(id);if(n)Object.assign(edit(n.i),override);}
  const active=[];
  for(const n of nodes)active[n.i]=(n.parent<0||active[n.parent])&&(pose[n.i]?.active??n.baseActive);
  // Unity LayoutGroup measures children bottom-up, then writes parent sizes and
  // alignment top-down on each axis. LayoutElement priority applies per field.
  for(let axis=0;axis<2;axis++){
    const suffix=axis?'Height':'Width';
    const measured=[];
    function select(candidates){
      const p=[-Infinity,-Infinity,-Infinity],v=[0,0,0];
      for(const [priority,...metrics] of candidates)for(let k=0;k<3;k++)if(metrics[k]>=0&&priority>=p[k]){
        v[k]=priority>p[k]?metrics[k]:Math.max(v[k],metrics[k]);p[k]=priority;
      }
      v[1]=Math.max(v[0],v[1]);return v;
    }
    const metrics=(n,g)=>{
      const value=attr(n,'sizeDelta')[axis];
      const m=g['m_ChildControl'+suffix]?(measured[n.i]??[0,0,0]):[value,value,0];
      return [m[0],m[1],g['m_ChildForceExpand'+suffix]?Math.max(1,m[2]):m[2]];
    };
    const config=(g)=>{const p=g.m_Padding;
      return {start:axis?p.m_Top:p.m_Left,pad:axis?p.m_Top+p.m_Bottom:p.m_Left+p.m_Right,
        cross:g.vertical!==(axis===1),useScale:g['m_ChildScale'+suffix],control:g['m_ChildControl'+suffix],
        align:(axis?Math.floor(g.m_ChildAlignment/3):g.m_ChildAlignment%3)*.5};};
    function totals(n,g){
      const {pad,cross,useScale}=config(g);let min=pad,pref=pad,flex=0,any=false;
      for(const i of n.layoutChildren)if(active[i]){
        const c=nodes[i],m=metrics(c,g),s=useScale?(pose[i]?.localScale??c.scale)[axis]:1;
        any=true;
        if(cross){min=Math.max(min,m[0]*s+pad);pref=Math.max(pref,m[1]*s+pad);flex=Math.max(flex,m[2]*s);}
        else{min+=m[0]*s+g.m_Spacing;pref+=m[1]*s+g.m_Spacing;flex+=m[2]*s;}
      }
      if(!cross&&any){min-=g.m_Spacing;pref-=g.m_Spacing;}
      return [min,Math.max(min,pref),flex];
    }
    for(const n of nodes)if(n.controls.metrics)measured[n.i]=select(n.controls.metrics[axis]);
    for(const n of dynamic)if(active[n.i]){
      const c=n.controls,can=[...(c.metrics?.[axis]??[])];
      if(c.group)can.push([0,...totals(n,c.group)]);
      if(c.text)can.push([0,0,Math.max(0,attr(n,'sizeDelta')?.[axis]??0),0]);
      measured[n.i]=select(can);
    }
    for(const n of writers)if(active[n.i]&&n.rect){
      const fit=n.controls.fit?.[axis],g=n.controls.group;
      if(fit===1||fit===2){
        const want=measured[n.i]?.[fit-1]??0,delta=attr(n,'sizeDelta')[axis];
        setAxis(n,'sizeDelta',axis,delta+want-size(n,axis));
      }
      if(!g)continue;
      const {start,pad,cross,useScale,control,align}=config(g),length=size(n,axis),[min,pref,flex]=totals(n,g);
      let pos=start,mul=0;
      if(length>pref){if(!flex)pos+=(length-pref)*align;else mul=(length-pref)/flex;}
      const u=min===pref?0:clamp((length-min)/(pref-min));
      const ordered=g.m_ReverseArrangement?[...n.layoutChildren].reverse():n.layoutChildren;
      for(const i of ordered)if(active[i]){
        const c=nodes[i],m=metrics(c,g),s=useScale?(pose[i]?.localScale??c.scale)[axis]:1;
        const req=cross?Math.min(m[2]>0?length:m[1],Math.max(m[0],length-pad)):m[0]+(m[1]-m[0])*u+m[2]*mul;
        const where=cross?start+(length-pad-req*s)*align:pos;
        const actual=control?req:attr(c,'sizeDelta')[axis],shift=control?0:(req-actual)*align;
        if(control){edit(i).anchorMin=edit(i).anchorMax=[0,1];setAxis(c,'sizeDelta',axis,req);}
        const pivot=attr(c,'pivot')[axis];anchored(c,axis,axis?-where-shift-actual*(1-pivot)*s:where+shift+actual*pivot*s);
        if(!cross)pos+=req*s+g.m_Spacing;
      }
    }
  }
  const resolved=[],map=new Map();
  function resolve(n){
    const o=pose[n.i]??{},parent=resolved[n.parent];let p=n.position,r=null;
    if(n.rect){
      const lo=attr(n,'anchorMin'),hi=attr(n,'anchorMax'),pivot=attr(n,'pivot'),d=attr(n,'sizeDelta'),a=attr(n,'anchoredPosition3D');
      const ps=parent?.rect?.size||zero,po=parent?.rect?.origin||zero,s=[0,0];p=[0,0,a[2]];
      for(let k=0;k<2;k++){
        const span=hi[k]-lo[k];s[k]=ps[k]*span+d[k];p[k]=po[k]+ps[k]*(lo[k]+span*pivot[k])+a[k];
      }
      r={origin:[-s[0]*pivot[0],-s[1]*pivot[1]],size:s};
    }
    if(o.localPosition)p=o.localPosition;
    if(o.positionComponents){p=[...p];for(const k in o.positionComponents)p[k]=o.positionComponents[k];}
    const local=trs(p,o.localRotation??n.rotation,o.localScale??n.scale),world=parent?multiply(parent.world,local):local;
    const v={id:n.id,name:n.name,path:n.path,parentID:parent?.id,world,local,active:active[n.i],rect:r,props:o.props??{},tint:o.tint};
    resolved[n.i]=v;map.set(n.id,v);
  }
  function resolveTree(i){resolve(nodes[i]);for(const c of nodes[i].children)resolveTree(c);}
  for(const n of nodes)resolve(n);
  const view=resolved[viewport],ct=resolved[content],viewInv=inverse(view.world);
  let hiddenLength=0;
  if(viewInv&&view.rect&&ct.rect){
    const m=multiply(viewInv,ct.world),{origin:[x,y],size:[w,h]}=ct.rect;
    const ys=[[x,y],[x+w,y],[x,y+h],[x+w,y+h]].map(v=>transform(m,...v)[1]);
    let lower=Math.min(...ys),extent=Math.max(...ys)-lower;
    if(extent<view.rect.size[1]){lower-=(view.rect.size[1]-extent)*attr(nodes[content],'pivot')[1];extent=view.rect.size[1];}
    hiddenLength=Math.max(0,extent-view.rect.size[1]);
    const edge=240/Math.max(1,hiddenLength),delta=view.rect.origin[1]-clamp(scrollPos,-edge,1+edge)*hiddenLength-lower;
    if(Math.abs(delta)>.01){edit(content).localPosition=[ct.local[12],ct.local[13]+delta,ct.local[14]];resolveTree(content);}
  }
  const [effect,bottom,top,left,width,curve,cells]=data.slant;
  const base=multiply(worldRoot,resolved[effect].world),baseInv=inverse(base);
  if(active[effect]&&baseInv){
    for(const i of cells){
      const n=nodes[i],parentWorld=multiply(worldRoot,resolved[n.parent].world),parentInv=inverse(parentWorld);
      if(!parentInv)continue;
      const cell=multiply(worldRoot,resolved[i].world),point=cell.slice(12,16);
      const y=transform(baseInv,...point)[1],u=clamp((y-bottom)/(top-bottom));
      const destX=transform(base,left+width*sampleKeys(curve,u),0,0)[0];
      edit(i).localPosition=transform(parentInv,destX,point[1],point[2],1).slice(0,3);
      delete edit(i).positionComponents;
      resolveTree(i);
    }
  }
  return {nodes:map,assignments,scroll:{contentID:nodes[content].id,viewportID:nodes[viewport].id,hiddenLength}};
}
