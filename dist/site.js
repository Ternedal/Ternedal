const $ = selector => document.querySelector(selector);
const cards = $('.cards');
const modal = $('dialog');
const searchButton = $('#open-search');
const searchBox = $('#search-box');
const input = $('input');
let selected = 'Alle';

// Parametric line drawings in the same palette as the landscape.
function illustration(type) {
  const palette = {
    orbit:['#e4ecff','#254af9'], frames:['#d8f6f1','#008977'], sound:['#ffebd9','#ed601c'],
    stack:['#f0e9ff','#7340d8'], rings:['#dfedff','#1766ea'], iris:['#fbe3ef','#c32e74'],
    shape:['#dcf7ed','#067b67'], pages:['#ffeed1','#cc611d'], nodes:['#e5eaff','#4555dd']
  };
  const [bg,ink] = palette[type];
  const canvas = document.createElement('canvas');
  canvas.className = 'art';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.width = 1248;
  canvas.height = 600;
  const c = canvas.getContext('2d');
  c.scale(3,3);
  c.fillStyle = bg;
  c.fillRect(0,0,416,200);
  c.translate(208,100);
  c.lineWidth = 1.15;
  c.strokeStyle = ink;
  const tau = 2*Math.PI;
  for(let i=0;i<54;i++) {
    const t=i/53;
    c.save();
    c.beginPath();
    switch(type) {
      case 'orbit':
        c.rotate(t*Math.PI);
        c.ellipse(0,0,123,49+14*Math.sin(t*tau*3),.55,0,tau);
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
  return canvas;
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function openProject(project) {
  const copy = element('div','','copy');
  const title = element('h2',project.name);
  title.id = 'detail-title';
  copy.append(element('div',project.group,'meta'), title,
    element('p',project.summary), element('p',project.detail));
  if (project.site) {
    const site = element('a','Besøg '+new URL(project.site).hostname,'primary');
    site.href = project.site;
    copy.append(site);
  }
  const link = element('a',project.site ? 'Se på GitHub' : 'Se på GitHub',
    project.site ? '' : 'primary');
  link.href = 'https://github.com/Ternedal/' + project.repo;
  copy.append(link);
  $('#details').replaceChildren(illustration(project.art),copy);
  modal.showModal();
  modal.scrollTop = 0;
}

const entries = projects.map(project => {
  const card = element('article','','card');
  const copy = element('div','','copy');
  const heading = element('h3','');
  const button = element('button',project.name);
  button.setAttribute('aria-label',project.name);
  button.setAttribute('aria-haspopup','dialog');
  button.onclick = () => openProject(project);
  heading.append(button);
  copy.append(heading,element('p',project.summary));
  card.append(illustration(project.art),copy);
  cards.append(card);
  return {card,group:project.group,text:[project.name,project.group,project.summary,project.detail,project.repo]
    .join(' ').toLocaleLowerCase('da')};
});

function filter() {
  const words = input.value.toLocaleLowerCase('da').trim().split(/\s+/);
  let count=0;
  for (const {card,group,text} of entries) {
    card.hidden = (selected !== 'Alle' && selected !== group) || !words.every(word=>text.includes(word));
    if (!card.hidden) count++;
  }
  for (const button of $('.filters').children) {
    button.setAttribute('aria-pressed',String(selected===button.textContent));
  }
  $('#empty').hidden = count!==0;
  $('#results').textContent = count===1 ? '1 projekt' : count+' projekter';
}

for(const group of new Set(['Alle',...projects.map(project=>project.group)])) {
  const button = element('button',group);
  button.onclick = () => { selected=group; filter(); };
  $('.filters').append(button);
}
function toggleSearch() {
  const show = searchBox.hidden;
  searchBox.hidden = !show;
  searchButton.setAttribute('aria-expanded',String(show));
  input.value = '';
  filter();
  (show ? input : searchButton).focus();
}
input.oninput = filter;
input.onkeydown = event => {
  if (event.key==='Escape') {event.preventDefault();toggleSearch();}
};
searchButton.onclick = toggleSearch;
$('#search-box button').onclick = toggleSearch;
$('#empty button').onclick = () => {
  selected='Alle';
  input.value='';
  filter();
  $('.filters button').focus();
};
$('.dismiss').onclick = () => modal.close();
modal.onclick = event => {
  if (event.target===modal) modal.close();
};
filter();
