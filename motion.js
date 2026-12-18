'use strict';
const root=document.documentElement;
const toggle=document.querySelector('#motion-toggle');
const prefers=window.matchMedia('(prefers-reduced-motion: reduce)');
let manualReduce=false;
try{manualReduce=localStorage.getItem('forma-reduce-motion')==='yes';}catch{}
function applyMotion(){
  const reduced=prefers.matches||manualReduce;
  root.dataset.motion=reduced?'off':'on';
  toggle.setAttribute('aria-pressed',String(reduced));
  const t=window.demoLocale.t;
  toggle.textContent=prefers.matches?t('Motion reduced by system','Ruch ograniczony przez system'):(manualReduce?t('Enable motion','Włącz animacje'):t('Reduce motion','Ogranicz animacje'));
  toggle.setAttribute('aria-label',toggle.textContent);
  toggle.disabled=prefers.matches;
}
toggle.hidden=false;
toggle.addEventListener('click',()=>{
  manualReduce=!manualReduce;
  try{localStorage.setItem('forma-reduce-motion',manualReduce?'yes':'no');}catch{}
  applyMotion();
});
prefers.addEventListener?.('change',applyMotion);
applyMotion();
const themeCopy=document.querySelector('#theme-motion-copy');
const themeDescriptions={
  studio:['Studio: light reflections.','Studio: świetlne refleksy.'],
  light:['Light: gentle fades.','Jasny: miękkie przenikanie.'],
  sport:['Sport: quick reveals.','Sport: szybkie odsłony.']
};
const revealTargets=[...document.querySelectorAll(
  '.detail .hero,.detail .section h2,.detail .cards .card,.detail [data-photo],.detail .note,.detail #pytania details'
)];
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    const incoming=entries.filter(entry=>entry.isIntersecting &&
      entry.intersectionRatio>=.12 && !entry.target.classList.contains('rise-in'));
    // Keep adjacent frames staggered without delaying separate sections.
    const groups=new Map();
    for(const entry of incoming){
      const target=entry.target;
      const group=target.closest('.detail-frames,.cards');
      const index=group?(groups.get(group)||0):0;
      if(group)groups.set(group,index+1);
      target.style.setProperty('--reveal-delay',Math.min(index,2)*160+'ms');
      target.classList.add('rise-in');
    }
    for(const entry of entries){
      // Reset only after the block fully leaves the viewport, so slow swipes do not flicker.
      if(!entry.isIntersecting)entry.target.classList.remove('rise-in');
    }
  },{threshold:[0,.12]});
  revealTargets.forEach(el=>{el.classList.add('motion-ready');observer.observe(el);});
}
function labelTheme(){
  if(themeCopy)themeCopy.textContent=window.demoLocale.t(...(themeDescriptions[root.dataset.theme]||themeDescriptions.studio));
}
labelTheme();
document.addEventListener('demo:language',()=>{applyMotion();labelTheme();});
new MutationObserver(labelTheme).observe(root,{attributes:true,attributeFilter:['data-theme']});
// Keep the glint alive after a finger leaves the screen, without delaying the action.
document.addEventListener('pointerdown', event=>{
  if(event.pointerType!=='touch'||root.dataset.motion!=='on')return;
  const control=event.target.closest('.button:not(.skip),.theme-options button,.motion-control');
  if(!control||control.disabled)return;
  control.classList.add('motion-tap');
  setTimeout(()=>control.classList.remove('motion-tap'),1150);
},{passive:true});
const slider=document.querySelector('#paint-light');
const frame=document.querySelector('#light-photo');
if(slider&&frame){
  slider.closest('.light-controls').hidden=false;
  const update=()=>frame.style.setProperty('--beam-x',slider.value+'%');
  slider.addEventListener('input',update);
  update();
}
