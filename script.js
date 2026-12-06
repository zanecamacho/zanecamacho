// Reel players. Any element with class "reel-player" and a data-youtube-id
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

// Avatars wobble on hover. On touch screens there is no hover, so a tap
// starts the wobble for a few seconds instead.
(function () {
  var timers = new WeakMap();
  Array.prototype.forEach.call(document.querySelectorAll(".avatar"), function (img) {
    img.addEventListener("touchstart", function () {
      img.classList.add("is-wobbling");
      clearTimeout(timers.get(img));
      timers.set(img, setTimeout(function () { img.classList.remove("is-wobbling"); }, 3200));
    }, { passive: true });
  });
})();
