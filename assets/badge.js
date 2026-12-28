/* About, computers only: the portrait becomes a name badge on a lanyard (badge.css draws it and moves it).
   This file builds the badge from the photo and the "Open to opportunities" line that are already there, and starts the drop once.
   The portrait itself stays in the page, so phones, tablets and visitors without JavaScript see it as before. */
(function(){
  var d=document,about=d.getElementById('about1'),col=about&&about.querySelector('.div-block-23'),photo=col&&col.querySelector('.image-6'),status=col&&col.querySelector('.div-block-19');
  if(!photo||!status)return;
  var smiles='',y;for(y=129;y>0;y-=34)smiles+='<g transform="translate(10.5 '+y+')"><circle cx="-2.9" r="1.2"/><circle cx="2.9" r="1.2"/><path d="M-5.4 4.2Q0 8 5.4 4.2" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/></g>';
  var lb=d.createElement('div');lb.className='lb lb-wait';
  lb.innerHTML='<span class="lb-rail"></span><div class="lb-cut"><div class="lb-fall"><div class="lb-swing">'
    /* the strap: woven purple ribbon with the same :) as the end of the page */
    +'<svg class="lb-strap" viewBox="-1 0 23 156" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><pattern id="lb-w1" width="2.4" height="2.4" patternUnits="userSpaceOnUse"><path d="M0 0 2.4 2.4" stroke="#fff" stroke-opacity=".13" stroke-width=".7"/><path d="M0 2.4 2.4 0" stroke="#14003c" stroke-opacity=".17" stroke-width=".7"/></pattern><linearGradient id="lb-w2"><stop stop-color="#190046" stop-opacity=".3"/><stop offset=".09" stop-color="#190046" stop-opacity="0"/><stop offset=".91" stop-color="#190046" stop-opacity="0"/><stop offset="1" stop-color="#190046" stop-opacity=".34"/></linearGradient></defs>'
    +'<path fill="#6d28d9" d="M0 0h21v156H0z"/><path fill="url(#lb-w1)" d="M0 0h21v156H0z"/><path fill="url(#lb-w2)" d="M0 0h21v156H0z"/><g fill="#fff">'+smiles+'</g></svg>'
    +'<div class="lb-tilt"><span class="lb-shade"></span><div class="lb-card"><span class="lb-slot"></span><b class="lb-name">Zhixuan (Ashly) Liu</b></div>'
    /* the metal clip */
    +'<svg class="lb-clip" viewBox="0 0 44 58" aria-hidden="true"><defs><linearGradient id="lb-m"><stop stop-color="#83838f"/><stop offset=".3" stop-color="#fafafc"/><stop offset=".55" stop-color="#b9b9c4"/><stop offset="1" stop-color="#6f6f7b"/></linearGradient><linearGradient id="lb-k" x2="0" y2="1"><stop stop-color="#4a4a53"/><stop offset=".45" stop-color="#25252b"/><stop offset="1" stop-color="#121215"/></linearGradient></defs>'
    +'<path id="lb-r" d="M17 24a5 5 0 0 1 10 0V43a5 5 0 0 1-10 0Z" fill="none" stroke="#4b4b56" stroke-width="4.6"/><path d="M17 24a5 5 0 0 1 10 0V43a5 5 0 0 1-10 0Z" fill="none" stroke="url(#lb-m)" stroke-width="3.2"/><rect x="18.5" y="14" width="7" height="8" rx="2" fill="url(#lb-m)" stroke="#5a5a66" stroke-width=".6"/><rect x="9.5" y="2" width="25" height="14" rx="3.5" fill="url(#lb-k)"/><rect x="11.5" y="4" width="21" height="1.4" rx=".7" fill="#fff" opacity=".28"/></svg></div></div></div></div>';
  var card=lb.querySelector('.lb-card'),img=photo.cloneNode();
  img.className='lb-photo';img.alt='';img.sizes='270px';img.draggable=false;card.insertBefore(img,card.firstChild);card.appendChild(status.cloneNode(true));
  col.appendChild(lb);about.classList.add('lb-on');var label=about.previousElementSibling;if(label)label.classList.add('lb-label');

  /* hang it from the thin line above About */
  function place(){
    var top=col.getBoundingClientRect().top,line=0;
    d.querySelectorAll('.container-6').forEach(function(e){var b=e.getBoundingClientRect().top;if(b<top)line=Math.round(top-b)-1;});
    lb.style.setProperty('--line',(line||126)+'px');
  }
  place();addEventListener('load',place);addEventListener('resize',place);

  /* drop in once, when About comes into view */
  function look(){
    if(!lb.offsetWidth||lb.getBoundingClientRect().top>innerHeight*.62)return;
    removeEventListener('scroll',look);removeEventListener('resize',look);
    lb.classList.remove('lb-wait');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)lb.classList.add('lb-go');
  }
  addEventListener('scroll',look,{passive:true});addEventListener('resize',look);look();
})();
