/* "More projects", computers only: a folder whose papers come out by themselves when you scroll there (folder.css draws it).
   It reads the projects from the list that is already in index.html, so a project added to that list shows up here too.
   The list itself stays in the page: phones, tablets and visitors without JavaScript use it as before. */
(function(){
  var d=document,old=d.querySelector('.ty-more');if(!old)return;
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window)||!('animate' in d.body);
  function el(t,c,h){var e=d.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;}
  var items=[].slice.call(old.querySelectorAll('.ty-m-item')),n=items.length,box=el('div','fd wait'),list=el('div','fd-list');
  var folder=el('div','fd-box','<svg class="fd-back" viewBox="0 0 236 174" preserveAspectRatio="none" aria-hidden="true"><path d="M0 14Q0 0 14 0H74Q82 0 87 6L93 13Q98 19 106 19H222Q236 19 236 33V160Q236 174 222 174H14Q0 174 0 160Z" fill="#c4bbe4"/></svg><div class="fd-flap"><h3 class="fd-word">'+old.querySelector('.ty-more-label').textContent+'</h3></div>');
  var papers=items.map(function(a){
    var slot=el('div','fd-slot','<i></i>'),p=el('a','fd-p'),im=a.querySelector('img');
    p.href=a.getAttribute('href');if(a.target){p.target=a.target;p.rel='noopener';}
    p.innerHTML='<span class="fd-img'+(im?'':' fd-pdf')+'">'+(im?im.outerHTML:'')+'</span><span class="fd-t">'+a.querySelector('.ty-m-title').innerHTML+'</span><span class="fd-s">'+a.querySelector('.ty-m-sub').innerHTML.replace(/ · /g,'\u00a0· ')+'</span><span class="fd-y"><span>'+(a.querySelector('.ty-m-year').innerHTML||a.getAttribute('data-year')||'')+'</span><span class="fd-go" aria-hidden="true">→</span></span>';
    slot.appendChild(p);list.appendChild(slot);return p;
  });
  box.appendChild(folder);box.appendChild(list);old.after(box);old.classList.add('fd-old');

  /* where each paper sits inside the folder, measured from its own place */
  function pose(p,i){
    var s=p.parentNode,flap=folder.querySelector('.fd-flap'),k=n>1?i/(n-1)*2-1:0,w=folder.offsetWidth,z=Math.min(.84,w*.54/s.offsetWidth,(flap.offsetHeight+4)/s.offsetHeight);
    return{x:folder.offsetLeft+w/2+k*w*.17-(list.offsetLeft+s.offsetLeft+s.offsetWidth/2),
      y:folder.offsetTop+folder.offsetHeight-flap.offsetHeight-[17,24,20,14][i%4]-(list.offsetTop+s.offsetTop+(1-z)*s.offsetHeight/2),z:z,r:[-5,2.5,-1.5,5][i%4],h:s.offsetHeight*z};
  }
  function at(x,y,r,z){return 'translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+z+')';}
  function tuck(){if(box.offsetWidth)papers.forEach(function(p,i){var q=pose(p,i);p.style.transform=at(q.x,q.y,q.r,q.z);});}
  function done(){papers.forEach(function(p){p.style.transform='';});box.classList.remove('wait');box.classList.add('out','done');}
  function out(){
    removeEventListener('resize',tuck);removeEventListener('load',tuck);
    var ends=papers.map(function(p,i){
      var q=pose(p,i),a;p.style.transform='';
      a=p.animate([{transform:at(q.x,q.y,q.r,q.z),easing:'cubic-bezier(.3,.1,.3,1)'},{transform:at(q.x*.9,q.y-q.h*.92,q.r*1.6,q.z*1.02),offset:.38,easing:'cubic-bezier(.3,0,.15,1)'},{transform:at(0,0,0,1)}],{duration:760,delay:120+i*70,fill:'both'});
      return a.finished.then(function(){a.cancel();});
    });
    box.classList.add('out');box.classList.remove('wait');Promise.all(ends).then(done,done);
  }
  /* already scrolled past, or animation switched off: the papers simply lie there */
  if(still||box.offsetWidth&&box.getBoundingClientRect().top<innerHeight*.5){done();return;}
  tuck();addEventListener('resize',tuck);addEventListener('load',tuck);
  var io=new IntersectionObserver(function(es){if(es[es.length-1].isIntersecting){io.disconnect();out();}},{threshold:.45,rootMargin:'9999px 0px -8% 0px'});io.observe(box);
})();
