/* A soft generated drone, so the site ships no audio file. */
window.Soundscape = (function () {
  var ctx;
  function build() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    var out = ctx.createGain();
    out.gain.value = 0.06;
    out.connect(ctx.destination);
    [110, 164.8, 220.5].forEach(function (hz, i) {
      var osc = ctx.createOscillator(), gain = ctx.createGain(), lfo = ctx.createOscillator(), depth = ctx.createGain();
      osc.frequency.value = hz;
      gain.gain.value = 0.5;
      lfo.frequency.value = 0.07 * (i + 1);
      depth.gain.value = 0.4;
      lfo.connect(depth); depth.connect(gain.gain);
      osc.connect(gain); gain.connect(out);
      osc.start(); lfo.start();
    });
  }
  return {
    play: function () { if (!ctx) build(); return ctx.resume(); },
    stop: function () { if (ctx) ctx.suspend(); },
    playing: function () { return !!ctx && ctx.state === 'running'; }
  };
})();
