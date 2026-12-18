'use strict';
const form=document.querySelector('#estimate');
const pkg=document.querySelector('#package');
const vehicle=document.querySelector('#vehicle');
const result=document.querySelector('#result');
const prices={interior:[280,330,390],wash:[180,215,250],paint:[790,890,1020]};
const sizes={compact:0,family:1,suv:2};
let estimateAmount;
const renderEstimate=()=>{
  const locale=window.demoLocale;
  result.textContent=estimateAmount===undefined?'':locale.t(`Estimated price: ${locale.amount(estimateAmount)}. Nothing was sent.`,`Orientacyjna wycena: ${locale.amount(estimateAmount)}. Nic nie wysłano.`);
};
document.addEventListener('demo:language',renderEstimate);
function clear(){estimateAmount=undefined;renderEstimate();}
document.querySelectorAll('[data-package]').forEach(link=>link.addEventListener('click',()=>{pkg.value=link.dataset.package;clear();}));
form.addEventListener('change',clear);
form.addEventListener('submit',event=>{
  event.preventDefault();
  const amount=prices[pkg.value]?.[sizes[vehicle.value]];
  if(!Number.isFinite(amount))return;
  estimateAmount=amount;renderEstimate();
});
