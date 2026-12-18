'use strict';
const themes={studio:['Studio','Studio'],light:['Light','Jasny'],sport:['Sport','Sport']};
const controls=[...document.querySelectorAll('[data-theme-option]')];
const status=document.querySelector('#theme-status');
const vehiclePhotos={
  studio:['hero.webp',['Graphite coupe in a dark detailing studio','Grafitowe coupé w ciemnym studiu detailingu']],
  light:['car-light.webp',['Classic cream coupe by a stone archway','Kremowe klasyczne coupé przed kamienną arkadą']],
  sport:['car-sport.webp',['Blue sports coupe in a trackside garage','Niebieskie sportowe coupé w garażu przy torze']]
};
function applyVehicle(id){
  const [src,displays]=vehiclePhotos[id];
  const locale=window.demoLocale;
  const description=locale.t(...displays);
  const hero=document.querySelector('.hero .visual img');
  if(hero){hero.src=src;hero.alt=description;}
  const frame=document.querySelector('#light-photo');
  if(frame){
    for(const img of frame.querySelectorAll('img'))img.src=src;
    frame.querySelector('img').alt=locale.t('Lighting illustration: ','Wizualizacja oświetlenia: ')+description;
  }
  document.querySelectorAll('.detail-frames img').forEach((img,index)=>{
    const part=['lamp','wheel','paint'][index];
    if(!part)return;
    img.src='detail-'+(id==='studio'?'':id+'-')+part+'.webp';
    img.alt=locale.t(['Headlight close-up','Wheel close-up','Light reflected in the paintwork'][index],['Zbliżenie na reflektor','Zbliżenie na felgę','Odbicie światła na lakierze'][index])+' · '+description;
  });
}
function getTheme(){const id=new URL(location.href).searchParams.get('styl');return Object.hasOwn(themes,id)?id:'studio';}
function activate(id,write=false){
  if(!Object.hasOwn(themes,id))return;
  document.documentElement.dataset.theme=id;
  applyVehicle(id);
  controls.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.themeOption===id)));
  if(write){
    const url=new URL(location.href);
    url.searchParams.set('styl',id);
    history.replaceState(null,'',url);
    announceTheme(id);
  }
}
controls.forEach(button=>button.addEventListener('click',()=>activate(button.dataset.themeOption,true)));
function announceTheme(id){
  const [en,pl]=themes[id];
  status.textContent=window.demoLocale.t(`Selected style: ${en}.`,`Wybrano styl ${pl}.`);
}
activate(getTheme());
document.addEventListener('demo:language',()=>{const id=getTheme();applyVehicle(id);if(status.textContent)announceTheme(id);});
