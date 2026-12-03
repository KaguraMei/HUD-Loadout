import {enoSlots,enoBase,enoField} from './eno-equipment.js';
const part=(entry,name,node,extra={})=>({entry,name,node,...extra});
export const slots=[
  {id:'head',title:'头饰',code:'HD',entry:'system',items:[
    part('notes','马尾','ponytailverka_', {bone:'Head',fixed:true}),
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
const enoItems=enoSlots.flatMap(slot=>slot.items);
const enoTitles=Object.fromEntries(enoSlots.flatMap(s=>[[s.entry,s.title],...s.items.map(i=>[i.entry,i.name])]));
Object.assign(enoTitles,{storage:'基础穿戴',activityMonitor:'外勤搭配',eventLog:'视角复位'});
export const catalogs={
  inh3nu:{slots,items,titles,presets,name:'INH3NU',alias:'回线',role:'北环通信所 · 雪线巡检员'},
  eno3d:{slots:enoSlots,items:enoItems,titles:enoTitles,presets:{storage:enoBase,activityMonitor:enoField},name:'Eno3D',alias:'渡鸦',role:'北环通信所 · 外勤护送员'},
};
const storageKey=id=>'endfield.'+id+'.native-equipment.v1';
export function loadEquipment(id='inh3nu'){
  const {items,presets}=catalogs[id];
  try {
    const value=JSON.parse(localStorage.getItem(storageKey(id)));
    if(Array.isArray(value))return new Set(items.filter(i=>i.fixed||value.includes(i.entry)).map(i=>i.entry));
  }catch{}
  return new Set(id==='eno3d'?presets.activityMonitor:presets.storage);
}
export function saveEquipment(set,id='inh3nu'){try{localStorage.setItem(storageKey(id),JSON.stringify([...set]));}catch{}}
