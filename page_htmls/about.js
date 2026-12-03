// about.js
// 1. Sizes the giant "Georgie" on the home page so it spans the full width.
// 2. Runs a slow pink wave through the mantra's links, in random order, on load.
(function () {
  /* ---------- Giant name ---------- */

  var giant = document.querySelector(".giant");
  var word = giant && giant.querySelector(".giant-word");

  function fitName() {
    word.style.fontSize = "100px";
    var natural = word.getBoundingClientRect().width;
    var target = giant.clientWidth;
    if (natural > 0 && target > 0) {
      word.style.fontSize = (100 * target / natural).toFixed(2) + "px";
    }
  }

  if (word) {
    fitName();
    window.addEventListener("resize", fitName);
    window.addEventListener("load", fitName);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitName);
  }

  /* ---------- Pink wave through the mantra's links ---------- */
  // The links light up one at a time, slowly, in a new random order on each load.

  var mantra = document.querySelector(".mantra");
  var links = Array.prototype.slice.call(document.querySelectorAll(".belief-link"));
  if (!links.length) return;

  var WAVE_START = 900; // after the page settles
  var WAVE_STEP = 750; // gap between each link lighting up
  var WAVE_HOLD = 1500; // how long each link stays pink
  var FADE = 800; // matches the slower fade in theme.css

  function shuffled(list) {
    var out = list.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function playWave() {
    var order = shuffled(links);
    if (mantra) mantra.classList.add("is-waving");
    order.forEach(function (link, i) {
      setTimeout(function () {
        link.classList.add("is-wave");
        setTimeout(function () {
          link.classList.remove("is-wave");
        }, WAVE_HOLD);
      }, WAVE_START + i * WAVE_STEP);
    });
    // Back to the quick hover fade once the last link has faded out
    setTimeout(function () {
      if (mantra) mantra.classList.remove("is-waving");
    }, WAVE_START + (order.length - 1) * WAVE_STEP + WAVE_HOLD + FADE);
  }

  if (document.readyState === "complete") playWave();
  else window.addEventListener("load", playWave);
})();
