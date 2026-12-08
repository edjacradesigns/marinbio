/* ===== MarinBio main script ===== */
(function(){
  var S = window.SITE;
  var wa = function(t){return "https://wa.me/"+S.whatsapp+"?text="+encodeURIComponent(t)};

  // Mobile menu
  var mb=document.querySelector('.menu-btn'), nl=document.querySelector('.nav-links');
  if(mb&&nl){
    var closeMenu=function(){nl.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.innerHTML='&#9776;'};
    mb.addEventListener('click',function(){var o=nl.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.innerHTML=o?'&#10005;':'&#9776;'});
    nl.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeMenu)});
    document.addEventListener('click',function(e){if(nl.classList.contains('open')&&!e.target.closest('.site-header'))closeMenu()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nl.classList.contains('open'))closeMenu()});
  }

  // Typing effect: <span data-type="Text one|Text two">
  document.querySelectorAll('[data-type]').forEach(function(el){
    var words=el.dataset.type.split('|'),w=0,c=0,del=false;
    el.insertAdjacentHTML('afterend','<span class="cursor">&nbsp;</span>');
    (function tick(){
      var word=words[w]; c+=del?-1:1; el.textContent=word.slice(0,c);
      var d=del?35:75;
      if(!del&&c===word.length){del=true;d=1800}
      else if(del&&c===0){del=false;w=(w+1)%words.length;d=400}
      setTimeout(tick,d);
    })();
  });

  // Count-up numbers: <b data-count="65" data-suffix="%">
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return; var el=e.target; io.unobserve(el);
    if(el.dataset.count){var to=+el.dataset.count,t0=null,suf=el.dataset.suffix||'';
      (function step(t){t0=t0||t;var p=Math.min((t-t0)/1600,1);el.textContent=Math.floor(to*p)+(p===1?suf:'');if(p<1)requestAnimationFrame(step)})(performance.now());}
    else el.classList.add('in');
  })},{threshold:.25});
  document.querySelectorAll('[data-count],.reveal').forEach(function(el){io.observe(el)});

  // Shop: filter, size/price, buy via WhatsApp
  document.querySelectorAll('.filters button').forEach(function(b){b.addEventListener('click',function(){
    document.querySelectorAll('.filters button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
    document.querySelectorAll('.product').forEach(function(p){p.classList.toggle('hide',b.dataset.f!=='all'&&p.dataset.cat!==b.dataset.f)});
  })});
  document.querySelectorAll('select.size').forEach(function(s){s.addEventListener('change',function(){
    s.closest('.product').querySelector('.amount').textContent=s.selectedOptions[0].dataset.price});});
  document.querySelectorAll('.buy').forEach(function(b){b.addEventListener('click',function(){
    var p=b.closest('.product'),name=p.dataset.name,sel=p.querySelector('select.size'),msg=S.buyMessage+name;
    if(sel) msg+=" ("+sel.value+") — "+sel.selectedOptions[0].dataset.price;
    else if(p.dataset.price) msg+=" — "+p.dataset.price;
    window.open(wa(msg),'_blank','noopener');
  })});

  // Generic WhatsApp links: <a data-wa="message">
  document.querySelectorAll('[data-wa]').forEach(function(a){a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});

  // Blog share buttons
  document.querySelectorAll('[data-share]').forEach(function(a){
    var u=encodeURIComponent(location.href),t=encodeURIComponent(document.title),n=a.dataset.share;
    var m={whatsapp:"https://wa.me/?text="+t+"%20"+u,facebook:"https://www.facebook.com/sharer/sharer.php?u="+u,
      linkedin:"https://www.linkedin.com/sharing/share-offsite/?url="+u,x:"https://twitter.com/intent/tweet?text="+t+"&url="+u};
    if(m[n]){a.href=m[n];a.target='_blank';a.rel='noopener'}
    else a.addEventListener('click',function(e){e.preventDefault(); // Instagram has no web share link: copy link, then open Instagram
      (navigator.clipboard?navigator.clipboard.writeText(location.href):Promise.resolve()).finally(function(){
      alert('Link copied! Paste it in your Instagram story, bio or DM.');window.open('https://www.instagram.com/','_blank','noopener')})});
  });
  var nat=document.getElementById('nativeShare');
  if(nat){ if(navigator.share) nat.addEventListener('click',function(){navigator.share({title:document.title,url:location.href})}); else nat.style.display='none'; }
})();
