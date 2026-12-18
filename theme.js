(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root=document.documentElement;
  if(!reduce&&'IntersectionObserver' in window){
    root.classList.add('js');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    document.querySelectorAll('.intro,header figure,.heading,.featured,.grid article,.job,.notes details,#about>div,#research h2,#about h2,footer>*').forEach(function(el,i){el.classList.add('reveal');io.observe(el)});
  }
  var fine=matchMedia('(pointer: fine) and (min-width: 1024px)');
  if(reduce||!fine.matches)return;
  var c=document.createElement('div');c.className='cursor-glow';c.setAttribute('aria-hidden','true');document.body.appendChild(c);
  var x=0,y=0,cx=0,cy=0,raf=0;
  function tick(){cx+=(x-cx)*.2;cy+=(y-cy)*.2;c.style.transform='translate('+cx+'px,'+cy+'px)';raf=(Math.abs(x-cx)+Math.abs(y-cy)>.3)?requestAnimationFrame(tick):0}
  addEventListener('pointermove',function(e){x=e.clientX;y=e.clientY;c.classList.add('on');if(!raf)raf=requestAnimationFrame(tick)},{passive:true});
  document.addEventListener('pointerleave',function(){c.classList.remove('on')});
  document.addEventListener('pointerover',function(e){c.classList.toggle('big',!!e.target.closest('a,button,summary'))});
})();
