/* Movimento de pista. Se o GSAP não carregar, a página continua visível. */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !window.gsap || !window.ScrollTrigger) return;

  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);

  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  try {
    boot();
  } catch (err) {
    ScrollTrigger.getAll().forEach(function (t) { t.kill(); });
  }

  function boot() {
    var lenis = null;
    if (window.matchMedia("(min-width: 1000px)").matches && window.Lenis) {
      lenis = new window.Lenis({ lerp: 0.12, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
      document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
          var target = document.querySelector(link.getAttribute("href"));
          if (!target) return;
          event.preventDefault();
          lenis.scrollTo(target, { offset: -72 });
        });
      });
    }

    var heroImg = document.querySelector(".ken > picture img");
    if (heroImg) {
      heroImg.style.animation = "none";
      gsap.fromTo(heroImg, { scale: 1, rotate: 0 }, {
        scale: 1.18,
        rotate: 1.5,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
      });
    }

    gsap.utils.toArray(".panel").forEach(function (panel, i) {
      gsap.from(panel, {
        xPercent: i % 2 ? 18 : -18,
        rotate: i % 2 ? 2 : -2,
        immediateRender: false,
        ease: "none",
        scrollTrigger: { trigger: panel, start: "top 92%", end: "top 45%", scrub: 0.6 }
      });
    });

    gsap.utils.toArray(".k-word").forEach(function (word, i) {
      word.style.animation = "none";
      gsap.fromTo(word,
        { xPercent: i % 2 ? 18 : -18, scale: 0.82 },
        {
          xPercent: 0,
          scale: 1,
          ease: "none",
          immediateRender: false,
          scrollTrigger: { trigger: word, start: "top 95%", end: "center 60%", scrub: true }
        }
      );
    });

    var mm = gsap.matchMedia();
    mm.add("(min-width: 1000px)", function () {
      var pin = document.querySelector(".h-pin");
      var film = document.querySelector(".h-pin .film");
      if (!pin || !film) return;
      var distance = function () { return Math.max(0, film.scrollWidth - window.innerWidth); };
      gsap.to(film, {
        x: function () { return -distance(); },
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          end: function () { return "+=" + distance(); }
        }
      });
    });

    gsap.utils.toArray(".dj-card, .editions li, .mosaic .photo-btn").forEach(function (card) {
      gsap.from(card, {
        y: 48,
        immediateRender: false,
        ease: "none",
        scrollTrigger: { trigger: card, start: "top 96%", end: "top 62%", scrub: 0.45 }
      });
    });

    if (fine) {
      var glow = document.querySelector(".cursor-glow");
      if (glow) {
        var xTo = gsap.quickTo(glow, "x", { duration: 0.35, ease: "power3.out" });
        var yTo = gsap.quickTo(glow, "y", { duration: 0.35, ease: "power3.out" });
        glow.style.opacity = "1";
        window.addEventListener("pointermove", function (event) {
          if (event.pointerType !== "mouse") return;
          xTo(event.clientX);
          yTo(event.clientY);
        }, { passive: true });
      }
      document.querySelectorAll(".btn").forEach(function (el) {
        el.style.animation = "none";
        var mx = gsap.quickTo(el, "x", { duration: 0.28, ease: "power3.out" });
        var my = gsap.quickTo(el, "y", { duration: 0.28, ease: "power3.out" });
        el.addEventListener("pointermove", function (event) {
          if (event.pointerType !== "mouse") return;
          var rect = el.getBoundingClientRect();
          mx((event.clientX - (rect.left + rect.width / 2)) * 0.15);
          my((event.clientY - (rect.top + rect.height / 2)) * 0.15);
        });
        el.addEventListener("pointerleave", function () { mx(0); my(0); });
      });
    }

    var colors = ["#ff2d95", "#ff7a2f", "#8cf4ff", "#f3d7a1", "#ffffff"];
    var lastBurst = 0;
    document.querySelectorAll(".btn-primary").forEach(function (button) {
      button.addEventListener("pointerdown", function (event) {
        burst(event.clientX, event.clientY);
      });
    });

    function burst(x, y) {
      var now = Date.now();
      if (now - lastBurst < 500) return;
      lastBurst = now;
      for (var n = 0; n < 18; n += 1) {
        var bit = document.createElement("i");
        bit.className = "confetti";
        bit.style.left = x + "px";
        bit.style.top = y + "px";
        bit.style.background = colors[n % colors.length];
        document.body.appendChild(bit);
        gsap.to(bit, {
          x: (Math.random() - 0.5) * 220,
          y: (Math.random() - 0.85) * 240,
          rotation: Math.random() * 320,
          opacity: 0,
          duration: 0.65 + Math.random() * 0.35,
          ease: "power2.out",
          onComplete: function () { this.targets()[0].remove(); }
        });
      }
    }

    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  }
})();
