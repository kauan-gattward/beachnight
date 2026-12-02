/* Movimento de pista. GSAP + ScrollTrigger; Lenis só no desktop. */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || typeof window.gsap === "undefined") return;

  var gsap = window.gsap;
  gsap.registerPlugin(window.ScrollTrigger);

  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var wide = window.matchMedia("(min-width: 1000px)").matches;

  if (wide && window.Lenis) {
    var lenis = new window.Lenis({ lerp: 0.12, smoothWheel: true });
    lenis.on("scroll", window.ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  var heroImg = document.querySelector(".ken img");
  if (heroImg) {
    gsap.to(heroImg, {
      scale: 1.28,
      rotate: 2,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
  }

  gsap.utils.toArray(".panel").forEach(function (panel, i) {
    gsap.from(panel, {
      xPercent: i % 2 ? 28 : -28,
      rotate: i % 2 ? 4 : -4,
      scale: 0.86,
      opacity: 0.35,
      ease: "none",
      scrollTrigger: { trigger: panel, start: "top 90%", end: "top 40%", scrub: 0.6 }
    });
  });

  gsap.utils.toArray(".k-word").forEach(function (word, i) {
    gsap.fromTo(word,
      { xPercent: i % 2 ? 30 : -30, scale: 0.55 },
      {
        xPercent: i % 2 ? -8 : 8,
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: word, start: "top 95%", end: "bottom 20%", scrub: true }
      }
    );
  });

  var pin = document.querySelector(".h-pin");
  var film = document.querySelector(".h-pin .film");
  if (pin && film && wide) {
    var distance = function () { return Math.max(0, film.scrollWidth - window.innerWidth); };
    gsap.to(film, {
      x: function () { return -distance(); },
      ease: "none",
      scrollTrigger: {
        trigger: pin,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        end: function () { return "+=" + distance(); }
      }
    });
  }

  gsap.utils.toArray(".dj-card, .editions li").forEach(function (card, i) {
    gsap.from(card, {
      y: 80,
      rotateY: i % 2 ? 18 : -18,
      opacity: 0,
      ease: "power2.out",
      scrollTrigger: { trigger: card, start: "top 92%", end: "top 55%", scrub: 0.5 }
    });
  });

  gsap.utils.toArray(".mosaic .photo-btn").forEach(function (shot, i) {
    gsap.from(shot, {
      clipPath: "inset(18% 18% 18% 18%)",
      scale: 0.82,
      ease: "none",
      scrollTrigger: { trigger: shot, start: "top 96%", end: "top 60%", scrub: 0.4 }
    });
  });

  if (fine) {
    var glow = document.querySelector(".cursor-glow");
    if (glow) {
      var xTo = gsap.quickTo(glow, "x", { duration: 0.35, ease: "power3.out" });
      var yTo = gsap.quickTo(glow, "y", { duration: 0.35, ease: "power3.out" });
      gsap.set(glow, { opacity: 1 });
      window.addEventListener("pointermove", function (event) {
        xTo(event.clientX);
        yTo(event.clientY);
      }, { passive: true });
    }

    document.querySelectorAll(".btn, .dj-card, .vibe-card").forEach(function (el) {
      var mx = gsap.quickTo(el, "x", { duration: 0.3, ease: "power3.out" });
      var my = gsap.quickTo(el, "y", { duration: 0.3, ease: "power3.out" });
      el.addEventListener("pointermove", function (event) {
        var rect = el.getBoundingClientRect();
        var dx = event.clientX - (rect.left + rect.width / 2);
        var dy = event.clientY - (rect.top + rect.height / 2);
        mx(dx * 0.18);
        my(dy * 0.18);
      });
      el.addEventListener("pointerleave", function () {
        mx(0);
        my(0);
      });
    });
  }

  var colors = ["#ff2d95", "#ff7a2f", "#8cf4ff", "#f3d7a1", "#ffffff"];
  document.querySelectorAll(".btn-primary").forEach(function (button) {
    button.addEventListener("pointerenter", function (event) { burst(event.clientX, event.clientY); });
    button.addEventListener("click", function (event) { burst(event.clientX, event.clientY); });
  });

  var lastBurst = 0;
  function burst(x, y) {
    var now = Date.now();
    if (now - lastBurst < 650) return;
    lastBurst = now;
    for (var n = 0; n < 22; n += 1) {
      var bit = document.createElement("i");
      bit.className = "confetti";
      bit.style.left = x + "px";
      bit.style.top = y + "px";
      bit.style.background = colors[n % colors.length];
      document.body.appendChild(bit);
      gsap.to(bit, {
        x: (Math.random() - 0.5) * 260,
        y: (Math.random() - 0.8) * 280,
        rotation: Math.random() * 360,
        opacity: 0,
        duration: 0.7 + Math.random() * 0.4,
        ease: "power2.out",
        onComplete: function () { bit.remove(); }
      });
    }
  }

  window.addEventListener("load", function () { window.ScrollTrigger.refresh(); });
})();
