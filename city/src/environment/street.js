import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {lightTexture, randomSequence} from './surfaces.js';

export const streetObstacles = [
  {x:-3.39,z:-1.70,width:2.02,length:4.63},
  {x:3.51,z:-13.8,width:2.06,length:4.57},
  {x:-3.52,z:-30.2,width:2.09,length:5.23},
  {x:3.48,z:-55.8,width:2.09,length:4.48},
  {x:3.71,z:-37.1,width:1.98,length:1.07},
];

export function buildStreet(b, m) {
  const random = randomSequence(84021);
  const roadGeometry = new THREE.PlaneGeometry(9.74, 37);
  for (const z of [11.5,-25.5,-62.5,-99.5]) {
    const road = b.mesh(roadGeometry, m.road, [0,.002,z], [-Math.PI/2,0,0]);
    road.receiveShadow = true;
  }
  for (const side of [-1,1]) {
    for (let section = 0; section < 15; section++) {
      const halfwayZ = 25.1 - 9.8 * section;
      b.box(m.concrete,[side*6.38,.025,halfwayZ],[2.99,.274,9.8],null,true);
      b.box(m.snow,[side*6.34,.166,halfwayZ],[2.91,.051,9.8],null,true);
      b.box(m.frost,[side*4.947,.100,halfwayZ],[.286,.212,9.8],null,true);
    }

    for (let z = 30; z > -113; z -= 1.22) {
      b.box(m.seam,[side*5.77,.191,z],[1.79,.006,.012]);
      if (random() > .34) {
        const bank = .05 + random() * .18;
        const width = .39 + random() * .66;
        b.drift(random()>.2?m.snow:m.frost,[side*(4.91+random()*.21),.145,z],[width,bank,.72+random()*1.4],[0,random()*.45,0]);
      }
      if (random() > .4) b.drift(m.frost,[side*(4.45+random()*.39),.024,z+.44],[.12+random()*.32,.05,.39+random()*.87],[0,random()*.68,0]);
      if (random() > .76) {
        b.drift(m.snow,[side*(6.91+random()*.31),.225,z],[.47+random()*.35,.11+random()*.13,1.0+random()*.75],[0,random()*.2,0]);
      }
    }
  }
  for (const z of [3.45,-36.9,-69.45]) {
    for (let column = 0; column < 10; column++) {
      const x = -4.21 + column * .934;
      const material = column % 3 === 1 ? m.frost : m.stripe;
      b.box(material,[x,.013,z],[.43,.017,1.63],[0,random()*.04-.018,0],true);
      if (random() > .41) {
        b.drift(m.frost,[x+random()*.21-.105,.022,z+random()*1.66-.8],[.16,.014+random()*.011,.20+random()*.49],[0,random()*.4,0]);
      }
    }
  }

  const lightGeometry = new THREE.PlaneGeometry(1,1);
  const reflected = lightTexture(true);
  const halo = lightTexture(false);
  const paint = (color, alpha) => new THREE.MeshBasicMaterial({
    color, map: reflected, transparent: true, depthWrite: false, opacity: alpha,
    blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor:-1,
    toneMapped:false,
  });
  const warmPool = paint('#ffbe86', .47);
  const coldPool = paint('#8bc5ff', .22);
  function pool(x,z,width,length,mat, elevation=.023) {
    const reflection = b.mesh(lightGeometry,mat,[x,elevation,z],[-Math.PI/2,0,0]);
    reflection.scale.set(width,length,1);
    reflection.renderOrder = 1;
  }
  const glowStyle = new THREE.SpriteMaterial({
    color:'#ffc384',map:halo,transparent:true,opacity:.53,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,
  });
  function glow(x,y,z,size) {
    const sprite = new THREE.Sprite(glowStyle);
    sprite.position.set(x,y,z);
    sprite.scale.set(size,size,1);
    b.group.add(sprite);
  }

  const lamps = [
    [-1,9.5],[1,1.0],[-1,-9.8],[1,-17.5],[-1,-28.6],[1,-38.6],
    [-1,-49.3],[1,-60.4],[-1,-71.3],[1,-81.8],[-1,-94.1],
  ];
  for (const [side,z] of lamps) {
    buildLamp(b,m,side,z);
    pool(side*3.4,z-2.05,6.8,11.8,warmPool);
    pool(side*4.7,z+.17,3.1,5.4,warmPool);
    glow(side*3.913,5.24,z-.145,3.39);
    if (z >= -38.7) {
      const light = new THREE.PointLight('#ffb779',43,15.5,2);
      light.position.set(side*3.91,5.25,z-.13);
      b.group.add(light);
    }
  }

  const storefronts = [[-6.05,-9.2],[6.05,-21.2],[6.05,6.0],[-7.07,-44.4]];
  for (const [x,z] of storefronts) {
    pool(.77*x,z,5.1,8.2,warmPool);
    pool(.99*x,z,3.8,5.9,warmPool,.201);
    glow(x,2.11,z+1.98,1.24);
    glow(x,2.11,z-1.98,1.24);
    if (z > -23) {
      const unit = new THREE.PointLight('#ffd49a',23,8.8,2);
      unit.position.set(x,2.46,z);
      b.group.add(unit);
    }
  }

  streetObstacles.slice(0,4).forEach(({x,z,length}, i) => {
    buildCar(b,m,x,z,length,i);
    const rearZ = i % 2 ? z-length*.53 : z+length*.53;
    pool(x,rearZ,2.3,4.5,i % 2 ? coldPool : warmPool);
  });
  buildCrossing(b,m,glow);
  buildBench(b,m,-5.8,-8.9);
  buildBench(b,m,6.12,-16.2);
  buildBench(b,m,-5.85,9.6);
  buildUtilityStop(b,m,5.44,-21.7);
  buildUtilityStop(b,m,-5.58,-10.9);

  for (const [x,z,scale] of [
    [5.79,8.9,1.16],[-5.94,2.95,.87],[5.62,-8.9,.89],[-5.96,-16.3,1.18],
    [5.87,-30.2,.97],[-5.8,-50.2,.88],[5.74,-61.9,1.13],
  ]) {
    buildTree(b,m,x,z,scale,random);
  }
  for (const [x,z] of [[-5.45,-3.7],[5.58,-1.01],[-5.61,-20.71],[5.35,-18.49],[-5.55,-36.2],[5.23,-43.3],[5.45,-57.41]]) {
    b.box(m.rail,[x,.49,z],[.47,.66,.52]);
    b.box(m.nickel,[x,.81,z],[.54,.053,.59]);
    b.drift(m.snow,[x,.856,z],[.48,.087,.53], [0,.2,0]);
    b.box(m.seam,[x,.64,z+.268],[.38,.14,.028]);
  }
  for (const [x,z] of [[-4.34,0.43],[4.33,-12.12],[-4.29,-11.42],[4.34,-34.37]]) {
    b.box(m.nickel,[x,.032,z],[.38,.037,.72],null,true);
    for (let i = 0; i < 5; i++) b.box(m.seam,[x,.053,z-.28+i*.13],[.329,.016,.052],null,true);
  }

  const manhole = [2.04,.026,5.46];
  b.cylinder(m.seam,manhole,[.65,.035,.65]);
  b.cylinder(m.nickel,[manhole[0],.051,manhole[2]],[.54,.016,.54]);
  for (const i of [-2,-1,0,1,2]) {
    b.box(m.rail,[manhole[0]+i*.083,.062,manhole[2]],[.022,.006,.35-Math.abs(i)*.048]);
  }
}

function buildLamp(b,m,side,z) {
  const base = side*5.105;
  const head = side*3.897;
  b.box(m.granite,[base,.277,z],[.61,.226,.61]);
  b.cylinder(m.rail,[base,.536,z],[.36,.43,.36]);
  b.cylinder(m.nickel,[base,.734,z],[.24,.08,.24]);
  b.pole([base,.762,z],[base,4.76,z],.074,m.rail);
  b.pole([base,1.03,z],[base,2.34,z],.107,m.rail);
  b.cylinder(m.nickel,[base,2.35,z],[.242,.12,.242]);
  const elbow = [
    [base,4.75,z],[side*5.07,4.98,z],[side*4.96,5.20,z],
    [side*4.75,5.34,z],[side*4.48,5.404,z],[side*4.23,5.426,z],[head,5.425,z],
  ];
  for (let i = 1; i < elbow.length; i++) b.pole(elbow[i-1],elbow[i],.068,m.rail);
  b.box(m.rail,[head,5.435,z],[.59,.16,.38],[0,0,side*.10]);
  b.box(m.amber,[head-side*.034,5.334,z-.022],[.454,.061,.287],[0,0,side*.10]);
  b.box(m.frost,[head,5.523,z],[.58,.042,.33],[0,0,side*.10]);
  b.box(m.nickel,[base,1.30,z+.095],[.142,.32,.041]);
}

function buildCar(b,m,x,z,length,variant) {
  const flip = variant%2 ? -1 : 1;
  const scale = length/4.58;
  const world = (dx,y,dz) => [x+dx*flip,y,z+dz*scale*flip];
  const body = m.vehicle[variant%3];
  const shape = (material, at, size, radius, connectsShadows=false) => {
    const mesh = b.mesh(new RoundedBoxGeometry(size[0],size[1],size[2]*scale,3,radius),material,world(...at));
    if (connectsShadows) mesh.receiveShadow = true;
    return mesh;
  };
  shape(m.seam,[0,.435,0],[1.88,.28,4.45],.12);
  shape(body,[0,.724,.043],[1.84,.57,4.51],.20,true);
  shape(body,[0,.99,-1.405],[1.73,.12,1.10],.083);
  shape(m.window[0],[0,1.126,.23],[1.69,.58,2.61],.18);
  shape(body,[0,1.473,.397],[1.58,.16,2.23],.081,true);
  shape(m.frost,[0,1.562,.411],[1.50,.085,2.17],.041,true);
  shape(m.frost,[0,1.077,-1.31],[1.65,.053,.94],.024);
  shape(m.frost,[0,.999,1.864],[1.62,.069,.49],.032);
  for (const side of [-1,1]) {
    for (const dz of [-1.39,1.45]) {
      b.cylinder(m.rubber,world(side*.868,.337,dz),[.66,.265,.66],[0,0,Math.PI/2]);
      b.cylinder(m.nickel,world(side*1.009,.336,dz),[.347,.048,.347],[0,0,Math.PI/2]);
      b.cylinder(m.seam,world(side*1.036,.336,dz),[.122,.018,.122],[0,0,Math.PI/2]);
      b.drift(m.frost,world(side*.893,.106,dz+.1),[.39,.13,.73],[0,.15*side,0]);
    }
    b.box(body,world(side*.841,1.087,.518),[.071,.55,.084]);
    b.box(body,world(side*.842,1.087,-.27),[.071,.55,.074]);
    b.box(body,world(side*.843,1.087,1.14),[.071,.49,.108]);
    b.box(m.rail,world(side*.864,.75,.21),[.026,.032,2.17*scale]);
    b.box(m.nickel,world(side*.881,.841,.739),[.028,.047,.153]);
    b.box(m.nickel,world(side*.881,.841,-.172),[.028,.047,.153]);
    b.box(m.rail,world(side*.988,1.031,-.829),[.28,.13,.21]);
    b.box(variant%2 ? m.warning : m.red,world(side*.72,.826,2.259),[.331,.178,.09]);
    b.box(m.frost,world(side*.72,.820,-2.206),[.34,.137,.071]);
  }
  b.box(m.seam,world(0,.487,2.263),[1.75,.122,.12]);
  b.box(m.nickel,world(0,.672,2.309),[.42,.132,.057]);
  b.box(m.rail,world(0,.492,-2.268),[1.69,.136,.114]);
  if (variant===2) {
    shape(m.frost,[0,1.52,.411],[1.41,.23,2.13],.112);
    for (const side of [-1,1]) b.box(m.rail,world(side*.629,1.665,.38),[.069,.071,1.47]);
  }
}

function buildCrossing(b,m,glow) {
  for (const [side,z] of [[-1,-35.95],[1,-39.49]]) {
    const x=side*4.93;
    b.pole([x,.19,z],[x,4.67,z],.08,m.rail);
    b.pole([x,4.65,z],[side*.76,4.65,z+.06],.059,m.nickel);
    b.box(m.rail,[side*.85,4.33,z+.043],[.36,.79,.29]);
    for (const [i,mat] of [[0,m.red],[1,m.seam],[2,m.seam]]) {
      const y=4.60-i*.244;
      b.cylinder(mat,[side*.85,y,z+.203],[.176,.032,.176],[Math.PI/2,0,0]);
      b.box(m.rail,[side*.85,y+.10,z+.249],[.235,.057,.193],[.25,0,0]);
    }
    glow(side*.85,4.60,z+.225,1.08);
    b.box(m.rail,[x,2.64,z+.101],[.27,.45,.25]);
    b.box(m.red,[x,2.69,z+.249],[.17,.164,.061]);
    b.box(m.seam,[x,2.53,z+.249],[.17,.132,.061]);
  }
  for (const i of [0,1,2]) {
    const z = -37.15+i*.39;
    b.box(m.nickel,[3.57,.36,z],[1.64,.235,.24],[.05,.04,.01]);
    b.box(m.rail,[3.02,.205,z],[.135,.4,.138]);
    b.box(m.rail,[4.09,.205,z],[.135,.4,.138]);
    for (const x of [3.0,3.4,3.8,4.2]) {
      b.box(m.warning,[x,.39,z+.138],[.143,.142,.022],[0,0,-.35]);
    }
    b.drift(m.snow,[3.65,.497,z],[1.27,.104,.24],[0,.02,0]);
  }

  for (const z of [-16.0,-29.8,-49.0]) {
    for (const height of [6.86,7.28]) {
      for (let i = 0; i < 12; i++) {
        const x1=-7.1+i*14.2/12, x2=x1+14.2/12;
        b.pole([x1,height-.84*(1-(x1/7.1)**2),z],[x2,height-.84*(1-(x2/7.1)**2),z],.014,m.rail);
      }
    }
  }
}

function buildBench(b,m,x,z) {
  const side=Math.sign(x);
  for (const end of [-1,1]) {
    const endZ=z+end*.91;
    b.box(m.rail,[x,.316,endZ],[.084,.395,.09]);
    b.box(m.rail,[x+side*.28,.56,endZ],[.095,.79,.094],[0,0,side*.09]);
    b.box(m.rail,[x+side*.09,.40,endZ],[.56,.088,.122]);
    b.drift(m.frost,[x,.203,endZ],[.30,.066,.27],[0,.26,0]);
  }
  for (let i=0;i<5;i++) b.box(m.wood,[x+side*(-.23+i*.101),.488,z],[.085,.050,2.1]);
  for (let i=0;i<3;i++) b.box(m.wood,[x+side*(.281+.012*i),.660+.143*i,z],[.055,.117,2.11]);
  b.box(m.frost,[x+side*.10,.52,z-.26],[.251,.052,1.28]);
  b.box(m.frost,[x+side*.306,1,z+.498],[.053,.032,1.06]);
}

function buildUtilityStop(b,m,x,z) {
  const side=Math.sign(x);
  b.box(m.granite,[x,.45,z],[.52,.55,.47]);
  b.box(m.rail,[x,1.29,z],[.232,1.81,.67]);
  b.box(m.nickel,[x-side*.158,1.69,z],[.117,.90,.73]);
  b.box(m.window[4],[x-side*.224,1.67,z],[.033,.77,.62]);
  b.box(m.blue,[x-side*.241,1.92,z],[.026,.019,.51]);
  b.box(m.frost,[x,2.21,z],[.31,.070,.75]);
  b.box(m.amber,[x-side*.143,1.21,z+.149],[.069,.062,.098]);
  for (const dz of [-.39,.43]) b.drift(m.snow,[x,.215,z+dz],[.56,.101,.61],[0,.12,0]);
}

function buildTree(b,m,x,z,scale,random) {
  b.box(m.seam,[x,.174,z],[.84,.074,.84]);
  b.box(m.granite,[x,.208,z],[.74,.077,.74]);
  b.drift(m.frost,[x,.264,z],[.71,.118,.75],[0,random(),0]);
  const points = [[x,.205,z],[x-.067*scale,1.32*scale,z+.149],[x+.087*scale,2.54*scale,z-.013],[x-.27*scale,3.42*scale,z+.184],[x-.15*scale,4.36*scale,z+.24]];
  for (let i=1;i<points.length;i++) b.pole(points[i-1],points[i],[.121,.082,.061,.038][i-1]*scale,m.wood,.82);
  for (let i=0;i<19;i++) {
    const whorl=i%3+1;
    const a=points[whorl];
    const angle=i*2.399963;
    const maxSpan=(.7+random()*.93)*scale*(1.12-whorl*.12);
    const direction=[Math.cos(angle),Math.sin(angle)];
    const fork = [a[0]+direction[0]*maxSpan*.49,a[1]+(.31+random()*.6)*scale,a[2]+direction[1]*maxSpan*.55];
    const tip = [a[0]+direction[0]*maxSpan,fork[1]+(.4+random()*.53)*scale,a[2]+direction[1]*maxSpan];
    const twig = [fork[0]+maxSpan*(direction[1]*.28+direction[0]*.19),fork[1]+(.45+random()*.52)*scale,fork[2]+maxSpan*(-direction[0]*.29+direction[1]*.19)];
    b.pole(a,fork,.048*scale,m.wood,.82);
    b.pole(fork,tip,.021*scale,m.wood,.68);
    b.pole(fork,twig,.017*scale,m.wood,.65);
    if (i%3!==1) {
      const snowA=[a[0],a[1]+.042,a[2]],snowB=[fork[0],fork[1]+.039,fork[2]];
      b.pole(snowA,snowB,.016*scale,m.frost,.74);
    }
  }
}
