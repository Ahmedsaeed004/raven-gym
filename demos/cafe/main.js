(function () {
  var WA = "201000000000"; // رقم تجريبي للعرض فقط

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

  var top = document.querySelector(".top");
  if (top) {
    var onScroll = function () { top.classList.toggle("solid", window.scrollY > 40); };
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

  // فلتر المنيو من الرail
  var rail = document.getElementById("rail");
  var list = document.getElementById("menuList");
  if (rail && list) {
    rail.addEventListener("click", function (e) {
      var btn = e.target.closest(".rail-btn");
      if (!btn) return;
      var cat = btn.getAttribute("data-cat");
      rail.querySelectorAll(".rail-btn").forEach(function (b) { b.classList.toggle("is-on", b === btn); });
      list.querySelectorAll(".m-group").forEach(function (g) {
        g.style.display = (cat === "all" || g.getAttribute("data-cat") === cat) ? "" : "none";
      });
    });
  }

  var form = document.getElementById("bookForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var msg = "السلام عليكم، عايز أحجز طاولة في كافيه الواحة.\n" +
        "الاسم: " + (d.get("name") || "") + "\n" +
        "الموبايل: " + (d.get("phone") || "") + "\n" +
        "اليوم: " + (d.get("date") || "") + "\n" +
        "الوقت: " + (d.get("time") || "") + "\n" +
        "عدد الأشخاص: " + (d.get("guests") || "");
      window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    });
  }
})();
