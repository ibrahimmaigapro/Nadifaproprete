(function(){
  var t=document.querySelector('.nav-toggle'),n=document.getElementById('nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});
    document.addEventListener('click',function(e){if(!n.contains(e.target)&&!t.contains(e.target)&&n.classList.contains('open')){n.classList.remove('open');t.setAttribute('aria-expanded','false');}});}
  document.querySelectorAll('.compare').forEach(function(c){
    var r=c.querySelector('.cmp-range'), active=false;
    function setPct(p){p=Math.max(0,Math.min(100,p));c.style.setProperty('--pos',p+'%');if(r)r.value=Math.round(p);}
    function pct(e){var b=c.getBoundingClientRect();return (e.clientX-b.left)/b.width*100;}
    c.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button!==0)return;active=true;c.classList.add('dragging');try{c.setPointerCapture(e.pointerId);}catch(x){}setPct(pct(e));e.preventDefault();});
    c.addEventListener('pointermove',function(e){if(!active)return;setPct(pct(e));e.preventDefault();});
    function end(){active=false;c.classList.remove('dragging');}
    c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);c.addEventListener('lostpointercapture',end);
    if(r){r.addEventListener('input',function(){setPct(+r.value);});}
    setPct(+c.dataset.start||50);
  });
  var f=document.getElementById('booking');
  if(!f)return;
  var WA='33647271062', MAIL='nadifa.proprete@gmail.com';
  function v(id){var el=document.getElementById(id);return el?el.value.trim():'';}
  function build(){
    var d=v('f-date'), dd='';
    if(d){var p=d.split('-');dd=p.length===3?(p[2]+'/'+p[1]+'/'+p[0]):d;}
    return 'Bonjour Nadifa Propreté, je souhaite réserver une intervention.\n'
      +'• Nom : '+v('f-name')+'\n'
      +'• Téléphone : '+v('f-phone')+'\n'
      +'• Prestation : '+v('f-service')+'\n'
      +(v('f-city')?'• Lieu : '+v('f-city')+'\n':'')
      +(dd?'• Date souhaitée : '+dd+'\n':'')
      +(v('f-msg')?'• Précisions : '+v('f-msg')+'\n':'')
      +'Merci de me confirmer le tarif et un créneau.';
  }
  var m=document.getElementById('mail-fallback');
  function syncMail(){ if(m){m.href='mailto:'+MAIL+'?subject='+encodeURIComponent('Demande de nettoyage – '+(v('f-service')||'devis'))+'&body='+encodeURIComponent(build());} }
  f.addEventListener('input',syncMail); syncMail();
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var ok=true, err=document.getElementById('form-error');
    ['f-name','f-phone','f-service'].forEach(function(id){var el=document.getElementById(id);var bad=!el.value.trim();el.setAttribute('aria-invalid',bad?'true':'false');if(bad)ok=false;});
    if(!ok){err.hidden=false;return;}
    err.hidden=true;
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(build()),'_blank','noopener');
  });
})();
document.querySelectorAll('.reviews-carousel').forEach(function(car){
  var b=car.querySelector('.reviews-band'),prev=car.querySelector('.reviews-prev'),next=car.querySelector('.reviews-next');
  if(!b||!prev||!next)return;
  var t=b.querySelector('.reviews-track'),n=t.children.length,still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  [].slice.call(t.children).forEach(function(c){var k=c.cloneNode(true);k.setAttribute('aria-hidden','true');t.appendChild(k);});
  function step(){return t.children[1].getBoundingClientRect().left-t.children[0].getBoundingClientRect().left;}
  function go(d){
    var s=step(),x=b.scrollLeft;
    if(b.classList.contains('is-moving')){x=-new DOMMatrix(getComputedStyle(t).transform).m41;b.classList.remove('is-moving');}
    if(x>=s*n)x-=s*n;
    if(d<0&&x<s/2)x+=s*n;
    b.scrollLeft=x;
    b.scrollTo({left:(Math.round(x/s)+d)*s,behavior:still?'auto':'smooth'});
  }
  prev.addEventListener('click',function(){go(-1);});
  next.addEventListener('click',function(){go(1);});
  b.classList.add('has-arrows');prev.hidden=next.hidden=false;
  if(!still)b.classList.add('is-moving');
});
(function(){
  /* Toutes les cartes d'avis de l'accueil prennent la hauteur de la plus longue, sur les deux lignes. */
  var cartes=document.querySelectorAll('#avis .review');
  if(!cartes.length)return;
  function memeHauteur(){
    cartes.forEach(function(c){c.style.minHeight='';});
    var h=0;cartes.forEach(function(c){h=Math.max(h,c.offsetHeight);});
    cartes.forEach(function(c){c.style.minHeight=h+'px';});
  }
  memeHauteur();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(memeHauteur);
  window.addEventListener('load',memeHauteur);window.addEventListener('resize',memeHauteur);
})();
(function(){
  document.querySelectorAll('.ba').forEach(function(f){
    var tag=f.querySelector('.ba-tag'),btns=f.querySelectorAll('.ba-btn');
    btns.forEach(function(b){b.addEventListener('click',function(){
      f.classList.toggle('is-apres',b.dataset.ba==='apres');
      tag.textContent=b.textContent;
      btns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
    });});
  });
  var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.ba-carrousel').forEach(function(c){
    var b=c.querySelector('.ba-bande'),fl=c.querySelector('.ba-fleches'),p=c.querySelector('.ba-prev'),n=c.querySelector('.ba-next');
    function pas(){return b.children[1].offsetLeft-b.children[0].offsetLeft;}
    function maj(){p.disabled=b.scrollLeft<=2;n.disabled=b.scrollLeft+b.clientWidth>=b.scrollWidth-2;}
    p.addEventListener('click',function(){b.scrollBy({left:-pas(),behavior:still?'auto':'smooth'});});
    n.addEventListener('click',function(){b.scrollBy({left:pas(),behavior:still?'auto':'smooth'});});
    b.addEventListener('scroll',maj,{passive:true});
    fl.hidden=false;maj();
  });
  document.querySelectorAll('.mat').forEach(function(m){
    var tabs=[].slice.call(m.querySelectorAll('[role=tab]'));
    function choisir(t,focus){
      tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on?'true':'false');x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});
      if(focus)t.focus();
    }
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){choisir(t);});
      t.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();choisir(tabs[(i+d+tabs.length)%tabs.length],true);}});
    });
    choisir(tabs[0]);
  });
})();
