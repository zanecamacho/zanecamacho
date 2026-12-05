// 1) Today's date in the banner
(function () {
  var el = document.getElementById("today");
  if (!el) return;
  el.textContent = "Today is " + new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
})();

// 2) Reel players. Any element with class "reel-player" and a data-youtube-id
//    (or data-vimeo-id) gets a video. Add data-autoplay="true" to start it muted
//    on load; browsers only allow autoplay when the video starts muted.
//    Autoplay is skipped for visitors who ask their device to reduce motion.
(function () {
  var players = document.querySelectorAll(".reel-player");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  Array.prototype.forEach.call(players, function (box) {
    var yt = box.getAttribute("data-youtube-id");
    var vm = box.getAttribute("data-vimeo-id");
    var auto = box.getAttribute("data-autoplay") === "true" && !reduce;
    var src = "";
    if (vm) {
      src = "https://player.vimeo.com/video/" + encodeURIComponent(vm) +
        "?playsinline=1" + (auto ? "&autoplay=1&muted=1&loop=1" : "");
    } else if (yt && yt !== "YOUR_VIDEO_ID") {
      src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(yt) +
        "?playsinline=1&rel=0" +
        (auto ? "&autoplay=1&mute=1&loop=1&playlist=" + encodeURIComponent(yt) : "");
    }
    if (!src) return; // no ID yet: keep the placeholder
    var f = document.createElement("iframe");
    f.src = src;
    f.title = "Zane Camacho reel";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    box.innerHTML = "";
    box.appendChild(f);
  });
})();

// 3) Cosmetic visitor counter. Counts visits in THIS browser only,
//    starting from 1337 for flavor. It is not a real analytics number.
(function () {
  var el = document.getElementById("counter");
  if (!el) return;
  var n = 1337;
  try {
    var stored = parseInt(localStorage.getItem("zc-visits"), 10);
    if (!isNaN(stored)) n = stored;
    n += 1;
    localStorage.setItem("zc-visits", String(n));
  } catch (e) {}
  var digits = String(n).padStart(6, "0").split("");
  el.innerHTML = digits.map(function (d) { return "<b>" + d + "</b>"; }).join("");
  el.setAttribute("aria-label", "visitor counter: " + n);
})();
