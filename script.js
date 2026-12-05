// Cosmetic visitor counter. It counts visits in THIS browser only,
// starting from 1337 for flavor. It is not a real analytics number.
(function () {
  var el = document.getElementById("counter");
  if (!el) return;
  var n = 1337;
  try {
    var stored = parseInt(localStorage.getItem("zc-visits"), 10);
    if (!isNaN(stored)) n = stored;
    n += 1;
    localStorage.setItem("zc-visits", String(n));
  } catch (e) {
    // storage blocked: just show the starting number
  }
  var digits = String(n).padStart(6, "0").split("");
  el.innerHTML = digits.map(function (d) { return "<b>" + d + "</b>"; }).join("");
  el.setAttribute("aria-label", "visitor counter: " + n);
})();
