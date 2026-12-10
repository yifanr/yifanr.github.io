// Dark-mode toggle, scroll progress bar, nav highlighting, Abs/Bib toggles, author expansion, and image zoom.
(function () {
  var root = document.documentElement;

  document.getElementById("theme-toggle").addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  var bar = document.querySelector("#progress span");
  var brand = document.querySelector(".nav-brand");
  var title = document.querySelector(".post-title");
  var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  var sections = Array.prototype.map.call(navLinks, function (a) {
    return document.querySelector(a.getAttribute("href"));
  });

  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    brand.classList.toggle("visible", title.getBoundingClientRect().bottom < 60);

    var current = 0;
    sections.forEach(function (s, i) {
      if (s && s.getBoundingClientRect().top < window.innerHeight / 3) current = i;
    });
    if (max > 0 && window.scrollY >= max - 2) {
      current = sections.length - 1;
    }
    navLinks.forEach(function (a, i) { a.classList.toggle("active", i === current); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  // Abs / Bib buttons: toggle the matching panel; opening one closes the other.
  document.querySelectorAll("button[data-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var body = btn.closest(".pub-body");
      var kinds = { abs: ".abstract", bib: ".bibtex" };
      var mine = btn.getAttribute("data-toggle");
      var opening = body.querySelector(kinds[mine]).classList.contains("hidden");
      Object.keys(kinds).forEach(function (k) {
        var panel = body.querySelector(kinds[k]);
        var b = body.querySelector('button[data-toggle="' + k + '"]');
        var show = opening && k === mine;
        if (panel) panel.classList.toggle("hidden", !show);
        if (b) b.classList.toggle("open", show);
      });
    });
  });

  // "N more authors": click to type out the hidden authors, click again to collapse.
  document.querySelectorAll(".more-authors").forEach(function (el) {
    var collapsed = el.textContent;
    var full = el.getAttribute("data-authors");
    var timer = null;
    el.title = "click to view " + collapsed;
    el.addEventListener("click", function () {
      var target = el.textContent === collapsed ? full : collapsed;
      el.title = target === full ? "" : "click to view " + collapsed;
      clearInterval(timer);
      var i = 0;
      timer = setInterval(function () {
        el.textContent = target.substring(0, ++i);
        if (i >= target.length) clearInterval(timer);
      }, 10);
    });
  });

  // Click a preview image to view it enlarged; click anywhere or press Esc to close.
  function closeZoom() {
    var overlay = document.querySelector(".zoom-overlay");
    if (!overlay) return;
    overlay.classList.remove("open");
    setTimeout(function () { overlay.remove(); }, 200);
  }
  document.querySelectorAll("img[data-zoomable]").forEach(function (img) {
    img.addEventListener("click", function () {
      var overlay = document.createElement("div");
      overlay.className = "zoom-overlay";
      var big = document.createElement("img");
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      overlay.appendChild(big);
      overlay.addEventListener("click", closeZoom);
      document.body.appendChild(overlay);
      requestAnimationFrame(function () { overlay.classList.add("open"); });
    });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeZoom(); });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
