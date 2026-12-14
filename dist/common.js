const $ = selector => document.querySelector(selector);
function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

const menu=$('#menu');
function setMenu(open) {
  menu.setAttribute('aria-expanded',String(open));
  $('header').classList.toggle('open',open);
}
menu.onclick=()=>setMenu(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',event=>{
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && $('header').classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
