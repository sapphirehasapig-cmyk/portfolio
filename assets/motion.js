(function(){
  var d=document,still=matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window);
  function all(s,r){return [].slice.call((r||d).querySelectorAll(s));}

  /* 1. Headings and pictures arrive once, when they scroll into view. What is already on screen stays put. */
  var LINES='.div-block-30,.jst-eyebrow-dash';
  var ITEMS=[
    /* homepage, lower half */
    '#experience1 .heading-6','#experience1 .heading-16','#more-about-me .heading-6','.zl-more-title','.zl-hobby-card','#contact1 .heading-11','#contact1 .link-block',
    /* case studies */
    '.jst-h2','.jst-figure','.jst-compare','.bb-screen','.bb-voice','.bb-sheet',
    '.pf-h2','.pf-figure-img','.pf-phone-row img','.pf-other-card',
    '.rcw-card-title','.rcw-shot','.rcw-shot-mobile','.rcw-mini-card','.rcw-mini-card-mobile','.rcw-motion-media',
    '.dls-title','.dls-idea-card','.dls-scrap-frame','.dls-ds-placeholder',
    /* on phones the timeline is a list */
    '.zl-row'
  ].join(',');
  function below(e){var r=e.getBoundingClientRect();return r.top>innerHeight*.92&&r.left<innerWidth&&!(innerWidth>991&&e.closest('.lb-label'));}
  if(!still){
    var io=new IntersectionObserver(function(es){
      var n=0;
      es.forEach(function(en){
        if(!en.isIntersecting)return;
        var e=en.target;io.unobserve(e);
        e.style.transitionDelay=(n++)*90+'ms';e.classList.add('mv-in');
        setTimeout(function(){e.classList.remove('mv-rise','mv-draw','mv-in');e.style.transitionDelay='';},1100+n*90);
      });
    },{rootMargin:'0px 0px -8% 0px'});
    all(LINES).filter(below).forEach(function(e){e.classList.add('mv-draw');io.observe(e);});
    all(ITEMS).filter(below).forEach(function(e){e.classList.add('mv-rise');io.observe(e);});
  }

  /* 2. The career timeline draws itself, and points out the job under the mouse. */
  var card=d.querySelector('.zl-card'),track=card&&card.querySelector('.zl-track');
  if(!track)return;
  if(matchMedia('(hover: hover)').matches){
    var hint=d.createElement('div');hint.className='zt-hint';hint.textContent='Hover to see what I did';
    card.querySelector('.zl-legend').appendChild(hint);
  }
  var on=null;
  function focus(a){
    var anc=a&&a.closest('.zl-anc');if(anc===on)return;
    all('.zt-on',track).forEach(function(e){e.classList.remove('zt-on');});
    on=anc;track.classList.toggle('zt-focus',!!anc);
    if(!anc)return;
    anc.classList.add('zt-on');
    var name=(anc.className.match(/zl-a-([\w]+)/)||[])[1],bar=name&&track.querySelector('.zl-b-'+name);
    if(bar)bar.classList.add('zt-on');
    if(hint)hint.classList.add('used');
  }
  track.addEventListener('mouseover',function(e){focus(e.target.closest('.zl-anc a'));});
  track.addEventListener('mouseleave',function(){focus(null);});
  track.addEventListener('focusin',function(e){focus(e.target.closest('.zl-anc a'));});
  track.addEventListener('focusout',function(e){if(!track.contains(e.relatedTarget))focus(null);});

  if(still||!track.offsetWidth||!below(card))return;
  var W=parseFloat(getComputedStyle(track).width),T=1500;
  all('.zl-anc,.zl-bar',track).forEach(function(e){
    var s=getComputedStyle(e);
    e.style.setProperty('--t',Math.round(parseFloat(s.left)/W*T)+'ms');
    e.style.setProperty('--w',Math.max(240,Math.round(parseFloat(s.width)/W*T))+'ms');
  });
  card.classList.add('zt-wait');
  var once=new IntersectionObserver(function(es){
    if(!es[es.length-1].isIntersecting)return;
    once.disconnect();card.classList.remove('zt-wait');card.classList.add('zt-go');
    setTimeout(function(){card.classList.remove('zt-go');},7200);
  },{threshold:.45});
  once.observe(card);
})();

/* ==================== Second round: three places on the homepage ====================
   Nothing in index.html changes: each part looks for what is already there, and does nothing on other pages. */
(function(){
  var d=document,still=matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window);
  function q(s,r){return (r||d).querySelector(s);}
  function all(s,r){return [].slice.call((r||d).querySelectorAll(s));}
  function seen(e,part,low,fn){var io=new IntersectionObserver(function(es){if(es[es.length-1].isIntersecting){io.disconnect();fn();}},{threshold:part,rootMargin:'0px 0px -'+low+'% 0px'});io.observe(e);}

  /* 1. The small exam card: the red pen crosses out the mistake, then gives the mark. The cover zoom is in motion.css. */
  var exam=q('.es-card');
  if(exam&&!still&&exam.getBoundingClientRect().top>innerHeight){
    exam.classList.add('mv-pen');
    seen(q('.es-thumb',exam),1,28,function(){exam.classList.add('on');setTimeout(function(){exam.classList.remove('mv-pen','on');},2400);});
  }

  /* 2. About: design it, then build it. */
  var one=q('#about1 .heading._1'),two=q('#about1 .heading._2');
  if(one&&two&&!still&&innerWidth<992&&one.getBoundingClientRect().top>innerHeight*.8){
    var a=one.textContent.trim(),b=two.textContent.trim();
    one.setAttribute('aria-label',a);two.setAttribute('aria-label',b);
    one.innerHTML='<span class="mv-say wait" aria-hidden="true">'+a+'<span class="mv-frame"><i></i><i></i><i></i><i></i></span><span class="mv-hand"><svg viewBox="0 0 20 22"><path d="M2 1.5 18 11l-7 1.6L7.4 19.5z" fill="#6d28d9" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg><b>Ashly</b></span></span>';
    two.innerHTML='<span aria-hidden="true">'+b.split('').map(function(c,i){return '<span class="mv-key" style="--i:'+i+'">'+c+'</span>';}).join('')+'</span>';
    seen(two,1,22,function(){
      q('.mv-say',one).classList.remove('wait');one.classList.add('mv-go');two.classList.add('mv-go');
      setTimeout(function(){one.textContent=a;two.textContent=b;one.classList.remove('mv-go');two.classList.remove('mv-go');},1800+b.length*65+2400);
    });
  }

  /* 3. The end of the page: she waves goodbye. Same two pictures as on the first screen. */
  var end=q('#contact1'),mail=end&&q('.link-block',end),title=end&&q('.heading-11',end);
  if(mail){
    end.classList.add('mv-end');
    var her=d.createElement('span');her.className='mv-bye';her.setAttribute('aria-hidden','true');
    her.innerHTML='<span><img src="assets/peek/peek-idle.webp" alt="" width="420" height="328"><img src="assets/peek/peek-wave.webp" alt="" width="420" height="328"></span>';
    mail.appendChild(her);
    if(title)title.innerHTML=title.innerHTML.replace(/:\)\s*$/,'<span class="mv-smile">:)</span>');
    var hi=function(){
      if(end.classList.contains('hi'))return;
      end.classList.add('hi');her.classList.add('hi');
      setTimeout(function(){end.classList.remove('hi');her.classList.remove('hi');},1700);
    };
    if(still)her.classList.add('up');
    else{
      seen(mail,.6,0,function(){setTimeout(function(){her.classList.add('up');},450);setTimeout(hi,1150);});
      all('.link-block',end).forEach(function(l){l.addEventListener('mouseenter',function(){if(her.classList.contains('up'))hi();});});
    }
  }
})();
