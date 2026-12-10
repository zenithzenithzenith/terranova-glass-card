/*
 * glass-card.js
 * Redraws the background video into a 2D canvas every frame, cropped to the
 * card's on-screen rectangle (plus a bleed margin). The canvas is styled with
 * the SVG #liquid-glass-refraction filter in styles.css, so the card shows a
 * live, refracted view of the video behind it.
 */
(function () {
  'use strict';

  var video = document.getElementById('bg-video');
  var canvas = document.getElementById('glass-canvas');
  if (!video || !canvas) return;

  var ctx = canvas.getContext('2d');
  var MAX_DPR = 1.5;
  var dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);

  // Mirrors the video's object-fit: cover mapping into the viewport.
  function draw() {
    requestAnimationFrame(draw);

    var vw = video.videoWidth;
    var vh = video.videoHeight;
    if (video.readyState < 2 || !vw || !vh) return;

    var rect = canvas.getBoundingClientRect();
    var cw = Math.max(1, Math.round(rect.width * dpr));
    var ch = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }

    var vp = video.getBoundingClientRect();
    var scale = Math.max(vp.width / vw, vp.height / vh);
    var offX = vp.left + (vp.width - vw * scale) / 2;
    var offY = vp.top + (vp.height - vh * scale) / 2;

    // Source rectangle in video pixels covered by the canvas.
    var sx = (rect.left - offX) / scale;
    var sy = (rect.top - offY) / scale;
    var sw = rect.width / scale;
    var sh = rect.height / scale;

    // Clip to the video bounds and map the clipped area to the canvas.
    var x0 = Math.max(0, sx), y0 = Math.max(0, sy);
    var x1 = Math.min(vw, sx + sw), y1 = Math.min(vh, sy + sh);

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (x1 <= x0 || y1 <= y0) return;

    var kx = canvas.width / sw;
    var ky = canvas.height / sh;
    ctx.drawImage(
      video,
      x0, y0, x1 - x0, y1 - y0,
      (x0 - sx) * kx, (y0 - sy) * ky, (x1 - x0) * kx, (y1 - y0) * ky
    );
  }

  window.addEventListener('resize', function () {
    dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
  });

  requestAnimationFrame(draw);
})();
