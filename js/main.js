/* ===== Hero Slider ===== */
(function(){
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.slider-dots button');
  if(!slides.length) return;
  let i = 0, timer;
  function show(n){
    slides.forEach(s=>s.classList.remove('active'));
    dots.forEach(d=>d.classList.remove('active'));
    i = (n + slides.length) % slides.length;
    slides[i].classList.add('active');
    if(dots[i]) dots[i].classList.add('active');
  }
  function next(){show(i+1)}
  function prev(){show(i-1)}
  dots.forEach((d,idx)=>d.addEventListener('click',()=>{show(idx);reset()}));
  document.querySelector('.slider-arrow.next')?.addEventListener('click',()=>{next();reset()});
  document.querySelector('.slider-arrow.prev')?.addEventListener('click',()=>{prev();reset()});
  function reset(){clearInterval(timer); timer = setInterval(next, 6000)}
  reset();
})();

/* ===== Mobile nav ===== */
document.querySelector('.menu-toggle')?.addEventListener('click', ()=>{
  document.querySelector('.nav')?.classList.toggle('open');
});

/* ===== Search ===== */
function doSearch(e){
  if(e) e.preventDefault();
  const q = document.getElementById('site-search')?.value?.trim();
  if(!q) return false;
  alert('Searching for: "'+q+'"\n\n(Connect to SharePoint search API for live results.)');
  return false;
}

/* ===== Feedback widget ===== */
(function(){
  const btn = document.querySelector('.feedback-btn');
  const panel = document.querySelector('.feedback-panel');
  if(!btn || !panel) return;
  btn.addEventListener('click', (e)=>{
    e.stopPropagation();
    panel.classList.toggle('open');
  });
  document.addEventListener('click', (e)=>{
    if(!panel.contains(e.target) && !btn.contains(e.target)){
      panel.classList.remove('open');
    }
  });
  const opts = document.querySelectorAll('.fb-opt');
  const optsRow = document.querySelector('.feedback-options');
  const heading = panel.querySelector('h5');
  const sub = panel.querySelector('.fb-sub');
  const originalHeading = heading?.textContent;
  const originalSub = sub?.textContent;
  opts.forEach(b=>{
    b.addEventListener('click', ()=>{
      opts.forEach(x=>x.classList.remove('selected'));
      b.classList.add('selected');
      setTimeout(()=>{
        if(heading) heading.textContent = '✅ Thank you for your feedback!';
        if(sub) sub.textContent = 'Your response helps us improve the portal.';
        if(optsRow) optsRow.style.display='none';
        setTimeout(()=>{
          panel.classList.remove('open');
          setTimeout(()=>{
            if(heading) heading.textContent = originalHeading;
            if(sub) sub.textContent = originalSub;
            if(optsRow) optsRow.style.display='flex';
            opts.forEach(x=>x.classList.remove('selected'));
          },400);
        },1600);
      },160);
    });
  });
})();

/* ===== Knowledge tabs ===== */
document.querySelectorAll('.knowledge-tabs button').forEach(b=>{
  b.addEventListener('click', ()=>{
    document.querySelectorAll('.knowledge-tabs button').forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
  });
});

/* ===== Active nav link ===== */
(function(){
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a=>{
    const href = a.getAttribute('href');
    if(href && href.split('#')[0].endsWith(path)) a.classList.add('active');
  });
})();

/* ===== Quick Links: touch / click to open dropdowns on mobile ===== */
document.querySelectorAll('.ql-trigger').forEach(btn=>{
  btn.addEventListener('click', (e)=>{
    e.preventDefault();
    const item = btn.closest('.ql-item');
    document.querySelectorAll('.ql-item.open').forEach(i=>{ if(i!==item) i.classList.remove('open') });
    item?.classList.toggle('open');
  });
});
document.addEventListener('click', (e)=>{
  if(!e.target.closest('.ql-item')){
    document.querySelectorAll('.ql-item.open').forEach(i=>i.classList.remove('open'));
  }
});
