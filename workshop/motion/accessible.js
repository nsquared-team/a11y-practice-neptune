/* Nothing plays until asked, motion has a visible pause, and reduce motion is respected. */
(function () {
  var motion = document.querySelector('[data-motion]');
  var sound = document.querySelector('[data-sound]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) motion.hidden = true;
  motion.addEventListener('click', function () {
    var paused = document.body.classList.toggle('ws-paused');
    motion.textContent = paused ? 'Play background' : 'Pause background';
  });
  sound.addEventListener('click', function () {
    var on = Soundscape.playing();
    if (on) Soundscape.stop(); else Soundscape.play();
    sound.textContent = on ? 'Play soundscape' : 'Stop soundscape';
  });
  var watch = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.2 });
  document.querySelectorAll('.ws-card').forEach(function (c) { watch.observe(c); });
})();
