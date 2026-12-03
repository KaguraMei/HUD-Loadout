import * as THREE from 'three';

export function randomSequence(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function canvasTexture(width, height, paint, repeat = [1, 1]) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  paint(canvas.getContext('2d'), width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(...repeat);
  texture.anisotropy = 4;
  return texture;
}

function grain(context, width, height, random, range) {
  const data = context.getImageData(0, 0, width, height);
  for (let pixel = 0; pixel < data.data.length; pixel += 4) {
    const value = (random() - 0.5) * range;
    data.data[pixel] += value;
    data.data[pixel + 1] += value;
    data.data[pixel + 2] += value;
  }
  context.putImageData(data, 0, 0);
}

function valueField(columns, rows, random) {
  const values = Float32Array.from({length: columns * rows}, random);
  const blend = (a, b, t) => a + (b - a) * t;
  const smooth = t => t * t * (3 - 2 * t);
  return (x, y) => {
    const x0 = Math.floor(x), y0 = Math.floor(y);
    const a = (x0 % columns + columns) % columns;
    const b = (a + 1) % columns;
    const row = ((y0 % rows + rows) % rows) * columns;
    const next = (row + columns) % values.length;
    const cx = smooth(x - x0), cy = smooth(y - y0);
    return blend(blend(values[row + a], values[row + b], cx), blend(values[next + a], values[next + b], cx), cy);
  };
}

function pavement(context, width, height) {
  const random = randomSequence(88);
  const coarse = valueField(10, 18, random);
  const fine = valueField(43, 83, random);
  const grit = valueField(135, 241, random);
  const image = context.createImageData(width, height);
  const clamp = (value, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, value));
  for (let y = 0; y < height; y++) {
    const v = y / height;
    const bend = .022 * Math.sin(v * Math.PI * 4) + .011 * Math.sin(v * Math.PI * 8);
    for (let x = 0; x < width; x++) {
      const u = x / width;
      const distance = Math.abs(u - .5 + bend);
      const shoulder = clamp((distance - .302) * 6.1);
      const center = clamp((.103 - distance) * 3.1);
      const trackA = Math.exp(-((distance - .19) ** 2) * 445);
      const trackB = Math.exp(-((distance - .253) ** 2) * 640);
      const large = coarse(u * 10, v * 18);
      const texture = fine(u * 43, v * 83);
      const small = grit(u * 135, v * 241);
      const drift = shoulder * .62 + center + (large + texture * .61 - .7) * .45 + (small - .5) * .14;
      const dust = clamp(drift - trackA * .129 - trackB * .08 + .097) ** .88;
      const variation = (random() - .5) * 13 + (small - .5) * 8;
      const offset = (y * width + x) * 4;
      image.data[offset] = 29 + dust * 124 + variation;
      image.data[offset + 1] = 37 + dust * 129 + variation;
      image.data[offset + 2] = 44 + dust * 136 + variation;
      image.data[offset + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);

  for (const track of [.225, .27, .342, .667, .742, .787]) {
    context.strokeStyle = '#10162036';
    context.lineWidth = 1 + random() * 6;
    context.beginPath();
    for (let y = 0; y <= height; y += 32) {
      const offset = y / height * Math.PI * 4;
      const x = width * track + Math.sin(offset) * 6 + Math.sin(offset * 2) * 1.2;
      if (y === 0) context.moveTo(x,y);
      else context.lineTo(x,y);
    }
    context.stroke();
  }
  for (let y = 70; y < height; y += 362) {
    context.fillStyle = '#c1b1843d';
    context.fillRect(width * .496, y, width * .007, 83);
    for (let i = 0; i < 42; i++) {
      context.fillStyle = '#617282';
      context.fillRect(width * .493 + random() * 9, y + random() * 83, random() * 3, 1 + random() * 3);
    }
  }
}

function snow(context, width, height) {
  const random = randomSequence(501);
  context.fillStyle = '#9eb3c3';
  context.fillRect(0, 0, width, height);
  for (let i = 0; i < 320; i++) {
    const x = random() * width;
    const y = random() * height;
    const radius = 4 + random() * 63;
    const shading = context.createRadialGradient(x, y, 0, x, y, radius);
    shading.addColorStop(0, i % 3 === 0 ? '#536d81ad' : '#c7d8e16b');
    shading.addColorStop(1, '#8097a300');
    context.fillStyle = shading;
    context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }
  grain(context, width, height, random, 18);
}

function masonry(context, width, height) {
  const random = randomSequence(219);
  context.fillStyle = '#414851';
  context.fillRect(0, 0, width, height);
  const brickWidth = 48;
  const brickHeight = 19;
  for (let row = 0; row * brickHeight < height; row++) {
    for (let x = row % 2 ? -brickWidth / 2 : 0; x < width; x += brickWidth) {
      const y = row * brickHeight;
      const value = 74 + random() * 27;
      context.fillStyle = `rgb(${value + 9} ${value + 4} ${value + 1})`;
      context.fillRect(x + 1, y + 1, brickWidth - 2, brickHeight - 2);
      context.fillStyle = '#16171935';
      context.fillRect(x + 1, y + brickHeight - 4, brickWidth - 2, 2);
      context.fillStyle = '#eeeef127';
      context.fillRect(x + 1, y + 1, brickWidth - 2, 1);
    }
  }
  for (let x = 0; x < width; x += 17) {
    if (random() < .65) continue;
    const y = random() * height;
    const streak = context.createLinearGradient(0, y, 0, height);
    streak.addColorStop(0, '#161a2100');
    streak.addColorStop(1, '#1519206a');
    context.fillStyle = streak;
    context.fillRect(x, y, 4 + random() * 28, height - y);
  }
  grain(context, width, height, random, 25);
}

function windowGlass(context, width, height, style) {
  const random = randomSequence(301 + style);
  const warm = style !== 0;
  const light = context.createLinearGradient(0, 0, width * .8, height);
  light.addColorStop(0, warm ? '#5a4039' : '#131d2e');
  light.addColorStop(.43, ['#283c55', '#e69b55', '#ad623a', '#c8aa77', '#8c9faa'][style]);
  light.addColorStop(1, warm ? '#563e3b' : '#111c2a');
  context.fillStyle = light;
  context.fillRect(0, 0, width, height);
  for (let i = 0; i < 5; i++) {
    const x = random() * width;
    context.fillStyle = warm ? '#40282a40' : '#0318294f';
    context.fillRect(x, 0, 3 + random() * 14, height);
  }
  if (style >= 2) {
    context.fillStyle = '#241c255d';
    context.fillRect(0, 0, width, height * .47);
    for (let y = 6; y < height * .45; y += 12) {
      context.fillStyle = '#17121752';
      context.fillRect(0, y, width, 1.5);
    }
  }
  context.fillStyle = warm ? '#19162478' : '#1227375c';
  context.fillRect(0, height * .78, width, height * .23);
  grain(context, width, height, random, 12);
}

export function lightTexture(reflection) {
  return canvasTexture(128, 128, (context, width, height) => {
    const center = [width / 2, height / 2];
    const gradient = context.createRadialGradient(...center, 1, ...center, width / 2);
    gradient.addColorStop(0, reflection ? '#fff6dcaf' : '#ffffffaf');
    gradient.addColorStop(.25, reflection ? '#fff1ce57' : '#ffffff30');
    gradient.addColorStop(.68, reflection ? '#fce4bc19' : '#ffffff07');
    gradient.addColorStop(1, '#ffffff00');
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);
    if (!reflection) return;
    const random = randomSequence(124);
    context.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 210; i++) {
      context.fillStyle = `rgba(0,0,0,${.08 + random() * .55})`;
      context.fillRect(random() * width, random() * height, 2 + random() * 8, 1 + random() * 2);
    }
  });
}

export function signTexture(thin, bold, foot, background = '#22252a', ink = '#e0cda0') {
  return canvasTexture(640, 190, (context, width, height) => {
    context.fillStyle = background;
    context.fillRect(0, 0, width, height);
    context.strokeStyle = '#78837b95';
    context.lineWidth = 3;
    context.strokeRect(8, 8, width - 16, height - 16);
    context.strokeRect(16, 16, width - 32, height - 32);
    for (const x of [24, width - 24]) {
      context.fillStyle = '#909d9a';
      for (const y of [24, height - 24]) context.fillRect(x - 2, y - 2, 4, 4);
    }
    context.fillStyle = ink;
    context.textAlign = 'center';
    context.font = 'bold 25px monospace';
    context.fillText(thin, width / 2, 52);
    context.font = 'bold 54px Georgia';
    context.fillText(bold, width / 2, 111, width - 64);
    context.font = 'bold 23px monospace';
    context.fillText(foot, width / 2, 151);
    grain(context, width, height, randomSequence(86), 11);
  });
}

export function createMaterials() {
  const road = canvasTexture(512, 1536, pavement);
  const snowMap = canvasTexture(512, 512, snow, [1.5, 1.5]);
  const brick = canvasTexture(768, 768, masonry);
  const standard = (color, roughness = .9, extra = {}) => new THREE.MeshStandardMaterial({color, roughness, ...extra});
  const window = Array.from({length: 5}, (_, style) => {
    const map = canvasTexture(96, 130, (context, w, h) => windowGlass(context, w, h, style));
    return standard(style ? '#ddd4c7' : '#849bb6', .41, {
      map,
      emissive: style ? '#f3c19a' : '#8bb9fa',
      emissiveIntensity: [0.05, 1.95, 1.35, 1.4, 1.1][style],
      emissiveMap: map,
      metalness: .07,
    });
  });

  return {
    road: standard('#becbd1', .72, {map: road, bumpMap: road, bumpScale: .014, metalness: .14}),
    snow: standard('#ecf5f8', .98, {map: snowMap, bumpMap: snowMap, bumpScale: .04}),
    frost: standard('#a9bdcc', .94, {map: snowMap, bumpMap: snowMap, bumpScale: .021}),
    asphalt: standard('#263039', .92),
    concrete: standard('#66707a', .94),
    walls: ['#b7a7a5', '#9fadb5', '#a58b82', '#bdc4bb', '#a0a8b3', '#949196'].map(color =>
      standard(color, .95, {map: brick, bumpMap: brick, bumpScale: .045})),
    granite: standard('#545c5f', .95, {map: brick, bumpMap: brick, bumpScale: .025}),
    rail: standard('#272d33', .64, {metalness: .43}),
    seam: standard('#151a1d', .86),
    nickel: standard('#65717c', .7, {metalness: .25}),
    wood: standard('#342e2e', .92),
    awning: standard('#33434b', .83),
    maroon: standard('#534044', .87),
    window,
    amber: standard('#e2be8d', .57, {emissive: '#ffc178', emissiveIntensity: 3.2}),
    blue: standard('#9cdfff', .42, {emissive: '#5caeff', emissiveIntensity: 1.4}),
    red: standard('#b24735', .46, {emissive: '#852729', emissiveIntensity: 1.6}),
    stripe: standard('#797f80', .96),
    warning: standard('#bb945a', .76),
    rubber: standard('#161922', .96),
    vehicle: [
      standard('#526f70', .42, {metalness: .3}),
      standard('#3d4658', .46, {metalness: .31}),
      standard('#6a5a58', .55, {metalness: .25}),
    ],
    signs: [
      signTexture('SECTOR TRANSIT', 'HALCYON', 'NORTH STATION', '#273534', '#d2d7ba'),
      signTexture('LOCAL STATION', 'KESTREL', 'UTILITY SUPPLY', '#202c36', '#eee0b4'),
      signTexture('HOT DRINKS', 'MOOR CAFÉ', 'BAKERY & GROCERY', '#473431', '#efe0bb'),
      signTexture('NEIGHBORHOOD', 'FARADAY', 'HARDWARE', '#2a3035', '#cee1e9'),
    ].map(map => standard('#ddd5c0', .72, {map, emissive: '#989d9c', emissiveMap: map, emissiveIntensity: .78})),
  };
}
