(function () {
  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  var bar = document.querySelector(".bar");
  if (bar) {
    var onScroll = function () { bar.classList.toggle("stuck", window.scrollY > 6); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // فلتر المقاسات
  var filters = document.getElementById("filters");
  var grid = document.getElementById("grid");
  if (filters && grid) {
    filters.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      var want = chip.getAttribute("data-size");
      filters.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("is-on", c === chip); });
      grid.querySelectorAll(".p").forEach(function (card) {
        var sizes = (card.getAttribute("data-size") || "").split(/\s+/);
        var show = want === "all" || sizes.indexOf(want) !== -1;
        card.classList.toggle("is-hidden", !show);
      });
    });
  }
})();
