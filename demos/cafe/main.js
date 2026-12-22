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

  var head = document.getElementById("head");
  if (head) {
    var onScroll = function () { head.classList.toggle("stuck", window.scrollY > 8); };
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

  // فلتر المنيو
  var tabs = document.getElementById("tabs");
  var grid = document.getElementById("menuGrid");
  if (tabs && grid) {
    tabs.addEventListener("click", function (e) {
      var btn = e.target.closest(".tab");
      if (!btn) return;
      var cat = btn.getAttribute("data-cat");
      tabs.querySelectorAll(".tab").forEach(function (t) {
        var on = t === btn;
        t.classList.toggle("is-on", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
      });
      grid.querySelectorAll(".dish").forEach(function (d) {
        var hide = cat !== "all" && d.getAttribute("data-cat") !== cat;
        d.classList.toggle("is-hidden", hide);
      });
    });
  }

  // حجز طاولة -> واتساب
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
      var note = (d.get("note") || "").trim();
      if (note) msg += "\nملاحظات: " + note;
      window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    });
  }
})();
