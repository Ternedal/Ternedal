// Orthographic height field. Paint the mesh back to front so hidden lines vanish.
(() => {
  const canvas = document.querySelector('#terrain');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(2, 2);
  const blue = '#164cff';
  const base = (u, v, z = 0) => [450 + (u - v) * 317, 190 + (u + v) * 143 - z];
  function height(u, v) {
    const hill = (x, y, w, d) => Math.exp(-(((u-x)/w)**2 + ((v-y)/d)**2));
    const s = u + .035 * Math.sin(12*v+4*u) + .015*Math.cos(21*v-5*u);
    const t = v + .034 * Math.sin(13*u+2*v) + .018*Math.cos(23*u+3*v);
    const peak = (x, y, w, d) => Math.exp(-(((s-x)/w)**2 + ((t-y)/d)**2));
    const detail = 1 + .046*Math.sin(29*u+9*v) + .035*Math.cos(45*v-17*u)
      + .021*Math.sin(62*u+71*v) + .014*Math.cos(113*u-40*v);
    return 7 + detail*(172*peak(.27,.34,.19,.23) + 71*hill(.19,.62,.21,.23)
      + 108*peak(.59,.24,.14,.24) + 92*peak(.83,.35,.15,.23)
      + 34*peak(.75,.79,.25,.16) + 17*hill(.55,.45,.6,.5)
      + 6*Math.sin(14*u+9*v) + 4*Math.sin(25*v+4*u));
  }
  const point = (u, v) => base(u, v, height(u,v));
  function path(points, color, width, fill) {
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(x, y);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (color) { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke(); }
  }
  function dot([x,y], r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fill();
  }
  const fade = ctx.createRadialGradient(450,310,75,450,310,440);
  fade.addColorStop(0, '#5583ff75');
  fade.addColorStop(.8, '#5583ff45');
  fade.addColorStop(1, '#5583ff00');
  for (let n=-12; n<=22; n++) {
    const p = n/10;
    path([base(p,-2),base(p,3)],fade,.84);
    path([base(-2,p),base(3,p)],fade,.84);
  }
  const diamond = z => [[0,0],[1,0],[1,1],[0,1],[0,0]].map(([u,v])=>base(u,v,z));
  ctx.shadowColor = '#1c57fa42';
  ctx.shadowBlur = 44;
  ctx.shadowOffsetY = 18;
  path(diamond(-31),'#7298ff',1,'#e1ebff');
  ctx.shadowColor = 'transparent';
  for (const z of [-19,-8,0]) path(diamond(z),'#4777ff',1.25,'#f8fcffde');
  for (let i=0;i<80;i++) {
    for (const [u,v] of [[i/80,1],[1,i/80]]) {
      path([base(u,v,-8),base(u,v,-19)],'#769eff',.85);
    }
  }
  const N=87;
  for (let j=0;j<N;j++) {
    const v=j/N, next=(j+1)/N;
    const row = Array.from({length:N+1},(_,i)=>point(i/N,v));
    const front = Array.from({length:N+1},(_,i)=>point(i/N,next));
    const fill = ctx.createLinearGradient(0,65,0,450);
    fill.addColorStop(0,'#adcaff');
    fill.addColorStop(.6,'#ebf3ff');
    fill.addColorStop(1,'#fff');
    path([...row,...front.slice().reverse()],null,0,fill);
    path(row, blue, 1.15);
    for(let i=0;i<=N;i++) path([row[i],front[i]],'#2256ff',1.02);
    path([row[N],front[N],base(1,next),base(1,v)],blue,.92,'#deebff');
    if(j===N-1) {
      path([...front,base(1,1),base(0,1)],blue,1,'#e2eeff');
      front.forEach((p,i)=>path([p,base(i/N,1)],blue,.92));
    }
  }
  // Survey marks for the highest and outer ridges.
  for(const [u,v,h] of [[.155,.73,82],[.29,.34,62],[.74,.19,88],[.74,.80,100]]) {
    const [x,y]=point(u,v), pin=[x,y-h];
    path([[x,y],pin],blue,1.55);
    dot([x,y],5,'white'); dot([x,y],3,blue);
    dot(pin,14,'#2d62ff22'); dot(pin,9,'white'); dot(pin,6.6,blue);
  }
  for(const [x,y] of [[110,203],[242,94],[665,88],[810,235],[738,448],[205,459],[514,535]]) {
    path([[x-6,y],[x+6,y]],blue,1.4);
    path([[x,y-6],[x,y+6]],blue,1.4);
  }
})();
