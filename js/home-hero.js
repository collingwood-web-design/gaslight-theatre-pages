(function () {
  var root = document.querySelector("[data-home-hero]");
  if (!root) return;

  var slides = Array.prototype.slice.call(root.querySelectorAll(".home-hero-slide"));
  if (slides.length < 2) return;

  var reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  var index = 0;
  var timer = null;
  var intervalMs = 4500;

  function next() {
    slides[index].classList.remove("is-active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("is-active");
  }

  function stop() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  function start() {
    stop();
    if (document.hidden) return;
    timer = window.setInterval(next, intervalMs);
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else start();
  });

  start();
})();
