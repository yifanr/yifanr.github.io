// Dark-mode toggle, scroll progress bar, nav highlighting, and Abs/Bib toggles.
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

  document.querySelectorAll("button[data-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var kind = btn.getAttribute("data-toggle") === "abs" ? ".abstract" : ".bibtex";
      var body = btn.closest(".pub-body");
      var target = body.querySelector(kind);
      var other = body.querySelector(kind === ".abstract" ? ".bibtex" : ".abstract");
      var opening = target.classList.contains("hidden");
      target.classList.toggle("hidden", !opening);
      btn.classList.toggle("open", opening);
      if (other && opening) {
        other.classList.add("hidden");
        var otherBtn = body.querySelector('button[data-toggle="' + (kind === ".abstract" ? "bib" : "abs") + '"]');
        if (otherBtn) otherBtn.classList.remove("open");
      }
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
