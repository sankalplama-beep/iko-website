/* Tap a project photo to see it large. Arrows, swipe and Esc work too. */
(function(){
  var imgs=[].slice.call(document.querySelectorAll('main figure img'));
  if(!imgs.length) return;
  var lb=document.createElement('div');
  lb.className='lb'; lb.setAttribute('role','dialog'); lb.setAttribute('aria-modal','true'); lb.setAttribute('aria-label','Photo viewer');
  lb.innerHTML='<img alt=""><button class="lb-x" aria-label="Close">&times;</button>'+
    '<button class="lb-p" aria-label="Previous photo">&#8592;</button><button class="lb-n" aria-label="Next photo">&#8594;</button>'+
    '<p class="lb-c"></p>';
  document.body.appendChild(lb);
  var big=lb.querySelector('img'), count=lb.querySelector('.lb-c'), i=0, last=null;
  function show(k){
    i=(k+imgs.length)%imgs.length;
    big.src=imgs[i].currentSrc||imgs[i].src; big.alt=imgs[i].alt||'';
    count.textContent=(i+1)+' / '+imgs.length;
    [imgs[(i+1)%imgs.length],imgs[(i-1+imgs.length)%imgs.length]].forEach(function(p){var x=new Image();x.src=p.currentSrc||p.src;});
  }
  function open(k){last=document.activeElement;show(k);lb.classList.add('open');document.documentElement.classList.add('lb-on');lb.querySelector('.lb-x').focus();}
  function close(){lb.classList.remove('open');document.documentElement.classList.remove('lb-on');big.removeAttribute('src');if(last&&last.focus)last.focus();}
  imgs.forEach(function(im,k){
    im.setAttribute('tabindex','0'); im.setAttribute('role','button');
    im.addEventListener('click',function(){open(k);});
    im.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(k);}});
  });
  lb.querySelector('.lb-x').addEventListener('click',close);
  lb.querySelector('.lb-p').addEventListener('click',function(e){e.stopPropagation();show(i-1);});
  lb.querySelector('.lb-n').addEventListener('click',function(e){e.stopPropagation();show(i+1);});
  lb.addEventListener('click',function(e){if(e.target===lb)close();});
  document.addEventListener('keydown',function(e){
    if(!lb.classList.contains('open'))return;
    if(e.key==='Escape')close(); else if(e.key==='ArrowLeft')show(i-1); else if(e.key==='ArrowRight')show(i+1);
  });
  var sx=null,sy=null;
  lb.addEventListener('touchstart',function(e){if(e.touches.length===1){sx=e.touches[0].clientX;sy=e.touches[0].clientY;}},{passive:true});
  lb.addEventListener('touchend',function(e){
    if(sx===null)return; var dx=e.changedTouches[0].clientX-sx, dy=e.changedTouches[0].clientY-sy; sx=null;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)) show(dx<0?i+1:i-1); else if(dy>90&&Math.abs(dy)>Math.abs(dx)) close();
  });
})();
