const part=(entry,name,node,extra={})=>({entry,name,node,...extra});
export const slots=[
  {id:'head',title:'头饰',code:'HD',entry:'system',items:[
    part('notes','马尾','ponytailverka_', {bone:'Head'}),
    part('fileShelf','狐面','foxmask',{bone:'Head',exclusive:'mask'}),
    part('clipboard','星形面罩','mask STAR001',{bone:'Head',exclusive:'mask'})]},
  {id:'wear',title:'穿戴',code:'WR',entry:'display',items:[
    part('archive','旗袍','cheongsamA'),part('mediaAssembly','束带','harness2026_'),part('minigame','便鞋','shoe_slippers')]},
  {id:'link',title:'接口',code:'IO',entry:'hotkeys',items:[
    part('nowPlaying','USB-C 项圈','usb-c_collar_',{bone:'Neck'}),
    part('volume','USB-C 尾缆','usb-c_tail_',{bone:'Hip'}),
    part('projection','侧挂框架','frameset_AG',{bone:'LeftUpperLeg'})]},
  {id:'gear',title:'携行',code:'EQ',entry:'about',items:[
    part('reader','挂罐','grenadeAir',{bone:'Hip',center:[-.16,1.02,.02]}),
    part('workMode','桩击组件','pilebunker_',{bone:'RightHand',grip:[-.6162,.861,.48],finger:'RightMiddle1',rotation:[.107831,.891293,-.184465,.399927]}),
    part('calendar','刀具','Sword_sp',{bone:'LeftHand',grip:[-.883,1.149,.502],finger:'LeftMiddle1',rotation:[-.022803,.859420,-.350320,-.371689]}),
    part('map','刀鞘','Sheathe_sp',{bone:'Hip',center:[-.14,.86,-.10],tilt:-1.12})]},
];
export const items=slots.flatMap(s=>s.items);
export const titles=Object.fromEntries(slots.flatMap(s=>[[s.entry,s.title],...s.items.map(i=>[i.entry,i.name])]));
Object.assign(titles,{eventLog:'视角复位',storage:'基础穿戴',activityMonitor:'接口搭配'});
const base=['notes','archive','mediaAssembly','minigame'];
export const presets={storage:base,activityMonitor:[...base,'fileShelf','nowPlaying','volume','projection']};
const storageKey='endfield.inh3nu.native-equipment.v1';
export function loadEquipment(){
  try {
    const value=JSON.parse(localStorage.getItem(storageKey));
    if(Array.isArray(value))return new Set(value.filter(e=>items.some(i=>i.entry===e)));
  }catch{}
  return new Set(base);
}
export function saveEquipment(set){try{localStorage.setItem(storageKey,JSON.stringify([...set]));}catch{}}
