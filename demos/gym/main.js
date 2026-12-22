(function () {
  var WA = "201000000000"; // رقم تجريبي للعرض فقط

  // سنة الفوتر
  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  // قائمة الموبايل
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

  // ظل الهيدر عند التمرير
  var head = document.getElementById("head");
  if (head) {
    var onScroll = function () {
      head.classList.toggle("stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // ظهور تدريجي
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // نموذج الحجز -> واتساب
  var form = document.getElementById("bookForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var msg = "السلام عليكم، عايز أحجز حصة تجريبية في جيم برو.\n" +
        "الاسم: " + (d.get("name") || "") + "\n" +
        "الموبايل: " + (d.get("phone") || "") + "\n" +
        "الهدف: " + (d.get("goal") || "");
      var note = (d.get("note") || "").trim();
      if (note) msg += "\nملاحظات: " + note;
      window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    });
  }
})();
