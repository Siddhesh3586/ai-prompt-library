/* GSAP Enhance — Prompt Library "Tab-Divider Card Index" motion (batch 14).
   Animation personality: index cards fan/slide out of the card box —
   staggered, each with a slight alternating tilt that settles to 0.
   Safe by design:
   - Load-time only. No ScrollTrigger, no scroll-jacking, no pinning.
   - No GSAP (CDN fail / offline)  -> does nothing, site works as before.
   - prefers-reduced-motion        -> does nothing.
   - Never hides content via CSS; initial states are set by GSAP only,
     and every tween clearProps when done (hover/CSS transforms intact).
   - Transform/opacity only. Idempotent: a second run is a no-op. */
(function () {
  "use strict";
  if (typeof window === "undefined") return;
  if (window.__gsapEnhanceDone) return;
  window.__gsapEnhanceDone = true;

  var gsap = window.gsap;
  if (!gsap) return; // CDN failed: leave the page exactly as it was.
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  function visible(el) {
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }

  function run() {
    var animated = [];
    var CLEAR = "transform,opacity,visibility";

    /* 1. Box lid drops in. */
    var header = document.querySelector(".topbar");
    if (header && visible(header)) {
      animated.push(header);
      gsap.from(header, {
        y: -16, autoAlpha: 0, duration: 0.5, ease: "power3.out", clearProps: CLEAR
      });
    }

    /* 2. Front divider card slides up out of the box, tilt settling flat. */
    var hero = document.querySelector(".hero");
    if (hero && visible(hero)) {
      animated.push(hero);
      gsap.from(hero, {
        y: 44, rotation: -1.4, autoAlpha: 0, duration: 0.75, delay: 0.05,
        ease: "back.out(1.3)", clearProps: CLEAR
      });
      var bits = hero.querySelectorAll(".eyebrow, h1, .hero-note, .hero-stats, .search-box");
      bits = Array.prototype.filter.call(bits, visible);
      if (bits.length) {
        animated = animated.concat(bits);
        gsap.from(bits, {
          y: 18, autoAlpha: 0, duration: 0.55, delay: 0.18, stagger: 0.07,
          ease: "power3.out", clearProps: CLEAR
        });
      }
    }

    /* 3. Divider tabs flip up one after another. */
    var chips = document.querySelectorAll("#catChips .chip");
    chips = Array.prototype.filter.call(chips, visible);
    if (chips.length) {
      animated = animated.concat(chips);
      gsap.from(chips, {
        y: 16, rotation: -2, autoAlpha: 0, duration: 0.45, delay: 0.3,
        stagger: 0.045, ease: "back.out(1.8)", clearProps: CLEAR
      });
    }

    /* 4. The fan: first index cards slide out of the box, alternating
       tilt (-4..+4deg) settling to 0. Only the first screenful —
       cards re-rendered later by search/filter appear instantly. */
    var cards = document.querySelectorAll("#promptGrid .p-card");
    cards = Array.prototype.filter.call(cards, visible).slice(0, 8);
    if (cards.length) {
      animated = animated.concat(cards);
      gsap.from(cards, {
        y: 52,
        x: function (i) { return i % 2 ? 14 : -14; },
        rotation: function (i) { return i % 2 ? 3.5 : -3.5; },
        autoAlpha: 0,
        duration: 0.7,
        delay: 0.38,
        stagger: 0.07,
        ease: "back.out(1.25)",
        clearProps: CLEAR
      });
    }

    /* Safety net: nothing may stay hidden if a tween is interrupted. */
    setTimeout(function () {
      animated.forEach(function (el) {
        if (gsap.getProperty(el, "opacity") === 0) {
          gsap.set(el, { clearProps: CLEAR });
        }
      });
    }, 3500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
