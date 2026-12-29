// คลื่นสมองจำลอง: สุ่มสร้างให้หน้าตาเหมือนสัญญาณ EEG ไม่ใช่ข้อมูลจากเครื่องจริง
(function () {
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // สัญญาณหนึ่งช่วงความถี่ = คลื่นหลายความถี่ในช่วงนั้นรวมกัน แล้วให้ความแรงขึ้นลงเป็นจังหวะ
  function band(lo, hi, seed) {
    var parts = [], i;
    var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (i = 0; i < 6; i++) parts.push([lo + (hi - lo) * rnd(), rnd() * 6.283, .5 + rnd()]);
    var p1 = rnd() * 6.283, p2 = rnd() * 6.283;
    return function (t) {
      var v = 0, k;
      for (k = 0; k < parts.length; k++) v += parts[k][2] * Math.sin(6.283 * parts[k][0] * t + parts[k][1]);
      var swell = .65 + .25 * Math.sin(2.1 * t + p1) + .2 * Math.sin(.77 * t + p2);
      return v / 3.6 * swell;
    };
  }

  // สัญญาณรวมแบบที่เห็นบนจอเครื่องวัด
  var mix = [band(1, 4, 11), band(5, 8, 23), band(8, 12, 37), band(13, 30, 41), band(31, 45, 53)];
  function raw(t) { return .55 * mix[0](t) + .35 * mix[1](t) + .6 * mix[2](t) + .3 * mix[3](t) + .12 * mix[4](t); }

  function draw(cv, fn, t) {
    var r = window.devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight;
    if (!w) return;
    if (cv.width !== Math.round(w * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
    var g = cv.getContext("2d"), x, y;
    g.setTransform(r, 0, 0, r, 0, 0);
    g.clearRect(0, 0, w, h);
    var grid = cv.dataset.grid;
    if (grid) {
      g.lineWidth = 1;
      for (x = 0; x <= w; x += 14) {
        g.strokeStyle = x % 70 ? "rgba(22,80,232,.07)" : "rgba(22,80,232,.18)";
        g.beginPath(); g.moveTo(x + .5, 0); g.lineTo(x + .5, h); g.stroke();
      }
      for (y = 0; y <= h; y += 14) {
        g.strokeStyle = y % 70 ? "rgba(22,80,232,.07)" : "rgba(22,80,232,.18)";
        g.beginPath(); g.moveTo(0, y + .5); g.lineTo(w, y + .5); g.stroke();
      }
    }
    var secs = w / Number(cv.dataset.speed || 180), amp = h * Number(cv.dataset.amp || .34);
    var fade = g.createLinearGradient(0, 0, w, 0), c = cv.dataset.color || "#1650e8";
    fade.addColorStop(0, c + "00"); fade.addColorStop(.18, c); fade.addColorStop(1, c);
    g.strokeStyle = fade; g.lineWidth = Number(cv.dataset.line || 1.6); g.lineJoin = "round";
    g.beginPath();
    for (x = 0; x <= w - 8; x += 1) {
      y = h / 2 - fn(t - secs + secs * x / w) * amp;
      if (x) g.lineTo(x, y); else g.moveTo(x, y);
    }
    g.stroke();
    // จุดปลายเส้น
    g.fillStyle = c; g.shadowColor = c; g.shadowBlur = 12;
    g.beginPath(); g.arc(x - 1, y, 3.6, 0, 6.283); g.fill();
    g.shadowBlur = 0;
  }

  var list = [].map.call(document.querySelectorAll("canvas[data-wave]"), function (cv) {
    var k = cv.dataset.wave.split("-");
    return { cv: cv, fn: k[0] === "mix" ? raw : band(+k[0], +k[1], 5 + +k[0] * 97), on: true };
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        list.forEach(function (o) { if (o.cv === e.target) o.on = e.isIntersecting; });
      });
    });
    list.forEach(function (o) { io.observe(o.cv); });
  }
  var start = null;
  function frame(ms) {
    if (start === null) start = ms;
    var t = 20 + (ms - start) / 1000 * .55;   // เล่นช้าลงให้มองทัน
    list.forEach(function (o) { if (o.on) draw(o.cv, o.fn, t); });
    if (!still) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
