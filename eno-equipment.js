const part=(entry,name,node,extra={})=>({entry,name,node,...extra});

export const enoSlots=[
  {id:'head',entry:'system',title:'头部',code:'HD',items:[
    part('wolf','狼剪长发','Armature.001',{fixed:true,bone:'Head',offset:[0,-.145,-.004]}),
    part('helmet','Skyframe 头盔','Armature',{bone:'Head',exclusive:'hat',offset:[0,.048,.045]}),
    part('cap','棒球帽','ball_cap_f',{bone:'Head',exclusive:'hat',offset:[0,.132,.037]}),
    part('headset','通讯耳机','HeadsetAlpha',{bone:'Head'}),
    part('mask','半面罩','halfmask_angled')]},
  {id:'wear',entry:'display',title:'穿戴',code:'WR',items:[
    part('shirt','短款上衣','TightShirtCrop'),part('jacket','防风衣','WindbreakerVerKa'),
    part('trousers','长裤','YogaPants'),part('boots','行动靴','BootsSneakersA'),
    part('gloves','手套','Magpul_gloves'),part('cape','伪装披肩','halfghillie')]},
  {id:'link',entry:'hotkeys',title:'装具',code:'KT',items:[
    part('vest','防护背心','SalientMore_PlateCarrier_f',{exclusive:'vest'}),
    part('plate','外置背心','ENOA_gearsetA.001',{bone:'Chest',exclusive:'vest',offset:[0,.044,-.146]}),
    part('belt','腰封','InhBeltA',{exclusive:'belt'}),
    part('axl','AXL 腰带','ENOA_gearsetA.002',{bone:'Hip',exclusive:'belt',offset:[0,.025,-.123]}),
    part('pouch','前挂包','dopepouch010'),part('patch','肩章','PatchesMoral'),
    part('back','背挂板','JavlinBackpanel_f_dpc',{bone:'Chest'}),
    part('kit','腰挂套件','Armature.007',{bone:'Hip',offset:[0,-1.10,-.16]}),
    part('sling','携行带','Armature.006',{bone:'Chest'})]},
  {id:'gear',entry:'about',title:'携行',code:'EQ',items:[
    part('rifle','GSR 步枪','Armature.002',{exclusive:'hand',grip:[.215,1.217,.023]}),
    part('pistol','G19X 手枪','Armature.003',{exclusive:'hand',grip:[.185,1.089,-.058]}),
    part('optic','LPVO 镜组','Armature.004',{requires:'rifle'}),
    part('tripod','折叠脚架','Armature.005',{bone:'Chest',offset:[.025,-.034,.28]})]},
];
export const enoBase=['wolf','shirt','trousers','boots','gloves','belt'];
export const enoField=[...enoBase,'jacket','vest','pouch','headset','back','rifle'];
