/* Visible pause button first in tab order; stays stopped once the user stops it
   or moves focus into the carousel; hover pauses; hidden slides are inert. */
(function () {
  var car = document.getElementById('car');
  var track = car.querySelector('.carousel-track');
  var slides = car.querySelectorAll('.carousel-slide');
  var dots = car.querySelectorAll('.ws-dot');
  var pause = car.querySelector('[data-pause]');
  var current = 0, hovering = false, timer;
  var playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show(i) {
    current = (i + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + current * 100 + '%)';
    slides.forEach(function (s, n) { s.inert = n !== current; });
    dots.forEach(function (d, n) { d.setAttribute('aria-current', String(n === current)); });
  }
  function run() {
    clearInterval(timer);
    pause.textContent = playing ? 'Pause slides' : 'Play slides';
    track.setAttribute('aria-live', playing ? 'off' : 'polite');
    if (playing && !hovering) timer = setInterval(function () { show(current + 1); }, 6000);
  }
  function stop() { playing = false; run(); }

  /* Keyboard focus entering the carousel stops rotation; a mouse press is left to its own click handler. */
  car.addEventListener('focusin', function (e) {
    if (e.target !== pause && e.target.matches(':focus-visible')) stop();
  });
  car.addEventListener('mouseenter', function () { hovering = true; run(); });
  car.addEventListener('mouseleave', function () { hovering = false; run(); });
  pause.addEventListener('click', function () { playing = !playing; run(); });
  car.querySelector('[data-prev]').addEventListener('click', function () { stop(); show(current - 1); });
  car.querySelector('[data-next]').addEventListener('click', function () { stop(); show(current + 1); });
  dots.forEach(function (d, n) { d.addEventListener('click', function () { stop(); show(n); }); });
  show(0);
  run();
})();
