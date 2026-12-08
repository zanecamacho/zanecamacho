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
        "?playsinline=1&rel=0&enablejsapi=1" +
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
    if (yt && auto && box.id === "reel-player") wireSound(f);
  });

  // Home reel: volume panel beside the monitor (slider + Mute checkbox). Browsers keep a video silent until the visitor
  // does something, so the reel autoplays muted with the slider already at 50%. Unchecking Mute (or moving the slider)
  // turns the sound on at that level.
  function wireSound(frame) {
    var wrap = document.getElementById("vol-wrap");
    var range = document.getElementById("vol");
    var mute = document.getElementById("vol-mute");
    if (!wrap || !range || !mute) return;
    function send(func, args) {
      try { frame.contentWindow.postMessage(JSON.stringify({ event: "command", func: func, args: args || [] }), "*"); } catch (e) {}
    }
    function level() { return parseInt(range.value, 10) || 0; }
    function apply() {
      if (mute.checked || level() === 0) { send("mute"); return; }
      send("setVolume", [level()]); send("unMute"); send("playVideo");
    }
    range.addEventListener("input", function () { if (mute.checked && level() > 0) mute.checked = false; apply(); });
    mute.addEventListener("change", apply);
    function preset() { send("setVolume", [level()]); }
    frame.addEventListener("load", function () { preset(); setTimeout(preset, 800); setTimeout(preset, 2200); });
    wrap.hidden = false;
  }
})();

// Avatars wobble on hover. Touch screens have no hover, so a tap starts it for a few seconds.
(function () {
  var timers = new WeakMap();
  Array.prototype.forEach.call(document.querySelectorAll(".av"), function (img) {
    img.addEventListener("touchstart", function () {
      img.classList.add("is-wobbling");
      clearTimeout(timers.get(img));
      timers.set(img, setTimeout(function () { img.classList.remove("is-wobbling"); }, 3200));
    }, { passive: true });
  });
})();

// The face in the title spins once when hovered. On touch screens a tap does it.
(function () {
  var faces = document.querySelectorAll(".hero-face, .seekface");
  Array.prototype.forEach.call(faces, function (face) {
    face.addEventListener("touchstart", function () {
      face.classList.remove("is-spinning");
      void face.offsetWidth;
      face.classList.add("is-spinning");
    }, { passive: true });
    face.addEventListener("animationend", function (e) { if (e.animationName === "faceSpin") face.classList.remove("is-spinning"); });
  });
})();

// Menu button: on small screens the sidebar links live behind it.
(function () {
  var btn = document.getElementById("menu-btn");
  var side = document.getElementById("sidebar");
  if (!btn || !side) return;
  btn.addEventListener("click", function () {
    var open = side.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();

// Email address is assembled here instead of being written in the page, so simple scrapers do not find it.
(function () {
  var parts = ["contactzanec", "@", "gmail", ".", "com"];
  var addr = parts.join("");
  var els = document.querySelectorAll("[data-mail]");
  Array.prototype.forEach.call(els, function (el) {
    el.setAttribute("href", "mailto:" + addr);
    if (el.getAttribute("data-mail") === "text") el.textContent = addr;
  });
})();

// Title ripple: a slow, slight wave travels along the pixel title, half an art pixel (2px) at a time.
(function () {
  var img = document.querySelector(".hero-wrap .hero");
  if (!img || !window.HTMLCanvasElement) return;
  var mq = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  if (mq && mq.matches) return;
  function start() {
    var W = img.naturalWidth, H = img.naturalHeight;
    if (!W || !H) return;
    var PAD = 8, STEP = 4, AMP = 2, Q = 2, LAMBDA = 300, PERIOD = 3500;
    var c = document.createElement("canvas");
    c.width = W; c.height = H + PAD * 2;
    c.className = "hero-ripple";
    c.setAttribute("aria-hidden", "true");
    var ctx = c.getContext("2d");
    if (!ctx) return;
    img.parentNode.insertBefore(c, img.nextSibling);
    img.classList.add("rippled");
    var last = 0;
    function draw(t) {
      if (t - last >= 80) {
        last = t;
        ctx.clearRect(0, 0, c.width, c.height);
        var phase = (t % PERIOD) / PERIOD * Math.PI * 2;
        for (var x = 0; x < W; x += STEP) {
          var dy = Math.round(AMP * Math.sin(x / LAMBDA * Math.PI * 2 - phase) / Q) * Q;
          ctx.drawImage(img, x, 0, STEP, H, x, PAD + dy, STEP, H);
        }
      }
      window.requestAnimationFrame(draw);
    }
    window.requestAnimationFrame(draw);
  }
  if (img.complete) start(); else img.addEventListener("load", start);
})();
