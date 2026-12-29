// โค้ดแสดงผล ปกติไม่ต้องแก้ไฟล์นี้ ให้แก้ config.js
(function () {
  var S = window.SITE, P = S.price;
  var $ = function (s) { return document.querySelectorAll(s); };
  var money = function (n) { return Number(n).toLocaleString("en-US"); };
  var el = function (tag, text, cls) {
    var e = document.createElement(tag);
    if (text) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  };

  // โปรที่อยู่ในช่วงวันที่วันนี้
  var d = new Date();
  var today = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  var live = S.promos.filter(function (p) { return p.start <= today && today <= p.end; });

  // ราคา Facebook หมดเขตแล้วให้ซ่อนเอง
  if (P.facebookEnd && today > P.facebookEnd) P.facebook = 0;
  var until = P.facebookEndText ? " ถึง " + P.facebookEndText : "";

  var best = { price: P.facebook || P.retail, label: P.facebook ? "บาท ราคาพิเศษเฉพาะซื้อผ่าน Facebook" + until : "บาท" };
  live.forEach(function (p) {
    if (p.price < best.price) best = { price: p.price, label: "บาท " + p.name };
  });

  $("[data-price]").forEach(function (e) {
    var k = e.getAttribute("data-price");
    e.textContent = money(k === "best" ? best.price : P[k]);
  });
  $("[data-bestlabel]").forEach(function (e) { e.textContent = best.label; });
  if (!P.facebook) {
    document.getElementById("fbcard").hidden = true;
    $("[data-chat]").forEach(function (a) { a.textContent = "ทักแชตสั่งซื้อ"; });
  }
  var fbBest = best.price === P.facebook;
  document.getElementById("docknote").textContent = fbBest ? "ราคาพิเศษเฉพาะ Facebook" + until : "";
  var h3 = document.querySelector("#fbcard h3");
  if (h3 && until) h3.textContent = "เฉพาะซื้อผ่าน Facebook" + until;

  live.forEach(function (p) {
    var card = el("article", "", "pricecard best");
    card.appendChild(el("h3", p.name));
    card.appendChild(el("p", money(p.price) + " บาท", "big"));
    if (p.note) card.appendChild(el("p", p.note));
    var a = el("a", "สั่งซื้อ", "btn");
    a.setAttribute("data-link", p.link || "line");
    card.appendChild(a);
    document.getElementById("promos").appendChild(card);
  });

  // คลิป TikTok / Facebook Reel และโพสต์ Facebook
  function embed(list, boxId) {
    (list || []).forEach(function (c) {
      var fig = el("figure");
      var f = el("iframe");
      var tt = c[1].match(/tiktok\.com\/.*\/video\/(\d+)/);
      var reel = c[1].indexOf("facebook.com/reel/") > -1;
      var w = tt || reel ? 267 : 350, h = tt || reel ? 476 : c[2] || 620;
      f.src = tt ? "https://www.tiktok.com/player/v1/" + tt[1]
        : "https://www.facebook.com/plugins/" + (reel ? "video" : "post") + ".php?href=" + encodeURIComponent(c[1]) + "&show_text=false&width=" + w + (reel ? "&height=" + h : "");
      f.width = w; f.height = h;
      f.style.width = w + "px"; f.style.height = h + "px";
      fig.style.flexBasis = w + "px";
      f.title = c[0];
      f.loading = "lazy";
      f.allow = "autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share";
      f.allowFullscreen = true;
      fig.appendChild(f);
      var cap = el("figcaption", c[0]);
      var a = el("a", tt ? "เปิดใน TikTok ↗" : "เปิดใน Facebook ↗");
      a.href = c[1];
      cap.appendChild(a);
      fig.appendChild(cap);
      document.getElementById(boxId).appendChild(fig);
    });
  }
  embed(S.clips, "clips");
  embed(S.visits, "visits");
  embed(S.care, "care");
  if (!(S.clips || []).length) document.getElementById("review").hidden = true;

  S.faq.forEach(function (f) {
    var box = el("details");
    box.appendChild(el("summary", f[0]));
    box.appendChild(el("p", f[1]));
    document.getElementById("faqlist").appendChild(box);
  });

  $("[data-link]").forEach(function (a) {
    a.href = S.links[a.getAttribute("data-link")];
  });

  document.getElementById("updated").textContent = S.updated;

  document.getElementById("q").addEventListener("input", function (ev) {
    var q = ev.target.value.trim().toLowerCase(), shown = 0;
    $("#faqlist details").forEach(function (box) {
      var hit = box.textContent.toLowerCase().indexOf(q) > -1;
      box.hidden = !hit;
      if (hit) shown++;
    });
    document.getElementById("noresult").hidden = shown > 0;
  });
})();

// ให้เนื้อหาค่อย ๆ ปรากฏเมื่อเลื่อนถึง
(function () {
  if (!("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js");
  var io = new IntersectionObserver(function (list) {
    list.forEach(function (x) {
      if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".bento > *, .steps li, .shots figure, .pricecard, .qr").forEach(function (e) {
    e.classList.add("reveal");
    io.observe(e);
  });
})();
