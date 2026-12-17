'use strict';
const themes={studio:'Studio',light:'Jasny',sport:'Sport'};
const controls=[...document.querySelectorAll('[data-theme-option]')];
const status=document.querySelector('#theme-status');
const vehiclePhotos={
  studio:['hero.webp','Grafitowe coupé w ciemnym studiu detailingu'],
  light:['car-light.webp','Kremowe klasyczne coupé przed kamienną arkadą'],
  sport:['car-sport.webp','Niebieskie sportowe coupé w garażu przy torze']
};
function applyVehicle(id){
  const [src,description]=vehiclePhotos[id];
  const hero=document.querySelector('.hero .visual img');
  if(hero){hero.src=src;hero.alt=description;}
  const frame=document.querySelector('#light-photo');
  if(frame){
    for(const img of frame.querySelectorAll('img'))img.src=src;
    frame.querySelector('img').alt='Wizualizacja oświetlenia: '+description;
  }
  document.querySelectorAll('.detail-frames img').forEach((img,index)=>{
    const part=['lamp','wheel','paint'][index];
    if(!part)return;
    img.src='detail-'+(id==='studio'?'':id+'-')+part+'.webp';
    img.alt=['Zbliżenie na reflektor','Zbliżenie na felgę','Odbicie światła na lakierze'][index]+' · '+description;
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
    status.textContent='Wybrano styl '+themes[id]+'.';
  }
}
controls.forEach(button=>button.addEventListener('click',()=>activate(button.dataset.themeOption,true)));
activate(getTheme());
