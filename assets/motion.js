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
  function below(e){var r=e.getBoundingClientRect();return r.top>innerHeight*.92&&r.left<innerWidth;}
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
