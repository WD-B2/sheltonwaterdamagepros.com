(function(){
  var BP = 900;
  var drawer = document.getElementById('mob-drawer');
  var toggle = document.getElementById('mob-toggle');
  var closeBtn = document.getElementById('drawer-close');
  function openDrawer(){ drawer.classList.add('nav-open'); toggle.setAttribute('aria-expanded','true'); document.documentElement.style.overflow='hidden'; }
  function closeDrawer(){ drawer.classList.remove('nav-open'); toggle.setAttribute('aria-expanded','false'); document.documentElement.style.overflow=''; }
  if(toggle && drawer){
    toggle.addEventListener('click', openDrawer);
    if(closeBtn) closeBtn.addEventListener('click', closeDrawer);
    drawer.addEventListener('click', function(e){ if(e.target.tagName==='A') closeDrawer(); });
    document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeDrawer(); });
    window.addEventListener('resize', function(){ if(window.innerWidth > BP) closeDrawer(); });
  }
  var items = document.querySelectorAll('.faq-item');
  items.forEach(function(it){
    var q = it.querySelector('.faq-q');
    var a = it.querySelector('.faq-a');
    q.addEventListener('click', function(){
      var open = it.classList.toggle('open');
      q.setAttribute('aria-expanded', open ? 'true' : 'false');
      a.style.maxHeight = open ? a.scrollHeight + 'px' : '0px';
    });
  });
})();
