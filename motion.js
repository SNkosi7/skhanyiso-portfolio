// Scroll progress bar, staggered reveals and filter animation
(function () {
  const bar = document.body.appendChild(document.createElement('div'));
  bar.className = 'progress';
  const move = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', move, { passive: true });
  move();

  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  const seen = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); seen.unobserve(e.target); }
  }), { threshold: 0.05 });
  document.querySelectorAll('.case-block:not(.reveal), .timeline li, .creds > div:not(.reveal), .shots figure, .highlight-card, .impact-item, .learning-card, .phase-card, .crud-card, .feature-card, .security-item, .tech-card, .screenshot-card, .process-step, .screen-card, .arch-card, .problem-card, .solution-card, .script-card')
    .forEach(el => {
      el.style.setProperty('--delay', ([...el.parentNode.children].indexOf(el) % 4) * 90 + 'ms');
      el.classList.remove('reveal', 'wait');
      el.classList.add('rise');
      seen.observe(el);
    });

  document.querySelectorAll('.chips button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.project-card:not([hidden])').forEach((card, i) => {
      card.animate([{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }],
        { duration: 350, delay: i * 60, fill: 'backwards' });
    });
  }));
})();
