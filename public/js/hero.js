/*
 * Cerita scroll hero, empat babak.
 *
 * Satu garis waktu digerakkan oleh kemajuan scroll (0 sampai 1). Lapisan adegan
 * (#scene) hanya bergantung pada garis waktu ini, jadi kelak bisa diganti video
 * atau rangkaian gambar render yang diputar dengan angka kemajuan yang sama.
 *
 * Tanpa skrip ini (JavaScript mati, GSAP gagal dimuat, atau perangkat meminta
 * gerak dikurangi) hero tampil sebagai babak 4 yang diam, sesuai CSS bawaan.
 */
(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  var root = document.documentElement;
  var DOOR_X = 450; // pusat pintu mesin cuci di koordinat SVG
  var DOOR_Y = 280;

  // Putaran ditulis langsung sebagai atribut SVG dengan pusat yang pasti.
  function spinner(el, cx, cy) {
    var state = { r: 0 };
    state.apply = function () {
      el.setAttribute("transform", "rotate(" + state.r.toFixed(2) + " " + cx + " " + cy + ")");
    };
    return state;
  }

  var mm = gsap.matchMedia();

  mm.add(
    { desktop: "(min-width: 821px)", mobile: "(max-width: 820px)" },
    function (ctx) {
      var mobile = ctx.conditions.mobile;
      var q = gsap.utils.selector(".hero");

      var stage = q(".hero__stage")[0];
      var bg = q(".hero__bg");
      var copy = q(".hero__copy");
      var titleA = q(".hero__title--a");
      var titleB = q(".hero__title--b");
      var knob = q(".knob");
      var dial = spinner(q("#knobDial")[0], 120, 125);
      var lblLembut = q("#lblLembut");
      var lblCuci = q("#lblCuci");
      var lblSegar = q("#lblSegar");
      var card = q(".rinse-card");
      var bar = q(".rinse-card__bar span");
      var statusA = q(".rinse-card__status--a");
      var statusB = q(".rinse-card__status--b");
      var fin = q(".hero__final");

      var basket = q("#basket");
      var flies = q(".fly");
      var drum = spinner(q("#drum")[0], DOOR_X, DOOR_Y);
      var drumClothes = q("#drumClothes");
      var folds = q(".fold");
      var podA = q("#podA");
      var bottle = q("#bottle");
      var wind = q(".wind");

      root.classList.add("hero-anim");
      root.style.setProperty("--p", "0");

      // Keadaan awal: babak 1.
      gsap.set(fin, { autoAlpha: 0, y: 24 });
      gsap.set([copy, knob], { autoAlpha: 1 });
      gsap.set(titleA, { autoAlpha: 1, y: 0 });
      gsap.set(titleB, { autoAlpha: 0, y: 18 });
      gsap.set(card, { autoAlpha: 0, y: 18 });
      gsap.set(bar, { scaleX: 0, transformOrigin: "0 50%" });
      gsap.set(statusA, { autoAlpha: 1 });
      gsap.set(statusB, { autoAlpha: 0 });
      dial.r = -65;
      dial.apply();
      gsap.set(lblLembut, { opacity: 1 });
      gsap.set([lblCuci, lblSegar], { opacity: 0.4 });

      gsap.set(basket, { opacity: 1, y: 0 });
      gsap.set(flies, { opacity: 1, transformOrigin: "50% 50%" });
      drum.r = 0;
      drum.apply();
      gsap.set(drumClothes, { opacity: 0 });
      gsap.set([podA, bottle], { opacity: 0 });
      gsap.set(bottle, { y: 10 });
      gsap.set(wind, { opacity: 0, strokeDashoffset: 1 });

      folds.forEach(function (el) {
        var b = el.getBBox();
        gsap.set(el, {
          x: DOOR_X - (b.x + b.width / 2),
          y: DOOR_Y - (b.y + b.height / 2),
          scale: 0.25,
          rotation: -35,
          opacity: 0,
          transformOrigin: "50% 50%"
        });
      });

      var tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: mobile ? "+=260%" : "+=380%",
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: function (self) {
            root.style.setProperty("--p", self.progress.toFixed(4));
          }
        }
      });

      // Babak 1 ke 2: pakaian masuk drum, latar ke mint.
      tl.to(bg, { opacity: 1, duration: 1.5 }, 1)
        .to(dial, { r: 0, duration: 1.2, onUpdate: dial.apply }, 1.2)
        .to(lblLembut, { opacity: 0.4, duration: 0.4 }, 1.6)
        .to(lblCuci, { opacity: 1, duration: 0.4 }, 1.6);

      flies.forEach(function (el, i) {
        var t = 1.2 + i * 0.35;
        tl.to(
          el,
          {
            x: DOOR_X - parseFloat(el.getAttribute("data-cx")),
            y: DOOR_Y - parseFloat(el.getAttribute("data-cy")),
            scale: 0.4,
            rotation: mobile ? 0 : 140,
            duration: 1,
            ease: "power1.in"
          },
          t
        ).to(el, { opacity: 0, duration: 0.15 }, t + 0.9);
      });

      tl.to(drumClothes, { opacity: 1, duration: 0.5 }, 2.1)
        .to(basket, { opacity: 0, y: 20, duration: 0.8 }, 2.6)
        .to(drum, { r: mobile ? 540 : 900, duration: 4.4, onUpdate: drum.apply }, 1.8)
        .to(card, { autoAlpha: 1, y: 0, duration: 0.6 }, 2.4)
        .to(bar, { scaleX: 1, duration: 2.6 }, 3);

      // Babak 3: segar, lipatan keluar dari mesin.
      tl.to(titleA, { autoAlpha: 0, y: -18, duration: 0.4 }, 5)
        .to(titleB, { autoAlpha: 1, y: 0, duration: 0.5 }, 5.4)
        .to(dial, { r: 65, duration: 1, onUpdate: dial.apply }, 5.2)
        .to(lblCuci, { opacity: 0.4, duration: 0.4 }, 5.6)
        .to(lblSegar, { opacity: 1, duration: 0.4 }, 5.6)
        .to(statusA, { autoAlpha: 0, duration: 0.2 }, 5.7)
        .to(statusB, { autoAlpha: 1, duration: 0.2 }, 5.9)
        .to(drumClothes, { opacity: 0, duration: 0.5 }, 5.6)
        .to(podA, { opacity: 1, duration: 0.5 }, 5.6);

      folds.forEach(function (el, i) {
        tl.to(
          el,
          {
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power2.out"
          },
          5.8 + i * 0.28
        );
      });

      if (!mobile) {
        tl.to(wind, { opacity: 1, duration: 0.2 }, 5.6)
          .to(wind, { strokeDashoffset: 0, duration: 1, stagger: 0.12 }, 5.6)
          .to(
            wind,
            { strokeDashoffset: -1, opacity: 0, duration: 0.8, stagger: 0.1 },
            6.8
          );
      }

      tl.to(bottle, { opacity: 1, y: 0, duration: 0.5 }, 7.3);

      // Babak 4: penutup, latar kembali krem.
      tl.to(bg, { opacity: 0, duration: 1 }, 7.9)
        .to([copy, knob, card], { autoAlpha: 0, duration: 0.5 }, 7.9)
        .to(fin, { autoAlpha: 1, y: 0, duration: 0.8 }, 8.5)
        .to({}, { duration: 0.6 }, 9.4);

      return function () {
        root.classList.remove("hero-anim");
        root.style.removeProperty("--p");
        q("#knobDial")[0].setAttribute("transform", "rotate(65 120 125)");
        q("#drum")[0].removeAttribute("transform");
      };
    }
  );

  // Huruf web bisa menggeser tinggi halaman setelah dimuat.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      ScrollTrigger.refresh();
    });
  }
})();
