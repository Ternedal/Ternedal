const $ = selector => document.querySelector(selector);
const cards = $('.cards');
const modal = $('dialog');
const input = $('#search-box input');
let selected = 'Alle';
let catalogue = false;

// Parametric line drawings in the same palette as the landscape.
const waiting = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(items => {
  for(const entry of items) {
    if(!entry.isIntersecting) continue;
    const target=entry.target;
    waiting.unobserve(target);
    drawArt(target,target.dataset.art);
  }
}, {rootMargin:'250px'});

function illustration(type) {
  const canvas=document.createElement('canvas');
  canvas.className='art';
  canvas.setAttribute('aria-hidden','true');
  canvas.dataset.art=type;
  if (waiting) waiting.observe(canvas);
  else drawArt(canvas,type);
  return canvas;
}

function drawArt(canvas,type) {
  const palette = {
    orbit:['#081444','#2349e7','#82ecff'], frames:['#032b31','#017568','#76ffe1'],
    sound:['#320e37','#b13a56','#ffb46f'], stack:['#200e49','#783ae1','#d7bdff'],
    rings:['#072341','#135eb3','#6debff'], iris:['#420c34','#93257a','#ffadd6'],
    shape:['#0a2834','#127175','#9ff8aa'], pages:['#412011','#b45d16','#ffe578'],
    nodes:['#1e163b','#4a39ba','#a8e0ff']
  };
  const [bg,ink,spark] = palette[type] || palette.orbit;
  canvas.width = 1040;
  canvas.height = 500;
  const c = canvas.getContext('2d');
  if (!c) return;
  c.scale(2.5,2.5);
  const light = c.createRadialGradient(252,149,4,235,127,254);
  light.addColorStop(0,ink);
  light.addColorStop(.83,bg);
  c.fillStyle = light;
  c.fillRect(0,0,416,200);
  c.translate(208,100);
  const tau = 2*Math.PI;
  c.globalCompositeOperation = 'screen';
  for(let i=0;i<88;i++) {
    const t=i/87;
    c.save();
    c.beginPath();
    c.lineWidth=.9;
    const gradient=c.createLinearGradient(-167,45,165,-30);
    gradient.addColorStop(0,ink);
    gradient.addColorStop(.32,spark);
    gradient.addColorStop(.54,ink);
    gradient.addColorStop(.85,spark);
    gradient.addColorStop(1,ink);
    c.strokeStyle=gradient;
    c.globalAlpha=.52+.35*Math.cos(9*t);
    switch(type) {
      default:
      case 'orbit':
        c.rotate(t*Math.PI+.4);
        c.ellipse(0,0,117+19*Math.sin(t*tau*3),47+22*Math.sin(t*tau*3),.4,0,tau);
        break;
      case 'frames':
        c.translate(-95+190*t,26-52*t);
        c.rotate(-.43+t*.78);
        c.transform(1,-.38,.05,1,0,0);
        c.roundRect(-58,-65,116,130,15);
        break;
      case 'sound':
        for(let x=-218;x<220;x+=1.5) {
          const y = 55*(t-.5) + 77*Math.cos(.023*x+3*t)*Math.exp(-((x/156)**2))
            + 22*Math.sin(.033*x-6*t);
          c.lineTo(x,y);
        }
        break;
      case 'stack':
        c.translate(0,130*t-65);
        c.scale(1,.44);
        c.rotate(Math.PI/4+.18*Math.sin(t*tau));
        c.roundRect(-80,-80,160,160,15);
        break;
      case 'rings':
        c.ellipse(0,95-155*t,154-130*t,56-46*t,0,0,tau);
        break;
      case 'iris':
        c.rotate(t*tau);
        c.ellipse(55,0,80,30,.8,0,tau);
        break;
      case 'shape':
        c.ellipse(32*Math.sin(t*tau),268*t-134,84+31*Math.cos(t*tau),17,.18,0,tau);
        break;
      case 'pages':
        c.rotate(-.45);
        c.translate(145*t-72,0);
        c.transform(1,.22*Math.sin(t*tau),.2*Math.cos(t*tau),1,0,0);
        c.roundRect(-62,-76,124,152,8);
        break;
      case 'nodes':
        c.rotate(t*tau);
        c.moveTo(132,0);
        c.lineTo(0,132);
        c.lineTo(-92,0);
        break;
    }
    c.stroke();
    c.restore();
  }
}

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

function picture(project) {
  if (!project.cover) return illustration(project.art);
  const photo = document.createElement('img');
  photo.className='art';
  photo.alt='';
  photo.loading='lazy';
  photo.src='assets/'+project.cover+'.webp';
  return photo;
}

function projectButton(project,label) {
  const button=element('button',label);
  button.setAttribute('aria-haspopup','dialog');
  button.onclick=()=>openProject(project);
  return button;
}

function openProject(project) {
  const copy = element('div','','copy');
  const title = element('h2',project.name);
  title.id = 'detail-title';
  copy.append(element('div',project.group,'meta'),title,element('p',project.summary),element('p',project.detail));
  const links=element('div','','actions');
  if (demos.has(project.repo)) {
    const demo=element('a','Prøv demoen','primary');
    demo.href='#demo/'+project.repo;
    demo.onclick=event=>{
      if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      modal.close();
      if(location.hash===demo.hash) visitDemo();
      else location.hash=demo.hash;
    };
    links.append(demo);
  }
  if (project.site) {
    const site = element('a','Besøg '+new URL(project.site).hostname,'secondary');
    site.href = project.site;
    links.append(site);
  }
  const link=element('a',project.site?'Websitet på GitHub':'Se på GitHub','source');
  link.href='https://github.com/Ternedal/'+project.repo;
  links.append(link);
  copy.append(links);
  const oldArt = $('#details canvas');
  if (oldArt) waiting?.unobserve(oldArt);
  $('#details').replaceChildren(picture(project),copy);
  modal.showModal();
  modal.scrollTop=0;
}

const entries=projects.map((project,index)=>{
  const card=element('article','','card');
  const copy=element('div','','copy');
  const heading=element('h3','');
  const button=projectButton(project,project.name);
  button.setAttribute('aria-label',project.name);
  heading.append(button);
  copy.append(element('div',project.group,'meta'),heading,element('p',project.summary));
  card.append(picture(project),copy);
  card.hidden=index>=3;
  cards.append(card);
  return {card,group:project.group,text:[project.name,project.group,project.summary,project.detail,project.repo]
    .join(' ').toLocaleLowerCase('da')};
});
function filter() {
  const words=input.value.toLocaleLowerCase('da').trim().split(/\s+/);
  let count=0;
  entries.forEach(({card,group,text},index)=>{
    const matches=(selected==='Alle' || selected===group) && words.every(word=>text.includes(word));
    card.hidden=catalogue ? !matches : index>=3;
    if (!card.hidden) count++;
  });
  for (const button of $('.filters').children) {
    button.setAttribute('aria-pressed',String(selected===button.textContent));
  }
  $('#empty').hidden=count!==0;
  $('#results').textContent=count===1?'1 projekt':count+' projekter';
}
function toggleCatalogue() {
  catalogue=!catalogue;
  cards.classList.toggle("expanded",catalogue);
  $('#browse').setAttribute('aria-expanded',String(catalogue));
  $('#tools').hidden=!catalogue;
  $('#catalog-title').textContent=catalogue?'Projektkatalog':'Udvalgte projekter';
  $('#browse span').textContent=catalogue?'Vis udvalgte':'Alle projekter';
  $('#browse b').hidden=catalogue;
  filter();
}
$('#browse b').textContent=projects.length;
$('#browse').onclick=toggleCatalogue;
for (const group of new Set(['Alle',...projects.map(p=>p.group)])) {
  const button=element('button',group);
  button.onclick=()=>{selected=group; filter();};
  $('.filters').append(button);
}
input.oninput=filter;
$('#empty button').onclick=()=>{
  selected='Alle';
  input.value='';
  filter();
  input.focus();
};
$('.dismiss').onclick=()=>modal.close();
modal.onclick=event=>{ if(event.target===modal) modal.close(); };
filter();

const examples=[
  {name:'Tale', steps:[
    ['Kaliv','Du taler dansk i mikrofonen på din telefon.'],
    ['ModelRig','Din computer omsætter talen til tekst og lader en sprogmodel formulere et svar.'],
    ['VoiceRig','Stemmen læser svaret op, sætning for sætning.']
  ]},
  {name:'Dokumenter', steps:[
    ['ModelRig','Du tilføjer en PDF til din lokale dokumentsamling.'],
    ['Kaliv','Du stiller et spørgsmål til indholdet fra din telefon eller computer.'],
    ['ModelRig','Søgningen finder relevante afsnit, som modellen kan bruge i sit svar.']
  ]},
  {name:'VR', steps:[
    ['Kaliv','Du åbner Kaliv VR på et Quest-headset.'],
    ['BodyRig','Kropsprofilen og bevægelserne danner grundlag for den figur, klienten viser.'],
    ['SkyPlayer-Engine','Videoafspilleren kan vise en film på en virtuel skærm eller hele vejen rundt om dig.']
  ]}
];
function showExample(example) {
  const list=element('ol','');
  const pins=$('.pins');
  pins.replaceChildren();
  const shown=new Set();
  for(const [repo,description] of example.steps) {
    const project=projects.find(item=>item.repo===repo);
    const step=element('li','');
    if (!project) continue;
    if(!shown.has(repo)) {
      const pin=projectButton(project,project.name);
      pins.append(pin);
      shown.add(repo);
    }
    const label=projectButton(project,project.name);
    step.append(label,element('p',description));
    list.append(step);
  }
  $('#scenario').replaceChildren(list);
  for(const option of $('.modes').children) {
    option.setAttribute('aria-pressed',String(option.textContent===example.name));
  }
}
for(const example of examples) {
  const option=element('button',example.name);
  option.onclick=()=>showExample(example);
  $('.modes').append(option);
}
showExample(examples[0]);
