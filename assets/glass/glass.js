// StayDesk · vidrio líquido: el fondo de luces, el reflejo que sigue al puntero, la inclinación de la
// imagen del inicio y el menú que se aclara al bajar.
(function () {
  var root = document.documentElement;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches || root.dataset.motion === 'off';
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 1. el fondo de luces (cuatro manchas de color difuminadas)
  var aurora = document.createElement('div');
  aurora.className = 'gl-aurora';
  aurora.setAttribute('aria-hidden', 'true');
  aurora.innerHTML = '<i></i><i></i><i></i><i></i>';
  document.body.prepend(aurora);

  // 2. el reflejo: cada superficie de vidrio sigue al puntero
  var glass = document.querySelectorAll('.card, .frame, .faq__item, .hero__media, .rows');
  glass.forEach(function (el) { el.classList.add('gl-shine'); });
  if (fine && !still) {
    var raf = 0, ev = null;
    document.addEventListener('pointermove', function (e) {
      ev = e;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var t = ev.target.closest && ev.target.closest('.gl-shine');
        if (!t) return;
        var r = t.getBoundingClientRect();
        t.style.setProperty('--mx', (ev.clientX - r.left) + 'px');
        t.style.setProperty('--my', (ev.clientY - r.top) + 'px');
      });
    }, { passive: true });

    // la imagen del inicio se inclina hasta 4 grados hacia el puntero
    var hero = document.querySelector('.hero__media');
    if (hero) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        hero.style.setProperty('--ry', (x * 8).toFixed(2) + 'deg');
        hero.style.setProperty('--rx', (-y * 6).toFixed(2) + 'deg');
      });
      hero.addEventListener('pointerleave', function () {
        hero.style.setProperty('--ry', '0deg'); hero.style.setProperty('--rx', '0deg');
      });
    }
  }

  // 3. el menú se vuelve un poco más sólido cuando la página baja
  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('gl-scrolled', window.scrollY > 24); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

})();
