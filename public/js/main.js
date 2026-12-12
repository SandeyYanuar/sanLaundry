(function () {
  var cfg = window.SAN_CONFIG || {};
  var root = document.documentElement;

  // Tombol booking: samakan dengan config.js.
  if (cfg.whatsapp) {
    var url =
      "https://wa.me/" +
      String(cfg.whatsapp).replace(/\D/g, "") +
      (cfg.pesan ? "?text=" + encodeURIComponent(cfg.pesan) : "");
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      a.href = url;
    });
  }

  // Teks yang bisa diganti.
  document.querySelectorAll("[data-isi]").forEach(function (el) {
    var v = cfg[el.getAttribute("data-isi")];
    if (v) el.textContent = v;
  });

  // Animasi muncul saat bagian masuk layar.
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");
  if (!reduce && "IntersectionObserver" in window && items.length) {
    root.classList.add("js-reveal");
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  }
})();
