// 図の動きを止める／動かすボタン。画面の外にある図は自動で休ませる。
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'motion-btn';
  const set = (stop) => {
    document.body.classList.toggle('still', stop);
    btn.textContent = stop ? '図を動かす' : '図の動きを止める';
  };
  btn.addEventListener('click', () => set(!document.body.classList.contains('still')));
  set(false);
  document.body.append(btn);

  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('still', !e.isIntersecting)));
  document.querySelectorAll('.drawing, .hero-anim').forEach((el) => io.observe(el));
})();
