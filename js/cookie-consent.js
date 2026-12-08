(function () {
  var KEY = "gaslight-cookie-consent";
  var forceShow =
    /(?:\?|&)show-cookies=1(?:&|$)/.test(location.search) ||
    location.hash === "#cookies";

  var stored = null;
  try {
    stored = localStorage.getItem(KEY);
  } catch (e) {
    stored = null;
  }
  if (stored && !forceShow) return;

  var banner = document.createElement("div");
  banner.className = "cookie-banner";
  banner.setAttribute("role", "dialog");
  banner.setAttribute("aria-label", "Cookie notice");
  banner.innerHTML =
    '<div class="cookie-banner-inner">' +
    "<p>We use cookies to keep the site running smoothly. See our <a href=\"privacy\">Privacy Policy</a> for details.</p>" +
    '<button type="button" class="btn cookie-banner-accept">Got it</button>' +
    "</div>";

  document.body.appendChild(banner);
  window.requestAnimationFrame(function () {
    banner.classList.add("is-visible");
  });

  banner.querySelector(".cookie-banner-accept").addEventListener("click", function () {
    try {
      localStorage.setItem(KEY, "1");
    } catch (e) {}
    banner.classList.remove("is-visible");
    window.setTimeout(function () {
      banner.remove();
    }, 320);
  });
})();
