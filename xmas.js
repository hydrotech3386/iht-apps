/* Temporary Christmas theme for 21–28 Dec 2026, Malaysia time (UTC+8). */
(function () {
  var STORAGE_KEY = "iht-xmas-banner-dismissed";
  var START = Date.UTC(2026, 11, 20, 16, 0, 0); // 2026-12-21 00:00 UTC+8
  var END = Date.UTC(2026, 11, 28, 16, 0, 0); // 2026-12-29 00:00 UTC+8 (through 23:59 on the 28th)
  var FLAKE_COUNT = 18;

  function queryOverride() {
    try {
      var value = new URLSearchParams(window.location.search).get("xmas");
      if (value === "1") return true;
      if (value === "0") return false;
    } catch (err) {}
    return null;
  }

  function malaysiaDateKey(nowMs) {
    var shifted = new Date((nowMs == null ? Date.now() : nowMs) + 8 * 60 * 60 * 1000);
    var month = String(shifted.getUTCMonth() + 1).padStart(2, "0");
    var day = String(shifted.getUTCDate()).padStart(2, "0");
    return shifted.getUTCFullYear() + "-" + month + "-" + day;
  }

  function inSeason(nowMs) {
    var now = nowMs == null ? Date.now() : nowMs;
    return now >= START && now < END;
  }

  function isActive() {
    var override = queryOverride();
    if (override !== null) return override;
    return inSeason();
  }

  function bannerDismissedToday() {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === malaysiaDateKey();
    } catch (err) {
      return false;
    }
  }

  function dismissBanner(banner) {
    banner.hidden = true;
    try {
      window.localStorage.setItem(STORAGE_KEY, malaysiaDateKey());
    } catch (err) {}
  }

  function addBanner(header) {
    if (!header || !header.parentNode) return;
    var banner = document.createElement("div");
    banner.className = "iht-xmas-banner";
    banner.setAttribute("role", "status");

    var text = document.createElement("span");
    text.className = "iht-xmas-banner-text";
    text.textContent = "🎄 Merry Christmas from Ipoh Hydrotech";

    var button = document.createElement("button");
    button.type = "button";
    button.className = "iht-xmas-banner-dismiss";
    button.setAttribute("aria-label", "Dismiss Christmas banner");
    button.textContent = "×";
    button.addEventListener("click", function () {
      dismissBanner(banner);
    });

    banner.appendChild(text);
    banner.appendChild(button);
    if (bannerDismissedToday()) banner.hidden = true;
    header.parentNode.insertBefore(banner, header.nextSibling);
  }

  function addSnow() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    var layer = document.createElement("div");
    layer.className = "iht-xmas-snow";
    layer.setAttribute("aria-hidden", "true");
    for (var i = 0; i < FLAKE_COUNT; i++) {
      var flake = document.createElement("span");
      flake.className = "iht-xmas-flake";
      flake.textContent = "❄";
      flake.style.left = Math.round(Math.random() * 100) + "%";
      flake.style.fontSize = 10 + Math.round(Math.random() * 8) + "px";
      flake.style.opacity = String(0.45 + Math.random() * 0.45);
      flake.style.animationDuration = 8 + Math.random() * 8 + "s";
      flake.style.animationDelay = -Math.random() * 12 + "s";
      layer.appendChild(flake);
    }
    document.body.appendChild(layer);
  }

  function applyTheme() {
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute("content", "#B3202A");
    addBanner(document.querySelector("header"));
    addSnow();
  }

  if (!isActive()) return;

  document.documentElement.classList.add("iht-xmas");
  if (document.body) applyTheme();
  else document.addEventListener("DOMContentLoaded", applyTheme);
})();
