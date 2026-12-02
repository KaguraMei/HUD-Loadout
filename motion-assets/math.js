/** Column-major matrices. Unity uses +Y up and a camera looking along +Z. */
export const clamp = (x,lo=0,hi=1) => Math.max(lo,Math.min(hi,x));
export const identity = [1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
export function multiply(a,b) {
  const out = new Array(16);
  for (let col=0; col<16; col+=4) for (let row=0; row<4; row++) {
    out[col+row]=a[row]*b[col]+a[4+row]*b[col+1]+a[8+row]*b[col+2]+a[12+row]*b[col+3];
  }
  return out;
}
export function transform(m,x,y,z=0,w=1) {
  return [0,1,2,3].map(i=>m[i]*x+m[i+4]*y+m[i+8]*z+m[i+12]*w);
}
export function inverse(m) {
  const aug=Array.from({length:4},(_,i)=>[m[i],m[i+4],m[i+8],m[i+12],...identity.slice(i*4,i*4+4)]);
  for(let i=0;i<4;i++) {
    let best=i;for(let r=i+1;r<4;r++)if(Math.abs(aug[r][i])>Math.abs(aug[best][i]))best=r;
    if(!aug[best][i])return null;
    [aug[i],aug[best]]=[aug[best],aug[i]];
    const q=aug[i][i];for(let j=0;j<8;j++)aug[i][j]/=q;
    for(let r=0;r<4;r++)if(r!==i){
      const factor=aug[r][i];for(let j=0;j<8;j++)aug[r][j]-=aug[i][j]*factor;
    }
  }
  return Array.from({length:16},(_,i)=>aug[i%4][4+(i>>2)]);
}
export const normalize = q => {const n=Math.hypot(...q);return n?q.map(x=>x/n):[0,0,0,1];};
export function trs(p,q,s) {
  const [x,y,z,w]=q, f=2/(x*x+y*y+z*z+w*w || 1);
  return [(1-f*(y*y+z*z))*s[0],f*(x*y+z*w)*s[0],f*(x*z-y*w)*s[0],0,
    f*(x*y-z*w)*s[1],(1-f*(x*x+z*z))*s[1],f*(y*z+x*w)*s[1],0,
    f*(x*z+y*w)*s[2],f*(y*z-x*w)*s[2],(1-f*(x*x+y*y))*s[2],0,...p,1];
}
function bezier(t,a,b,c,d) {
  const u=1-t;return u*u*u*a+3*u*u*t*b+3*u*t*t*c+t*t*t*d;
}
function bezierTime(x,left,right) {
  let a=0,b=1,t=x;
  for(let i=0;i<48;i++){
    const diff=bezier(t,0,left,right,1)-x;
    if(Math.abs(diff)<=1e-14)return t;
    if(diff<0)a=t;else b=t;
    const u=1-t,deriv=3*u*u*left+6*u*t*(right-left)+3*t*t*(1-right);
    const n=t-diff/deriv;
    t=i<8 && n>a && n<b ? n : (a+b)/2;
  }
  return t;
}
export function cubicTime(x,x1,y1,x2,y2) {
  return x<=0?0:x>=1?1:bezier(bezierTime(x,x1,x2),0,y1,y2,1);
}
/** ScalarCurve::sample, including Unity weighted time tangents and stepped keys. */
export function sampleKeys(keys,t) {
  if(t<=keys[0][0])return keys[0][1];
  const last=keys.length-1;if(t>=keys[last][0])return keys[last][1];
  let lo=0,hi=last;
  while(hi-lo>1){const mid=(lo+hi)>>1;if(keys[mid][0]<=t)lo=mid;else hi=mid;}
  const a=keys[lo],b=keys[hi],d=b[0]-a[0],u=(t-a[0])/d;
  if(t===a[0] || a[3]===null || b[2]===null)return a[1];
  if((a[4]&2)||(b[4]&1)){
    const out=(a[4]&2)?a[6]:1/3,inc=(b[4]&1)?b[5]:1/3;
    return bezier(bezierTime(u,out,1-inc),a[1],a[1]+d*out*a[3],b[1]-d*inc*b[2],b[1]);
  }
  const u2=u*u,u3=u2*u;
  return (2*u3-3*u2+1)*a[1]+(u3-2*u2+u)*d*a[3]+(-2*u3+3*u2)*b[1]+(u3-u2)*d*b[2];
}
export function slerp(a,b,t) {
  let dot=a.reduce((sum,x,i)=>sum+x*b[i],0);
  if(dot<0){dot=-dot;b=b.map(x=>-x);}
  const angle=Math.acos(clamp(dot)),sin=Math.sin(angle);
  if(sin<1e-12)return normalize(a.map((x,i)=>x+t*(b[i]-x)));
  const u=Math.sin((1-t)*angle)/sin,v=Math.sin(t*angle)/sin;
  return normalize(a.map((x,i)=>x*u+b[i]*v));
}
export function euler(pitch,yaw) {
  const factor=Math.PI/360,sx=Math.sin(pitch*factor),cx=Math.cos(pitch*factor);
  const sy=Math.sin(yaw*factor),cy=Math.cos(yaw*factor);
  return [cy*sx,sy*cx,-sy*sx,cy*cx];
}
export function makeCamera(data,w,h,q,hudScale=1,hudOffset=[0,0]) {
  const f=Math.fround,ref=f(16/9),ratio=w/h,aspect=f(f(w)/f(h));
  let [fov,near,far]=data;
  if(ratio<ref){
    const horizontal=f(2*Math.atan(Math.tan(fov*Math.PI/360)*ref)*180/Math.PI);
    fov=f(2*Math.atan(Math.tan(horizontal*Math.PI/360)/f(ratio))*180/Math.PI);
  }
  const height=f(2*f(f(Math.tan(f(f(f(fov)*.5)/180)*f(Math.PI))))*30);
  const canvasSize=aspect>ref?[f(1350*aspect),1350]:[2400,f(2400/aspect)];
  const scale=aspect>ref?f(height/1350):f(f(aspect*height)/2400);
  const fy=1/Math.tan(fov*Math.PI/360),cz=far/(far-near);
  const proj=[fy/ratio,0,0,0,0,fy,0,0,0,0,cz,1,0,0,-near*cz,0];
  const worldRoot=multiply(trs([0,100,30],q,[scale,scale,scale]),trs([canvasSize[0]*hudOffset[0],-canvasSize[1]*hudOffset[1],0],[0,0,0,1],[hudScale,hudScale,hudScale]));
  const view=identity.slice();view[13]=-100;
  const mvp=multiply(multiply(proj,view),worldRoot);
  function planeTransform(z=0) {
    // Map neutral viewport pixels to the rotated plane at this actual source depth.
    const depth=30+scale*z,unitX=2*depth/(proj[0]*w*scale),unitY=2*depth/(fy*h*scale);
    const fromPixels=trs([-w*.5*unitX,h*.5*unitY,z],[0,0,0,1],[unitX,-unitY,1]);
    const toPixels=[w/2,0,0,0,0,-h/2,0,0,0,0,1,0,w/2,h/2,0,1];
    const map=multiply(toPixels,multiply(mvp,fromPixels)).map(n=>n/depth);
    map[2]=map[6]=map[14]=0;map[8]=map[9]=map[11]=0;map[10]=1;
    return 'matrix3d('+map.join(',')+')';
  }
  return {canvasSize,mvp,worldRoot,projection:proj,view,planeTransform,scale,fov};
}
