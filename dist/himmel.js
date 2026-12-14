// Fixed seed so that each project keeps its own surface as the visitor moves.
function randomSource(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
const noise = (() => {
  const rand = randomSource(183);
  const values = Float32Array.from({ length: 65536 }, rand);
  function at(x, y) { return values[(y & 255) * 256 + (x & 255)]; }
  return (x, y) => {
    const i = Math.floor(x), j = Math.floor(y);
    let u = x - i, v = y - j;
    u *= u * (3 - 2 * u);
    v *= v * (3 - 2 * v);
    return (at(i,j) * (1-u) + at(i+1,j) * u) * (1-v)
      + (at(i,j+1) * (1-u) + at(i+1,j+1) * u) * v;
  };
})();
function mist(x,y) {
  return noise(x,y)*.5 + noise(x*2.1,y*2.1)*.26 + noise(x*4.4,y*4.4)*.14
    + noise(x*9,y*9)*.07 + noise(x*19,y*19)*.03;
}
function drawSky() {
  const canvas = $('#sky');
  const c = canvas.getContext('2d');
  if (!c) return;
  const rand = randomSource(72);
  const w = canvas.width = 1200, h = canvas.height = 900;
  const nebula = c.createImageData(w,h);
  for (let j=0; j<h; j+=2) for (let i=0; i<w; i+=2) {
    const x=i/w, y=j/h;
    const t = mist(4*x,4*y);
    const dust = mist(7*x+t*3,8*y+t*3);
    const r = (y+x*.46-.75+t*.42-.21)*5;
    const glow = Math.exp(-r*r) * (.08+Math.pow(dust,3)*5) * 125;
    const core = glow * Math.max(0, dust-.54)*2;
    const idx = (j*w+i)*4;
    for (const k of [idx,idx+4,idx+w*4,idx+w*4+4]) {
      nebula.data[k] = glow*(.23+x*.27)+core;
      nebula.data[k+1] = glow*(.58-x*.2)+core;
      nebula.data[k+2] = glow+core;
      nebula.data[k+3] = 255;
    }
  }
  c.putImageData(nebula,0,0);
  for (let n=0; n<3200; n++) {
    const x=rand()*w, y=rand()*h;
    const size=.35+Math.pow(rand(),8)*1.3;
    c.fillStyle='rgba(217,235,255,'+(.16+rand()*.84)+')';
    c.beginPath();
    c.arc(x,y,size,0,Math.PI*2);
    c.fill();
    if (size>1.61) {
      c.fillRect(x-6,y-.4,12,.8);
      c.fillRect(x-.4,y-6,.8,12);
    }
  }
}
function globe(project, big) {
  const canvas = element('canvas','');
  canvas.setAttribute('aria-hidden','true');
  const c = canvas.getContext('2d');
  if (!c) return canvas;
  const size = big ? 270 : 140;
  canvas.width = canvas.height = size;
  const img = c.createImageData(size,size);
  const seed = [...project.repo].reduce((v,k)=>(v*31+k.charCodeAt(0))%811,0);
  const rgb = palette(project), tilt = (seed%11-5)*.11;
  for (let j=0; j<size; j++) for (let i=0; i<size; i++) {
    const x=(i+.5)*2/size-1, y=(j+.5)*2/size-1;
    const z = Math.sqrt(1-x*x-y*y);
    if (!z) continue;
    const u = x-z*.32, v = y+tilt*x+z*.27;
    const n = mist(seed+u*2,v*3);
    const m = mist(u*3+n*2,v*7+n*2+seed);
    const bands = mist(u*5+m*5,v*26+m*8);
    const clouds = .25+n*.65+bands*.35+m*.5;
    const light = Math.max(0,-x*.56-y*.7+z*.42);
    const rim = Math.pow(1-z,3);
    const silver = (Math.max(0,clouds-1.23)*2.1+.08)*light + rim*.65;
    const k = (j*size+i)*4;
    for(let b=0;b<3;b++)
      img.data[k+b] = rgb[b]*(clouds*(.12+light*.69)+rim*.56)+silver*240;
    img.data[k+3]=255;
  }
  c.putImageData(img,0,0);
  return canvas;
}
function palette(project) {
  const hues = {
    orbit:[59,145,255], frames:[255,130,62], sound:[47,227,187],
    stack:[161,110,255], rings:[69,177,255], iris:[255,94,152],
    shape:[102,212,237], pages:[255,192,87], nodes:[145,144,255]
  };
  return hues[project.art] || hues.orbit;
}
