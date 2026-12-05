const navToggle=document.querySelector('.nav-toggle');const nav=document.querySelector('.nav');
navToggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');navToggle.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');navToggle?.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();

// Scroll reveal: reveal authored hero elements immediately; animate section content as it enters view.
const revealTargets=[...document.querySelectorAll('.intro-number,.intro-title,.intro-copy,.work-head,.work-filters,.statement-image,.statement-content,.approach-heading,.approach-visual,.approach-points article,.services-top,.service-grid article,.contact-top,.enquiry-form')];
revealTargets.forEach(el=>el.classList.add('js-reveal'));
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){
   entry.target.classList.add('visible');
   observer.unobserve(entry.target);
  }
 }),{threshold:.10,rootMargin:'0px 0px -45px 0px'});
 revealTargets.forEach(el=>observer.observe(el));
}else{revealTargets.forEach(el=>el.classList.add('visible'));}
document.querySelectorAll('.hero .reveal').forEach((el,i)=>setTimeout(()=>el.classList.add('visible'),250+i*180));

// Trigger the entire portfolio grid together when its section enters the viewport.
const portfolioSection=document.querySelector('.work');
if(portfolioSection && 'IntersectionObserver' in window){
 const portfolioObserver=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){
   portfolioSection.classList.add('portfolio-in-view','portfolio-hearts-in');
   portfolioObserver.disconnect();
  }
 },{threshold:0.08,rootMargin:'0px 0px -8% 0px'});
 portfolioObserver.observe(portfolioSection);
}else if(portfolioSection){portfolioSection.classList.add('portfolio-in-view','portfolio-hearts-in');}

// Add a coordinated red-heart animation layer to every portfolio image card.
const heartShots=[...document.querySelectorAll('.work .masonry .shot')];
heartShots.forEach((shot,index)=>{
  const layer=document.createElement('span');
  layer.className='shot-heart-layer';
  layer.setAttribute('aria-hidden','true');
  const particles=[
    {x:'18%',size:'15px',drift:'-12px',delay:'.02s',symbol:'♥'},
    {x:'38%',size:'20px',drift:'9px',delay:'.16s',symbol:'♡'},
    {x:'61%',size:'17px',drift:'-8px',delay:'.28s',symbol:'♥'},
    {x:'81%',size:'13px',drift:'12px',delay:'.40s',symbol:'♡'},
    {x:'50%',size:'11px',drift:'3px',delay:'.52s',symbol:'♥'}
  ];
  particles.forEach(particle=>{
    const heart=document.createElement('i');
    heart.textContent=particle.symbol;
    heart.style.setProperty('--x',particle.x);
    heart.style.setProperty('--size',particle.size);
    heart.style.setProperty('--drift',particle.drift);
    heart.style.setProperty('--delay',`calc(${particle.delay} + ${index*0.10}s)`);
    layer.appendChild(heart);
  });
  shot.appendChild(layer);
  shot.addEventListener('mouseenter',()=>{
    shot.classList.remove('heart-replay');
    void shot.offsetWidth;
    shot.classList.add('heart-replay');
  });
});

// Portfolio filtering
const filters=[...document.querySelectorAll('.filter')],shots=[...document.querySelectorAll('.shot')];
filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(f=>f.classList.remove('active'));btn.classList.add('active');const category=btn.dataset.filter;shots.forEach(item=>{const hide=category!=='all'&&item.dataset.category!==category;item.classList.toggle('is-hidden',hide);if(!hide){item.classList.remove('visible');requestAnimationFrame(()=>requestAnimationFrame(()=>item.classList.add('visible')));}});}));

// Gallery lightbox
const viewer=document.querySelector('.viewer'),viewerImg=viewer.querySelector('img');let current=0,visibleShots=[];
function showShot(){const shot=visibleShots[current];viewerImg.src=shot.dataset.full;viewerImg.alt=shot.querySelector('img').alt;}
function openViewer(shot){visibleShots=shots.filter(s=>!s.classList.contains('is-hidden'));current=visibleShots.indexOf(shot);showShot();viewer.classList.add('open');viewer.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
function closeViewer(){viewer.classList.remove('open');viewer.setAttribute('aria-hidden','true');document.body.style.overflow='';}
shots.forEach(shot=>shot.addEventListener('click',()=>openViewer(shot)));
viewer.querySelector('.viewer-close').addEventListener('click',closeViewer);
viewer.querySelector('.viewer-prev').addEventListener('click',()=>{current=(current-1+visibleShots.length)%visibleShots.length;showShot();});
viewer.querySelector('.viewer-next').addEventListener('click',()=>{current=(current+1)%visibleShots.length;showShot();});
viewer.addEventListener('click',e=>{if(e.target===viewer)closeViewer();});
document.addEventListener('keydown',e=>{if(!viewer.classList.contains('open'))return;if(e.key==='Escape')closeViewer();if(e.key==='ArrowLeft')viewer.querySelector('.viewer-prev').click();if(e.key==='ArrowRight')viewer.querySelector('.viewer-next').click();});

// Add the photographer's confirmed email before publishing. This form opens the visitor's email app.
const PHOTOGRAPHER_EMAIL='ADD_CLIENT_EMAIL_HERE';
document.getElementById('enquiryForm').addEventListener('submit',e=>{e.preventDefault();if(PHOTOGRAPHER_EMAIL==='ADD_CLIENT_EMAIL_HERE'){alert("Please add the photographer's email address in assets/js/main.js before publishing.");return;}const d=new FormData(e.currentTarget);const subject=encodeURIComponent('Photography enquiry — '+d.get('event'));const body=encodeURIComponent(`Name: ${d.get('name')}\nPhone: ${d.get('phone')}\nService: ${d.get('event')}\nEvent date: ${d.get('date')||'Not specified'}\nMessage: ${d.get('message')||'Not specified'}`);location.href=`mailto:${PHOTOGRAPHER_EMAIL}?subject=${subject}&body=${body}`;});
