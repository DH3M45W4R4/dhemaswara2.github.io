(function () {
  "use strict";

  // Scroll reveal: one IntersectionObserver, unobserves after first reveal.
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // Map facade: the heavy Google Maps iframe loads only on click.
  var map = document.getElementById("map");
  var btn = document.getElementById("mapBtn");
  if (map && btn) {
    btn.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = map.dataset.src;
      f.title = "Peta lokasi";
      f.loading = "lazy";
      f.referrerPolicy = "strict-origin-when-cross-origin";
      f.allowFullscreen = true;
      map.replaceChildren(f);
    }, { once: true });
  }

  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();
})();
