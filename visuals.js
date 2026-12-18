const canvas=document.querySelector('#cloud'),ctx=canvas.getContext('2d');
const pause=document.querySelector('#pause');
let running=!matchMedia('(prefers-reduced-motion: reduce)').matches,angle=.3;
let points=[],mode=0;
function build(){
points=[];
for(let i=0;i<220;i++){
  const t=i*Math.PI/110;
  const x=Math.sin(t)+2*Math.sin(2*t),y=Math.cos(t)-2*Math.cos(2*t),z=-Math.sin(3*t);
  const a=Math.cos(t)+4*Math.cos(2*t),b=-Math.sin(t)+4*Math.sin(2*t),c=-3*Math.cos(3*t);
  const l=Math.hypot(a,b),m=Math.hypot(a,b,c);
  for(let j=0;j<40;j++){
    const u=j*Math.PI/20,r=.5*Math.cos(u),s=.5*Math.sin(u);
    if(mode===1){
      const radius=2+.58*Math.cos(5*t+u);
      points.push([radius*Math.cos(t),radius*Math.sin(t),.95*Math.sin(3*t)+.58*Math.sin(5*t+u)]);
    }else if(mode===2){
      const v=(j/39-.5)*Math.PI;
      const radius=2.2+.26*Math.cos(8*t+4*v);
      points.push([radius*Math.cos(t)*Math.cos(v),radius*Math.sin(v),radius*Math.sin(t)*Math.cos(v)]);
    }else points.push([x-r*b/l-s*a*c/l/m,y+r*a/l-s*b*c/l/m,z+s*l/m]);
  }
}
}
build();
document.querySelector('#shape').onclick=()=>{
  mode=(mode+1)%3;
  const name=['Trefoil','Wave ring','Ripple sphere'][mode];
  document.querySelector('#shapeName').textContent='0'+(mode+1)+' / '+name.toUpperCase();
  canvas.setAttribute('aria-label',name+' point cloud');
  build();draw();
};
const palette=Array.from({length:41},(_,i)=>Array.from({length:31},(_,j)=>
  'rgba('+Math.round(16+36*i/40)+','+Math.round(160+57*i/40)+','+Math.round(129+31*i/40)+','+(.38+j*.02)+')'));
function draw(){
  const w=canvas.width,h=canvas.height,k=Math.min(w/7.2,h/6.9);
  ctx.clearRect(0,0,w,h);
  const ca=Math.cos(angle),sa=Math.sin(angle);
  for(const [x,y,z] of points){
    const a=x*ca+z*sa,b=z*ca-x*sa,d=b*.87+y*.49;
    const size=k*(.023+.004*d);
    const tint=Math.max(0,Math.min(1,(y+3)/6));
    ctx.fillStyle=palette[Math.round(tint*40)][Math.max(0,Math.min(30,Math.round(15+d*5)))];
    ctx.fillRect(w/2+a*k,h*.47+(y*.87-b*.49)*k,size,size);
  }
}
function resize(){
  canvas.width=Math.round(canvas.clientWidth*2);
  canvas.height=Math.round(canvas.clientWidth*2/1.15);
  draw();
}
function label(){
  pause.textContent=running?'Ⅱ':'▶';
  pause.setAttribute('aria-label',running?'Pause rotation':'Play rotation');
}
pause.onclick=()=>{running=!running;label()};
label();resize();window.addEventListener('resize',resize);
setInterval(()=>{if(running&&!document.hidden&&canvas.getBoundingClientRect().bottom>0){angle+=.009;draw()}},50);
const samples = [[[0, 0, 7, 15, 13, 1, 0, 0], [0, 8, 13, 6, 15, 4, 0, 0], [0, 2, 1, 13, 13, 0, 0, 0], [0, 0, 2, 15, 11, 1, 0, 0], [0, 0, 0, 1, 12, 12, 1, 0], [0, 0, 0, 0, 1, 10, 8, 0], [0, 0, 8, 4, 5, 14, 9, 0], [0, 0, 7, 13, 13, 9, 0, 0]], [[0, 0, 9, 14, 8, 1, 0, 0], [0, 0, 12, 14, 14, 12, 0, 0], [0, 0, 9, 10, 0, 15, 4, 0], [0, 0, 3, 16, 12, 14, 2, 0], [0, 0, 4, 16, 16, 2, 0, 0], [0, 3, 16, 8, 10, 13, 2, 0], [0, 1, 15, 1, 3, 16, 8, 0], [0, 0, 11, 16, 15, 11, 1, 0]], [[0, 0, 7, 8, 13, 16, 15, 1], [0, 0, 7, 7, 4, 11, 12, 0], [0, 0, 0, 0, 8, 13, 1, 0], [0, 4, 8, 8, 15, 15, 6, 0], [0, 2, 11, 15, 15, 4, 0, 0], [0, 0, 0, 16, 5, 0, 0, 0], [0, 0, 9, 15, 1, 0, 0, 0], [0, 0, 13, 5, 0, 0, 0, 0]]] ;
const digits=document.querySelector('#digits');
digits.width=1000;digits.height=520;
const pen=digits.getContext('2d');
samples.forEach((sample,i)=>sample.forEach((row,y)=>row.forEach((value,x)=>{
  pen.fillStyle='rgba(52,211,153,'+(.07+value*.058)+')';
  pen.fillRect(72+i*300+x*33,130+y*33,29,29);
})));
