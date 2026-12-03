import {randomSequence} from './surfaces.js';

export function buildBuildings(builder, materials) {
  const blocks = [
    {side: -1, z: 22, width: 11.3, height: 14.4, tone: 1, front: 7.3},
    {side: -1, z: 7.1, width: 14.8, height: 13.6, tone: 0, front: 6.8, fire: true},
    {side: -1, z: -9.2, width: 14.9, height: 11.8, tone: 2, front: 6.9, shop: 0},
    {side: -1, z: -26, width: 15, height: 16.9, tone: 3, front: 7.18, fire: true},
    {side: -1, z: -44.4, width: 16.7, height: 13.3, tone: 2, front: 7.9, shop: 3},
    {side: -1, z: -62.8, width: 16.1, height: 15.4, tone: 4, front: 7.35, fire: true},
    {side: -1, z: -79.5, width: 13.3, height: 18.6, tone: 1, front: 7.2},
    {side: -1, z: -99, width: 18.1, height: 25.5, tone: 5, front: 11.1},
    {side: 1, z: 24.4, width: 13.5, height: 16.4, tone: 5, front: 7.2},
    {side: 1, z: 8.4, width: 16.5, height: 12.6, tone: 2, front: 6.9, shop: 2, shopOffset: -2.4},
    {side: 1, z: -6.8, width: 12.7, height: 17.8, tone: 1, front: 7.1, fire: true},
    {side: 1, z: -21.2, width: 14.2, height: 13.8, tone: 0, front: 6.92, shop: 1},
    {side: 1, z: -37.8, width: 15.5, height: 12.5, tone: 2, front: 7.7},
    {side: 1, z: -55.8, width: 16.8, height: 19.1, tone: 4, front: 7.4, fire: true},
    {side: 1, z: -75.1, width: 16.9, height: 15.9, tone: 3, front: 7.3},
    {side: 1, z: -95, width: 17, height: 24.1, tone: 4, front: 10.6},
  ];
  const random = randomSequence(7);
  for (const block of blocks) {
    if (block.side === 1 && block.z === -6.8) continue;
    buildBlock(builder, materials, block, random);
  }

  for (const [x, z, width, height] of [
    [-15, -107, 9.2, 33], [-8.1, -120, 14, 22], [2.2, -128, 7.1, 28],
    [12.7, -114, 9.4, 37], [22, -103, 8, 24], [-28, -75, 11.8, 25], [26, -69, 13.2, 24],
  ]) {
    builder.box(materials.walls[4], [x,height/2,z], [width,height,11]);
    builder.box(materials.nickel, [x,height+.3,z], [width+.4,.64,11.4]);
    for (let row = 2; row < height - 4; row += 3.25) {
      for (let column = -width/2 + 1.3; column < width/2 - .5; column += 1.87) {
        if (random() < .38) builder.box(materials.window[random() < .6 ? 2 : 4],[x+column,row,z+5.52],[.8,1.17,.065]);
      }
    }
  }
}

function buildBlock(b, m, block, random) {
  const {side, z, width, height, tone, front, fire, shop, shopOffset = 0} = block;
  const wall = m.walls[tone];
  const depth = 7.4 + random() * 2.65;
  const base = .16;
  const floorY = 3.19;
  const x = front * side;
  const face = (mat, center, y, w, h, outward = 0, thickness = .09, rotation = null) =>
    b.box(mat, [x - side * outward, y, z + center], [thickness,h,w], rotation, true);

  b.box(wall, [side*(front+depth/2), height / 2 + base, z], [depth,height,width], null, true);
  b.box(m.granite, [side*(front+depth/2), 1.46, z], [depth+.12,2.7,width+.11], null, true);
  b.box(m.seam, [side*(front+depth/2), height-.04, z], [depth+.62,.29,width+.5], null, true);
  b.box(m.nickel, [side*(front+depth/2), height+.24, z], [depth+.58,.18,width+.48], null, true);
  b.box(m.snow, [side*(front+depth/2), height+.36, z], [depth+.56,.13,width+.49], null, true);
  b.box(m.granite, [side*(front+depth*.8), height+.65, z+width*.21], [1.58,1.17,2.02]);
  b.box(m.snow, [side*(front+depth*.8), height+1.28, z+width*.21], [1.67,.13,2.11]);
  b.box(m.rail, [side*(front+depth*.3), height+.71, z-width*.31], [.41,1.03,.45]);
  b.box(m.nickel, [side*(front+depth*.3), height+1.23, z-width*.31], [.62,.1,.62]);
  b.pole([side*(front+depth*.3),height+1.21,z-width*.31], [side*(front+depth*.3),height+2.15,z-width*.31], .023, m.rail);
  face(m.seam, 0, .35, width+.08, .39, .04, .16);
  face(m.nickel, 0, floorY, width+.32, .17, .17, .28);
  face(m.seam, 0, floorY+.12, width+.31, .081, .17, .30);
  face(m.snow, 0, floorY+.20, width+.15, .061, .17, .31);
  face(m.nickel, 0, height-.43, width+.15, .19, .08, .10);

  const colCount = Math.floor((width-.8) / 2.25);
  const spacing = width / (colCount+1);
  const floorCount = Math.floor((height-3.83) / 2.58);
  for (let column = 1; column <= colCount; column++) {
    const offset = column * spacing - width/2;
    const accent = column === 2 || column === colCount - 1;
    if (accent && width > 13) {
      face(wall, offset-spacing*.42, (height+floorY)/2, .18, height-floorY-.31, .07, .18);
    }

    for (let level = 0; level < floorCount; level++) {
      const y = 4.29 + 2.61*level;
      const selected = random();
      const glass = selected > .69 ? 0 : selected > .48 ? 1 : selected > .24 ? 2 : selected > .08 ? 3 : 4;
      const windowWidth = (tone === 1 ? 1.10 : .94) + (accent ? .16 : 0);
      const windowHeight = level === 0 ? 1.45 : 1.34;
      face(m.seam, offset, y, windowWidth+.18, windowHeight+.21, .025, .10);
      face(m.nickel, offset, y, windowWidth+.065, windowHeight+.063, .07, .073);
      face(m.window[glass], offset, y, windowWidth, windowHeight-.02, .115, .041);
      face(m.rail, offset, y, .046, windowHeight+.024, .152, .05);
      face(m.rail, offset, y-.095, windowWidth, .035, .152, .05);
      face(m.granite, offset, y+windowHeight*.53, windowWidth+.23, .12, .151, .17);
      face(m.nickel, offset, y-windowHeight*.5-.095, windowWidth+.26, .09, .17, .21);
      if (selected > .22) face(m.snow, offset + .02, y-windowHeight*.5-.042, windowWidth*.93, .027, .185, .232);
    }

    if (shop == null || Math.abs(offset - shopOffset) > 2.75) {
      const bright = random() > .72 ? 3 : 0;
      face(m.seam, offset, 1.52, 1.25, 2.24, .082, .15);
      face(m.window[bright], offset, 1.6, 1.02, 1.67, .162, .081);
      face(m.rail, offset, 1.6, .046, 1.71, .217, .041);
      face(m.rail, offset, 1.6, 1.02, .049, .217, .041);
      face(m.nickel, offset, .73, 1.17, .10, .175, .21);
    }
  }

  for (const end of [-1, 1]) {
    face(m.granite, end*(width/2-.23), (height+base)/2, .44, height-.28, .12, .17);
    face(m.nickel, end*(width/2-.23), height-1.05, .52, .17, .13, .25);
    b.pole([x-side*.13,.55,z+end*(width/2-.58)], [x-side*.13,height-.42,z+end*(width/2-.58)], .040, m.rail);
    const endZ = z + end * (width/2+.03);
    for (let i = 0; i < floorCount; i++) {
      const y = 4.51 + i * 2.57;
      for (let j = 1; j < 3; j++) {
        const endX = x + side * (depth/3*j);
        b.box(m.seam,[endX,y,endZ],[1.09,1.44,.12]);
        b.box(m.window[(i+j)%5===0?2:0],[endX,y,endZ+end*.066],[.93,1.3,.034]);
        b.box(m.nickel,[endX,y-.79,endZ+end*.063],[1.24,.098,.23]);
      }
    }
  }

  if (shop != null) buildStore(b, m, block, face);
  if (fire) buildEscape(b, m, block, floorCount);
}

function buildStore(b, m, block, face) {
  const {side, front, z, shop, shopOffset = 0} = block;
  const center = z + shopOffset;
  const x = front * side;
  const awningMaterial = shop === 2 ? m.maroon : m.awning;
  const signWidth = shop === 0 ? 4.92 : 4.3;
  face(m.seam, shopOffset, 1.50, 5.13, 2.59, .11, .18);
  face(m.wood, shopOffset, 1.63, 4.86, 2.36, .207, .113);
  face(m.rail, shopOffset, 1.42, 4.8, 2.24, .254, .102);

  for (const offset of [-1.58, -.77, .76, 1.59]) {
    const u = shopOffset + offset;
    face(m.window[shop === 1 ? 3 : 1], u, 1.70, .72, 1.62, .322, .047);
    face(m.seam, u, 1.23, .75, .061, .351, .046);
    face(m.wood, u, .63, .72, .49, .326, .073);
    face(m.nickel, u, .875, .81, .061, .363, .107);
  }
  face(m.window[2], shopOffset, 1.51, .63, 1.77, .324, .042);
  face(m.rail, shopOffset, 1.1, .69, .069, .362, .055);
  face(m.nickel, shopOffset+.23, 1.13, .055, .19, .397, .069);
  face(m.window[1], shopOffset, 2.52, 4.47, .24, .329, .051);
  face(m.seam, shopOffset, 2.67, 4.48, .04, .362, .068);
  face(m.nickel, shopOffset, .28, 4.91, .14, .46, .62);
  face(m.snow, shopOffset, .357, 4.36, .035, .43, .36);

  face(m.rail, shopOffset, 3.34, signWidth+.2, 1.01, .32, .30);
  face(m.nickel, shopOffset, 3.34, signWidth+.09, .92, .463, .071);
  face(m.signs[shop], shopOffset, 3.34, signWidth, .84, .513, .071);
  face(m.snow, shopOffset, 3.85, signWidth+.17, .093, .42, .27);
  b.box(awningMaterial,[x-side*.57,2.85,center],[1.18,.079,5.05],[0,0,side*.13],true);
  b.box(m.frost,[x-side*.57,2.912,center],[1.155,.052,5.09],[0,0,side*.13],true);
  b.box(awningMaterial,[x-side*1.15,2.747,center],[.046,.19,5.05],null,true);
  for (const offset of [-2.17,2.17]) {
    b.pole([x-side*.10,2.42,center+offset],[x-side*.94,2.757,center+offset],.035,m.rail);
    b.box(m.rail,[x-side*.37,2.06,center+offset],[.14,.25,.09]);
    b.box(m.amber,[x-side*.42,2.07,center+offset],[.11,.12,.112]);
  }
  b.box(m.amber,[x-side*.53,2.751,center],[.086,.038,4.24]);
  if (shop === 0 || shop === 1) {
    const dir = shop === 0 ? 1 : -1;
    const post = center + dir*2.66;
    b.box(m.rail,[x-side*.74,2.58,post],[1.23,.06,.072]);
    b.box(m.rail,[x-side*1.02,2.246,post],[.84,.58,.11]);
    b.box(m.signs[shop],[x-side*1.02,2.246,post],[.755,.49,.121]);
    b.box(m.snow,[x-side*1.02,2.555,post],[.89,.043,.16]);
  }
}

function buildEscape(b, m, block, floors) {
  const {side, z, front} = block;
  const inside = side*(front-.11);
  const outside = side*(front-.99);
  const offsetZ = z + 2.7;
  for (let floor = 0; floor < floors; floor++) {
    const y = 3.77 + floor * 2.62;
    const width = 2.9;
    b.box(m.rail, [(inside+outside)/2,y,offsetZ], [1.02,.091,width]);
    b.box(m.frost, [side*(front-.46),y+.062,offsetZ-.21], [.49,.031,width-.62]);
    b.pole([outside,y+.84,offsetZ-width/2],[outside,y+.84,offsetZ+width/2],.035,m.rail);
    b.pole([outside,y+.41,offsetZ-width/2],[outside,y+.41,offsetZ+width/2],.022,m.rail);
    for (let i = 0; i <= 7; i++) {
      const pos = offsetZ-width/2+i*width/7;
      b.pole([outside,y+.04,pos],[outside,y+.85,pos],.027,m.rail);
    }
    for (const edge of [-1, 1]) {
      b.pole([inside,y+.81,offsetZ+edge*width/2],[outside,y+.81,offsetZ+edge*width/2],.024,m.rail);
      b.pole([inside,y-.46,offsetZ+edge*width*.35],[outside,y-.035,offsetZ+edge*width*.35],.035,m.rail);
    }
    if (floor === floors-1) continue;
    const direction = floor % 2 ? 1 : -1;
    const low = offsetZ - direction * 1.18;
    const high = offsetZ + direction * 1.18;
    for (const x of [outside, outside+side*.53]) {
      b.pole([x,y+.05,low],[x,y+2.62,high],.052,m.rail);
      b.pole([x,y+.81,low],[x,y+3.36,high],.029,m.rail);
    }
    for (let i = 1; i <= 11; i++) {
      const t = i / 12;
      const stepZ = low + (high-low)*t;
      b.box(m.rail,[outside+side*.24,y+2.62*t,stepZ],[.57,.043,.20]);
    }
  }
}
