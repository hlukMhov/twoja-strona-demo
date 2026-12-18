'use strict';

const menuButtons=[...document.querySelectorAll('[data-filter]')];
const dishes=[...document.querySelectorAll('[data-dish]')];
let shownCount;
const renderCount=()=>{
  if(shownCount!==undefined)document.querySelector('#menu-count').textContent=window.demoLocale.t(`Dishes shown: ${shownCount}`,`Pozycje w karcie: ${shownCount}`);
};
document.addEventListener('demo:language',renderCount);
menuButtons.forEach(button=>button.addEventListener('click',()=>{
  let count=0;
  dishes.forEach(dish=>{
    dish.hidden=button.dataset.filter!=='all' && button.dataset.filter!==dish.dataset.dish;
    if(!dish.hidden)count++;
  });
  menuButtons.forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
  shownCount=count;
  renderCount();
}));

const stay=document.querySelector('#stay-form');
if(stay){
  const arrival=document.querySelector('#arrival');
  const departure=document.querySelector('#departure');
  const room=document.querySelector('#room');
  const result=document.querySelector('#stay-result');
  const toDateString=date=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
  const first=new Date();
  const next=new Date(first);
  next.setDate(next.getDate()+1);
  arrival.min=arrival.value=toDateString(first);
  departure.value=toDateString(next);
  let lastNights;
  const invalidate=()=>{lastNights=undefined;result.textContent='';};
  const renderStay=()=>{
    if(lastNights===undefined)return;
    const locale=window.demoLocale;
    if(lastNights===null){
      result.textContent=locale.t('Check-out must be after check-in.','Data wyjazdu musi być późniejsza niż data przyjazdu.');
      return;
    }
    const amount=locale.amount(lastNights*(room.value==='forest'?360:520));
    result.textContent=locale.t(`Nights: ${lastNights} · Estimated cost: ${amount}`,`Liczba nocy: ${lastNights} · Szacunkowy koszt: ${amount}`);
  };
  document.addEventListener('demo:language',renderStay);
  arrival.addEventListener('change',invalidate);
  departure.addEventListener('change',invalidate);
  room.addEventListener('change',invalidate);
  document.querySelectorAll('[data-room]').forEach(a=>a.addEventListener('click',()=>{room.value=a.dataset.room;invalidate();}));
  stay.addEventListener('submit',event=>{
    event.preventDefault();
    const nights=(departure.valueAsNumber-arrival.valueAsNumber)/86400000;
    lastNights=Number.isInteger(nights)&&nights>=1?nights:null;
    renderStay();
  });
}

if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.isIntersecting&&entry.intersectionRatio>=.16)entry.target.classList.add('in-frame');
      if(!entry.isIntersecting)entry.target.classList.remove('in-frame');
    }
  },{threshold:[0,.16]});
  document.querySelectorAll('.niche-reveal').forEach(element=>observer.observe(element));
}

const styleSwitch=document.querySelector('.niche-switch');
if(styleSwitch){
  const options=[...styleSwitch.querySelectorAll('[data-concept-style]')];
  const status=styleSwitch.querySelector('[data-style-status]');
  const announceStyle=option=>{const name=option.textContent.trim();status.textContent=window.demoLocale.t(`Selected style: ${name}.`,`Wybrano styl ${name}.`);};
  document.addEventListener('demo:language',()=>{const option=options.find(button=>button.getAttribute('aria-pressed')==='true');if(option&&status.textContent)announceStyle(option);});
  function applyStyle(style,announce=false){
    const option=options.find(button=>button.dataset.conceptStyle===style)||options[0];
    document.body.dataset.conceptStyle=option.dataset.conceptStyle;
    options.forEach(button=>button.setAttribute('aria-pressed',String(button===option)));
    if(announce){
      const url=new URL(location.href);
      url.searchParams.set('styl',option.dataset.conceptStyle);
      history.replaceState(null,'',url);
      announceStyle(option);
    }
  }
  options.forEach(option=>option.addEventListener('click',()=>applyStyle(option.dataset.conceptStyle,true)));
  applyStyle(new URL(location.href).searchParams.get('styl'));
  styleSwitch.hidden=false;
}
