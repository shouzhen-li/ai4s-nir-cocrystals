'use strict';
document.documentElement.classList.add('js');
const menu = document.querySelector('#menu');
const nav = document.querySelector('#navlinks');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
const dialog=document.querySelector('#lightbox');
const large=document.querySelector('#large');
const caption=document.querySelector('#large-caption');
const original=document.querySelector('#original');
let previous=null;
document.querySelectorAll('.zoom').forEach(button=>button.addEventListener('click',()=>{
  if(typeof dialog.showModal!=='function'){window.open(button.dataset.image,'_blank','noopener');return;}
  previous=button;
  large.src=button.dataset.image;
  large.alt=button.querySelector('img').alt;
  caption.textContent=button.dataset.caption;
  original.href=button.dataset.image;
  dialog.showModal();
}));
document.querySelector('#close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>{if(previous)previous.focus();});
