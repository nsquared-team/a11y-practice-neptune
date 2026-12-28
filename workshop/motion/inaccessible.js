/* Broken on purpose: sound starts by itself, the only stop control is tiny,
   unlabeled and mouse-only, and reduce motion is ignored. */
(function () {
  var stopped = false;
  function start() { if (!stopped) Soundscape.play(); }
  start();
  /* Browsers block sound until the first click or key press, so start it then. */
  document.addEventListener('pointerdown', function (e) { if (!e.target.closest('[data-stop-all]')) start(); });
  document.addEventListener('keydown', start);
  document.querySelector('[data-stop-all]').addEventListener('click', function () {
    stopped = true;
    Soundscape.stop();
    document.body.classList.add('ws-paused');
  });
  var watch = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { e.target.classList.toggle('in', e.isIntersecting); });
  }, { threshold: 0.2 });
  document.querySelectorAll('.ws-card').forEach(function (c) { watch.observe(c); });
})();
