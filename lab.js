// Scroll reveals, and click-to-enlarge screenshots
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const seen = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
  }), { rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => { el.classList.add('wait'); seen.observe(el); });
} else {
  document.querySelector('.labmap').pauseAnimations();
}
const zoom = document.querySelector('.zoom');
document.querySelectorAll('.shots a').forEach(a => a.addEventListener('click', e => {
  if (!zoom.showModal) return;
  e.preventDefault();
  const big = zoom.querySelector('img');
  big.src = a.href;
  big.alt = a.querySelector('img').alt;
  zoom.showModal();
}));
zoom.addEventListener('click', e => { if (e.target === zoom) zoom.close(); });
