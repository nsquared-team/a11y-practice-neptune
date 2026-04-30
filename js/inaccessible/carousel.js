/**
 * Inaccessible Carousel — auto-rotating, div arrows, no keyboard.
 * Pause button exists but is click-only (no key handler), matching the prev/next arrow failure.
 */
(function () {
  document.querySelectorAll('[data-fake-carousel]').forEach(function (carousel) {
    var track = carousel.querySelector('.carousel-track');
    var slides = carousel.querySelectorAll('.carousel-slide');
    var prevArrow = carousel.querySelector('.carousel-prev-arrow');
    var nextArrow = carousel.querySelector('.carousel-next-arrow');
    var pauseBtn = carousel.querySelector('.carousel-pause-btn');
    var dots = carousel.querySelectorAll('.carousel-dot');
    var current = 0;
    var autoplayInterval = null;
    var isPlaying = false;

    function goTo(index) {
      if (index < 0) index = slides.length - 1;
      if (index >= slides.length) index = 0;
      current = index;
      track.style.transform = 'translateX(-' + (current * 100) + '%)';
      dots.forEach(function (dot, i) {
        dot.classList.toggle('active', i === current);
      });
    }

    function startAutoplay() {
      autoplayInterval = setInterval(function () { goTo(current + 1); }, 4000);
      isPlaying = true;
      if (pauseBtn) pauseBtn.textContent = '⏸';
    }

    function stopAutoplay() {
      clearInterval(autoplayInterval);
      isPlaying = false;
      if (pauseBtn) pauseBtn.textContent = '▶';
    }

    if (prevArrow) {
      prevArrow.addEventListener('click', function () { goTo(current - 1); });
    }
    if (nextArrow) {
      nextArrow.addEventListener('click', function () { goTo(current + 1); });
    }
    if (pauseBtn) {
      // Click-only — no keydown handler, so Enter/Space do nothing
      pauseBtn.addEventListener('click', function () {
        isPlaying ? stopAutoplay() : startAutoplay();
      });
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () { goTo(i); });
    });

    goTo(0);
    startAutoplay();
  });
})();
