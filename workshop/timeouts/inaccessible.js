/* Broken on purpose: a small, silent, mouse-only warning with 10 seconds to react,
   and the form is wiped on expiry. */
(function () {
  var LIMIT = 45, WARN = 10;
  var form = document.getElementById('app'), toast = document.getElementById('toast');
  var out = document.getElementById('signed-out');
  var end, timer;

  function restart() {
    end = Date.now() + LIMIT * 1000;
    toast.hidden = true;
    clearInterval(timer);
    timer = setInterval(tick, 250);
  }
  function tick() {
    var left = Math.ceil((end - Date.now()) / 1000);
    if (left <= 0) {
      clearInterval(timer);
      form.reset(); form.hidden = true; toast.hidden = true; out.hidden = false;
    } else if (left <= WARN) {
      toast.hidden = false;
      toast.querySelector('[data-count]').textContent = left;
    }
  }
  /* Typing counts as activity until the warning appears. */
  form.addEventListener('input', function () { if (toast.hidden) restart(); });
  toast.querySelector('[data-stay]').addEventListener('click', restart);
  out.querySelector('[data-signin]').addEventListener('click', function () { out.hidden = true; form.hidden = false; restart(); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearInterval(timer); toast.hidden = true;
    document.getElementById('sent').textContent = 'Application received (practice only).';
  });
  restart();
})();
