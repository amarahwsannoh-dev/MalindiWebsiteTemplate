
// script.js - mobile nav toggle and simple lightbox
document.addEventListener('DOMContentLoaded', function(){
  // Mobile nav toggle
  document.querySelectorAll('.nav-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const nav = btn.nextElementSibling;
      if(!nav) return;
      const showing = nav.style.display === 'flex';
      nav.style.display = showing ? 'none' : 'flex';
      nav.style.flexDirection = 'column';
    });
  });

  // Lightbox for gallery links
  function openLightbox(src, alt){
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img') || document.getElementById('lightbox-img-2');
    if(!img) return;
    img.src = src;
    img.alt = alt || '';
    lb.style.display = 'flex';
    lb.setAttribute('aria-hidden', 'false');
  }
  function closeLightbox(){
    const lb = document.getElementById('lightbox');
    if(!lb) return;
    lb.style.display = 'none';
    lb.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('a[href$=".jpg"], a[href$=".png"]').forEach(a => {
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href && (href.endsWith('.jpg') || href.endsWith('.png'))){
        e.preventDefault();
        openLightbox(href, this.querySelector('img') ? this.querySelector('img').alt : '');
      }
    });
  });

  document.querySelectorAll('.lightbox-close').forEach(btn => btn.addEventListener('click', closeLightbox));
  document.getElementById('lightbox')?.addEventListener('click', (e)=>{
    if(e.target.id === 'lightbox' || e.target.classList.contains('lightbox-close')) closeLightbox();
  });
});
