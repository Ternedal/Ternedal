// Standalone browser illustrations. No product backends or remote data.
const demos=new Map();
const bench=$('#workbench');
let cleanup;
function renderDemos() {
  const standalone=document.body.dataset.product;
  if (standalone) {
    const demo=demos.get(standalone);
    if (!demo) return;
    $('.brief h2').textContent=demo.heading;
    $('.brief p').textContent=demo.intro;
    $('.caption').textContent=demo.note;
    demo.run();
    return;
  }
  const tabs=$('.switches');
  tabs.replaceChildren();
  for(const project of projects.filter(p=>demos.has(p.repo))) {
    const button=element('button',project.name);
    button.dataset.demo=project.repo;
    button.onclick=()=>{
      if(button.getAttribute('aria-pressed')==='true') return;
      showDemo(project.repo);
      if (location.protocol!=='file:') history.replaceState(null,'','#demo/'+project.repo);
    };
    tabs.append(button);
  }
  if(!visitDemo()) showDemo(tabs.firstChild.dataset.demo);
  window.addEventListener('hashchange',visitDemo);
}
function visitDemo() {
  const match=location.hash.match(/^#demo\/([A-Za-z0-9_-]+)$/);
  if (!match || !demos.has(match[1])) return false;
  showDemo(match[1]);
  $('.switches [aria-pressed=true]').focus({preventScroll:true});
  $('#demo').scrollIntoView({block:'start',behavior:'instant'});
  return true;
}
function showDemo(repo) {
  cleanup?.();
  const project=projects.find(p=>p.repo===repo);
  const demo=demos.get(repo);
  for(const button of $('.switches').children) {
    button.setAttribute('aria-pressed',String(button.dataset.demo===repo));
  }
  $('.brief h3').textContent=demo.heading;
  $('.brief p').textContent=demo.intro;
  $('.caption').textContent=demo.note;
  $('#info').textContent='Udforsk '+project.name;
  $('#info').href=project.page;
  bench.replaceChildren();
  cleanup=demo.run();
}
function choices(title,options,change) {
  const box=element('div','','choices');
  box.setAttribute('role','group');
  box.setAttribute('aria-label',title);
  options.forEach((text,i)=>{
    const option=element('button',text);
    option.setAttribute('aria-pressed',String(i===0));
    option.onclick=()=>{
      for(const other of box.children) other.setAttribute('aria-pressed',String(other===option));
      change(i);
    };
    box.append(option);
  });
  bench.append(box);
}
function slider(title,min,max,initial,unit,update) {
  const label=element('label',title);
  const control=element('input','');
  control.type='range';
  control.min=min;
  control.max=max;
  control.value=initial;
  control.setAttribute('aria-label',title);
  const value=element('span',initial+unit,'reading');
  control.oninput=()=>{
    value.textContent=control.value+unit;
    update(Number(control.value));
  };
  label.append(value,control);
  bench.append(label);
}
function resultPanel() {
  const box=element('div','','response');
  box.setAttribute('role','status');
  bench.append(box);
  return (answer,detail)=>box.replaceChildren(element('p',answer),element('small',detail));
}
function surface(label) {
  const canvas=element('canvas','','meter');
  canvas.width=960;
  canvas.height=282;
  canvas.setAttribute('role','img');
  canvas.setAttribute('aria-label',label);
  bench.append(canvas);
  return canvas.getContext('2d');
}

demos.set('Kaliv',{
  heading:'Hvad aftalte vi om premieren?',
  intro:'Forestil dig en mappe med noter fra en filmproduktion. Vælg et spørgsmål, og se den passage, der giver svaret.',
  note:'Eksemplet bruger fiktive noter og faste svar i browseren. Der kører ingen AI-model på siden.',
  run() {
    const items=[
      ['Hvornår starter filmen?','Kl. 19.30 fredag den 12. marts.','Køreplan · Side 2','Dørene åbner kl. 19.00. Fredag den 12. marts starter filmen kl. 19.30.'],
      ['Hvor mødes holdet?','Ved indgangen til sal 3, kl. 18.15.','Holdbesked · Afsnit 1','Alle på holdet mødes kl. 18.15 ved indgangen til sal 3.'],
      ['Hvem tager lyden?','Liv står for lydprøven.','Teknikliste · Punkt 4','Liv tester lyden i salen. Ali gør mikrofonerne klar til debatten.'],
      ['Er der parkering?','Det fremgår ikke af noterne.',null,null]
    ];
    bench.append(element('div','Kaliv  /  Tre produktionsnoter','kicker'));
    choices('Spørgsmål',items.map(row=>row[0]),answer);
    const show=resultPanel();
    function answer(index) {
      const [,reply,ref,passage]=items[index];
      show(reply,ref ? ref+'  ·  “'+passage+'”' : 'Ingen kilde i de tre noter besvarer spørgsmålet.');
    }
    answer(0);
  }
});

demos.set('SkyPlayer-Engine',{
  heading:'Se dig om i en virtuel biograf.',
  intro:'Drej udsynet, og skift mellem en flad skærm og en visning, der omgiver dig. Læg mærke til, hvornår skærmens kant forsvinder.',
  note:'En forenklet projektion i browseren. Den viser princippet bag VR-afspilning med et tegnet panorama.',
  run() {
    let yaw=0, immersive=false;
    const c=surface('Panorama af en sol over bjerge set fra en virtuel biograf');
    const {sin,cos,atan,PI}=Math;
    function draw() {
      c.fillStyle='#06101b';
      c.fillRect(0,0,960,282);
      for(let x=0;x<960;x+=2) {
        const a=yaw*PI/180+atan((x-480)/475);
        const t=immersive?a:Math.tan(a);
        if(!immersive && (cos(a)<=0 || Math.abs(t)>.81)) continue;
        const height=immersive ? 282 : 174/cos(a);
        const y0=(282-height)*.5;
        const g=c.createLinearGradient(0,y0,0,y0+height);
        g.addColorStop(0,'#1b2045'); g.addColorStop(.42,'#e86758');
        g.addColorStop(.68,'#ffb666');g.addColorStop(1,'#752e32');
        c.fillStyle=g;
        c.fillRect(x,y0,2,height);
        const sun=30**2-(sin(t-.22)*466)**2;
        if(sun>0 && cos(t-.22)>0) {
          c.fillStyle='#fff3bb';
          c.fillRect(x,141-Math.sqrt(sun),2,Math.sqrt(sun)*2);
        }
        for(let k=0;k<4;k++) {
          const y=height*(.52+.115*k+.058*sin(10*t+k*2)+.052*cos(17*t-k)
              +.02*sin(47*t+3*k)+.009*cos(117*t));
          c.fillStyle=['#995055','#612d49','#311f3a','#100f23'][k];
          c.fillRect(x,y0+y,2,height-y);
        }
      }
      if(!immersive) {
        if(Math.abs(yaw)>84) {
          c.fillStyle='#cae3ff';
          c.textAlign='center';
          c.font='28px sans-serif';
          c.fillText('Skærmen er uden for dit synsfelt',480,148);
        }
        c.strokeStyle='#213042';
        for(let x=-250;x<1300;x+=110) {
          c.beginPath();c.moveTo(x,282);c.lineTo(480+(x-480)*.76,255);c.stroke();
        }
      }
    }
    choices('Visning',['Flad skærm','360°'],i=>{immersive=i===1;draw();});
    slider('Synsretning',-180,180,0,'°',n=>{yaw=n;draw();});
    const reset=element('button','Centrér udsynet','secondary');
    reset.onclick=()=>{const control=bench.querySelector('input');control.value=0;control.oninput();};
    bench.append(reset);
    draw();
  }
});

demos.set('VoiceRig',{
  heading:'Kan du høre en vokal skifte form?',
  intro:'Vælg en vokal og justér tonehøjden. Hør, hvordan de samme overtoner kan blandes til forskellige klange.',
  note:'En lille lokal synthesizer illustrerer stemmelyd. Den bruger hverken mikrofonen eller en trænet VoiceRig-stemme.',
  run() {
    const c=surface('Bølgeform for den valgte vokal');
    const resonances=[[760,1150,2650],[295,2180,3010],[350,680,2460]];
    let pitch=145, vowel=0, audio, tone;
    function wave(time) {
      const [a,b,d]=resonances[vowel];
      const peak=(f,r,w)=>Math.exp(-(((f-r)/w)**2));
      let y=0;
      for(let i=1;i<=28;i++) {
        const f=i*pitch;
        y+=Math.sin(2*Math.PI*f*time)*(.2/i+peak(f,a,120)+.48*peak(f,b,155)+.16*peak(f,d,210));
      }
      return y;
    }
    function draw() {
      c.clearRect(0,0,960,282);
      c.strokeStyle='#7df4d4';c.lineWidth=3;c.beginPath();
      for(let x=0;x<960;x++) c.lineTo(x,141+wave(x/33000)*39);
      c.stroke();
    }
    choices('Vokal',['A','I','U'],i=>{vowel=i;draw();});
    slider('Tonehøjde',105,260,pitch,' Hz',n=>{pitch=n;draw();});
    const play=element('button','Afspil vokal','primary');
    const status=element('p','');
    status.setAttribute('role','status');
    bench.append(play,status);
    play.onclick=async()=>{
      try {
        audio??=new AudioContext();
        await audio.resume();
        if (!play.isConnected) return;
        tone?.stop();
        const buffer=audio.createBuffer(1,audio.sampleRate,audio.sampleRate);
        const samples=buffer.getChannelData(0);
        const period=Float32Array.from({length:4096},(_,i)=>wave(i/(4096*pitch)));
        for(let i=0;i<samples.length;i++){
          const t=i/audio.sampleRate;
          samples[i]=.085*period[Math.floor((t*pitch%1)*4096)]*Math.min(1,t*20,(1-t)*9);
        }
        const source=audio.createBufferSource();
        source.buffer=buffer;
        source.connect(audio.destination);
        source.onended=()=>{if(source===tone) {tone=null;play.textContent='Afspil vokal';}};
        tone=source;
        play.textContent='Afspiller…';
        source.start();
      } catch {
        status.textContent='Browseren kunne ikke afspille lyd. Du kan stadig ændre bølgeformen.';
      }
    };
    draw();
    return ()=>{tone?.stop(); audio?.close();};
  }
});
document.addEventListener('DOMContentLoaded',renderDemos);
