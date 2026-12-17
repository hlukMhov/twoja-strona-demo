'use strict';

const menuButtons=[...document.querySelectorAll('[data-filter]')];
const dishes=[...document.querySelectorAll('[data-dish]')];
menuButtons.forEach(button=>button.addEventListener('click',()=>{
  let count=0;
  dishes.forEach(dish=>{
    dish.hidden=button.dataset.filter!=='all' && button.dataset.filter!==dish.dataset.dish;
    if(!dish.hidden)count++;
  });
  menuButtons.forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
  document.querySelector('#menu-count').textContent='Pozycje w karcie: '+count;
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
  const invalidate=()=>{result.textContent='';};
  arrival.addEventListener('change',invalidate);
  departure.addEventListener('change',invalidate);
  room.addEventListener('change',invalidate);
  document.querySelectorAll('[data-room]').forEach(a=>a.addEventListener('click',()=>{room.value=a.dataset.room;invalidate();}));
  stay.addEventListener('submit',event=>{
    event.preventDefault();
    const nights=(departure.valueAsNumber-arrival.valueAsNumber)/86400000;
    if(!Number.isInteger(nights)||nights<1){result.textContent='Data wyjazdu musi być późniejsza niż data przyjazdu.';return;}
    const amount=nights*(room.value==='forest'?360:520);
    result.textContent='Liczba nocy: '+nights+' · Szacunkowy koszt: '+new Intl.NumberFormat('pl-PL',{style:'currency',currency:'PLN',maximumFractionDigits:0}).format(amount);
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
  function applyStyle(style,announce=false){
    const option=options.find(button=>button.dataset.conceptStyle===style)||options[0];
    document.body.dataset.conceptStyle=option.dataset.conceptStyle;
    options.forEach(button=>button.setAttribute('aria-pressed',String(button===option)));
    if(announce){
      const url=new URL(location.href);
      url.searchParams.set('styl',option.dataset.conceptStyle);
      history.replaceState(null,'',url);
      status.textContent='Wybrano styl '+option.textContent.trim()+'.';
    }
  }
  options.forEach(option=>option.addEventListener('click',()=>applyStyle(option.dataset.conceptStyle,true)));
  applyStyle(new URL(location.href).searchParams.get('styl'));
  styleSwitch.hidden=false;
}
