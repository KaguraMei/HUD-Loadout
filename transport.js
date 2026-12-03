export function createTransport(preview,onEquipment) {
  const el=document.createElement('section');
  el.className='transport';el.setAttribute('aria-label','动画预览');
  el.innerHTML='<label>动画预览 <select aria-label="预览动作"></select></label><button type="button" data-step="-1" aria-label="上一帧">‹</button><input type="range" min="0" step="1" aria-label="动画进度"><button type="button" data-step="1" aria-label="下一帧">›</button><output></output>';
  const clip=el.querySelector('select'),slider=el.querySelector('input'),output=el.querySelector('output');
  function bind(next){
    preview=next;clip.replaceChildren();
    const groups=new Map();
    preview.modes.forEach((mode,i)=>{
      if(!groups.has(mode.group)){
        const group=document.createElement('optgroup');group.label=mode.group;
        groups.set(mode.group,group);clip.append(group);
      }
      const prefix=mode.end==='static'?'原生':'外部';
      groups.get(mode.group).append(new Option(prefix+' · '+mode.name,String(i)));
    });
    place();update();
  }
  const fps=30;
  function update(){
    if(clip.selectedIndex!==preview.index)clip.value=String(preview.index);
    const max=Math.round(preview.modes[preview.index].duration*fps),frame=Math.round(preview.time*fps);
    slider.max=max;slider.value=frame;output.textContent=frame+' / '+max+' 帧';
  }
  clip.onchange=()=>{preview.choose(Number(clip.value));onEquipment(preview.modes[preview.index].equipment);update();};
  slider.oninput=()=>{preview.seek(Number(slider.value)/fps);update();};
  slider.onchange=()=>preview.resume();
  for(const b of el.querySelectorAll('[data-step]'))b.onclick=()=>{preview.seek((Math.round(preview.time*fps)+Number(b.dataset.step))/fps);update();};
  el.addEventListener('keydown',e=>{if(e.key.startsWith('Arrow'))e.stopPropagation();});
  const narrow=matchMedia('(max-aspect-ratio:4/5)');
  function place(){(narrow.matches?document.querySelector('#compact'):document.body).append(el);}
  narrow.addEventListener('change',place);
  document.body.classList.add('with-preview');
  bind(preview);
  return {bind,update,show(visible){el.hidden=!visible;}};
}
