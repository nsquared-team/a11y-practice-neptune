/* Broken on purpose: pauses only on hover, pause "button" is mouse-only,
   no roles or names, off-screen links stay focusable. */
(function () {
  var car = document.getElementById('car');
  var track = car.querySelector('.carousel-track');
  var dots = car.querySelectorAll('.carousel-dot');
  var pause = car.querySelector('[data-pause]');
  var current = 0, stopped = false, hovering = false, timer;

  function show(i) {
    current = (i + dots.length) % dots.length;
    track.style.transform = 'translateX(-' + current * 100 + '%)';
    dots.forEach(function (d, n) { d.classList.toggle('active', n === current); });
  }
  function run() {
    clearInterval(timer);
    if (!stopped && !hovering) timer = setInterval(function () { show(current + 1); }, 4000);
  }
  car.addEventListener('mouseenter', function () { hovering = true; run(); });
  car.addEventListener('mouseleave', function () { hovering = false; run(); });
  car.querySelector('[data-prev]').addEventListener('click', function () { show(current - 1); });
  car.querySelector('[data-next]').addEventListener('click', function () { show(current + 1); });
  pause.addEventListener('click', function () {
    stopped = !stopped;
    pause.textContent = stopped ? '\u25B6' : '\u23F8';
    run();
  });
  dots.forEach(function (d, n) { d.addEventListener('click', function () { show(n); }); });
  show(0);
  run();
})();
