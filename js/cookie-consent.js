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
  banner.className = "cookie-consent";
  banner.setAttribute("role", "dialog");
  banner.setAttribute("aria-live", "polite");
  banner.setAttribute("aria-label", "Cookie consent");
  banner.innerHTML =
    '<div class="cookie-consent-inner">' +
    '<p class="cookie-consent-brand">Gaslight Theatre</p>' +
    '<p class="cookie-consent-text">We use cookies and similar technologies to run this site and understand how it is used. See our <a href="privacy">Privacy Policy</a>.</p>' +
    '<div class="cookie-consent-actions">' +
    '<button type="button" class="btn cookie-consent-accept">Accept</button>' +
    '<button type="button" class="btn btn-ghost cookie-consent-decline">Essential only</button>' +
    "</div></div>";

  function dismiss(value) {
    try {
      localStorage.setItem(KEY, value);
    } catch (e) {}
    banner.classList.remove("is-visible");
    banner.classList.add("is-leaving");
    window.setTimeout(function () {
      banner.remove();
    }, 280);
  }

  banner.querySelector(".cookie-consent-accept").addEventListener("click", function () {
    dismiss("accepted");
  });
  banner.querySelector(".cookie-consent-decline").addEventListener("click", function () {
    dismiss("essential");
  });

  document.body.appendChild(banner);
  window.requestAnimationFrame(function () {
    window.requestAnimationFrame(function () {
      banner.classList.add("is-visible");
    });
  });
})();
