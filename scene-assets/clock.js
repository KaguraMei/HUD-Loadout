import source from './bindings.js';

const yellow = '#fad41f', white = '#f5f5f5', dim = 'rgba(255,255,255,.14)', muted = '#a3a3a3';
const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const pad = value => String(value).padStart(2, '0');
const wrap = n => (n % 5 + 5) % 5;
const shapes = source.clock.map(s => new Path2D(s.d));

function rectangle(c, x, y, w, h, color) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
function segment(c,x1,y1,x2,y2,color,width=1) {
  c.strokeStyle=color; c.lineWidth=width;
  c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke();
}
function text(c, str, x, capTop, size, weight, color, align='left', maxWidth=Infinity) {
  const setFont = n => { c.font = weight+' '+n+'px "HUD Harmony",sans-serif'; };
  setFont(size);
  const width = c.measureText(str).width;
  if (width > maxWidth) { size=Math.max(10,Math.floor(size*maxWidth/width*2)/2); setFont(size); }
  c.fillStyle=color; c.textAlign=align; c.textBaseline='alphabetic';
  c.fillText(str,x,capTop+.70*size);
  return c.measureText(str).width;
}
function dial(c,cx,cy,a,length,color,width) {
  segment(c,cx,cy,cx+Math.sin(a)*length,cy-Math.cos(a)*length,color,width);
}

// DesktopClockArtworkPlan::update. Coordinates are authored 340 x 122 panel points.
function page(c, style, now) {
  const hour=now.getHours(), minute=now.getMinutes(), second=now.getSeconds();
  const time=[hour,minute,second].map(pad).join(':'), date=days[now.getDay()]+' '+months[now.getMonth()]+' '+now.getDate();
  const PI=Math.PI;
  if (style===0) {
    text(c,time,22,17,50,700,white,'left',296);
    const start=22+Math.min(124,Math.ceil(text(c,date,22,68,13,500,muted))+14);
    for(let i=0;i<=60;i++) {
      const tall=i%15===0?9:i%5===0?6:3;
      rectangle(c,start+(318-start)*i/60-.5,80-tall,1,tall,i<=second?yellow:dim);
    }
  } else if(style===1) {
    text(c,time.slice(0,5),22,20,62,700,white,'left',196);
    segment(c,226,18,226,82,'rgba(250,212,31,.55)',1.5);
    text(c,pad(second),238,20,30,700,yellow); text(c,date,238,58,12,500,muted,'left',80);
    rectangle(c,238,74,80,3,dim); rectangle(c,238,74,80*(second+1)/60,3,yellow);
  } else if(style===2) {
    const cx=59,cy=49.5; c.strokeStyle='rgba(250,212,31,.55)'; c.lineWidth=1.5;
    c.beginPath(); c.arc(cx,cy,36,0,2*PI); c.stroke();
    for(let i=0;i<60;i++) {
      const a=i*PI/30,s=Math.sin(a),u=Math.cos(a);
      if(i%5===0) segment(c,cx+s*26,cy-u*26,cx+s*32,cy-u*32,'rgba(250,212,31,.55)',1.5);
      else {c.fillStyle=dim;c.beginPath();c.arc(cx+s*31,cy-u*31,.6,0,PI*2);c.fill();}
    }
    c.lineCap='round';dial(c,cx,cy,(hour%12+minute/60)*PI/6,17,white,2.5);
    dial(c,cx,cy,(minute+second/60)*PI/30,25,white,2.5);c.lineCap='square';
    const a=second*PI/30; segment(c,cx-Math.sin(a)*7,cy+Math.cos(a)*7,cx+Math.sin(a)*30,cy-Math.cos(a)*30,yellow,1.2);
    c.fillStyle=yellow;c.beginPath();c.arc(cx,cy,2.5,0,2*PI);c.fill();
    text(c,time,104,22,38,700,white,'left',214); text(c,date,104,64,13,500,muted);
    segment(c,104,56.5,318,56.5,'rgba(250,212,31,.55)',1.5);
  } else if(style===3) {
    text(c,time,22,17,40,700,white,'left',200);text(c,date,318,20,13,500,muted,'right');
    for(let i=0;i<=24;i++) {
      const height=i%6===0?8:4; rectangle(c,22+296*i/24-.5,71-height,1,height,dim);
    }
    const length=296*(hour*60+minute)/1440;
    rectangle(c,22,74,296,4,dim);rectangle(c,22,74,Math.max(1,length),4,yellow);
    c.fillStyle=yellow;c.beginPath();c.moveTo(18+length,82);c.lineTo(26+length,82);c.lineTo(22+length,78);c.fill();
  } else {
    c.fillStyle=yellow;c.beginPath();c.moveTo(22,14);c.lineTo(311,14);c.lineTo(318,21);c.lineTo(318,35);c.lineTo(22,35);c.fill();
    text(c,date,30,20,13,700,'#111');text(c,time,22,46,44,700,white,'left',222);
    for(let i=0;i<7;i++) {
      const on=i===(now.getDay()+6)%7;rectangle(c,252+i*9.5,on?58:62,7,on?24:16,on?yellow:dim);
    }
  }
}

export function makeClock() {
  const root=document.createElement('div'), canvas=document.createElement('canvas');
  root.className='hud-clock';root.role='button';root.tabIndex=0;root.ariaLabel='切换时钟样式';
  canvas.width=1020;canvas.height=435;canvas.style.cssText='width:340px;height:145px;display:block';
  root.append(canvas);
  const c=canvas.getContext('2d');
  let style=0;
  try { const saved=Number(localStorage.getItem('endfield.clockStyle'));if(Number.isInteger(saved)&&saved>=0&&saved<5)style=saved; } catch {}
  let hovered=false, transition=null, key='', wheelAt=-1, fresh=true;
  function setStyle(value) {
    const next=wrap(value); if(next===style)return;
    transition={old:style,to:next,forward:wrap(next-style)<=2,at:performance.now()/1000};
    style=next;fresh=true;try{localStorage.setItem('endfield.clockStyle',String(style));}catch{}
  }
  root.addEventListener('pointerenter',()=>{hovered=true;fresh=true;});
  root.addEventListener('pointerleave',()=>{hovered=false;fresh=true;});
  root.addEventListener('click',e=>{
    e.stopPropagation();const x=e.offsetX,y=e.offsetY;
    if(y>=124 && y<142 && x>=14) { const i=Math.floor((x-14)/64); if(i<5 && (x-14)%64<56) setStyle(i); }
    else setStyle(style+1);
  });
  root.addEventListener('keydown',e=>{
    if(['ArrowRight','ArrowLeft','Enter',' '].includes(e.key)) { e.preventDefault();e.stopPropagation();setStyle(style+(e.key==='ArrowLeft'?-1:1)); }
  });
  root.addEventListener('wheel',e=>{
    e.preventDefault();e.stopPropagation();
    const at=performance.now();if(at-wheelAt<180)return;wheelAt=at;
    setStyle(style+(Math.abs(e.deltaX)>Math.abs(e.deltaY)?Math.sign(e.deltaX):Math.sign(e.deltaY)));
  },{passive:false});
  function draw(t,workStatus='idle',recording=false) {
    const now=new Date(),nextKey=[Math.floor(now.getTime()/1000),workStatus,recording].join('/');
    if(!transition&&!fresh&&nextKey===key)return;
    key=nextKey;fresh=false;
    c.setTransform(3,0,0,3,0,0);c.clearRect(0,0,340,145);
    (hovered?source.clockHover:source.clock).forEach((s,i)=>{
      c.lineWidth=s.lineWidth;c.lineCap=s.lineCap;c.lineJoin=s.lineJoin;
      if(s.fill!=='none'){c.fillStyle=s.fill;c.fill(shapes[i]);}
      if(s.stroke!=='none'){c.strokeStyle=s.stroke;c.stroke(shapes[i]);}
    });
    c.save();c.beginPath();c.rect(14,12,312,75);c.clip();
    const progress=transition?Math.max(0,Math.min(1,(t-transition.at)/.26)):1;
    if(progress<1) {
      // CSS ease-in-out timing with the native (.42,0,.58,1) control points.
      let lo=0,hi=1;for(let i=0;i<12;i++){const u=(lo+hi)/2,v=1-u,x=3*v*v*u*.42+3*v*u*u*.58+u*u*u;if(x<progress)lo=u;else hi=u;}
      const u=(lo+hi)/2,q=u*u*(3-2*u),sign=transition.forward?1:-1;
      c.save();c.translate(-sign*q*312,0);page(c,transition.old,now);c.restore();
      c.translate(sign*(1-q)*312,0);page(c,style,now);
    }else {transition=null;page(c,style,now);}
    c.restore();
    segment(c,14+style*64,131,63+style*64,131,yellow,3);
    segment(c,22,88.5,318,88.5,'rgba(255,255,255,.16)');rectangle(c,22,86,14,2.5,'rgba(250,212,31,.8)');
    const work=workStatus==='running'?'WORK MODE / ACTIVE':workStatus==='paused'?'WORK MODE / PAUSED':'WORK MODE';
    text(c,work,22,97,12,700,workStatus==='idle'?'#737373':yellow);
    const recordColor=recording?'#e5383b':'#737373';
    const w=text(c,'RECORDING MODE',318,97,12,700,recordColor,'right');
    c.globalAlpha=recording&&now.getSeconds()%2?.28:1;
    c.fillStyle=recordColor;c.beginPath();c.arc(318-Math.ceil(w)-10,101.5,3.5,0,Math.PI*2);c.fill();c.globalAlpha=1;
  }
  return {root,draw,setStyle,refresh(){fresh=true;}};
}
