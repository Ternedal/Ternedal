// A continuous relief built from projected cross-sections. All coordinates
// refer to the same view as the three project markers in site.css.
function drawTerrain() {
  const canvas = document.getElementById('terrain');
  const scale = Math.min(1.7, Math.max(.9, canvas.clientWidth * devicePixelRatio / 1600));
  canvas.width = Math.round(1600*scale);
  canvas.height = Math.round(660*scale);
  const c = canvas.getContext('2d');
  if (!c) return;
  const w = 1600, h = 660;
  c.scale(canvas.width/w,canvas.height/h);
  const {sin,cos,exp} = Math;
  const bell = x => exp(-x*x);
  function stroke(points,ink,width,fill) {
    c.beginPath();
    for(const [x,y] of points) c.lineTo(x,y);
    if(fill) {
      c.lineTo(w+5,h+5);
      c.lineTo(-5,h+5);
      c.fillStyle=fill;
      c.fill();
    }
    c.lineWidth=width;
    c.strokeStyle=ink;
    c.stroke();
  }
  // The left side recedes into the sky to leave the introduction legible.
  const fog = c.createLinearGradient(0,0,w,0);
  fog.addColorStop(0,'#f8fbff');
  fog.addColorStop(.26,'#f8fbfff9');
  fog.addColorStop(.48,'#f8fbff33');
  fog.addColorStop(.65,'#f8fbff00');
  const sky = c.createLinearGradient(0,0,0,h);
  sky.addColorStop(0,'#eaf3ff');
  sky.addColorStop(.52,'#f6fbff');
  sky.addColorStop(1,'#bedbff');
  c.fillStyle=sky;
  c.fillRect(0,0,w,h);
  for(let i=0;i<3;i++) {
    const points=[];
    for (let x=0;x<=w;x+=2) {
      const t=x/140+i*18;
      const y=315+43*i+39*sin(t)+20*cos(2*t+1)+7*sin(6*t)+3*cos(15*t)+1.2*sin(34*t);
      points.push([x,y]);
    }
    stroke(points,'#74adff20',.9,['#dcecff','#c4dfff','#a4ccff'][i]);
  }
  c.fillStyle=fog;
  c.fillRect(0,0,w,h);

  function surface(x,z) {
    const drift = x + 24*sin(9*z+x*.012)+12*cos(16*z-x*.022);
    const depth = z + .018*cos(x*.021) + .008*sin(x*.047+z*13);
    const peak = (a,b,r,s) => bell((drift-a)/r)*bell((depth-b)/s);
    const relief = 302*peak(1240,.22,161,.245)+143*peak(1392,.30,212,.23)
      + 200*peak(934,.42,172,.232)+123*peak(1060,.29,121,.31)
      + 221*peak(1575,.65,254,.25)+100*peak(720,.65,208,.233)
      + 86*peak(1150,.87,240,.22)+94*peak(218,.93,327,.29);
    const detail = sin(.029*x+23*z)*.025 + cos(.048*x-29*z)*.014 + .006*sin(x*.11+45*z);
    return 409+z*348-relief*(1+detail)+18*cos(z*12+x*.009)+12*sin(x*.014-9*z);
  }

  // The light and dark facets follow the local slope. Use one path per
  // cross-section, then add finer meridians to describe the depth.
  const cols=400, rows=150;
  let previous;
  for(let j=0;j<=rows;j++) {
    const z=j/rows;
    const points=[];
    const fill=c.createLinearGradient(0,0,w,0);
    for(let i=0;i<=cols;i++){
      const x=i*w/cols;
      const y=surface(x,z);
      points.push([x,y]);
    }
    if(previous) {
      // Only paint the narrow band between two curves. Painting the full
      // mountain for every line would redraw most pixels dozens of times.
      for(let i=0;i<=cols;i+=5) {
        const x=points[i][0];
        const [x0,y0]=points[Math.max(0,i-2)];
        const [x1,y1]=points[Math.min(cols,i+2)];
        const slope=(y1-y0)/(x1-x0);
        const light=Math.max(29,Math.min(96,90-45*z-16*slope+6*sin(8*z+x*.01)));
        fill.addColorStop(i/cols,'hsl('+(211+z*19)+' 100% '+light+'%)');
      }
      c.beginPath();
      for(const [x,y] of previous) c.lineTo(x,y-.45);
      for(let i=cols;i>=0;i--) c.lineTo(points[i][0], points[i][1]+.45);
      c.fillStyle=fill;
      c.fill();
      stroke(previous,'rgba(9,65,215,'+(.34+z*.44)+')',1.25);
      c.beginPath();
      for(let i=0;i<=cols;i+=2) {
        c.moveTo(...previous[i]);
        c.lineTo(...points[i]);
      }
      c.lineWidth=.85;
      c.strokeStyle='rgba(20,66,201,.40)';
      c.stroke();
    }
    previous=points;
  }
  const shade=c.createLinearGradient(100,230,740,700);
  shade.addColorStop(0,'#f8fbff');
  shade.addColorStop(.47,'#f8fbfffa');
  shade.addColorStop(.73,'#f8fbffcb');
  shade.addColorStop(1,'#f8fbff00');
  c.fillStyle=shade;
  c.fillRect(0,0,w,h);
}
if (typeof IntersectionObserver === 'undefined') drawTerrain();
else {
  const mapObserver=new IntersectionObserver(events=>{
    if(events.some(event=>event.isIntersecting)) {
      mapObserver.disconnect();
      drawTerrain();
    }
  },{rootMargin:'320px'});
  mapObserver.observe(document.getElementById('terrain'));
}
