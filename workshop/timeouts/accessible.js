/* States the limit up front, warns with 30 seconds left in a focused dialog,
   extends as often as wanted, and keeps the answers. */
(function () {
  var LIMIT = 60, WARN = 30, KEY = 'ws-application';
  var form = document.getElementById('app'), warn = document.getElementById('warn');
  var out = document.getElementById('signed-out');
  var fields = form.querySelectorAll('input, textarea');
  var say = warn.querySelector('[data-say]');
  var end, timer, said;

  function save() { sessionStorage.setItem(KEY, JSON.stringify([].map.call(fields, function (f) { return f.value; }))); }
  function load() { (JSON.parse(sessionStorage.getItem(KEY)) || []).forEach(function (v, i) { fields[i].value = v; }); }
  function restart() {
    end = Date.now() + LIMIT * 1000;
    said = false; say.textContent = '';
    clearInterval(timer);
    timer = setInterval(tick, 250);
  }
  function tick() {
    var left = Math.ceil((end - Date.now()) / 1000);
    if (left <= 0) {
      clearInterval(timer);
      if (warn.open) warn.close();
      form.hidden = true; out.hidden = false; out.querySelector('h2').focus();
    } else if (left <= WARN) {
      if (!warn.open) warn.showModal();
      warn.querySelector('[data-count]').textContent = left;
      if (left <= 10 && !said) { said = true; say.textContent = '10 seconds left.'; }
    }
  }
  form.addEventListener('input', function () { save(); restart(); });
  warn.querySelector('[data-stay]').addEventListener('click', function () { warn.close(); });
  /* Closing by button or Escape both extend the session. */
  warn.addEventListener('close', function () { if (out.hidden) restart(); });
  out.querySelector('[data-signin]').addEventListener('click', function () {
    out.hidden = true; form.hidden = false; load(); restart(); fields[0].focus();
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearInterval(timer); sessionStorage.removeItem(KEY);
    document.getElementById('sent').textContent = 'Application received (practice only).';
  });
  load();
  restart();
})();
