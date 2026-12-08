(function () {
  var root = document.querySelector("[data-home-hero]");
  if (!root) return;

  var slides = Array.prototype.slice.call(root.querySelectorAll(".home-hero-slide"));
  var brandCaption = document.querySelector("[data-home-hero-caption='brand']");
  var tourCaption = document.querySelector("[data-home-hero-caption='tour']");
  if (slides.length < 2) return;

  var reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var index = 0;
  var timer = null;
  var intervalMs = 4500;

  function show(i) {
    slides.forEach(function (slide, n) {
      slide.classList.toggle("is-active", n === i);
    });

    var isBrand = i === 0;
    if (brandCaption) {
      brandCaption.classList.toggle("is-active", isBrand);
      brandCaption.hidden = !isBrand;
    }
    if (tourCaption) {
      tourCaption.classList.toggle("is-active", !isBrand);
      tourCaption.hidden = isBrand;
    }

    index = i;
  }

  function next() {
    show((index + 1) % slides.length);
  }

  function stop() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  function start() {
    stop();
    if (document.hidden || reduceMotion) return;
    timer = window.setInterval(next, intervalMs);
  }

  show(0);

  if (reduceMotion) return;

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else start();
  });

  start();
})();
