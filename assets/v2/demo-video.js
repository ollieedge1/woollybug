// Demo loops (video[data-loop]): play muted only while on screen, and never for visitors
// who prefer reduced motion, who see the poster frame instead.
(function () {
  var vids = document.querySelectorAll("video[data-loop]");
  if (!vids.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  function play(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  if (!("IntersectionObserver" in window)) { vids.forEach(play); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) play(e.target); else e.target.pause(); });
  }, { threshold: 0.25 });
  vids.forEach(function (v) { io.observe(v); });
})();
