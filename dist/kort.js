const byRepo = new Map(projects.map(p => [p.repo, p]));
const choose = $('#choose');
const stars = $('#stars');
const detail = $('#detail');
const topics = new Map();
for (const project of projects) {
  if (!topics.has(project.group)) {
    const group = element('optgroup','');
    group.label = project.group;
    topics.set(project.group,group);
    choose.append(group);
  }
  topics.get(project.group).append(new Option(project.name,project.repo));
}

function neighbours(repo) {
  return relations.filter(([a,b]) => a===repo || b===repo)
    .map(([a,b,kind,text]) => ({other:byRepo.get(a===repo ? b : a),kind,text}))
    .sort((a,b) => Number(a.kind==='tema') - Number(b.kind==='tema'));
}
function point(project, x, y, center) {
  const marker = element(center?'div':'a','','world');
  if (center) marker.classList.add('origin');
  else marker.href = '#'+project.repo;
  marker.style.left = x+'%';
  marker.style.top = y+'%';
  marker.style.setProperty('--color',palette(project).join(' '));
  const body = element('span','','body');
  body.append(globe(project,center));
  marker.append(body,element('span',project.name,'label'));
  return marker;
}
function drawMap(project, edges) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('aria-hidden','true');
  stars.replaceChildren(svg,point(project,50,47,true));
  // Keep the space below the centre clear for long names on narrow screens.
  const angles = {
    1: [-Math.PI/4],
    2: [-Math.PI/4, 3*Math.PI/4],
    3: [Math.PI/2, 5*Math.PI/4, 7*Math.PI/4]
  };
  edges.forEach(({other,kind},i) => {
    const angle = angles[edges.length]?.[i] ??
      (2*Math.PI*i/edges.length - (edges.length===4 ? Math.PI/4 : Math.PI/2));
    const radius = edges.length<=4 && !(edges.length===3 && i===0) ? 42 : 36;
    const x = 50 + radius*Math.cos(angle), y = 47 + radius*Math.sin(angle);
    const line = document.createElementNS(svg.namespaceURI,'line');
    for(const [name,n] of Object.entries({x1:50,y1:47,x2:x,y2:y})) line.setAttribute(name,n+'%');
    line.setAttribute('class',kind);
    const body = point(other,x,y,false);
    body.title = kind==='bruger' ? 'Fælles teknologi' : 'Fælles emne';
    svg.append(line);
    stars.append(body);
  });
}
function link(text, path, style) {
  const a = element('a',text,style);
  a.href = path;
  return a;
}
function show() {
  const project = byRepo.get(location.hash.slice(1)) || byRepo.get('Kaliv');
  const edges = neighbours(project.repo);
  choose.value = project.repo;
  document.title = project.name + ' · Projektkort | Ternedal';
  const heading = element('h2',project.name);
  heading.id = 'selected';
  const actions = element('div','','actions');
  if (project.page) {
    actions.append(link('Udforsk '+project.name,project.page,'primary'),
      link('Prøv demo',project.page+'#demo','play'));
  } else {
    actions.append(link('Se på GitHub','https://github.com/Ternedal/'+project.repo,'secondary'));
  }
  const list = element('ul','');
  for(const {other,kind,text} of edges) {
    const item = element('li','',kind);
    const name = link(other.name,'#'+other.repo);
    name.append(element('span',kind==='bruger'?'Fælles teknologi':'Fælles emne','type'));
    item.append(name,element('p',text));
    list.append(item);
  }
  detail.replaceChildren(element('div',project.group,'eyebrow'),heading,
    element('p',project.page ? project.summary : project.detail),actions,
    element('h3','Forbindelser'),list);
  drawMap(project,edges);
  $('#announcement').textContent = project.name+', '+edges.length+(edges.length===1?' forbindelse':' forbindelser');
}
$('.skip').onclick = event => {
  event.preventDefault();
  detail.focus();
  detail.scrollIntoView();
};
choose.onchange = () => { location.hash = choose.value; };
window.addEventListener('hashchange',() => {
  const restoreFocus = stars.contains(document.activeElement) || detail.contains(document.activeElement);
  show();
  if (restoreFocus) choose.focus({preventScroll:true});
  if (window.scrollY>document.querySelector('.mast').offsetTop) {
    document.querySelector('.mast').scrollIntoView({behavior:'instant'});
  }
});
$('.explorer').hidden = false;
show();
drawSky();
